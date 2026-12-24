import { AArrowDown, AArrowUp, ArrowLeft, ChevronLeft, Flame, Footprints } from 'lucide-react';
import { useEffect } from 'react';
import Snow from './components/Snow';
import { SIZES, useEvening } from './evening';
import { songAfter, songBefore } from './program';
import { songHref } from './route';
import type { Song } from './songs';

// The screen stays on while we sing (it lets go by itself when the page is hidden, so ask again).
function useWakeLock() {
  useEffect(() => {
    if (!('wakeLock' in navigator)) return;
    let gone = false;
    let lock: WakeLockSentinel | undefined;
    const ask = () => {
      if (document.visibilityState !== 'visible') return;
      navigator.wakeLock.request('screen')
        .then((l) => { if (gone) void l.release(); else lock = l; })
        .catch(() => undefined);
    };
    ask();
    document.addEventListener('visibilitychange', ask);
    return () => {
      gone = true;
      document.removeEventListener('visibilitychange', ask);
      void lock?.release();
    };
  }, []);
}

// One song in large type on a night-dark page, easy on the eyes beside a lit tree.
export default function SongPage({ song }: { song: Song }) {
  const { program, light, size, resize } = useEvening();
  const before = songBefore(program, song.code);
  const after = program.includes(song.code) ? songAfter(program, song.code) : undefined;
  useWakeLock();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const round = 'grid h-11 w-11 shrink-0 place-items-center rounded-full bg-night-soft disabled:opacity-35';

  return (
    <div className="hero relative min-h-full">
      <div className="pointer-events-none fixed inset-x-0 top-0 h-80 overflow-hidden opacity-40"><Snow /></div>

      <header className="sticky top-0 z-10 bg-hero-2 pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex max-w-2xl items-center gap-2 px-4 py-2">
          <a href="#/" aria-label="Til programmet" className={round}><ArrowLeft className="h-5 w-5" /></a>
          <span className="flex-1" />
          <button onClick={() => resize(-1)} disabled={size === 0} aria-label="Mindre tekst" className={round}><AArrowDown className="h-6 w-6" /></button>
          <button onClick={() => resize(1)} disabled={size === SIZES.length - 1} aria-label="Større tekst" className={round}><AArrowUp className="h-6 w-6" /></button>
        </div>
      </header>

      <main className="relative mx-auto max-w-2xl px-5 pt-5 pb-36">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-balance">{song.title}</h1>
        <p className="mt-2 text-hero-muted">{song.credits}</p>
        <p className="mt-4 flex items-center gap-3 rounded-2xl bg-night-soft px-4 py-3">
          <Footprints className="h-5 w-5 shrink-0 text-glow" aria-hidden /> {song.move}
        </p>
        <ol className={`mt-8 space-y-10 ${SIZES[size]}`}>
          {song.verses.map((verse, i) => (
            <li key={i} className="flex gap-3">
              <span className="w-7 shrink-0 font-display font-semibold text-glow" aria-hidden>{i + 1}</span>
              <p className="min-w-0 flex-1">
                {verse.split('\n').map((line, n) => (
                  // a line too long for the screen continues indented, so the lines stay readable as lines
                  <span key={n} className="block pl-6 -indent-6">{line}</span>
                ))}
              </p>
            </li>
          ))}
        </ol>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-night-line bg-hero-2 pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3">
          {before && (
            <a href={songHref(before.id)} aria-label={`Forrige: ${before.title}`}
              className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-night-soft"><ChevronLeft className="h-6 w-6" /></a>
          )}
          <a href={after ? songHref(after.id) : '#/'} onClick={() => light(song.code)}
            className="btn min-w-0 flex-1 bg-candle py-2 text-left text-qr-ink hover:bg-glow">
            <Flame className="h-6 w-6 shrink-0 fill-glow text-berry" aria-hidden />
            <span className="min-w-0">
              <span className="block">Tænd lyset</span>
              <span className="block truncate text-sm font-normal">{after ? `Næste: ${after.title}` : 'Tilbage til træet'}</span>
            </span>
          </a>
        </div>
      </nav>
    </div>
  );
}
