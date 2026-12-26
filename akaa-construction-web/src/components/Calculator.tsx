'use client';

// Kalkulator sederhana di halaman panduan: jumlah bata dinding & volume beton. Dihitung di browser, tidak dikirim.
import { useId, useState } from 'react';
import { buildWhatsAppLink } from '@/lib/whatsapp';

type Field = { key: string; label: string; unit: string; initial: string; max: number };

const config: Record<'bata' | 'beton', { title: string; fields: readonly Field[] }> = {
  bata: {
    title: 'Hitung kebutuhan bata',
    fields: [
      { key: 'p', label: 'Panjang dinding', unit: 'm', initial: '6', max: 1000 },
      { key: 't', label: 'Tinggi dinding', unit: 'm', initial: '3', max: 50 },
      { key: 'b', label: 'Luas pintu & jendela', unit: 'm²', initial: '1,89', max: 50000 },
    ],
  },
  beton: {
    title: 'Hitung volume beton',
    fields: [
      { key: 'p', label: 'Panjang', unit: 'm', initial: '8', max: 1000 },
      { key: 't', label: 'Lebar', unit: 'm', initial: '5', max: 1000 },
      { key: 'b', label: 'Tebal', unit: 'cm', initial: '12', max: 200 },
    ],
  },
};

/** Terima koma atau titik desimal; NaN bila bukan angka biasa */
const parse = (s: string) =>
  /^\d+([.,]\d+)?$/.test(s.trim()) ? Number(s.trim().replace(',', '.')) : NaN;
const fmt = (n: number, d = 2) => n.toLocaleString('id-ID', { maximumFractionDigits: d });

const BATA_M2 = 0.24 * 0.1; // bata 22 x 8 cm + spesi 2 cm

export function Calculator({ type }: { type: 'bata' | 'beton' }) {
  const id = useId();
  const { title, fields } = config[type];
  const [v, setV] = useState<Record<string, string>>(
    Object.fromEntries(fields.map((f) => [f.key, f.initial])),
  );
  const n = fields.map((f) => parse(v[f.key] ?? ''));
  const wrong = fields.map((f, i) => {
    const x = n[i]!;
    const min0 = type === 'bata' && f.key === 'b';
    return !(x <= f.max && (min0 ? x >= 0 : x > 0));
  });
  const [p = 0, t = 0, b = 0] = n;

  let main = '';
  let detail = '';
  let message = '';
  let error = wrong.some(Boolean) ? 'Isi dengan angka, misalnya 6 atau 2,5.' : '';
  if (!error && type === 'bata') {
    const area = p * t - b;
    if (area <= 0) error = 'Luas pintu dan jendela melebihi luas dinding.';
    else {
      const base = Math.ceil(area / BATA_M2 - 1e-9);
      const total = Math.ceil(base * 1.05 - 1e-9);
      main = `${fmt(total, 0)} bata`;
      detail = `Dinding bersih ${fmt(area)} m², butuh ${fmt(base, 0)} bata ditambah cadangan 5%.`;
      message = `Halo AKAA Construction, saya butuh sekitar ${fmt(total, 0)} bata merah jumbo untuk dinding ${fmt(area)} m². Boleh info harga dan ongkos kirimnya?`;
    }
  } else if (!error) {
    const vol = (p * t * b) / 100;
    main = `${fmt(vol)} m³`;
    detail = `Dengan cadangan 5% menjadi ${fmt(vol * 1.05)} m³. Balok belum termasuk.`;
    message = `Halo AKAA Construction, saya butuh beton readymix sekitar ${fmt(vol * 1.05)} m³ (luas ${fmt(p * t)} m², tebal ${fmt(b)} cm). Boleh info harganya?`;
  }

  return (
    <section
      aria-labelledby={`${id}-judul`}
      className="mt-10 rounded-3xl border border-line bg-surface-2/50 p-4 sm:p-8"
    >
      <h2 id={`${id}-judul`} className="font-display text-2xl font-extrabold uppercase">
        {title}
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {fields.map((f, i) => (
          <div key={f.key} className="flex min-w-0 flex-col justify-end">
            <label htmlFor={`${id}-${f.key}`} className="text-sm font-semibold">
              {f.label} ({f.unit})
            </label>
            <input
              id={`${id}-${f.key}`}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              maxLength={8}
              value={v[f.key]}
              onChange={(e) => setV((o) => ({ ...o, [f.key]: e.target.value }))}
              aria-invalid={wrong[i] || undefined}
              aria-describedby={error ? `${id}-pesan` : undefined}
              className="mt-2 min-h-12 w-full min-w-0 rounded-md border border-line bg-surface px-4 text-lg outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/40 aria-invalid:border-red-600"
            />
          </div>
        ))}
      </div>
      <div aria-live="polite" className="mt-6 border-t border-line pt-6">
        {error ? (
          <p id={`${id}-pesan`} className="font-semibold">
            {error}
          </p>
        ) : (
          <>
            <p className="font-display text-4xl font-black [overflow-wrap:anywhere]">{main}</p>
            <p className="mt-2 leading-relaxed text-muted">{detail}</p>
            <a
              href={buildWhatsAppLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-12 items-center justify-center rounded-md bg-wa px-5 py-2 text-center font-bold text-white hover:brightness-110"
            >
              Tanya harga dengan hasil ini<span className="sr-only"> (tab baru)</span>
            </a>
          </>
        )}
      </div>
    </section>
  );
}
