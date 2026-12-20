'use client';

// Brosur resmi dari IG. Klik untuk memperbesar (dialog native), lalu chat WA.
import Image from 'next/image';
import { useRef, useState } from 'react';
import { ArrowIcon, CloseIcon, WhatsAppIcon } from './icons';
import { WaButton } from './WaDialog';
import { posters, type Poster } from '@/data/media';
import { brochureAsk } from '@/lib/whatsapp';

export function Posters() {
  const dlg = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState<Poster | null>(null);

  const show = (p: Poster, el: HTMLButtonElement) => {
    trigger.current = el;
    setOpen(p);
    dlg.current?.showModal();
  };
  const close = () => {
    dlg.current?.close();
    setOpen(null);
    trigger.current?.focus();
  };

  return (
    <section id="brosur" className="border-y border-line bg-surface-2/50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        {/* Satu kartu besar: teks di kiri, tiga brosur sejajar di kanan */}
        <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[28px] border border-line bg-surface p-5 shadow-sm sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] lg:gap-10 lg:p-10">
          <div className="reveal min-w-0">
            <p className="eyebrow">Brosur</p>
            <h2 className="mt-4 font-display text-3xl leading-[1.05] font-extrabold uppercase sm:text-4xl xl:text-5xl">
              Info layanan terbaru
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Brosur resmi AKAA. Ketuk untuk memperbesar, lalu tanyakan detailnya langsung ke admin.
            </p>
            <WaButton
              ask={brochureAsk}
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 font-bold text-accent-ink transition hover:brightness-95"
            >
              <WhatsAppIcon className="size-5 shrink-0" /> Tanya layanan ini
            </WaButton>
          </div>
          {/* HP: digeser ke samping supaya brosur tetap terbaca; tablet ke atas: tiga kolom */}
          <ul
            data-stagger
            className="-mx-5 flex min-w-0 snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:thin] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:p-0"
          >
            {posters.map((p) => (
              <li
                key={p.src}
                className="reveal w-[68%] max-w-64 shrink-0 snap-start sm:w-auto sm:max-w-none"
              >
                <button
                  type="button"
                  onClick={(e) => show(p, e.currentTarget)}
                  className="group flex h-full w-full flex-col text-left"
                >
                  <span className="relative block aspect-[2/3] w-full overflow-hidden rounded-2xl border border-line bg-surface-2 transition group-hover:border-accent group-hover:shadow-lg">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 1280px) 260px, (min-width: 640px) 30vw, 256px"
                      className="object-contain"
                    />
                  </span>
                  <span className="mt-3 block leading-snug font-bold">{p.title}</span>
                  <span className="mt-auto flex items-center justify-between gap-2 pt-2 text-sm font-semibold text-accent-text">
                    Lihat brosur
                    <ArrowIcon className="size-4 shrink-0 transition group-hover:translate-x-1" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dialog
        ref={dlg}
        aria-label={open?.title ?? 'Brosur'}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto max-h-[92vh] w-[min(92vw,480px)] overflow-hidden rounded-2xl bg-surface p-0 text-foreground backdrop:bg-night/80 backdrop:backdrop-blur-sm"
      >
        {open && (
          <div className="flex max-h-[92vh] flex-col">
            <div className="relative min-h-0 flex-1 overflow-y-auto">
              <Image
                src={open.src}
                alt={open.alt}
                width={720}
                height={1080}
                sizes="480px"
                className="h-auto w-full"
              />
              <button
                type="button"
                onClick={close}
                aria-label="Tutup brosur"
                className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-night/70 text-white hover:bg-night"
              >
                <CloseIcon className="size-5" />
              </button>
            </div>
            <a
              href={open.order ? `/kontak#pesan-${open.order}` : '/kontak#konsultasi'}
              onClick={() => {
                dlg.current?.close();
                setOpen(null);
              }}
              className="m-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent font-bold text-accent-ink hover:brightness-95"
            >
              {open.order ? 'Pesan sekarang' : 'Konsultasi gratis'} <ArrowIcon className="size-5" />
            </a>
          </div>
        )}
      </dialog>
    </section>
  );
}
