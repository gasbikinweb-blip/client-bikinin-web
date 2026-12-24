import Image from 'next/image';
import Link from 'next/link';
import { projectPath, type ProjectItem } from '@/data/projects';

/** Deretan foto pemasangan; tiap foto membuka halaman galerinya */
export function ProjectLinkGrid({ items }: { items: readonly ProjectItem[] }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
      {items.map((p) => (
        <li key={p.id}>
          <Link href={projectPath(p)} className="group block">
            <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-surface-2">
              <Image
                src={p.thumbSrc}
                alt={p.alt}
                fill
                sizes="(min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </span>
            <span className="mt-3 block text-sm leading-snug font-semibold break-words transition-colors group-hover:text-accent">
              {p.productType}
            </span>
            <span className="mt-0.5 block text-xs text-muted">{p.roomType}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
