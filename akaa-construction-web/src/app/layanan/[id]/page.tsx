// Halaman per layanan (/layanan/[id]): hanya layanan yang punya proyek nyata.
// Isi diambil dari data layanan, proyek, dan FAQ yang sudah ada (tanpa klaim baru).
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CheckIcon, WhatsAppIcon } from '@/components/icons';
import { JsonLd } from '@/components/JsonLd';
import { CtaBand, PageHeader } from '@/components/PageParts';
import { Process } from '@/components/Sections';
import { WaButton } from '@/components/WaDialog';
import {
  AreaPills,
  Breadcrumbs,
  FaqList,
  ProjectGrid,
  SectionTitle,
  ServiceCards,
} from '@/components/SeoParts';
import { SpecialtyPage } from '@/components/SpecialtyPage';
import { faqs } from '@/data/faq';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { site } from '@/data/site';
import { servicePages as pages } from '@/data/servicePages';
import { specialties } from '@/data/specialties';
import { breadcrumbList, faqPage, pageMetadata, serviceSchema } from '@/lib/seo';
import { serviceLinks } from '@/lib/services';
import { serviceAsk } from '@/lib/whatsapp';

// FAQ umum yang relevan untuk semua layanan (survei, RAB, progress, durasi)
const pageFaqs = [faqs[0], faqs[2], faqs[4], faqs[5]];

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => [...pages, ...specialties].map((p) => ({ id: p.slug }));

// Layanan spesifik yang ditautkan dari tiap layanan utama
const more: Record<string, readonly string[]> = {
  'bangun-rumah': ['bangun-villa', 'beton-readymix', 'bata-merah', 'bongkar-buang-puing'],
  renovasi: [
    'tambah-lantai',
    'perbaikan-atap-bocor',
    'pasang-lantai-granit',
    'cat-washpaint-epoxy',
    'kanopi-gazebo',
    'kitchen-set',
  ],
  'custom-interior': ['kitchen-set', 'interior-apartemen', 'interior-cafe'],
};

function load(slug: string) {
  const page = pages.find((p) => p.slug === slug);
  const service = page && services.find((s) => s.id === page.serviceId);
  if (!page || !service) return null;
  const list = projects.filter((p) => p.workType === page.workType);
  const local = 'local' in page ? page.local : undefined;
  return { page, service, list, local };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const sp = specialties.find((s) => s.slug === id);
  if (sp)
    return pageMetadata({
      title: sp.metaTitle,
      description: sp.metaDescription,
      path: `/layanan/${sp.slug}`,
      image: { src: `/og/layanan/${sp.slug}.jpg`, alt: sp.name, width: 1200, height: 630 },
    });
  const d = load(id);
  if (!d) return {};
  return pageMetadata({
    title: `${d.page.keyword} Cibubur & ${site.area} | AKAA Construction`,
    description: d.local
      ? `${d.local.title} dari kantor di Kota Wisata. Tambah lantai, dapur, atap bocor, fasad. Free konsultasi & survei, RAB transparan.`
      : `${d.service.description} Free konsultasi & survei lokasi, RAB transparan.`,
    path: `/layanan/${d.page.slug}`,
    image: {
      src: `/og/layanan/${d.page.slug}.jpg`,
      alt: d.service.name,
      width: 1200,
      height: 630,
    },
  });
}

export default async function ServicePage({ params }: Props) {
  const { id } = await params;
  const sp = specialties.find((s) => s.slug === id);
  if (sp) return <SpecialtyPage s={sp} />;
  const d = load(id);
  if (!d) notFound();
  const { page, service, list, local } = d;
  const faqList = local ? [...local.faqs, ...pageFaqs] : pageFaqs;
  const crumbs = [
    { name: 'Layanan', path: '/layanan' },
    { name: service.name, path: `/layanan/${page.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbList(crumbs)} />
      <JsonLd data={faqPage(faqList)} />
      <JsonLd
        data={serviceSchema({
          name: page.keyword,
          description: service.description,
          path: `/layanan/${page.slug}`,
          areas: site.areaDetail,
        })}
      />
      <PageHeader
        eyebrow={`Layanan · ${site.area}`}
        title={local ? local.title : `${page.keyword} di ${site.area}`}
        text={local ? local.intro : service.description}
        image={list[0]?.cover}
      />
      <Breadcrumbs crumbs={crumbs} />

      <section className="mx-auto grid w-full max-w-7xl items-start gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20">
        <SectionTitle
          eyebrow={service.name}
          title="Yang kami kerjakan"
          text={`AKAA Construction melayani ${service.name.toLowerCase()} untuk ${site.areaDetail.join(', ')}, dengan konsultasi dan survei lokasi gratis serta RAB yang jelas sebelum pekerjaan dimulai.`}
        />
        <div className="reveal rounded-3xl border border-line bg-surface-2/40 p-6 sm:p-8">
          <ul className="space-y-4">
            {service.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-lg font-semibold">
                <CheckIcon className="mt-1 size-5 shrink-0 text-accent-text" />
                {pt}
              </li>
            ))}
          </ul>
          <WaButton
            ask={serviceAsk(service)}
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-wa px-5 font-bold text-white hover:brightness-110"
          >
            <WhatsAppIcon className="size-5" /> Konsultasi {service.name}
          </WaButton>
        </div>
      </section>

      {local && (
        <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:pb-20">
          <SectionTitle
            eyebrow="Cibubur & sekitarnya"
            title={local.heading}
            text={`Pekerjaan ${service.name.toLowerCase()} yang paling sering diminta pemilik rumah di Cibubur:`}
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {local.items.map((it) => (
              <li
                key={it}
                className="reveal flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 font-semibold"
              >
                <CheckIcon className="mt-1 size-5 shrink-0 text-accent-text" />
                {it}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="border-t border-line bg-surface-2/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <SectionTitle
            eyebrow="Portofolio"
            title={`Proyek ${service.name.toLowerCase()}`}
            text={`${list.length} proyek ${service.name.toLowerCase()} yang sudah dan sedang kami kerjakan.`}
          />
          <div className="mt-8">
            <ProjectGrid list={list} />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pt-16 sm:px-6 lg:pt-20">
        <SectionTitle eyebrow="Lebih spesifik" title="Pilih pekerjaan yang dibutuhkan" />
        <div className="mt-8">
          <ServiceCards list={serviceLinks(more[page.slug] ?? [])} />
        </div>
      </section>

      <Process />

      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionTitle eyebrow="FAQ" title="Pertanyaan umum" />
        <FaqList list={faqList} />
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:pb-20">
        <SectionTitle eyebrow="Area layanan" title={`${service.name} di daerah Anda`} />
        <div className="mt-6">
          <AreaPills />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
