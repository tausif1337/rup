'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { useCart } from '@/lib/cart';

const NAV = [
  { href: '/products?category=skincare', label: 'Skincare' },
  { href: '/products?category=makeup', label: 'Makeup' },
  { href: '/products?category=haircare', label: 'Haircare' },
  { href: '/products?category=halal-beauty', label: 'Halal' },
];

export function Navbar() {
  const router = useRouter();
  const { count } = useCart();
  const [q, setQ] = useState('');

  function onSearch(e: FormEvent) {
    e.preventDefault();
    router.push(q.trim() ? `/products?search=${encodeURIComponent(q.trim())}` : '/products');
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="bg-pink-600 py-1.5 text-center text-[11px] font-medium text-white">
        ✦ Free delivery over ৳2,000 · Cash on delivery nationwide · 100% authentic
      </div>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link href="/" className="flex items-center" aria-label="Rūp home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Rūp" className="h-9 w-auto" />
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-gray-700 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-pink-600">
              {n.label}
            </Link>
          ))}
        </nav>
        <form onSubmit={onSearch} className="ml-auto hidden max-w-xs flex-1 sm:block">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            type="search"
            placeholder="Search products…"
            className="w-full rounded-full border border-gray-300 bg-gray-50 px-4 py-2 text-sm outline-none focus:border-pink-400"
          />
        </form>
        <Link
          href="/products"
          className="text-sm font-medium text-gray-700 hover:text-pink-600 sm:hidden ml-auto"
        >
          Shop
        </Link>
        <Link
          href="/cart"
          className="relative inline-flex items-center gap-1 rounded-full border border-gray-300 px-3 py-2 text-sm font-medium text-gray-800 hover:border-pink-400"
        >
          Cart
          {count > 0 && (
            <span className="grid min-w-5 place-items-center rounded-full bg-pink-600 px-1 text-[11px] font-bold text-white">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
