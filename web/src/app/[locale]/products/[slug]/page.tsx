import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Banner from "@/components/Banner";
import Blocks from "@/components/Blocks";
import ProductCard from "@/components/ProductCard";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { getSettings, list, q, type Product } from "@/lib/strapi";
import { pageMeta } from "@/lib/seo";
import { waHref } from "@/lib/util";
import Img from "@/components/Img";

export const revalidate = 60;
export function generateStaticParams() { return []; } // render on first request, then cache

async function load(locale: Locale, slug: string) {
  const { items } = await list<Product>(q.product(slug), locale);
  return items[0] ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const p = await load(locale, slug);
  if (!p) return {};
  return pageMeta(locale, `/products/${slug}`, p.name, p.summary, p.images?.[0]?.url);
}

export default async function ProductPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const [p, s, all] = await Promise.all([load(locale, slug), getSettings(locale), list<Product>(q.products, locale)]);
  if (!p) notFound();
  const d = t(locale);
  const related = all.items.filter((x) => x.slug !== slug && (x.category?.slug === p.category?.slug || x.brand?.name === p.brand?.name)).slice(0, 3);
  const imgs = p.images ?? [];
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.summary, brand: p.brand ? { "@type": "Brand", name: p.brand.name } : undefined, image: imgs.map((i) => i.url) };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Banner locale={locale} title={p.name} trail={[{ label: d.products.title, href: `/${locale}/products` }, { label: p.name }]} />
      <section className="sec">
        <div className="wrap two">
          <div style={{ flex: "1 1 460px", minWidth: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {imgs[0] && <Img className="photo" src={imgs[0].url} alt={imgs[0].alternativeText || p.name} widths={[640, 1080, 1920]} sizes="(max-width:900px) 100vw, 560px" priority style={{ maxHeight: 460, objectFit: "contain", background: "#fff", border: "1px solid #E5E9F0" }} />}
            {imgs.length > 1 && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: 12, marginTop: 12 }}>
                {imgs.slice(1, 5).map((im) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <Img key={im.url} className="photo" src={im.url} alt={im.alternativeText || p.name} widths={[256]} style={{ height: 84 }} />
                ))}
              </div>
            )}
          </div>
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <p className="meta">{[p.brand?.name, p.category?.name].filter(Boolean).join(" · ")}</p>
            <h2 style={{ fontSize: 34, margin: "6px 0 16px" }}>{p.name}</h2>
            {p.summary && <p className="muted">{p.summary}</p>}
            {!!p.specs?.length && (
              <div style={{ marginTop: 20, borderTop: "1px solid #E5E9F0" }} role="table" aria-label={d.products.specs}>
                {p.specs.map((sp) => (<div className="spec" role="row" key={sp.id}><span role="cell">{sp.label}</span><span role="cell">{sp.value}</span></div>))}
              </div>
            )}
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 28 }}>
              <Link className="btn" href={`/${locale}/contact?product=${encodeURIComponent(p.name)}`}>{d.requestQuote}</Link>
              <a className="btnd" href={waHref(s, p.name)} target="_blank" rel="noopener noreferrer">{d.whatsappUs}</a>
            </div>
          </div>
        </div>
      </section>
      {(p.description?.length || p.datasheet) && (
        <section className="sec alt" style={{ padding: "64px 0" }}>
          <div className="wrap two">
            <div style={{ flex: "2 1 480px" }}><h3 style={{ fontSize: 24, marginBottom: 12 }}>{d.products.description}</h3><Blocks blocks={p.description} /></div>
            {p.datasheet && (
              <div style={{ flex: "1 1 280px" }}><div className="card"><div className="cardb"><h3 style={{ marginTop: 0 }}>{d.products.datasheet}</h3><a className="btnd" style={{ marginTop: 16, minHeight: 44 }} href={p.datasheet.url}>{d.products.download}</a></div></div></div>
            )}
          </div>
        </section>
      )}
      {related.length > 0 && (
        <section className="sec"><div className="wrap"><div className="sh"><h2>{d.products.related}</h2><div className="bar" /></div><div className="grid3">{related.map((x) => (<ProductCard key={x.documentId} locale={locale} p={x} />))}</div></div></section>
      )}
    </>
  );
}
