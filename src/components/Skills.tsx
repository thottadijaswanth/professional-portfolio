import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';
import { TechIcon } from './TechIcon';

const ease = [0.22, 1, 0.36, 1] as const;

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-[var(--border-rule)] bg-[var(--bg-surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-rule)] pb-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
              02 / Skills
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
              Technical stack
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light text-[var(--text-body)]">
            Technologies, frameworks, and computer science fundamentals used across shipped projects and training.
          </p>
        </div>

        <div className="divide-y divide-[var(--border-rule)] border-b border-[var(--border-rule)]">
          {SKILL_GROUPS.map((group, gi) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: gi * 0.04, ease }}
              className="grid grid-cols-1 gap-5 py-7 md:grid-cols-12 md:items-start md:gap-8"
            >
              <div className="md:col-span-4">
                <h3 className="text-sm font-medium tracking-[-0.01em] text-[var(--text-primary)]">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-3.5 md:col-span-8">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="group inline-flex items-center gap-2 text-[14px] text-[var(--text-body)] transition-colors hover:text-[var(--accent)]"
                  >
                    <TechIcon
                      iconKey={item.iconKey}
                      className="h-4 w-4 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]"
                    />
                    <span className="font-normal">{item.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
