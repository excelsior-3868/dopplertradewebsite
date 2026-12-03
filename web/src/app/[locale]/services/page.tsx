import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Rings from "@/components/Rings";
import SolArt from "@/components/SolArt";
import { isLocale, t } from "@/lib/i18n";
import { list, q, type Project } from "@/lib/strapi";
import { pageMeta } from "@/lib/seo";
import Img from "@/components/Img";

export const revalidate = 60; // cached for 60s, so pages can be prefetched and open instantly

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMeta(locale, "/services", t(locale).services.title, t(locale).services.intro);
}

export default async function Services({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = t(locale);
  const pj = await list<Project>(q.projects, locale);
  const groups = [
    { id: "network", title: d.projects.netGroup, lead: d.projects.netLead, items: pj.items.filter((p) => (p.type ?? "network") === "network") },
    { id: "software", title: d.projects.swGroup, lead: d.projects.swLead, items: pj.items.filter((p) => p.type === "app" || p.type === "web") },
  ].filter((g) => g.items.length > 0);
  return (
    <>
      <section className="svhero">
        <Rings />
        <div className="wrap svhero-in">
          <span className="svhero-kicker">{d.nav.services}</span>
          <h1>{d.heads.services.tagline}</h1>
          <p>{d.heads.services.sub}</p>
        </div>
      </section>

      <section className="sec svpillsec">
        <div className="wrap svpills">
          {d.services.pillars.map((x, i) => (
            <article key={x.tag} className="svpill">
              <span className="svpill-tag">{x.tag}</span>
              <h2>{x.title}</h2>
              <p>{x.text}</p>
              <a className="svpill-link" href={i === 0 ? "#projects" : "#software"}>{x.link}</a>
            </article>
          ))}
        </div>
      </section>

      {groups.length > 0 && (
        <section className="sec" id="projects">
          <div className={`wrap pjcols${groups.length === 1 ? " pjone" : ""}`}>
            {groups.map((g) => (
              <div key={g.id} id={`projects-${g.id}`} className="pjcol">
                <div className="sh sh-row" style={{ marginBottom: 20 }}><div><h3 style={{ fontSize: 22 }}>{g.title}</h3><div className="bar" /><p>{g.lead}</p></div></div>
                <div className="pjgrid pjstack">
                  {g.items.map((p) => (
                    <article className="card" key={p.documentId}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {p.cover && <Img className="cardimg pjimg" src={p.cover.url} alt={p.cover.alternativeText || p.title} widths={[384, 640, 1080]} sizes="(max-width:720px) 100vw, 380px" />}
                      <div className="cardb">
                        <p className="meta">{[d.projects[(p.type ?? "network") as "app" | "web" | "network"], p.year].filter(Boolean).join(" · ")}</p>
                        <h3 style={{ marginTop: 6 }}>{p.title}</h3>
                        <p className="meta" style={{ marginTop: 6 }}>{p.summary}</p>
                        <Link className="more" href={`/${locale}/projects/${p.slug}`}>{d.viewCase}</Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="sec alt" id="software">
        <div className="wrap">
          <div className="sh"><h2>{d.services.solutionsTitle}</h2><div className="bar" /><p>{d.services.solutionsLead}</p></div>
          <div className="sol2">
            {d.services.solutions.map((x, n) => {
              return (
                <article className="sol-feature sol-tile" key={x.title}>
                  <div className="sol-tile-head">
                    <div>
                      <span className="sol-chip">{x.sector}</span>
                      <h3>{x.title}</h3>
                    </div>
                    <SolArt n={n} label={x.title} />
                  </div>
                  <div className="sol-feature-text">
                    <p>{x.text}</p>
                    <ul>{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                    <Link className="btn" href={`/${locale}/contact`}>{d.services.discussThis}</Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec band" id="process">
        <div className="wrap">
          <div className="sh"><h2>{d.services.how}</h2><div className="bar" /><p>{d.services.howLead}</p></div>
          <ol className="steps">
            {d.services.steps.map(([title, text], n) => (
              <li className="step" key={title}>
                <span className="step-node">{n + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="cta-panel">
            <Rings />
            <div className="cta-panel-text">
              <h2>{d.services.ctaTitle}</h2>
              <p>{d.services.ctaLead}</p>
            </div>
            <div className="cta-panel-actions">
              <Link className="btn" href={`/${locale}/contact`}>{d.sendInquiry}</Link>
              <Link className="btnw" href={`/${locale}/services#projects`}>{d.services.seeProjects}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
