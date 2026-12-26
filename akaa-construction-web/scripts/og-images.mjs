// Gambar pratinjau link (WhatsApp/medsos) 1200x630 JPG per proyek & layanan, dengan logo AKAA.
// WebP dengan rasio bebas sering terpotong atau tidak muncul di WhatsApp, jadi dibuatkan khusus.
// Jalankan: npm run og-images (butuh Node 22.18+ karena membaca src/data/*.ts langsung). Ulangi bila data proyek berubah.
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { projects, workTypeLabel } from '../src/data/projects.ts';
import { servicePages } from '../src/data/servicePages.ts';
import { services } from '../src/data/services.ts';
import { areas } from '../src/data/areas.ts';
import { guides } from '../src/data/guides.ts';
import { specialties } from '../src/data/specialties.ts';

const W = 1200;
const H = 630;
const PANEL = 540;
// Potong logo & stempel bawaan foto (bagian atas/bawah) agar tidak tampil setengah
const CROP = {};
for (const p of projects)
  if (p.slug === 'sn-house-rancamaya') CROP[p.cover.src] = { top: 0.22, bottom: 0.28 };
// Sampul layanan yang paling mewakili; sisanya memakai proyek pertama
const SERVICE_COVER = {
  'custom-interior': 'interior-apartemen',
  renovasi: 'renovasi-harvest-city',
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const FONT = `font-family="Arial, Helvetica, sans-serif"`;

// Pecah judul per kata; lebar huruf tebal kapital diperkirakan 0.72 x ukuran font
function wrap(text, size, max) {
  const lines = [];
  for (const word of text.split(' ')) {
    const last = lines.at(-1);
    if (last && (last.length + 1 + word.length) * size * 0.72 <= max)
      lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

const logo = await sharp('public/brand/logo.png')
  .resize({ width: 220 })
  .negate({ alpha: false })
  .png()
  .toBuffer();

async function card(photo, title, sub, out) {
  let size = 56;
  let lines = wrap(title.toUpperCase(), size, PANEL - 110);
  while (
    size > 30 &&
    (lines.length > 4 || lines.some((l) => l.length * size * 0.72 > PANEL - 110))
  ) {
    size -= 2;
    lines = wrap(title.toUpperCase(), size, PANEL - 110);
  }
  const lh = size * 1.08;
  const y0 = 500 - (lines.length - 1) * lh;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect width="${PANEL}" height="${H}" fill="#17181a"/><rect x="${PANEL}" width="8" height="${H}" fill="#f2b705"/>
    ${lines.map((l, i) => `<text x="56" y="${y0 + i * lh}" ${FONT} font-weight="900" font-size="${size}" fill="#fff">${esc(l)}</text>`).join('')}
    <text x="56" y="562" ${FONT} font-weight="700" font-size="25" fill="#f5c534">${esc(sub)}</text></svg>`;
  let src = sharp(`public${photo}`);
  const crop = CROP[photo];
  if (crop) {
    const { width, height } = await src.metadata();
    const top = Math.round(height * crop.top);
    src = src.extract({
      left: 0,
      top,
      width,
      height: Math.round(height * (1 - crop.bottom)) - top,
    });
  }
  const right = await src.resize({ width: W - PANEL, height: H, fit: 'cover' }).toBuffer();
  await sharp({ create: { width: W, height: H, channels: 3, background: '#17181a' } })
    .composite([
      { input: right, left: PANEL, top: 0 },
      { input: Buffer.from(svg), left: 0, top: 0 },
      { input: logo, left: 56, top: 56 },
    ])
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(out);
}

await mkdir('public/og/proyek', { recursive: true });
for (const d of ['layanan', 'area', 'panduan']) await mkdir(`public/og/${d}`, { recursive: true });
for (const p of projects)
  await card(
    p.cover.src,
    p.name,
    `${workTypeLabel[p.workType]} · ${p.location ?? 'Jabodetabek'}`,
    `public/og/proyek/${p.slug}.jpg`,
  );
for (const s of servicePages) {
  const cover = (
    projects.find((p) => p.slug === SERVICE_COVER[s.slug]) ??
    projects.find((p) => p.workType === s.workType)
  )?.cover;
  const name = services.find((x) => x.id === s.serviceId)?.name ?? s.keyword;
  if (cover)
    await card(
      cover.src,
      name,
      'Free konsultasi & survei lokasi',
      `public/og/layanan/${s.slug}.jpg`,
    );
}
for (const s of specialties)
  await card(s.image, s.name, 'Free konsultasi & survei lokasi', `public/og/layanan/${s.slug}.jpg`);
for (const a of areas) {
  const p = projects.find((x) => x.location && a.match.some((m) => x.location.includes(m)));
  await card(
    (p ?? projects[0]).cover.src,
    a.name,
    'Bangun rumah, renovasi, interior',
    `public/og/area/${a.slug}.jpg`,
  );
}
for (const g of guides)
  await card(g.image, g.title, 'Panduan AKAA Construction', `public/og/panduan/${g.slug}.jpg`);
console.log(`${projects.length} proyek, ${servicePages.length} layanan`);
