import { ArrowDown, ArrowUp, Minus, Plus, RotateCcw } from 'lucide-react';
import { useEvening } from '../evening';
import { DEFAULT_PROGRAM, leftOut, move, songsOf } from '../program';
import Sheet from './Sheet';

// Tonight's programme: the order, and which songs are in it.
export default function ProgramSheet({ onClose }: { onClose: () => void }) {
  const { program, setProgram } = useEvening();
  const songs = songsOf(program);
  const rest = leftOut(program);
  const button = 'grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-soft hover:bg-line disabled:opacity-35';

  return (
    <Sheet title="Aftenens program" onClose={onClose}>
      <ul>
        {songs.map((s, i) => (
          <li key={s.code} className="flex items-center gap-1.5 border-b border-line py-2 last:border-0">
            <span className="min-w-0 flex-1 font-semibold">{s.title}</span>
            <button className={button} disabled={i === 0} aria-label={`Flyt ${s.title} op`}
              onClick={() => setProgram(move(program, s.code, -1))}><ArrowUp className="h-5 w-5" /></button>
            <button className={button} disabled={i === songs.length - 1} aria-label={`Flyt ${s.title} ned`}
              onClick={() => setProgram(move(program, s.code, 1))}><ArrowDown className="h-5 w-5" /></button>
            <button className={button} disabled={songs.length === 1} aria-label={`Tag ${s.title} ud`}
              onClick={() => setProgram(program.filter((c) => c !== s.code))}><Minus className="h-5 w-5" /></button>
          </li>
        ))}
      </ul>
      {rest.length > 0 && (
        <>
          <h3 className="mt-6 mb-1 text-sm font-semibold text-muted">Ikke med i aften</h3>
          <ul>
            {rest.map((s) => (
              <li key={s.code} className="flex items-center gap-1.5 border-b border-line py-2 last:border-0">
                <span className="min-w-0 flex-1 text-muted">{s.title}</span>
                <button className={button} aria-label={`Tag ${s.title} med`}
                  onClick={() => setProgram([...program, s.code])}><Plus className="h-5 w-5" /></button>
              </li>
            ))}
          </ul>
        </>
      )}
      <button onClick={() => setProgram(DEFAULT_PROGRAM)} className="btn-quiet mt-5 w-full">
        <RotateCcw className="h-5 w-5" /> Tilbage til standardprogrammet
      </button>
    </Sheet>
  );
}
