import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['hero', ...NAV_ITEMS.map((n) => n.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -54% 0px', threshold: 0.01 }
    );
    ids.forEach((id) => {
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
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-[var(--border-rule)] bg-[var(--bg-header)] backdrop-blur-sm'
            : 'border-b border-transparent bg-[var(--bg-paper)]/90'
        }`}
      >
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="h-[1.5px] w-full bg-[var(--accent)]"
        />

        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 md:px-10">
          <a
            href="#hero"
            className="text-sm font-medium tracking-[-0.02em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
          >
            {PROFILE.name}
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-1 text-[13px] transition-colors ${
                    active
                      ? 'font-medium text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-line"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      className="absolute inset-x-0 -bottom-[2px] h-[1px] bg-[var(--accent)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hidden text-[13px] font-medium text-[var(--accent)] sm:inline-flex"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="flex h-8 w-8 items-center justify-center border border-[var(--border-rule)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[var(--bg-paper)] px-6 pb-10 pt-24 lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-[var(--border-rule)] border-y border-[var(--border-rule)]">
              {NAV_ITEMS.map((item, i) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-4 text-xl font-normal text-[var(--text-primary)]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    0{i + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="space-y-4">
              <div className="flex items-center justify-between border border-[var(--border-rule)] bg-[var(--bg-card)] px-4 py-3">
                <span className="font-mono text-[11px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  Appearance · {theme === 'dark' ? 'Dark' : 'Light'}
                </span>
                <ThemeToggle theme={theme} onToggle={onToggleTheme} />
              </div>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 bg-[var(--accent)] py-3.5 text-sm font-medium text-[var(--accent-fg)]"
              >
                Download Resume PDF
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-center font-mono text-[11px] text-[var(--text-muted)]">
                {PROFILE.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
