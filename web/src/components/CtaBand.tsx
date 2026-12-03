import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import type { SiteSetting } from "@/lib/strapi";
import { waHref } from "@/lib/util";

export default function CtaBand({ locale, s, title, lead }: { locale: Locale; s: SiteSetting; title?: string; lead?: string }) {
  const d = t(locale);
  return (
    <section className="cta">
      <div className="wrap ctain">
        <div>
          <h2 style={{ fontSize: 30 }}>{title ?? d.ctaTitle}</h2>
          <p style={{ marginTop: 6 }}>{lead ?? d.ctaLead}</p>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <Link className="btnd" href={`/${locale}/contact`}>{d.sendInquiry}</Link>
          <a className="btnd" style={{ background: "#fff", color: "#0F1B33" }} href={waHref(s)} target="_blank" rel="noopener noreferrer">{d.whatsappUs}</a>
        </div>
      </div>
    </section>
  );
}
