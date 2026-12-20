// Halaman detail proyek (/proyek/[slug]): satu halaman per proyek agar foto & cerita proyek terindeks Google.
// Semua kartu proyek di situs mengarah ke sini; pratinjau pesan WhatsApp ada di dalam halaman (#tanya-proyek).
// Hero: ProjectShowcase (foto besar + judul, pilihan foto, info proyek).
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CheckIcon } from '@/components/icons';
import { JsonLd } from '@/components/JsonLd';
import { CtaBand } from '@/components/PageParts';
import { ProjectShowcase } from '@/components/ProjectShowcase';
import { Breadcrumbs, ProjectGrid, SectionTitle } from '@/components/SeoParts';
import { advantages } from '@/data/advantages';
import { processSteps } from '@/data/process';
import { projects, statusLabel, workTypeLabel } from '@/data/projects';
import { WaComposer } from '@/components/WaComposer';
import { site } from '@/data/site';
import { breadcrumbList, pageMetadata } from '@/lib/seo';
import { projectAsk } from '@/lib/whatsapp';

type Props = { params: Promise<{ slug: string }> };

// Semua halaman dibuat saat build (static export); slug lain → 404
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

const find = (slug: string) => projects.find((p) => p.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  // Lokasi tanpa bagian yang sudah ada di nama proyek (mis. "Harvest City")
  const place = p.location
    ?.split(', ')
    .filter((part) => !p.name.includes(part))
    .join(', ');
  const where = place ? `, ${place}` : '';
  return pageMetadata({
    title: `${p.name}${where} | AKAA Construction`,
    description: `${workTypeLabel[p.workType]} ${p.year}${where}: ${(p.scope ?? p.name).replace(/\.$/, '')}. Lihat foto${p.progress?.length ? ' dan progress' : ''} proyek AKAA Construction.`,
    path: `/proyek/${p.slug}`,
    image: { src: `/og/proyek/${p.slug}.jpg`, alt: p.cover.alt, width: 1200, height: 630 },
  });
}

const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

export default async function ProjectPage({ params }: Props) {
  const p = find((await params).slug);
  if (!p) notFound();

  const crumbs = [
    { name: 'Proyek', path: '/proyek' },
    { name: p.name, path: `/proyek/${p.slug}` },
  ];
  // Galeri: cover + foto proyek, tanpa duplikat
  const gallery = [p.cover, ...p.images].filter(
    (img, i, all) => all.findIndex((x) => x.src === img.src) === i,
  );
  const related = projects
    .filter((x) => x.slug !== p.slug && x.workType === p.workType)
    .slice(0, 3);
  const info = [
    ['Jenis pekerjaan', workTypeLabel[p.workType]],
    ['Lokasi', p.location ?? 'Jabodetabek'],
    ['Tahun', String(p.year)],
    ['Status', statusLabel[p.status]],
  ] as const;

  return (
    <>
      <JsonLd data={breadcrumbList(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <ProjectShowcase
        eyebrow={`${workTypeLabel[p.workType]} · ${p.year}`}
        title={p.name}
        text={p.scope}
        images={gallery}
        info={info}
        more={
          p.progress?.length
            ? { href: '#progress', label: 'Lihat progress' }
            : { href: '/proyek', label: 'Proyek lainnya' }
        }
      />

      {/* Tanya proyek: pratinjau pesan WhatsApp langsung di halaman */}
      <section
        id="tanya-proyek"
        aria-labelledby="judul-tanya"
        className="border-t border-line bg-surface-2/50"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <div className="reveal min-w-0">
            <p className="eyebrow">Konsultasi</p>
            <h2
              id="judul-tanya"
              className="mt-4 font-display text-3xl leading-[1.05] font-extrabold uppercase sm:text-5xl"
            >
              Tertarik dengan proyek ini?
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              Ceritakan rencana Anda, mulai dari bangun baru, renovasi, sampai interior. Pilih yang
              ingin ditanyakan dan tambahkan lokasi bila perlu. Pesan beserta link proyek ini sudah
              kami siapkan, Anda tinggal mengirimnya lewat WhatsApp.
            </p>
            <ul className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {advantages.map((a) => (
                <li key={a.title} className="flex gap-3">
                  <CheckIcon className="mt-0.5 size-5 shrink-0 text-accent-text" />
                  <span className="min-w-0">
                    <span className="block font-bold">{a.title}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-muted">
                      {a.text}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <h3 className="mt-9 border-t border-line pt-7 font-display text-xl font-extrabold uppercase">
              Setelah pesan terkirim
            </h3>
            <ol className="mt-5 space-y-4">
              {processSteps.slice(0, 4).map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-accent font-display text-sm font-extrabold text-accent-ink"
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold">{step.title}</span>
                    <span className="block text-sm leading-relaxed text-muted">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            {site.hours && (
              <p className="mt-7 text-sm text-muted">
                Jam operasional: <span className="font-semibold text-foreground">{site.hours}</span>
              </p>
            )}
          </div>
          <div className="min-w-0 rounded-[28px] border border-line bg-surface p-4 sm:p-7">
            <WaComposer ask={projectAsk(p)} />
          </div>
        </div>
      </section>

      {p.progress && p.progress.length > 0 && (
        <section id="progress" className="border-t border-line">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
            <SectionTitle
              eyebrow="Progress"
              title="Timeline pengerjaan"
              text={`${p.progress.length} update progress dari ${longDate(p.progress[0]!.date)} sampai ${longDate(p.progress[p.progress.length - 1]!.date)}.`}
            />
            <ol className="mt-10 max-w-3xl border-l-2 border-line">
              {p.progress.map((u, idx) => (
                <li key={`${u.date}-${idx}`} className="reveal relative pb-10 pl-6 last:pb-0">
                  <span className="absolute top-1.5 -left-[7px] size-3 rounded-full border-2 border-surface bg-accent" />
                  <p className="text-xs font-bold tracking-widest text-muted uppercase">
                    <time dateTime={u.date}>{longDate(u.date)}</time>
                  </p>
                  <h3 className="mt-1 text-lg font-bold">{u.stage}</h3>
                  {u.note && <p className="mt-1 text-muted">{u.note}</p>}
                  {u.images && (
                    <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {u.images.map((x) => (
                        <li
                          key={x.src}
                          className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-2"
                        >
                          <Image
                            src={x.thumb}
                            alt={x.alt}
                            fill
                            sizes="(min-width: 640px) 240px, 45vw"
                            className="object-cover"
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <SectionTitle
            eyebrow="Proyek lain"
            title={`Proyek ${workTypeLabel[p.workType].toLowerCase()} lainnya`}
          />
          <div className="mt-8">
            <ProjectGrid list={related} />
          </div>
        </section>
      )}

      <CtaBand title="Mau proyek seperti ini?" />
    </>
  );
}
