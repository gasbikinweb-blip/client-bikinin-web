'use client';

// Satu pop-up pratinjau WhatsApp untuk seluruh situs (dipasang di layout). WaButton membukanya lewat event.
// WaButton tetap link wa.me biasa: tanpa JavaScript atau dibuka di tab baru, link-nya langsung ke WhatsApp.
import { useEffect, useRef, useState } from 'react';
import { CloseIcon } from './icons';
import { WaComposer } from './WaComposer';
import { buildWhatsAppLink, composeMessage, type WaAsk } from '@/lib/whatsapp';

const EVENT = 'wa-pratinjau';

type ButtonProps = { ask: WaAsk; className?: string; children: React.ReactNode };

export function WaButton({ ask, className, children }: ButtonProps) {
  const body = composeMessage(ask);
  return (
    <a
      href={buildWhatsAppLink(ask.card ? `${body}\n\n${ask.card.url}` : body)}
      target="_blank"
      rel="noopener noreferrer"
      aria-haspopup="dialog"
      onClick={(e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        window.dispatchEvent(new CustomEvent<WaAsk>(EVENT, { detail: ask }));
      }}
      className={className}
    >
      {children}
    </a>
  );
}

export function WaDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [ask, setAsk] = useState<WaAsk | null>(null);

  useEffect(() => {
    const onAsk = (e: Event) => setAsk((e as CustomEvent<WaAsk>).detail);
    window.addEventListener(EVENT, onAsk);
    return () => window.removeEventListener(EVENT, onAsk);
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d || !ask) return;
    if (!d.open) d.showModal();
    // Bisukan video yang sedang bersuara di belakang pop-up
    window.dispatchEvent(new CustomEvent('reel-sound', { detail: null }));
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [ask]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="judul-wa"
      onClose={() => setAsk(null)}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="wa-dialog"
    >
      {ask && (
        <div className="flex max-h-[inherit] flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
            <h2
              id="judul-wa"
              className="min-w-0 font-display text-xl leading-tight font-extrabold [overflow-wrap:anywhere]"
            >
              {ask.title}
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Tutup pratinjau pesan"
              className="grid size-11 shrink-0 place-items-center rounded-md border border-line hover:border-foreground"
            >
              <CloseIcon className="size-5" />
            </button>
          </div>
          <div className="min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6">
            <WaComposer ask={ask} />
          </div>
        </div>
      )}
    </dialog>
  );
}
