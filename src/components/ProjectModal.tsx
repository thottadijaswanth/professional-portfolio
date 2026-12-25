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
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[140] flex items-center justify-center p-3 backdrop-blur-[2px] md:p-6"
          style={{ backgroundColor: 'var(--overlay-scrim)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-paper)] text-[var(--text-primary)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-rule)] px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {project.index}
                </span>
                <h3 className="text-lg font-medium tracking-[-0.02em]">{project.name}</h3>
                <span className="hidden font-mono text-[10px] tracking-[0.1em] text-[var(--text-muted)] uppercase sm:inline">
                  {project.category}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center border border-[var(--border-rule)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 md:p-8">
              {project.plates.length > 0 && activePlate ? (
                <div className="mb-8">
                  <div className="relative border border-[var(--border-rule)] bg-[var(--bg-surface)] p-2">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activePlate.src}
                        src={activePlate.src}
                        alt={`${project.name} — ${activePlate.label}`}
                        initial={{ opacity: 0.4 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0.4 }}
                        transition={{ duration: 0.2 }}
                        className="aspect-[16/10] w-full bg-[#FFFFFF] object-contain"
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
                          className="absolute left-4 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPlateIdx((i) => (i + 1) % project.plates.length)}
                          aria-label="Next screenshot"
                          className="absolute right-4 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[var(--text-body)]">
                      <span className="mr-2 font-mono text-[var(--accent)]">
                        {plateIdx + 1}/{project.plates.length}
                      </span>
                      {activePlate.caption}
                    </p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {project.plates.map((plate, i) => (
                        <button
                          key={plate.src}
                          type="button"
                          onClick={() => setPlateIdx(i)}
                          className={`border-b py-0.5 font-mono text-[10px] uppercase transition-colors ${
                            i === plateIdx
                              ? 'border-[var(--accent)] font-medium text-[var(--text-primary)]'
                              : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                          }`}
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

              <div className="grid grid-cols-1 gap-8 border-t border-[var(--border-rule)] pt-7 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                      Overview
                    </p>
                    <p className="mt-2 text-sm font-light leading-relaxed text-[var(--text-primary)]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="border-t border-[var(--border-rule)] pt-4">
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                        Problem
                      </p>
                      <p className="mt-2 text-[13px] font-light leading-relaxed text-[var(--text-body)]">
                        {project.problem}
                      </p>
                    </div>
                    <div className="border-t border-[var(--border-rule)] pt-4">
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--accent)] uppercase">
                        Approach
                      </p>
                      <p className="mt-2 text-[13px] font-light leading-relaxed text-[var(--text-body)]">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[var(--border-rule)] pt-4">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                      Key features
                    </p>
                    <ul className="mt-3 space-y-2">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[13px] font-light leading-relaxed text-[var(--text-body)]"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--accent)]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="border border-[var(--border-rule)] bg-[var(--bg-card)] p-5">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                      Stack
                    </p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      {project.techKeys.map((k, i) => (
                        <span
                          key={k}
                          className="inline-flex items-center gap-1.5 text-xs text-[var(--text-body)]"
                        >
                          <TechIcon iconKey={k} className="h-3.5 w-3.5 text-[var(--accent)]" />
                          {project.stack[i] || k}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5 border-t border-[var(--border-rule)] pt-5 text-xs font-medium">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between bg-[var(--accent)] px-4 py-3 text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
                        >
                          Open live demo
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                      {project.releaseUrl && (
                        <a
                          href={project.releaseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between border border-[var(--border-strong)] bg-[var(--bg-paper)] px-4 py-3 text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                        >
                          Download {project.releaseLabel || 'release'}
                          <Download className="h-4 w-4" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between border border-[var(--border-strong)] bg-[var(--bg-paper)] px-4 py-3 text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <GithubIcon className="h-3.5 w-3.5" />
                            View source on GitHub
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
