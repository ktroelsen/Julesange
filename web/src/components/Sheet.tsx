import { X } from 'lucide-react';
import { useEffect, useId, useRef, type ReactNode } from 'react';

// A panel that slides up from the bottom (a dialog on desktop). Tap outside or Esc closes it.
export default function Sheet({ title, onClose, children }: { title: ReactNode; onClose: () => void; children: ReactNode }) {
  const box = useRef<HTMLElement>(null);
  const titleId = useId();
  // Focus moves into the sheet (unless a field in it asked for it), and back where it was on close.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    if (!box.current?.contains(document.activeElement)) box.current?.querySelector<HTMLElement>('button, input, select, textarea, a[href]')?.focus();
    return () => { if (before && document.contains(before)) before.focus(); };
  }, []);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 md:items-center" onClick={onClose}>
      <section
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[85vh] w-full max-w-lg flex-col rounded-t-3xl bg-surface pb-[env(safe-area-inset-bottom)] md:rounded-3xl"
      >
        <header className="flex items-center justify-between gap-3 px-5 pt-5 pb-3">
          <h2 id={titleId} className="text-lg font-bold">{title}</h2>
          <button onClick={onClose} aria-label="Luk" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-soft">
            <X className="h-5 w-5" />
          </button>
        </header>
        <div className="overflow-y-auto px-5 pb-5">{children}</div>
      </section>
    </div>
  );
}
