'use client';

import Link from 'next/link';
import { useState } from 'react';

export interface Kawasan {
  name: string;
  areaName: string;
  href: string;
}

const normal = (t: string) =>
  t
    .toLowerCase()
    .replace(/\bsungai\b/g, 'sei')
    .replace(/\b(tg|tj)\b\.?/g, 'tanjung')
    .replace(/\bcent(er|re)\b/g, 'centre')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/** Ketik nama kawasan, langsung ketemu halaman wilayahnya */
export function KawasanFinder({ items }: { items: readonly Kawasan[] }) {
  const [text, setText] = useState('');
  const q = normal(text);
  const found = q ? items.filter((k) => normal(`${k.name} ${k.areaName}`).includes(q)) : [];

  return (
    <div className="mt-10 max-w-2xl rounded-3xl border border-line bg-surface p-5 sm:p-7">
      <label htmlFor="cari-kawasan" className="font-serif text-2xl font-semibold">
        Rumah Anda di kawasan mana?
      </label>
      <input
        id="cari-kawasan"
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tiban, Nagoya, Tembesi"
        autoComplete="off"
        className="mt-4 min-h-12 w-full min-w-0 rounded-xl border border-line bg-page px-4 text-base"
      />
      <div aria-live="polite">
        {q && found.length === 0 && (
          <p className="mt-4 text-sm text-muted">
            Nama itu belum ada di daftar. Kami melayani seluruh Batam, jadi pilih kecamatan terdekat
            di bawah.
          </p>
        )}
        {found.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {found.slice(0, 12).map((k) => (
              <li key={`${k.href}-${k.name}`}>
                <Link
                  href={k.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent-strong"
                >
                  {k.name === k.areaName ? `Kec. ${k.name}` : `${k.name}, Kec. ${k.areaName}`}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
