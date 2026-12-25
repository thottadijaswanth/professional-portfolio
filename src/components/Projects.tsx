import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Layers,
  Maximize2,
  Rocket,
  Terminal,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { GithubIcon } from './BrandIcons';
import { DotLinkBoard } from './DotLinkBoard';
import { Magnetic } from './MagneticButton';
import { TechIcon } from './TechIcon';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem, initialPlate?: number) => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

function ProjectTechIcons({ techKeys, accent }: { techKeys: string[]; accent: string }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      {techKeys.map((key) => (
        <span
          key={key}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-slate-200 transition-all hover:scale-110"
          style={{ color: accent }}
          title={key}
        >
          <TechIcon iconKey={key} className="h-4 w-4" />
        </span>
      ))}
    </div>
  );
}

function ProjectActions({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: () => void;
}) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      <Magnetic strength={0.2}>
        <button
          type="button"
          onClick={onSelect}
          data-cursor="CASE"
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition-all hover:brightness-110"
          style={{
            backgroundColor: project.accent,
            boxShadow: `0 10px 24px ${project.accent}40`,
          }}
        >
          <Maximize2 className="h-3.5 w-3.5" />
          Explore Project
        </button>
      </Magnetic>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="LIVE"
          className="group inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/[0.12]"
        >
          Live Demo
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      )}

      {project.releaseUrl && (
        <a
          href={project.releaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/[0.12]"
        >
          <Download className="h-3.5 w-3.5" />
          {project.releaseLabel || 'Release'}
        </a>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/[0.12]"
        >
          <GithubIcon className="h-3.5 w-3.5" />
          GitHub
        </a>
      )}
    </div>
  );
}

/* 01. ResumeIQ — Electric Blue Split with Live Tabbed Frame */
function ResumeIQShowcase({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (idx?: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const plate = project.plates[idx];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease }}
      className="grid grid-cols-1 gap-10 rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#131F3F] via-[#101A36] to-[#0D152C] p-6 md:p-10 lg:grid-cols-12 lg:items-center"
    >
      <div className="lg:col-span-5">
        <span
          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase"
          style={{ color: '#93C5FD', backgroundColor: project.accentSoft }}
        >
          {project.index} · {project.category}
        </span>

        <h3 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-white md:text-5xl">
          {project.name}
        </h3>
        <p className="mt-2 font-serif text-xl italic text-[#60A5FA] md:text-2xl">
          {project.tagline}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.summary}</p>
        <ProjectTechIcons techKeys={project.techKeys} accent="#60A5FA" />
        <ProjectActions project={project} onSelect={() => onSelect(idx)} />
      </div>

      <div className="lg:col-span-7">
        <div
          data-cursor="INSPECT"
          onClick={() => onSelect(idx)}
          className="group overflow-hidden rounded-2xl border border-[#3B82F6]/30 bg-[#080E1C] p-2 shadow-2xl shadow-[#2563EB]/15"
        >
          <div className="overflow-hidden rounded-xl bg-white">
            <AnimatePresence mode="wait">
              <motion.img
                key={plate.src}
                src={plate.src}
                alt={`ResumeIQ — ${plate.label}`}
                loading="lazy"
                initial={{ opacity: 0.45 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.45 }}
                transition={{ duration: 0.25 }}
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.plates.slice(0, 5).map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setIdx(i)}
              className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] transition-all ${
                idx === i
                  ? 'bg-[#3B82F6] text-white'
                  : 'border border-white/12 bg-white/[0.04] text-slate-300 hover:border-[#3B82F6]/60'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

/* 02. DataLens — Teal Full-Width Cinema Stage + Filmstrip */
function DataLensShowcase({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (idx?: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const featured = project.plates.slice(0, 6);
  const active = featured[idx];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease }}
      className="rounded-[2rem] border border-[#14B8A6]/25 bg-gradient-to-br from-[#0A2229] via-[#0C192A] to-[#0B1224] p-6 md:p-10"
    >
      <div className="mb-8 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase"
            style={{ color: '#5EEAD4', backgroundColor: project.accentSoft }}
          >
            {project.index} · {project.category}
          </span>
          <h3 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-white md:text-6xl">
            {project.name}
          </h3>
          <p className="mt-2 font-serif text-xl italic text-[#2DD4BF] md:text-2xl">
            {project.tagline}
          </p>
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm leading-relaxed text-slate-300">{project.summary}</p>
          <ProjectTechIcons techKeys={project.techKeys} accent="#2DD4BF" />
          <ProjectActions project={project} onSelect={() => onSelect(idx)} />
        </div>
      </div>

      <div
        data-cursor="ZOOM"
        onClick={() => onSelect(idx)}
        className="group relative overflow-hidden rounded-2xl border border-[#14B8A6]/30 bg-[#070B14] shadow-2xl shadow-[#14B8A6]/10"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={active.src}
            src={active.src}
            alt={`DataLens — ${active.label}`}
            loading="lazy"
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.25 }}
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.015] md:aspect-[16/9]"
          />
        </AnimatePresence>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {featured.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setIdx(i)}
            className={`overflow-hidden rounded-xl border-2 transition-all ${
              i === idx
                ? 'border-[#14B8A6] opacity-100'
                : 'border-white/10 opacity-55 hover:opacity-95'
            }`}
          >
            <img
              src={p.src}
              alt={p.label}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </button>
        ))}
      </div>
    </motion.article>
  );
}

