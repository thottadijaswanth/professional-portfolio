import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { Magnetic } from './MagneticButton';
import { TechIcon } from './TechIcon';

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const orbY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0B1224] pt-24 text-white md:pt-28"
    >
      {/* Subtle architectural grid */}
      <div className="bg-grid-navy pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      {/* Animated Colorful Aurora Mesh Background */}
      <motion.div style={{ y: orbY }} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float-slow absolute -left-24 -top-24 h-[460px] w-[460px] rounded-full bg-[#2563EB]/35 blur-[110px]" />
        <div className="animate-float-reverse absolute right-[-6%] top-[6%] h-[500px] w-[500px] rounded-full bg-[#7C3AED]/32 blur-[120px]" />
        <div className="animate-float-slow absolute bottom-[-10%] left-[28%] h-[360px] w-[360px] rounded-full bg-[#14B8A6]/22 blur-[110px]" />
        <div className="animate-float-reverse absolute bottom-[4%] right-[12%] h-[300px] w-[300px] rounded-full bg-[#FF6B4A]/22 blur-[100px]" />
      </motion.div>

      {/* Main Content Spread */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-5 py-10 md:px-10 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-12">
        {/* Left: Typography, Intro & Actions */}
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.08, ease }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#14B8A6] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#14B8A6]" />
            </span>
            <span className="text-xs font-medium text-slate-200">{PROFILE.statusLine}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.14, ease }}
            className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-[#38BDF8] uppercase"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {PROFILE.role}
          </motion.p>

          <h1 className="text-[clamp(3.1rem,7.8vw,6.8rem)] font-extrabold leading-[0.94] tracking-[-0.04em] text-white">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={ready ? { y: '0%' } : {}}
                transition={{ duration: 0.8, delay: 0.18, ease }}
                className="block"
              >
                {PROFILE.firstName}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={ready ? { y: '0%' } : {}}
                transition={{ duration: 0.8, delay: 0.28, ease }}
                className="animate-gradient-text block bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#FF6B4A] bg-clip-text font-serif font-normal italic tracking-[-0.015em] text-transparent"
              >
                {PROFILE.lastName}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.42, ease }}
            className="mt-6 max-w-xl text-base font-normal leading-relaxed text-slate-300 md:text-[1.08rem]"
          >
            {PROFILE.summary}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.54, ease }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Magnetic strength={0.22}>
              <a
                href="#projects"
                data-cursor="WORK"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#FF6B4A] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#7C3AED]/30 transition-all hover:brightness-110"
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>

            <Magnetic strength={0.22}>
              <a
                href={PROFILE.resumeUrl}
                download="Thottadi_Jaswanth_Resume.pdf"
                data-cursor="PDF"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#38BDF8] hover:bg-white/[0.12]"
              >
                <Download className="h-4 w-4 text-[#38BDF8]" />
                Download Resume
              </a>
            </Magnetic>
          </motion.div>

          {/* Social & Profile Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.68, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-xs font-medium text-slate-200 transition-all hover:border-[#38BDF8] hover:bg-[#38BDF8]/10 hover:text-white"
            >
              <GithubIcon className="h-3.5 w-3.5 text-[#38BDF8]" />
              GitHub
              <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-xs font-medium text-slate-200 transition-all hover:border-[#A78BFA] hover:bg-[#7C3AED]/15 hover:text-white"
            >
              <LinkedinIcon className="h-3.5 w-3.5 text-[#A78BFA]" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={PROFILE.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-xs font-medium text-slate-200 transition-all hover:border-[#F59E0B] hover:bg-[#F59E0B]/15 hover:text-white"
            >
              <TechIcon iconKey="leetcode" className="h-3.5 w-3.5 text-[#F59E0B]" />
              LeetCode · 250+
            </a>
            <a
              href={PROFILE.socials.geeksforgeeks}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-xs font-medium text-slate-200 transition-all hover:border-[#14B8A6] hover:bg-[#14B8A6]/15 hover:text-white"
            >
              <TechIcon iconKey="gfg" className="h-3.5 w-3.5 text-[#14B8A6]" />
              GFG · 200+
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Clean, Vibrant Framed Portrait */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.85, delay: 0.28, ease }}
          className="relative mx-auto w-full max-w-[360px] lg:col-span-5 lg:ml-auto lg:mr-4 lg:max-w-[420px]"
        >
          {/* Decorative colorful offset backing frame */}
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-[2.2rem] bg-gradient-to-br from-[#2563EB] via-[#7C3AED] to-[#FF6B4A] opacity-75 blur-[1px]"
          />
          <div
            aria-hidden="true"
            className="animate-float-slow absolute -bottom-5 -right-5 h-full w-full rounded-[2rem] border border-[#38BDF8]/35 bg-[#131E3A]/40"
          />

          {/* Clean Portrait Container — ZERO text overlay */}
          <div
            data-cursor="HELLO"
            className="relative overflow-hidden rounded-[2rem] border-2 border-white/25 bg-[#101930] shadow-2xl shadow-black/40"
          >
            <img
              src={PROFILE.portrait}
              alt="Portrait of Thottadi Jaswanth"
              loading="eager"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
            />
          </div>

          {/* Floating Tech Icon Accents */}
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-5 top-10 hidden h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-[#0F172A]/90 text-[#38BDF8] shadow-xl backdrop-blur-md sm:flex"
          >
            <TechIcon iconKey="react" className="h-6 w-6" />
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="absolute -right-5 top-1/3 hidden h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-[#0F172A]/90 text-[#F59E0B] shadow-xl backdrop-blur-md sm:flex"
          >
            <TechIcon iconKey="java" className="h-6 w-6" />
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            className="absolute -left-4 bottom-12 hidden h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-[#0F172A]/90 text-[#14B8A6] shadow-xl backdrop-blur-md sm:flex"
          >
            <TechIcon iconKey="python" className="h-6 w-6" />
          </motion.div>

          {/* Location caption below frame */}
          <div className="mt-5 flex items-center justify-center gap-2 font-mono text-[11px] tracking-[0.14em] text-slate-300 uppercase">
            <MapPin className="h-3.5 w-3.5 text-[#FF6B4A]" />
            <span>{PROFILE.shortLocation}</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Wave Transition into Light Ivory About Section */}
      <div className="relative z-10 mt-6 h-12 w-full overflow-hidden md:h-16">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="h-full w-full fill-[#F8F7F4]"
          aria-hidden="true"
        >
          <path d="M0,40 C360,92 1080,-12 1440,42 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
