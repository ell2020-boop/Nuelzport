import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { EDITORIAL_EASE, HairlineDivider, MaskedLineReveal } from './MotionPrimitives';

interface StickyShowcasePanelProps {
  project: PortfolioProject;
  index: number;
  total: number;
  onSelect: (project: PortfolioProject) => void;
}

export function StickyShowcasePanel({
  project,
  index,
  total,
  onSelect,
}: StickyShowcasePanelProps) {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.04, 1]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const counterCurrent = String(index + 1).padStart(2, '0');
  const counterTotal = String(total).padStart(2, '0');

  return (
    <article
      ref={containerRef}
      style={{ zIndex: index + 1 }}
      className="group sticky top-0 h-screen w-full overflow-hidden bg-[#09101E] border-t border-[#1E2E4E]/80 shadow-[0_-24px_60px_rgba(3,7,18,0.65)]"
    >
      {/* Scroll-Linked Parallax Background Image */}
      <motion.div
        style={prefersReduced ? undefined : { scale: imageScale, y: imageY }}
        className="absolute inset-0 will-change-transform"
      >
        <ResilientImage
          src={project.image}
          alt={project.imageAlt}
          title={project.title}
          width={project.imageWidth}
          height={project.imageHeight}
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
          ambientMotion={false}
          className="w-full h-full object-cover transition-[filter,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] group-hover:brightness-105 will-change-transform"
        />
      </motion.div>

      {/* Measured Gradient Scrims for High-Contrast Architectural Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060C18]/94 via-[#091223]/48 to-[#060C18]/58"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060C18]/78 via-[#081020]/30 to-transparent"
      />

      {/* Foreground Architectural Frame */}
      <div className="relative z-10 h-full max-w-[1360px] mx-auto px-5 sm:px-8 pt-20 sm:pt-24 pb-8 sm:pb-12 flex flex-col justify-between">
        {/* Top Row: Editorial Index Counter (01 / 06) + Status & Live Action */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-[#091223]/72 backdrop-blur-md border border-[#1E2E4E]/90">
            <span className="font-mono text-xs sm:text-sm tracking-[0.16em] text-[#93C5FD] tabular-nums">
              {counterCurrent} / {counterTotal}
            </span>
            <span className="text-[#64748B]" aria-hidden="true">
              ·
            </span>
            <span className="text-xs font-medium text-[#E2E8F0]">{project.category}</span>
            <span className="text-[#64748B]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-xs text-[#CBD5E1] tabular-nums">{project.year}</span>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#091223]/72 backdrop-blur-md border ${
                project.isComingSoon
                  ? 'border-[#3B82F6]/40 text-[#93C5FD]'
                  : project.isConcept
                    ? 'border-[#334155] text-[#F4F4F5]'
                    : 'border-[#22C55E]/35 text-[#4ADE80]'
              }`}
            >
              {!project.isConcept && !project.isComingSoon && (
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
              <span>
                {project.isComingSoon ? 'Coming soon' : project.isConcept ? 'Concept' : 'Live Site'}
              </span>
            </span>

            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1.5, scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-[#4ADE80] hover:text-[#86EFAC] bg-[#0B1F1A]/80 backdrop-blur-md border border-[#22C55E]/35 hover:border-[#4ADE80]/60 transition-colors whitespace-nowrap"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </motion.a>
            )}
          </div>
        </motion.div>

        {/* Bottom Corner Typography: Hairline Rule + Title + Location/Subtitle + Explore → */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="space-y-5"
        >
          <HairlineDivider className="bg-[#60A5FA]/35" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#93C5FD]">
                <span>{project.client}</span>
                <span className="text-[#64748B]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#CBD5E1]">{project.role}</span>
              </div>

              <MaskedLineReveal delay={0.05}>
                <h3 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#F4F4F5] leading-[1.1]">
                  {project.title}
                </h3>
              </MaskedLineReveal>

              <p className="text-sm sm:text-base leading-relaxed text-[#E2E8F0] line-clamp-3">
                {project.summary}
              </p>
            </div>

            <div className="flex items-center gap-5 shrink-0 pb-1">
              <motion.button
                type="button"
                onClick={() => onSelect(project)}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="group/btn inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#F4F4F5] hover:text-[#60A5FA] transition-colors cursor-pointer"
              >
                <span className="underline underline-offset-8 decoration-[#60A5FA]/70 group-hover/btn:decoration-[#60A5FA]">
                  Explore
                </span>
                <ArrowRight
                  className="w-4 h-4 text-[#60A5FA] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-1.5"
                  aria-hidden="true"
                />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </article>
  );
}
