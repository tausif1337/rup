import { MOCK_CATEGORIES, MOCK_PRODUCTS } from './mock-data';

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
  // Fall back to bundled mock data when the API is unreachable (e.g. the
  // Vercel frontend with no Django backend). getJson returns null only on a
  // network/parse failure, so a real but empty API response still wins.
  return (await getJson<Paginated<Product>>(`/products/${qs(params)}`)) ?? mockProducts(params);
}

export async function getProduct(slug: string): Promise<Product | null> {
  return (
    (await getJson<Product>(`/products/${slug}/`)) ??
    MOCK_PRODUCTS.find((p) => p.slug === slug) ??
    null
  );
}

export async function getRelated(slug: string): Promise<Product[]> {
  const data = await getJson<Product[]>(`/products/${slug}/related/`);
  if (data) return data;
  return mockRelated(slug);
}

export async function getCategories(): Promise<Category[]> {
  const data = await getJson<Paginated<Category>>(`/categories/`);
  return data?.results ?? MOCK_CATEGORIES;
}

// --- Mock query engine: mirrors the Django ProductViewSet/ProductFilter so the
// storefront behaves the same (filter, search, ordering, pagination) offline.

const PAGE_SIZE = 12;
const NUMERIC_ORDER_FIELDS = new Set(['price', 'rating', 'review_count']);

function truthy(v: ProductQuery[string]): boolean {
  return v === true || v === 'true' || v === '1';
}

function mockProducts(params: ProductQuery): Paginated<Product> {
  let list = [...MOCK_PRODUCTS];

  const search = params.search ? String(params.search).toLowerCase() : '';
  if (search) {
    list = list.filter((p) =>
      [p.name, p.brand, p.description, p.category.name].some((f) =>
        f.toLowerCase().includes(search),
      ),
    );
  }
  if (params.category) list = list.filter((p) => p.category.slug === params.category);
  if (params.brand) list = list.filter((p) => p.brand === params.brand);
  if (truthy(params.is_halal)) list = list.filter((p) => p.is_halal);
  if (truthy(params.is_featured)) list = list.filter((p) => p.is_featured);
  if (truthy(params.on_sale)) list = list.filter((p) => p.on_sale);
  if (truthy(params.in_stock)) list = list.filter((p) => p.stock > 0);
  if (params.min_price !== undefined && params.min_price !== '') {
    list = list.filter((p) => Number(p.price) >= Number(params.min_price));
  }
  if (params.max_price !== undefined && params.max_price !== '') {
    list = list.filter((p) => Number(p.price) <= Number(params.max_price));
  }

  const ordering = params.ordering ? String(params.ordering) : '-created_at';
  const desc = ordering.startsWith('-');
  const field = desc ? ordering.slice(1) : ordering;
  const value = (p: Product) =>
    NUMERIC_ORDER_FIELDS.has(field)
      ? Number(p[field as keyof Product])
      : Date.parse(p.created_at);
  list.sort((a, b) => (desc ? value(b) - value(a) : value(a) - value(b)));

  const count = list.length;
  const page = Number(params.page) || 1;
  const start = (page - 1) * PAGE_SIZE;
  const results = list.slice(start, start + PAGE_SIZE);
  return {
    count,
    next: start + PAGE_SIZE < count ? `?page=${page + 1}` : null,
    previous: page > 1 ? `?page=${page - 1}` : null,
    results,
  };
}

function mockRelated(slug: string): Product[] {
  const product = MOCK_PRODUCTS.find((p) => p.slug === slug);
  if (!product) return [];
  return MOCK_PRODUCTS.filter(
    (p) => p.category.slug === product.category.slug && p.slug !== slug,
  )
    .sort((a, b) => Number(b.rating) - Number(a.rating) || b.review_count - a.review_count)
    .slice(0, 4);
}

export function formatTk(value: string | number): string {
  const n = typeof value === 'string' ? Number.parseFloat(value) : value;
  return `৳${n.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}
