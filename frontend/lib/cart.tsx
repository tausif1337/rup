'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Product } from './api';

export interface CartLine {
  slug: string;
  name: string;
  brand: string;
  price: number;
  image?: string;
  qty: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (product: Product, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'shop-cart';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  // Load once on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  // Persist on change.
  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const value = useMemo<CartContextValue>(() => {
    const add = (product: Product, qty = 1) =>
      setLines((prev) => {
        const i = prev.findIndex((l) => l.slug === product.slug);
        if (i >= 0) {
          const next = [...prev];
          next[i] = { ...next[i], qty: next[i].qty + qty };
          return next;
        }
        return [
          ...prev,
          {
            slug: product.slug,
            name: product.name,
            brand: product.brand,
            price: Number.parseFloat(product.price),
            image: product.images[0]?.url,
            qty,
          },
        ];
      });

    const setQty = (slug: string, qty: number) =>
      setLines((prev) =>
        prev
          .map((l) => (l.slug === slug ? { ...l, qty: Math.max(0, qty) } : l))
          .filter((l) => l.qty > 0),
      );

    const remove = (slug: string) => setLines((prev) => prev.filter((l) => l.slug !== slug));
    const clear = () => setLines([]);

    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);

    return { lines, count, subtotal, add, setQty, remove, clear };
  }, [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
