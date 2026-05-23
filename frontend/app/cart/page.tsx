'use client';

import Link from 'next/link';
import { useState } from 'react';
import { formatTk } from '@/lib/api';
import { useCart } from '@/lib/cart';

export default function CartPage() {
  const { lines, subtotal, setQty, remove, clear } = useCart();
  const [placed, setPlaced] = useState(false);
  const shipping = subtotal >= 2000 || subtotal === 0 ? 0 : 60;

  if (placed) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="text-5xl">🎉</div>
        <h1 className="mt-4 text-2xl font-bold text-gray-900">Order placed!</h1>
        <p className="mt-2 text-gray-600">
          Thanks for your order. You pay cash on delivery; our team will call to confirm your
          address before dispatch.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-full bg-pink-600 px-7 py-3 text-sm font-semibold text-white hover:bg-pink-700"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Your cart is empty</h1>
        <p className="mt-2 text-gray-600">Add a few products to get started.</p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-full bg-pink-600 px-7 py-3 text-sm font-semibold text-white hover:bg-pink-700"
        >
          Shop products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-gray-900">Your cart</h1>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          {lines.map((l) => (
            <div
              key={l.slug}
              className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-3"
            >
              <Link href={`/products/${l.slug}`} className="size-20 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                {l.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={l.image} alt={l.name} className="h-full w-full object-cover" />
                ) : null}
              </Link>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] uppercase tracking-wide text-gray-400">{l.brand}</p>
                <Link href={`/products/${l.slug}`} className="block truncate font-medium text-gray-900 hover:text-pink-600">
                  {l.name}
                </Link>
                <p className="text-sm text-gray-500">{formatTk(l.price)}</p>
              </div>
              <div className="flex items-center rounded-full border border-gray-300">
                <button
                  type="button"
                  aria-label="Decrease"
                  onClick={() => setQty(l.slug, l.qty - 1)}
                  className="grid size-9 place-items-center text-gray-600 hover:text-pink-600"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm">{l.qty}</span>
                <button
                  type="button"
                  aria-label="Increase"
                  onClick={() => setQty(l.slug, l.qty + 1)}
                  className="grid size-9 place-items-center text-gray-600 hover:text-pink-600"
                >
                  +
                </button>
              </div>
              <div className="w-20 text-right font-semibold text-gray-900">
                {formatTk(l.price * l.qty)}
              </div>
              <button
                type="button"
                onClick={() => remove(l.slug)}
                className="text-sm font-medium text-gray-400 hover:text-red-600"
              >
                Remove
              </button>
            </div>
          ))}
          <button type="button" onClick={clear} className="text-sm text-gray-500 hover:text-red-600">
            Clear cart
          </button>
        </div>

        <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-gray-900">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500">Subtotal</dt>
              <dd className="font-medium text-gray-900">{formatTk(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Shipping</dt>
              <dd className="font-medium text-gray-900">{shipping === 0 ? 'Free' : formatTk(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-2 text-base">
              <dt className="font-semibold text-gray-900">Total</dt>
              <dd className="font-bold text-gray-900">{formatTk(subtotal + shipping)}</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={() => {
              clear();
              setPlaced(true);
            }}
            className="mt-5 w-full rounded-full bg-pink-600 py-3 text-sm font-semibold text-white hover:bg-pink-700"
          >
            Place order (COD)
          </button>
          <p className="mt-2 text-center text-xs text-gray-400">Pay cash when your order arrives</p>
        </aside>
      </div>
    </div>
  );
}
