import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import Rings from "@/components/Rings";
import ProductBrowser from "@/components/ProductBrowser";
import { isLocale, t } from "@/lib/i18n";
import { getSettings, list, q, type Category, type Product } from "@/lib/strapi";
import { pageMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMeta(locale, "/products", t(locale).products.title, t(locale).featuredLead);
}

export default async function Products({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const sp = await searchParams;
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string).slice(0, 120) : "");
  const d = t(locale);
  const [s, all, cats] = await Promise.all([getSettings(locale), list<Product>(q.products, locale), list<Category>(q.categories, locale)]);
  // Only offer categories that have products, with names in the current language when available.
  const used = new Set(all.items.map((p) => p.category?.slug).filter(Boolean));
  const nameBySlug = new Map(cats.items.map((c) => [c.slug, c.name]));
  const categories = [...used].map((slug) => ({ slug: slug as string, name: nameBySlug.get(slug as string) ?? all.items.find((p) => p.category?.slug === slug)?.category?.name ?? (slug as string) }));

  return (
    <>
      <section className="svhero">
        <Rings />
        <div className="wrap svhero-in">
          <span className="svhero-kicker">{d.nav.products}</span>
          <h1>{d.products.tagline}</h1>
          <p>{d.products.taglineSub}</p>
        </div>
      </section>
      <section className="sec svgrid-sec pbsec">
        <div className="wrap">
          <ProductBrowser
            locale={locale} products={all.items} categories={categories}
            initial={{ q: one("q"), category: one("category"), brand: one("brand"), sort: one("sort") === "name" ? "name" : "featured" }}
          />
        </div>
      </section>
      <CtaBand locale={locale} s={s} title={d.products.cantFind} lead={d.products.cantFindLead} />
    </>
  );
}
