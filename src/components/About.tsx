import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCE, PROFILE } from '../data/portfolio';

const ease = [0.22, 1, 0.36, 1] as const;

const FOCUS_PILLS = [
  { label: 'Software Development', color: '#2563EB', bg: 'rgba(37, 99, 235, 0.09)' },
  { label: 'Data Structures & Algorithms', color: '#7C3AED', bg: 'rgba(124, 58, 237, 0.09)' },
  { label: 'Full-Stack Engineering', color: '#0D9488', bg: 'rgba(20, 184, 166, 0.1)' },
  { label: 'Database Management', color: '#EA580C', bg: 'rgba(255, 107, 74, 0.1)' },
  { label: 'Operating Systems', color: '#4F46E5', bg: 'rgba(79, 70, 229, 0.09)' },
  { label: 'Computer Networks', color: '#0284C7', bg: 'rgba(2, 132, 199, 0.09)' },
  { label: 'Problem Solving', color: '#D97706', bg: 'rgba(245, 158, 11, 0.12)' },
];

export function About() {
  return (
    <section
      id="about"
      className="bg-dot-light relative bg-[#F8F7F4] py-20 text-[#0F172A] md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#2563EB]/10 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
              01 · About Me
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F172A] md:text-5xl">
              Built on fundamentals,{' '}
              <span className="bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#FF6B4A] bg-clip-text font-serif font-normal italic text-transparent">
                driven by curiosity.
              </span>
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-500">
            “{PROFILE.tagline}”
          </span>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease }}
            className="lg:col-span-7"
          >
            <p className="font-serif text-[clamp(1.85rem,3.3vw,2.85rem)] leading-[1.2] tracking-[-0.015em] text-[#0F172A]">
              {PROFILE.aboutLead}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-[1.8] text-slate-600 md:text-[1.05rem]">
              {PROFILE.aboutBody}
            </p>

            {/* Colorful Focus Tags */}
            <div className="mt-9 flex flex-wrap gap-2.5">
              {FOCUS_PILLS.map((pill) => (
                <span
                  key={pill.label}
                  className="rounded-full border px-4 py-1.5 text-xs font-semibold transition-transform hover:-translate-y-0.5"
                  style={{
                    color: pill.color,
                    backgroundColor: pill.bg,
                    borderColor: `${pill.color}28`,
                  }}
                >
                  {pill.label}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Experience Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-[#7C3AED] uppercase">
              <Briefcase className="h-4 w-4" />
              Experience &amp; Training
            </div>

            {EXPERIENCE.map((exp) => (
              <article
                key={exp.organization}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/80"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1.5"
                  style={{ backgroundColor: exp.color }}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold"
                    style={{
                      color: exp.color,
                      backgroundColor: `${exp.color}14`,
                    }}
                  >
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <MapPin className="h-3 w-3" />
                    {exp.location}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#0F172A]">{exp.role}</h3>
                <p className="text-sm font-medium text-slate-700">{exp.organization}</p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-slate-400 uppercase">
                  {exp.meta}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {exp.summary}
                </p>
              </article>
            ))}
          </motion.div>
        </div>

        {/* Vibrant Color-Coded Metric Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.12, ease }}
          className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6"
        >
          {PROFILE.metrics.map((metric) => (
            <div
              key={metric.label}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                aria-hidden="true"
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-15 transition-transform duration-500 group-hover:scale-150"
                style={{ backgroundColor: metric.color }}
              />
              <span
                className="relative font-serif text-4xl italic leading-none tabular-nums md:text-5xl"
                style={{ color: metric.color }}
              >
                {metric.value}
              </span>
              <p className="relative mt-4 text-sm font-bold text-[#0F172A]">
                {metric.label}
              </p>
              <p className="relative mt-0.5 text-xs text-slate-500">{metric.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
