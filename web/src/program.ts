import { SONGS, type Song } from './songs';

// Tonight's programme: the songs we sing, in order. Songs left out are simply not in the list.

export const DEFAULT_PROGRAM = SONGS.map((s) => s.code);

const byCode = new Map(SONGS.map((s) => [s.code, s]));

/** Known codes, each once, in the order given. Null when nothing usable is left. */
export function parseProgram(text: string | null): string[] | null {
  const codes = [...new Set(text ?? '')].filter((c) => byCode.has(c));
  return codes.length > 0 ? codes : null;
}

export function songsOf(program: string[]): Song[] {
  return program.flatMap((c) => byCode.get(c) ?? []);
}

export function leftOut(program: string[]): Song[] {
  return SONGS.filter((s) => !program.includes(s.code));
}

/** Moves one song a step up (-1) or down (1); unchanged at the ends. */
export function move(program: string[], code: string, step: -1 | 1): string[] {
  const from = program.indexOf(code);
  const to = from + step;
  if (from < 0 || to < 0 || to >= program.length) return program;
  const next = [...program];
  [next[from], next[to]] = [next[to], next[from]];
  return next;
}

/** The song after this one, or undefined at the end. A song outside the programme leads to its start. */
export function songAfter(program: string[], code: string): Song | undefined {
  return songsOf(program)[program.indexOf(code) + 1];
}

export function songBefore(program: string[], code: string): Song | undefined {
  return songsOf(program)[program.indexOf(code) - 1];
}

/** The link in the QR code: opens the app with our programme. */
export function shareLink(origin: string, program: string[]) {
  return program.join('') === DEFAULT_PROGRAM.join('') ? `${origin}/` : `${origin}/?p=${program.join('')}`;
}

/** Candles belong to one evening: past midnight still counts, the next noon does not. */
export function evening(now: Date): string {
  const d = new Date(now.getTime());
  d.setHours(d.getHours() - 12);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
