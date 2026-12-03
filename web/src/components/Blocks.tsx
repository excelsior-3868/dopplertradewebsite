import type { Block } from "@/lib/strapi";

type Child = { type: string; text?: string; bold?: boolean; italic?: boolean; underline?: boolean; url?: string; children?: Child[] };

function Inline({ nodes }: { nodes: Child[] }) {
  return (
    <>
      {nodes.map((n, i) => {
        if (n.type === "link") {
          return (<a key={i} href={n.url} rel="noopener noreferrer" style={{ textDecoration: "underline" }}><Inline nodes={n.children ?? []} /></a>);
        }
        let el: React.ReactNode = n.text ?? "";
        if (n.bold) el = <strong>{el}</strong>;
        if (n.italic) el = <em>{el}</em>;
        if (n.underline) el = <u>{el}</u>;
        return <span key={i}>{el}</span>;
      })}
    </>
  );
}

export default function Blocks({ blocks }: { blocks?: Block[] | null }) {
  if (!blocks?.length) return null;
  return (
    <div className="prose">
      {(blocks as unknown as { type: string; level?: number; format?: string; children?: Child[] }[]).map((b, i) => {
        const kids = b.children ?? [];
        if (b.type === "heading") return b.level === 3 ? <h3 key={i} style={{ fontSize: 20, margin: "20px 0 8px" }}><Inline nodes={kids} /></h3> : <h2 key={i}><Inline nodes={kids} /></h2>;
        if (b.type === "list") {
          const Tag = b.format === "ordered" ? "ol" : "ul";
          return (<Tag key={i} style={{ margin: "0 0 14px", paddingLeft: 22 }}>{kids.map((li, j) => (<li key={j}><Inline nodes={li.children ?? []} /></li>))}</Tag>);
        }
        if (b.type === "quote") return <blockquote key={i} style={{ borderLeft: "4px solid #F5B400", margin: "0 0 14px", paddingLeft: 16 }}><Inline nodes={kids} /></blockquote>;
        return <p key={i}><Inline nodes={kids} /></p>;
      })}
    </div>
  );
}
