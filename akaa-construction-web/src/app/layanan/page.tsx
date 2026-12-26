import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumb, pageMetadata } from '@/lib/seo';
import { Catalog } from '@/components/Catalog';
import { CtaBand, PageHeader } from '@/components/PageParts';
import { PromoBanner, Services } from '@/components/Sections';
import { ServiceCards } from '@/components/SeoParts';
import { projects } from '@/data/projects';
import { site } from '@/data/site';
import { specialties, specialtyGroups, type SpecialtyGroup } from '@/data/specialties';
import { serviceLinks } from '@/lib/services';

const cover = (slug: string) => projects.find((p) => p.slug === slug)?.cover;
const headerImage = cover('renovasi-harvest-city');

const inGroup = (g: SpecialtyGroup) => specialties.filter((s) => s.group === g).map((s) => s.slug);
const groups = [
  { title: specialtyGroups.bangun, slugs: ['bangun-rumah', 'renovasi', ...inGroup('bangun')] },
  { title: specialtyGroups.interior, slugs: ['custom-interior', ...inGroup('interior')] },
  { title: specialtyGroups.material, slugs: inGroup('material') },
];

export const metadata: Metadata = pageMetadata({
  title: 'Layanan Bangun Rumah, Renovasi & Interior | AKAA Construction',
  description: `Layanan dan katalog AKAA Construction: bangun rumah, renovasi, interior, dan material di ${site.area}.`,
  path: '/layanan',
  image: headerImage,
});

export default function LayananPage() {
  return (
    <>
      <JsonLd data={breadcrumb('Layanan', '/layanan')} />
      <PageHeader
        eyebrow="Layanan & katalog"
        title="Dari desain sampai finishing"
        text={`Pilih layanan atau paket yang Anda butuhkan, lalu konsultasikan gratis via WhatsApp.`}
        image={headerImage}
      />
      <PromoBanner />
      <Services />
      {/* Semua halaman layanan, dikelompokkan */}
      <section
        aria-label="Semua layanan"
        className="mx-auto w-full max-w-7xl space-y-12 px-4 pb-20 sm:px-6"
      >
        {groups.map((g) => (
          <div key={g.title}>
            <h2 className="font-display text-2xl font-extrabold uppercase sm:text-3xl">
              {g.title}
            </h2>
            <div className="mt-5">
              <ServiceCards list={serviceLinks(g.slugs)} />
            </div>
          </div>
        ))}
      </section>
      <Catalog />
      <CtaBand />
    </>
  );
}
