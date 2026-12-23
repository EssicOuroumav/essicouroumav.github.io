"use client";
import { ArrowRight, ArrowUpRight, Globe, MessageCircle, PlayCircle } from "lucide-react";
import { tints } from "../tints";
import { profile } from "../data";
import { caseStudies } from "../stories";
import { useLang } from "../i18n";
import { withBase } from "../base";
import { responsive } from "../images";
import { BrandIcon, LoopVideo } from "./ui";

const host = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export const detailHref = (p) => withBase(`/projets/${p.key}/`);

// Un projet publié sur Behance y mène directement (nouvel onglet) ; les autres ont leur page ici.
export const projectTarget = (p) => (p.links.behance ? { href: p.links.behance, target: "_blank", rel: "noopener noreferrer" } : { href: detailHref(p) });

// Visuel d'un projet selon son type (capture dans un navigateur, image, logo de marque ou vidéo).
export function ProjectVisual({ p, title, hoverTarget, eager = false }) {
  const { t, tr } = useLang();
  // Texte alternatif utile : ce que montre le visuel, avec la description du projet.
  const alt = (tpl) => `${tpl.replace("{x}", title)}${p.desc ? ` : ${tr(p.desc)}` : ""}`;
  if (p.visual === "video") {
    return (
      <div className="pv pv-video">
        <LoopVideo src={withBase(p.video)} poster={withBase(p.poster)} hoverTarget={hoverTarget} />
      </div>
    );
  }
  if (p.visual === "browser") {
    return (
      <div className="pv pv-browser">
        <div className="browser">
          <div className="browser-bar">
            <i />
            <i />
            <i />
            <span className="mono">{p.links.site ? host(p.links.site) : title}</span>
          </div>
          <img src={withBase(p.image)} alt={alt(t.altSite)} {...responsive(p.image)} loading={eager ? "eager" : "lazy"} width="1600" height="1000" />
        </div>
      </div>
    );
  }
  if (p.visual === "brand") {
    return (
      <div className="pv pv-brand" style={{ "--tint": p.tint }}>
        <img src={withBase(p.logo)} alt={`Logo ${title}`} loading={eager ? "eager" : "lazy"} width="400" height="400" />
      </div>
    );
  }
  return (
    <div className="pv pv-image">
      <img src={withBase(p.image)} alt={alt(t.altVisual)} {...responsive(p.image)} loading={eager ? "eager" : "lazy"} width="1400" height="1094" />
    </div>
  );
}

// Tous les liens externes d'un projet, dans l'ordre de priorité (le premier est le lien principal).
export function projectLinks(p, t, title) {
  const demo = p.demo ? `${profile.whatsapp}?text=${encodeURIComponent(t.demoMsg.replace("{p}", title))}` : null;
  return [
    p.links.site && { href: p.links.site, label: t.linkSite, icon: <Globe size={16} aria-hidden="true" /> },
    p.links.video && { href: p.links.video, label: t.linkVideo, icon: <PlayCircle size={16} aria-hidden="true" /> },
    p.links.behance && { href: p.links.behance, label: t.linkBehance, icon: <BrandIcon name="behance" size={16} color="currentColor" /> },
    p.links.figma && { href: p.links.figma, label: t.linkFigma, icon: <BrandIcon name="figma" size={16} color="currentColor" /> },
    p.links.github && { href: p.links.github, label: t.linkCode, icon: <BrandIcon name="github" size={16} color="currentColor" /> },
    demo && { href: demo, label: t.demo, icon: <MessageCircle size={16} aria-hidden="true" /> },
  ].filter(Boolean);
}

// Carte de projet : capture dégagée en haut, informations sur fond clair en dessous
// (catégorie, client, titre, description, outils, page détail + lien principal).
export function GlassCard({ p, active = false }) {
  const { t, tr } = useLang();
  const title = tr(p.title);
  const links = projectLinks(p, t, title);
  const ext = Boolean(p.links.behance);
  const to = projectTarget(p);
  const main = links.find((l) => l.href !== p.links.behance);
  return (
    <article className={active ? "pcard is-active" : "pcard"} style={{ "--tint": tints[p.key] || p.tint || "#3b2463" }}>
      <a className="pcard-media" {...to} data-cursor="view" aria-label={`${ext ? t.viewBehance : t.viewDetails} : ${title}${ext ? ` ${t.newTab}` : ""}`}>
        <ProjectVisual p={p} title={title} hoverTarget=".pcard" />
      </a>
      <div className="pcard-body">
        <p className="pcard-meta">
          <span className="pcard-chip">{t.filters[p.category]}</span>
          <span>{tr(p.client)}</span>
        </p>
        <h3>
          <a {...to}>
            {title}
            {ext && <span className="sr-only"> {t.newTab}</span>}
          </a>
        </h3>
        <p className="pcard-desc">{tr(p.desc)}</p>
        <ul className="pcard-tags">
          {p.tags.map((tag) => (
            <li key={tr(tag)}>{tr(tag)}</li>
          ))}
        </ul>
        <div className="pcard-actions">
          <a className="pcard-btn" {...to}>
            {ext ? t.viewBehance : t.viewDetails} {ext ? <ArrowUpRight size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
            {ext && <span className="sr-only"> {t.newTab}</span>}
          </a>
          {main ? (
            <a className="pcard-btn ghost" href={main.href} target="_blank" rel="noopener noreferrer">
              {main.label} <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only"> : {title} {t.newTab}</span>
            </a>
          ) : (
            !ext && !caseStudies[p.key]?.gallery && <span className="pcard-btn ghost is-muted">{t.soon}</span>
          )}
        </div>
      </div>
    </article>
  );
}
