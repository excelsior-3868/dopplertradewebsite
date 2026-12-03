import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Rings from "@/components/Rings";
import CtaBand from "@/components/CtaBand";
import { isLocale, t } from "@/lib/i18n";
import { getSettings } from "@/lib/strapi";
import { pageMeta } from "@/lib/seo";
import { src } from "@/lib/util";
import Img from "@/components/Img";

export const revalidate = 60; // cached for 60s, so pages can be prefetched and open instantly

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const s = await getSettings(locale);
  return pageMeta(locale, "/about", s.aboutTitle ?? t(locale).about.title, s.aboutText, s.aboutImage?.url);
}

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = t(locale);
  const s = await getSettings(locale);
  return (
    <>
      <section className="svhero">
        <Rings />
        <div className="wrap svhero-in">
          <span className="svhero-kicker">{d.nav.about}</span>
          <h1>{d.heads.about.tagline}</h1>
          <p>{[s.legalName, s.address].filter(Boolean).join(", ")}</p>
        </div>
      </section>
      <section className="sec svgrid-sec abtsec"><div className="wrap two abtpanel">
        <div style={{ flex: "1 1 420px", minWidth: 0 }}>{s.aboutImage && <Img className="photo" src={s.aboutImage.url} alt={s.aboutImage.alternativeText || ""} widths={[640, 1080, 1920]} sizes="(max-width:900px) 100vw, 560px" priority style={{ height: 420 }} />}</div>
        <div style={{ flex: "1 1 440px", minWidth: 0 }}>
          <h2 style={{ fontSize: 32 }}>{d.about.story}</h2>
          <div style={{ width: 56, height: 4, background: "#F5B400", borderRadius: 2, margin: "16px 0 20px" }} />
          <p className="muted">{s.aboutText}</p>
          <div style={{ marginTop: 24, borderTop: "1px solid #E5E9F0" }}>
            <div className="spec"><span>{d.about.legalName}</span><span>{s.legalName}</span></div>
            {s.foundedYear && <div className="spec"><span>{d.about.founded}</span><span>{s.foundedYear}</span></div>}
            {s.address && <div className="spec"><span>{d.about.location}</span><span>{s.address}</span></div>}
            {s.email && <div className="spec"><span>{d.about.email}</span><span>{s.email}</span></div>}
          </div>
        </div>
      </div></section>
      <section className="sec alt"><div className="wrap two" style={{ alignItems: "center" }}>
        <div style={{ flex: "0 0 200px" }}><Img src={src(s.logo)} alt="Doppler Trade logo" widths={[256]} width={200} height={200} style={{ display: "block", width: 200, height: 200, borderRadius: "50%", objectFit: "cover", background: "#fff" }} /></div>
        <div style={{ flex: "1 1 420px" }}><h2 style={{ fontSize: 28 }}>{d.about.swirl}</h2><p className="muted" style={{ marginTop: 12 }}>{d.about.swirlText}</p></div>
      </div></section>
      <CtaBand locale={locale} s={s} title={d.about.talk} lead={d.about.reply} />
    </>
  );
}
