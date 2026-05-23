'use client';

import { useState } from 'react';
import type { Product } from '@/lib/api';
import { useCart } from '@/lib/cart';

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const out = product.stock <= 0;

  function onAdd() {
    add(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center rounded-full border border-gray-300">
        <button
          type="button"
          aria-label="Decrease"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="grid size-10 place-items-center text-lg text-gray-600 hover:text-pink-600"
        >
          −
        </button>
        <span className="w-8 text-center text-sm font-medium">{qty}</span>
        <button
          type="button"
          aria-label="Increase"
          onClick={() => setQty((q) => q + 1)}
          className="grid size-10 place-items-center text-lg text-gray-600 hover:text-pink-600"
        >
          +
        </button>
      </div>
      <button
        type="button"
        disabled={out}
        onClick={onAdd}
        className="rounded-full bg-pink-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-pink-700 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        {out ? 'Out of stock' : added ? 'Added ✓' : 'Add to cart'}
      </button>
    </div>
  );
}
