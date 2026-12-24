import { useEffect, useRef, useState } from 'react';

// A string of Christmas lights hanging across the top of the page. The bulbs take turns twinkling.
// One bulb per ~28 px of width, so they keep their shape on a phone and on a wide screen alike.
const COLORS = ['fill-accent', 'fill-gold', 'fill-pine', 'fill-bulb-blue'];
const STEP = 28, HEIGHT = 42;

export default function Lights() {
  const box = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(14);

  useEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setCount(Math.max(6, Math.round(e.contentRect.width / STEP))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const width = count * STEP;
  // The wire sags between hooks, every four bulbs; each bulb hangs from the curve.
  const sag = (x: number) => 7 + 7 * Math.cos((x / (STEP * 4)) * Math.PI * 2 + Math.PI);
  const wire = Array.from({ length: count * 4 + 1 }, (_, i) => {
    const x = (i * STEP) / 4;
    return `${i === 0 ? 'M' : 'L'}${x} ${(sag(x) + 6).toFixed(1)}`;
  }).join(' ');

  return (
    <div ref={box} className="pointer-events-none h-10 w-full overflow-hidden" aria-hidden>
      <svg viewBox={`0 0 ${width} ${HEIGHT}`} preserveAspectRatio="xMidYMin meet" className="block h-10 w-full">
        <path d={wire} className="fill-none stroke-fg" strokeWidth="1.2" opacity="0.55" />
        {Array.from({ length: count }, (_, i) => {
          const x = STEP / 2 + i * STEP;
          return (
            <g key={i} transform={`translate(${x} ${sag(x) + 6})`}>
              <rect x="-2.2" y="0" width="4.4" height="4" rx="1" className="fill-muted" />
              <ellipse cx="0" cy="11" rx="4.2" ry="7.5" className={`${COLORS[i % COLORS.length]} twinkle`}
                style={{ animationDelay: `${(i * 0.37) % 2.4}s` }} />
              <ellipse cx="-1.3" cy="8.5" rx="1.1" ry="2.4" className="fill-wax" opacity="0.6" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
