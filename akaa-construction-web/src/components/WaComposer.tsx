'use client';

// Pratinjau pesan WhatsApp: pilih topik, isi catatan opsional, lihat persis pesan (beserta kartu link) yang akan dikirim.
// Dipakai di modal proyek dan di pop-up global (WaDialog). Tidak ada data yang disimpan/dikirim ke server.
import { useState } from 'react';
import Image from 'next/image';
import { LinkIcon, WhatsAppIcon } from './icons';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, composeMessage, type WaAsk } from '@/lib/whatsapp';

const input =
  'min-h-11 w-full min-w-0 rounded-md border border-line bg-background px-3 text-base placeholder:text-muted focus:border-foreground sm:text-sm';

export function WaComposer({ ask }: { ask: WaAsk }) {
  const [topic, setTopic] = useState(0);
  const [place, setPlace] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const body = composeMessage(ask, { topic, place, note });
  const { card } = ask;

  const copy = async () => {
    if (!card) return;
    try {
      await navigator.clipboard.writeText(card.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Browser tanpa izin clipboard: link tetap bisa disalin manual dari pratinjau
    }
  };

  return (
    // Panah keyboard saat mengetik tidak boleh ikut menggeser foto di modal proyek
    <div onKeyDown={(e) => e.key.startsWith('Arrow') && e.stopPropagation()}>
      <fieldset>
        <legend className="text-sm font-bold">Mau tanya apa?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {ask.topics.map((t, i) => (
            <button
              key={t.label}
              type="button"
              aria-pressed={i === topic}
              onClick={() => setTopic(i)}
              className="min-h-11 rounded-full border border-line px-4 text-sm font-semibold transition hover:border-foreground aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink"
            >
              {t.label}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mt-3 grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
        <input
          value={place}
          onChange={(e) => setPlace(e.target.value)}
          maxLength={80}
          aria-label="Lokasi Anda (opsional)"
          placeholder="Lokasi (opsional)"
          className={input}
        />
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={200}
          aria-label="Catatan (opsional)"
          placeholder="Catatan (opsional)"
          className={input}
        />
      </div>

      {/* Layar chat: warnanya mengikuti WhatsApp, sama di mode terang & gelap */}
      <div className="mt-4 overflow-hidden rounded-xl border border-line">
        <div className="flex items-center gap-3 bg-[#075e54] px-3 py-2.5 text-white">
          <Image
            src="/apple-touch-icon.png"
            alt=""
            width={40}
            height={40}
            className="size-10 shrink-0 rounded-full bg-white"
          />
          <p className="min-w-0 text-sm leading-tight [overflow-wrap:anywhere]">
            <span className="block font-bold">{siteConfig.name}</span>
            <span className="block text-xs text-white/80">{siteConfig.waDisplay}</span>
          </p>
        </div>
        <div className="bg-[#ece5dd] p-3">
          <div className="ml-auto w-fit max-w-[22rem] rounded-xl rounded-tr-none bg-[#dcf8c6] p-1 text-sm leading-relaxed text-[#111b21] shadow-sm">
            {card && (
              <div className="overflow-hidden rounded-lg bg-[#cfe9ba]">
                <Image
                  src={card.image}
                  alt=""
                  width={1200}
                  height={630}
                  className="aspect-[1200/630] w-full object-cover"
                />
                <div className="px-2.5 py-2 text-[13px] leading-snug">
                  <p className="line-clamp-2 font-bold">{card.title}</p>
                  <p className="mt-0.5 line-clamp-2 text-[#3b4a54]">{card.text}</p>
                  <p className="mt-0.5 text-xs text-[#3b4a54]">{new URL(card.url).host}</p>
                </div>
              </div>
            )}
            <p
              aria-live="polite"
              className="px-2 pt-1.5 [overflow-wrap:anywhere] whitespace-pre-line"
            >
              {body}
              {card && (
                <>
                  {'\n\n'}
                  <span className="text-[#0b5f86]">{card.url}</span>
                </>
              )}
            </p>
            <svg
              viewBox="0 0 18 10"
              className="mr-2 mb-1 ml-auto h-2.5 w-4"
              fill="none"
              stroke="#2b8fbd"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m1 5.5 3 3 6.5-7M8 8l.8.5 6.7-7" />
            </svg>
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs text-muted">
        Pesan masih bisa diubah di WhatsApp. Data tidak disimpan di website.
      </p>
      {/* Menempel di bawah supaya tombol kirim selalu terlihat tanpa menggulir */}
      <div className="sticky bottom-0 mt-1 flex flex-wrap gap-2 bg-surface py-3">
        <a
          href={buildWhatsAppLink(card ? `${body}\n\n${card.url}` : body)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md bg-wa px-3 font-bold whitespace-nowrap text-white hover:brightness-110"
        >
          <WhatsAppIcon className="size-5 shrink-0" /> Kirim via WhatsApp
          <span className="sr-only"> (tab baru)</span>
        </a>
        {card && (
          <button
            type="button"
            onClick={copy}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-line px-3 font-semibold whitespace-nowrap hover:border-foreground max-[359px]:flex-1"
          >
            <LinkIcon className="size-5 shrink-0" /> {copied ? 'Link disalin' : 'Salin link'}
          </button>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {copied ? 'Link disalin' : ''}
      </p>
    </div>
  );
}
