'use client';

// Tombol "Pakai lokasi saya sekarang": minta izin lokasi browser, hasilnya jadi link Google Maps di pesan WhatsApp.
// Titiknya tidak disimpan atau dikirim ke mana pun selain ke pesan yang dikirim pengunjung sendiri.
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationCrosshairs, faLocationDot, faSpinner } from '@fortawesome/free-solid-svg-icons';
import { CloseIcon } from './icons';

/** Ketelitian dalam meter */
export type Titik = { lat: number; lng: number; akurasi: number };

export const linkTitik = (t: Titik) => `https://www.google.com/maps?q=${t.lat.toFixed(6)},${t.lng.toFixed(6)}`;

// Di atas ini biasanya laptop atau GPS mati: titiknya bisa meleset jauh
const KURANG_TEPAT = 200;

const jarak = (m: number) => (m < 1000 ? `${Math.max(1, Math.round(m))} m` : `${(m / 1000).toLocaleString('id-ID', { maximumFractionDigits: 1 })} km`);

const gagal = (kode: number) =>
  kode === 1
    ? 'Izin lokasi belum diberikan. Izinkan lokasi di browser lalu coba lagi, atau ketik alamatnya di atas.'
    : 'Lokasi belum terbaca. Nyalakan GPS lalu coba lagi, atau ketik alamatnya di atas.';

export function TombolLokasi({ titik, onChange }: { titik: Titik | null; onChange: (t: Titik | null) => void }) {
  const [mencari, setMencari] = useState(false);
  const [galat, setGalat] = useState('');

  const cari = () => {
    setGalat('');
    if (!('geolocation' in navigator)) {
      setGalat(gagal(2));
      return;
    }
    setMencari(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setMencari(false);
        onChange({ lat: coords.latitude, lng: coords.longitude, akurasi: coords.accuracy });
      },
      (e) => {
        setMencari(false);
        setGalat(gagal(e.code));
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 },
    );
  };

  return (
    <div className="min-w-0 font-normal">
      {titik ? (
        <div className="flex items-start gap-3 rounded-xl border border-accent bg-surface py-2 pr-1.5 pl-3.5">
          <FontAwesomeIcon icon={faLocationDot} className="mt-2.5 size-4 shrink-0 text-accent" />
          <p className="min-w-0 flex-1 py-1.5 text-sm leading-snug [overflow-wrap:anywhere]">
            <span className="font-semibold">Lokasi Anda masuk ke pesan.</span>{' '}
            <a href={linkTitik(titik)} target="_blank" rel="noopener noreferrer" className="inline-block underline underline-offset-4">
              Cek di peta<span className="sr-only"> (tab baru)</span>
            </a>
            <span className="mt-0.5 block text-xs text-muted">
              {titik.akurasi > KURANG_TEPAT
                ? `Titiknya bisa meleset sekitar ${jarak(titik.akurasi)}. Tulis juga alamatnya di atas.`
                : `Ketelitian sekitar ${jarak(titik.akurasi)}.`}
            </span>
          </p>
          <button type="button" onClick={() => onChange(null)} aria-label="Hapus lokasi saya dari pesan" className="grid size-10 shrink-0 place-items-center rounded-full transition hover:bg-surface-2">
            <CloseIcon className="size-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={cari}
          disabled={mencari}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-dashed border-accent bg-surface px-4 py-2 text-sm leading-tight font-medium transition hover:border-solid hover:bg-surface-2 disabled:cursor-wait"
        >
          <FontAwesomeIcon icon={mencari ? faSpinner : faLocationCrosshairs} className={`size-4 shrink-0 text-accent ${mencari ? 'motion-safe:animate-spin' : ''}`} />
          <span className="min-w-0">{mencari ? 'Mencari lokasi Anda' : 'Pakai lokasi saya sekarang'}</span>
        </button>
      )}
      <p role="status" className="text-xs leading-relaxed text-muted">
        {galat ? <span className="mt-2 block text-foreground">{galat}</span> : !titik && <span className="mt-2 block">Tekan saat Anda berada di tempat pemasangan.</span>}
      </p>
    </div>
  );
}
