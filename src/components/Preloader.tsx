import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 820;
    let rafId = 0;

    const frame = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[180] flex flex-col justify-between overflow-hidden bg-[#0B1224] px-6 py-8 md:px-12 md:py-10"
          aria-hidden="true"
        >
          {/* Ambient color glow */}
          <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#7C3AED]/30 blur-[110px]" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#2563EB]/25 blur-[110px]" />

          <div className="relative flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-slate-300 uppercase">
            <span>{PROFILE.name}</span>
            <span className="text-[#38BDF8]">Portfolio · 2026</span>
          </div>

          <div className="relative flex items-end justify-between gap-6">
            <div>
              <p className="bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#FF6B4A] bg-clip-text font-serif text-4xl italic text-transparent md:text-6xl">
                Crafting digital systems.
              </p>
              <div className="mt-5 h-1.5 w-56 overflow-hidden rounded-full bg-white/10 md:w-80">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#FF6B4A] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <span className="font-mono text-5xl font-bold tracking-tight text-white tabular-nums md:text-8xl">
              {String(progress).padStart(2, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
