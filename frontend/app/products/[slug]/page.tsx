import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatTk, getProduct, getRelated } from '@/lib/api';
import { AddToCart } from '@/components/add-to-cart';
import { ProductGallery } from '@/components/product-gallery';
import { ProductCard } from '@/components/product-card';
import { RatingStars } from '@/components/rating-stars';

export const dynamic = 'force-dynamic';

export default async function ProductDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, related] = await Promise.all([getProduct(slug), getRelated(slug)]);
  if (!product) notFound();

  const price = Number.parseFloat(product.price);
  const compare = product.compare_at_price ? Number.parseFloat(product.compare_at_price) : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-6 text-sm text-gray-500">
        <Link href="/products" className="hover:text-pink-600">
          Products
        </Link>{' '}
        / <span className="text-gray-700">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">{product.brand}</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-gray-900">{product.name}</h1>

          <div className="mt-3">
            <RatingStars value={Number.parseFloat(product.rating)} count={product.review_count} />
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-gray-900">{formatTk(price)}</span>
            {compare > price && (
              <span className="text-lg text-gray-400 line-through">{formatTk(compare)}</span>
            )}
            <span className="text-xs text-gray-500">VAT incl.</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {product.is_halal && (
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                ★ Halal certified
              </span>
            )}
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                product.stock > 0 ? 'bg-gray-100 text-gray-700' : 'bg-red-50 text-red-600'
              }`}
            >
              {product.stock > 0 ? `In stock (${product.stock})` : 'Out of stock'}
            </span>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
              {product.category.name}
            </span>
          </div>

          <div className="mt-6">
            <AddToCart product={product} />
          </div>

          {product.description && (
            <div className="mt-8">
              <h2 className="text-sm font-semibold text-gray-900">About this product</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{product.description}</p>
            </div>
          )}
          {product.how_to_use && (
            <div className="mt-5">
              <h2 className="text-sm font-semibold text-gray-900">How to use</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{product.how_to_use}</p>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-gray-900">You may also like</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
