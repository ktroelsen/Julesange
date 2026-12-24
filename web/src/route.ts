import { useSyncExternalStore } from 'react';

// Addresses live after the # (#/sang/glade-jul), so the static host only ever serves index.html.
const subscribe = (changed: () => void) => {
  window.addEventListener('hashchange', changed);
  return () => window.removeEventListener('hashchange', changed);
};

/** The id of the open song, or null on the front page. */
export function useSongId() {
  return useSyncExternalStore(subscribe, () => location.hash.match(/^#\/sang\/([a-z-]+)$/)?.[1] ?? null);
}

export const songHref = (id: string) => `#/sang/${id}`;
