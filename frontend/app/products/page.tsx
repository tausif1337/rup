import { getCategories, getProducts, type ProductQuery } from '@/lib/api';
import { ProductCard } from '@/components/product-card';
import { ProductControls } from '@/components/product-controls';
import { Pagination } from '@/components/pagination';

export const dynamic = 'force-dynamic';

const KEYS = ['search', 'category', 'ordering', 'on_sale', 'in_stock', 'is_halal', 'min_price', 'max_price'];

type SP = Record<string, string | string[] | undefined>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  const sp = await searchParams;
  const page = Number(first(sp.page)) || 1;

  const query: ProductQuery = {};
  for (const k of KEYS) {
    const v = first(sp[k]);
    if (v !== undefined) query[k] = v;
  }
  if (page > 1) query.page = page;

  const [data, categories] = await Promise.all([getProducts(query), getCategories()]);
  const search = first(sp.search);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          {search ? `Results for “${search}”` : 'All products'}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {data.count} {data.count === 1 ? 'product' : 'products'}
        </p>
      </header>

      <ProductControls categories={categories} />

      {data.results.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 p-12 text-center text-gray-400">
          No products match these filters.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {data.results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      <Pagination searchParams={sp} page={page} total={data.count} />
    </section>
  );
}
