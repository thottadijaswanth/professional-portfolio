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
      className="relative flex min-h-[100svh] flex-col justify-between border-b border-[#E2E2DD] bg-[#F7F7F5] pt-24 md:pt-28"
    >
      <div className="mx-auto grid w-full max-w-[1280px] flex-1 grid-cols-1 items-center gap-12 px-6 py-12 md:px-10 lg:grid-cols-12 lg:gap-16 lg:py-16">
        {/* Left: Calm Editorial Intro */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="font-mono text-[11px] tracking-[0.12em] text-[#777777] uppercase"
          >
            {PROFILE.role} · {PROFILE.shortLocation}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease }}
            className="mt-5 text-[clamp(2.5rem,5.4vw,4.6rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[#171717]"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease }}
            className="mt-6 max-w-xl text-base font-light leading-[1.72] text-[#4A4A46] md:text-[1.06rem]"
          >
            {PROFILE.summary}
          </motion.p>

          {/* Actions */}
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
                className="inline-flex items-center gap-2 bg-[#1E3A5F] px-6 py-3 text-sm font-medium text-[#F7F7F5] transition-colors hover:bg-[#152A47]"
              >
                Selected work
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={PROFILE.resumeUrl}
                download="Thottadi_Jaswanth_Resume.pdf"
                data-cursor="PDF"
                className="inline-flex items-center gap-2 border border-[#171717]/20 px-5 py-3 text-sm font-medium text-[#171717] transition-colors hover:border-[#171717]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </a>
            </Magnetic>
          </motion.div>

          {/* Quiet Social Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.36, ease }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E2E2DD] pt-6 text-[13px] text-[#52524E]"
          >
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-[#1E3A5F]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-[#1E3A5F]"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={PROFILE.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-[#1E3A5F]"
            >
              LeetCode (250+)
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={PROFILE.socials.geeksforgeeks}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-[#1E3A5F]"
            >
              GeeksforGeeks (200+)
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
          </motion.div>
        </div>

        {/* Right: Clean Unadorned Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease }}
          className="mx-auto w-full max-w-[340px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[390px]"
        >
          <div className="overflow-hidden border border-[#E2E2DD] bg-[#EFEFEC] p-2">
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

      {/* Subtle Scroll Indicator */}
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-6 pb-7 font-mono text-[11px] text-[#777777] md:px-10">
        <a
          href="#about"
          className="inline-flex items-center gap-2 transition-colors hover:text-[#171717]"
        >
          <ArrowDown className="h-3.5 w-3.5" />
          Scroll
        </a>
        <span>{PROFILE.tagline}</span>
      </div>
    </section>
  );
}
