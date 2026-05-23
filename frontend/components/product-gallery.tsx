'use client';

import { useState } from 'react';
import type { ProductImage } from '@/lib/api';

export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const usable = images.filter((i) => i.url);
  const [active, setActive] = useState(0);

  if (usable.length === 0) {
    return <div className="grid aspect-square place-items-center rounded-2xl bg-pink-50 text-7xl text-pink-200">✿</div>;
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-square overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={usable[Math.min(active, usable.length - 1)].url}
          alt={name}
          className="h-full w-full object-cover"
        />
      </div>
      {usable.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {usable.map((img, i) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Image ${i + 1}`}
              className={`aspect-square overflow-hidden rounded-lg border-2 ${
                i === active ? 'border-pink-500' : 'border-transparent opacity-75 hover:opacity-100'
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.url} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
