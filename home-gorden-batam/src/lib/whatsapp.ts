import { siteConfig } from './config';

// Satu-satunya pembuat link WhatsApp; semua tombol WA memakai fungsi ini
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.waNumber}?text=${encodeURIComponent(message)}`;
}

export const generalMessage = `Halo ${siteConfig.name}, saya ingin meminta jadwal survei gratis dan konsultasi pemasangan gorden di Batam.`;

/** Data minimal produk untuk pesan WhatsApp */
export type ProductInquiry = {
  slug: string;
  name: string;
  material?: string;
  dimensions?: string;
  colors?: readonly string[];
  suitableRooms?: readonly string[];
};

/** URL absolut halaman detail produk */
export const productUrl = (slug: string) => new URL(`/produk/${slug}`, siteConfig.url).href;

/**
 * Pesan otomatis berisi nama produk + detail spesifikasi.
 */
export function productMessage(p: ProductInquiry): string {
  const lines = [
    `Halo ${siteConfig.name}, saya ingin minta survei gratis dan penawaran untuk produk berikut:`,
    '',
    `• Jenis Produk : ${p.name}`,
    p.material && `• Pilihan Bahan: ${p.material}`,
    p.dimensions && `• Ukuran       : ${p.dimensions}`,
    p.colors?.length && `• Nuansa Warna : ${p.colors.join(', ')}`,
    p.suitableRooms?.length && `• Ruangan      : ${p.suitableRooms.join(', ')}`,
    '',
    'Mohon info jadwal survei gratis ke lokasi saya di Batam. Terima kasih.',
  ];
  return lines.filter((line): line is string => typeof line === 'string').join('\n');
}

/** Membersihkan input teks bebas dari karakter kontrol dan membatasi panjang maksimal */
export function sanitizeText(raw: string, maxLength: number): string {
  return raw
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/** Topik siap pakai untuk WaComposer (pratinjau chat WhatsApp) */
export type WaTopic = { id: string; label: string; ask: string };

const surveyTopic: WaTopic = {
  id: 'survei',
  label: 'Survei gratis',
  ask: 'Boleh minta jadwal survei dan pengukuran gratis?',
};
const priceTopic: WaTopic = {
  id: 'harga',
  label: 'Tanya harga',
  ask: 'Boleh info kisaran harganya?',
};
const sampleTopic: WaTopic = {
  id: 'bahan',
  label: 'Pilihan bahan & warna',
  ask: 'Pilihan bahan dan warnanya apa saja?',
};

export const productTopics: readonly WaTopic[] = [
  surveyTopic,
  priceTopic,
  sampleTopic,
  { id: 'lama', label: 'Lama pengerjaan', ask: 'Berapa lama pengerjaan sampai terpasang?' },
];

export const generalTopics: readonly WaTopic[] = [
  surveyTopic,
  priceTopic,
  sampleTopic,
  {
    id: 'saran',
    label: 'Minta saran model',
    ask: 'Boleh minta saran model yang cocok untuk ruangan saya?',
  },
];
