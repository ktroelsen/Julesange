// The Christmas tree on the front page, with one candle for each song in tonight's programme. A candle
// burns once its song has been sung; when they all do, the star shines too.

// Where the candles stand, bottom up, so the light climbs the tree.
const SPOTS = [
  [46, 196], [100, 204], [154, 196], [72, 172], [128, 172], [58, 142],
  [100, 148], [142, 142], [82, 114], [120, 112], [86, 80], [113, 78],
] as const;

const BAUBLES = [
  [73, 200, 'fill-berry'], [128, 201, 'fill-gold'], [100, 176, 'fill-berry'], [79, 146, 'fill-gold'],
  [121, 143, 'fill-berry'], [101, 118, 'fill-gold'], [100, 88, 'fill-berry'],
] as const;

export default function Tree({ count, lit, className }: { count: number; lit: number[]; className?: string }) {
  const all = count > 0 && lit.length >= count;
  return (
    <svg viewBox="0 0 200 250" className={`overflow-visible ${className ?? ''}`} role="img"
      aria-label={`Juletræet: ${lit.length} af ${count} lys er tændt`}>
      <defs>
        <radialGradient id="glow">
          <stop offset="0" className="[stop-color:var(--color-glow)]" stopOpacity="0.75" />
          <stop offset="1" className="[stop-color:var(--color-glow)]" stopOpacity="0" />
        </radialGradient>
      </defs>
      {all && <circle cx="100" cy="28" r="46" fill="url(#glow)" />}
      <ellipse cx="100" cy="240" rx="62" ry="7" className="fill-hero-2" opacity="0.6" />
      <rect x="91" y="210" width="18" height="28" rx="2" className="fill-bark" />
      {/* three tiers, each with its own shadow under the one above */}
      <path d="M100 118 L176 214 C152 224 128 212 100 222 C72 212 48 224 24 214 Z" className="fill-fir-dark" />
      <path d="M100 118 L170 206 C148 216 126 206 100 215 C74 206 52 216 30 206 Z" className="fill-fir" />
      <path d="M100 74 L156 160 C138 168 120 159 100 167 C80 159 62 168 44 160 Z" className="fill-fir-dark" />
      <path d="M100 74 L151 153 C134 161 119 152 100 160 C81 152 66 161 49 153 Z" className="fill-fir" />
      <path d="M100 34 L137 104 C124 111 113 103 100 110 C87 103 76 111 63 104 Z" className="fill-fir-dark" />
      <path d="M100 34 L133 98 C122 105 112 97 100 104 C88 97 78 105 67 98 Z" className="fill-fir" />
      {BAUBLES.map(([x, y, fill]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="4.6" className={fill} />
          <circle cx={x - 1.5} cy={y - 1.6} r="1.2" className="fill-candle" opacity="0.7" />
        </g>
      ))}
      <path d="M100 12 L104.4 23 L116 24 L107 31.4 L110 43 L100 36.5 L90 43 L93 31.4 L84 24 L95.6 23 Z"
        className={all ? 'twinkle fill-glow' : 'fill-gold'} />
      {SPOTS.slice(0, count).map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x="-2.6" y="-13" width="5.2" height="13" rx="1" className="fill-candle" />
          <ellipse cx="0" cy="0.5" rx="6" ry="2" className="fill-gold" />
          {lit.includes(i) && (
            <g className="kindle">
              <circle cx="0" cy="-19" r="17" fill="url(#glow)" />
              <g className="flicker [transform-box:fill-box]" style={{ animationDelay: `${(i * 0.29) % 1.8}s` }}>
                <path d="M0 -27 C4 -21 3.6 -15 0 -14 C-3.6 -15 -4 -21 0 -27 Z" className="fill-glow" />
                <path d="M0 -21 C1.8 -18 1.6 -15.4 0 -15 C-1.6 -15.4 -1.8 -18 0 -21 Z" className="fill-candle" />
              </g>
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}