/* 03. CompileX — Violet Browser IDE Chrome */
function CompileXShowcase({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (idx?: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const plate = project.plates[idx];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease }}
      className="grid grid-cols-1 gap-10 rounded-[2rem] border border-[#8B5CF6]/25 bg-gradient-to-br from-[#1B1338] via-[#131530] to-[#0D1329] p-6 md:p-10 lg:grid-cols-12 lg:items-center"
    >
      <div className="order-2 lg:order-1 lg:col-span-7">
        <div className="overflow-hidden rounded-2xl border border-[#8B5CF6]/35 bg-[#0D1020] shadow-2xl shadow-[#7C3AED]/20">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#151833] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B4A]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#14B8A6]" />
              <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-300">
                <Terminal className="h-3 w-3 text-[#A78BFA]" />
                compilex.workers.dev
              </span>
            </div>
            <div className="flex gap-1">
              {project.plates.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold uppercase transition-colors ${
                    idx === i
                      ? 'bg-[#8B5CF6] text-white'
                      : 'text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          <div data-cursor="INSPECT" onClick={() => onSelect(idx)} className="group bg-white">
            <img
              src={plate.src}
              alt={`CompileX — ${plate.label}`}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>

      <div className="order-1 lg:order-2 lg:col-span-5">
        <span
          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase"
          style={{ color: '#C4B5FD', backgroundColor: project.accentSoft }}
        >
          {project.index} · {project.category}
        </span>
        <h3 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-white md:text-5xl">
          {project.name}
        </h3>
        <p className="mt-2 font-serif text-xl italic text-[#A78BFA] md:text-2xl">
          {project.tagline}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.summary}</p>
        <ProjectTechIcons techKeys={project.techKeys} accent="#A78BFA" />
        <ProjectActions project={project} onSelect={() => onSelect(idx)} />
      </div>
    </motion.article>
  );
}

