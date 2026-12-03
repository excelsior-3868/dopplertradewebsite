import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import HeroCarousel from "@/components/HeroCarousel";
import { Icon } from "@/components/Icons";
import ProductCard from "@/components/ProductCard";
import Rings from "@/components/Rings";
import { isLocale, t } from "@/lib/i18n";
import { getSettings, list, q, type Brand, type GalleryItem, type Product, type Project, type Service, type Testimonial } from "@/lib/strapi";
import { pageMeta } from "@/lib/seo";
import { phones, SITE_URL } from "@/lib/util";
import Img from "@/components/Img";

export const revalidate = 60; // cached for 60s, so pages can be prefetched and open instantly

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const s = await getSettings(locale);
  return pageMeta(locale, "", `${t(locale).siteName} | ${s.tagline ?? ""}`, s.aboutText, s.heroImage?.url);
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = t(locale);
  const [s, services, products, brands, projects, tm, gallery] = await Promise.all([
    getSettings(locale),
    list<Service>(q.services, locale),
    list<Product>(q.products, locale),
    list<Brand>(q.brands, "en"),
    list<Project>(q.projects, locale),
    list<Testimonial>(q.testimonials, locale),
    list<GalleryItem>(q.gallery, locale),
  ]);
  const slides = gallery.items.filter((g) => g.group === "installations").slice(0, 6).map((g) => ({ url: g.image.url, alt: g.caption || g.image.alternativeText || "" }));
  if (!slides.length && s.heroImage) slides.push({ url: s.heroImage.url, alt: s.heroImage.alternativeText || "" });

  const featured = products.items.filter((p) => p.featured);
  const shown = [...featured, ...products.items.filter((p) => !p.featured)].slice(0, 6);
  const brandCount = new Map<string, number>();
  for (const p of products.items) if (p.brand?.name) brandCount.set(p.brand.name, (brandCount.get(p.brand.name) ?? 0) + 1);
  const brandNames = brands.items.map((b) => b.name).filter((n) => n !== "Doppler Trade" && brandCount.has(n));
  const l = (p: string) => `/${locale}${p}`;
  const ld = {
    "@context": "https://schema.org", "@type": "Organization", name: s.legalName, url: SITE_URL, email: s.email,
    telephone: s.phone, logo: s.logo ? `${SITE_URL}${s.logo.url}` : undefined, sameAs: s.facebookUrl ? [s.facebookUrl] : undefined,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <section className="hero">
        <Rings live />
        <div className="wrap heroin">
          <div style={{ flex: "1 1 480px", minWidth: 0 }}>
            <span className="badge">{d.heroBadge}</span>
            <h1>{s.tagline}</h1>
            <p style={{ margin: "20px 0 32px", fontSize: 18, color: "#CBD5E8", maxWidth: 520 }}>{d.heroLead}</p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Link className="btn" href={l("/contact")}>{d.getQuote}</Link>
              <Link className="btnw" href={l("/services#projects")}>{d.viewWork}</Link>
            </div>
          </div>
          <div style={{ flex: "1 1 380px", minWidth: 0 }}>
            <HeroCarousel slides={slides} labels={d.carousel} />
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="strip">
          <div className="sitem"><div className="ico"><Icon name="network" /></div><div><h3 style={{ fontSize: 18 }}>{d.strip.equipment[0]}</h3><p className="meta" style={{ marginTop: 6 }}>{d.strip.equipment[1]}</p></div></div>
          <div className="sitem"><div className="ico"><Icon name="code" /></div><div><h3 style={{ fontSize: 18 }}>{d.strip.software[0]}</h3><p className="meta" style={{ marginTop: 6 }}>{d.strip.software[1]}</p></div></div>
          <div className="sitem gold"><div className="ico"><Icon name="phone" /></div><div><h3 style={{ fontSize: 18 }}>{d.strip.call}</h3><p style={{ marginTop: 6, fontWeight: 600, color: "#0F1B33" }}>{phones(s).join(" / ")}</p></div></div>
        </div>
      </div>

      {brandNames.length > 0 && (
        <section className="sec alt brands-sec" aria-label={d.brandsTitle}>
          <div className="wrap">
            <div className="sh"><h2>{d.brandsTitle}</h2><div className="bar" /><p>{d.home.brandsLead}</p></div>
            <div className="brandgrid">
              {brandNames.map((n) => {
                const c = brandCount.get(n) ?? 0;
                return (
                  <Link key={n} className="brandcell" href={`/${locale}/products?brand=${encodeURIComponent(n)}`}>
                    <span className="brandname">{n}</span>
                    <span className="brandcount">{(c === 1 ? d.home.brandOne : d.home.brandMany).replace("{n}", String(c))}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="sec" style={{ paddingTop: 36 }}>
        <div className="wrap two" style={{ alignItems: "center" }}>
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {s.aboutImage && <Img className="photo about-ph" src={s.aboutImage.url} alt={s.aboutImage.alternativeText || ""} widths={[640, 1080, 1920]} sizes="(max-width:900px) 100vw, 560px" style={{ height: 460 }} />}
          </div>
          <div style={{ flex: "1 1 460px", minWidth: 0 }}>
            <h2 style={{ fontSize: "clamp(26px,3.2vw,36px)", letterSpacing: "-.5px" }}>{s.aboutTitle}</h2>
            <div style={{ width: 48, height: 4, background: "#F5B400", borderRadius: 2, margin: "14px 0 18px" }} />
            <p className="muted">{s.aboutText}</p>
            <div className="cap-grid">
              {d.home.caps.map(([icon, title, text]) => (
                <div className="cap" key={title}><div className="ico"><Icon name={icon} /></div><div><h3>{title}</h3><p>{text}</p></div></div>
              ))}
            </div>
            <div style={{ marginTop: 28 }}><Link className="btnd" href={l("/about")}>{d.readStory}</Link></div>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="sh sh-row"><div><h2>{d.servicesTitle}</h2><div className="bar" /><p>{d.servicesLead}</p></div><Link className="more" href={l("/services")}>{d.home.allServices}</Link></div>
          <div className="hsv-grid">
            {services.items.map((sv, i) => (
              <Link className="hsv" href={l("/services")} key={sv.documentId}>
                <span className="hsv-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="hsv-ico"><Icon name={sv.icon ?? "code"} /></span>
                <h3>{sv.title}</h3>
                <p>{sv.summary}</p>
                <span className="hsv-go" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {shown.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <div className="sh sh-row"><div><h2>{d.featuredProducts}</h2><div className="bar" /><p>{d.featuredLead}</p></div><Link className="more" href={l("/products")}>{d.home.allProducts.replace("{n}", String(products.items.length))}</Link></div>
            <div className="pg-grid">{shown.map((p) => (<ProductCard key={p.documentId} locale={locale} p={p} />))}</div>
          </div>
        </section>
      )}

      {projects.items.length > 0 && (
        <section className="sec alt">
          <div className="wrap">
            <div className="sh sh-row"><div><h2>{d.recentProjects}</h2><div className="bar" /><p>{d.recentLead}</p></div><Link className="more" href={l("/services#projects")}>{d.home.allProjects}</Link></div>
            <div className="grid3">
              {projects.items.slice(0, 3).map((p) => (
                <article className="card" key={p.documentId}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {p.cover && <Img className="cardimg" style={{ height: 220 }} src={p.cover.url} alt={p.cover.alternativeText || p.title} widths={[384, 640, 1080]} sizes="(max-width:720px) 100vw, 380px" />}
                  <div className="cardb"><p className="meta">{p.summary}</p><h3 style={{ marginTop: 6 }}>{p.title}</h3><Link className="more" href={l(`/projects/${p.slug}`)}>{d.viewCase}</Link></div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {tm.items.length > 0 && (
        <section className="sec dark">
          <div className="wrap">
            <div className="sh"><h2>{d.clientsSay}</h2><div className="bar" /></div>
            <figure style={{ maxWidth: 760, margin: 0 }}>
              <blockquote style={{ margin: 0, fontFamily: "var(--font-poppins)", fontSize: 24, lineHeight: 1.5, color: "#fff" }}>“{tm.items[0].quote}”</blockquote>
              <figcaption style={{ marginTop: 20 }}><span style={{ color: "#F5B400", fontWeight: 600 }}>{tm.items[0].name}</span><br /><span style={{ fontSize: 14, color: "#B6C0D4" }}>{[tm.items[0].role, tm.items[0].company].filter(Boolean).join(", ")}</span></figcaption>
            </figure>
          </div>
        </section>
      )}

      <CtaBand locale={locale} s={s} />
    </>
  );
}
