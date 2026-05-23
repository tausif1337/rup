'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';
import type { Category } from '@/lib/api';

const SORTS = [
  { value: '-created_at', label: 'Newest' },
  { value: '-rating', label: 'Top rated' },
  { value: 'price', label: 'Price: low to high' },
  { value: '-price', label: 'Price: high to low' },
  { value: '-review_count', label: 'Most reviewed' },
];

export function ProductControls({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const set = useCallback(
    (updates: Record<string, string | null>) => {
      const next = new URLSearchParams(params.toString());
      for (const [k, v] of Object.entries(updates)) {
        if (v === null || v === '') next.delete(k);
        else next.set(k, v);
      }
      next.delete('page');
      const s = next.toString();
      router.push(s ? `${pathname}?${s}` : pathname, { scroll: false });
    },
    [params, pathname, router],
  );

  const toggle = (key: string) => set({ [key]: params.get(key) === 'true' ? null : 'true' });
  const active = (key: string) => params.get(key) === 'true';
  const hasFilters = ['category', 'search', 'on_sale', 'in_stock', 'is_halal', 'min_price', 'max_price'].some(
    (k) => params.get(k),
  );

  const chip = (key: string, label: string) => (
    <button
      type="button"
      onClick={() => toggle(key)}
      className={
        active(key)
          ? 'rounded-full border border-pink-600 bg-pink-600 px-3 py-1.5 text-sm font-medium text-white'
          : 'rounded-full border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:border-pink-400'
      }
    >
      {label}
    </button>
  );

  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      <select
        value={params.get('category') ?? ''}
        onChange={(e) => set({ category: e.target.value || null })}
        className="rounded-full border border-gray-300 px-3 py-1.5 text-sm"
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c.id} value={c.slug}>
            {c.name} ({c.product_count ?? 0})
          </option>
        ))}
      </select>

      {chip('on_sale', 'On sale')}
      {chip('in_stock', 'In stock')}
      {chip('is_halal', 'Halal')}

      <div className="ml-auto flex items-center gap-2">
        {hasFilters && (
          <button
            type="button"
            onClick={() => router.push(pathname, { scroll: false })}
            className="text-sm font-medium text-pink-600 hover:underline"
          >
            Clear
          </button>
        )}
        <label htmlFor="sort" className="text-sm text-gray-500">
          Sort
        </label>
        <select
          id="sort"
          value={params.get('ordering') ?? '-created_at'}
          onChange={(e) => set({ ordering: e.target.value })}
          className="rounded-full border border-gray-300 px-3 py-1.5 text-sm font-medium"
        >
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
