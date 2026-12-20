'use client';

// Hero halaman detail proyek: foto besar dengan judul di kiri, pilihan foto + info proyek di kanan.
// Foto bisa diganti lewat thumbnail, tombol panah, geser di HP, atau panah keyboard.
import Image from 'next/image';
import { useRef, useState } from 'react';
import { ArrowIcon, WhatsAppIcon } from './icons';

type ShowcaseImage = {
  src: string;
  thumb: string;
  alt: string;
  kind: 'foto' | 'progress' | 'render';
};

type Props = {
  eyebrow: string;
  title: string;
  text?: string;
  images: readonly ShowcaseImage[];
  info: readonly (readonly [label: string, value: string])[];
  /** Tombol kedua di samping tombol WhatsApp */
  more: { href: string; label: string };
};

const pad = (n: number) => String(n).padStart(2, '0');

export function ProjectShowcase({ eyebrow, title, text, images, info, more }: Props) {
  const [index, setIndex] = useState(0);
  const strip = useRef<HTMLUListElement>(null);
  const touch = useRef<number | null>(null);
  const total = images.length;
  const current = images[index] ?? images[0];
  if (!current) return null;

  const show = (i: number) => {
    const next = (i + total) % total;
    setIndex(next);
    // Di HP thumbnail berjejer ke samping: gulir barisnya saja agar foto aktif ada di tengah
    const list = strip.current;
    const card = list?.children[next] as HTMLElement | undefined;
    if (list && card) {
      list.scrollTo({
        left: card.offsetLeft - list.offsetLeft - (list.clientWidth - card.clientWidth) / 2,
        behavior: 'smooth',
      });
    }
  };
  const arrow =
    'grid size-11 shrink-0 place-items-center rounded-full border border-white/50 transition hover:border-white hover:bg-white/15';

  return (
    <section
      aria-label={`Galeri proyek ${title}`}
      onKeyDown={(e) => {
        if (total < 2) return;
        if (e.key === 'ArrowRight') show(index + 1);
        if (e.key === 'ArrowLeft') show(index - 1);
      }}
      className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 pt-8 pb-14 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12 lg:pt-10 lg:pb-20"
    >
      {/* Foto besar + judul */}
      <div
        className="relative aspect-[4/5] min-w-0 overflow-hidden rounded-[28px] max-[299px]:aspect-[5/8] bg-night text-white shadow-[0_40px_80px_-50px_rgb(0_0_0/0.6)] sm:aspect-[4/3] lg:aspect-[6/7]"
        onTouchStart={(e) => (touch.current = e.touches[0]?.clientX ?? null)}
        onTouchEnd={(e) => {
          const start = touch.current;
          const end = e.changedTouches[0]?.clientX;
          if (total > 1 && start !== null && end !== undefined && Math.abs(end - start) > 40)
            show(end < start ? index + 1 : index - 1);
          touch.current = null;
        }}
      >
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          priority={index === 0}
          sizes="(min-width: 1280px) 640px, (min-width: 1024px) 52vw, 100vw"
          className="showcase-fade object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night via-night/45 via-35% to-transparent to-70%"
        />
        {current.kind === 'render' && (
          <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-night">
            Desain 3D
          </span>
        )}
        {total > 1 && (
          <span className="absolute top-4 right-4 rounded-full bg-night/80 px-3 py-1 text-xs font-bold tracking-widest tabular-nums">
            {pad(index + 1)} / {pad(total)}
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
          <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase">{eyebrow}</p>
          <h1 className="mt-2 font-display text-[clamp(1.125rem,7vw,2.25rem)] leading-[1.05] font-black text-balance [overflow-wrap:anywhere] uppercase sm:text-4xl xl:text-5xl">
            {title}
          </h1>
          {total > 1 && (
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => show(index - 1)}
                aria-label="Foto sebelumnya"
                className={arrow}
              >
                <ArrowIcon dir="left" className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => show(index + 1)}
                aria-label="Foto berikutnya"
                className={arrow}
              >
                <ArrowIcon className="size-4" />
              </button>
              <div className="ml-1 flex min-w-0 flex-1 gap-1 sm:gap-1.5" aria-hidden="true">
                {images.map((x, i) => (
                  <span
                    key={x.src}
                    className={`h-1 min-w-0 flex-1 rounded-full transition-colors ${i === index ? 'bg-accent' : 'bg-white/30'}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pilihan foto + info */}
      <div className="min-w-0">
        <p
          aria-live="polite"
          className="font-display text-xl leading-snug font-extrabold text-balance sm:text-2xl"
        >
          {current.alt}
        </p>
        {total > 1 && (
          <>
            <p className="mt-5 text-xs font-bold tracking-[0.2em] text-muted uppercase">
              Pilih foto
            </p>
            <ul
              ref={strip}
              className={`-mx-4 mt-2 flex gap-3 overflow-x-auto px-4 py-1.5 [scrollbar-width:thin] sm:mx-0 sm:grid sm:overflow-visible sm:px-0 ${
                total > 8 ? 'sm:grid-cols-6 lg:grid-cols-5' : 'sm:grid-cols-5 lg:grid-cols-4'
              }`}
            >
              {images.map((img, i) => (
                <li key={img.src} className="w-24 shrink-0 sm:w-auto">
                  <button
                    type="button"
                    onClick={() => show(i)}
                    aria-label={`Lihat foto ${i + 1}: ${img.alt}`}
                    aria-pressed={i === index}
                    className={`group relative block w-full overflow-hidden rounded-xl bg-surface-2 ring-2 ring-transparent transition aria-pressed:ring-accent ${
                      total > 8 ? 'aspect-square' : 'aspect-[4/5]'
                    }`}
                  >
                    <Image
                      src={img.thumb}
                      alt=""
                      fill
                      sizes="130px"
                      className="object-cover opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 group-aria-pressed:opacity-100 group-aria-pressed:grayscale-0"
                    />
                    {i === index && (
                      <span className="absolute top-1.5 left-1.5 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-accent-ink uppercase">
                        Dipilih
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        {text && (
          <p className="mt-6 border-t border-line pt-6 leading-relaxed text-muted">{text}</p>
        )}
        <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 min-[300px]:grid-cols-2">
          {info.map(([k, v]) => (
            <div key={k} className="min-w-0">
              <dt className="text-xs font-bold tracking-widest text-muted uppercase">{k}</dt>
              <dd className="mt-1 font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#tanya-proyek"
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-4 font-bold whitespace-nowrap text-accent-ink transition hover:brightness-95"
          >
            <WhatsAppIcon className="size-5 shrink-0" /> Tanya via WhatsApp
          </a>
          <a
            href={more.href}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-line px-4 font-bold whitespace-nowrap transition hover:border-foreground"
          >
            {more.label} <ArrowIcon className="size-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
