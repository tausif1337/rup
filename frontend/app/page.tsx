import Link from 'next/link';
import { getCategories, getProducts, type Product } from '@/lib/api';
import { ProductCard } from '@/components/product-card';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [featuredRes, newRes, categories] = await Promise.all([
    getProducts({ is_featured: true }),
    getProducts({ ordering: '-created_at' }),
    getCategories(),
  ]);
  const featured = featuredRes.results.slice(0, 8);
  const newArrivals = newRes.results.slice(0, 8);
  const heroTiles = featured.slice(0, 2);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-gray-200 bg-gradient-to-br from-pink-50 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <span className="inline-block rounded-full border border-pink-200 bg-white px-3 py-1 text-xs font-medium text-pink-700">
              Made for BD skin · Cash on delivery
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl">
              Skincare & makeup, <span className="text-pink-600">for Bangladesh</span>
            </h1>
            <p className="mt-4 max-w-md text-gray-600">
              100% authentic products from the brands you know, delivered cash on delivery to all
              64 districts.
            </p>
            <div className="mt-7 flex gap-3">
              <Link
                href="/products"
                className="rounded-full bg-pink-600 px-7 py-3 text-sm font-semibold text-white hover:bg-pink-700"
              >
                Shop all →
              </Link>
              <Link
                href="/products?category=halal-beauty"
                className="rounded-full border border-pink-200 px-7 py-3 text-sm font-semibold text-pink-700 hover:bg-pink-50"
              >
                Halal beauty
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {heroTiles.map((p) => (
              <HeroTile key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/products?category=${c.slug}`}
              className="rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:border-pink-400 hover:text-pink-600"
            >
              {c.name}
              <span className="ml-1 text-gray-400">{c.product_count ?? 0}</span>
            </Link>
          ))}
        </div>
      </section>

      <ProductRow title="Featured" subtitle="Our picks this week" products={featured} />
      <div className="bg-gray-50">
        <ProductRow title="New arrivals" subtitle="The newest products in stock" products={newArrivals} />
      </div>
    </>
  );
}

function ProductRow({
  title,
  subtitle,
  products,
}: {
  title: string;
  subtitle: string;
  products: Product[];
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">{title}</h2>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
        <Link href="/products" className="text-sm font-medium text-pink-600 hover:underline">
          View all →
        </Link>
      </div>
      {products.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-gray-300 p-10 text-center text-gray-400">
          Nothing here yet.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}

function HeroTile({ product }: { product: Product }) {
  const image = product.images[0]?.url;
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex aspect-square flex-col justify-end overflow-hidden rounded-3xl border border-gray-200 bg-gray-100"
    >
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={product.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : null}
      <div className="relative bg-gradient-to-t from-black/60 to-transparent p-4 pt-10">
        <div className="text-sm font-semibold text-white">{product.name}</div>
      </div>
    </Link>
  );
}
