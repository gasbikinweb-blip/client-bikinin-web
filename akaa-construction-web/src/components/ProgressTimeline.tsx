'use client';

// Timeline progress proyek: dikelompokkan per bulan, foto besar, dan pop-up layar penuh untuk melihat
// semua foto berurutan (tombol panah, geser di HP, keyboard). Dipakai di /proyek/[slug].
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { ProgressUpdate, ProjectImage, ProjectStatus } from '@/data/types';
import { ArrowIcon } from './icons';

type Shot = { img: ProjectImage; date: string; stage: string };
type Update = ProgressUpdate & { start: number };

const fmt = (iso: string, opt: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', opt);
const longDate = (iso: string) => fmt(iso, { day: 'numeric', month: 'long', year: 'numeric' });
const dayMonth = (iso: string) => fmt(iso, { day: 'numeric', month: 'long' });

const line = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

function ZoomMark() {
  return (
    <span className="absolute right-3 bottom-3 grid size-10 max-[300px]:hidden place-items-center rounded-full bg-night/75 text-white transition group-hover:bg-accent group-hover:text-accent-ink">
      <svg {...line} className="size-5">
        <path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6" />
      </svg>
    </span>
  );
}

function Photo({
  shot,
  onOpen,
  className,
  sizes,
}: {
  shot: Shot;
  onOpen: () => void;
  className: string;
  sizes: string;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`Perbesar foto: ${shot.img.alt}`}
      className={`group relative block w-full cursor-zoom-in overflow-hidden bg-surface-2 ${className}`}
    >
      <Image
        src={shot.img.src}
        alt={shot.img.alt}
        fill
        sizes={sizes}
        className="object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <ZoomMark />
    </button>
  );
}

