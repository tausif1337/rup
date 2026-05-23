// Single place that knows how to talk to the Django API.
export const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? 'http://127.0.0.1:8002/api';

export interface Category {
  id: number;
  name: string;
  slug: string;
  product_count?: number;
}

export interface ProductImage {
  id: number;
  url: string;
  alt: string;
  sort_order: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  brand: string;
  category: Category;
  description: string;
  how_to_use: string;
  price: string;
  compare_at_price: string | null;
  on_sale: boolean;
  rating: string;
  review_count: number;
  stock: number;
  is_halal: boolean;
  is_featured: boolean;
  images: ProductImage[];
  created_at: string;
}

export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export type ProductQuery = Record<string, string | number | boolean | undefined>;

function qs(params: ProductQuery): string {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== '' && v !== false) sp.set(k, String(v));
  }
  const s = sp.toString();
  return s ? `?${s}` : '';
}

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const r = await fetch(`${API_BASE}${path}`, { cache: 'no-store' });
    if (!r.ok) return null;
    return (await r.json()) as T;
  } catch {
    return null;
  }
}

export async function getProducts(params: ProductQuery = {}): Promise<Paginated<Product>> {
  return (
    (await getJson<Paginated<Product>>(`/products/${qs(params)}`)) ?? {
      count: 0,
      next: null,
      previous: null,
      results: [],
    }
  );
}

export async function getProduct(slug: string): Promise<Product | null> {
  return getJson<Product>(`/products/${slug}/`);
}

export async function getRelated(slug: string): Promise<Product[]> {
  return (await getJson<Product[]>(`/products/${slug}/related/`)) ?? [];
}

export async function getCategories(): Promise<Category[]> {
  const data = await getJson<Paginated<Category>>(`/categories/`);
  return data?.results ?? [];
}

export function formatTk(value: string | number): string {
  const n = typeof value === 'string' ? Number.parseFloat(value) : value;
  return `৳${n.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}
