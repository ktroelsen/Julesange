import { Flame, ListOrdered, Monitor, Moon, Music, QrCode, Sun } from 'lucide-react';
import { useState } from 'react';
import { Nisse, Sleigh } from './components/Characters';
import Lights from './components/Lights';
import ProgramSheet from './components/ProgramSheet';
import ShareSheet from './components/ShareSheet';
import Snow from './components/Snow';
import Tree from './components/Tree';
import { useEvening } from './evening';
import { songsOf } from './program';
import { songHref } from './route';
import type { Mood } from './songs';
import { useTheme, type Theme } from './theme';

const THEMES: Record<Theme, { next: Theme; label: string; icon: typeof Sun }> = {
  auto: { next: 'light', label: 'Automatisk', icon: Monitor },
  light: { next: 'dark', label: 'Lyst', icon: Sun },
  dark: { next: 'auto', label: 'Mørkt', icon: Moon },
};

const MOODS: Record<Mood, string> = { stille: 'Stille', fart: 'Fart på' };

export default function Home() {
  const { program, sung, blowOut } = useEvening();
  const { theme, choose } = useTheme();
  const [sheet, setSheet] = useState<'share' | 'program' | null>(null);

  const songs = songsOf(program);
  const lit = songs.flatMap((s, i) => (sung.includes(s.code) ? [i] : []));
  const next = songs.find((s) => !sung.includes(s.code));
  const Theme = THEMES[theme];

  return (
    <div className="mx-auto min-h-full max-w-5xl pb-[max(2rem,env(safe-area-inset-bottom))]">
      <Lights />
      <header className="flex items-center justify-between gap-3 px-4 pt-2 pb-4">
        <h1 className="font-display text-4xl font-extrabold tracking-tight">Julesange</h1>
        <button onClick={() => choose(Theme.next)} aria-label={`Tema: ${Theme.label}. Skift`}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-soft hover:bg-line">
          <Theme.icon className="h-5 w-5" />
        </button>
      </header>

      <main className="grid items-start gap-6 px-4 md:grid-cols-2">
        <section className="hero relative overflow-hidden rounded-3xl p-5 text-center shadow-card md:sticky md:top-4">
          <Snow />
          <div className="sleigh pointer-events-none absolute top-6 left-0 w-full text-hero-muted opacity-70 motion-reduce:hidden">
            <Sleigh className="bob h-9 w-36" />
          </div>
          <Tree count={songs.length} lit={lit} className="relative mx-auto h-72 w-auto" />
          <p className="relative mt-3 font-display text-2xl font-semibold">
            {!next ? 'Glædelig jul!' : lit.length === 0 ? 'Et lys for hver sang' : `${lit.length} af ${songs.length} lys er tændt`}
          </p>
          <p className="relative mt-1 mb-5 text-hero-muted">
            {!next ? 'Alle lysene på træet er tændt.' : 'Syng en sang til ende, og tænd dens lys på træet.'}
          </p>
          {next ? (
            <a href={songHref(next.id)} className="btn relative w-full bg-candle text-qr-ink hover:bg-glow">
              <Music className="h-5 w-5 shrink-0" /> {lit.length === 0 ? 'Begynd med' : 'Næste:'} {next.title}
            </a>
          ) : (
            <button onClick={blowOut} className="btn relative w-full bg-night-soft text-on-hero">Pust lysene ud, og begynd forfra</button>
          )}
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold">Aftenens program</h2>
            <Nisse className="h-12 w-12 shrink-0" />
          </div>
          <div className="mb-4 flex gap-3">
            <button onClick={() => setSheet('program')} className="btn-quiet flex-1"><ListOrdered className="h-5 w-5" /> Ret</button>
            <button onClick={() => setSheet('share')} className="btn-quiet flex-1"><QrCode className="h-5 w-5" /> Del</button>
          </div>
          <ol className="card divide-y divide-line">
            {songs.map((s) => {
              const done = sung.includes(s.code);
              return (
                <li key={s.code}>
                  <a href={songHref(s.id)} className="flex min-h-16 items-center gap-3 px-4 py-3 hover:bg-soft">
                    <Flame className={`h-6 w-6 shrink-0 ${done ? 'fill-flame text-flame' : 'text-line'}`} aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{s.title}{done && <span className="sr-only"> (sunget)</span>}</span>
                      <span className="block text-sm text-muted">{s.verses.length} vers</span>
                    </span>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-sm ${s.mood === 'fart' ? 'bg-chip-red' : 'bg-chip-green'}`}>
                      {MOODS[s.mood]}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
          {next && lit.length > 0 && (
            <button onClick={blowOut} className="mt-4 w-full py-3 text-muted underline underline-offset-4">Pust lysene ud</button>
          )}
        </section>
      </main>

      {sheet === 'share' && <ShareSheet onClose={() => setSheet(null)} />}
      {sheet === 'program' && <ProgramSheet onClose={() => setSheet(null)} />}
    </div>
  );
}
