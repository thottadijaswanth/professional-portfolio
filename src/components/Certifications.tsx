import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  FileText,
  Mouse,
  ShieldCheck,
  X,
  ZoomIn,
} from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/portfolio';

const CARD_COUNT = CERTIFICATES.length;
// Triple the list for seamless modulo wrapping in BOTH directions
const LOOP_ITEMS = [...CERTIFICATES, ...CERTIFICATES, ...CERTIFICATES];

interface CertificationsProps {
  externalSelectedId: string | null;
  onClearExternal: () => void;
}

export function Certifications({
  externalSelectedId,
  onClearExternal,
}: CertificationsProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const singleSetRef = useRef<number>(0);

  // Smooth physics state kept in refs for 60fps zero-rerender animation
  const offsetRef = useRef<number>(0);
  const targetOffsetRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const hoveredRef = useRef<boolean>(false);
  const draggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartOffsetRef = useRef<number>(0);
  const dragDistanceRef = useRef<number>(0);
  const lastDragXRef = useRef<number>(0);
  const lastDragTimeRef = useRef<number>(0);
  const modalOpenRef = useRef<boolean>(false);

  const [selected, setSelected] = useState<CertificateItem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    modalOpenRef.current = Boolean(selected);
  }, [selected]);

  useEffect(() => {
    if (externalSelectedId) {
      const found = CERTIFICATES.find((c) => c.id === externalSelectedId);
      if (found) setSelected(found);
      onClearExternal();
    }
  }, [externalSelectedId, onClearExternal]);

  // Measure the exact width of 1 complete set of 14 cards (including gap)
  const measureSetWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const width = track.scrollWidth / 3;
    if (width > 0) {
      if (singleSetRef.current === 0) {
        // Start centered on the middle set so both left & right wrap instantly
        offsetRef.current = width;
        targetOffsetRef.current = width;
      }
      singleSetRef.current = width;
    }
    return width;
  }, []);

  // Continuous 60fps RAF loop for silky smooth infinite circular scrolling
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    measureSetWidth();

    const ro = new ResizeObserver(() => {
      const prev = singleSetRef.current;
      const next = measureSetWidth();
      if (prev > 0 && next > 0) {
        const ratio = next / prev;
        offsetRef.current *= ratio;
        targetOffsetRef.current *= ratio;
      }
    });
    if (trackRef.current) ro.observe(trackRef.current);

    let rafId = 0;
    let lastTime = performance.now();
    let lastReportedIdx = -1;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const setWidth = singleSetRef.current;
      if (setWidth > 0 && trackRef.current) {
        // Gentle idle auto-drift when not hovering, dragging, or viewing modal
        if (!reduced && !hoveredRef.current && !draggingRef.current && !modalOpenRef.current) {
          targetOffsetRef.current += 42 * dt;
        }

        // Apply residual drag momentum
        if (!draggingRef.current && Math.abs(velocityRef.current) > 0.2) {
          targetOffsetRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.06, dt);
        } else if (!draggingRef.current) {
          velocityRef.current = 0;
        }

        // Smooth exponential easing toward target
        const lerpFactor = draggingRef.current ? 0.35 : 1 - Math.exp(-8.5 * dt);
        offsetRef.current += (targetOffsetRef.current - offsetRef.current) * lerpFactor;

        // Seamlessly wrap BOTH current and target offsets by exact multiples of setWidth
        if (offsetRef.current >= setWidth * 2) {
          offsetRef.current -= setWidth;
          targetOffsetRef.current -= setWidth;
        } else if (offsetRef.current < setWidth) {
          offsetRef.current += setWidth;
          targetOffsetRef.current += setWidth;
        }

        trackRef.current.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;

        // Update active counter badge sparingly (only when card index actually changes)
        const relative = ((offsetRef.current - setWidth) % setWidth + setWidth) % setWidth;
        const approxIdx = Math.floor((relative / setWidth) * CARD_COUNT) % CARD_COUNT;
        if (approxIdx !== lastReportedIdx) {
          lastReportedIdx = approxIdx;
          setActiveIndex(approxIdx);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [measureSetWidth]);

  // Smooth mouse-wheel horizontal control when hovering over the filmstrip
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 1) return;
      e.preventDefault();
      // Scroll down/right -> forward, Scroll up/left -> backward
      targetOffsetRef.current += delta * 1.15;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Pointer drag / mobile touch swipe handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow direct button interaction cleanly
    draggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = targetOffsetRef.current;
    dragDistanceRef.current = 0;
    lastDragXRef.current = e.clientX;
    lastDragTimeRef.current = performance.now();
    velocityRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    dragDistanceRef.current = Math.max(dragDistanceRef.current, Math.abs(dx));
    targetOffsetRef.current = dragStartOffsetRef.current - dx * 1.15;

    const now = performance.now();
    const dt = (now - lastDragTimeRef.current) / 1000;
    if (dt > 0.008) {
      const v = -(e.clientX - lastDragXRef.current) / dt;
      velocityRef.current = Math.max(-1800, Math.min(1800, v * 0.65));
      lastDragXRef.current = e.clientX;
      lastDragTimeRef.current = now;
    }
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const stepByCard = (dir: 1 | -1) => {
    const setWidth = singleSetRef.current;
    const cardStep = setWidth > 0 ? setWidth / CARD_COUNT : 380;
    targetOffsetRef.current += dir * cardStep;
  };

  const openCard = (cert: CertificateItem) => {
    if (dragDistanceRef.current > 8) return; // Ignore drags
    setSelected(cert);
  };

  // Lightbox navigation
  const selectedIdx = selected
    ? CERTIFICATES.findIndex((c) => c.id === selected.id)
    : -1;

  const goPrev = () => {
    if (selectedIdx < 0) return;
    setSelected(CERTIFICATES[(selectedIdx - 1 + CARD_COUNT) % CARD_COUNT]);
  };

  const goNext = () => {
    if (selectedIdx < 0) return;
    setSelected(CERTIFICATES[(selectedIdx + 1) % CARD_COUNT]);
  };

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  });

  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-gradient-to-b from-[#0E1130] via-[#130E30] to-[#0B1224] py-20 text-white md:py-28"
    >
      {/* Ambient colorful spotlights */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#7C3AED]/28 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#14B8A6]/22 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-56 w-[640px] -translate-x-1/2 rounded-full bg-[#2563EB]/20 blur-[120px]" />

      {/* Section Header */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#38BDF8] uppercase">
              <Award className="h-3.5 w-3.5" />
              06 · Certificates Filmstrip
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white md:text-5xl">
              Verified{' '}
              <span className="bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#FF6B4A] bg-clip-text font-serif font-normal italic text-transparent">
                credentials &amp; awards.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-2 text-xs text-slate-300 md:inline-flex">
              <Mouse className="h-3.5 w-3.5 text-[#38BDF8]" />
              Scroll wheel or drag to glide
            </span>
            <span className="rounded-full border border-white/12 bg-white/[0.06] px-3.5 py-2 font-mono text-xs text-[#A78BFA] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(CARD_COUNT).padStart(2, '0')}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => stepByCard(-1)}
                aria-label="Scroll certificates backward"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white transition-all hover:border-[#38BDF8] hover:bg-[#2563EB]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepByCard(1)}
                aria-label="Scroll certificates forward"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white transition-all hover:border-[#FF6B4A] hover:bg-[#FF6B4A]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SINGLE-ROW INFINITE CIRCULAR HORIZONTAL FILMSTRIP */}
      <div className="relative z-10 mt-4">
        {/* Soft left/right cinema edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 bg-gradient-to-r from-[#0F102F] to-transparent md:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 bg-gradient-to-l from-[#0F102F] to-transparent md:w-28"
        />

        <div
          ref={viewportRef}
          onMouseEnter={() => {
            hoveredRef.current = true;
          }}
          onMouseLeave={() => {
            hoveredRef.current = false;
            draggingRef.current = false;
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          data-cursor="DRAG"
          className="w-full cursor-grab select-none overflow-hidden py-4 active:cursor-grabbing touch-pan-y"
        >
          <div
            ref={trackRef}
            className="flex flex-nowrap items-stretch gap-6 will-change-transform"
          >
            {LOOP_ITEMS.map((cert, i) => (
              <article
                key={`${cert.id}-${i}`}
                role="button"
                tabIndex={i >= CARD_COUNT && i < CARD_COUNT * 2 ? 0 : -1}
                onClick={() => openCard(cert)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(cert);
                  }
                }}
                aria-label={`${cert.title} issued by ${cert.issuer}`}
                className="group relative flex w-[285px] shrink-0 flex-col overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-white/40 hover:bg-white/[0.11] hover:shadow-2xl sm:w-[330px] md:w-[360px]"
              >
                {/* Colorful top accent stripe */}
                <span
                  aria-hidden="true"
                  className="h-1.5 w-full shrink-0"
                  style={{
                    background: `linear-gradient(90deg, ${cert.accent}, ${cert.accent}66)`,
                  }}
                />

                {/* Consistent 4:3 Certificate Image Preview */}
                <div className="p-3 pb-0">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F4F2EE]">
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      loading="eager"
                      draggable={false}
                      className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-105 ${
                        cert.isPortrait ? 'object-contain bg-[#F7F6F3]' : 'object-cover object-top'
                      }`}
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-[#0B1224]/0 transition-colors duration-300 group-hover:bg-[#0B1224]/35">
                      <span className="flex h-11 w-11 scale-75 items-center justify-center rounded-full bg-white text-[#0F172A] opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                        <ZoomIn className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Certificate Metadata */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]"
                        style={{
                          color: '#FFFFFF',
                          backgroundColor: `${cert.accent}CC`,
                        }}
                      >
                        {cert.badge}
                      </span>
                      <span className="font-mono text-[10px] text-slate-300">
                        {cert.date}
                      </span>
                    </div>
                    <h3 className="mt-3 line-clamp-2 text-[1.02rem] font-bold leading-snug text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-xs text-slate-300">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.12em] uppercase">
                    <span className="text-slate-400">{cert.category}</span>
                    <span style={{ color: '#38BDF8' }}>Preview →</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom hint for mobile */}
        <p className="mt-4 text-center font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase md:hidden">
          Swipe left or right to loop all {CARD_COUNT} certificates
        </p>
      </div>

      {/* Full-Size Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[140] flex items-center justify-center bg-[#060916]/92 p-3 backdrop-blur-md md:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0F172A] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-7">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#38BDF8] uppercase">
                    {selected.category} · {selected.date}
                  </p>
                  <h3 className="truncate text-base font-bold text-white md:text-lg">
                    {selected.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous certificate"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#38BDF8] hover:bg-[#2563EB]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next certificate"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#FF6B4A] hover:bg-[#FF6B4A]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close certificate preview"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-white hover:bg-white hover:text-[#0F172A]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 overflow-y-auto lg:grid-cols-12">
                <div className="flex items-center justify-center bg-[#080E1C] p-4 md:p-6 lg:col-span-8">
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
                  />
                </div>

                <div className="flex flex-col justify-between border-t border-white/10 p-6 lg:col-span-4 lg:border-l lg:border-t-0">
                  <div>
                    <span
                      className="inline-block rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-white"
                      style={{ backgroundColor: selected.accent }}
                    >
                      {selected.badge}
                    </span>

                    <p className="mt-4 text-sm font-semibold text-white">
                      {selected.issuer}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {selected.description}
                    </p>

                    <dl className="mt-6 space-y-3 border-t border-white/10 pt-5">
                      {selected.details.map((d) => (
                        <div key={d.label}>
                          <dt className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                            {d.label}
                          </dt>
                          <dd className="mt-0.5 text-xs text-slate-100">{d.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {(selected.pdfUrl || selected.verifyUrl) && (
                    <div className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-5">
                      {selected.pdfUrl && (
                        <a
                          href={selected.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-5 py-3 text-xs font-semibold text-white transition-all hover:brightness-110"
                        >
                          <span className="inline-flex items-center gap-2">
                            <FileText className="h-3.5 w-3.5" />
                            Open Original PDF
                          </span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                      {selected.verifyUrl && (
                        <a
                          href={selected.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-full border border-white/20 px-5 py-3 text-xs font-semibold text-white transition-colors hover:border-[#14B8A6] hover:bg-[#14B8A6]/15"
                        >
                          <span className="inline-flex items-center gap-2">
                            <ShieldCheck className="h-3.5 w-3.5 text-[#14B8A6]" />
                            Verify Credential
                          </span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
