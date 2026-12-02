import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import {
  DESIGNER_PROFILE,
  PROOF_METRICS,
  PORTFOLIO_PROJECTS,
  SERVICES,
  SERVICE_GUARANTEES,
  PROCESS_STEPS,
  TOOLKIT_GROUPS,
  FAQ_ITEMS,
  type PageId,
  type SectionId,
  type ProjectCategory,
  type PortfolioProject,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { CaseStudyModal } from './components/CaseStudyModal';
import { HeroAmbientBackdrop } from './components/HeroAmbientBackdrop';
import { FaqAccordion } from './components/FaqAccordion';
import { ContactForm } from './components/ContactForm';
import {
  EDITORIAL_EASE,
  RevealBlock,
  MaskedLineReveal,
  AnimatedMetricValue,
  SpotlightSurface,
  TiltMediaFrame,
} from './components/MotionPrimitives';

const FILTER_CATEGORIES: ProjectCategory[] = [
  'All Work',
  'Home Services',
  'Real Estate',
  'Health & Wellness',
  'One-Page Sites',
];

const PAGE_TITLES: Record<PageId, string> = {
  home: 'FlameFix — Web Design for Businesses & Brands',
  about: 'About — FlameFix',
};

function parseHashToRoute(hash: string): { page: PageId; section: SectionId } {
  const cleaned = hash.replace(/^#\/?/, '').toLowerCase();
  if (cleaned === 'works') return { page: 'home', section: 'works' };
  if (cleaned === 'services') return { page: 'home', section: 'services' };
  if (cleaned === 'about') return { page: 'about', section: 'about' };
  if (cleaned === 'guarantees' || cleaned === 'reviews') {
    return { page: 'about', section: 'guarantees' };
  }
  if (cleaned === 'faq') return { page: 'about', section: 'faq' };
  if (cleaned === 'contact') return { page: 'about', section: 'contact' };
  return { page: 'home', section: 'home' };
}

function getElementDocumentTop(el: HTMLElement): number {
  let top = 0;
  let current: HTMLElement | null = el;
  while (current) {
    top += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }
  return top;
}

function PageMountNotifier({ onMount }: { onMount: () => void }) {
  useEffect(() => {
    onMount();
  }, [onMount]);
  return null;
}

export default function App() {
  const initialRoute =
    typeof window !== 'undefined'
      ? parseHashToRoute(window.location.hash)
      : { page: 'home' as PageId, section: 'home' as SectionId };

  const [activePage, setActivePage] = useState<PageId>(initialRoute.page);
  const [activeSection, setActiveSection] = useState<SectionId>(initialRoute.section);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const pendingScrollSectionRef = useRef<SectionId | null>(null);
  const isProgrammaticScrollRef = useRef(false);
  const scrollLockTimerRef = useRef<number | null>(null);

  const lockScrollSpyBriefly = useCallback((durationMs = 750) => {
    isProgrammaticScrollRef.current = true;
    if (scrollLockTimerRef.current !== null) {
      window.clearTimeout(scrollLockTimerRef.current);
    }
    scrollLockTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
      scrollLockTimerRef.current = null;
    }, durationMs);
  }, []);

  const scrollToSectionTarget = useCallback(
    (sectionId: SectionId, resetToTopFirst = false) => {
      if (resetToTopFirst) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }

      if (sectionId === 'home') {
        lockScrollSpyBriefly(300);
        window.scrollTo({ top: 0, behavior: resetToTopFirst ? 'instant' : 'smooth' });
        return;
      }

      lockScrollSpyBriefly(800);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const el = document.getElementById(`${sectionId}-section`);
          if (el) {
            const headerOffset = 64;
            const targetTop = Math.max(0, getElementDocumentTop(el) - headerOffset);
            window.scrollTo({ top: targetTop, behavior: 'smooth' });
            return;
          }
          window.scrollTo({ top: 0, behavior: 'instant' });
        });
      });
    },
    [lockScrollSpyBriefly],
  );

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  useEffect(() => {
    const sectionsForPage: SectionId[] =
      activePage === 'home'
        ? ['home', 'works', 'services']
        : ['about', 'guarantees', 'faq', 'contact'];

    const onScroll = () => {
      if (isProgrammaticScrollRef.current) return;
      const readingLine = window.scrollY + 140;
      let current: SectionId = sectionsForPage[0];
      for (const id of sectionsForPage) {
        const el = document.getElementById(`${id}-section`);
        if (el && getElementDocumentTop(el) <= readingLine) {
          current = id;
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activePage]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashToRoute(window.location.hash);
      const isSamePage = next.page === activePage;
      setActivePage(next.page);
      setActiveSection(next.section);
      if (isSamePage) {
        scrollToSectionTarget(next.section, false);
      } else {
        pendingScrollSectionRef.current = next.section;
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [activePage, scrollToSectionTarget]);

  const navigateToPage = (page: PageId, sectionId?: SectionId) => {
    const resolvedSection: SectionId = sectionId ?? (page === 'home' ? 'home' : 'about');
    const isSamePage = page === activePage;
    setActivePage(page);
    setActiveSection(resolvedSection);

    const nextHash = `#${resolvedSection}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    if (isSamePage) {
      scrollToSectionTarget(resolvedSection, false);
    } else {
      pendingScrollSectionRef.current = resolvedSection;
    }
  };

  useEffect(() => {
    if (initialRoute.section !== 'home' && initialRoute.section !== 'about') {
      scrollToSectionTarget(initialRoute.section, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const flushPendingScroll = useCallback(() => {
    const target = pendingScrollSectionRef.current;
    if (!target) return;
    pendingScrollSectionRef.current = null;
    scrollToSectionTarget(target, true);
  }, [scrollToSectionTarget]);

  const filteredProjects =
    activeCategory === 'All Work'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  const handleModalNavigate = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const currentIndex = filteredProjects.findIndex((p) => p.id === selectedProject.id);
    if (currentIndex === -1) return;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % filteredProjects.length
        : (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIndex]);
  };

  const handleInquireSimilar = (_project: PortfolioProject) => {
    setSelectedProject(null);
    navigateToPage('about', 'contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-black-blue-gradient text-[#F4F4F5] flex flex-col overflow-x-clip">
        <Navbar activeSection={activeSection} onNavigate={navigateToPage} />

        <main className="flex-1 flex flex-col">
          <AnimatePresence mode="wait">
            {/* PAGE 1: HOME (HERO + WORKS + SERVICES) */}
            {activePage === 'home' && (
              <motion.div
                key="page-home"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                className="flex-1 flex flex-col"
              >
                <PageMountNotifier onMount={flushPendingScroll} />
                {/* Hero & Proof Strip */}
                <section
                  id="home-section"
                  className="relative w-full overflow-hidden bg-[#0D1528]"
                >
                  <HeroAmbientBackdrop />

                  <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
                    <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
                      {/* Left Half (50%): Business Outcomes & Conversion Focus */}
                      <div className="flex flex-col justify-between py-2">
                        <div className="space-y-5">
                          <RevealBlock immediate y={14} delay={0.02}>
                            <p className="text-sm font-medium text-[#CBD5E1]">
                              <span>{DESIGNER_PROFILE.title}</span>
                              <span className="mx-2 text-[#64748B]" aria-hidden="true">
                                ·
                              </span>
                              <span>{DESIGNER_PROFILE.location}</span>
                            </p>
                          </RevealBlock>

                          <MaskedLineReveal immediate delay={0.08}>
                            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#F4F4F5] max-w-xl">
                              High-converting websites for business, home service, health,
                              wellness and hospitality brands.
                            </h1>
                          </MaskedLineReveal>

                          <RevealBlock immediate y={16} delay={0.16}>
                            <p className="text-base sm:text-lg leading-relaxed text-[#E2E8F0] max-w-xl">
                              We build fast, mobile-first websites and focused one-page sites that
                              build instant trust and turn visitors into direct calls, bookings,
                              emails and WhatsApp inquiries for your business.
                            </p>
                          </RevealBlock>

                          {/* Core Client Outcomes Focus */}
                          <RevealBlock immediate y={16} delay={0.2}>
                            <div className="pt-4 border-t border-[#1E2E4E]/90 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl">
                              <motion.div
                                whileHover={{ y: -2 }}
                                transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                                className="space-y-1"
                              >
                                <div className="text-xs font-mono tabular-nums text-[#60A5FA]">
                                  01. Outcome
                                </div>
                                <div className="text-sm font-semibold text-[#F4F4F5]">
                                  More Calls &amp; Quotes
                                </div>
                                <p className="text-xs text-[#CBD5E1] leading-relaxed">
                                  Built around direct inquiry forms and tap-to-call actions.
                                </p>
                              </motion.div>

                              <motion.div
                                whileHover={{ y: -2 }}
                                transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                                className="space-y-1"
                              >
                                <div className="text-xs font-mono tabular-nums text-[#60A5FA]">
                                  02. Outcome
                                </div>
                                <div className="text-sm font-semibold text-[#F4F4F5]">
                                  Instant Bookings
                                </div>
                                <p className="text-xs text-[#CBD5E1] leading-relaxed">
                                  Seamless WhatsApp, email, and calendar scheduling on phones.
                                </p>
                              </motion.div>

                              <motion.div
                                whileHover={{ y: -2 }}
                                transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                                className="space-y-1"
                              >
                                <div className="text-xs font-mono tabular-nums text-[#60A5FA]">
                                  03. Outcome
                                </div>
                                <div className="text-sm font-semibold text-[#F4F4F5]">
                                  Fast 3–7 Day Launch
                                </div>
                                <p className="text-xs text-[#CBD5E1] leading-relaxed">
                                  Clean, responsive HTML &amp; modern code ready to convert.
                                </p>
                              </motion.div>
                            </div>
                          </RevealBlock>
                        </div>

                        <RevealBlock immediate y={16} delay={0.26} className="mt-8 flex flex-wrap items-center gap-4">
                          <motion.button
                            type="button"
                            onClick={() => navigateToPage('home', 'works')}
                            whileHover={{ y: -2, scale: 1.02 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                            className="cta-glow-ring cta-shimmer group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <span>Explore Selected Works</span>
                            <motion.span
                              animate={{ x: [0, 4, 0] }}
                              transition={{
                                duration: 1.4,
                                repeat: Infinity,
                                repeatDelay: 1.8,
                                ease: EDITORIAL_EASE,
                              }}
                              className="inline-flex"
                            >
                              <ArrowRight
                                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                                aria-hidden="true"
                              />
                            </motion.span>
                          </motion.button>
                        </RevealBlock>
                      </div>

                      {/* Right Half (50%): Office Desk with Laptop Building Sites in HTML Code */}
                      <div className="flex flex-col">
                        <motion.div
                          animate={{
                            y: [0, -10, 0],
                            rotateZ: [-0.45, 0.45, -0.45],
                          }}
                          transition={{
                            duration: 5.2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="h-full will-change-transform"
                        >
                          <TiltMediaFrame className="group relative h-80 sm:h-[440px] lg:h-full min-h-[420px] overflow-hidden rounded-2xl border border-[#1E2E4E] hover:border-[#3B82F6]/65 bg-[#0B1324] shadow-xl shadow-black/40 transition-colors duration-500">
                            <motion.div
                              animate={{
                                scale: [1.02, 1.11, 1.05, 1.02],
                                x: [0, -14, 10, 0],
                                y: [0, -8, 6, 0],
                              }}
                              transition={{
                                duration: 9,
                                repeat: Infinity,
                                ease: 'easeInOut',
                              }}
                              className="w-full h-full will-change-transform"
                            >
                              <ResilientImage
                                src="/src/assets/images/hero_office_laptop_html_1796236063249.jpg"
                                alt="Modern agency office desk with a laptop open displaying HTML code alongside a live website layout preview"
                                title="Building Websites with Clean HTML Code"
                                ambientMotion={false}
                                className="w-full h-full object-cover brightness-[1.1] contrast-[1.04] transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:brightness-[1.16] will-change-transform"
                              />
                            </motion.div>
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-image-sheen"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091020]/70 via-transparent to-[#60A5FA]/10 opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                            />
                            <div className="absolute z-20 bottom-5 left-5 right-5 flex items-center justify-between gap-4 text-xs text-[#F1F5F9]">
                              <span>{DESIGNER_PROFILE.availability}</span>
                              <span className="font-mono tabular-nums text-[#60A5FA]">
                                FlameFix Webs
                              </span>
                            </div>
                          </TiltMediaFrame>
                        </motion.div>
                      </div>
                    </div>

                    {/* Full-Width 4-Column Proof Strip */}
                    <div className="mt-14 pt-8 border-t border-[#27272A] grid grid-cols-2 lg:grid-cols-4 gap-8">
                      {PROOF_METRICS.map((metric, idx) => (
                        <motion.div
                          key={metric.label}
                          initial={{ opacity: 0, y: 18 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{
                            duration: 0.55,
                            delay: idx * 0.08,
                            ease: EDITORIAL_EASE,
                          }}
                          whileHover={{ y: -3 }}
                          className="group space-y-1 transition-transform duration-200"
                        >
                          <AnimatedMetricValue
                            value={metric.value}
                            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F4F5] group-hover:text-[#60A5FA] transition-colors duration-200 tabular-nums"
                          />
                          <div className="text-sm font-medium text-[#E4E4E7]">{metric.label}</div>
                          <div className="text-xs text-[#A1A1AA]">{metric.context}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* SUBTLE EDITORIAL MARQUEE DIVIDER WITH EDGE FADE MASKS */}
                <div
                  aria-hidden="true"
                  className="relative border-y border-[#1E293B] bg-[#0F182D]/75 backdrop-blur-md py-3.5 overflow-hidden select-none"
                >
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#0F182D] to-transparent" />
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#0F182D] to-transparent" />

                  <div className="animate-editorial-marquee text-xs sm:text-sm tracking-wide text-[#94A3B8]">
                    {[0, 1].map((loopIdx) => (
                      <div key={loopIdx} className="flex items-center gap-8 pr-8 whitespace-nowrap">
                        <span>Business Websites</span>
                        <span className="text-[#3F3F46]">·</span>
                        <span>Home Service Websites</span>
                        <span className="text-[#3F3F46]">·</span>
                        <span>Health &amp; Wellness Studios</span>
                        <span className="text-[#3F3F46]">·</span>
                        <span>Boutique Hotels &amp; Dining</span>
                        <span className="text-[#3F3F46]">·</span>
                        <span>Focused One-Page Sites</span>
                        <span className="text-[#3F3F46]">·</span>
                        <span>One-Tap WhatsApp &amp; Call Setup</span>
                        <span className="text-[#3F3F46]">·</span>
                        <span>FlameFix Web Design</span>
                        <span className="text-[#3F3F46]">·</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Works Section */}
                <section
                  id="works-section"
                  className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-20 lg:py-24 scroll-mt-16"
                >
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="space-y-2 max-w-xl">
                      <RevealBlock y={12}>
                        <p className="text-xs font-medium text-[#60A5FA]">Works</p>
                      </RevealBlock>
                      <MaskedLineReveal delay={0.06}>
                        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F4F5]">
                          Selected client builds and concept websites crafted to convert.
                        </h2>
                      </MaskedLineReveal>
                    </div>

                    {/* Interactive Segmented Filter Control with Sliding Pill Indicator */}
                    <RevealBlock y={14} delay={0.1}>
                      <div
                        role="group"
                        aria-label="Filter projects by category"
                        className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#0B1324]/92 border border-[#1E2E4E] rounded-lg self-start md:self-auto shadow-lg shadow-black/30"
                      >
                        {FILTER_CATEGORIES.map((category) => {
                          const isActive = activeCategory === category;
                          return (
                            <motion.button
                              key={category}
                              type="button"
                              whileTap={{ scale: 0.94 }}
                              onClick={() => setActiveCategory(category)}
                              className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                                isActive
                                  ? 'text-[#050505]'
                                  : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                              }`}
                            >
                              {isActive && (
                                <motion.span
                                  layoutId="works-category-indicator"
                                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                  className="absolute inset-0 rounded-md bg-[#F4F4F5]"
                                />
                              )}
                              <span className="relative z-10">{category}</span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </RevealBlock>
                  </div>

                  {/* Media-First Asymmetric Bento Grid */}
                  <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <AnimatePresence mode="popLayout">
                      {filteredProjects.map((project, idx) => {
                        const isWideFeatured = activeCategory === 'All Work' && idx === 0;
                        return (
                          <motion.article
                            key={project.id}
                            layout
                            initial={{ opacity: 0, y: 26, scale: 0.98 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96, y: 12 }}
                            viewport={{ once: true, amount: 0.14 }}
                            transition={{
                              duration: 0.58,
                              delay: idx * 0.07,
                              ease: EDITORIAL_EASE,
                              layout: { duration: 0.38, ease: EDITORIAL_EASE },
                            }}
                            whileHover={{ y: -4 }}
                            whileTap={{ scale: 0.985 }}
                            className={`group rounded-2xl border border-[#1E2E4E] bg-[#0B1324]/92 backdrop-blur-md overflow-hidden transition-colors duration-300 hover:border-[#3B82F6]/60 shadow-xl shadow-black/40 ${
                              isWideFeatured ? 'md:col-span-2' : ''
                            }`}
                          >
                            <SpotlightSurface className="h-full flex flex-col">
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="w-full text-left block cursor-pointer focus-visible:outline-none flex-1"
                              >
                                <div
                                  className={`relative overflow-hidden bg-[#09101E] ${
                                    isWideFeatured ? 'aspect-[16/9] lg:aspect-[21/9]' : 'aspect-[4/3]'
                                  }`}
                                >
                                  <ResilientImage
                                    src={project.image}
                                    alt={project.imageAlt}
                                    title={project.title}
                                    className="w-full h-full object-cover transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045] group-hover:brightness-105 will-change-transform"
                                  />
                                  <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1324]/75 via-transparent to-transparent opacity-65 group-hover:opacity-80 transition-opacity duration-500"
                                  />
                                </div>

                                <div className="relative z-20 p-6 sm:p-8 pb-4 sm:pb-5">
                                  <div className="space-y-3 max-w-2xl">
                                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                                      <span>{project.client}</span>
                                      <span aria-hidden="true">·</span>
                                      <span>{project.category}</span>
                                      <span aria-hidden="true">·</span>
                                      <span className="font-mono tabular-nums">{project.year}</span>
                                      <span aria-hidden="true">·</span>
                                      <span
                                        className={`inline-flex items-center gap-1.5 font-medium ${
                                          project.isConcept ? 'text-white' : 'text-[#4ADE80]'
                                        }`}
                                      >
                                        {!project.isConcept && (
                                          <motion.span
                                            aria-hidden="true"
                                            animate={{ scale: [1, 1.45, 1], opacity: [0.65, 1, 0.65] }}
                                            transition={{
                                              duration: 2.2,
                                              repeat: Infinity,
                                              ease: 'easeInOut',
                                            }}
                                            className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]"
                                          />
                                        )}
                                        <span>{project.isConcept ? 'Concept' : 'Live Site'}</span>
                                      </span>
                                    </div>

                                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#F4F4F5] group-hover:text-[#60A5FA] transition-colors duration-200">
                                      {project.title}
                                    </h3>

                                    <p className="text-sm leading-relaxed text-[#A1A1AA]">
                                      {project.summary}
                                    </p>
                                    <p className="text-xs font-medium text-[#60A5FA]">
                                      {project.projectFocus}
                                    </p>
                                  </div>
                                </div>
                              </button>

                              <div className="relative z-20 px-6 sm:px-8 pb-6 sm:pb-8 pt-2 flex flex-wrap items-center justify-between gap-4">
                                <motion.button
                                  type="button"
                                  onClick={() => setSelectedProject(project)}
                                  whileHover={{ x: 2 }}
                                  whileTap={{ scale: 0.94 }}
                                  className="inline-flex items-center gap-1.5 px-3.5 py-2 -ml-3.5 rounded-lg text-sm font-medium text-[#F4F4F5] hover:text-[#60A5FA] hover:bg-[#141824]/70 transition-colors whitespace-nowrap cursor-pointer"
                                >
                                  <span>View Case Study</span>
                                  <motion.span
                                    animate={{ x: [0, 2, 0], y: [0, -2, 0] }}
                                    transition={{
                                      duration: 1.5,
                                      repeat: Infinity,
                                      repeatDelay: 2.4,
                                      ease: EDITORIAL_EASE,
                                    }}
                                    className="inline-flex"
                                  >
                                    <ArrowUpRight
                                      className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
                                      aria-hidden="true"
                                    />
                                  </motion.span>
                                </motion.button>

                                {project.liveUrl && (
                                  <motion.a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -1.5, scale: 1.02 }}
                                    whileTap={{ scale: 0.94 }}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium text-[#4ADE80] hover:text-[#86EFAC] bg-[#14532D]/20 border border-[#22C55E]/30 hover:border-[#4ADE80]/50 transition-colors whitespace-nowrap"
                                  >
                                    <span>Visit Live Site</span>
                                    <motion.span
                                      animate={{ x: [0, 2, 0], y: [0, -2, 0] }}
                                      transition={{
                                        duration: 1.5,
                                        repeat: Infinity,
                                        repeatDelay: 2,
                                        ease: EDITORIAL_EASE,
                                      }}
                                      className="inline-flex"
                                    >
                                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                                    </motion.span>
                                  </motion.a>
                                )}
                              </div>
                            </SpotlightSurface>
                          </motion.article>
                        );
                      })}
                    </AnimatePresence>
                  </motion.div>
                </section>

                {/* Services Section */}
                <section
                  id="services-section"
                  className="border-t border-[#1E293B] bg-[#101B32]/65 backdrop-blur-md scroll-mt-16"
                >
                  <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-20 lg:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                      <div className="lg:col-span-4 space-y-3">
                        <RevealBlock y={12}>
                          <p className="text-xs font-medium text-[#60A5FA]">Services</p>
                        </RevealBlock>
                        <MaskedLineReveal delay={0.06}>
                          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F4F5]">
                            Focused web design built for calls, bookings, and leads.
                          </h2>
                        </MaskedLineReveal>
                      </div>

                      <div className="lg:col-span-8 divide-y divide-[#27272A] border-y border-[#27272A]">
                        {SERVICES.map((service, idx) => (
                          <motion.div
                            key={service.index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{
                              duration: 0.55,
                              delay: idx * 0.08,
                              ease: EDITORIAL_EASE,
                            }}
                            whileHover={{ x: 8 }}
                            className="group py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline transition-colors duration-200"
                          >
                            <div className="md:col-span-5 flex items-baseline gap-3">
                              <span className="font-mono text-sm text-[#60A5FA] group-hover:text-[#93C5FD] transition-colors tabular-nums shrink-0">
                                {service.index}
                              </span>
                              <h3 className="text-lg font-semibold text-[#F4F4F5] group-hover:text-[#60A5FA] transition-colors duration-200">
                                {service.title}
                              </h3>
                            </div>

                            <p className="md:col-span-7 text-sm leading-relaxed text-[#A1A1AA] group-hover:text-[#D4D4D8] transition-colors duration-200">
                              {service.description}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-[#18181B] flex items-center justify-end">
                      <motion.button
                        type="button"
                        onClick={() => navigateToPage('about', 'about')}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                        className="group inline-flex items-center gap-2 text-sm font-medium text-[#60A5FA] hover:text-[#93C5FD] transition-colors cursor-pointer"
                      >
                        <span>Next: About</span>
                        <motion.span
                          animate={{ x: [0, 4, 0] }}
                          transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 2, ease: EDITORIAL_EASE }}
                          className="inline-flex"
                        >
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </motion.span>
                      </motion.button>
                    </div>
                  </div>
                </section>
              </motion.div>
            )}

            {/* PAGE 2: ABOUT + GUARANTEES + CONTACT */}
            {activePage === 'about' && (
              <motion.div
                key="page-about"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                className="flex-1 flex flex-col"
              >
                <PageMountNotifier onMount={flushPendingScroll} />
                {/* About Section */}
                <section
                  id="about-section"
                  className="relative max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-16 lg:py-24 scroll-mt-16"
                >
                  <div
                    aria-hidden="true"
                    className="animate-ambient-glow pointer-events-none absolute top-4 left-0 w-[380px] h-[380px] rounded-full bg-[#2563EB]/10 blur-[110px]"
                  />

                  <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
                    {/* Portrait Column with 3D Interactive Tilt */}
                    <div className="lg:col-span-5">
                      <TiltMediaFrame className="group relative h-96 lg:h-full min-h-[420px] overflow-hidden rounded-2xl border border-[#1E2E4E] hover:border-[#3B82F6]/60 bg-[#0B1324] shadow-xl shadow-black/40 transition-colors duration-500">
                        <ResilientImage
                          src="/assets/aistudio/668901_f28459b2.png"
                          alt="Portrait of Fortune Allwell, CEO of FlameFix Web Design"
                          title="Fortune Allwell — CEO, FlameFix Web Design"
                          className="w-full h-full object-cover object-top transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] grayscale-[15%] group-hover:grayscale-0 group-hover:scale-[1.05] group-hover:brightness-105 will-change-transform"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1528]/40 via-transparent to-[#3B82F6]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        />
                      </TiltMediaFrame>
                    </div>

                    {/* Bio, Process & Toolkit */}
                    <div className="lg:col-span-7 flex flex-col justify-between space-y-10">
                      <div className="space-y-5">
                        <RevealBlock immediate y={12} delay={0.02}>
                          <p className="text-xs font-medium text-[#60A5FA]">
                            About · {DESIGNER_PROFILE.agencyName}
                          </p>
                        </RevealBlock>
                        <MaskedLineReveal immediate delay={0.08}>
                          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F4F5]">
                            Helping business, home service, hospitality, health &amp; wellness brands turn visitors into clients.
                          </h1>
                        </MaskedLineReveal>
                        <RevealBlock immediate y={16} delay={0.16}>
                          <p className="text-base leading-relaxed text-[#D4D4D8]">
                            Led by {DESIGNER_PROFILE.founderName}, CEO of {DESIGNER_PROFILE.agencyName},
                            we have spent the past two years crafting fast, mobile-first websites for
                            business brands, home service companies, health and wellness
                            studios, single-venue hospitality brands such as boutique hotels,
                            restaurants, and lounges, and professionals who need a sharp one-page
                            site. Every layout we build is engineered to earn immediate trust and
                            guide visitors straight into a call, booking, or WhatsApp message.
                          </p>
                        </RevealBlock>
                      </div>

                      {/* 3-Step Workflow */}
                      <div className="space-y-4">
                        <RevealBlock immediate y={12} delay={0.22}>
                          <h2 className="text-sm font-semibold text-[#F4F4F5]">
                            Collaboration Process
                          </h2>
                        </RevealBlock>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                          {PROCESS_STEPS.map((item, idx) => (
                            <motion.div
                              key={item.step}
                              initial={{ opacity: 0, y: 18 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: 0.25 }}
                              transition={{
                                duration: 0.55,
                                delay: 0.1 + idx * 0.08,
                                ease: EDITORIAL_EASE,
                              }}
                              whileHover={{ y: -3 }}
                              className="group relative space-y-2 border-t border-[#27272A] hover:border-[#3B82F6]/60 pt-4 transition-colors duration-200"
                            >
                              <div className="font-mono text-xs text-[#60A5FA] tabular-nums">
                                {item.step}
                              </div>
                              <div className="text-sm font-semibold text-[#F4F4F5] group-hover:text-[#60A5FA] transition-colors">
                                {item.title}
                              </div>
                              <p className="text-xs leading-relaxed text-[#A1A1AA]">{item.detail}</p>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Core Toolkit */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#27272A]">
                        {TOOLKIT_GROUPS.map((group, groupIdx) => (
                          <motion.div
                            key={group.label}
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{
                              duration: 0.5,
                              delay: groupIdx * 0.1,
                              ease: EDITORIAL_EASE,
                            }}
                            className="space-y-2"
                          >
                            <div className="text-xs font-medium text-[#71717A]">{group.label}</div>
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#E4E4E7]">
                              {group.items.map((tool, idx) => (
                                <span
                                  key={tool}
                                  className="inline-flex items-center gap-2.5 hover:text-[#60A5FA] transition-colors duration-150"
                                >
                                  <span>{tool}</span>
                                  {idx < group.items.length - 1 && (
                                    <span className="text-[#52525B]" aria-hidden="true">
                                      ·
                                    </span>
                                  )}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Process & Guarantees Section (replaces fabricated reviews) */}
                <section
                  id="guarantees-section"
                  className="border-t border-[#1E293B] bg-[#101C36]/45 backdrop-blur-md scroll-mt-16"
                >
                  <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-20 lg:py-24">
                    <div className="space-y-2 mb-12 max-w-xl">
                      <RevealBlock y={12}>
                        <p className="text-xs font-medium text-[#60A5FA]">Guarantees</p>
                      </RevealBlock>
                      <MaskedLineReveal delay={0.06}>
                        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F4F5]">
                          Built for fast turnaround, mobile clarity, and direct inquiries.
                        </h2>
                      </MaskedLineReveal>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {SERVICE_GUARANTEES.map((item, idx) => (
                        <motion.div
                          key={item.step}
                          initial={{ opacity: 0, y: 24, scale: 0.98 }}
                          whileInView={{ opacity: 1, y: 0, scale: 1 }}
                          viewport={{ once: true, amount: 0.05 }}
                          transition={{
                            duration: 0.58,
                            delay: idx * 0.09,
                            ease: EDITORIAL_EASE,
                          }}
                          whileHover={{ y: -5 }}
                          className="group rounded-2xl border border-[#1E2E4E] hover:border-[#3B82F6]/60 bg-[#0B1324]/92 backdrop-blur-md shadow-xl shadow-black/40 transition-colors duration-300"
                        >
                          <SpotlightSurface className="p-6 sm:p-7 h-full flex flex-col justify-between gap-6">
                            <div className="relative z-20 space-y-3">
                              <div className="font-mono text-xs text-[#60A5FA] tabular-nums">
                                {item.step}
                              </div>
                              <h3 className="text-lg font-semibold text-[#F4F4F5] group-hover:text-[#60A5FA] transition-colors duration-200">
                                {item.title}
                              </h3>
                              <p className="text-sm leading-relaxed text-[#D4D4D8]">{item.detail}</p>
                            </div>

                            <div className="relative z-20 pt-4 border-t border-[#18181B] flex items-center justify-between gap-3">
                              <span className="text-xs font-medium text-[#60A5FA]">
                                {item.highlight}
                              </span>
                            </div>
                          </SpotlightSurface>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* FAQ Section */}
                <section
                  id="faq-section"
                  className="border-t border-[#1E293B] bg-[#0F1B34]/45 backdrop-blur-md scroll-mt-16"
                >
                  <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-20 lg:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                      <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-24">
                        <RevealBlock y={12}>
                          <p className="text-xs font-medium text-[#60A5FA]">FAQ</p>
                        </RevealBlock>
                        <MaskedLineReveal delay={0.06}>
                          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F4F5]">
                            Common questions before getting started.
                          </h2>
                        </MaskedLineReveal>
                        <RevealBlock y={14} delay={0.12}>
                          <p className="text-sm leading-relaxed text-[#A1A1AA]">
                            Clear answers on timelines, mobile usability, booking integrations, and
                            how a risk-free live preview works.
                          </p>
                        </RevealBlock>
                      </div>

                      <div className="lg:col-span-8">
                        <FaqAccordion items={FAQ_ITEMS} />
                      </div>
                    </div>
                  </div>
                </section>

                {/* Contact Section */}
                <section
                  id="contact-section"
                  className="relative border-t border-[#1E293B] bg-[#12203D]/40 backdrop-blur-sm flex-1 scroll-mt-16"
                >
                  <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-20 lg:py-28">
                    <div className="max-w-3xl mx-auto space-y-8">
                      <div className="space-y-4">
                        <RevealBlock y={12}>
                          <p className="text-xs font-medium text-[#60A5FA]">Contact</p>
                        </RevealBlock>
                        <MaskedLineReveal delay={0.06}>
                          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F4F4F5] leading-[1.1]">
                            Ready to elevate your business online?
                          </h2>
                        </MaskedLineReveal>
                        <RevealBlock y={16} delay={0.12}>
                          <p className="text-base leading-relaxed text-[#D4D4D8] max-w-2xl">
                            Whether you run a growing business, home service company, clinic,
                            wellness brand, hospitality venue, or need a focused one-page site,
                            reach out to discuss your website.
                          </p>
                        </RevealBlock>
                      </div>

                      <RevealBlock y={20} delay={0.16}>
                        <ContactForm />
                      </RevealBlock>

                      <RevealBlock y={10} delay={0.2}>
                        <p className="text-center text-sm text-[#A1A1AA]">
                          We respond within 4 hours.
                        </p>
                      </RevealBlock>
                    </div>

                    <div className="mt-16 pt-8 border-t border-[#18181B] flex items-center justify-between gap-4">
                      <motion.button
                        type="button"
                        onClick={() => navigateToPage('home', 'services')}
                        whileHover={{ x: -4 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                        className="group inline-flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors cursor-pointer"
                      >
                        <motion.span
                          animate={{ x: [0, -3, 0] }}
                          transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 2.2, ease: EDITORIAL_EASE }}
                          className="inline-flex"
                        >
                          <ArrowLeft
                            className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
                            aria-hidden="true"
                          />
                        </motion.span>
                        <span>Previous: Services</span>
                      </motion.button>
                      <motion.button
                        type="button"
                        onClick={() => navigateToPage('home', 'home')}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                        className="group inline-flex items-center gap-2 text-sm font-medium text-[#60A5FA] hover:text-[#93C5FD] transition-colors cursor-pointer"
                      >
                        <span>Return Home</span>
                        <motion.span
                          animate={{ x: [0, 3, 0] }}
                          transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 2.2, ease: EDITORIAL_EASE }}
                          className="inline-flex"
                        >
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </motion.span>
                      </motion.button>
                    </div>
                  </div>
                </section>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* QUIET FOOTER */}
        <footer className="border-t border-[#1E293B] bg-[#0D1528]/85 backdrop-blur-md">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
            <div>
              © <span className="tabular-nums">2026</span> {DESIGNER_PROFILE.agencyName}. All rights reserved.
            </div>

            <div className="flex items-center gap-6">
              <motion.button
                type="button"
                onClick={() => navigateToPage('about', 'contact')}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="text-[#A1A1AA] hover:text-[#E4E4E7] transition-colors cursor-pointer whitespace-nowrap"
              >
                Contact
              </motion.button>
              <motion.button
                type="button"
                onClick={() => navigateToPage('home', 'home')}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors cursor-pointer whitespace-nowrap"
              >
                Home
              </motion.button>
            </div>
          </div>
        </footer>

        {/* CASE STUDY MODAL */}
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={handleModalNavigate}
          onInquireSimilar={handleInquireSimilar}
        />
      </div>
    </MotionConfig>
  );
}
