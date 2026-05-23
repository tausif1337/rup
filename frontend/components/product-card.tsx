import Link from 'next/link';
import type { Product } from '@/lib/api';
import { formatTk } from '@/lib/api';
import { RatingStars } from './rating-stars';

const NEW_DAYS = 21;

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0]?.url;
  const price = Number.parseFloat(product.price);
  const compare = product.compare_at_price ? Number.parseFloat(product.compare_at_price) : 0;
  const discount = compare > price ? Math.round(((compare - price) / compare) * 100) : 0;
  const isNew = Date.now() - new Date(product.created_at).getTime() < NEW_DAYS * 86400000;
  const out = product.stock <= 0;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-5xl text-pink-200">✿</div>
        )}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {product.is_halal && (
            <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-semibold text-white">
              Halal
            </span>
          )}
          {isNew && (
            <span className="rounded-full bg-gray-900 px-2 py-0.5 text-[11px] font-semibold text-white">
              New
            </span>
          )}
        </div>
        {discount > 0 && (
          <span className="absolute right-2 top-2 rounded-full bg-pink-600 px-2 py-0.5 text-[11px] font-bold text-white">
            -{discount}%
          </span>
        )}
        {out && (
          <div className="absolute inset-0 grid place-items-center bg-white/55">
            <span className="rounded-full bg-gray-900/85 px-3 py-1 text-xs font-semibold text-white">
              Out of stock
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
          {product.brand}
        </p>
        <h3 className="line-clamp-2 text-sm font-medium text-gray-900">{product.name}</h3>
        <div className="mt-1">
          <RatingStars value={Number.parseFloat(product.rating)} count={product.review_count} />
        </div>
        <div className="mt-auto flex items-baseline gap-2 pt-1.5">
          <span className="text-base font-semibold text-gray-900">{formatTk(price)}</span>
          {discount > 0 && (
            <span className="text-sm text-gray-400 line-through">{formatTk(compare)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
