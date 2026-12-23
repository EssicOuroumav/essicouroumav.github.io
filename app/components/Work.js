"use client";
import { useEffect, useState } from "react";
import { offerOf, offers, projects } from "../data";
import { useLang } from "../i18n";
import { withBase } from "../base";
import { ProjectCard } from "./ProjectCard";
import { chosen } from "../stories";
import { designCategories } from "../designs";

const designCount = designCategories.reduce((n, c) => n + c.items.length, 0);

// Page Projets : filtres + grille de cartes.
// Tous les projets, les plus aboutis d'abord.
const picked = [...chosen.map((k) => projects.find((p) => p.key === k)), ...projects.filter((p) => !chosen.includes(p.key))];
const used = Object.keys(offers);

export function ProjectsGrid() {
  const { t } = useLang();
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      // Les anciens liens par catégorie (#web, #branding…) mènent à l'offre correspondante.
      const o = used.includes(h) ? h : offerOf(h);
      if (o) setFilter(o);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const shown = filter === "all" ? picked : picked.filter((p) => offerOf(p.category) === filter);
  return (
    <section className="wrap page">
      <h1 className="h-page">{t.workH}</h1>
      <p className="page-intro">
        {t.projectsIntro}{" "}
        <a href={withBase("/design-graphique/")}>
          {t.designCta} ({designCount} {t.designVisuals})
        </a>
      </p>
      <div className="filters" role="group" aria-label={t.filtersLabel}>
        {["all", ...used].map((c) => {
          const count = c === "all" ? picked.length : picked.filter((p) => offerOf(p.category) === c).length;
          return (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {t.offers[c]} <span className="count">{count}</span>
            </button>
          );
        })}
      </div>
      <div className="cards-grid">
        {shown.map((p) => (
          <ProjectCard key={p.key} p={p} />
        ))}
      </div>
    </section>
  );
}
