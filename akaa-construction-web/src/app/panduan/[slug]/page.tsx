// Halaman panduan (data: src/data/guides.ts)
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calculator } from '@/components/Calculator';
import { JsonLd } from '@/components/JsonLd';
import { CtaBand, PageHeader } from '@/components/PageParts';
import { Breadcrumbs, GuideCards, ServiceCards } from '@/components/SeoParts';
import { getGuide, guides } from '@/data/guides';
import { imageAlt } from '@/data/projects';
import { siteConfig } from '@/lib/config';
import { breadcrumbList, businessId, pageMetadata } from '@/lib/seo';
import { serviceLinks } from '@/lib/services';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return pageMetadata({
    title: g.metaTitle,
    description: g.description,
    path: `/panduan/${g.slug}`,
    image: { src: `/og/panduan/${g.slug}.jpg`, alt: g.title, width: 1200, height: 630 },
  });
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const path = `/panduan/${g.slug}`;
  const crumbs = [
    { name: 'Panduan', path: '/panduan' },
    { name: g.title, path },
  ];
  const at = guides.indexOf(g);
  const others = [1, 2, 3].map((n) => guides[(at + n) % guides.length]!);
  const org = { '@type': 'GeneralContractor', '@id': businessId, name: siteConfig.name };

  return (
    <>
      <JsonLd data={breadcrumbList(crumbs)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: g.title,
          description: g.description,
          image: new URL(`/og/panduan/${g.slug}.jpg`, siteConfig.url).href,
          datePublished: g.updated,
          dateModified: g.updated,
          inLanguage: 'id',
          mainEntityOfPage: new URL(path, siteConfig.url).href,
          author: org,
          publisher: org,
        }}
      />
      <PageHeader
        eyebrow="Panduan"
        title={g.title}
        image={{ src: g.image, alt: imageAlt(g.image, g.title) }}
      />
      <Breadcrumbs crumbs={crumbs} />

      <article className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
        <p className="text-sm text-muted">
          Diperbarui{' '}
          <time dateTime={g.updated}>
            {new Date(`${g.updated}T00:00:00`).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </time>
        </p>
        <p className="mt-4 text-xl leading-relaxed font-semibold sm:text-2xl">{g.answer}</p>
        {g.tool && <Calculator type={g.tool} />}
        {g.photos && (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {g.photos.map((p, i) => (
              <figure key={p.src} className={i === 0 ? 'min-w-0 sm:col-span-2' : 'min-w-0'}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes="(min-width: 768px) 720px, 100vw"
                  className="h-auto w-full rounded-3xl"
                />
                <figcaption className="mt-2 text-sm text-muted">{p.alt}</figcaption>
              </figure>
            ))}
          </div>
        )}
        {g.sections.map((s) => (
          <section key={s.title} className="mt-12">
            <h2 className="font-display text-2xl leading-tight font-extrabold [overflow-wrap:anywhere] sm:text-3xl">
              {s.title}
            </h2>
            {s.body.map((b) => (
              <p key={b} className="mt-4 text-lg leading-relaxed">
                {b}
              </p>
            ))}
            {s.list && (
              <ul className="mt-5 list-disc space-y-2.5 pl-5 text-lg leading-relaxed marker:text-accent-text">
                {s.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        {g.links && (
          <section className="mt-12 border-t border-line pt-6">
            <h2 className="font-bold">Baca juga</h2>
            <ul className="mt-2">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-11 items-center text-accent-text underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        {g.sources && (
          <section className="mt-12 border-t border-line pt-6">
            <h2 className="font-bold">Sumber</h2>
            <ul className="mt-2">
              {g.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-accent-text underline"
                  >
                    {s.label}
                    <span className="sr-only"> (tab baru)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        <p className="mt-12 border-t border-line pt-6 text-sm leading-relaxed text-muted">
          Panduan ini bersifat umum. Kondisi tiap rumah berbeda, jadi keputusan soal struktur dan
          izin tetap perlu diperiksa di lokasi.
        </p>
      </article>

      <section className="border-t border-line bg-surface-2/50">
        <div className="mx-auto max-w-7xl space-y-14 px-4 py-16 sm:px-6 lg:py-20">
          <div>
            <h2 className="font-display text-2xl font-extrabold uppercase sm:text-3xl">
              Butuh dikerjakan?
            </h2>
            <div className="mt-6">
              <ServiceCards list={serviceLinks(g.services)} />
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl font-extrabold uppercase sm:text-3xl">
              Panduan lainnya
            </h2>
            <div className="mt-6">
              <GuideCards list={others} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
