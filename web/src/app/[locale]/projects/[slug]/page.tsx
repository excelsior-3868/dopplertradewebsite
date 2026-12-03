import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Banner from "@/components/Banner";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { list, q, type Project } from "@/lib/strapi";
import { pageMeta } from "@/lib/seo";
import Img from "@/components/Img";

export const revalidate = 60;
export function generateStaticParams() { return []; } // render on first request, then cache

async function load(locale: Locale, slug: string) {
  const { items } = await list<Project>(q.project(slug), locale);
  return items[0] ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const p = await load(locale, slug);
  if (!p) return {};
  return pageMeta(locale, `/projects/${slug}`, p.title, p.summary, p.cover?.url);
}

export default async function ProjectPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const p = await load(locale, slug);
  if (!p) notFound();
  const d = t(locale);
  const sections: [string, string | null | undefined][] = [[d.projects.problem, p.problem], [d.projects.built, p.solution], [d.projects.result, p.result]];
  return (
    <>
      <Banner visible locale={locale} title={p.title} trail={[{ label: d.projects.title, href: `/${locale}/services#projects` }, { label: p.title }]} />
      {p.cover && (
        <section className="sec" style={{ paddingBottom: 40 }}>
          <div className="wrap"><Img className="photo" src={p.cover.url} alt={p.cover.alternativeText || p.title} widths={[1080, 1920]} sizes="(max-width:1200px) 100vw, 1136px" priority style={{ height: "min(440px,60vw)" }} /></div>
        </section>
      )}
      <section className="sec" style={{ paddingTop: 24 }}>
        <div className="wrap two">
          <div style={{ flex: "2 1 520px", minWidth: 0 }}>
            {sections.filter(([, v]) => v).map(([h, v]) => (<div key={h} style={{ marginBottom: 28 }}><h2 style={{ fontSize: 28, marginBottom: 10 }}>{h}</h2><p className="muted">{v}</p></div>))}
          </div>
          <div style={{ flex: "1 1 280px", minWidth: 0 }}>
            <div className="card"><div className="cardb">
              <h3 style={{ marginTop: 0 }}>{d.projects.details}</h3>
              {p.client && <div className="spec"><span>{d.projects.client}</span><span>{p.client}</span></div>}
              {p.year && <div className="spec"><span>{d.projects.year}</span><span>{p.year}</span></div>}
              <div className="spec"><span>{d.projects.type}</span><span>{d.projects[(p.type ?? "network") as "app" | "web" | "network"]}</span></div>
              {(p.playStoreUrl || p.appStoreUrl) && (
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 20 }}>
                  {p.playStoreUrl && <a className="btnd" style={{ minHeight: 42, padding: "0 20px" }} href={p.playStoreUrl} rel="noopener noreferrer" target="_blank">{d.projects.playStore}</a>}
                  {p.appStoreUrl && <a className="btnd" style={{ minHeight: 42, padding: "0 20px" }} href={p.appStoreUrl} rel="noopener noreferrer" target="_blank">{d.projects.appStore}</a>}
                </div>
              )}
            </div></div>
          </div>
        </div>
      </section>
      {!!p.gallery?.length && (
        <section className="sec alt" style={{ padding: "64px 0" }}>
          <div className="wrap"><div className="sh" style={{ marginBottom: 32 }}><h2>{d.projects.screens}</h2><div className="bar" /></div>
            <div className="grid4">{p.gallery.map((g) => (
              // eslint-disable-next-line @next/next/no-img-element
              <Img key={g.url} className="photo" src={g.url} alt={g.alternativeText || p.title} widths={[384, 640, 1080]} sizes="(max-width:720px) 100vw, 380px" style={{ height: 260 }} />
            ))}</div>
          </div>
        </section>
      )}
      <section className="cta"><div className="wrap ctain"><h2 style={{ fontSize: 30 }}>{d.projects.similar}</h2><Link className="btnd" href={`/${locale}/contact`}>{d.sendInquiry}</Link></div></section>
    </>
  );
}
