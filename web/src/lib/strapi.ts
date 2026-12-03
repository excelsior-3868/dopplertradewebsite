import { unstable_cache } from "next/cache";
import type { Locale } from "./i18n";

const BASE = process.env.CMS_URL || "http://cms:1337";

export type Media = { url: string; alternativeText?: string | null; width?: number; height?: number; name?: string };
export type Block = Record<string, unknown>;

export type Brand = { documentId: string; name: string };
export type Category = { documentId: string; name: string; slug: string };
export type Product = {
  documentId: string; name: string; slug: string; summary?: string | null; description?: Block[] | null;
  images?: Media[] | null; specs?: { id: number; label: string; value: string }[] | null;
  brand?: Brand | null; category?: Category | null; featured?: boolean; datasheet?: Media | null;
};
export type Service = { documentId: string; title: string; summary?: string | null; icon?: string };
export type Project = {
  documentId: string; title: string; slug: string; client?: string | null; year?: string | null; type?: "app" | "web" | "network";
  summary?: string | null; problem?: string | null; solution?: string | null; result?: string | null;
  cover?: Media | null; gallery?: Media[] | null; playStoreUrl?: string | null; appStoreUrl?: string | null;
};
export type Testimonial = { documentId: string; quote: string; name: string; role?: string | null; company?: string | null };
export type GalleryItem = { documentId: string; image: Media; caption?: string | null; group?: string };
export type SiteSetting = {
  legalName: string; tagline?: string | null; phone?: string | null; phone2?: string | null; whatsapp?: string | null; email?: string | null;
  address?: string | null; openingHours?: string | null; facebookUrl?: string | null; mapUrl?: string | null; foundedYear?: string | null;
  aboutTitle?: string | null; aboutText?: string | null; logo?: Media | null; heroImage?: Media | null; aboutImage?: Media | null;
};
export type LegalPage = { title: string; body?: Block[] | null; lastUpdated?: string | null };

async function raw(path: string, locale: string): Promise<unknown> {
  const url = `${BASE}/api/${path}${path.includes("?") ? "&" : "?"}locale=${locale}`;
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
  // A 404 on a single type just means "no content yet". Anything else is a failure and must not be cached.
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`CMS responded ${res.status}`);
  return await res.json();
}

// Data is cached for 60 seconds, so edits in Strapi show up within a minute.
// Failed fetches throw, so neither unstable_cache nor the page cache stores them.
const cachedRaw = unstable_cache(raw, ["strapi"], { revalidate: 60, tags: ["strapi"] });
async function cached(path: string, locale: string): Promise<unknown> {
  // A CMS failure must not turn into an "empty" page: pages are cached (ISR), and a cached empty page
  // would be served to everyone. Throwing makes Next keep the last good copy and retry on the next request.
  return await cachedRaw(path, locale);
}

type Res<T> = { data: T | null };

/** Fetch a collection. Falls back to English when the Nepali locale has no entries. */
export async function list<T>(path: string, locale: Locale): Promise<{ items: T[]; fellBack: boolean }> {
  const first = (await cached(path, locale)) as Res<T[]> | null;
  if (first?.data?.length) return { items: first.data, fellBack: false };
  if (locale !== "en") {
    const en = (await cached(path, "en")) as Res<T[]> | null;
    return { items: en?.data ?? [], fellBack: true };
  }
  return { items: [], fellBack: false };
}

export async function one<T>(path: string, locale: Locale): Promise<{ item: T | null; fellBack: boolean }> {
  const first = (await cached(path, locale)) as Res<T> | null;
  if (first?.data) return { item: first.data, fellBack: false };
  if (locale !== "en") {
    const en = (await cached(path, "en")) as Res<T> | null;
    return { item: en?.data ?? null, fellBack: true };
  }
  return { item: null, fellBack: false };
}

export async function getSettings(locale: Locale): Promise<SiteSetting> {
  const { item } = await one<SiteSetting>("site-setting?populate=*", locale);
  return item ?? { legalName: "Doppler Trade Pvt. Ltd.", email: "get@dopplertrade.com.np" };
}

export const q = {
  products: "products?populate[images]=true&populate[brand]=true&populate[category]=true&populate[specs]=true&sort=sortOrder:asc&pagination[pageSize]=100",
  product: (slug: string) =>
    `products?filters[slug][$eq]=${encodeURIComponent(slug)}&populate[images]=true&populate[brand]=true&populate[category]=true&populate[specs]=true&populate[datasheet]=true`,
  services: "services?sort=sortOrder:asc",
  projects: "projects?populate[cover]=true&sort=sortOrder:asc&pagination[pageSize]=100",
  project: (slug: string) => `projects?filters[slug][$eq]=${encodeURIComponent(slug)}&populate[cover]=true&populate[gallery]=true`,
  gallery: "gallery-items?populate[image]=true&sort=sortOrder:asc&pagination[pageSize]=100",
  testimonials: "testimonials",
  brands: "brands?sort=sortOrder:asc",
  categories: "categories",
};
