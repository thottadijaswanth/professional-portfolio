import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

const ease = [0.22, 1, 0.36, 1] as const;

export function Education() {
  return (
    <section
      id="education"
      className="bg-dot-light relative bg-[#F2F7FD] py-20 text-[#0F172A] md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 border-b border-blue-200/70 pb-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#2563EB]/10 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
              <GraduationCap className="h-3.5 w-3.5" />
              05 · Education
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F172A] md:text-5xl">
              Academic{' '}
              <span className="bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#14B8A6] bg-clip-text font-serif font-normal italic text-transparent">
                journey.
              </span>
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-500">2021 — 2028</span>
        </div>

        {/* Colorful Vertical Timeline */}
        <div className="relative pl-8 md:pl-12">
          {/* Gradient timeline spine */}
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[3px] rounded-full bg-gradient-to-b from-[#2563EB] via-[#7C3AED] to-[#14B8A6] md:left-4"
          />

          <div className="space-y-8">
            {EDUCATION.map((edu, idx) => (
              <motion.article
                key={edu.institution}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease }}
                className="group relative rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-4 border-[#F2F7FD] shadow-sm transition-transform group-hover:scale-125 md:-left-[41px]"
                  style={{ backgroundColor: edu.color }}
                />

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span
                        className="rounded-full px-3 py-0.5 font-mono text-[11px] font-semibold"
                        style={{
                          color: edu.color,
                          backgroundColor: `${edu.color}14`,
                        }}
                      >
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <MapPin className="h-3.5 w-3.5" />
                        {edu.location}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-[#0F172A] md:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700 md:text-base">
                      {edu.institution}
                    </p>
                    <p className="mt-3 text-sm text-slate-500">{edu.highlight}</p>
                  </div>

                  <span
                    className="rounded-full px-4 py-1.5 font-mono text-xs font-bold text-white shadow-sm"
                    style={{ backgroundColor: edu.color }}
                  >
                    {edu.badge}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
