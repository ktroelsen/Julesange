import { Check, Copy, Share2 } from 'lucide-react';
import { useState } from 'react';
import { encode } from 'uqr';
import { useEvening } from '../evening';
import { shareLink } from '../program';
import Sheet from './Sheet';

// A QR code for the others around the tree: it opens the app with our programme.
export default function ShareSheet({ onClose }: { onClose: () => void }) {
  const { program } = useEvening();
  const [copied, setCopied] = useState(false);
  const link = shareLink(location.origin, program);
  const { data, size } = encode(link, { border: 4 });
  const path = data.flatMap((row, y) => row.flatMap((on, x) => (on ? [`M${x} ${y}h1v1h-1z`] : []))).join('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch { /* not allowed: the address is written on the sheet */ }
  }

  return (
    <Sheet title="Få de andre med" onClose={onClose}>
      <p className="text-muted">Ret kameraet mod koden, så åbner sangene i samme rækkefølge på deres telefon.</p>
      <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto my-5 w-full max-w-72 rounded-2xl" role="img"
        aria-label={`QR-kode til ${link}`} shapeRendering="crispEdges">
        <rect width={size} height={size} className="fill-qr-paper" />
        <path d={path} className="fill-qr-ink" />
      </svg>
      <p className="mb-4 text-center font-semibold break-all select-all">{link}</p>
      <div className="flex gap-3">
        <button onClick={() => void copy()} className="btn-quiet flex-1">
          {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />} {copied ? 'Kopieret' : 'Kopiér link'}
        </button>
        {'share' in navigator && (
          <button onClick={() => void navigator.share({ title: 'Julesange', url: link }).catch(() => undefined)}
            className="btn-primary flex-1">
            <Share2 className="h-5 w-5" /> Send
          </button>
        )}
      </div>
    </Sheet>
  );
}
