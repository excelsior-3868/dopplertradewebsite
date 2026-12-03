"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

export default function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  const path = usePathname() || `/${locale}`;
  const rest = path.replace(/^\/(en|ne)/, "") || "";
  return (
    <span className="langsw" role="group" aria-label={label}>
      <Link href={`/en${rest}`} hrefLang="en" lang="en" aria-current={locale === "en" ? "true" : undefined} style={{ color: locale === "en" ? "#F5B400" : "#E6EBF5" }}>EN</Link>
      {" | "}
      <Link href={`/ne${rest}`} hrefLang="ne" lang="ne" aria-current={locale === "ne" ? "true" : undefined} style={{ color: locale === "ne" ? "#F5B400" : "#E6EBF5" }}>नेपाली</Link>
    </span>
  );
}
