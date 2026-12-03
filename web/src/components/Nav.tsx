"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

export type NavItem = { href: string; label: string };

export default function Nav({ locale, items, cta, menuLabel }: { locale: Locale; items: NavItem[]; cta: { href: string; label: string }; menuLabel: string }) {
  const path = usePathname() || "";
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-menu" aria-label={menuLabel} onClick={() => setOpen((o) => !o)}>
        {open ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        )}
      </button>
      <nav id="site-menu" className={`menu${open ? " open" : ""}`} aria-label="Main">
        {items.map((it) => {
          const full = `/${locale}${it.href}`;
          const current = it.href === "" ? path === `/${locale}` : path === full || path.startsWith(`${full}/`);
          return (
            <Link key={it.href} href={full} aria-current={current ? "page" : undefined}>{it.label}</Link>
          );
        })}
        <Link className="btn menu-cta" href={cta.href}>{cta.label}</Link>
      </nav>
    </>
  );
}
