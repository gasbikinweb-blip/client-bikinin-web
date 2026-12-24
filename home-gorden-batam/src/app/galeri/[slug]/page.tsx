import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';
import { ArrowIcon, WhatsAppIcon } from '@/components/icons';
import { AreaLinks } from '@/components/AreaLinks';
import { ProjectLinkGrid } from '@/components/ProjectLinkGrid';
import { getAllAreas } from '@/data/areas';
import { getProductBySlug } from '@/data/products';
import {
  getProjectsByProduct,
  projectPath,
  projectProductSlug,
  projects,
  projectSlug,
} from '@/data/projects';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink } from '@/lib/whatsapp';

type Props = { params: Promise<{ slug: string }> };

// Satu halaman per foto proyek, dibuat saat build (static export)
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: projectSlug(p) }));
}

function getProject(slug: string) {
  const index = projects.findIndex((p) => projectSlug(p) === slug);
  if (index < 0) return undefined;
  const total = projects.length;
  return {
    item: projects[index]!,
    index,
    total,
    prev: projects[(index - 1 + total) % total]!,
    next: projects[(index + 1) % total]!,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = getProject((await params).slug);
  if (!found) return {};
  const { item } = found;
  const path = projectPath(item);
  const title = `${item.productType} Batam – ${item.roomType}`;
  const description = `${item.alt}. Bisa dibuat sesuai ukuran jendela Anda, survei gratis di seluruh Batam.`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [{ url: item.src, alt: item.alt }],
    },
    twitter: { images: [item.src] },
  };
}

