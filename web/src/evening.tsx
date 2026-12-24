import { createContext, useContext, useState, type ReactNode } from 'react';
import { DEFAULT_PROGRAM, evening, parseProgram } from './program';

// What this phone remembers: the programme, which songs have been sung tonight, and the text size.

const KEYS = { program: 'julesange-program', sung: 'julesange-sung', size: 'julesange-size' };
export const SIZES = ['text-xl/8', 'text-2xl/10', 'text-3xl/12', 'text-4xl/14'];
const NORMAL = 1;

function read(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function write(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* private mode: kept until reload */ }
}

// A shared link (?p=…) sets the programme; then the address is tidied, so a reload keeps later changes.
function firstProgram() {
  const url = new URL(location.href);
  const shared = parseProgram(url.searchParams.get('p'));
  if (url.searchParams.has('p')) {
    url.searchParams.delete('p');
    history.replaceState(null, '', url);
  }
  if (shared) write(KEYS.program, shared.join(''));
  return shared ?? parseProgram(read(KEYS.program)) ?? DEFAULT_PROGRAM;
}

function firstSung(): string[] {
  const [when, codes] = (read(KEYS.sung) ?? '').split(':');
  return when === evening(new Date()) ? [...(codes ?? '')] : [];
}

function firstSize() {
  const n = Number(read(KEYS.size) ?? NORMAL);
  return SIZES[n] ? n : NORMAL;
}

function useStore() {
  const [program, setProgramState] = useState(firstProgram);
  const [sung, setSungState] = useState(firstSung);
  const [size, setSizeState] = useState(firstSize);

  function setSung(next: string[]) {
    write(KEYS.sung, `${evening(new Date())}:${next.join('')}`);
    setSungState(next);
  }

  return {
    program,
    sung,
    size,
    setProgram(next: string[]) {
      write(KEYS.program, next.join(''));
      setProgramState(next);
    },
    light(code: string) {
      if (!sung.includes(code)) setSung([...sung, code]);
    },
    blowOut() { setSung([]); },
    resize(step: -1 | 1) {
      const next = Math.min(SIZES.length - 1, Math.max(0, size + step));
      write(KEYS.size, String(next));
      setSizeState(next);
    },
  };
}

const Evening = createContext<ReturnType<typeof useStore> | null>(null);

export function EveningProvider({ children }: { children: ReactNode }) {
  return <Evening value={useStore()}>{children}</Evening>;
}

export function useEvening() {
  const store = useContext(Evening);
  if (!store) throw new Error('useEvening outside EveningProvider');
  return store;
}