// Satu kartu per update. Foto lebih dari satu digeser di dalam kartu yang sama, jadi semua kartu seragam.
function Gallery({
  shots,
  onOpen,
  className,
  sizes,
}: {
  shots: readonly Shot[];
  onOpen: (k: number) => void;
  className: string;
  sizes: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  const n = shots.length;
  if (n === 1)
    return (
      <Photo
        shot={shots[0]!}
        onOpen={() => onOpen(0)}
        className={`rounded-2xl ${className}`}
        sizes={sizes}
      />
    );

  const go = (step: number) => {
    const el = track.current;
    el?.scrollTo({
      left: ((k + step + n) % n) * el.clientWidth,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };
  const arrow =
    'absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-night/75 text-white transition hover:bg-accent hover:text-accent-ink';

  return (
    <div className="relative">
      <div
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          setK(Math.round(el.scrollLeft / el.clientWidth));
        }}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {shots.map((s, i) => (
          <div key={s.img.src} className="w-full shrink-0 snap-center snap-always" inert={i !== k}>
            <Photo shot={s} onOpen={() => onOpen(i)} className={className} sizes={sizes} />
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Foto sebelumnya"
        className={`${arrow} left-3`}
      >
        <ArrowIcon className="size-4 rotate-180" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Foto berikutnya"
        className={`${arrow} right-3`}
      >
        <ArrowIcon className="size-4" />
      </button>
      <span className="pointer-events-none absolute bottom-3 left-3 flex h-10 max-[300px]:hidden items-center gap-2 rounded-full bg-night/75 px-4 text-sm font-bold text-white tabular-nums">
        <svg {...line} className="size-4">
          <path d="M8 4h10a2 2 0 0 1 2 2v10M4 10a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
        </svg>
        {k === 0 ? `+${n - 1} foto` : `${k + 1} / ${n}`}
      </span>
    </div>
  );
}

export function ProgressTimeline({
  updates,
  status,
}: {
  updates: readonly ProgressUpdate[];
  status: ProjectStatus;
}) {
  const [index, setIndex] = useState<number | null>(null);

  // Semua foto berurutan sesuai tanggal; pop-up memakai urutan yang sama
  const shots: Shot[] = [];
  const months: { key: string; label: string; year: string; items: Update[] }[] = [];
  for (const u of updates) {
    const key = u.date.slice(0, 7);
    let m = months.at(-1);
    if (m?.key !== key) {
      m = { key, label: fmt(u.date, { month: 'long' }), year: key.slice(0, 4), items: [] };
      months.push(m);
    }
    m.items.push({ ...u, start: shots.length });
    for (const img of u.images ?? []) shots.push({ img, date: u.date, stage: u.stage });
  }

  // Perbandingan hanya untuk proyek yang progresnya panjang
  const last = updates.at(-1);
  const lastStart = shots.length - (last?.images?.length ?? 0);
  const compare =
    updates.length >= 6 && shots[0] && shots[lastStart]
      ? [
          { label: 'Awal', i: 0, shot: shots[0] },
          {
            label: status === 'berjalan' ? 'Terbaru' : 'Selesai',
            i: lastStart,
            shot: shots[lastStart],
          },
        ]
      : null;

  return (
    <>
      {compare && (
        <div className="reveal mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {compare.map((c) => (
            <figure key={c.label} className="min-w-0">
              <Photo
                shot={c.shot}
                onOpen={() => setIndex(c.i)}
                className="aspect-[4/3] rounded-2xl"
                sizes="(min-width: 1280px) 600px, (min-width: 640px) 48vw, 94vw"
              />
              <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-3">
                <span className="font-display text-xl font-extrabold uppercase">{c.label}</span>
                <span className="text-muted">{longDate(c.shot.date)}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      <ol className="progress-rail relative mt-12 space-y-14 sm:mt-16 lg:space-y-20">
        {months.map((m) => (
          <li
            key={m.key}
            className="relative grid grid-cols-1 gap-6 pl-7 sm:pl-10 lg:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] lg:gap-10"
          >
            <span
              aria-hidden="true"
              className="absolute top-1.5 left-0 z-10 size-4 rounded-full border-[3px] border-background bg-accent ring-2 ring-accent"
            />
            <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
              <h3 className="font-display text-2xl leading-none font-extrabold uppercase sm:text-3xl">
                {m.label}
              </h3>
              <p className="mt-2 text-muted">{m.year}</p>
            </div>
            <ul className="grid min-w-0 grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2">
              {m.items.map((u, i) => {
                const photos = shots.slice(u.start, u.start + (u.images?.length ?? 0));
                // Jumlah ganjil: foto pertama melebar supaya tidak ada kolom kosong
                const wide = i === 0 && m.items.length % 2 === 1;
                return (
                  <li
                    key={`${u.date}-${u.stage}`}
                    className={`reveal min-w-0 ${wide ? 'sm:col-span-2' : ''}`}
                  >
                    {photos.length > 0 && (
                      <Gallery
                        shots={photos}
                        onOpen={(k) => setIndex(u.start + k)}
                        className={wide ? 'aspect-[4/3] sm:aspect-[16/9]' : 'aspect-[4/3]'}
                        sizes={
                          wide
                            ? '(min-width: 1280px) 960px, 92vw'
                            : '(min-width: 1280px) 470px, (min-width: 640px) 45vw, 88vw'
                        }
                      />
                    )}
                    <p className="mt-4 text-sm font-bold text-accent-text">
                      <time dateTime={u.date}>{dayMonth(u.date)}</time>
                    </p>
                    <h4 className="mt-1 text-lg leading-snug font-bold sm:text-xl">{u.stage}</h4>
                    {u.note && <p className="mt-1 text-muted">{u.note}</p>}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>

      <PhotoDialog shots={shots} index={index} onIndex={setIndex} />
    </>
  );
}

function PhotoDialog({
  shots,
  index,
  onIndex,
}: {
  shots: readonly Shot[];
  index: number | null;
  onIndex: (i: number | null) => void;
}) {
  const dlg = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const touch = useRef<number | null>(null);
  const open = index !== null;
  const shot = open ? shots[index] : undefined;
  const n = shots.length;

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Foto kecil yang aktif selalu terlihat di tengah deretan
  useEffect(() => {
    const ul = strip.current;
    const li = index === null ? null : ul?.children[index];
    if (ul && li instanceof HTMLElement)
      ul.scrollLeft = li.offsetLeft - (ul.clientWidth - li.clientWidth) / 2;
  }, [index]);

  const go = (step: number) => index !== null && onIndex((index + step + n) % n);
  const btn =
    'grid size-12 shrink-0 place-items-center rounded-full bg-white/15 text-white transition hover:bg-accent hover:text-accent-ink';

  return (
    <dialog
      ref={dlg}
      aria-label="Foto progress proyek"
      onCancel={(e) => {
        e.preventDefault();
        onIndex(null);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-night p-0 text-white backdrop:bg-black/90"
    >
      {shot && (
        <div className="flex h-full flex-col">
          <div className="flex items-start justify-between gap-4 px-4 pt-4 sm:px-8 sm:pt-6">
            <div aria-live="polite" className="min-w-0">
              <p className="text-sm font-bold text-accent">{longDate(shot.date)}</p>
              <p className="mt-0.5 font-display text-lg leading-tight font-extrabold [overflow-wrap:anywhere] sm:text-2xl">
                {shot.stage}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onIndex(null)}
              aria-label="Tutup foto"
              className={btn}
            >
              <svg {...line} className="size-5">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div
            className="relative m-4 min-h-0 flex-1 sm:mx-8"
            onClick={(e) => e.target === e.currentTarget && onIndex(null)}
            onTouchStart={(e) => (touch.current = e.touches[0]?.clientX ?? null)}
            onTouchEnd={(e) => {
              const s = touch.current;
              const end = e.changedTouches[0]?.clientX;
              if (s !== null && end !== undefined && Math.abs(end - s) > 50) go(end < s ? 1 : -1);
              touch.current = null;
            }}
          >
            {/* Lebar dibatasi 1,6x ukuran asli supaya foto dari video tidak pecah di layar besar */}
            <div
              className="pointer-events-none relative mx-auto h-full"
              style={{ maxWidth: Math.round(shot.img.width * 1.6) }}
            >
              <Image
                key={shot.img.src}
                src={shot.img.src}
                alt={shot.img.alt}
                fill
                sizes="100vw"
                loading="eager"
                className="object-contain"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 px-4 pb-4 sm:px-8 sm:pb-6">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Foto sebelumnya"
              className={btn}
            >
              <ArrowIcon className="size-5 rotate-180" />
            </button>
            <ul
              ref={strip}
              className="relative hidden min-w-0 gap-2 overflow-x-auto p-1 [scrollbar-width:none] sm:flex [@media(max-height:480px)]:hidden"
            >
              {shots.map((s, i) => (
                <li key={`${s.img.src}-${i}`} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => onIndex(i)}
                    aria-label={`${dayMonth(s.date)}: ${s.stage}`}
                    aria-current={i === index}
                    className="relative block h-14 w-20 overflow-hidden rounded-lg opacity-50 transition hover:opacity-100 aria-[current=true]:opacity-100 aria-[current=true]:ring-2 aria-[current=true]:ring-accent"
                  >
                    <Image src={s.img.thumb} alt="" fill sizes="80px" className="object-cover" />
                  </button>
                </li>
              ))}
            </ul>
            <p className="text-sm tabular-nums sm:hidden">
              {index! + 1} / {n}
            </p>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Foto berikutnya"
              className={btn}
            >
              <ArrowIcon className="size-5" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
