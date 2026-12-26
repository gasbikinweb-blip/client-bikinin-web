import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowIcon } from '@/components/icons';
import { JsonLd } from '@/components/JsonLd';
import { CtaBand, PageHeader } from '@/components/PageParts';
import { Breadcrumbs } from '@/components/SeoParts';
import { areaRegions, areas } from '@/data/areas';
import { projects } from '@/data/projects';
import { breadcrumb, pageMetadata } from '@/lib/seo';

const crumbs = [{ name: 'Area layanan', path: '/area' }];

export const metadata: Metadata = pageMetadata({
  title: 'Area Layanan Kontraktor Rumah Jabodetabek | AKAA Construction',
  description:
    'Daerah yang dilayani AKAA Construction: Cibubur, Cileungsi, Bogor, Bekasi, Depok, Tangerang, dan Jakarta. Pilih daerah Anda dan lihat proyek terdekat.',
  path: '/area',
});

export default function AreaIndex() {
  return (
    <>
      <JsonLd data={breadcrumb('Area layanan', '/area')} />
      <PageHeader
        eyebrow="Area layanan"
        title="Kontraktor rumah di Jabodetabek"
        text="Kantor kami di Kota Wisata, Cibubur. Dari sini tim menyurvei lokasi di Bogor, Bekasi, Depok, Tangerang, dan Jakarta."
        image={projects.find((p) => p.slug === 'sn-house-rancamaya')?.cover}
      />
      <Breadcrumbs crumbs={crumbs} />
      <div className="mx-auto w-full max-w-7xl space-y-14 px-4 py-16 sm:px-6 lg:py-20">
        {areaRegions.map((r) => (
          <section key={r} className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_3fr]">
            <h2 className="font-display text-2xl font-extrabold uppercase sm:text-3xl">{r}</h2>
            <ul className="min-w-0 divide-y divide-line border-y border-line">
              {areas
                .filter((a) => a.region === r)
                .map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/area/${a.slug}`}
                      className="group flex items-center justify-between gap-4 py-5"
                    >
                      <span className="min-w-0">
                        <span className="block font-display text-xl font-extrabold [overflow-wrap:anywhere] group-hover:text-accent-text">
                          {a.name}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted">
                          {a.covers.join(', ')}
                        </span>
                      </span>
                      <ArrowIcon className="size-5 shrink-0 text-accent-text transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
      <CtaBand title="Daerah Anda belum tertulis?" />
    </>
  );
}
