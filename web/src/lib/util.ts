import type { Media, SiteSetting } from "./strapi";

export const SITE_URL = process.env.SITE_URL || "https://dopplertrade.com.np";

export function digits(v?: string | null) {
  return (v ?? "").replace(/[^\d+]/g, "");
}
export function waHref(s: SiteSetting, text?: string) {
  const n = digits(s.whatsapp || s.phone).replace(/^\+/, "");
  const full = n.startsWith("977") ? n : `977${n}`;
  return `https://wa.me/${full}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
export function phones(s: SiteSetting) {
  return [s.phone, s.phone2].filter(Boolean) as string[];
}
export function src(m?: Media | null, fallback = "/icon.png") {
  return m?.url ?? fallback;
}
