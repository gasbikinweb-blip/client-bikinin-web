'use client';

// Portofolio: filter dan kartu; tiap kartu membuka halaman proyek (/proyek/[slug]).
import Image from 'next/image';
import Link, { useLinkStatus } from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowIcon, ServiceIcon } from './icons';
import { projects, projectSlugs, statusLabel, workTypeLabel } from '@/data/projects';
import type { Project, WorkType } from '@/data/types';

const PREFIX = '#proyek-';

// Ikon bulat di pojok kartu sesuai jenis pekerjaan
const workIcon: Record<WorkType, string> = {
  'bangun-baru': 'rumah',
  renovasi: 'renovasi',
  interior: 'interior',
  taman: 'taman',
};
const types = (Object.keys(workTypeLabel) as WorkType[]).filter((t) =>
  projects.some((p) => p.workType === t),
);
// Tahun yang punya proyek saja (tahun kosong tidak ditampilkan agar tidak terkesan vakum)
const years = [...new Set(projects.map((p) => p.year))].sort((a, b) => a - b);
const countByYear = (y: number) => projects.filter((p) => p.year === y).length;
const firstYear = years[0];
function Chip({
  on,
  onClick,
  disabled = false,
  children,
}: {
  on: boolean;
  onClick: () => void;
  /** Nonaktif bila memilihnya membuat hasil kosong */
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      disabled={disabled && !on}
      className="min-h-11 rounded-full border border-line px-5 whitespace-nowrap transition text-sm font-semibold hover:border-foreground disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-line aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
    >
      {children}
    </button>
  );
}