export default async function ProyekPage({ params }: Props) {
  const found = getProject((await params).slug);
  if (!found) notFound();
  const { item, index, total, prev, next } = found;
  const isIllustration = item.kind === 'ilustrasi';
  const location = item.location ?? 'Batam';
  const product = getProductBySlug(projectProductSlug(item));
  const family = getProjectsByProduct(projectProductSlug(item));
  const at = family.findIndex((p) => p.id === item.id);
  // Foto sejenis berikutnya, supaya tiap halaman menautkan foto yang berbeda
  const similar = [...family.slice(at + 1), ...family.slice(0, Math.max(at, 0))].slice(0, 6);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Beranda', item: siteConfig.url },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Galeri Pemasangan',
        item: new URL('/galeri', siteConfig.url).href,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: item.productType,
        item: new URL(projectPath(item), siteConfig.url).href,
      },
    ],
  };

  const facts = [
    { value: item.filterCategory, label: 'Kategori Produk' },
    { value: item.roomType, label: 'Area Ruangan' },
    { value: location, label: 'Lokasi Kawasan' },
    { value: isIllustration ? 'Ilustrasi' : 'Survei Gratis', label: 'Status Dokumentasi' },
  ];

  return (
    <section className="py-10 sm:py-14">
      <JsonLd data={breadcrumbSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Breadcrumb
          items={[
            { label: 'Beranda', href: '/' },
            { label: 'Galeri', href: '/galeri' },
            { label: item.productType },
          ]}
        />

        <article className="theme-dark relative mt-6 overflow-hidden rounded-3xl border border-white/15 bg-[#12100d] text-[#f5efe6] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.6)]">
          {/* Latar foto + gradasi gelap */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <Image
              src={item.src}
              alt=""
              fill
              priority
              sizes="(min-width: 1280px) 1250px, 100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#100e0b] via-[#100e0b]/85 to-[#100e0b]/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b09] via-transparent to-[#0d0b09]/75" />
          </div>

          {/* Navigasi antar proyek */}
          <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/12 px-5 py-4 sm:px-8">
            <Link
              href="/galeri"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/25 bg-black/55 px-4 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:border-[#c8a98e] hover:text-[#c8a98e]"
            >
              <ArrowIcon className="size-4 rotate-180" />
              Semua Galeri
            </Link>
            <div className="flex items-center gap-2">
              <Link
                href={projectPath(prev)}
                aria-label={`Proyek sebelumnya: ${prev.productType}`}
                className="grid size-10 place-items-center rounded-lg border border-white/20 bg-black/50 text-white transition-colors hover:border-[#c8a98e] hover:text-[#c8a98e]"
              >
                <ArrowIcon className="size-4 rotate-180" />
              </Link>
              <span className="rounded-lg border border-white/15 bg-black/50 px-3 py-2 font-mono text-xs text-[#c8a98e]">
                {index + 1} / {total}
              </span>
              <Link
                href={projectPath(next)}
                aria-label={`Proyek berikutnya: ${next.productType}`}
                className="grid size-10 place-items-center rounded-lg border border-white/20 bg-black/50 text-white transition-colors hover:border-[#c8a98e] hover:text-[#c8a98e]"
              >
                <ArrowIcon className="size-4" />
              </Link>
            </div>
          </div>

          {/* Isi: teks kiri, foto utuh kanan */}
          <div className="relative grid items-center gap-8 px-5 py-8 sm:px-8 lg:grid-cols-12 lg:py-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold tracking-[0.28em] text-[#c8a98e] uppercase">
                {item.filterCategory} • {item.roomType} •{' '}
                {isIllustration ? 'Ilustrasi Desain' : 'Proyek Terpasang'}
              </p>
              <h1 className="mt-3 font-serif text-3xl leading-[1.06] font-medium text-white sm:text-5xl">
                {item.productType}.
                <span className="mt-1 block text-[#c8a98e]/90">{item.roomType}.</span>
              </h1>
              <div className="mt-5 h-px w-12 bg-white/35" aria-hidden="true" />
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
                {item.alt}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={buildWhatsAppLink(
                    `Halo ${siteConfig.name}, saya tertarik dengan model "${item.productType}" untuk ${item.roomType} seperti di portofolio (${item.id}). Bisa minta jadwal survei gratis ke lokasi saya di Batam?`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#b89b82] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#12100d] uppercase shadow-lg transition-all hover:bg-[#cbb099]"
                >
                  <WhatsAppIcon className="size-4" />
                  Pesan Model Serupa
                </a>
                <Link
                  href={projectPath(next)}
                  className="group inline-flex min-h-12 items-center gap-3 text-xs font-semibold tracking-[0.18em] text-white/90 uppercase transition-colors hover:text-[#c8a98e]"
                >
                  <span className="grid size-11 place-items-center rounded-full border border-white/30 bg-white/5 transition-colors group-hover:border-[#c8a98e]">
                    <ArrowIcon className="size-4" />
                  </span>
                  Proyek Berikutnya
                </Link>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-6 lg:justify-end">
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-black/70 p-2 shadow-2xl">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="max-h-[60vh] w-auto rounded-xl object-contain"
                />
              </div>
            </div>
          </div>

          {/* Ringkasan 4 kolom */}
          <dl className="relative grid grid-cols-2 gap-4 border-t border-white/12 bg-black/65 px-5 py-5 sm:px-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/12">
            {facts.map((f, i) => (
              <div key={f.label} className="flex min-w-0 flex-col-reverse lg:px-6 lg:first:pl-0">
                <dt className="mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-white/60 uppercase">
                  {f.label}
                </dt>
                <dd
                  className={`font-serif text-xl font-medium break-words sm:text-2xl ${
                    i === 3 ? 'text-[#c8a98e]' : 'text-white'
                  }`}
                >
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </article>

        {product && (
          <div className="mt-14 max-w-3xl">
            <h2 className="font-serif text-3xl font-semibold">Tentang {product.name}</h2>
            <p className="mt-4 leading-relaxed text-foreground/90">{product.description}</p>
            <dl className="mt-6 divide-y divide-line border-y border-line text-sm">
              {[
                { label: 'Bahan', value: product.specs.material },
                { label: 'Ukuran', value: product.specs.dimensions },
                { label: 'Pilihan warna', value: product.specs.colors.join(', ') },
              ].map((s) => (
                <div key={s.label} className="grid gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium">{s.label}</dt>
                  <dd className="text-muted sm:col-span-2">{s.value}</dd>
                </div>
              ))}
            </dl>
            <Link
              href={`/produk/${product.slug}`}
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent"
            >
              Lihat {product.name} Batam <ArrowIcon className="size-4" />
            </Link>
          </div>
        )}

        {similar.length > 0 && product && (
          <div className="mt-14">
            <h2 className="font-serif text-3xl font-semibold">Foto {product.name} lainnya</h2>
            <ProjectLinkGrid items={similar} />
          </div>
        )}

        <div className="mt-14">
          <h2 className="font-serif text-2xl font-semibold">Pasang gorden di wilayah Anda</h2>
          <AreaLinks areas={getAllAreas()} />
        </div>
      </div>
    </section>
  );
}
