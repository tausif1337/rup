import Link from 'next/link';

const PAGE_SIZE = 12;

export function Pagination({
  searchParams,
  page,
  total,
}: {
  searchParams: Record<string, string | string[] | undefined>;
  page: number;
  total: number;
}) {
  const pages = Math.ceil(total / PAGE_SIZE);
  if (pages <= 1) return null;

  const href = (p: number) => {
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries(searchParams)) {
      if (k === 'page' || v === undefined) continue;
      sp.set(k, Array.isArray(v) ? v[0] : v);
    }
    if (p > 1) sp.set('page', String(p));
    const s = sp.toString();
    return s ? `/products?${s}` : '/products';
  };

  const nums = [];
  for (let i = 1; i <= pages; i++) nums.push(i);

  return (
    <nav className="mt-10 flex items-center justify-center gap-1.5" aria-label="Pagination">
      {page > 1 && (
        <Link href={href(page - 1)} className="rounded-full border border-gray-300 px-3 py-2 text-sm hover:border-pink-400">
          ←
        </Link>
      )}
      {nums.map((n) => (
        <Link
          key={n}
          href={href(n)}
          aria-current={n === page ? 'page' : undefined}
          className={
            n === page
              ? 'grid size-9 place-items-center rounded-full bg-pink-600 text-sm font-semibold text-white'
              : 'grid size-9 place-items-center rounded-full border border-gray-300 text-sm hover:border-pink-400'
          }
        >
          {n}
        </Link>
      ))}
      {page < pages && (
        <Link href={href(page + 1)} className="rounded-full border border-gray-300 px-3 py-2 text-sm hover:border-pink-400">
          →
        </Link>
      )}
    </nav>
  );
}
