import type { MetadataRoute } from 'next';
import { getAllAreas } from '@/data/areas';
import { getAllProducts, getProductBySlug } from '@/data/products';
import { latestDate, projectVideos, projects } from '@/data/projects';
import { siteConfig } from '@/lib/config';

// Sitemap dibuat otomatis saat build: halaman baru, foto, dan video langsung ikut terdaftar
export const dynamic = 'force-static';

// Tanggal terakhir isi situs diperbarui; ganti saat ada perubahan konten besar
const SITE_UPDATED = '2026-12-22';

const abs = (path: string) => new URL(path, siteConfig.url).href;

// Next.js tidak meng-escape teks di sitemap, jadi karakter XML diamankan di sini
const xml = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export default function sitemap(): MetadataRoute.Sitemap {
  const products = getAllProducts();
  const realPhotos = projects.filter((p) => p.kind === 'proyek');
  const galleryUpdated = latestDate ?? SITE_UPDATED;

  // Video pemasangan tampil di beranda dan galeri; didaftarkan di halaman galeri
  const videos: NonNullable<MetadataRoute.Sitemap[number]['videos']> = projectVideos.map((v) => ({
    title: xml(v.title),
    description: xml(v.description),
    thumbnail_loc: abs(v.poster),
    content_loc: abs(v.src),
    duration: v.durationSec,
    publication_date: v.addedAt,
    family_friendly: 'yes',
  }));

  const pages: MetadataRoute.Sitemap = [
    {
      url: abs('/'),
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 1,
      images: realPhotos.slice(0, 6).map((p) => abs(p.src)),
    },
    {
      url: abs('/katalog-gorden'),
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: abs('/blinds-wallpaper'),
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: abs('/galeri'),
      lastModified: galleryUpdated,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: realPhotos.map((p) => abs(p.src)),
      videos,
    },
    {
      url: abs('/produk'),
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: products.map((p) => abs(p.images[0].src)),
    },
    { url: abs('/faq'), lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: abs('/area'), lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.8 },
  ];

  const productPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: abs(`/produk/${p.slug}`),
    lastModified: SITE_UPDATED,
    changeFrequency: 'monthly',
    priority: 0.8,
    images: p.images.map((img) => abs(img.src)),
  }));

  const areaPages: MetadataRoute.Sitemap = getAllAreas().map((a) => ({
    url: abs(`/area/${a.slug}`),
    lastModified: SITE_UPDATED,
    changeFrequency: 'monthly',
    priority: 0.7,
    images: a.recommendedProducts
      .map((slug) => getProductBySlug(slug)?.images[0].src)
      .filter((src): src is string => Boolean(src))
      .map(abs),
  }));

  // Satu halaman per foto proyek di galeri
  const projectPages: MetadataRoute.Sitemap = projects.map((p) => ({
    url: abs(`/galeri/${p.id}`),
    lastModified: p.addedAt ?? SITE_UPDATED,
    changeFrequency: 'yearly',
    priority: p.kind === 'proyek' ? 0.6 : 0.4,
    images: [abs(p.src)],
  }));

  return [...pages, ...productPages, ...areaPages, ...projectPages];
}
