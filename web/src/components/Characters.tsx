// The Christmas characters: a nisse, Rudolph the reindeer and the julemand, drawn on a 64-unit grid
// with the theme's tokens (so they work in dark mode too). Purely decoration: hidden from screen readers.

type Props = { className?: string };

export function Nisse({ className = 'h-14 w-14' }: Props) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      {/* the hat, flopping over to the right, with its pompom */}
      <path d="M13 31 C14 16 24 6 38 6 C48 6 55 12 57 22 C52 17 46 16 42 18 C47 22 50 27 51 31 Z" className="fill-accent" />
      <circle cx="57" cy="23" r="4.5" className="fill-wax stroke-line" strokeWidth="1" />
      {/* face */}
      <circle cx="32" cy="38" r="13" className="fill-skin" />
      {/* beard */}
      <path d="M18 37 C18 54 25 61 32 61 C39 61 46 54 46 37 C42 44 37 47 32 47 C27 47 22 44 18 37 Z" className="fill-wax stroke-line" strokeWidth="1" />
      {/* hat brim */}
      <rect x="11" y="27" width="42" height="8" rx="4" className="fill-wax stroke-line" strokeWidth="1" />
      {/* eyes, cheeks, nose and moustache */}
      <circle cx="27" cy="38" r="1.7" className="fill-fg" />
      <circle cx="37" cy="38" r="1.7" className="fill-fg" />
      <circle cx="23" cy="42" r="2.6" className="fill-cheek" opacity="0.6" />
      <circle cx="41" cy="42" r="2.6" className="fill-cheek" opacity="0.6" />
      <path d="M24 47 C27 43 30 44 32 46 C34 44 37 43 40 47 C36 50 34 49 32 48 C30 49 28 50 24 47 Z" className="fill-wax stroke-line" strokeWidth="1" />
      <circle cx="32" cy="43" r="3" className="fill-cheek" />
    </svg>
  );
}

export function Reindeer({ className = 'h-14 w-14' }: Props) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      {/* antlers */}
      <g className="stroke-antler" strokeWidth="3.2" strokeLinecap="round" fill="none">
        <path d="M24 22 L17 8 M19.5 13 L11 11 M18 10 L21 3" />
        <path d="M40 22 L47 8 M44.5 13 L53 11 M46 10 L43 3" />
      </g>
      {/* ears */}
      <ellipse cx="17" cy="28" rx="7" ry="3.6" transform="rotate(-25 17 28)" className="fill-fur" />
      <ellipse cx="47" cy="28" rx="7" ry="3.6" transform="rotate(25 47 28)" className="fill-fur" />
      {/* head and muzzle */}
      <ellipse cx="32" cy="36" rx="13" ry="15" className="fill-fur" />
      <ellipse cx="32" cy="47" rx="9.5" ry="7.5" className="fill-fur-light" />
      {/* eyes with a little shine */}
      <circle cx="26.5" cy="34" r="2.3" className="fill-fg" />
      <circle cx="37.5" cy="34" r="2.3" className="fill-fg" />
      <circle cx="27.2" cy="33.3" r="0.7" className="fill-wax" />
      <circle cx="38.2" cy="33.3" r="0.7" className="fill-wax" />
      {/* Rudolph's red nose */}
      <circle cx="32" cy="44" r="5" className="fill-accent" />
      <circle cx="30.3" cy="42.4" r="1.4" className="fill-wax" opacity="0.7" />
      <path d="M28.5 51 Q32 53.5 35.5 51" className="stroke-fg" strokeWidth="1.3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Santa({ className = 'h-14 w-14' }: Props) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      {/* hat, falling to the left */}
      <path d="M12 28 C12 14 22 6 34 6 C46 6 52 15 52 28 Z" className="fill-accent" />
      <path d="M20 12 C12 12 7 18 6 26" className="stroke-accent" strokeWidth="7" strokeLinecap="round" fill="none" />
      <circle cx="6" cy="28" r="4.5" className="fill-wax stroke-line" strokeWidth="1" />
      {/* face */}
      <circle cx="32" cy="35" r="12.5" className="fill-skin" />
      {/* the big round beard */}
      <path d="M14 33 C12 50 22 62 32 62 C42 62 52 50 50 33 C46 42 40 45 32 45 C24 45 18 42 14 33 Z" className="fill-wax stroke-line" strokeWidth="1" />
      {/* hat brim and eyebrows */}
      <rect x="10" y="24" width="44" height="8.5" rx="4.2" className="fill-wax stroke-line" strokeWidth="1" />
      <path d="M23 33 Q26.5 31 29 33 M35 33 Q37.5 31 41 33" className="stroke-wax" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {/* twinkling eyes, rosy cheeks, nose and moustache */}
      <path d="M24.5 37 Q26.5 35.3 28.5 37 M35.5 37 Q37.5 35.3 39.5 37" className="stroke-fg" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <circle cx="22" cy="40" r="2.8" className="fill-cheek" opacity="0.65" />
      <circle cx="42" cy="40" r="2.8" className="fill-cheek" opacity="0.65" />
      <path d="M21 45 C25 40 29 41 32 44 C35 41 39 40 43 45 C38 48 35 47 32 46 C29 47 26 48 21 45 Z" className="fill-wax stroke-line" strokeWidth="1" />
      <circle cx="32" cy="41.5" r="3.2" className="fill-cheek" />
    </svg>
  );
}

/** The julemand in his sleigh behind two reindeer, as a silhouette against the night sky. */
export function Sleigh({ className = 'h-10 w-40' }: Props) {
  // One galloping reindeer, placed twice.
  const deer = (
    <>
      <path d="M8 22 C8 17 14 15 22 16 C27 16 30 14 32 10 L34 11 C34 15 32 19 29 21 C27 23 22 24 16 24 C12 24 9 24 8 22 Z" />
      <path d="M32 10 L35 4 M33.5 7 L38 6 M31 10 L28 4 M29.5 7 L25 5" strokeWidth="1.3" strokeLinecap="round" className="stroke-current" fill="none" />
      <path d="M11 23 L6 29 M14 24 L12 31 M23 23 L27 30 M27 22 L33 27" strokeWidth="1.6" strokeLinecap="round" className="stroke-current" fill="none" />
      <path d="M8 19 L4 17" strokeWidth="1.6" strokeLinecap="round" className="stroke-current" />
    </>
  );
  return (
    <svg viewBox="0 0 170 40" className={className} aria-hidden fill="currentColor">
      <g transform="translate(124 2)">{deer}</g>
      <g transform="translate(90 5)">{deer}</g>
      {/* reins */}
      <path d="M62 20 C80 16 100 18 126 18" strokeWidth="0.9" className="stroke-current" fill="none" />
      {/* the sleigh with its curled runner */}
      <path d="M18 22 L62 22 C64 22 64 26 62 30 L26 30 C20 30 18 26 18 22 Z" />
      <path d="M14 35 L64 35 C70 35 72 31 70 28" strokeWidth="2" strokeLinecap="round" className="stroke-current" fill="none" />
      <path d="M26 30 L24 35 M56 30 L58 35" strokeWidth="2" className="stroke-current" />
      {/* the julemand and his sack */}
      <circle cx="44" cy="15" r="7" />
      <path d="M40 10 C40 3 47 1 52 6 C50 6 48 7 47 9 Z" />
      <circle cx="53" cy="6" r="1.8" />
      <path d="M22 22 C20 14 24 10 30 11 C35 12 35 18 33 22 Z" />
    </svg>
  );
}
