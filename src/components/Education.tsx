import { motion } from 'framer-motion';
import { EDUCATION } from '../data/portfolio';

const ease = [0.22, 1, 0.36, 1] as const;

export function Education() {
  return (
    <section
      id="education"
      className="border-b border-[var(--border-rule)] bg-[var(--bg-paper)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-rule)] pb-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
              05 / Education
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
              Academic background
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">2021 — 2028</span>
        </div>

        <div className="divide-y divide-[var(--border-rule)] border-b border-[var(--border-rule)]">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.institution}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease }}
              className="grid grid-cols-1 gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="font-mono text-[11px] text-[var(--text-muted)] md:col-span-3">
                {edu.period}
              </div>

              <div className="md:col-span-7">
                <h3 className="text-lg font-medium tracking-[-0.015em] text-[var(--text-primary)]">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-body)]">
                  {edu.institution} ·{' '}
                  <span className="text-[var(--text-muted)]">{edu.location}</span>
                </p>
                <p className="mt-2 text-[13px] font-light text-[var(--text-muted)]">{edu.note}</p>
              </div>

              <div className="font-mono text-xs font-medium text-[var(--accent)] tabular-nums md:col-span-2 md:text-right">
                {edu.status}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
