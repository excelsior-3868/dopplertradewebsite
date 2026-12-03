import type { MetadataRoute } from "next";
import { list, q, type Product, type Project } from "@/lib/strapi";
import { locales } from "@/lib/i18n";
import { SITE_URL } from "@/lib/util";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, projects] = await Promise.all([list<Product>(q.products, "en"), list<Project>(q.projects, "en")]);
  const paths = ["", "/products", "/services", "/gallery", "/about", "/contact", "/privacy", "/terms",
    ...products.items.map((p) => `/products/${p.slug}`), ...projects.items.map((p) => `/projects/${p.slug}`)];
  return locales.flatMap((l) => paths.map((p) => ({
    url: `${SITE_URL}/${l}${p}`,
    alternates: { languages: { en: `${SITE_URL}/en${p}`, ne: `${SITE_URL}/ne${p}` } },
  })));
}