/* 04. Memoir — Amber Sanctuary Diptych with Parallax */
function MemoirShowcase({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (idx?: number) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const topY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const bottomY = useTransform(scrollYProgress, [0, 1], [-12, 18]);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease }}
      className="grid grid-cols-1 gap-10 rounded-[2rem] border border-[#F59E0B]/25 bg-gradient-to-br from-[#231B12] via-[#13192D] to-[#0B1224] p-6 md:p-10 lg:grid-cols-12 lg:items-center"
    >
      <div className="lg:col-span-5">
        <span
          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase"
          style={{ color: '#FCD34D', backgroundColor: project.accentSoft }}
        >
          {project.index} · {project.category}
        </span>
        <h3 className="mt-4 font-serif text-5xl italic text-white md:text-6xl">
          {project.name}
        </h3>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-[#FBBF24]">
          {project.tagline}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.summary}</p>
        <ProjectTechIcons techKeys={project.techKeys} accent="#FBBF24" />
        <ProjectActions project={project} onSelect={() => onSelect(0)} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-start lg:col-span-7">
        <motion.div
          style={{ y: topY }}
          onClick={() => onSelect(0)}
          data-cursor="VIEW"
          className="group overflow-hidden rounded-2xl border border-[#F59E0B]/30 bg-[#070D1B] p-1.5 shadow-xl sm:col-span-8"
        >
          <img
            src={project.plates[0].src}
            alt="Memoir — Home"
            loading="lazy"
            className="aspect-[16/10] w-full rounded-xl object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </motion.div>

        <motion.div
          style={{ y: bottomY }}
          onClick={() => onSelect(2)}
          data-cursor="VAULT"
          className="group overflow-hidden rounded-2xl border border-white/15 bg-[#070D1B] p-1.5 shadow-xl sm:col-span-4 sm:mt-14"
        >
          <img
            src={project.plates[2].src}
            alt="Memoir — Windows Hello Unlock"
            loading="lazy"
            className="aspect-square w-full rounded-xl object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </motion.div>

        <div
          onClick={() => onSelect(1)}
          data-cursor="EDITOR"
          className="group hidden overflow-hidden rounded-2xl border border-white/15 bg-[#070D1B] p-1.5 shadow-xl sm:col-span-9 sm:col-start-4 sm:block"
        >
          <img
            src={project.plates[1].src}
            alt="Memoir — Journal Editor"
            loading="lazy"
            className="aspect-[16/8] w-full rounded-xl object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </div>
      </div>
    </motion.article>
  );
}

/* 05. ResumeCraft — Crisp White & Coral Contrast Studio */
function ResumeCraftShowcase({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (idx?: number) => void;
}) {
  const [idx, setIdx] = useState(0);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease }}
      className="grid grid-cols-1 gap-10 rounded-[2rem] border border-[#FF6B4A]/25 bg-gradient-to-br from-[#2B1722] via-[#171832] to-[#0D1328] p-6 md:p-10 lg:grid-cols-12 lg:items-center"
    >
      <div className="order-2 lg:order-1 lg:col-span-7">
        <div
          onClick={() => onSelect(idx)}
          data-cursor="INSPECT"
          className="group rounded-2xl bg-[#FAF8F5] p-4 shadow-2xl md:p-5"
        >
          <div className="overflow-hidden rounded-xl border border-slate-200 shadow-lg">
            <img
              src={project.plates[idx].src}
              alt={`ResumeCraft — ${project.plates[idx].label}`}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.015]"
            />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-600">
              Live A4 Print Preview Engine
            </span>
            <div className="flex gap-1.5">
              {project.plates.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIdx(i);
                  }}
                  className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase ${
                    idx === i
                      ? 'bg-[#FF6B4A] text-white'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="order-1 lg:order-2 lg:col-span-5">
        <span
          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase"
          style={{ color: '#FCA5A5', backgroundColor: project.accentSoft }}
        >
          {project.index} · {project.category}
        </span>
        <h3 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-white md:text-5xl">
          {project.name}
        </h3>
        <p className="mt-2 font-serif text-xl italic text-[#FF8C73] md:text-2xl">
          {project.tagline}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.summary}</p>
        <ProjectTechIcons techKeys={project.techKeys} accent="#FF8C73" />
        <ProjectActions project={project} onSelect={() => onSelect(idx)} />
      </div>
    </motion.article>
  );
}

