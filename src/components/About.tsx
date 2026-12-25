import { motion } from 'framer-motion';
import { EXPERIENCE, PROFILE } from '../data/portfolio';

const ease = [0.22, 1, 0.36, 1] as const;

export function About() {
  return (
    <section
      id="about"
      className="border-b border-[var(--border-rule)] bg-[var(--bg-paper)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
              01 / About
            </p>
            <h2 className="mt-4 max-w-2xl text-[clamp(1.7rem,3vw,2.35rem)] font-normal leading-[1.28] tracking-[-0.025em] text-[var(--text-primary)]">
              {PROFILE.aboutLead}
            </h2>
            <p className="mt-6 max-w-2xl text-[15px] font-light leading-[1.78] text-[var(--text-body)]">
              {PROFILE.aboutBody}
            </p>

            <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--border-rule)] pt-8 sm:grid-cols-4">
              {PROFILE.facts.map((fact) => (
                <div key={fact.label}>
                  <p className="text-2xl font-medium tracking-[-0.03em] text-[var(--text-primary)] tabular-nums md:text-[1.75rem]">
                    {fact.value}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{fact.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.08, ease }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
              Experience
            </p>
            <div className="mt-4 divide-y divide-[var(--border-rule)] border-y border-[var(--border-rule)]">
              {EXPERIENCE.map((exp) => (
                <article key={exp.organization} className="py-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="text-[var(--accent)]">{exp.period}</span>
                    <span>{exp.location}</span>
                  </div>
                  <h3 className="mt-2 text-base font-medium text-[var(--text-primary)]">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--text-body)]">{exp.organization}</p>
                  <p className="mt-2.5 text-[13px] font-light leading-relaxed text-[var(--text-muted)]">
                    {exp.summary}
                  </p>
                </article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
