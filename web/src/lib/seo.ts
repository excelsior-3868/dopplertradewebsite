import type { Metadata } from "next";
import type { Locale } from "./i18n";
import { SITE_URL } from "./util";

export function pageMeta(locale: Locale, path: string, title: string, description?: string | null, image?: string | null): Metadata {
  const url = `${SITE_URL}/${locale}${path}`;
  return {
    title,
    description: description ?? undefined,
    alternates: { canonical: url, languages: { en: `${SITE_URL}/en${path}`, ne: `${SITE_URL}/ne${path}` } },
    openGraph: {
      title, description: description ?? undefined, url, siteName: "Doppler Trade", locale: locale === "ne" ? "ne_NP" : "en_US", type: "website",
      images: image ? [{ url: image.startsWith("http") ? image : `${SITE_URL}${image}` }] : undefined,
    },
  };
}
