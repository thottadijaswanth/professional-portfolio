import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { GithubIcon } from './BrandIcons';
import { DotLinkBoard } from './DotLinkBoard';
import { TechIcon } from './TechIcon';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem, initialPlate?: number) => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

function ProjectMeta({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: () => void;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 font-mono text-[11px] text-[#777777]">
        <span>{project.index}</span>
        <span>·</span>
        <span>{project.category}</span>
        {project.status && (
          <>
            <span>·</span>
            <span className="text-[#1E3A5F]">{project.status}</span>
          </>
        )}
      </div>

      <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em] text-[#171717] md:text-[2rem]">
        {project.name}
      </h3>
      <p className="mt-1.5 text-[15px] font-normal text-[#1E3A5F]">{project.tagline}</p>

      <p className="mt-4 text-sm font-light leading-[1.75] text-[#4A4A46]">
        {project.summary}
      </p>

      {/* Authentic subtle tech list */}
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E2E2DD] pt-4 text-xs text-[#52524E]">
        {project.techKeys.map((key, i) => (
          <span key={key} className="inline-flex items-center gap-1.5">
            <TechIcon iconKey={key} className="h-3.5 w-3.5 text-[#777777]" />
            <span>{project.stack[i] || key}</span>
          </span>
        ))}
      </div>

      {/* Minimal Action Links */}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] font-medium">
        <button
          type="button"
          onClick={onSelect}
          data-cursor="OPEN"
          className="bg-[#1E3A5F] px-4 py-2 text-[#F7F7F5] transition-colors hover:bg-[#152A47]"
        >
          Case study
        </button>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-[#171717] hover:text-[#1E3A5F]"
          >
            Live demo
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-[#171717] hover:text-[#1E3A5F]"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>
        )}

        {project.releaseUrl && (
          <a
            href={project.releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-[#52524E] hover:text-[#171717]"
          >
            <Download className="h-3.5 w-3.5" />
            {project.releaseLabel || 'Release'}
          </a>
        )}
      </div>
    </div>
  );
}

function StandardProjectRow({
  project,
  reversed,
  onSelect,
}: {
  project: ProjectItem;
  reversed: boolean;
  onSelect: (idx?: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const plate = project.plates[idx];
  const tabs = project.plates.slice(0, 5);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease }}
      className="grid grid-cols-1 gap-10 py-14 md:py-20 lg:grid-cols-12 lg:items-center lg:gap-14"
    >
      <div className={reversed ? 'lg:order-2 lg:col-span-5' : 'lg:col-span-5'}>
        <ProjectMeta project={project} onSelect={() => onSelect(idx)} />
      </div>

      <div className={reversed ? 'lg:order-1 lg:col-span-7' : 'lg:col-span-7'}>
        <div
          onClick={() => onSelect(idx)}
          data-cursor="ZOOM"
          className="group overflow-hidden border border-[#E2E2DD] bg-[#EFEFEC] p-2.5 md:p-3"
        >
          <div className="overflow-hidden border border-[#E2E2DD] bg-white">
            <AnimatePresence mode="wait">
              <motion.img
                key={plate.src}
                src={plate.src}
                alt={`${project.name} — ${plate.label}`}
                loading="lazy"
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.5 }}
                transition={{ duration: 0.22 }}
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {tabs.map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setIdx(i)}
                className={`border-b py-1 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors ${
                  idx === i
                    ? 'border-[#1E3A5F] font-medium text-[#171717]'
                    : 'border-transparent text-[#777777] hover:text-[#171717]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-[10px] text-[#777777]">
            {project.plates.length} screens
          </span>
        </div>
      </div>
    </motion.article>
  );
}

function DotLinkRow({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (idx?: number) => void;
}) {
  const [mode, setMode] = useState<'screens' | 'demo'>('screens');

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease }}
      className="grid grid-cols-1 gap-10 py-14 md:py-20 lg:grid-cols-12 lg:items-center lg:gap-14"
    >
      <div className="lg:order-2 lg:col-span-5">
        <ProjectMeta project={project} onSelect={() => onSelect(0)} />
      </div>

      <div className="lg:order-1 lg:col-span-7">
        <div className="mb-3 flex gap-5 border-b border-[#E2E2DD]">
          <button
            type="button"
            onClick={() => setMode('screens')}
            className={`-mb-[1px] border-b pb-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
              mode === 'screens'
                ? 'border-[#1E3A5F] font-medium text-[#171717]'
                : 'border-transparent text-[#777777] hover:text-[#171717]'
            }`}
          >
            App screens ({project.plates.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('demo')}
            className={`-mb-[1px] border-b pb-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
              mode === 'demo'
                ? 'border-[#1E3A5F] font-medium text-[#171717]'
                : 'border-transparent text-[#777777] hover:text-[#171717]'
            }`}
          >
            Interactive demo
          </button>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'screens' ? (
            <motion.div
              key="screens"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-2 gap-3 border border-[#E2E2DD] bg-[#EFEFEC] p-3 sm:grid-cols-4"
            >
              {project.plates.map((plate, i) => (
                <button
                  key={plate.src}
                  type="button"
                  onClick={() => onSelect(i)}
                  data-cursor="VIEW"
                  className="group overflow-hidden border border-[#E2E2DD] bg-white p-1 text-left transition-colors hover:border-[#1E3A5F]"
                >
                  <img
                    src={plate.src}
                    alt={`DotLink — ${plate.label}`}
                    loading="lazy"
                    className="aspect-[9/19.5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="block truncate py-1.5 text-center font-mono text-[9px] uppercase tracking-[0.08em] text-[#777777] group-hover:text-[#1E3A5F]">
                    {plate.label}
                  </span>
                </button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="demo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <DotLinkBoard />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="border-b border-[#E2E2DD] bg-[#F7F7F5] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E2DD] pb-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#777777] uppercase">
              03 / Selected work
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium tracking-[-0.03em] text-[#171717]">
              Projects
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light text-[#52524E]">
            Six applications across web, mobile, AI/NLP, analytics, and developer tooling.
          </p>
        </div>

        <div className="divide-y divide-[#E2E2DD]">
          {PROJECTS.map((project, idx) => {
            const open = (plateIdx?: number) => onSelectProject(project, plateIdx ?? 0);
            if (project.layoutVariant === 'dotlink') {
              return <DotLinkRow key={project.id} project={project} onSelect={open} />;
            }
            return (
              <StandardProjectRow
                key={project.id}
                project={project}
                reversed={idx % 2 === 1}
                onSelect={open}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
