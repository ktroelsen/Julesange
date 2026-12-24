import { describe, expect, it } from 'vitest';
import { DEFAULT_PROGRAM, evening, leftOut, move, parseProgram, shareLink, songAfter, songBefore, songsOf } from './program';
import { SONGS } from './songs';

describe('songs', () => {
  it('have unique ids and one-letter codes', () => {
    expect(new Set(SONGS.map((s) => s.id)).size).toBe(SONGS.length);
    expect(new Set(SONGS.map((s) => s.code)).size).toBe(SONGS.length);
    for (const s of SONGS) expect(s.code).toMatch(/^[a-z]$/);
  });

  it('have verses without stray blanks', () => {
    for (const s of SONGS) {
      expect(s.verses.length, s.id).toBeGreaterThan(1);
      for (const line of s.verses.flatMap((v) => v.split('\n'))) expect(line, s.id).toBe(line.trim());
      for (const line of s.verses.flatMap((v) => v.split('\n'))) expect(line, s.id).not.toBe('');
    }
  });

  it('build the repeating songs right', () => {
    const verse = (id: string, n: number) => SONGS.find((s) => s.id === id)!.verses[n - 1].split('\n');
    expect(verse('enebaerbusk', 1)[5]).toBe('vasker vort tøj, vasker vort tøj,');
    expect(verse('enebaerbusk', 7)[5]).toBe('til kirke vi går, til kirke vi går,');
    expect(verse('sikken-voldsom-traengsel', 1).slice(-4)).toEqual([
      'pris, pris, pris, pris, pris, pris,', 'tænk Dem bare, under indkøbspris,',
      'pris, pris, pris, pris, pris, pris,', 'tænk Dem bare, under indkøbspris!',
    ]);
    expect(verse('nu-har-vi-jul-igen', 2)).toHaveLength(12);
  });
});

describe('programme', () => {
  it('reads a shared programme and drops what it does not know', () => {
    expect(parseProgram('hh?ab')).toEqual(['h', 'a', 'b']);
    expect(parseProgram('?!')).toBeNull();
    expect(parseProgram(null)).toBeNull();
  });

  it('moves songs and stops at the ends', () => {
    expect(move(['a', 'b', 'c'], 'b', -1)).toEqual(['b', 'a', 'c']);
    expect(move(['a', 'b', 'c'], 'c', 1)).toEqual(['a', 'b', 'c']);
  });

  it('knows the neighbours and what is left out', () => {
    expect(songAfter(['b', 'a'], 'b')?.code).toBe('a');
    expect(songAfter(['b', 'a'], 'a')).toBeUndefined();
    expect(songBefore(['b', 'a'], 'b')).toBeUndefined();
    expect(songsOf(['b', 'a'])).toHaveLength(2);
    expect(leftOut(DEFAULT_PROGRAM)).toHaveLength(0);
    expect(leftOut(['a'])).toHaveLength(SONGS.length - 1);
  });

  it('shares a short link for the standard programme', () => {
    expect(shareLink('https://x.dk', DEFAULT_PROGRAM)).toBe('https://x.dk/');
    expect(shareLink('https://x.dk', ['h', 'a'])).toBe('https://x.dk/?p=ha');
  });

  it('keeps the candles past midnight', () => {
    expect(evening(new Date(2026, 11, 25, 1, 0))).toBe(evening(new Date(2026, 11, 24, 18, 0)));
    expect(evening(new Date(2026, 11, 25, 18, 0))).not.toBe(evening(new Date(2026, 11, 24, 18, 0)));
  });
});
