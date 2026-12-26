import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { CtaBand, PageHeader } from '@/components/PageParts';
import { Breadcrumbs, GuideCards } from '@/components/SeoParts';
import { guides } from '@/data/guides';
import { projects } from '@/data/projects';
import { breadcrumb, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Panduan Bangun & Renovasi Rumah | AKAA Construction',
  description:
    'Panduan praktis sebelum membangun atau merenovasi: memilih kontraktor, membaca RAB, urutan kerja, izin PBG, serta kalkulator bata dan beton.',
  path: '/panduan',
});

export default function PanduanIndex() {
  return (
    <>
      <JsonLd data={breadcrumb('Panduan', '/panduan')} />
      <PageHeader
        eyebrow="Panduan"
        title="Panduan bangun & renovasi rumah"
        text="Hal yang sebaiknya Anda tahu sebelum tukang datang, termasuk kalkulator bata dan beton."
        image={projects.find((p) => p.slug === 'renovasi-harvest-city')?.cover}
      />
      <Breadcrumbs crumbs={[{ name: 'Panduan', path: '/panduan' }]} />
      <section aria-label="Daftar panduan" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
        <GuideCards list={guides} />
      </section>
      <CtaBand title="Masih ada yang ingin ditanyakan?" />
    </>
  );
}
