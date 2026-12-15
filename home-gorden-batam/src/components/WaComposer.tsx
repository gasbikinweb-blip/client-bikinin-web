'use client';

// Susun pertanyaan WhatsApp: pilih topik + isian opsional, lihat pratinjau ala chat WA, lalu kirim.
// Bukan <form>: tidak ada data yang dikirim atau disimpan selain membuka tautan WhatsApp resmi.
import { useId, useState } from 'react';
import { WaChatPreview } from './WaChatPreview';
import { WhatsAppIcon } from './icons';
import { batamAreas } from '@/data/site';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, sanitizeText, type WaTopic } from '@/lib/whatsapp';

type Props = {
  /** id anchor, mis. tombol "Minta Survei" → #tanya */
  id?: string;
  title?: string;
  /** Kalimat pembuka setelah "Halo <nama toko>," */
  intro: string;
  topics: readonly WaTopic[];
  /** Link halaman yang ikut di akhir pesan (opsional) */
  link?: string;
  /** Kawasan sudah pasti (halaman area): pilihan kawasan tidak ditampilkan */
  area?: string;
  className?: string;
};

const field =
  'min-h-11 w-full min-w-0 rounded-xl border border-line bg-background px-3.5 text-base text-foreground transition-colors placeholder:text-muted focus:border-accent sm:text-sm';

export function WaComposer({
  id = 'tanya',
  title = 'Mau tanya apa?',
  intro,
  topics,
  link,
  area,
  className = '',
}: Props) {
  const uid = useId();
  const [topicId, setTopicId] = useState(topics[0]?.id);
  const [areaRaw, setAreaRaw] = useState('');
  const [noteRaw, setNoteRaw] = useState('');

  const topic = topics.find((t) => t.id === topicId) ?? topics[0];
  const safeArea = area ?? batamAreas.find((a) => a === areaRaw);
  const note = sanitizeText(noteRaw, 120);

  const details = [safeArea && `Lokasi: ${safeArea}`, note && `Catatan: ${note}`].filter(Boolean);
  const message = [
    `Halo ${siteConfig.name}, ${intro}${topic ? ` ${topic.ask}` : ''}`,
    details.length > 0 && details.join('\n'),
    link,
  ]
    .filter(Boolean)
    .join('\n\n');

  return (
    <section
      id={id}
      aria-labelledby={`${uid}-judul`}
      className={`min-w-0 scroll-mt-24 rounded-3xl border border-line bg-surface p-4 sm:p-6 ${className}`}
    >
      <h2 id={`${uid}-judul`} className="font-serif text-2xl font-semibold">
        {title}
      </h2>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Topik pertanyaan">
        {topics.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={t.id === topic?.id}
            onClick={() => setTopicId(t.id)}
            className="min-h-11 cursor-pointer rounded-full border border-line bg-background px-4 py-2 text-left text-sm font-medium transition-colors hover:border-accent aria-pressed:border-accent-strong aria-pressed:bg-accent-strong aria-pressed:text-background"
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3">
        {!area && (
          <label className="min-w-0">
            <span className="mb-1.5 block text-xs font-semibold text-muted">
              Kawasan Anda (opsional)
            </span>
            <select
              value={areaRaw}
              onChange={(e) => setAreaRaw(e.target.value)}
              className={`${field} truncate`}
            >
              <option value="">Pilih kawasan di Batam</option>
              {batamAreas.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="min-w-0">
          <span className="mb-1.5 block text-xs font-semibold text-muted">
            Ukuran, warna, atau catatan (opsional)
          </span>
          <input
            type="text"
            value={noteRaw}
            onChange={(e) => setNoteRaw(e.target.value)}
            placeholder="Contoh: 2 jendela, warna krem"
            maxLength={120}
            autoComplete="off"
            className={field}
          />
        </label>
      </div>

      <WaChatPreview message={message} className="mt-5" />

      <a
        href={buildWhatsAppLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-accent-strong px-5 py-3 text-center text-sm font-semibold text-background transition-opacity hover:opacity-90"
      >
        <WhatsAppIcon className="size-5 shrink-0" />
        Kirim ke WhatsApp
        <span className="sr-only"> (membuka tab baru)</span>
      </a>
      <p className="mt-3 text-center text-xs leading-relaxed text-muted">
        Pesan masih bisa diubah di WhatsApp sebelum dikirim.
      </p>
    </section>
  );
}
