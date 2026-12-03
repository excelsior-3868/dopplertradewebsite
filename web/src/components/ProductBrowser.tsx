"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import type { Product } from "@/lib/strapi";
import ProductCard from "./ProductCard";

type Sort = "featured" | "name";
type Cat = { slug: string; name: string };

// Lower-case, strip accents, and treat "5 GHz", "5ghz" and "5-GHz" the same.
const norm = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/(\d)[\s-]+(?=[a-z])/g, "$1");

function haystack(p: Product) {
  return {
    name: norm(p.name),
    brand: norm(p.brand?.name ?? ""),
    rest: norm([p.summary, p.category?.name, ...(p.specs ?? []).map((s) => `${s.label} ${s.value}`)].filter(Boolean).join(" ")),
  };
}

export default function ProductBrowser({ locale, products, categories, initial }: {
  locale: Locale; products: Product[]; categories: Cat[]; initial: { q: string; category: string; brand: string; sort: Sort };
}) {
  const d = t(locale).products;
  const [q, setQ] = useState(initial.q);
  const [category, setCategory] = useState(initial.category);
  const [brand, setBrand] = useState(initial.brand);
  const [sort, setSort] = useState<Sort>(initial.sort);
  const input = useRef<HTMLInputElement>(null);

  const index = useMemo(() => products.map((p) => ({ p, h: haystack(p) })), [products]);
  const brands = useMemo(() => [...new Set(products.map((p) => p.brand?.name).filter(Boolean) as string[])].sort(), [products]);
  const tokens = useMemo(() => norm(q).split(/\s+/).filter(Boolean), [q]);

  // Keep the address in sync so a filtered view can be shared or bookmarked.
  useEffect(() => {
    const sp = new URLSearchParams();
    if (q.trim()) sp.set("q", q.trim());
    if (category) sp.set("category", category);
    if (brand) sp.set("brand", brand);
    if (sort !== "featured") sp.set("sort", sort);
    const qs = sp.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
  }, [q, category, brand, sort]);

  // Press "/" anywhere to jump to the search box.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") { e.preventDefault(); input.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const score = (h: ReturnType<typeof haystack>) => {
    let s = 0;
    for (const tk of tokens) {
      if (h.name.includes(tk)) s += 3;
      else if (h.brand.includes(tk)) s += 2;
      else if (h.rest.includes(tk)) s += 1;
      else return -1; // every word must match somewhere
    }
    return s;
  };

  const matchesSearch = useMemo(() => index.map((x) => ({ ...x, s: tokens.length ? score(x.h) : 0 })).filter((x) => x.s >= 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [index, tokens]);

  const visible = useMemo(() => {
    const list = matchesSearch.filter((x) => (!category || x.p.category?.slug === category) && (!brand || x.p.brand?.name === brand));
    return list.sort((a, b) => {
      if (tokens.length && b.s !== a.s) return b.s - a.s;
      if (sort === "name") return a.p.name.localeCompare(b.p.name);
      return Number(!!b.p.featured) - Number(!!a.p.featured);
    }).map((x) => x.p);
  }, [matchesSearch, category, brand, sort, tokens.length]);

  // Counts shown on each chip reflect the current search and brand, so you never click into an empty category.
  const counts = useMemo(() => {
    const base = matchesSearch.filter((x) => !brand || x.p.brand?.name === brand);
    const m: Record<string, number> = {};
    for (const x of base) { const s = x.p.category?.slug; if (s) m[s] = (m[s] ?? 0) + 1; }
    return { all: base.length, m };
  }, [matchesSearch, brand]);

  const filtered = !!(q.trim() || category || brand);
  const reset = () => { setQ(""); setCategory(""); setBrand(""); setSort("featured"); input.current?.focus(); };

  return (
    <div>
      <div className="pb-tools" role="search">
        <div className="pb-search">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input
            ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Escape") setQ(""); }}
            placeholder={d.placeholder} aria-label={d.search} autoComplete="off" enterKeyHint="search"
          />
          {q && (
            <button type="button" className="pb-clear" onClick={() => { setQ(""); input.current?.focus(); }} aria-label={d.clearSearch}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          )}
        </div>
        <label className="pb-select"><span>{d.brand}</span>
          <select value={brand} onChange={(e) => setBrand(e.target.value)}>
            <option value="">{d.allBrands}</option>
            {brands.map((b) => (<option key={b} value={b}>{b}</option>))}
          </select>
        </label>
        <label className="pb-select"><span>{d.sort}</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="featured">{d.sortFeatured}</option>
            <option value="name">{d.sortName}</option>
          </select>
        </label>
      </div>

      <div className="pb-chips" role="group" aria-label={d.category}>
        <button type="button" className={`pb-chip${!category ? " on" : ""}`} aria-pressed={!category} onClick={() => setCategory("")}>{d.all} <b>{counts.all}</b></button>
        {categories.map((c) => (
          <button key={c.slug} type="button" className={`pb-chip${category === c.slug ? " on" : ""}`} aria-pressed={category === c.slug}
            disabled={!counts.m[c.slug] && category !== c.slug} onClick={() => setCategory(category === c.slug ? "" : c.slug)}>
            {c.name} <b>{counts.m[c.slug] ?? 0}</b>
          </button>
        ))}
      </div>

      <p className="pb-count" aria-live="polite">
        {d.showing.replace("{n}", String(visible.length)).replace("{total}", String(products.length))}
        {filtered && <button type="button" className="pb-reset" onClick={reset}>{d.clear}</button>}
      </p>

      {visible.length ? (
        <div className="pg-grid">{visible.map((p) => (<ProductCard key={p.documentId} locale={locale} p={p} />))}</div>
      ) : (
        <div className="pb-empty">
          <h3>{d.none}</h3>
          <p className="muted">{d.noneHelp}</p>
          <button type="button" className="btnd" onClick={reset}>{d.clear}</button>
        </div>
      )}
    </div>
  );
}
