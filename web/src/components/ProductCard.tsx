import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import type { Product } from "@/lib/strapi";
import Img from "@/components/Img";

const PREFER = ["Range", "Throughput", "Antenna gain", "Gain", "Band", "Frequency", "Ports", "Speed", "PON ports", "Power out", "Output"];

function keySpecs(p: Product) {
  const specs = p.specs ?? [];
  const picked = PREFER.map((l) => specs.find((s) => s.label === l)).filter(Boolean) as { id: number; label: string; value: string }[];
  const rest = specs.filter((s) => !picked.includes(s) && s.label !== "Model" && s.label !== "Type");
  return [...picked, ...rest].slice(0, 2);
}

export default function ProductCard({ locale, p }: { locale: Locale; p: Product }) {
  const d = t(locale);
  const img = p.images?.[0];
  const href = `/${locale}/products/${p.slug}`;
  return (
    <article className="pc">
      <Link href={href} className="pc-media" tabIndex={-1} aria-hidden="true">
        {img ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <Img className="pc-bg" src={img.url} widths={[128]} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <Img className="pc-img" src={img.url} widths={[384, 640]} sizes="(max-width:720px) 90vw, 320px" />
          </>
        ) : (
          <span className="pc-none">{d.products.title}</span>
        )}
        {p.brand?.name && <span className="pc-brand">{p.brand.name}</span>}
      </Link>
      <div className="pc-body">
        {p.category?.name && <p className="pc-cat">{p.category.name}</p>}
        <h3><Link className="cardlink" href={href}>{p.name}</Link></h3>
        {p.summary && <p className="pc-sum">{p.summary}</p>}
        {keySpecs(p).length > 0 && (
          <ul className="pc-specs">
            {keySpecs(p).map((s) => (<li key={s.id}><span>{s.label}</span>{s.value}</li>))}
          </ul>
        )}
        <div className="pc-actions">
          <Link className="btnd" href={href}>{d.products.viewDetails}</Link>
          <Link className="pc-quote" href={`/${locale}/contact?product=${encodeURIComponent(p.name)}`}>{d.requestQuote}</Link>
        </div>
      </div>
    </article>
  );
}
