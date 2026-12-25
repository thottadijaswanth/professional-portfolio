import { motion } from 'framer-motion';
import { EXPERIENCE, PROFILE } from '../data/portfolio';

const ease = [0.22, 1, 0.36, 1] as const;

export function About() {
  return (
    <section id="about" className="border-b border-[#E2E2DD] bg-[#F7F7F5] py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left label + editorial intro */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#777777] uppercase">
              01 / About
            </p>
            <h2 className="mt-4 max-w-2xl text-[clamp(1.7rem,3vw,2.35rem)] font-normal leading-[1.28] tracking-[-0.025em] text-[#171717]">
              {PROFILE.aboutLead}
            </h2>
            <p className="mt-6 max-w-2xl text-[15px] font-light leading-[1.78] text-[#4A4A46]">
              {PROFILE.aboutBody}
            </p>

            {/* Quiet Fact Row */}
            <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#E2E2DD] pt-8 sm:grid-cols-4">
              {PROFILE.facts.map((fact) => (
                <div key={fact.label}>
                  <p className="text-2xl font-medium tracking-[-0.03em] text-[#171717] tabular-nums md:text-[1.75rem]">
                    {fact.value}
                  </p>
                  <p className="mt-1 text-xs text-[#777777]">{fact.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Clean Experience Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.08, ease }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#777777] uppercase">
              Experience
            </p>
            <div className="mt-4 divide-y divide-[#E2E2DD] border-y border-[#E2E2DD]">
              {EXPERIENCE.map((exp) => (
                <article key={exp.organization} className="py-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#777777]">
                    <span className="text-[#1E3A5F]">{exp.period}</span>
                    <span>{exp.location}</span>
                  </div>
                  <h3 className="mt-2 text-base font-medium text-[#171717]">{exp.role}</h3>
                  <p className="mt-0.5 text-sm text-[#4A4A46]">{exp.organization}</p>
                  <p className="mt-2.5 text-[13px] font-light leading-relaxed text-[#777777]">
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
