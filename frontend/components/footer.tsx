import Link from 'next/link';

const PAY = [
  { src: '/logos/bkash.svg', alt: 'bKash' },
  { src: '/logos/nagad.svg', alt: 'Nagad' },
  { src: '/logos/rocket.svg', alt: 'Rocket' },
  { src: '/logos/cod.svg', alt: 'Cash on delivery' },
];

const SHIP = [
  { src: '/logos/pathao.svg', alt: 'Pathao' },
  { src: '/logos/steadfast.svg', alt: 'Steadfast' },
  { src: '/logos/redx.jpg', alt: 'RedX' },
];

function LogoChip({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="flex h-8 items-center justify-center rounded-md border border-gray-200 bg-white px-2 shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} title={alt} loading="lazy" className="h-4 w-auto object-contain" />
    </span>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-gray-50">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-10 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Rūp" className="h-10 w-auto" />
          <p className="mt-2 text-sm text-gray-500">
            100% authentic cosmetics for Bangladesh. Cash on delivery, nationwide.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Shop</h4>
          <ul className="mt-3 space-y-1.5 text-sm text-gray-600">
            <li><Link href="/products?category=skincare" className="hover:text-pink-600">Skincare</Link></li>
            <li><Link href="/products?category=makeup" className="hover:text-pink-600">Makeup</Link></li>
            <li><Link href="/products?category=haircare" className="hover:text-pink-600">Haircare</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Help</h4>
          <ul className="mt-3 space-y-1.5 text-sm text-gray-600">
            <li>7-day returns & refunds</li>
            <li>DNCRP hotline: 16121</li>
            <li>support@rup.com.bd</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Pay & ship</h4>
          <p className="mt-3 text-[11px] font-medium uppercase tracking-wide text-gray-400">Pay</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {PAY.map((l) => (
              <LogoChip key={l.alt} src={l.src} alt={l.alt} />
            ))}
          </div>
          <p className="mt-3 text-[11px] font-medium uppercase tracking-wide text-gray-400">Ship</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {SHIP.map((l) => (
              <LogoChip key={l.alt} src={l.src} alt={l.alt} />
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-400">
        © 2026 Rūp · All rights reserved
      </div>
    </footer>
  );
}