/* 06. DotLink — Sky-Blue Real Android Screens + Playable Demo Toggle */
function DotLinkShowcase({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (idx?: number) => void;
}) {
  const [mode, setMode] = useState<'screens' | 'demo'>('screens');

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease }}
      className="grid grid-cols-1 gap-10 rounded-[2rem] border border-[#0EA5E9]/25 bg-gradient-to-br from-[#0B233D] via-[#0E1930] to-[#0B1224] p-6 md:p-10 lg:grid-cols-12 lg:items-center"
    >
      <div className="lg:col-span-5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase"
            style={{ color: '#7DD3FC', backgroundColor: project.accentSoft }}
          >
            {project.index} · {project.category}
          </span>
          {project.status && (
            <span className="rounded-full bg-[#10B981]/20 px-3 py-1 font-mono text-[10px] font-semibold uppercase text-[#6EE7B7]">
              {project.status}
            </span>
          )}
        </div>
        <h3 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-white md:text-5xl">
          {project.name}
        </h3>
        <p className="mt-2 font-serif text-xl italic text-[#38BDF8] md:text-2xl">
          {project.tagline}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.summary}</p>

        {project.highlights && (
          <div className="mt-5 grid grid-cols-2 gap-2">
            {project.highlights.map((h) => (
              <div
                key={h}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 font-mono text-[11px] text-slate-200"
              >
                <Layers className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                {h}
              </div>
            ))}
          </div>
        )}

        <ProjectTechIcons techKeys={project.techKeys} accent="#38BDF8" />
        <ProjectActions project={project} onSelect={() => onSelect(0)} />
      </div>

      <div className="lg:col-span-7">
        <div className="mb-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode('screens')}
            className={`rounded-full px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-all ${
              mode === 'screens'
                ? 'bg-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/30'
                : 'border border-white/15 bg-white/[0.05] text-slate-300 hover:border-[#0EA5E9]'
            }`}
          >
            App Screens ({project.plates.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('demo')}
            className={`rounded-full px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-all ${
              mode === 'demo'
                ? 'bg-[#10B981] text-white shadow-md shadow-[#10B981]/30'
                : 'border border-white/15 bg-white/[0.05] text-slate-300 hover:border-[#10B981]'
            }`}
          >
            Try Mini Demo
          </button>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'screens' ? (
            <motion.div
              key="screens"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-[#080F1E] p-4 sm:grid-cols-4"
            >
              {project.plates.map((plate, i) => (
                <button
                  key={plate.src}
                  type="button"
                  onClick={() => onSelect(i)}
                  data-cursor="VIEW"
                  className="group overflow-hidden rounded-xl border border-white/10 bg-[#0B1224] p-1 transition-all hover:-translate-y-1 hover:border-[#38BDF8]"
                >
                  <div className="overflow-hidden rounded-lg bg-white">
                    <img
                      src={plate.src}
                      alt={`DotLink — ${plate.label}`}
                      loading="lazy"
                      className="aspect-[9/19.5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="block truncate py-2 text-center font-mono text-[9px] font-semibold uppercase text-slate-300 group-hover:text-[#38BDF8]">
                    {plate.label}
                  </span>
                </button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="demo"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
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
      className="relative overflow-hidden bg-[#0E152B] py-20 text-white md:py-28"
    >
      <div className="bg-grid-navy pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#38BDF8] uppercase">
              <Rocket className="h-3.5 w-3.5" />
              03 · Featured Projects
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white md:text-5xl lg:text-6xl">
              Software built to{' '}
              <span className="bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#FF6B4A] bg-clip-text font-serif font-normal italic text-transparent">
                make an impact.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-300">
            Six distinct builds across AI/NLP, analytics, browser IDEs, encrypted mobile vaults, document engines, and puzzle games.
          </p>
        </div>

        <div className="space-y-10 md:space-y-12">
          {PROJECTS.map((project) => {
            const open = (idx?: number) => onSelectProject(project, idx ?? 0);
            switch (project.layoutVariant) {
              case 'resumeiq':
                return <ResumeIQShowcase key={project.id} project={project} onSelect={open} />;
              case 'datalens':
                return <DataLensShowcase key={project.id} project={project} onSelect={open} />;
              case 'compilex':
                return <CompileXShowcase key={project.id} project={project} onSelect={open} />;
              case 'memoir':
                return <MemoirShowcase key={project.id} project={project} onSelect={open} />;
              case 'resumecraft':
                return <ResumeCraftShowcase key={project.id} project={project} onSelect={open} />;
              case 'dotlink':
                return <DotLinkShowcase key={project.id} project={project} onSelect={open} />;
            }
          })}
        </div>
      </div>
    </section>
  );
}
