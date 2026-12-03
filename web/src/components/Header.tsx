import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import type { SiteSetting } from "@/lib/strapi";
import { src } from "@/lib/util";
import Nav from "./Nav";
import Img from "@/components/Img";

export default function Header({ locale, s, hasTestimonials }: { locale: Locale; s: SiteSetting; hasTestimonials: boolean }) {
  const d = t(locale);
  const items = [
    { href: "", label: d.nav.home },
    { href: "/products", label: d.nav.products },
    { href: "/services", label: d.nav.services },
    { href: "/gallery", label: d.nav.gallery },
    ...(hasTestimonials ? [{ href: "/testimonials", label: d.nav.testimonials }] : []),
    { href: "/about", label: d.nav.about },
    { href: "/contact", label: d.nav.contact },
  ];
  return (
    <>
      <a className="skip" href="#main">{d.skip}</a>
      <header className="hdr">
        <div className="wrap hdin">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <Link className="logo" href={`/${locale}`}><Img className="markimg" src={src(s.logo)} widths={[128]} width={40} height={40} priority />{d.siteName}</Link>
          <Nav locale={locale} items={items} cta={{ href: `/${locale}/contact`, label: d.getQuote }} menuLabel={d.menu} />
          <Link className="btn hd-cta" href={`/${locale}/contact`}>{d.getQuote}</Link>
        </div>
      </header>
    </>
  );
}
