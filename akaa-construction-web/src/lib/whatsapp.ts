import { siteConfig } from './config';
import { servicePages } from '@/data/servicePages';
import type { Specialty } from '@/data/specialties';
import type { Project, Service } from '@/data/types';

// Satu-satunya pembuat link WhatsApp; semua tombol WA memakai fungsi ini
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.waNumber}?text=${encodeURIComponent(message)}`;
}

export const generalMessage = `Halo ${siteConfig.name}, saya ingin konsultasi untuk bangun rumah / renovasi.`;

/** Link halaman proyek (/proyek/[slug]); dipakai di pesan WA dan tombol "Salin link" */
export const projectUrl = (slug: string) => new URL(`/proyek/${slug}`, siteConfig.url).href;

/** Isi pop-up pratinjau WhatsApp (WaComposer) */
export type WaAsk = {
  /** Judul pop-up */
  title: string;
  /** Kalimat pembuka setelah "Halo AKAA Construction," */
  intro: string;
  /** Pilihan cepat; kalimatnya disambung setelah pembuka */
  topics: readonly { label: string; text: string }[];
  /** Kartu link; gambarnya sama dengan og:image halaman tujuan (dibuat scripts/og-images.mjs) */
  card?: { url: string; image: string; title: string; text: string };
};

export function composeMessage(
  ask: WaAsk,
  { topic = 0, place = '', note = '' }: { topic?: number; place?: string; note?: string } = {},
): string {
  const extra = [
    place.trim() && `Lokasi: ${place.trim()}`,
    note.trim() && `Catatan: ${note.trim()}`,
  ].filter(Boolean);
  return [
    `Halo ${siteConfig.name}, ${ask.intro} ${ask.topics[topic]?.text ?? ''}`.trim(),
    ...extra,
  ].join('\n');
}

const biaya = { label: 'Perkiraan biaya', text: 'Boleh info perkiraan biayanya?' };
const survei = { label: 'Jadwal survei', text: 'Saya ingin menjadwalkan survei lokasi.' };

const projectTopics = [
  { label: 'Ingin serupa', text: 'Saya ingin konsultasi untuk pekerjaan serupa.' },
  biaya,
  survei,
];
const projectCard = (p: Project): WaAsk['card'] => ({
  url: projectUrl(p.slug),
  image: `/og/proyek/${p.slug}.jpg`,
  title: p.name,
  text: p.scope ?? `Proyek ${siteConfig.name}`,
});

export const projectAsk = (p: Project): WaAsk => ({
  title: 'Tanya proyek ini',
  intro: `saya melihat proyek "${p.name}" di website.`,
  topics: projectTopics,
  card: projectCard(p),
});

/** Video di beranda; kartu link hanya ada bila videonya bagian dari sebuah proyek */
export const reelAsk = (video: string, place: string, project?: Project): WaAsk => ({
  title: 'Tanya pekerjaan ini',
  intro: `saya melihat video "${video}" (${place}) di website.`,
  topics: projectTopics,
  card: project && projectCard(project),
});

export function serviceAsk(s: Service): WaAsk {
  const page = servicePages.find((x) => x.serviceId === s.id);
  return {
    title: s.name,
    intro: `saya tertarik dengan layanan ${s.name}.`,
    topics:
      s.id === 'material'
        ? [
            { label: 'Tanya harga', text: 'Boleh info harga materialnya?' },
            { label: 'Ketersediaan', text: 'Boleh info material yang tersedia?' },
            { label: 'Ongkos kirim', text: 'Boleh info ongkos kirim ke lokasi saya?' },
          ]
        : [{ label: 'Konsultasi', text: 'Boleh dibantu informasinya?' }, biaya, survei],
    card: page && {
      url: new URL(`/layanan/${page.slug}`, siteConfig.url).href,
      image: `/og/layanan/${page.slug}.jpg`,
      title: s.name,
      text: s.description,
    },
  };
}

/** Halaman layanan spesifik (/layanan/[id] dari specialties.ts) */
export const specialtyAsk = (s: Specialty): WaAsk => ({
  title: s.name,
  intro: `saya ingin tanya soal ${s.ask}.`,
  topics:
    s.group === 'material'
      ? [biaya, { label: 'Jadwal', text: 'Kapan bisa dijadwalkan ke lokasi saya?' }, survei]
      : [survei, biaya, { label: 'Konsultasi', text: 'Boleh dibantu informasinya?' }],
  card: {
    url: new URL(`/layanan/${s.slug}`, siteConfig.url).href,
    image: `/og/layanan/${s.slug}.jpg`,
    title: s.name,
    text: s.metaDescription,
  },
});

/** Tombol umum: survei & konsultasi (opsional dengan nama area) */
export const consultAsk = (area?: string): WaAsk => {
  const topics = [
    { label: 'Bangun rumah', text: 'Saya ingin konsultasi untuk bangun rumah.' },
    { label: 'Renovasi', text: 'Saya ingin konsultasi untuk renovasi rumah.' },
    { label: 'Interior', text: 'Saya ingin konsultasi untuk custom interior.' },
  ];
  return {
    title: area ? `Konsultasi di ${area}` : 'Jadwalkan survei',
    intro: area ? `saya di ${area}.` : 'saya melihat website Anda.',
    topics: area ? [...topics, survei] : [survei, ...topics],
  };
};

/** Section brosur di halaman Tentang: pilihannya mengikuti tiga brosur yang tampil */
export const brochureAsk: WaAsk = {
  title: 'Tanya layanan',
  intro: 'saya melihat brosur di website.',
  topics: [
    { label: 'Konstruksi & interior', text: 'Saya ingin konsultasi jasa konstruksi & interior.' },
    { label: 'Bata merah jumbo', text: 'Boleh info pemesanan bata merah jumbo?' },
    { label: 'Bongkaran & puing', text: 'Boleh info jasa bongkaran dan buang puing?' },
  ],
};
