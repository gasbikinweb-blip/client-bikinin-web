// Halaman layanan spesifik (data: src/data/specialties.ts)
import Link from 'next/link';
import { ArrowIcon, WhatsAppIcon } from '@/components/icons';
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
import { getGuide } from '@/data/guides';
import { imageAlt, projects } from '@/data/projects';
import { site } from '@/data/site';
import { specialtyGroups, type Specialty } from '@/data/specialties';
import { breadcrumbList, faqPage, serviceSchema } from '@/lib/seo';
import { serviceLinks } from '@/lib/services';
import { specialtyAsk } from '@/lib/whatsapp';

export function SpecialtyPage({ s }: { s: Specialty }) {
  const path = `/layanan/${s.slug}`;
  const crumbs = [
    { name: 'Layanan', path: '/layanan' },
    { name: s.name, path },
  ];
  const list = projects.filter((p) => s.projects.includes(p.slug));
  const guide = s.guide ? getGuide(s.guide) : undefined;

  return (
    <>
      <JsonLd data={breadcrumbList(crumbs)} />
      <JsonLd data={faqPage(s.faqs)} />
      <JsonLd
        data={serviceSchema({
          name: s.name,
          description: s.metaDescription,
          path,
          areas: site.areaDetail,
        })}
      />
      <PageHeader
        eyebrow={specialtyGroups[s.group]}
        title={s.title}
        text={s.intro}
        image={{ src: s.image, alt: imageAlt(s.image, s.name) }}
      />
      <Breadcrumbs crumbs={crumbs} />

      <section className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:py-20">
        <div className="min-w-0">
          <h2 className="font-display text-3xl leading-[1.05] font-extrabold uppercase sm:text-4xl">
            {s.scopeTitle}
          </h2>
          <div className="mt-7">
            <CheckList list={s.scope} />
          </div>
        </div>
        <div className="reveal min-w-0 rounded-3xl border border-line bg-surface-2/40 p-5 sm:p-8">
          <p className="text-lg leading-relaxed">
            Kirim foto dan lokasi lewat WhatsApp. Kami bantu tentukan langkah berikutnya.
          </p>
          <WaButton
            ask={specialtyAsk(s)}
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-wa px-5 py-2 font-bold text-white hover:brightness-110"
          >
            <WhatsAppIcon className="size-5 shrink-0" /> Tanya lewat WhatsApp
          </WaButton>
          {guide && (
            <Link
              href={`/panduan/${guide.slug}`}
              className="mt-5 flex min-h-11 items-center justify-between gap-3 border-t border-line pt-5 font-semibold hover:text-accent-text"
            >
              <span className="min-w-0">{guide.title}</span>
              <ArrowIcon className="size-5 shrink-0 text-accent-text" />
            </Link>
          )}
        </div>
      </section>

      <section className="border-y border-line bg-surface-2/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <h2 className="max-w-3xl font-display text-3xl leading-[1.05] font-extrabold uppercase sm:text-4xl">
            {s.checksTitle}
          </h2>
          <div className="mt-10">
            <NoteGrid list={s.checks} />
          </div>
        </div>
      </section>

      {list.length > 0 && (
        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <SectionTitle eyebrow="Portofolio" title="Proyek yang berkaitan" />
          <div className="mt-8">
            <ProjectGrid list={list} />
          </div>
        </section>
      )}

      <section className="mx-auto w-full max-w-3xl px-4 pb-16 sm:px-6 lg:pb-20">
        <SectionTitle eyebrow="Tanya jawab" title="Yang sering ditanyakan" />
        <FaqList list={s.faqs} />
      </section>

      <section className="border-t border-line bg-surface-2/50">
        <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:py-20">
          <div>
            <h2 className="font-display text-2xl font-extrabold uppercase sm:text-3xl">
              Layanan yang berkaitan
            </h2>
            <div className="mt-6">
              <ServiceCards list={serviceLinks(s.related)} />
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl font-extrabold uppercase sm:text-3xl">
              Area layanan
            </h2>
            <div className="mt-6">
              <AreaPills />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
