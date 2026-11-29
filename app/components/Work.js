"use client";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { categories, projects } from "../data";
import { useLang } from "../i18n";
import { withBase } from "../base";
import { GlassCard, detailHref } from "./ProjectCard";
import { chosen } from "../stories";
import { designCategories } from "../designs";

const designCount = designCategories.reduce((n, c) => n + c.items.length, 0);
const designPreview = ["medical", "organisations", "restauration"].map((k) => designCategories.find((c) => c.key === k).items[3].src);

// Page Projets : filtres + grille de cartes.
const picked = chosen.map((k) => projects.find((p) => p.key === k));
const archive = projects.filter((p) => !chosen.includes(p.key));
const used = categories.filter((c) => picked.some((p) => p.category === c));

export function ProjectsGrid() {
  const { t, tr } = useLang();
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      if (used.includes(h)) setFilter(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const shown = filter === "all" ? picked : picked.filter((p) => p.category === filter);
  return (
    <section className="sec projects-page">
      <div className="pp-head">
        <p className="kicker mono">
          <span>({String(picked.length).padStart(2, "0")})</span>
          {t.workKicker}
        </p>
        <h1 className="pp-title">{t.workH}</h1>
        <p className="sec-intro">{t.projectsIntro}</p>
      </div>
      <a className="dg-cta" href={withBase("/design-graphique/")} data-cursor="view">
        <span className="dg-cta-pics" aria-hidden="true">
          {designPreview.map((src) => (
            <img key={src} src={withBase(src)} alt="" width="160" height="200" loading="lazy" />
          ))}
        </span>
        <span className="dg-cta-text">
          <b>{t.designCta}</b>
          <small>
            {t.designCtaSub} · {designCount}
          </small>
        </span>
        <ArrowRight size={22} aria-hidden="true" />
      </a>
      <div className="filters" role="group" aria-label={t.filtersLabel}>
        {["all", ...used].map((c) => {
          const count = c === "all" ? picked.length : picked.filter((p) => p.category === c).length;
          return (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {t.filters[c]} <span className="mono">{count}</span>
            </button>
          );
        })}
      </div>
      <div className="cards-grid">
        {shown.map((p) => (
          <GlassCard key={p.key} p={p} />
        ))}
      </div>
      <div className="archive">
        <h2>{t.archiveH}</h2>
        <p>{t.archiveP}</p>
        <ul>
          {archive.map((p) => (
            <li key={p.key}>
              <a href={detailHref(p)}>
                <b>{tr(p.title)}</b>
                <span>{tr(p.client)}</span>
                <span>{t.filters[p.category]}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
