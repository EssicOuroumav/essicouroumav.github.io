"use client";
import { Globe, MessageCircle, PlayCircle } from "lucide-react";
import { tints } from "../tints";
import { profile } from "../data";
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

// Carte de projet : l'image, le nom et la nature. Toute la carte est un seul lien.
export function ProjectCard({ p }) {
  const { t, tr } = useLang();
  const title = tr(p.title);
  const ext = Boolean(p.links.behance);
  return (
    <article className="card">
      <a {...projectTarget(p)} data-cursor="view" aria-labelledby={`c-${p.key}`}>
        <div className="card-media" style={{ "--tint": tints[p.key] || p.tint || "#3b2463" }}>
          <ProjectVisual p={p} title={title} hoverTarget=".card" />
        </div>
        <div id={`c-${p.key}`}>
          <h3>{title}</h3>
          <span className="card-kind">{tr(p.kind)}</span>
          {ext && (
            <span className="sr-only">
              {" "}
              {t.viewBehance} {t.newTab}
            </span>
          )}
        </div>
      </a>
    </article>
  );
}
