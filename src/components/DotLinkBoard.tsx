import { useState, useRef, type PointerEvent } from 'react';
import { RotateCcw, Check } from 'lucide-react';

type Coord = [number, number];
type ColorId = 'navy' | 'slate' | 'steel' | 'stone';

interface Endpoint {
  color: ColorId;
  hex: string;
  cells: [Coord, Coord];
}

const GRID = 5;
const ENDPOINTS: Endpoint[] = [
  { color: 'navy', hex: '#4A76AD', cells: [[0, 0], [3, 0]] },
  { color: 'slate', hex: '#6E95C9', cells: [[0, 1], [3, 2]] },
  { color: 'steel', hex: '#71717A', cells: [[0, 4], [4, 2]] },
  { color: 'stone', hex: '#A68A64', cells: [[1, 3], [4, 4]] },
];

const KEY = (r: number, c: number) => `${r},${c}`;
const isAdjacent = (a: Coord, b: Coord) =>
  Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1;

function getEndpointAt(r: number, c: number): Endpoint | undefined {
  return ENDPOINTS.find(
    (ep) =>
      (ep.cells[0][0] === r && ep.cells[0][1] === c) ||
      (ep.cells[1][0] === r && ep.cells[1][1] === c)
  );
}

export function DotLinkBoard() {
  const [paths, setPaths] = useState<Record<ColorId, Coord[]>>({
    navy: [],
    slate: [],
    steel: [],
    stone: [],
  });
  const [activeColor, setActiveColor] = useState<ColorId | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const isColorComplete = (ep: Endpoint) => {
    const p = paths[ep.color];
    if (p.length < 2) return false;
    const first = p[0];
    const last = p[p.length - 1];
    const [a, b] = ep.cells;
    return (
      (first[0] === a[0] && first[1] === a[1] && last[0] === b[0] && last[1] === b[1]) ||
      (first[0] === b[0] && first[1] === b[1] && last[0] === a[0] && last[1] === a[1])
    );
  };

  const completedCount = ENDPOINTS.filter(isColorComplete).length;
  const allSolved = completedCount === ENDPOINTS.length;

  const cellFromEvent = (e: PointerEvent<HTMLDivElement>): Coord | null => {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const col = Math.floor(((e.clientX - rect.left) / rect.width) * GRID);
    const row = Math.floor(((e.clientY - rect.top) / rect.height) * GRID);
    if (row < 0 || row >= GRID || col < 0 || col >= GRID) return null;
    return [row, col];
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const cell = cellFromEvent(e);
    if (!cell) return;
    const [r, c] = cell;
    const ep = getEndpointAt(r, c);
    if (ep) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setActiveColor(ep.color);
      setPaths((prev) => ({ ...prev, [ep.color]: [[r, c]] }));
      return;
    }
    for (const color of Object.keys(paths) as ColorId[]) {
      const p = paths[color];
      const idx = p.findIndex(([pr, pc]) => pr === r && pc === c);
      if (idx !== -1) {
        e.currentTarget.setPointerCapture(e.pointerId);
        setActiveColor(color);
        setPaths((prev) => ({ ...prev, [color]: p.slice(0, idx + 1) }));
        return;
      }
    }
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!activeColor) return;
    const cell = cellFromEvent(e);
    if (!cell) return;
    const [r, c] = cell;
    setPaths((prev) => {
      const current = prev[activeColor];
      if (!current.length) return prev;
      const last = current[current.length - 1];
      if (last[0] === r && last[1] === c) return prev;
      if (!isAdjacent(last, cell)) return prev;

      const existingIdx = current.findIndex(([pr, pc]) => pr === r && pc === c);
      if (existingIdx !== -1) {
        return { ...prev, [activeColor]: current.slice(0, existingIdx + 1) };
      }

      const epDef = ENDPOINTS.find((x) => x.color === activeColor)!;
      if (current.length > 1) {
        const start = current[0];
        const onTarget =
          epDef.cells.some(([er, ec]) => er === last[0] && ec === last[1]) &&
          !(last[0] === start[0] && last[1] === start[1]);
        if (onTarget) return prev;
      }

      const hit = getEndpointAt(r, c);
      if (hit && hit.color !== activeColor) return prev;

      const next = { ...prev };
      for (const otherColor of Object.keys(next) as ColorId[]) {
        if (otherColor === activeColor) continue;
        const other = next[otherColor];
        const hitIdx = other.findIndex(([or, oc]) => or === r && oc === c);
        if (hitIdx !== -1) next[otherColor] = other.slice(0, hitIdx);
      }
      next[activeColor] = [...current, [r, c]];
      return next;
    });
  };

  const reset = () => {
    setPaths({ navy: [], slate: [], steel: [], stone: [] });
    setActiveColor(null);
  };

  const toPercent = (coord: Coord) => ({
    x: ((coord[1] + 0.5) / GRID) * 100,
    y: ((coord[0] + 0.5) / GRID) * 100,
  });

  const cellColors = new Map<string, string>();
  ENDPOINTS.forEach((ep) => {
    paths[ep.color].forEach(([r, c]) => cellColors.set(KEY(r, c), ep.hex));
  });

  return (
    <div className="border border-[var(--border-rule)] bg-[var(--bg-card)] p-5 md:p-6">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
          Interactive concept demo
        </span>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-[var(--text-body)] uppercase transition-colors hover:text-[var(--text-primary)]"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="mx-auto max-w-[300px]">
        <div
          ref={boardRef}
          data-cursor="DRAG"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => setActiveColor(null)}
          onPointerCancel={() => setActiveColor(null)}
          className="relative aspect-square w-full touch-none select-none overflow-hidden border border-[var(--border-rule)] bg-[var(--bg-paper)]"
        >
          <div
            className="grid h-full w-full"
            style={{
              gridTemplateColumns: `repeat(${GRID}, 1fr)`,
              gridTemplateRows: `repeat(${GRID}, 1fr)`,
            }}
          >
            {Array.from({ length: GRID * GRID }).map((_, i) => {
              const r = Math.floor(i / GRID);
              const c = i % GRID;
              const tint = cellColors.get(KEY(r, c));
              return (
                <div
                  key={KEY(r, c)}
                  className="border-[0.5px] border-[var(--border-rule)] transition-colors duration-150"
                  style={{ backgroundColor: tint ? `${tint}1A` : 'transparent' }}
                />
              );
            })}
          </div>

          <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
            {ENDPOINTS.map((ep) => {
              const p = paths[ep.color];
              if (p.length < 2) return null;
              const d = p
                .map((coord, idx) => {
                  const pt = toPercent(coord);
                  return `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`;
                })
                .join(' ');
              return (
                <path
                  key={ep.color}
                  d={d}
                  fill="none"
                  stroke={ep.hex}
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={isColorComplete(ep) ? 0.95 : 0.72}
                />
              );
            })}
            {ENDPOINTS.map((ep) =>
              ep.cells.map((cell, ci) => {
                const pt = toPercent(cell);
                return (
                  <g key={`${ep.color}-${ci}`}>
                    <circle cx={pt.x} cy={pt.y} r="5" fill={ep.hex} />
                    <circle cx={pt.x} cy={pt.y} r="1.8" fill="var(--bg-card)" />
                  </g>
                );
              })
            )}
          </svg>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--border-rule)] pt-3 font-mono text-[10px] text-[var(--text-muted)]">
        <span>
          {allSolved ? (
            <span className="inline-flex items-center gap-1 text-[var(--accent)]">
              <Check className="h-3 w-3" /> All pairs linked
            </span>
          ) : (
            'Drag to link matching pairs'
          )}
        </span>
        <span className="tabular-nums">
          {completedCount} / {ENDPOINTS.length}
        </span>
      </div>
    </div>
  );
}
