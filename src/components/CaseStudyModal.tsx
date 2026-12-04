import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface CaseStudyModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onInquireSimilar: (project: PortfolioProject) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onNavigate,
  onInquireSimilar,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onNavigate('prev');
      if (event.key === 'ArrowRight') onNavigate('next');
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#080F1E]/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0B1324] border border-[#1E2E4E] rounded-2xl shadow-2xl shadow-black/55"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#0B1324]/95 backdrop-blur-md border-b border-[#1E2E4E]">
              <div className="flex items-center gap-2 text-xs text-[#CBD5E1] min-w-0 truncate">
                <span>{project.client}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{project.year}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={`font-medium ${
                    project.isComingSoon
                      ? 'text-[#60A5FA]'
                      : project.isConcept
                        ? 'text-white'
                        : 'text-[#4ADE80]'
                  }`}
                >
                  {project.isComingSoon ? 'Coming soon' : project.isConcept ? 'Concept' : 'Live Site'}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <motion.button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.92 }}
                  aria-label="Previous project"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#263554] text-[#E4E4E7] hover:bg-[#182748] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => onNavigate('next')}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.92 }}
                  aria-label="Next project"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#263554] text-[#E4E4E7] hover:bg-[#182748] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={onClose}
                  whileHover={{ scale: 1.06, rotate: 90 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ duration: 0.18 }}
                  aria-label="Close case study"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#182748] text-[#F4F4F5] hover:bg-[#223560] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            {/* Media Showcase & Animated Switch */}
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                className="p-6 sm:p-8 space-y-8"
              >
                <div className="h-64 sm:h-96 overflow-hidden rounded-xl border border-[#1E2E4E] bg-[#09101E]">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    title={project.title}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Title & Key Outcome */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-8 border-b border-[#27272A]">
                  <div className="lg:col-span-2 space-y-3">
                    <h2
                      id="case-study-title"
                      className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F4F5]"
                    >
                      {project.title}
                    </h2>
                    <p className="text-base leading-relaxed text-[#CBD5E1]">{project.summary}</p>
                  </div>

                  <div className="space-y-3 lg:pl-6 lg:border-l border-[#27272A]">
                    <div>
                      <div className="text-xs text-[#CBD5E1] mb-1">Role</div>
                      <div className="text-sm font-medium text-[#F4F4F5]">{project.role}</div>
                    </div>
                    <div>
                      <div className="text-xs text-[#CBD5E1] mb-1">
                        {project.isConcept ? 'Concept Focus' : 'Project Focus'}
                      </div>
                      <div className="text-sm font-medium text-[#60A5FA]">
                        {project.projectFocus}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Challenge & Approach */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-[#F4F4F5]">The Challenge</h3>
                    <p className="text-sm leading-relaxed text-[#CBD5E1]">{project.challenge}</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-[#F4F4F5]">Design Approach</h3>
                    <p className="text-sm leading-relaxed text-[#CBD5E1]">{project.approach}</p>
                  </div>
                </div>

                {/* Deliverables & Action */}
                <div className="pt-6 border-t border-[#27272A] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <div className="text-xs text-[#CBD5E1] mb-1.5">Key Deliverables</div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#E4E4E7]">
                      {project.deliverables.map((item, idx) => (
                        <span key={item} className="inline-flex items-center gap-3">
                          <span>{item}</span>
                          {idx < project.deliverables.length - 1 && (
                            <span className="text-[#94A3B8]" aria-hidden="true">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -1.5, scale: 1.02 }}
                        whileTap={{ scale: 0.95 }}
                        className="group inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#F4F4F5] bg-[#182748] hover:bg-[#21345E] border border-[#2E4066] hover:border-[#4ADE80]/40 rounded-lg transition-colors whitespace-nowrap"
                      >
                        <span>Visit Live Site</span>
                        <motion.span
                          animate={{ x: [0, 2, 0], y: [0, -2, 0] }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            repeatDelay: 2.1,
                            ease: EDITORIAL_EASE,
                          }}
                          className="inline-flex"
                        >
                          <ArrowUpRight
                            className="w-4 h-4 text-[#4ADE80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </motion.span>
                      </motion.a>
                    )}

                    <motion.button
                      type="button"
                      onClick={() => onInquireSimilar(project)}
                      whileHover={{ y: -1.5, scale: 1.02 }}
                      whileTap={{ scale: 0.95 }}
                      className="cta-glow-ring cta-shimmer group inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Inquire About Similar Work</span>
                      <motion.span
                        animate={{ x: [0, 2, 0], y: [0, -2, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          repeatDelay: 2.1,
                          ease: EDITORIAL_EASE,
                        }}
                        className="inline-flex"
                      >
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </motion.span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
