import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/portfolio';

const CARD_COUNT = CERTIFICATES.length;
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

  const measureSetWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const width = track.scrollWidth / 3;
    if (width > 0) {
      if (singleSetRef.current === 0) {
        offsetRef.current = width;
        targetOffsetRef.current = width;
      }
      singleSetRef.current = width;
    }
    return width;
  }, []);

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
        if (!reduced && !hoveredRef.current && !draggingRef.current && !modalOpenRef.current) {
          targetOffsetRef.current += 34 * dt;
        }

        if (!draggingRef.current && Math.abs(velocityRef.current) > 0.2) {
          targetOffsetRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.06, dt);
        } else if (!draggingRef.current) {
          velocityRef.current = 0;
        }

        const lerpFactor = draggingRef.current ? 0.35 : 1 - Math.exp(-8.5 * dt);
        offsetRef.current += (targetOffsetRef.current - offsetRef.current) * lerpFactor;

        if (offsetRef.current >= setWidth * 2) {
          offsetRef.current -= setWidth;
          targetOffsetRef.current -= setWidth;
        } else if (offsetRef.current < setWidth) {
          offsetRef.current += setWidth;
          targetOffsetRef.current += setWidth;
        }

        trackRef.current.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;

        const relative = (((offsetRef.current - setWidth) % setWidth) + setWidth) % setWidth;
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

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 1) return;
      e.preventDefault();
      targetOffsetRef.current += delta * 1.1;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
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
    targetOffsetRef.current = dragStartOffsetRef.current - dx * 1.1;

    const now = performance.now();
    const dt = (now - lastDragTimeRef.current) / 1000;
    if (dt > 0.008) {
      const v = -(e.clientX - lastDragXRef.current) / dt;
      velocityRef.current = Math.max(-1600, Math.min(1600, v * 0.6));
      lastDragXRef.current = e.clientX;
      lastDragTimeRef.current = now;
    }
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const stepByCard = (dir: 1 | -1) => {
    const setWidth = singleSetRef.current;
    const cardStep = setWidth > 0 ? setWidth / CARD_COUNT : 360;
    targetOffsetRef.current += dir * cardStep;
  };

  const openCard = (cert: CertificateItem) => {
    if (dragDistanceRef.current > 8) return;
    setSelected(cert);
  };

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
      className="border-b border-[var(--border-rule)] bg-[var(--bg-surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-rule)] pb-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
              06 / Certificates
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
              Credentials &amp; awards
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-[11px] text-[var(--text-muted)] md:inline">
              Scroll or drag horizontally
            </span>
            <span className="font-mono text-[11px] text-[var(--accent)] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(CARD_COUNT).padStart(2, '0')}
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => stepByCard(-1)}
                aria-label="Previous certificate"
                className="flex h-8 w-8 items-center justify-center border border-[var(--border-rule)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepByCard(1)}
                aria-label="Next certificate"
                className="flex h-8 w-8 items-center justify-center border border-[var(--border-rule)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Single-Row Infinite Horizontal Carousel */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 md:w-20"
          style={{
            background: 'linear-gradient(90deg, var(--bg-surface) 0%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 md:w-20"
          style={{
            background: 'linear-gradient(270deg, var(--bg-surface) 0%, transparent 100%)',
          }}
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
          className="w-full cursor-grab select-none overflow-hidden py-3 active:cursor-grabbing touch-pan-y"
        >
          <div
            ref={trackRef}
            className="flex flex-nowrap items-stretch gap-5 will-change-transform"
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
                className="group flex w-[275px] shrink-0 flex-col border border-[var(--border-rule)] bg-[var(--bg-card)] transition-colors duration-200 hover:border-[var(--accent)] sm:w-[320px] md:w-[340px]"
              >
                <div className="border-b border-[var(--border-rule)] p-2.5">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#FFFFFF]">
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      loading="eager"
                      draggable={false}
                      className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.025] ${
                        cert.isPortrait ? 'object-contain bg-[#FFFFFF]' : 'object-cover object-top'
                      }`}
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[var(--text-muted)]">
                      <span className="text-[var(--accent)]">{cert.badge}</span>
                      <span>{cert.date}</span>
                    </div>
                    <h3 className="mt-2 line-clamp-2 text-[14px] font-medium leading-snug text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-xs text-[var(--text-muted)]">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[140] flex items-center justify-center p-3 backdrop-blur-[2px] md:p-6"
            style={{ backgroundColor: 'var(--overlay-scrim)' }}
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-paper)] text-[var(--text-primary)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-rule)] px-5 py-4 md:px-7">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {selected.category} · {selected.date}
                  </p>
                  <h3 className="truncate text-base font-medium md:text-lg">
                    {selected.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous certificate"
                    className="flex h-8 w-8 items-center justify-center border border-[var(--border-rule)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next certificate"
                    className="flex h-8 w-8 items-center justify-center border border-[var(--border-rule)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close certificate preview"
                    className="flex h-8 w-8 items-center justify-center border border-[var(--border-rule)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 overflow-y-auto lg:grid-cols-12">
                <div className="flex items-center justify-center bg-[var(--bg-surface)] p-4 md:p-6 lg:col-span-8">
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="max-h-[70vh] w-auto max-w-full border border-[var(--border-rule)] bg-white object-contain"
                  />
                </div>

                <div className="flex flex-col justify-between border-t border-[var(--border-rule)] p-6 lg:col-span-4 lg:border-l lg:border-t-0">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--accent)] uppercase">
                      {selected.badge}
                    </p>
                    <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                      {selected.issuer}
                    </p>
                    <p className="mt-3 text-[13px] font-light leading-relaxed text-[var(--text-body)]">
                      {selected.description}
                    </p>

                    <dl className="mt-6 space-y-3 border-t border-[var(--border-rule)] pt-4">
                      {selected.details.map((d) => (
                        <div key={d.label}>
                          <dt className="font-mono text-[10px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
                            {d.label}
                          </dt>
                          <dd className="mt-0.5 text-xs text-[var(--text-primary)]">
                            {d.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {(selected.pdfUrl || selected.verifyUrl) && (
                    <div className="mt-6 flex flex-col gap-2 border-t border-[var(--border-rule)] pt-5 text-xs font-medium">
                      {selected.pdfUrl && (
                        <a
                          href={selected.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between bg-[var(--accent)] px-4 py-2.5 text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <FileText className="h-3.5 w-3.5" />
                            Open original PDF
                          </span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                      {selected.verifyUrl && (
                        <a
                          href={selected.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
                            Verify credential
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
