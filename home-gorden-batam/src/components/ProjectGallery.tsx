'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  latestDate,
  type ProjectFilterCategory,
  type ProjectItem,
  projectPath,
  projects,
} from '@/data/projects';
import { ArrowIcon } from './icons';
import { VideoShowcaseCarousel } from './VideoShowcaseCarousel';

const FILTER_OPTIONS: readonly ('Semua' | ProjectFilterCategory)[] = [
  'Semua',
  'Gorden',
  'Vitrase',
  'Blinds',
  'Wallpaper',
  'Ruko/Kantor',
] as const;

const INITIAL_PHOTO_COUNT = 12;

export function ProjectGallery() {
  const [activeFilter, setActiveFilter] = useState<'Semua' | ProjectFilterCategory>('Semua');
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const filteredProjects: readonly ProjectItem[] =
    activeFilter === 'Semua'
      ? projects
      : projects.filter((item) => item.filterCategory === activeFilter);

  const displayedProjects =
    showAllPhotos || activeFilter !== 'Semua'
      ? filteredProjects
      : filteredProjects.slice(0, INITIAL_PHOTO_COUNT);

  return (
    <div className="space-y-24">
      {/* Bagian 1: Filter Kategori Terpusat & Grid Foto Portofolio Sejajar Rapi */}
      <section aria-labelledby="judul-portofolio">
        <div className="flex flex-col items-center text-center">
          {/* Filter Kategori Terpusat Satu Baris Rapi */}
          <div
            role="toolbar"
            aria-label="Filter kategori portofolio"
            className="-mx-4 flex max-w-full gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {FILTER_OPTIONS.map((category) => {
              const isSelected = activeFilter === category;
              const count =
                category === 'Semua'
                  ? projects.length
                  : projects.filter((p) => p.filterCategory === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveFilter(category);
                  }}
                  aria-pressed={isSelected}
                  className={`shrink-0 cursor-pointer rounded-full border px-5 py-2 text-xs font-semibold whitespace-nowrap transition-all duration-300 sm:text-sm ${
                    isSelected
                      ? 'border-accent bg-accent text-background shadow-md shadow-accent/20'
                      : 'border-line bg-surface text-muted hover:border-accent/50 hover:text-foreground'
                  }`}
                >
                  {category} <sup className="ml-0.5 text-[10px] opacity-75">{count}</sup>
                </button>
              );
            })}
          </div>

          <p className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-xs text-muted">
            <span>
              Menampilkan{' '}
              <strong className="font-semibold text-foreground">{filteredProjects.length}</strong>{' '}
              dokumentasi foto • Klik kartu untuk memperbesar.
            </span>
            <span className="inline-flex items-center gap-1">
              <span>Referensi desain ditandai</span>
              <span className="inline-block rounded-full bg-navy px-2 py-0.5 text-[10px] font-semibold tracking-wider text-white uppercase">
                Ilustrasi
              </span>
            </span>
          </p>
        </div>

        {/* Grid Foto SEJAJAR RAPI (tanpa offset naik-turun, responsif di zoom 120%) */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {displayedProjects.map((item) => {
            const isIllustration = item.kind === 'ilustrasi';
            return (
              <article
                key={item.id}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-3 shadow-sm transition-all duration-300 hover:border-accent/50 hover:shadow-xl"
              >
                <Link
                  href={projectPath(item)}
                  aria-label={`Lihat detail proyek ${item.productType} - ${item.roomType}`}
                  className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-2xl bg-surface-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Image
                    src={item.thumbSrc}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/35 opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                  {/* 2 Frosted Glass Pills di Kiri Atas (Truncate rapi supaya tidak pecah di zoom 120%) */}
                  <div className="absolute top-3 left-3 right-3 flex items-center gap-1.5 overflow-hidden">
                    {item.addedAt === latestDate && (
                      <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#5c4011] uppercase shadow-sm">
                        Terbaru
                      </span>
                    )}
                    <span className="shrink-0 rounded-full border border-white/30 bg-black/50 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase backdrop-blur-md">
                      {item.filterCategory}
                    </span>
                    {isIllustration ? (
                      <span className="shrink-0 rounded-full bg-navy/95 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase shadow-sm backdrop-blur-md">
                        Ilustrasi
                      </span>
                    ) : (
                      <span className="truncate rounded-full border border-white/30 bg-black/50 px-2.5 py-1 text-[10px] font-medium tracking-wider text-white uppercase backdrop-blur-md">
                        {item.roomType}
                      </span>
                    )}
                  </div>

                  {/* Lingkaran "Lihat" di Tengah saat Hover */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="grid size-14 scale-90 place-items-center rounded-full border border-white/35 bg-black/70 text-xs font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                      Detail
                    </span>
                  </div>
                </Link>

                {/* Caption Sejajar Rapi di Bawah Gambar */}
                <div className=" flex flex-1 flex-col justify-between px-2 pt-4 pb-1">
                  <div>
                    <h4 className="line-clamp-1 font-serif text-xl font-semibold text-foreground transition-colors group-hover:text-accent">
                      <Link href={projectPath(item)}>{item.productType}</Link>
                    </h4>
                    <p className="mt-1 line-clamp-1 text-xs text-muted">
                      {item.roomType}
                      {item.location ? ` • ${item.location}` : ' • Batam'}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5 text-xs">
                    <span className="text-muted">
                      {isIllustration ? 'Referensi Desain' : 'Proyek Terpasang'}
                    </span>
                    <Link
                      href={projectPath(item)}
                      tabIndex={-1}
                      className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
                    >
                      Lihat Detail
                      <ArrowIcon className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Tombol Tampilkan Semua Foto Proyek */}
        {activeFilter === 'Semua' && filteredProjects.length > INITIAL_PHOTO_COUNT && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllPhotos((prev) => !prev)}
              className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-accent/50 bg-surface px-8 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-background"
            >
              {showAllPhotos
                ? 'Ringkas Tampilan Foto'
                : `Tampilkan Semua ${filteredProjects.length} Foto Proyek`}
            </button>
          </div>
        )}
      </section>

      {/* Bagian 2: Banner Arsitektural "INTERIOR BATAM" */}
      <div className="relative overflow-hidden py-4">
        <p
          aria-hidden="true"
          className="pointer-events-none select-none text-center font-serif text-5xl leading-none font-bold tracking-tight text-foreground/[0.06] uppercase sm:text-8xl lg:text-[10rem]"
        >
          Interior Batam
        </p>
        <div className="relative -mt-4 mx-auto max-w-5xl overflow-hidden rounded-3xl border-4 border-surface bg-surface-2 shadow-2xl sm:-mt-10">
          <div className="relative aspect-[16/7] w-full sm:aspect-[21/7]">
            <Image
              src="/projects/gorden-minimalis-krem-ruang-tamu-modern-01.webp"
              alt="Panorama interior jendela dan gorden modern di Batam"
              fill
              sizes="(min-width: 1024px) 80vw, 100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/75" />
            <div className="theme-dark absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <p className="text-[10px] font-semibold tracking-[0.28em] text-accent-strong uppercase sm:text-xs">
                • Survei &amp; Pengukuran Gratis se-Batam
              </p>
              <p className="mt-2 font-serif text-xl font-medium text-foreground sm:text-3xl lg:text-4xl">
                Proporsi Lipatan Simetris untuk Setiap Bukaan Jendela
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bagian 3: 5 Video Dokumentasi Pemasangan (Geser Kanan-Kiri & Audio Asli) */}
      <VideoShowcaseCarousel />
    </div>
  );
}
