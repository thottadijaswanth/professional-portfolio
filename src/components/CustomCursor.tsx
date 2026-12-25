import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const shouldEnable = finePointer.matches && !reduced.matches;
    setEnabled(shouldEnable);

    if (!shouldEnable) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labeled = target.closest('[data-cursor]') as HTMLElement | null;
      if (labeled) {
        setLabel(labeled.getAttribute('data-cursor') || '');
        setActive(true);
        return;
      }

      const interactive = target.closest('a, button, input, textarea, select, [role="button"]');
      setLabel('');
      setActive(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  if (!enabled) return null;

  const hasLabel = label.length > 0;
  const ringSize = hasLabel ? 82 : active ? 46 : 30;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[160] flex items-center justify-center rounded-full transition-[width,height,background,border-color,opacity,transform] duration-200 ease-out will-change-transform"
        style={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          border: hasLabel
            ? '1.5px solid rgba(255,255,255,0.6)'
            : active
              ? '2px solid #7C3AED'
              : '1.5px solid rgba(56, 189, 248, 0.7)',
          background: hasLabel
            ? 'linear-gradient(135deg, #2563EB 0%, #7C3AED 55%, #FF6B4A 100%)'
            : active
              ? 'rgba(124, 58, 237, 0.14)'
              : 'rgba(37, 99, 235, 0.05)',
          boxShadow: hasLabel ? '0 10px 30px rgba(124, 58, 237, 0.45)' : 'none',
          scale: pressed ? '0.86' : '1',
        }}
      >
        {hasLabel && (
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-white uppercase">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[161] h-2 w-2 rounded-full transition-opacity duration-150 will-change-transform"
        style={{
          opacity: visible && !hasLabel ? 1 : 0,
          background: 'linear-gradient(135deg, #38BDF8, #FF6B4A)',
        }}
      />
    </>
  );
}
