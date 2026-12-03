import type { Locale } from "@/lib/i18n";

// No bar any more. Every page keeps an <h1> for search engines and screen readers.
// Pages whose content has no visible heading of its own pass `visible` to show a plain title line.
export default function Banner({ title, visible = false }: { locale?: Locale; title: string; trail?: { label: string; href?: string }[]; visible?: boolean }) {
  if (!visible) return <h1 className="sr-only">{title}</h1>;
  return (
    <div className="wrap pagehead">
      <h1>{title}</h1>
    </div>
  );
}