function StatusBadge({ status }: { status: Project['status'] }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
        status === 'berjalan' ? 'bg-accent text-accent-ink' : 'bg-night/80 text-white'
      }`}
    >
      {status === 'berjalan' && (
        <span className="size-1.5 animate-pulse rounded-full bg-accent-ink" />
      )}
      {statusLabel[status]}
    </span>
  );
}

/** Panah kartu; berubah jadi lingkaran berputar selama halaman proyek dimuat */
function CardArrow() {
  const { pending } = useLinkStatus();
  return pending ? (
    <span className="size-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
  ) : (
    <ArrowIcon className="size-4 -rotate-45 transition-transform group-hover:rotate-0" />
  );
}

export function Projects() {
  const [type, setType] = useState<WorkType | 'semua'>('semua');
  const [status, setStatus] = useState<Project['status'] | 'semua'>('semua');
  const [year, setYear] = useState<number | 'semua'>('semua');

  // Link lama /proyek#proyek-[slug] yang sudah dibagikan admin diarahkan ke halaman proyeknya
  useEffect(() => {
    const go = () => {
      const { hash } = window.location;
      const slug = hash.startsWith(PREFIX) ? hash.slice(PREFIX.length) : '';
      if (projectSlugs.has(slug)) window.location.replace(`/proyek/${slug}`);
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, []);

  type F = {
    type: WorkType | 'semua';
    status: Project['status'] | 'semua';
    year: number | 'semua';
  };
  const match = (f: F) =>
    projects.filter(
      (p) =>
        (f.type === 'semua' || p.workType === f.type) &&
        (f.status === 'semua' || p.status === f.status) &&
        (f.year === 'semua' || p.year === f.year),
    );
  const cur: F = { type, status, year };
  const list = match(cur);
  // Jumlah hasil bila satu filter diganti (untuk menonaktifkan pilihan yang kosong)
  const countIf = (patch: Partial<F>) => match({ ...cur, ...patch }).length;
  const reset = () => {
    setType('semua');
    setStatus('semua');
    setYear('semua');
  };

  return (
    <section id="proyek" className="border-y border-line bg-surface-2/50">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Proyek</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] font-extrabold uppercase sm:text-5xl">
              Bukti kerja di lapangan
            </h2>
            <p className="mt-4 text-muted">
              Dokumentasi asli proyek AKAA, termasuk progress proyek yang sedang berjalan.
            </p>
          </div>
          {firstYear && (
            <dl className="flex gap-6 rounded-2xl border border-line bg-surface px-5 py-4">
              <div>
                <dt className="text-xs text-muted">Dipercaya sejak</dt>
                <dd className="font-display text-3xl font-black text-accent-text">{firstYear}</dd>
              </div>
              <div className="border-l border-line pl-6">
                <dt className="text-xs text-muted">Proyek terdokumentasi</dt>
                <dd className="font-display text-3xl font-black">{projects.length}</dd>
              </div>
            </dl>
          )}
        </div>

        {/* Filter tahun: gaya garis waktu */}
        <div className="mt-10" role="group" aria-label="Filter tahun proyek">
          <p className="text-xs font-bold tracking-[0.2em] text-muted uppercase">Tahun proyek</p>
          <ol className="relative mt-3 flex gap-2 overflow-x-auto pb-1">
            <li>
              <Chip on={year === 'semua'} onClick={() => setYear('semua')}>
                Semua tahun
              </Chip>
            </li>
            {years.map((y) => (
              <li key={y}>
                <Chip
                  on={year === y}
                  disabled={countIf({ year: y }) === 0}
                  onClick={() => setYear(year === y ? 'semua' : y)}
                >
                  {y}{' '}
                  <span className="ml-1 rounded-full bg-current/10 px-1.5 text-xs">
                    {countByYear(y)}
                  </span>
                  <span className="sr-only"> proyek</span>
                </Chip>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter jenis pekerjaan">
          <Chip on={type === 'semua'} onClick={() => setType('semua')}>
            Semua
          </Chip>
          {types.map((t) => (
            <Chip
              key={t}
              on={type === t}
              disabled={countIf({ type: t }) === 0}
              onClick={() => setType(t)}
            >
              {workTypeLabel[t]}
            </Chip>
          ))}
          <span className="mx-1 w-px self-stretch bg-line" aria-hidden="true" />
          {(['berjalan', 'selesai'] as const).map((s) => (
            <Chip
              key={s}
              on={status === s}
              disabled={countIf({ status: s }) === 0}
              onClick={() => setStatus(status === s ? 'semua' : s)}
            >
              {statusLabel[s]}
            </Chip>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          {list.length} proyek ditampilkan
        </p>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <li
              key={p.slug}
              className="animate-in group relative aspect-[4/5] overflow-hidden rounded-3xl bg-night text-white shadow-sm"
            >
              {/* Seluruh kartu adalah link, termasuk fotonya */}
              <Link href={`/proyek/${p.slug}`} className="absolute inset-0 block">
                <Image
                  src={p.cover.thumb}
                  alt={p.cover.alt}
                  fill
                  sizes="(min-width: 1280px) 300px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/5" />

                {/* Ikon jenis pekerjaan + status */}
                <span className="absolute top-4 left-4 grid size-11 place-items-center rounded-full bg-white/90 text-night shadow">
                  <ServiceIcon name={workIcon[p.workType]} className="size-5" />
                </span>
                <span className="absolute top-4 right-4">
                  <StatusBadge status={p.status} />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] font-bold tracking-widest text-accent uppercase">
                    {workTypeLabel[p.workType]} · {p.year}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl leading-tight font-extrabold uppercase [overflow-wrap:anywhere]">
                    {p.name}
                  </h3>
                  <div className="mt-2 flex items-end justify-between gap-3">
                    <p className="line-clamp-2 text-sm leading-snug text-white/80">
                      {p.scope ?? p.location ?? 'Jabodetabek'}
                      {p.progress && ` · ${p.progress.length} update progress`}
                    </p>
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-night transition group-hover:bg-accent group-hover:text-accent-ink"
                    >
                      <CardArrow />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {list.length === 0 && (
          <p className="mt-8 text-muted">
            Belum ada proyek untuk filter ini.{' '}
            <button type="button" onClick={reset} className="font-bold text-accent-text underline">
              Tampilkan semua proyek
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
