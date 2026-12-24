import { useState } from 'react';

// Automatisk follows the phone; Lys/Mørk is a choice kept on this device only.
export type Theme = 'auto' | 'light' | 'dark';

const KEY = 'julesange-theme';
const BARS = { light: '#fbf7f1', dark: '#0f1714' };

function stored(): Theme {
  try {
    const t = localStorage.getItem(KEY);
    return t === 'light' || t === 'dark' ? t : 'auto';
  } catch {
    return 'auto';
  }
}

// index.html applies the stored theme before first paint; this keeps it in step afterwards,
// including the browser/status bar colour.
function apply(theme: Theme) {
  const root = document.documentElement;
  if (theme === 'auto') delete root.dataset.theme;
  else root.dataset.theme = theme;

  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    const media = meta.media.includes('dark') ? 'dark' : 'light';
    meta.content = BARS[theme === 'auto' ? media : theme];
  });
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(stored);

  function choose(next: Theme) {
    try {
      if (next === 'auto') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, next);
    } catch { /* private mode: the choice lasts until reload */ }
    apply(next);
    setTheme(next);
  }

  return { theme, choose };
}
