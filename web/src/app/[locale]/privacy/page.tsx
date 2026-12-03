import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Banner from "@/components/Banner";
import Blocks from "@/components/Blocks";
import { isLocale, t } from "@/lib/i18n";
import { one, type LegalPage } from "@/lib/strapi";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60; // cached for 60s, so pages can be prefetched and open instantly

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMeta(locale, "/privacy", t(locale).legal.privacy);
}

export default async function Privacy({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = t(locale);
  const { item } = await one<LegalPage>("privacy-page", locale);
  if (!item) notFound();
  return (
    <>
      <Banner visible locale={locale} title={item.title} trail={[{ label: d.legal.privacy }]} />
      <section className="sec"><div className="wrap two">
        <div style={{ flex: "0 0 220px", minWidth: 0 }}>
          <div className="chips"><span className="pill on">{d.legal.privacy}</span><Link className="pill" href={`/${locale}/terms`}>{d.legal.terms}</Link></div>
          {item.lastUpdated && <p className="note" style={{ marginTop: 16 }}>{d.legal.updated}: {item.lastUpdated}</p>}
        </div>
        <div style={{ flex: "1 1 560px", minWidth: 0, maxWidth: 740 }}><Blocks blocks={item.body} /></div>
      </div></section>
    </>
  );
}
