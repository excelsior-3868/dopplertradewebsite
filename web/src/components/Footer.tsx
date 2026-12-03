import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import type { SiteSetting } from "@/lib/strapi";
import { phones, src, digits, waHref } from "@/lib/util";
import { WhatsAppIcon } from "./Icons";
import Rings from "./Rings";
import Img from "@/components/Img";

const si = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export default function Footer({ locale, s, categories, services }: { locale: Locale; s: SiteSetting; categories: { slug: string; name: string }[]; services: { id: string; title: string }[] }) {
  const d = t(locale);
  const l = (p: string) => `/${locale}${p}`;
  return (
    <>
      <footer className="ft">
        <Rings />
        <div className="wrap">
          <div className="f-grid">
            <div className="f-brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <Link className="logo" href={l("")} style={{ color: "#fff" }}><Img className="markimg" src={src(s.logo)} widths={[128]} width={40} height={40} />{d.siteName}</Link>
              <p className="f-legal">{s.legalName}</p>
              <p className="f-blurb">{d.footer.blurb}</p>
              <div className="f-social">
                <a href={waHref(s)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /></a>
                {s.facebookUrl && (
                  <a href={s.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" /></svg>
                  </a>
                )}
                {s.email && (
                  <a href={`mailto:${s.email}`} aria-label={s.email}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
                  </a>
                )}
              </div>
            </div>

            <nav className="f-col" aria-label={d.nav.products}>
              <h4>{d.nav.products}</h4>
              <ul>
                {categories.map((c) => (<li key={c.slug}><Link href={`${l("/products")}?category=${c.slug}`}>{c.name}</Link></li>))}
                <li><Link href={l("/products")}>{d.footer.allProducts}</Link></li>
              </ul>
            </nav>

            <nav className="f-col" aria-label={d.nav.services}>
              <h4>{d.nav.services}</h4>
              <ul>
                {services.map((x) => (<li key={x.id}><Link href={l("/services")}>{x.title}</Link></li>))}
                <li><Link href={l("/services#projects")}>{d.projects.title}</Link></li>
              </ul>
            </nav>

            <nav className="f-col" aria-label={d.footer.company}>
              <h4>{d.footer.company}</h4>
              <ul>
                <li><Link href={l("/gallery")}>{d.nav.gallery}</Link></li>
                <li><Link href={l("/about")}>{d.nav.about}</Link></li>
                <li><Link href={l("/contact")}>{d.nav.contact}</Link></li>
              </ul>
            </nav>

            <div className="f-col f-contact">
              <h4>{d.footer.contact}</h4>
              <ul>
                {s.address && (<li><svg {...si}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg><span>{s.address}</span></li>)}
                {phones(s).map((p) => (<li key={p}><svg {...si}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg><a href={`tel:+977${digits(p)}`}>{p}</a></li>))}
                {s.email && (<li><svg {...si}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg><a href={`mailto:${s.email}`}>{s.email}</a></li>)}
              </ul>
            </div>
          </div>

          <div className="f-bar">
            <span>© {new Date().getFullYear()} {s.legalName} {d.footer.rights}</span>
            <span className="f-links">
              <Link href={l("/privacy")}>{d.legal.privacy}</Link>
              <Link href={l("/terms")}>{d.legal.terms}</Link>
              <a href="#top" className="f-top">{d.footer.top}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg>
              </a>
            </span>
          </div>
        </div>
      </footer>
      <a className="wa" href={waHref(s)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /></a>
    </>
  );
}
