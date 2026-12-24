// Snow falling inside its (relative, overflow-hidden) parent. Fixed positions, so it looks the same
// on every visit; still flakes for those who prefer less motion.
const FLAKES = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  size: 2 + ((i * 7) % 4),
  duration: 7 + ((i * 11) % 9),
  delay: -((i * 13) % 15),
  opacity: 0.35 + ((i * 17) % 50) / 100,
}));

export default function Snow() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {FLAKES.map((f, i) => (
        <span key={i} className="snowflake absolute rounded-full bg-on-hero"
          style={{ left: `${f.left}%`, top: `${f.top}%`, width: f.size, height: f.size, opacity: f.opacity,
            animationDuration: `${f.duration}s`, animationDelay: `${f.delay}s` }} />
      ))}
    </div>
  );
}
