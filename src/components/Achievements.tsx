import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ACHIEVEMENTS_HIGHLIGHTS, COMPETITIVE_PROGRAMMING } from '../data/portfolio';
import { TechIcon } from './TechIcon';

interface AchievementsProps {
  onOpenCertificate: (certificateId: string) => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function Achievements({ onOpenCertificate }: AchievementsProps) {
  return (
    <section
      id="achievements"
      className="border-b border-[var(--border-rule)] bg-[var(--bg-surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-rule)] pb-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
              04 / Achievements
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
              Recognition &amp; problem solving
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light text-[var(--text-body)]">
            Hackathon placements, national certifications, and competitive programming practice.
          </p>
        </div>

        <div className="divide-y divide-[var(--border-rule)] border-b border-[var(--border-rule)]">
          {ACHIEVEMENTS_HIGHLIGHTS.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease }}
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="font-mono text-[11px] text-[var(--text-muted)] md:col-span-2">
                {item.year}
              </div>

              <div className="md:col-span-6">
                <h3 className="text-lg font-medium tracking-[-0.015em] text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm font-light leading-relaxed text-[var(--text-body)]">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 md:col-span-4 md:justify-end">
                <span className="font-mono text-xs font-medium text-[var(--accent)]">
                  {item.highlight}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenCertificate(item.certificateId)}
                  className="editorial-link text-xs text-[var(--text-body)] hover:text-[var(--text-primary)]"
                >
                  Certificate
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {COMPETITIVE_PROGRAMMING.map((cp) => (
            <a
              key={cp.platform}
              href={cp.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="group flex flex-col justify-between border border-[var(--border-rule)] bg-[var(--bg-card)] p-7 transition-colors hover:border-[var(--accent)]"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--text-primary)]">
                  <TechIcon iconKey={cp.iconKey} className="h-4 w-4 text-[var(--accent)]" />
                  <span>{cp.platform}</span>
                  <span className="font-mono text-[11px] font-normal text-[var(--text-muted)]">
                    @{cp.handle}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
              </div>

              <div className="mt-6 flex items-baseline gap-2.5">
                <span className="text-4xl font-medium tracking-[-0.03em] text-[var(--text-primary)] tabular-nums">
                  {cp.count}
                  {cp.suffix}
                </span>
                <span className="text-xs text-[var(--text-muted)]">problems solved</span>
              </div>

              <p className="mt-3 text-[13px] font-light text-[var(--text-body)]">{cp.focus}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
