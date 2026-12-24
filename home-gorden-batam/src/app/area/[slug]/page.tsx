import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';
import { AreaLinks } from '@/components/AreaLinks';
import { ProductLinkCard } from '@/components/ProductLinkCard';
import { ProjectLinkGrid } from '@/components/ProjectLinkGrid';
import { WaComposer } from '@/components/WaComposer';
import { areaHeadline, getAllAreas, getAreaBySlug } from '@/data/areas';
import { getProductBySlug, type Product } from '@/data/products';
import { getProjectsByProduct } from '@/data/projects';
import { siteConfig } from '@/lib/config';
import { generalTopics } from '@/lib/whatsapp';

type Props = { params: Promise<{ slug: string }> };

// Semua halaman area dibuat saat build (static export)
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllAreas().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = getAreaBySlug((await params).slug);
  if (!area) return {};
  const path = `/area/${area.slug}`;
  const title = `Gorden ${areaHeadline(area)}${area.slug === 'batam-kota' ? '' : ' Batam'}`;
  const description = `Pasang gorden, vitrase, dan blinds di ${area.popular.join(', ')}, dan seluruh Kecamatan ${area.name}, Batam. Kami datang mengukur dan membawa sampel bahan, gratis.`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { url: path, title: `${title} | ${siteConfig.name}`, description },
  };
}

export default async function AreaPage({ params }: Props) {
  const area = getAreaBySlug((await params).slug);
  if (!area) notFound();

  const url = new URL(`/area/${area.slug}`, siteConfig.url).href;
  const products = area.recommendedProducts
    .map(getProductBySlug)
    .filter((p): p is Product => p !== undefined);
  // Foto bergiliran antarwilayah supaya tiap halaman menampilkan contoh yang berbeda
  const order = getAllAreas().findIndex((a) => a.slug === area.slug);
  const photos = products.flatMap((p) => {
    if (p.slug === 'rell-besi') return []; // fotonya katalog, bukan hasil pemasangan
    const list = getProjectsByProduct(p.slug);
    return [0, 1]
      .map((i) => list[(order * 2 + i) % list.length])
      .filter((x, i, all) => x !== undefined && all.indexOf(x) === i)
      .map((x) => x!);
  });
  const questions = [
    {
      q: `Kawasan mana saja di ${area.name} yang dilayani?`,
      a: `Semua kelurahan di Kecamatan ${area.name}: ${area.villages.join(', ')}. Kawasan seperti ${area.popular.join(', ')} juga termasuk.`,
    },
    {
      q: `Gorden apa yang cocok untuk rumah di ${area.name}?`,
      a: products.map((p) => `${p.name}: ${p.shortSummary}`).join(' '),
    },
    {
      q: `Apakah survei ke ${area.name} gratis?`,
      a: area.island
        ? `Ya, survei dan pengukuran gratis. Karena ${area.name} wilayah kepulauan, jadwalnya kami cocokkan dulu dengan Anda lewat WhatsApp.`
        : `Ya, survei dan pengukuran gratis. Sebutkan alamat Anda di ${area.name} lewat WhatsApp, lalu kita tentukan harinya.`,
    },
  ];
  const otherAreas = getAllAreas().filter((a) => a.slug !== area.slug);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Jasa Pemasangan Gorden ${area.name}`,
    serviceType: 'Pembuatan & pemasangan gorden, vitrase, dan blinds',
    description: area.intro,
    url,
    areaServed: {
      '@type': 'AdministrativeArea',
      name: `Kecamatan ${area.name}, Batam`,
      containedInPlace: { '@type': 'City', name: 'Batam' },
    },
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: siteConfig.name,
      url: siteConfig.url,
      telephone: `+${siteConfig.waNumber}`,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Beranda', item: siteConfig.url },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Area Layanan',
        item: new URL('/area', siteConfig.url).href,
      },
      { '@type': 'ListItem', position: 3, name: area.name, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Breadcrumb
            items={[
              { label: 'Beranda', href: '/' },
              { label: 'Area Layanan', href: '/area' },
              { label: area.name },
            ]}
          />

          <p className="mt-8 text-[11px] font-semibold tracking-[0.28em] text-muted uppercase">
            Kecamatan {area.name}, Batam
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight font-semibold sm:text-5xl">
            Gorden &amp; Blinds <span className="text-accent">{areaHeadline(area)}</span>
          </h1>
          <p className="mt-6 leading-relaxed text-foreground/90">{area.intro}</p>

          <WaComposer
            title={`Minta survei gratis di ${area.name}`}
            intro="saya ingin bertanya tentang pemasangan gorden."
            topics={generalTopics}
            area={`Kec. ${area.name}, Batam`}
            className="mt-8"
          />

          <h2 className="mt-14 font-serif text-2xl font-semibold">
            Kelurahan &amp; Kawasan yang Kami Layani
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {[...new Set([...area.villages, ...area.popular])].map((v) => (
              <li
                key={v}
                className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-muted"
              >
                {v}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 font-serif text-2xl font-semibold">Cara Pemesanan di {area.name}</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
            <li>Hubungi kami lewat WhatsApp dan sebutkan alamat Anda di {area.name}.</li>
            <li>
              {area.island
                ? 'Tim kami menjadwalkan survei sesuai jadwal penyeberangan ke pulau Anda.'
                : 'Tim kami datang untuk survei, mengukur jendela, dan membawa sampel bahan.'}
            </li>
            <li>Anda memilih bahan & model, lalu kami kirimkan penawaran harga.</li>
            <li>Gorden dijahit dan dipasang rapi di lokasi Anda.</li>
          </ol>
        </div>
      </section>

      {photos.length > 0 && (
        <section aria-labelledby="judul-foto" className="border-t border-line py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 id="judul-foto" className="font-serif text-3xl font-semibold">
              Contoh Gorden untuk Rumah di {area.name}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              Foto pemasangan kami di Batam. Tekan fotonya untuk melihat bahan dan pilihan warna.
            </p>
            <ProjectLinkGrid items={photos} />
          </div>
        </section>
      )}

      {products.length > 0 && (
        <section
          aria-labelledby="judul-rekomendasi"
          className="border-t border-line bg-surface py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 id="judul-rekomendasi" className="font-serif text-3xl font-semibold">
              Produk Favorit di {area.name}
            </h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <li key={p.slug}>
                  <ProductLinkCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="judul-tanya" className="border-t border-line py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 id="judul-tanya" className="font-serif text-3xl font-semibold">
            Pertanyaan soal Gorden di {area.name}
          </h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {questions.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-semibold">{f.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="judul-area-lain" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 id="judul-area-lain" className="font-serif text-2xl font-semibold">
            Area Layanan Lainnya di Batam
          </h2>
          <AreaLinks areas={otherAreas} />
        </div>
      </section>
    </>
  );
}
