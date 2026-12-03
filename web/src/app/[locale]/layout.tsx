import type { Metadata } from "next";
import { Inter, Poppins, Noto_Sans_Devanagari } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NavProgress from "@/components/NavProgress";
import { isLocale, t } from "@/lib/i18n";
import { getSettings, list, q, type Category, type Product, type Service, type Testimonial } from "@/lib/strapi";
import { SITE_URL } from "@/lib/util";

export const revalidate = 60;
// Nothing is prerendered at build (the CMS is not reachable then). An empty list still lets Next
// render each page on first request and cache it, instead of rendering on every request.
export function generateStaticParams() { return []; } // cached for 60s, so pages can be prefetched and open instantly

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-poppins", display: "swap" });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva", display: "swap" });

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "en";
  const s = await getSettings(l);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${t(l).siteName} | ${s.tagline ?? "Telecom equipment and software"}`, template: `%s | ${t(l).siteName}` },
    description: s.aboutText ?? undefined,
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [s, tm, cats, prods, svs] = await Promise.all([getSettings(locale), list<Testimonial>(q.testimonials, locale), list<Category>(q.categories, locale), list<Product>(q.products, locale), list<Service>(q.services, locale)]);
  // Network first, then the software services, otherwise in CMS order.
  const isNet = (x: Service) => x.icon === "network" || /network|नेटवर्क/i.test(x.title);
  const services = [...svs.items.filter(isNet), ...svs.items.filter((x) => !isNet(x))].map((x) => ({ id: x.documentId, title: x.title }));
  const used = new Set(prods.items.map((p) => p.category?.slug).filter(Boolean));
  const categories = cats.items.filter((c) => used.has(c.slug)).map((c) => ({ slug: c.slug, name: c.name }));
  return (
    <html lang={locale} className={`${inter.variable} ${poppins.variable} ${deva.variable}`}>
      <body id="top">
        <NavProgress />
        <Header locale={locale} s={s} hasTestimonials={tm.items.length > 0} />
        <main id="main">{children}</main>
        <Footer locale={locale} s={s} categories={categories} services={services} />
      </body>
    </html>
  );
}
