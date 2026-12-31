// Halaman area layanan (/area/[slug]): kondisi setempat, proyek nyata atau terdekat, layanan, dan kantor.
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PinIcon, WhatsAppIcon } from '@/components/icons';
import { JsonLd } from '@/components/JsonLd';
import { CtaBand, PageHeader } from '@/components/PageParts';
import {
  AreaPills,
  Breadcrumbs,
  CheckList,
  FaqList,
  NoteGrid,
  ProjectGrid,
  SectionTitle,
  ServiceCards,
} from '@/components/SeoParts';
import { WaButton } from '@/components/WaDialog';
import { areas, getArea } from '@/data/areas';
import { site } from '@/data/site';
import { projectsInArea } from '@/lib/area';
import { breadcrumbList, faqPage, pageMetadata, serviceSchema } from '@/lib/seo';
import { serviceLinks } from '@/lib/services';
import { consultAsk } from '@/lib/whatsapp';

// Foto dapur tanpa tulisan bawaan video, supaya tidak bertabrakan dengan teks banner
const cleanCover = {
  src: '/images/proyek/renovasi-harvest-city/01-sampul.webp',
  alt: 'Dapur hasil renovasi di Harvest City, Cileungsi',
};

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => areas.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArea((await params).slug);
  if (!a) return {};
  const title = `Jasa Bangun Rumah & Renovasi ${a.name} | AKAA`;
  return pageMetadata({
    title: a.detail?.metaTitle ?? (title.length > 47 ? title : `${title} Construction`),
    description:
      a.detail?.description ??
      `Kontraktor rumah di ${a.name}, melayani ${a.covers.slice(0, 3).join(', ')}, dan sekitarnya. Bangun, renovasi, interior. Free survei, RAB transparan.`,
    path: `/area/${a.slug}`,
    image: { src: `/og/area/${a.slug}.jpg`, alt: `Area ${a.name}`, width: 1200, height: 630 },
  });
}

export default async function AreaPage({ params }: Props) {
  const a = getArea((await params).slug);
  if (!a) notFound();
  const list = projectsInArea(a);
  const d = a.detail;
  const path = `/area/${a.slug}`;
  const crumbs = [
    { name: 'Area layanan', path: '/area' },
    { name: a.name, path },
  ];

  return (
    <>
      <JsonLd data={breadcrumbList(crumbs)} />
      <JsonLd data={faqPage(a.faqs)} />
      <JsonLd
        data={serviceSchema({
          name: `Jasa bangun rumah & renovasi ${a.name}`,
          description: a.intro,
          path,
          areas: [a.name],
        })}
      />
      <PageHeader
        eyebrow={a.region === a.name ? 'Area layanan' : `Area layanan · ${a.region}`}
        title={d?.h1 ?? `Jasa bangun rumah & renovasi ${a.name}`}
        text={a.intro}
        image={list[0]?.slug === 'renovasi-harvest-city' ? cleanCover : list[0]?.cover}
      />
      <Breadcrumbs crumbs={crumbs} />
      {a.slug === 'cibubur' && (
        <p className="mx-auto w-full max-w-7xl px-4 pt-10 text-lg leading-relaxed sm:px-6">
          Mau renovasi rumah? Lihat{' '}
          <Link href="/layanan/renovasi" className="font-semibold text-accent-text underline">
            jasa renovasi rumah Cibubur
          </Link>{' '}
          dari AKAA: tambah lantai, dapur, atap bocor, sampai fasad.
        </p>
      )}

      {(a.slug === 'cileungsi' || a.slug === 'harvest-city') && (
        <p className="mx-auto w-full max-w-7xl px-4 pt-10 text-lg leading-relaxed sm:px-6">
          Lihat contohnya di{' '}
          <Link
            href="/proyek/renovasi-harvest-city"
            className="font-semibold text-accent-text underline"
          >
            proyek renovasi rumah Harvest City, Cileungsi
          </Link>
          , atau baca{' '}
          <Link
            href="/panduan/renovasi-dapur-harvest-city"
            className="font-semibold text-accent-text underline"
          >
            cerita renovasi dapurnya
          </Link>
          .
        </p>
      )}

      {d && (
        <section className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-4 pt-16 sm:px-6 lg:grid-cols-2 lg:pt-20">
          <div className="min-w-0">
            <SectionTitle eyebrow={`Kontraktor ${a.name}`} title={d.title} />
            <div className="reveal mt-6 space-y-4 leading-relaxed text-muted">
              {d.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="reveal min-w-0 self-start rounded-3xl border border-line bg-surface p-5 sm:p-8">
            <h3 className="mb-6 font-display text-2xl font-extrabold uppercase">{d.itemsTitle}</h3>
            <CheckList list={d.items} />
          </div>
        </section>
      )}

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="Kondisi setempat" title={`Membangun di ${a.name}`} />
        <div className="mt-10">
          <NoteGrid list={a.notes} />
        </div>
        <p className="mt-10 leading-relaxed text-muted">
          <span className="font-bold text-foreground">Wilayah yang dilayani:</span>{' '}
          {a.covers.join(', ')}.
        </p>
      </section>

      {d && (
        <section className="border-t border-line bg-surface-2/50">
          <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
            <SectionTitle eyebrow="Alur kerja" title={d.stepsTitle} />
            <div className="mt-10">
              <NoteGrid list={d.steps} />
            </div>
          </div>
        </section>
      )}

      {list.length > 0 && (
        <section className="border-t border-line">
          <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
            <SectionTitle
              eyebrow="Portofolio"
              title={a.projectsTitle}
              text={
                a.nearby
                  ? 'Proyek berikut berada di daerah sekitarnya, dengan lokasi tertulis di tiap kartu.'
                  : undefined
              }
            />
            <div className="mt-8">
              <ProjectGrid list={list} />
            </div>
          </div>
        </section>
      )}

      <section className="border-y border-line bg-surface-2/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <SectionTitle eyebrow="Layanan" title={`Yang paling relevan di ${a.name}`} />
          <div className="mt-8">
            <ServiceCards list={serviceLinks(a.services)} />
          </div>
          <Link
            href="/layanan"
            className="mt-6 inline-flex min-h-11 items-center font-bold text-accent-text underline"
          >
            Lihat semua layanan
          </Link>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:py-20">
        <div className="min-w-0">
          <SectionTitle eyebrow="Tanya jawab" title={`Pertanyaan seputar ${a.name}`} />
          <FaqList list={a.faqs} />
        </div>
        <div className="reveal min-w-0 rounded-3xl border border-line bg-surface p-5 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold uppercase">Kantor kami</h2>
          <p className="mt-4 flex gap-3 leading-relaxed">
            <PinIcon className="mt-1 size-5 shrink-0 text-accent-text" />
            <span className="min-w-0">{site.office}</span>
          </p>
          {site.hours && <p className="mt-3 text-muted">{site.hours}</p>}
          <div className="mt-6 flex flex-col gap-3">
            <WaButton
              ask={consultAsk(a.name)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-wa px-5 py-2 font-bold text-white hover:brightness-110"
            >
              <WhatsAppIcon className="size-5 shrink-0" /> Konsultasi Gratis
            </WaButton>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-line px-5 py-2 text-center font-semibold hover:border-foreground"
            >
              Buka Google Maps<span className="sr-only"> (tab baru)</span>
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:pb-20">
        <h2 className="font-display text-2xl font-extrabold uppercase">Daerah terdekat</h2>
        <div className="mt-5">
          <AreaPills slugs={a.neighbors} />
        </div>
      </section>

      <CtaBand title={`Siap bangun atau renovasi di ${a.name}?`} />
    </>
  );
}
