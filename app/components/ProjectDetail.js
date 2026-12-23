"use client";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { projects } from "../data";
import { caseStudies, chosen, proofs } from "../stories";
import { themeVars } from "../themes";
import { designCategories } from "../designs";
import { tints } from "../tints";
import { useLang } from "../i18n";
import { withBase } from "../base";
import { responsive } from "../images";
import { GlassCard, ProjectVisual, detailHref, projectLinks } from "./ProjectCard";

const designItems = new Map(designCategories.flatMap((c) => c.items).map((it) => [it.src, it]));

// Page détail d'un projet : en-tête, grand visuel, outils, liens, récit (défi / réponse / résultat)
// quand il existe, puis trois autres projets de la même catégorie.
export default function ProjectDetail({ slug }) {
  const { t, tr } = useLang();
  const p = projects.find((x) => x.key === slug);
  const title = tr(p.title);
  const links = projectLinks(p, t, title);
  const study = caseStudies[p.key];
  const inSite = chosen.map((k) => projects.find((x) => x.key === k)).filter((x) => !x.links.behance || x.key === p.key);
  const pos = inSite.findIndex((x) => x.key === p.key);
  const next = pos >= 0 ? inSite[(pos + 1) % inSite.length] : null;
  const pool = chosen.map((k) => projects.find((x) => x.key === k)).filter((x) => x.key !== p.key && x !== next);
  const others = [...pool.filter((x) => x.category === p.category), ...pool.filter((x) => x.category !== p.category)].slice(0, 3);

  return (
    <article className="sec pd">
      <header className="pd-hero" style={themeVars(p.key, tints[p.key])}>
      <a className="pd-back" href={withBase("/projets/")}>
        <ArrowLeft size={16} aria-hidden="true" /> {t.backProjects}
      </a>
      <p className="pcard-meta pd-meta">
        <span className="pcard-chip">{t.filters[p.category]}</span>
        <span>{tr(p.client)}</span>
      </p>
      <h1 className="pd-title">{title}</h1>
      {study && <p className="pd-tagline">{tr(study.tagline)}</p>}
      <p className="pd-lead">{tr(p.desc)}</p>
      {proofs[p.key] && (
        <p className="pd-proof">
          <b>{tr(proofs[p.key].n)}</b> {tr(proofs[p.key].l)}
        </p>
      )}
      </header>

      <div className="pd-grid">
        <div className="pd-media" style={{ "--tint": tints[p.key] || p.tint || "#3b2463" }}>
          <ProjectVisual p={p} title={title} eager />
        </div>
        <aside className="pd-side">
          {study && (
            <dl className="pd-facts">
              {[
                [t.factRole, tr(study.facts.role)],
                [t.factYear, study.facts.year],
                [t.factStatus, study.facts.status && tr(study.facts.status)],
              ].filter(([, v]) => v).map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <h2>{t.toolsUsed}</h2>
          <ul className="pcard-tags">
            {p.tags.map((tag) => (
              <li key={tr(tag)}>{tr(tag)}</li>
            ))}
          </ul>
          {(links.length > 0 || !study?.gallery) && <h2>{t.projectLinks}</h2>}
          {links.length ? (
            <div className="pd-links">
              {links.map((l) => (
                <a key={l.href} className="pcard-btn ghost" href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.icon} {l.label} <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only"> {t.newTab}</span>
                </a>
              ))}
            </div>
          ) : (
            !study?.gallery && <p className="pd-soon">{t.soon}</p>
          )}
        </aside>
      </div>

      {study && (
        <section className="pd-story" aria-labelledby="pd-case-title">
          <p className="kicker mono">{t.caseKicker}</p>
          <h2 id="pd-case-title">{t.caseTitle}</h2>
          <ol className="pd-chapters">
            {study.chapters.map((c, i) => (
              <li key={c.h.fr}>
                <span className="mono" aria-hidden="true">0{i + 1}</span>
                <h3>{tr(c.h)}</h3>
                <p>{tr(c.p)}</p>
              </li>
            ))}
          </ol>
          {study.compare && (
            <div className="pd-compare">
              <table>
                <thead>
                  <tr>
                    <th scope="col">{t.compareBefore}</th>
                    <th scope="col">{t.compareAfter}</th>
                  </tr>
                </thead>
                <tbody>
                  {study.compare.map(([a, b]) => (
                    <tr key={a.fr}>
                      <td>{tr(a)}</td>
                      <td>{tr(b)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {study.impact && (
            <div className="pd-impact">
              <h3>{t.impactTitle}</h3>
              <ul>
                {study.impact.map((x) => (
                  <li key={x.n}>
                    <b>{x.n}</b>
                    <span>{tr(x.l)}</span>
                  </li>
                ))}
              </ul>
              <p>{t.impactNote}</p>
            </div>
          )}
          {study.gallery && (
            <>
              <h3 className="pd-feat-title">{t.caseGallery}</h3>
              <ul className="pd-pics">
                {study.gallery.map((g) => {
                  const it = typeof g === "string" ? designItems.get(g) : g;
                  return (
                    <li key={it.src}>
                      <img src={withBase(it.src)} alt={tr(it.title)} {...responsive(it.src)} width={it.w} height={it.h} loading="lazy" />
                      <span>{tr(it.title)}</span>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
          <h3 className="pd-feat-title">{p.category === "print" || p.key === "ong-aicha" || ["motion", "branding", "uiux"].includes(p.category) ? t.caseDelivered : t.caseFeatures}</h3>
          <ul className="pd-feats">
            {study.features.map((f) => (
              <li key={f.fr}>
                <Check size={18} aria-hidden="true" /> {tr(f)}
              </li>
            ))}
          </ul>
        </section>
      )}

      {next && (
        <a className="pd-next" href={detailHref(next)} style={themeVars(next.key)}>
          <span>{t.nextProject}</span>
          <b>{tr(next.title)}</b>
          <ArrowRight size={28} aria-hidden="true" />
        </a>
      )}

      <section className="pd-more" aria-labelledby="pd-more-title">
        <h2 id="pd-more-title">{t.moreProjects}</h2>
        <div className="cards-grid">
          {others.map((o) => (
            <GlassCard key={o.key} p={o} />
          ))}
        </div>
      </section>
    </article>
  );
}
