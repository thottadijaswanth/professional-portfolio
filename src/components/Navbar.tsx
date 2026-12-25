import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Magnetic } from './MagneticButton';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Wins' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = ['hero', ...NAV_ITEMS.map((n) => n.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#0B1224]/88 shadow-lg shadow-black/15 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        {/* Multi-color gradient scroll progress bar */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="h-[2.5px] w-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] via-55% to-[#FF6B4A]"
        />

        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-[74px] md:px-10 lg:px-14">
          {/* Colorful Brand Mark */}
          <Magnetic strength={0.18}>
            <a
              href="#hero"
              className="group flex items-center gap-3"
              aria-label="Thottadi Jaswanth home"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] via-[#7C3AED] to-[#FF6B4A] font-serif text-lg italic text-white shadow-md shadow-[#7C3AED]/30 transition-transform group-hover:scale-105">
                {PROFILE.initials}
              </span>
              <span className="hidden text-sm font-semibold tracking-tight text-white sm:inline">
                Jaswanth
              </span>
            </a>
          </Magnetic>

          {/* Desktop Nav Pills */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] p-1 backdrop-blur-md lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right CTA */}
          <div className="flex items-center gap-3">
            <Magnetic strength={0.2} className="hidden sm:inline-block">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF6B4A] to-[#F59E0B] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-[#FF6B4A]/25 transition-all hover:brightness-110"
              >
                Resume
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white transition-colors hover:border-[#38BDF8] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-gradient-to-b from-[#0B1224] via-[#131B38] to-[#1D1540] px-6 pb-10 pt-24 lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-white/10">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                  className="flex items-center justify-between py-4 text-2xl font-semibold text-white"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#38BDF8]">0{idx + 1}</span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-3">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#FF6B4A] py-3.5 text-sm font-semibold text-white shadow-lg"
              >
                Download Resume PDF
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-center font-mono text-[11px] tracking-[0.12em] text-slate-300 uppercase">
                {PROFILE.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
