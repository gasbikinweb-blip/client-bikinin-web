import Image from 'next/image';
import Link from 'next/link';
import { getAllProducts } from '@/data/products';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';
import {
  ChevronIcon,
  ExternalIcon,
  GridIcon,
  QuestionIcon,
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  ThreadsIcon,
  WhatsAppIcon,
} from './icons';
import { navLinks } from './nav-links';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

export function Footer() {
  const featuredProducts = getAllProducts().slice(0, 6);

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/brand/logo.webp"
              alt={`Logo ${siteConfig.name}`}
              width={44}
              height={44}
              className="rounded-full ring-1 ring-accent/40"
            />
            <div>
              <p className="font-serif text-2xl leading-none">{siteConfig.name}</p>
              <p className="mt-1 text-xs text-accent">{siteConfig.legalOrLogoName}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">{siteConfig.tagline}.</p>
          <p className="mt-3 text-xs text-muted">
            Gratis survei, pengukuran, dan konsultasi bahan ke seluruh area Batam.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-xl">Navigasi Halaman</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group/link inline-flex items-center gap-2 transition-colors hover:text-accent-strong"
                >
                  <ChevronIcon className="size-3.5 shrink-0 text-accent transition-transform group-hover/link:translate-x-0.5" />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-xl">Produk &amp; Layanan</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {featuredProducts.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/produk/${p.slug}`}
                  className="group/link inline-flex items-center gap-2 transition-colors hover:text-accent-strong"
                >
                  <ChevronIcon className="size-3.5 shrink-0 text-accent transition-transform group-hover/link:translate-x-0.5" />
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/produk"
                className="inline-flex items-center gap-2 font-medium text-accent hover:text-accent-strong"
              >
                <GridIcon className="size-4 shrink-0" />
                Lihat Semua Katalog
              </Link>
            </li>
            <li>
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 transition-colors hover:text-accent-strong"
              >
                <QuestionIcon className="size-4 shrink-0 text-accent" />
                Pertanyaan Umum (FAQ)
              </Link>
            </li>
            <li>
              <Link
                href="/area"
                className="inline-flex items-center gap-2 transition-colors hover:text-accent-strong"
              >
                <MapPinIcon className="size-4 shrink-0 text-accent" />
                Area Layanan se-Batam
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-xl">Kontak &amp; Alamat</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li>
              <a
                href={buildWhatsAppLink(generalMessage)}
                {...external}
                className="inline-flex items-center gap-2.5 font-medium text-foreground transition-colors hover:text-accent-strong"
              >
                <WhatsAppIcon className="size-4 shrink-0 text-accent" />
                WhatsApp: {siteConfig.waDisplay}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.instagram}
                {...external}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-accent-strong"
              >
                <InstagramIcon className="size-4 shrink-0 text-accent" />
                Instagram: @{siteConfig.instagramHandle}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.threads}
                {...external}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-accent-strong"
              >
                <ThreadsIcon className="size-4 shrink-0 text-accent" />
                Threads: @{siteConfig.threadsHandle}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.facebook}
                {...external}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-accent-strong"
              >
                <FacebookIcon className="size-4 shrink-0 text-accent" />
                Facebook: {siteConfig.facebookName}
              </a>
            </li>
            <li className="flex gap-2.5 pt-1 leading-relaxed">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{siteConfig.address}</span>
            </li>
            <li>
              <a
                href={siteConfig.mapsUrl}
                {...external}
                className="inline-flex items-center gap-1.5 pl-6.5 text-xs text-accent underline underline-offset-4 hover:text-accent-strong"
              >
                Buka Lokasi di Google Maps
                <ExternalIcon />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} ({siteConfig.legalOrLogoName}). Seluruh
            area Batam.
          </p>
          <p>Semua survei, penawaran, dan pemesanan dilayani langsung melalui WhatsApp.</p>
        </div>
      </div>
    </footer>
  );
}
