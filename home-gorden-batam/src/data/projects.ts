// Data portofolio foto dan video hasil pemasangan Home Gorden Batam.
// Catatan privasi: jangan mencantumkan nomor rumah, alamat detail, atau nama pribadi klien.
// TODO: konfirmasi ke pemilik usaha untuk foto yang ditandai kind: 'ilustrasi' serta lokasi kawasan proyek.

export type ProjectFilterCategory = 'Gorden' | 'Vitrase' | 'Blinds' | 'Wallpaper' | 'Ruko/Kantor';

export interface ProjectItem {
  id: string;
  src: string;
  thumbSrc: string;
  alt: string;
  productType: string;
  filterCategory: ProjectFilterCategory;
  roomType: string;
  location?: string;
  kind: 'proyek' | 'ilustrasi';
  width: number;
  height: number;
  featured?: boolean;
  /** Tanggal foto masuk (YYYY-MM-DD); foto dengan tanggal ini ditandai "Terbaru" */
  addedAt?: string;
}

export interface VideoProjectItem {
  id: string;
  title: string;
  description: string;
  src: string;
  poster: string;
  productType: string;
  roomType: string;
  location?: string;
  /** Video kiriman terbaru, ditandai "Terbaru" dan tampil paling depan */
  latest?: boolean;
  /** Durasi video dalam detik (untuk sitemap video) */
  durationSec: number;
  /** Tanggal video diunggah ke website (YYYY-MM-DD) */
  addedAt: string;
}

function projectPaths(slug: string) {
  return {
    src: `/projects/${slug}.webp`,
    thumbSrc: `/projects/thumbs/${slug}.webp`,
  };
}

// Video hasil pemasangan asli dengan audio (<= 720p, faststart); video terbaru di urutan depan
export const projectVideos: readonly VideoProjectItem[] = [
  // Video terbaru 22 Desember 2026 (dari pemilik usaha)
  {
    id: 'video-06',
    title: 'Gorden Blackout Abu-abu Gelap Plafon Tinggi',
    description:
      'Pemasangan gorden smokring abu-abu gelap setinggi plafon di beberapa ruangan, lengkap dengan vitrase dan roller blind.',
    src: '/videos/video-pemasangan-gorden-06.mp4',
    poster: '/videos/video-pemasangan-gorden-06-poster.webp',
    durationSec: 78,
    addedAt: '2026-12-22',
    productType: 'Gorden Blackout & Roller Blind',
    roomType: 'Rumah Baru',
    location: 'Batam', // TODO: verifikasi kawasan dengan pemilik usaha
    latest: true,
  },
  {
    id: 'video-07',
    title: 'Gorden Smokring Cokelat Mocca & Vitrase Putih',
    description:
      'Gorden smokring warna cokelat mocca dipadu vitrase putih panjang di ruangan berlantai marmer dan jendela lebar.',
    src: '/videos/video-pemasangan-gorden-07.mp4',
    poster: '/videos/video-pemasangan-gorden-07-poster.webp',
    durationSec: 62,
    addedAt: '2026-12-22',
    productType: 'Gorden Smokring Mocca & Vitrase',
    roomType: 'Ruang Tamu',
    location: 'Batam', // TODO: verifikasi kawasan dengan pemilik usaha
    latest: true,
  },
  {
    id: 'video-08',
    title: 'Gorden Abu-abu & Vitrase Krem Plafon Lampu LED',
    description:
      'Gorden smokring abu-abu dan vitrase krem di ruang berplafon tinggi dengan lampu LED, plus gorden kamar tidur.',
    src: '/videos/video-pemasangan-gorden-08.mp4',
    poster: '/videos/video-pemasangan-gorden-08-poster.webp',
    durationSec: 54,
    addedAt: '2026-12-22',
    productType: 'Gorden Smokring & Vitrase',
    roomType: 'Ruang Keluarga & Kamar',
    location: 'Batam', // TODO: verifikasi kawasan dengan pemilik usaha
    latest: true,
  },
  {
    id: 'video-01',
    title: 'Gorden Smokring Abu-abu Tua & Vitrase Ruang Tamu',
    description:
      'Hasil pemasangan gorden smokring warna abu-abu tua dengan lipatan gelombang simetris dan vitrase putih bersih.',
    src: '/videos/video-pemasangan-gorden-01.mp4',
    poster: '/videos/video-pemasangan-gorden-01-poster.webp',
    durationSec: 46,
    addedAt: '2026-10-18',
    productType: 'Gorden Smokring Abu-abu & Vitrase',
    roomType: 'Ruang Tamu',
    location: 'Batam Centre', // TODO: verifikasi kawasan dengan pemilik usaha
  },
  {
    id: 'video-02',
    title: 'Gorden Blackout Charcoal & Vitrase Putih',
    description:
      'Tampilan menyeluruh pemasangan gorden blackout warna hitam arang berpadu vitrase siang yang rapi.',
    src: '/videos/video-pemasangan-gorden-02.mp4',
    poster: '/videos/video-pemasangan-gorden-02-poster.webp',
    durationSec: 45,
    addedAt: '2026-10-18',
    productType: 'Gorden Blackout & Vitrase',
    roomType: 'Ruang Keluarga',
    location: 'Batam', // TODO: verifikasi kawasan dengan pemilik usaha
  },
  {
    id: 'video-03',
    title: 'Gorden Smokring Krem Hangat & Vitrase Kamar',
    description:
      'Perpaduan gorden smokring warna krem hangat dengan vitrase putih bersih untuk suasana ruang yang teduh.',
    src: '/videos/video-pemasangan-gorden-03.mp4',
    poster: '/videos/video-pemasangan-gorden-03-poster.webp',
    durationSec: 38,
    addedAt: '2026-10-18',
    productType: 'Gorden Smokring Krem & Vitrase',
    roomType: 'Kamar Tidur',
    location: 'Batam', // TODO: verifikasi kawasan dengan pemilik usaha
  },
  {
    id: 'video-04',
    title: 'Gorden Smokring Abu-abu Poni Atas Pintu Utama',
    description:
      'Dokumentasi pemasangan gorden smokring abu-abu lengkap dengan poni atas pintu kayu dua daun dan vitrase.',
    src: '/videos/video-pemasangan-gorden-04.mp4',
    poster: '/videos/video-pemasangan-gorden-04-poster.webp',
    durationSec: 28,
    addedAt: '2026-10-18',
    productType: 'Gorden Smokring Poni Pintu & Vitrase',
    roomType: 'Pintu Utama & Ruang Tamu',
    location: 'Batam', // TODO: verifikasi kawasan dengan pemilik usaha
  },
  {
    id: 'video-05',
    title: 'Gorden Blackout Abu-abu Tua Plafon Drop Ceiling LED',
    description:
      'Hasil pemasangan dua pasang gorden smokring blackout warna abu-abu tua pada ruangan berplafon LED.',
    src: '/videos/video-pemasangan-gorden-05.mp4',
    poster: '/videos/video-pemasangan-gorden-05-poster.webp',
    durationSec: 44,
    addedAt: '2026-10-18',
    productType: 'Gorden Blackout Smokring',
    roomType: 'Ruang Keluarga Utama',
    location: 'Batam', // TODO: verifikasi kawasan dengan pemilik usaha
  },
] as const;

