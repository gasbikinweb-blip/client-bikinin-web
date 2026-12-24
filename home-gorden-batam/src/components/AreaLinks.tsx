import Link from 'next/link';
import type { Area } from '@/data/areas';

/** Link ke halaman wilayah, mis. "Gorden Sekupang" */
export function AreaLinks({ areas }: { areas: readonly Area[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {areas.map((a) => (
        <li key={a.slug}>
          <Link
            href={`/area/${a.slug}`}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent-strong"
          >
            Gorden {a.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
