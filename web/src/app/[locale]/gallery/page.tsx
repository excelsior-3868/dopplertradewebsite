import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Rings from "@/components/Rings";
import GalleryGrid from "@/components/GalleryGrid";
import { isLocale, t } from "@/lib/i18n";
import { list, q, type GalleryItem } from "@/lib/strapi";
import { pageMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMeta(locale, "/gallery", t(locale).gallery.title);
}

export default async function Gallery({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ group?: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { group } = await searchParams;
  const d = t(locale);
  const all = await list<GalleryItem>(q.gallery, locale);
  const items = group ? all.items.filter((i) => i.group === group) : all.items;
  const filters: [string, string][] = [["", d.gallery.all], ["installations", d.gallery.installations], ["products", d.gallery.products], ["events", d.gallery.events]];
  return (
    <>
      <section className="svhero">
        <Rings />
        <div className="wrap svhero-in">
          <span className="svhero-kicker">{d.nav.gallery}</span>
          <h1>{d.heads.gallery.tagline}</h1>
          <p>{d.heads.gallery.sub}</p>
        </div>
      </section>
      <section className="sec svgrid-sec glsec"><div className="wrap">
        <div className="pb-chips pjchips" role="group" aria-label={d.gallery.title}>
          {filters.map(([v, label]) => {
            const n = v ? all.items.filter((i) => i.group === v).length : all.items.length;
            const on = (group ?? "") === v;
            return (
              <Link key={v} className={`pb-chip${on ? " on" : ""}`} href={`/${locale}/gallery${v ? `?group=${v}` : ""}`} aria-current={on ? "true" : undefined}>{label} <b>{n}</b></Link>
            );
          })}
        </div>
        <GalleryGrid locale={locale} photos={items.map((i) => ({ url: i.image.url, alt: i.image.alternativeText || i.caption || "", caption: i.caption }))} />
      </div></section>
    </>
  );
}