// Daftar foto portofolio terkurasi dari folder assets/ dengan penamaan gorden yang akurat sesuai visual foto
export const projects: readonly ProjectItem[] = [
  // Foto pemasangan terbaru 22 November 2026 (dari pemilik usaha; tanpa wajah/alamat)
  {
    id: 'terbaru-2611-01',
    ...projectPaths('vitrase-putih-gorden-mustard-plafon-tinggi-2611-01'),
    alt: 'Vitrase putih panjang dengan gorden mustard di ruang berplafon tinggi dan pintu kaca',
    productType: 'Vitrase Putih & Gorden Mustard',
    filterCategory: 'Vitrase',
    roomType: 'Ruang Plafon Tinggi',
    kind: 'proyek',
    width: 1024,
    height: 1280,
    featured: true,
    addedAt: '2026-11-22',
  },
  {
    id: 'terbaru-2611-02',
    ...projectPaths('roller-blinds-abu-jendela-2611-01'),
    alt: 'Roller blinds abu-abu terpasang rapi di atas jendela ruangan',
    productType: 'Roller Blinds Abu-abu',
    filterCategory: 'Blinds',
    roomType: 'Jendela Ruangan',
    kind: 'proyek',
    width: 1024,
    height: 1280,
    featured: true,
    addedAt: '2026-11-22',
  },
  {
    id: 'terbaru-2611-03',
    ...projectPaths('gorden-krem-ring-sudut-ruangan-2611-01'),
    alt: 'Gorden krem model ring (eyelet) mengikuti sudut ruangan dengan tali pengikat',
    productType: 'Gorden Krem Model Ring',
    filterCategory: 'Gorden',
    roomType: 'Sudut Ruangan',
    kind: 'proyek',
    width: 1024,
    height: 1280,
    featured: true,
    addedAt: '2026-11-22',
  },
  {
    id: 'terbaru-2611-04',
    ...projectPaths('gorden-krem-ruang-tamu-plafon-kayu-2611-01'),
    alt: 'Gorden krem model ring di ruang tamu berplafon kayu dengan lampu LED',
    productType: 'Gorden Krem Ruang Tamu',
    filterCategory: 'Gorden',
    roomType: 'Ruang Tamu',
    kind: 'proyek',
    width: 1024,
    height: 1280,
    featured: true,
    addedAt: '2026-11-22',
  },
  {
    id: 'terbaru-2611-05',
    ...projectPaths('gorden-krem-detail-ring-plafon-kayu-2611-01'),
    alt: 'Detail lipatan gorden krem dan rel besi hitam di bawah plafon kayu',
    productType: 'Detail Gorden Krem & Rel Besi',
    filterCategory: 'Gorden',
    roomType: 'Detail Pemasangan',
    kind: 'proyek',
    width: 1024,
    height: 1280,
    featured: true,
    addedAt: '2026-11-22',
  },
  {
    id: 'terbaru-2611-06',
    ...projectPaths('gorden-cokelat-vitrase-pintu-kaca-2611-01'),
    alt: 'Gorden cokelat dengan vitrase putih di pintu kaca ruang tamu',
    productType: 'Gorden Cokelat & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Ruang Tamu',
    kind: 'proyek',
    width: 1024,
    height: 1280,
    featured: true,
    addedAt: '2026-11-22',
  },
  {
    id: 'terbaru-2611-07',
    ...projectPaths('gorden-cokelat-tua-vitrase-ruang-tv-2611-01'),
    alt: 'Gorden cokelat tua dengan vitrase putih di jendela ruang TV',
    productType: 'Gorden Cokelat Tua & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Ruang TV',
    kind: 'proyek',
    width: 1024,
    height: 1280,
    featured: true,
    addedAt: '2026-11-22',
  },
  {
    id: 'terbaru-2611-08',
    ...projectPaths('gorden-krem-pintu-ruang-tamu-2611-01'),
    alt: 'Gorden krem model ring menutup pintu dan jendela ruang tamu',
    productType: 'Gorden Krem Model Ring',
    filterCategory: 'Gorden',
    roomType: 'Ruang Tamu',
    kind: 'proyek',
    width: 1024,
    height: 1280,
    featured: true,
    addedAt: '2026-11-22',
  },
  {
    id: 'proyek-01',
    ...projectPaths('gorden-minimalis-krem-ruang-tamu-modern-01'),
    alt: 'Gorden smokring minimalis krem kombinasi vitrase putih dengan lampu gantung cincin emas di ruang tamu modern',
    productType: 'Gorden Smokring Krem & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Ruang Tamu Modern',
    location: 'Batam Centre', // TODO: verifikasi kawasan
    kind: 'proyek',
    width: 1024,
    height: 1280,
    featured: true,
  },
  {
    id: 'proyek-02',
    ...projectPaths('gorden-custom-krem-ruang-tamu-mewah-01'),
    alt: 'Gorden custom krem plafon tinggi dengan vitrase putih dan sofa cokelat klasik di ruang tamu',
    productType: 'Gorden Custom Plafon Tinggi Krem',
    filterCategory: 'Gorden',
    roomType: 'Ruang Tamu Utama',
    location: 'Batam', // TODO: verifikasi kawasan
    kind: 'proyek',
    width: 1024,
    height: 1280,
    featured: true,
  },
  {
    id: 'proyek-03',
    ...projectPaths('gorden-minimalis-taupe-vitrase-putih-01'),
    alt: 'Gorden smokring warna taupe dengan vitrase putih bersih yang simetris di ruang keluarga',
    productType: 'Gorden Smokring Taupe & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Ruang Keluarga',
    location: 'Batam', // TODO: verifikasi kawasan
    kind: 'proyek',
    width: 960,
    height: 1280,
    featured: true,
  },
  {
    id: 'proyek-04',
    ...projectPaths('gorden-minimalis-abu-vitrase-pintu-besar-01'),
    alt: 'Gorden minimalis abu-abu muda dengan vitrase putih pada bukaan pintu kaca besar',
    productType: 'Gorden Minimalis Abu-abu & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Pintu & Jendela Besar',
    location: 'Batam', // TODO: verifikasi kawasan
    kind: 'proyek',
    width: 960,
    height: 1280,
    featured: true,
  },
  {
    id: 'proyek-05',
    ...projectPaths('gorden-blackout-hitam-arang-vitrase-kamar-01'),
    alt: 'Gorden blackout warna hitam arang (charcoal) berpadu vitrase putih di kamar tidur utama',
    productType: 'Gorden Blackout Charcoal & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Kamar Tidur Utama',
    location: 'Batam', // TODO: verifikasi kawasan
    kind: 'proyek',
    width: 1024,
    height: 1280,
    featured: true,
  },
  {
    id: 'proyek-06',
    ...projectPaths('horizontal-blinds-abu-dapur-01'),
    alt: 'Horizontal blinds warna abu-abu terpasang rapi pada jendela dinding keramik bata putih',
    productType: 'Horizontal Blinds Abu-abu',
    filterCategory: 'Blinds',
    roomType: 'Dapur & Ruang Kerja',
    location: 'Batam', // TODO: verifikasi kawasan
    kind: 'proyek',
    width: 1024,
    height: 1280,
    featured: true,
  },
  {
    id: 'proyek-07',
    ...projectPaths('gorden-minimalis-cokelat-keemasan-pintu-kaca-01'),
    alt: 'Gorden smokring minimalis warna cokelat keemasan pada pintu kaca berbingkai hitam',
    productType: 'Gorden Smokring Cokelat Gold',
    filterCategory: 'Gorden',
    roomType: 'Pintu Utama / Balkon',
    location: 'Batam',
    kind: 'proyek',
    width: 1024,
    height: 1280,
  },
  {
    id: 'proyek-08',
    ...projectPaths('gorden-vitrase-putih-polos-minimalis-01'),
    alt: 'Gorden vitrase putih polos model smokring pada jendela dan bukaan ruang keluarga',
    productType: 'Gorden Vitrase Putih Smokring',
    filterCategory: 'Vitrase',
    roomType: 'Ruang Keluarga',
    location: 'Batam',
    kind: 'proyek',
    width: 1024,
    height: 1280,
  },
  {
    id: 'proyek-09',
    ...projectPaths('gorden-vitrase-putih-kupu-pita-emas-01'),
    alt: 'Tiga jendela tinggi menggunakan gorden vitrase putih model kupu-kupu dengan pita emas',
    productType: 'Gorden Vitrase Kupu-kupu Pita Emas',
    filterCategory: 'Vitrase',
    roomType: 'Ruang Tamu',
    location: 'Batam',
    kind: 'proyek',
    width: 704,
    height: 940,
  },
  {
    id: 'proyek-10',
    ...projectPaths('horizontal-blinds-putih-minimalis-01'),
    alt: 'Horizontal blinds warna putih bersih terpasang presisi pada jendela kantor dan ruko',
    productType: 'Horizontal Blinds Putih Minimalis',
    filterCategory: 'Ruko/Kantor',
    roomType: 'Ruko / Kantor',
    location: 'Batam',
    kind: 'proyek',
    width: 720,
    height: 720,
  },
  {
    id: 'proyek-11',
    ...projectPaths('horizontal-blinds-krem-dapur-01'),
    alt: 'Horizontal blinds warna krem dua lajur di atas meja wastafel dapur',
    productType: 'Horizontal Blinds Krem Dapur',
    filterCategory: 'Blinds',
    roomType: 'Dapur & Wastafel',
    location: 'Batam',
    kind: 'proyek',
    width: 720,
    height: 720,
  },
  {
    id: 'proyek-12',
    ...projectPaths('horizontal-blinds-abu-detail-stik-02'),
    alt: 'Detail bilah horizontal blinds abu-abu beserta stik pemutar akrilik pengatur cahaya',
    productType: 'Horizontal Blinds Stik Putar',
    filterCategory: 'Ruko/Kantor',
    roomType: 'Ruang Kerja / Kantor',
    location: 'Batam',
    kind: 'proyek',
    width: 1024,
    height: 1280,
  },
  {
    id: 'proyek-13',
    ...projectPaths('gorden-blackout-abu-sofa-ruang-tamu-01'),
    alt: 'Gorden blackout abu-abu tua dengan vitrase putih di ruang tamu lengkap dengan sofa abu-abu',
    productType: 'Gorden Blackout Abu-abu & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Ruang Tamu',
    location: 'Batam',
    kind: 'proyek',
    width: 960,
    height: 1280,
  },
  {
    id: 'proyek-14',
    ...projectPaths('gorden-blackout-abu-tua-pintu-01'),
    alt: 'Gorden blackout smokring warna abu-abu tua dengan ikatan sabuk rapi pada area pintu kamar',
    productType: 'Gorden Blackout Abu-abu Tua',
    filterCategory: 'Gorden',
    roomType: 'Pintu & Sekat Ruangan',
    location: 'Batam',
    kind: 'proyek',
    width: 960,
    height: 1280,
  },
  {
    id: 'proyek-15',
    ...projectPaths('gorden-blackout-abu-gelap-sudut-01'),
    alt: 'Sepasang gorden blackout smokring warna abu-abu gelap tinggi pada jendela sudut ruangan',
    productType: 'Gorden Blackout Sudut Abu-abu',
    filterCategory: 'Gorden',
    roomType: 'Ruang Keluarga',
    location: 'Batam',
    kind: 'proyek',
    width: 960,
    height: 1280,
  },
  {
    id: 'proyek-16',
    ...projectPaths('gorden-custom-krem-vitrase-kamar-01'),
    alt: 'Gorden custom plisket warna krem keemasan dengan boks pelmet putih dan vitrase di kamar tidur',
    productType: 'Gorden Custom Box Pelmet & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Kamar Tidur Utama',
    location: 'Batam',
    kind: 'proyek',
    width: 768,
    height: 960,
  },
  {
    id: 'proyek-17',
    ...projectPaths('gorden-custom-krem-ruang-tamu-mewah-02'),
    alt: 'Tampilan dekat gorden custom krem tinggi dengan vitrase putih di ruang tamu mewah',
    productType: 'Gorden Custom Krem & Vitrase Siang',
    filterCategory: 'Vitrase',
    roomType: 'Ruang Tamu',
    location: 'Batam',
    kind: 'proyek',
    width: 1024,
    height: 1280,
  },
  {
    id: 'proyek-18',
    ...projectPaths('gorden-minimalis-merah-maroon-vitrase-01'),
    alt: 'Gorden smokring warna merah maroon dengan vitrase putih dan sabuk tassel emas',
    productType: 'Gorden Smokring Merah Maroon & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Ruang Keluarga',
    location: 'Batam',
    kind: 'proyek',
    width: 720,
    height: 720,
  },
  {
    id: 'proyek-19',
    ...projectPaths('gorden-minimalis-krem-hangat-ruang-keluarga-01'),
    alt: 'Gorden smokring minimalis warna krem hangat tertutup rapi di ruang keluarga dengan pencahayaan teduh',
    productType: 'Gorden Smokring Krem Hangat',
    filterCategory: 'Gorden',
    roomType: 'Ruang Keluarga',
    location: 'Batam',
    kind: 'proyek',
    width: 960,
    height: 1280,
  },
  {
    id: 'proyek-20',
    ...projectPaths('gorden-blackout-cokelat-tua-ruang-tamu-klasik-01'),
    alt: 'Dua pasang gorden blackout smokring warna cokelat tua dengan vitrase putih dan kursi kayu jati di ruang tamu',
    productType: 'Gorden Blackout Cokelat Tua & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Ruang Tamu Klasik',
    location: 'Batam',
    kind: 'proyek',
    width: 715,
    height: 894,
  },
  {
    id: 'proyek-21',
    ...projectPaths('gorden-minimalis-cokelat-tua-vitrase-sofa-01'),
    alt: 'Gorden smokring cokelat kopi berpadu vitrase putih di sebelah sofa ruang keluarga',
    productType: 'Gorden Smokring Cokelat Kopi & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Ruang Tamu',
    location: 'Batam',
    kind: 'proyek',
    width: 1024,
    height: 1280,
  },
  {
    id: 'proyek-22',
    ...projectPaths('gorden-minimalis-biru-muda-pembatas-ruang-01'),
    alt: 'Gorden smokring minimalis warna biru muda keabuan sebagai tirai penyekat ruangan yang rapi',
    productType: 'Gorden Smokring Penyekat Ruangan',
    filterCategory: 'Gorden',
    roomType: 'Sekat Ruangan',
    location: 'Batam',
    kind: 'proyek',
    width: 752,
    height: 1020,
  },
  {
    id: 'proyek-23',
    ...projectPaths('gorden-custom-abu-vitrase-void-tinggi-01'),
    alt: 'Gorden custom warna abu-abu tua dan vitrase putih menjuntai tinggi di area pintu utama',
    productType: 'Gorden Custom Void Plafon Tinggi',
    filterCategory: 'Gorden',
    roomType: 'Pintu Utama & Void',
    location: 'Batam',
    kind: 'proyek',
    width: 720,
    height: 900,
  },
  {
    id: 'proyek-24',
    ...projectPaths('gorden-minimalis-abu-vitrase-ruang-tamu-02'),
    alt: 'Gorden smokring minimalis abu-abu dengan vitrase putih dan dekorasi dinding daun emas',
    productType: 'Gorden Smokring Abu-abu & Vitrase',
    filterCategory: 'Vitrase',
    roomType: 'Ruang Tamu',
    location: 'Batam',
    kind: 'proyek',
    width: 720,
    height: 900,
  },
  {
    id: 'proyek-25',
    ...projectPaths('gorden-minimalis-emas-dua-jendela-01'),
    alt: 'Dua pasang gorden minimalis smokring warna cokelat emas yang serasi pada pintu kamar',
    productType: 'Gorden Smokring Gold Pintu Kamar',
    filterCategory: 'Gorden',
    roomType: 'Pintu Kamar & Koridor',
    location: 'Batam',
    kind: 'proyek',
    width: 1024,
    height: 1280,
  },
  {
    id: 'proyek-26',
    ...projectPaths('gorden-custom-krem-vitrase-kamar-utama-01'),
    alt: 'Gorden smokring warna krem muda dengan vitrase plisket putih dan tassel di kamar utama',
    productType: 'Gorden Smokring Krem & Vitrase Plisket',
    filterCategory: 'Vitrase',
    roomType: 'Kamar Tidur Utama',
    location: 'Batam',
    kind: 'proyek',
    width: 644,
    height: 800,
  },
  {
    id: 'proyek-27',
    ...projectPaths('gorden-blackout-cokelat-vitrase-ruang-makan-01'),
    alt: 'Gorden blackout warna cokelat tua dengan vitrase putih di area ruang makan keluarga',
    productType: 'Gorden Blackout Cokelat & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Ruang Makan',
    location: 'Batam',
    kind: 'proyek',
    width: 720,
    height: 720,
  },
  {
    id: 'proyek-28',
    ...projectPaths('gorden-minimalis-mocca-krem-jendela-lebar-01'),
    alt: 'Gorden minimalis smokring warna mocca krem dengan vitrase pada jendela kaca lebar',
    productType: 'Gorden Smokring Mocca Krem',
    filterCategory: 'Gorden',
    roomType: 'Ruang Kerja / Kantor',
    location: 'Batam',
    kind: 'proyek',
    width: 720,
    height: 900,
  },
  {
    id: 'proyek-29',
    ...projectPaths('gorden-minimalis-cokelat-susu-tanaman-01'),
    alt: 'Gorden smokring minimalis warna cokelat susu dengan vitrase bermotif di ruang tamu',
    productType: 'Gorden Smokring Cokelat Susu & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Ruang Tamu',
    location: 'Batam',
    kind: 'proyek',
    width: 646,
    height: 810,
  },
  {
    id: 'proyek-30',
    ...projectPaths('gorden-custom-emas-sudut-ruang-tamu-01'),
    alt: 'Dua jendela sudut ruang tamu menggunakan gorden smokring custom warna emas dan vitrase putih',
    productType: 'Gorden Smokring Emas Jendela Sudut',
    filterCategory: 'Gorden',
    roomType: 'Ruang Tamu Sudut',
    location: 'Batam',
    kind: 'proyek',
    width: 576,
    height: 575,
  },
  {
    id: 'proyek-31',
    ...projectPaths('gorden-blackout-abu-kebiruan-kamar-01'),
    alt: 'Gorden blackout smokring warna abu-abu kebiruan yang tebal di kamar tidur',
    productType: 'Gorden Blackout Abu-abu Kebiruan',
    filterCategory: 'Gorden',
    roomType: 'Kamar Tidur',
    location: 'Batam',
    kind: 'proyek',
    width: 960,
    height: 1280,
  },
  {
    id: 'proyek-32',
    ...projectPaths('gorden-minimalis-abu-silver-01'),
    alt: 'Gorden smokring abu-abu silver berpadu dinding wallpaper vinyl motif garis vertikal',
    productType: 'Gorden Smokring Silver & Wallpaper',
    filterCategory: 'Wallpaper',
    roomType: 'Ruang Keluarga',
    location: 'Batam',
    kind: 'proyek',
    width: 578,
    height: 720,
  },
  {
    id: 'proyek-33',
    ...projectPaths('gorden-custom-emas-poni-klasik-01'),
    alt: 'Gorden smokring warna emas lengkap dengan poni klasik dan ornamen kipas di sudut ruangan',
    productType: 'Gorden Smokring Emas Poni Klasik',
    filterCategory: 'Gorden',
    roomType: 'Pintu & Sekat Ruang',
    location: 'Batam',
    kind: 'proyek',
    width: 960,
    height: 1280,
  },
  {
    id: 'proyek-34',
    ...projectPaths('gorden-minimalis-abu-vitrase-ruang-makan-01'),
    alt: 'Set gorden smokring abu-abu dengan poni atas pintu utama dan vitrase putih di ruang makan',
    productType: 'Gorden Smokring Abu-abu Poni Pintu',
    filterCategory: 'Gorden',
    roomType: 'Ruang Makan & Pintu Utama',
    location: 'Batam',
    kind: 'proyek',
    width: 720,
    height: 540,
  },
  {
    id: 'proyek-35',
    ...projectPaths('rell-besi-batang-gorden-koleksi-01'),
    alt: 'Koleksi pilihan batang rell besi gorden motif ulir dan garis berbagai warna emas, silver, hitam, dan cokelat',
    productType: 'Rell Besi Ulir & Mahkota Endcup',
    filterCategory: 'Wallpaper',
    roomType: 'Katalog Komponen',
    kind: 'proyek',
    width: 576,
    height: 780,
  },
  {
    id: 'proyek-36',
    ...projectPaths('rell-besi-tutup-endcup-katalog-02'),
    alt: 'Katalog sampel warna tutup ujung rell besi (endcup) gorden minimalis bronze, black, white, dan coffee',
    productType: 'Katalog Rell & Endcup Minimalis',
    filterCategory: 'Wallpaper',
    roomType: 'Katalog Komponen',
    kind: 'proyek',
    width: 960,
    height: 1280,
  },
  {
    id: 'proyek-37',
    ...projectPaths('vertical-blinds-putih-jendela-besar-01'),
    alt: 'Pemasangan vertical blinds warna putih bersih pada jendela kaca besar berbingkai hitam dan lantai marmer',
    productType: 'Vertical Blinds Putih Jendela Besar',
    filterCategory: 'Blinds',
    roomType: 'Ruko / Ruang Utama',
    location: 'Batam',
    kind: 'proyek',
    width: 1200,
    height: 1600,
    featured: true,
  },
  {
    id: 'proyek-38',
    ...projectPaths('roller-blinds-cokelat-rantai-01'),
    alt: 'Roller blinds warna cokelat hangat dua lajur dengan rantai tarikan samping putih yang rapi',
    productType: 'Roller Blinds Cokelat Chain System',
    filterCategory: 'Blinds',
    roomType: 'Ruang Kerja & Kamar',
    location: 'Batam',
    kind: 'proyek',
    width: 716,
    height: 932,
  },
  {
    id: 'proyek-39',
    ...projectPaths('roller-blinds-abu-ruang-kantor-01'),
    alt: 'Pemasangan roller blinds warna abu-abu pada empat jendela kaca ruang kantor modern',
    productType: 'Roller Blinds Abu-abu Ruang Kantor',
    filterCategory: 'Ruko/Kantor',
    roomType: 'Ruko / Kantor',
    location: 'Batam',
    kind: 'proyek',
    width: 720,
    height: 840,
  },
  {
    id: 'proyek-40',
    ...projectPaths('horizontal-blinds-cokelat-kayu-detail-01'),
    alt: 'Detail kemiringan bilah horizontal blinds warna cokelat motif kayu penahan sinar matahari',
    productType: 'Horizontal Blinds Cokelat Motif Kayu',
    filterCategory: 'Blinds',
    roomType: 'Ruang Kerja & Jendela',
    location: 'Batam',
    kind: 'proyek',
    width: 1080,
    height: 810,
  },
  {
    id: 'proyek-41',
    ...projectPaths('gorden-blackout-cokelat-tinggi-pintu-01'),
    alt: 'Gorden smokring blackout warna cokelat tinggi menutup pintu utama dan jendela ruang tamu',
    productType: 'Gorden Blackout Cokelat Pintu & Jendela',
    filterCategory: 'Gorden',
    roomType: 'Pintu Utama & Ruang Tamu',
    location: 'Batam',
    kind: 'proyek',
    width: 960,
    height: 1280,
  },
  {
    id: 'proyek-42',
    ...projectPaths('gorden-custom-krem-tertutup-kamar-02'),
    alt: 'Gorden custom plisket warna krem keemasan dengan boks pelmet putih tertutup penuh di kamar tidur',
    productType: 'Gorden Custom Box Pelmet Krem',
    filterCategory: 'Gorden',
    roomType: 'Kamar Tidur Utama',
    location: 'Batam',
    kind: 'proyek',
    width: 768,
    height: 960,
  },
  {
    id: 'proyek-43',
    ...projectPaths('gorden-minimalis-cokelat-muda-tinggi-01'),
    alt: 'Gorden minimalis plisket warna cokelat muda menjuntai tinggi dari plafon berpadu vitrase putih',
    productType: 'Gorden Plisket Cokelat Muda & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Ruang Tamu Plafon Tinggi',
    location: 'Batam',
    kind: 'proyek',
    width: 720,
    height: 900,
  },
  {
    id: 'proyek-44',
    ...projectPaths('gorden-minimalis-cokelat-terracotta-vitrase-01'),
    alt: 'Gorden smokring minimalis warna cokelat terracotta dengan vitrase putih dan sabuk tassel krem',
    productType: 'Gorden Smokring Terracotta & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Ruang Keluarga',
    location: 'Batam',
    kind: 'proyek',
    width: 1080,
    height: 1080,
  },
  {
    id: 'proyek-45',
    ...projectPaths('gorden-minimalis-cokelat-vitrase-ruang-tamu-03'),
    alt: 'Gorden smokring minimalis warna cokelat muda berpadu vitrase putih di ruang tamu keluarga',
    productType: 'Gorden Smokring Cokelat Muda & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Ruang Tamu',
    location: 'Batam',
    kind: 'proyek',
    width: 720,
    height: 714,
  },
  {
    id: 'proyek-46',
    ...projectPaths('gorden-minimalis-emas-smokring-01'),
    alt: 'Gorden smokring minimalis warna emas gold tertutup rapi dengan lipatan gelombang simetris',
    productType: 'Gorden Smokring Gold Minimalis',
    filterCategory: 'Gorden',
    roomType: 'Kamar Tidur / Ruang Tamu',
    location: 'Batam',
    kind: 'proyek',
    width: 828,
    height: 1029,
  },
  {
    id: 'proyek-47',
    ...projectPaths('gorden-minimalis-emas-vitrase-jendela-tinggi-01'),
    alt: 'Gorden smokring warna emas kombinasi vitrase putih plisket pada jendela tinggi di samping pintu',
    productType: 'Gorden Smokring Emas & Vitrase Jendela',
    filterCategory: 'Vitrase',
    roomType: 'Ruang Tamu',
    location: 'Batam',
    kind: 'proyek',
    width: 646,
    height: 810,
  },
  {
    id: 'proyek-48',
    ...projectPaths('gorden-minimalis-krem-lantai-kayu-01'),
    alt: 'Perpaduan gorden smokring warna krem muda dan vitrase putih bersih pada ruangan berlantai kayu',
    productType: 'Gorden Smokring Krem & Vitrase Putih',
    filterCategory: 'Vitrase',
    roomType: 'Kamar Tidur & Ruang Santai',
    location: 'Batam',
    kind: 'proyek',
    width: 576,
    height: 720,
  },
  {
    id: 'proyek-49',
    ...projectPaths('gorden-minimalis-silver-vitrase-jendela-01'),
    alt: 'Gorden smokring warna silver abu-abu berpadu vitrase putih motif bordir pada jendela kamar',
    productType: 'Gorden Smokring Silver & Vitrase Bordir',
    filterCategory: 'Vitrase',
    roomType: 'Kamar Tidur',
    location: 'Batam',
    kind: 'proyek',
    width: 609,
    height: 830,
  },
  {
    id: 'proyek-50',
    ...projectPaths('arsip-screenshot-fb-gorden-abu'),
    alt: 'Gorden smokring blackout warna abu-abu tua berpadu vitrase putih pada jendela kamar tidur ber-AC',
    productType: 'Gorden Blackout Abu-abu Tua & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Kamar Tidur Ber-AC',
    location: 'Batam',
    kind: 'proyek',
    width: 574,
    height: 760,
  },
  // Foto yang ditandai kind: 'ilustrasi' (wajib menampilkan badge "Ilustrasi" di UI)
  {
    id: 'ilustrasi-01',
    ...projectPaths('gorden-blackout-cokelat-plafon-led-01'),
    alt: 'Inspirasi gorden blackout cokelat penuh satu dinding dengan pencahayaan plafon drop ceiling LED hangat',
    productType: 'Gorden Blackout Full Wall Plafon LED',
    filterCategory: 'Gorden',
    roomType: 'Ruang Keluarga / Ballroom',
    kind: 'ilustrasi',
    width: 720,
    height: 960,
  },
  {
    id: 'ilustrasi-02',
    ...projectPaths('gorden-custom-taupe-vitrase-tangga-lampu-01'),
    alt: 'Inspirasi gorden custom gelombang warna taupe dengan vitrase putih dan lampu dinding di area tangga',
    productType: 'Gorden Custom Taupe & Vitrase Void',
    filterCategory: 'Vitrase',
    roomType: 'Area Void Tangga',
    kind: 'ilustrasi',
    width: 720,
    height: 907,
  },
  {
    id: 'ilustrasi-03',
    ...projectPaths('gorden-custom-cokelat-tua-wardrobe-kamar-01'),
    alt: 'Inspirasi gorden custom cokelat tua dengan vitrase putih di antara kabinet lemari wardrobe putih',
    productType: 'Gorden Custom Cokelat Tua & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Kamar Tidur / Walk-in Closet',
    kind: 'ilustrasi',
    width: 968,
    height: 1280,
  },
  {
    id: 'ilustrasi-04',
    ...projectPaths('gorden-minimalis-kuning-emas-vitrase-01'),
    alt: 'Inspirasi gorden smokring minimalis warna kuning keemasan (mustard gold) dengan vitrase putih bersih',
    productType: 'Gorden Smokring Kuning Emas & Vitrase',
    filterCategory: 'Gorden',
    roomType: 'Ruang Tamu Minimalis',
    kind: 'ilustrasi',
    width: 646,
    height: 860,
  },
  {
    id: 'ilustrasi-05',
    ...projectPaths('poster-promosi-gorden-spanyol-ilustrasi'),
    alt: 'Referensi desain gorden custom model Spanyol klasik mewah dengan poni gelombang bertumpuk',
    productType: 'Gorden Custom Model Spanyol Klasik',
    filterCategory: 'Gorden',
    roomType: 'Ruang Tamu Klasik',
    kind: 'ilustrasi',
    width: 1280,
    height: 853,
  },
] as const;

