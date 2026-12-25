import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = fine.matches && !reduced.matches;
    setEnabled(on);
    if (!on) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');
    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const lbl = t.closest('[data-cursor]') as HTMLElement | null;
      if (lbl) {
        setLabel(lbl.getAttribute('data-cursor') || '');
        setActive(true);
        return;
      }
      setLabel('');
      setActive(Boolean(t.closest('a, button, input, textarea, [role="button"]')));
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  if (!enabled) return null;

  const hasLabel = label.length > 0;
  const size = hasLabel ? 64 : active ? 36 : 22;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[160] flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-out will-change-transform"
        style={{
          width: size,
          height: size,
          opacity: visible ? 1 : 0,
          borderColor: hasLabel
            ? '#1E3A5F'
            : active
              ? '#1E3A5F'
              : 'rgba(23, 23, 23, 0.3)',
          backgroundColor: hasLabel
            ? '#1E3A5F'
            : active
              ? 'rgba(30, 58, 95, 0.06)'
              : 'transparent',
        }}
      >
        {hasLabel && (
          <span className="font-mono text-[9px] font-medium tracking-[0.12em] text-[#F7F7F5] uppercase">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[161] h-1 w-1 rounded-full bg-[#171717] transition-opacity duration-150 will-change-transform"
        style={{ opacity: visible && !hasLabel ? 1 : 0 }}
      />
    </>
  );
}
