import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Rings from "@/components/Rings";
import ContactForm from "@/components/ContactForm";
import { isLocale, t } from "@/lib/i18n";
import { getSettings } from "@/lib/strapi";
import { pageMeta } from "@/lib/seo";
import { digits, phones, waHref } from "@/lib/util";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMeta(locale, "/contact", t(locale).contact.title, t(locale).contact.formLead);
}

export default async function Contact({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ product?: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { product } = await searchParams;
  const d = t(locale);
  const s = await getSettings(locale);
  return (
    <>
      <section className="svhero">
        <Rings />
        <div className="wrap svhero-in">
          <span className="svhero-kicker">{d.nav.contact}</span>
          <h1>{d.heads.contact.tagline}</h1>
          <p>{d.heads.contact.sub}</p>
        </div>
      </section>
      <section className="sec svgrid-sec ctsec"><div className="wrap two ctrow">
        <div style={{ flex: "3 1 480px", minWidth: 0 }}>
          <div className="card"><div className="cardb" style={{ padding: 36 }}>
            <h2 style={{ fontSize: 26 }}>{d.contact.formTitle}</h2>
            <ContactForm locale={locale} productName={product?.slice(0, 200)} whatsappHref={waHref(s)} />
          </div></div>
        </div>
        <div style={{ flex: "2 1 340px", minWidth: 0 }}>
          <div className="card" style={{ background: "#0F1B33", border: 0 }}><div className="cardb" style={{ padding: 36 }}>
            <h2 style={{ fontSize: 24, color: "#fff" }}>{s.legalName}</h2>
            {s.address && <p style={{ marginTop: 20, color: "#E6EBF5" }}><span className="meta" style={{ color: "#B6C0D4" }}>{d.contact.address}</span><br />{s.address}</p>}
            {phones(s).map((p) => (<p key={p} style={{ marginTop: 12 }}><a style={{ color: "#fff" }} href={`tel:+977${digits(p)}`}>{p}</a></p>))}
            {s.email && <p style={{ marginTop: 12 }}><a style={{ color: "#F5B400" }} href={`mailto:${s.email}`}>{s.email}</a></p>}
            {s.openingHours && <p style={{ marginTop: 12, color: "#B6C0D4" }}>{d.contact.hours}: {s.openingHours}</p>}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
              <a className="btn" style={{ minHeight: 44, padding: "0 22px" }} href={waHref(s)} target="_blank" rel="noopener noreferrer">{d.contact.whatsapp}</a>
              {s.facebookUrl && <a className="btnw" style={{ minHeight: 44, padding: "0 22px" }} href={s.facebookUrl} target="_blank" rel="noopener noreferrer">{d.contact.facebook}</a>}
            </div>
          </div></div>
          {s.mapUrl && <iframe title="Map" src={s.mapUrl} style={{ width: "100%", height: 240, border: 0, borderRadius: 10, marginTop: 24 }} loading="lazy" />}
        </div>
      </div></section>
    </>
  );
}
