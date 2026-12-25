import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Award, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_HIGHLIGHTS, COMPETITIVE_PROGRAMMING } from '../data/portfolio';
import { Magnetic } from './MagneticButton';
import { TechIcon } from './TechIcon';

interface AchievementsProps {
  onOpenCertificate: (certificateId: string) => void;
}

function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target);
      return;
    }

    const start = performance.now();
    const duration = 1050;
    let rafId = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * target));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

export function Achievements({ onOpenCertificate }: AchievementsProps) {
  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-[#FFF7F3] py-20 text-[#0F172A] md:py-28"
    >
      {/* Subtle warm decorative glows */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#FF6B4A]/15 blur-[100px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-8 h-72 w-72 rounded-full bg-[#F59E0B]/15 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 border-b border-orange-200/70 pb-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FF6B4A]/12 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#E14D2A] uppercase">
              <Trophy className="h-3.5 w-3.5" />
              04 · Achievements &amp; CP
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F172A] md:text-5xl">
              Hackathons &amp;{' '}
              <span className="bg-gradient-to-r from-[#FF6B4A] via-[#F59E0B] to-[#7C3AED] bg-clip-text font-serif font-normal italic text-transparent">
                milestones.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-600">
            Recognized for building impactful solutions under hackathon pressure and consistent algorithmic practice.
          </p>
        </div>

        {/* Colorful Achievement Spotlight Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ACHIEVEMENTS_HIGHLIGHTS.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-md shadow-orange-100/60 transition-shadow duration-300 hover:shadow-2xl"
            >
              {/* Top vibrant bar */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5"
                style={{ backgroundColor: item.color }}
              />
              {/* Soft tint blob */}
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-12 transition-transform duration-500 group-hover:scale-150"
                style={{ backgroundColor: item.color }}
              />

              <div className="relative">
                <span
                  className="inline-block rounded-full px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase"
                  style={{ color: item.color, backgroundColor: `${item.color}14` }}
                >
                  {item.eyebrow}
                </span>

                <p
                  className="mt-5 font-serif text-5xl italic leading-none tracking-[-0.02em]"
                  style={{ color: item.color }}
                >
                  {item.metric}
                </p>
                <p className="mt-1 font-mono text-[11px] font-medium tracking-[0.1em] text-slate-500 uppercase">
                  {item.metricLabel}
                </p>

                <h3 className="mt-5 text-xl font-bold leading-snug text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>

              <div className="relative mt-7">
                <Magnetic strength={0.18}>
                  <button
                    type="button"
                    onClick={() => onOpenCertificate(item.certificateId)}
                    data-cursor="PROOF"
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
                    style={{ backgroundColor: item.color }}
                  >
                    <Award className="h-3.5 w-3.5" />
                    View Certificate
                  </button>
                </Magnetic>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Competitive Programming Banner Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {COMPETITIVE_PROGRAMMING.map((cp, idx) => (
            <motion.a
              key={cp.platform}
              href={cp.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="PROFILE"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease }}
              whileHover={{ y: -5 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: `${cp.accent}1A`,
                      color: cp.accent,
                    }}
                  >
                    <TechIcon iconKey={cp.iconKey} className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0F172A]">{cp.platform}</h3>
                    <p className="font-mono text-xs text-slate-500">@{cp.handle}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#0F172A]" />
              </div>

              <div className="mt-8 flex items-baseline gap-3">
                <span
                  className="font-serif text-6xl italic leading-none md:text-7xl"
                  style={{ color: cp.accent }}
                >
                  <AnimatedNumber target={cp.count} suffix={cp.suffix} />
                </span>
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase">
                  {cp.label}
                </span>
              </div>

              <p className="mt-5 border-t border-slate-100 pt-4 text-sm text-slate-600">
                {cp.focus}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