export function getFeaturedProjects(): readonly ProjectItem[] {
  return projects.filter((p) => p.featured);
}

/** Foto yang masuk di tanggal terbaru (ditandai "Terbaru" di galeri & beranda) */
export const latestDate = projects.reduce(
  (max, p) => (p.addedAt && p.addedAt > max ? p.addedAt : max),
  '',
);
export const latestProjects = projects.filter((p) => latestDate && p.addedAt === latestDate);

// ---------- Alamat halaman galeri ----------

/** Foto yang nama filenya tidak menggambarkan gordennya */
const SLUG_KHUSUS: Readonly<Record<string, string>> = {
  'proyek-50': 'gorden-blackout-abu-tua-vitrase-kamar-tidur',
  'ilustrasi-05': 'gorden-custom-model-spanyol-klasik',
};

/** id foto -> alamat halaman, mis. "proyek-05" -> "gorden-blackout-hitam-arang-vitrase-kamar-batam" */
const slugById: ReadonlyMap<string, string> = (() => {
  const used = new Set<string>();
  const map = new Map<string, string>();
  for (const p of projects) {
    const file = p.src.replace(/^.*\/|\.webp$/g, '');
    const base = `${SLUG_KHUSUS[p.id] ?? file.replace(/(-2611)?-\d{2}$/, '')}-batam`;
    let slug = base;
    for (let n = 2; used.has(slug); n++) slug = `${base}-${n}`;
    used.add(slug);
    map.set(p.id, slug);
  }
  return map;
})();

export function projectSlug(item: ProjectItem): string {
  return slugById.get(item.id)!;
}

export function projectPath(item: ProjectItem): string {
  return `/galeri/${projectSlug(item)}`;
}

const PRODUK_PENUH = [
  'vertical-blinds',
  'horizontal-blinds',
  'roller-blinds',
  'rell-besi',
  'gorden-blackout',
  'gorden-custom',
  'gorden-vitrase',
] as const;

/** Slug produk (src/data/products.ts) yang sesuai dengan foto ini */
export function projectProductSlug(item: ProjectItem): string {
  const slug = projectSlug(item);
  if (slug.startsWith('vitrase-')) return 'gorden-vitrase';
  return PRODUK_PENUH.find((p) => slug.startsWith(p)) ?? 'gorden-minimalis';
}

/** Foto pemasangan asli (bukan ilustrasi) untuk satu produk */
export function getProjectsByProduct(productSlug: string): readonly ProjectItem[] {
  return projects.filter((p) => p.kind === 'proyek' && projectProductSlug(p) === productSlug);
}
