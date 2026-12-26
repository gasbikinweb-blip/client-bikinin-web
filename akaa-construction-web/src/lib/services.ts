// Gabungan layanan utama (servicePages) dan layanan spesifik (specialties) untuk kartu & link antarhalaman
import { projects } from '@/data/projects';
import { servicePages } from '@/data/servicePages';
import { services } from '@/data/services';
import { specialties } from '@/data/specialties';

export type ServiceLink = { slug: string; name: string; text: string; image?: string };

const mainCover: Record<string, string> = {
  renovasi: 'renovasi-harvest-city',
  'custom-interior': 'interior-apartemen',
};

const all: ServiceLink[] = [
  ...servicePages.map((p) => {
    const s = services.find((x) => x.id === p.serviceId);
    const cover =
      projects.find((x) => x.slug === mainCover[p.slug]) ??
      projects.find((x) => x.workType === p.workType);
    return {
      slug: p.slug,
      name: s?.name ?? p.keyword,
      text: s?.description ?? '',
      image: cover?.cover.src,
    };
  }),
  ...specialties.map((s) => ({
    slug: s.slug,
    name: s.name,
    text: s.metaDescription,
    image: s.image,
  })),
];

export const serviceLinks = (slugs: readonly string[]): ServiceLink[] =>
  slugs.flatMap((slug) => all.find((s) => s.slug === slug) ?? []);
