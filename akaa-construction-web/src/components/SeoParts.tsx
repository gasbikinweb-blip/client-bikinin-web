// Bagian bersama halaman proyek, layanan, dan area (server component)
import Image from 'next/image';
import Link from 'next/link';
import { ArrowIcon, CheckIcon, PinIcon } from '@/components/icons';
import { areaRegions, areas } from '@/data/areas';
import { guides, type Guide } from '@/data/guides';
import { statusLabel, workTypeLabel } from '@/data/projects';
import type { Project } from '@/data/types';
import type { Crumb } from '@/lib/seo';
import type { ServiceLink } from '@/lib/services';

/** Breadcrumb yang terlihat (pasangan dari JSON-LD BreadcrumbList) */
export function Breadcrumbs({ crumbs }: { crumbs: readonly Crumb[] }) {
  const all = [{ name: 'Beranda', path: '/' }, ...crumbs];
  return (
    <nav aria-label="Breadcrumb" className="border-b border-line bg-surface-2/40">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-2 px-4 py-3 text-sm sm:px-6">
        {all.map((c, i) => {
          const last = i === all.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="font-semibold">
                  {c.name}
                </span>
              ) : (
                <>
                  <Link
                    href={c.path}
                    className="inline-flex min-h-11 items-center text-muted hover:text-foreground"
                  >
                    {c.name}
                  </Link>
                  <span aria-hidden="true" className="text-muted">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Grid kartu proyek yang mengarah ke halaman /proyek/[slug] */
export function ProjectGrid({ list }: { list: readonly Project[] }) {
  return (
    <ul data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((p) => (
        <li key={p.slug} className="reveal">
          <Link
            href={`/proyek/${p.slug}`}
            className="group block h-full overflow-hidden rounded-2xl border border-line bg-surface-2/40 transition hover:border-accent"
          >
            <span className="relative block aspect-[4/3] overflow-hidden">
              <Image
                src={p.cover.src}
                alt={p.cover.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </span>
            <span className="block p-5">
              <span className="text-xs font-bold tracking-widest text-accent-text uppercase">
                {workTypeLabel[p.workType]} · {p.year} · {statusLabel[p.status]}
              </span>
              <span className="mt-1 block font-display text-xl font-extrabold uppercase">
                {p.name}
              </span>
              {p.location && <span className="mt-1 block text-sm text-muted">{p.location}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Judul section halaman SEO */
export function SectionTitle({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="reveal max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 font-display text-3xl leading-[1.05] font-extrabold uppercase sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-4 leading-relaxed text-muted">{text}</p>}
    </div>
  );
}

/** Tanya jawab; isinya sama persis dengan JSON-LD FAQPage */
export function FaqList({ list }: { list: readonly { q: string; a: string }[] }) {
  return (
    <div className="mt-8 divide-y divide-line border-y border-line">
      {list.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold">
            {f.q}
            <span
              aria-hidden="true"
              className="text-xl text-accent-text transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="pb-5 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Daftar centang dua kolom */
export function CheckList({ list }: { list: readonly string[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
      {list.map((t) => (
        <li key={t} className="flex min-w-0 items-start gap-3 font-semibold">
          <CheckIcon className="mt-0.5 size-5 shrink-0 text-accent-text" />
          <span className="min-w-0 [overflow-wrap:anywhere]">{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Catatan berjudul (kondisi setempat, hal yang dicek) */
export function NoteGrid({ list }: { list: readonly { title: string; text: string }[] }) {
  return (
    <dl
      data-stagger
      className={`grid gap-x-10 gap-y-8 sm:grid-cols-2 ${list.length === 3 ? 'lg:grid-cols-3' : ''}`}
    >
      {list.map((n) => (
        <div key={n.title} className="reveal min-w-0 border-t-2 border-accent pt-4">
          <dt className="font-display text-xl font-extrabold [overflow-wrap:anywhere]">
            {n.title}
          </dt>
          <dd className="mt-2 leading-relaxed text-muted">{n.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Kartu layanan berfoto kecil */
export function ServiceCards({ list }: { list: readonly ServiceLink[] }) {
  return (
    <ul data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <li key={s.slug} className="reveal min-w-0">
          <Link
            href={`/layanan/${s.slug}`}
            className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-surface p-3 pr-5 transition hover:border-accent max-[259px]:flex-col max-[259px]:items-start"
          >
            {s.image && (
              <span className="relative block size-20 shrink-0 overflow-hidden rounded-xl bg-surface-2">
                <Image
                  src={s.image.replace(/\.webp$/, '-thumb.webp')}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
            )}
            <span className="min-w-0 flex-1 font-display text-lg leading-tight font-extrabold [overflow-wrap:anywhere]">
              {s.name}
            </span>
            <ArrowIcon className="size-5 shrink-0 text-accent-text transition-transform group-hover:translate-x-1" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

const pill =
  'inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold transition hover:border-accent';

/** Link ke halaman area; tanpa slug = semua area */
export function AreaPills({ slugs }: { slugs?: readonly string[] }) {
  const list = slugs ? areas.filter((a) => slugs.includes(a.slug)) : areas;
  return (
    <ul className="flex flex-wrap gap-2.5">
      {list.map((a) => (
        <li key={a.slug}>
          <Link href={`/area/${a.slug}`} className={pill}>
            <PinIcon className="size-4 shrink-0 text-accent-text" /> {a.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Section beranda: semua area layanan, dikelompokkan per wilayah */
export function AreaLinks() {
  return (
    <section className="border-t border-line bg-surface-2/50">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.8fr]">
        <div className="min-w-0">
          <SectionTitle
            eyebrow="Area layanan"
            title="Rumah Anda di daerah mana?"
            text="Pilih daerah Anda untuk melihat proyek terdekat dan hal yang perlu diperhatikan di sana."
          />
          <Link
            href="/area"
            className="mt-6 inline-flex min-h-11 items-center gap-2 border-b-2 border-accent font-bold text-accent-text"
          >
            Semua area layanan <ArrowIcon className="size-5" />
          </Link>
        </div>
        <dl className="min-w-0 space-y-6">
          {areaRegions.map((r) => (
            <div key={r} className="reveal grid gap-3 sm:grid-cols-[9rem_1fr]">
              <dt className="pt-2.5 text-sm font-bold text-muted">{r}</dt>
              <dd className="min-w-0">
                <AreaPills slugs={areas.filter((a) => a.region === r).map((a) => a.slug)} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Kartu panduan */
export function GuideCards({ list }: { list: readonly Guide[] }) {
  return (
    <ul data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((g) => (
        <li key={g.slug} className="reveal min-w-0">
          <Link
            href={`/panduan/${g.slug}`}
            className="group block h-full overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-accent"
          >
            <span className="relative block aspect-[16/9] overflow-hidden bg-surface-2">
              <Image
                src={g.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </span>
            <span className="block p-5">
              <span className="block font-display text-xl leading-tight font-extrabold [overflow-wrap:anywhere]">
                {g.title}
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-muted">{g.description}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Section beranda: tiga panduan pilihan */
export function GuideLinks() {
  const picks = ['cara-memilih-kontraktor', 'cara-membaca-rab', 'menghitung-bata-merah'];
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle eyebrow="Panduan" title="Baca dulu sebelum membangun" />
        <Link
          href="/panduan"
          className="inline-flex min-h-11 items-center gap-2 border-b-2 border-accent font-bold text-accent-text"
        >
          Semua panduan <ArrowIcon className="size-5" />
        </Link>
      </div>
      <div className="mt-8">
        <GuideCards list={guides.filter((g) => picks.includes(g.slug))} />
      </div>
    </section>
  );
}
