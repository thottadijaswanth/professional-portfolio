import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers } from 'lucide-react';
import { SKILL_GROUPS, type SkillItem } from '../data/portfolio';
import { TechIcon } from './TechIcon';

const ease = [0.22, 1, 0.36, 1] as const;

export function Skills() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const allItems: (SkillItem & { category: string; accent: string })[] = SKILL_GROUPS.flatMap(
    (g) =>
      g.items.map((item) => ({
        ...item,
        category: g.title,
        accent: g.accent,
      }))
  );

  const visibleItems =
    selectedId === 'all'
      ? allItems
      : allItems.filter((item) => {
          const g = SKILL_GROUPS.find((x) => x.id === selectedId);
          return g ? item.category === g.title : true;
        });

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#F1EFFB] py-20 text-[#0F172A] md:py-28"
    >
      {/* Subtle colorful ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#7C3AED]/15 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#2563EB]/12 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[#7C3AED]/15 pb-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#7C3AED]/12 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#7C3AED] uppercase">
              <Layers className="h-3.5 w-3.5" />
              02 · Tech Stack &amp; Skills
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F172A] md:text-5xl">
              Technologies I{' '}
              <span className="bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#14B8A6] bg-clip-text font-serif font-normal italic text-transparent">
                build with.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-600">
            Recognizable brand icons for every language, framework, data library, and tool verified across my projects and training.
          </p>
        </div>

        {/* Colorful Filter Pills */}
        <div className="mb-10 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedId('all')}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition-all ${
              selectedId === 'all'
                ? 'bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#FF6B4A] text-white shadow-md shadow-[#7C3AED]/25'
                : 'border border-slate-300/80 bg-white text-slate-700 hover:border-[#7C3AED] hover:text-[#7C3AED]'
            }`}
          >
            All Skills ({allItems.length})
          </button>

          {SKILL_GROUPS.map((group) => {
            const active = selectedId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedId(group.id)}
                className="rounded-full px-5 py-2 text-xs font-semibold transition-all"
                style={
                  active
                    ? {
                        backgroundColor: group.accent,
                        color: '#FFFFFF',
                        boxShadow: `0 8px 20px ${group.accent}38`,
                      }
                    : {
                        backgroundColor: '#FFFFFF',
                        color: '#334155',
                        border: '1px solid rgba(148,163,184,0.45)',
                      }
                }
              >
                {group.title} ({group.items.length})
              </button>
            );
          })}
        </div>

        {/* Interactive Authentic Brand Icon Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((skill, idx) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.018, 0.25), ease }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-white/90 bg-white p-5 text-center shadow-sm shadow-slate-200/70 transition-shadow duration-300 hover:shadow-xl"
                style={{
                  boxShadow: '0 4px 16px rgba(15, 23, 42, 0.045)',
                }}
              >
                {/* Hover top color strip */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  style={{ backgroundColor: skill.brandColor }}
                />

                {/* Icon Tile */}
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                  style={{
                    backgroundColor: `${skill.brandColor}14`,
                    color: skill.brandColor,
                  }}
                >
                  <TechIcon iconKey={skill.iconKey} className="h-7 w-7" />
                </div>

                <h3 className="mt-3.5 text-sm font-bold text-[#0F172A]">{skill.name}</h3>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-500">
                  {skill.context}
                </p>

                {skill.usedIn && (
                  <span
                    className="mt-3 inline-block rounded-full px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.06em]"
                    style={{
                      backgroundColor: `${skill.brandColor}12`,
                      color: skill.brandColor,
                    }}
                  >
                    {skill.usedIn}
                  </span>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
