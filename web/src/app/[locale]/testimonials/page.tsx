import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import CtaBand from "@/components/CtaBand";
import { isLocale, t } from "@/lib/i18n";
import { getSettings, list, q, type Testimonial } from "@/lib/strapi";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60; // cached for 60s, so pages can be prefetched and open instantly

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMeta(locale, "/testimonials", t(locale).clientsSay);
}

export default async function Testimonials({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = t(locale);
  const [s, tm] = await Promise.all([getSettings(locale), list<Testimonial>(q.testimonials, locale)]);
  if (!tm.items.length) notFound();
  return (
    <>
      <PageHead title={d.heads.testimonials.tagline} sub={d.heads.testimonials.sub} />
      <section className="sec"><div className="wrap">
        <div className="grid3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))" }}>
          {tm.items.map((x) => (
            <figure className="q" key={x.documentId} style={{ margin: 0 }}>
              <blockquote style={{ margin: 0, fontFamily: "var(--font-poppins)", fontSize: 20, lineHeight: 1.5, color: "#0F1B33" }}>“{x.quote}”</blockquote>
              <figcaption style={{ marginTop: 16 }}><strong>{x.name}</strong><br /><span className="meta">{[x.role, x.company].filter(Boolean).join(", ")}</span></figcaption>
            </figure>
          ))}
        </div>
      </div></section>
      <CtaBand locale={locale} s={s} />
    </>
  );
}
