import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { Magnetic } from './MagneticButton';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-between border-b border-[var(--border-rule)] bg-[var(--bg-paper)] pt-24 md:pt-28"
    >
      <div className="mx-auto grid w-full max-w-[1280px] flex-1 grid-cols-1 items-center gap-12 px-6 py-12 md:px-10 lg:grid-cols-12 lg:gap-16 lg:py-16">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="font-mono text-[11px] tracking-[0.12em] text-[var(--text-muted)] uppercase"
          >
            {PROFILE.role} · {PROFILE.shortLocation}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease }}
            className="mt-5 text-[clamp(2.5rem,5.4vw,4.6rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[var(--text-primary)]"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease }}
            className="mt-6 max-w-xl text-base font-light leading-[1.72] text-[var(--text-body)] md:text-[1.06rem]"
          >
            {PROFILE.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#projects"
                data-cursor="VIEW"
                className="inline-flex items-center gap-2 bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                Selected work
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={PROFILE.resumeUrl}
                download="Thottadi_Jaswanth_Resume.pdf"
                data-cursor="PDF"
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.36, ease }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-rule)] pt-6 text-[13px] text-[var(--text-body)]"
          >
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-[var(--accent)]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-[var(--accent)]"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={PROFILE.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-[var(--accent)]"
            >
              LeetCode (250+)
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={PROFILE.socials.geeksforgeeks}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-[var(--accent)]"
            >
              GeeksforGeeks (200+)
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease }}
          className="mx-auto w-full max-w-[340px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[390px]"
        >
          <div className="overflow-hidden border border-[var(--border-rule)] bg-[var(--bg-surface)] p-2">
            <img
              src={PROFILE.portrait}
              alt="Thottadi Jaswanth"
              loading="eager"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
            />
          </div>
        </motion.div>
      </div>

      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-6 pb-7 font-mono text-[11px] text-[var(--text-muted)] md:px-10">
        <a
          href="#about"
          className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowDown className="h-3.5 w-3.5" />
          Scroll
        </a>
        <span>{PROFILE.tagline}</span>
      </div>
    </section>
  );
}
