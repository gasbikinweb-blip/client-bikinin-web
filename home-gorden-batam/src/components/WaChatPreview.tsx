// Pratinjau pesan yang tampil seperti layar chat WhatsApp (warna ikut mode terang/gelap).
// Dipakai WhatsAppBuilder (beranda) dan WaComposer (halaman produk, kategori, galeri, area, FAQ).
import Image from 'next/image';
import { siteConfig } from '@/lib/config';

export function WaChatPreview({
  message,
  className = '',
}: {
  message: string;
  className?: string;
}) {
  return (
    <figure
      aria-label="Pratinjau pesan WhatsApp"
      className={`overflow-hidden rounded-2xl border border-line shadow-sm ${className}`}
    >
      {/* Header chat */}
      <div className="flex items-center gap-3 bg-wa-header px-4 py-2.5 text-wa-header-ink">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5 shrink-0 opacity-90"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
        <Image
          src="/brand/logo.webp"
          alt=""
          width={40}
          height={40}
          className="size-9 shrink-0 rounded-full bg-white object-contain"
        />
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm font-semibold">{siteConfig.name}</p>
          <p className="truncate text-xs">{siteConfig.waDisplay} · Pratinjau pesan</p>
        </div>
      </div>

      {/* Area chat */}
      <div className="bg-wa-chat px-3 py-4 sm:px-5">
        <p className="mx-auto w-fit rounded-md bg-wa-chip px-2.5 py-1 text-[11px] font-medium text-wa-meta shadow-sm">
          Hari ini
        </p>
        <div className="relative mt-3 mr-1 ml-auto w-fit max-w-[92%] rounded-lg rounded-tr-none bg-wa-bubble px-3 pt-2 pb-1.5 text-wa-bubble-ink shadow-sm">
          {/* Ekor gelembung */}
          <span
            aria-hidden="true"
            className="absolute top-0 -right-2 size-0 border-t-[10px] border-r-[10px] border-t-wa-bubble border-r-transparent"
          />
          <p
            aria-live="polite"
            className="font-sans text-sm leading-relaxed [overflow-wrap:anywhere] whitespace-pre-line sm:text-[15px]"
          >
            {message}
          </p>
          <p className="mt-1 flex items-center justify-end gap-1 text-[11px] text-wa-meta">
            <span>Pesan siap dikirim</span>
            <svg aria-hidden="true" viewBox="0 0 18 18" className="size-3.5 fill-[#53bdeb]">
              <path d="M17.39 3.83a.75.75 0 0 0-1.06.04l-6.9 7.5-1.1-1.2a.75.75 0 1 0-1.1 1.02l1.65 1.8a.75.75 0 0 0 1.1 0l7.45-8.1a.75.75 0 0 0-.04-1.06ZM12.39 3.83a.75.75 0 0 0-1.06.04l-6.9 7.5L2.04 8.7a.75.75 0 1 0-1.08 1.04l2.95 3.05a.75.75 0 0 0 1.09-.01l7.45-8.1a.75.75 0 0 0-.06-1.06Z" />
            </svg>
          </p>
        </div>
      </div>

      <figcaption className="bg-wa-chip px-4 py-2 text-center text-[11px] text-wa-meta">
        Tidak ada data yang disimpan di server
      </figcaption>
    </figure>
  );
}
