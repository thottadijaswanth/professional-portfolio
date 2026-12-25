import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { GithubIcon } from './BrandIcons';
import { DotLinkBoard } from './DotLinkBoard';
import { TechIcon } from './TechIcon';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialPlateIndex?: number;
  onClose: () => void;
}

export function ProjectModal({
  project,
  initialPlateIndex = 0,
  onClose,
}: ProjectModalProps) {
  const [plateIdx, setPlateIdx] = useState(initialPlateIndex);

  useEffect(() => {
    setPlateIdx(initialPlateIndex);
  }, [project, initialPlateIndex]);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (!project.plates.length) return;
      if (e.key === 'ArrowRight') setPlateIdx((i) => (i + 1) % project.plates.length);
      if (e.key === 'ArrowLeft')
        setPlateIdx((i) => (i - 1 + project.plates.length) % project.plates.length);
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const activePlate = project?.plates[plateIdx];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} case study`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[140] flex items-center justify-center bg-[#060916]/90 p-3 backdrop-blur-md md:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0F172A] text-white shadow-2xl"
          >
            {/* Accent bar */}
            <div className="h-1.5 w-full" style={{ backgroundColor: project.accent }} />

            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-8">
              <div className="flex items-center gap-3">
                <span
                  className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold text-white"
                  style={{ backgroundColor: project.accent }}
                >
                  {project.index}
                </span>
                <h3 className="text-lg font-bold md:text-xl">{project.name}</h3>
                <span className="hidden font-mono text-[10px] tracking-[0.1em] text-slate-400 uppercase sm:inline">
                  {project.category}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project modal"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 md:p-8">
              {project.plates.length > 0 && activePlate ? (
                <div className="mb-8">
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080E1C]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activePlate.src}
                        src={activePlate.src}
                        alt={`${project.name} — ${activePlate.label}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="aspect-[16/10] w-full object-contain"
                      />
                    </AnimatePresence>

                    {project.plates.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setPlateIdx(
                              (i) => (i - 1 + project.plates.length) % project.plates.length
                            )
                          }
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#0F172A]/85 text-white shadow-lg transition-colors hover:bg-white hover:text-[#0F172A]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPlateIdx((i) => (i + 1) % project.plates.length)}
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#0F172A]/85 text-white shadow-lg transition-colors hover:bg-white hover:text-[#0F172A]"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-300">
                      <span className="mr-2 font-mono font-bold" style={{ color: project.accent }}>
                        {plateIdx + 1} / {project.plates.length}
                      </span>
                      {activePlate.caption}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.plates.map((plate, i) => (
                        <button
                          key={plate.src}
                          type="button"
                          onClick={() => setPlateIdx(i)}
                          className="rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase transition-colors"
                          style={
                            i === plateIdx
                              ? { backgroundColor: project.accent, color: '#fff' }
                              : {
                                  backgroundColor: 'rgba(255,255,255,0.06)',
                                  color: '#CBD5E1',
                                }
                          }
                        >
                          {plate.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mx-auto mb-8 max-w-md">
                  <DotLinkBoard />
                </div>
              )}

              <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <p
                      className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase"
                      style={{ color: project.accent }}
                    >
                      Overview
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-slate-200">
                      {project.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                      <p className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                        The Problem
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {project.problem}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                      <p
                        className="font-mono text-[10px] tracking-[0.14em] uppercase"
                        style={{ color: project.accent }}
                      >
                        The Approach
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-200">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                      Key Engineering Features
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-200"
                        >
                          <span
                            className="mt-2 h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: project.accent }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-white/10 bg-[#0A1020] p-6">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                      Technology Stack
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.techKeys.map((k) => (
                        <span
                          key={k}
                          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06]"
                          style={{ color: project.accent }}
                        >
                          <TechIcon iconKey={k} className="h-4 w-4" />
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-full px-5 py-3 text-xs font-semibold text-white transition-all hover:brightness-110"
                          style={{ backgroundColor: project.accent }}
                        >
                          Open Live Demo
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                      {project.releaseUrl && (
                        <a
                          href={project.releaseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-slate-200"
                        >
                          Download {project.releaseLabel || 'Release'}
                          <Download className="h-4 w-4" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-full border border-white/20 px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                        >
                          <span className="inline-flex items-center gap-2">
                            <GithubIcon className="h-3.5 w-3.5" />
                            View Source on GitHub
                          </span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
