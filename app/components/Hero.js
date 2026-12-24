"use client";
import { useEffect, useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { kinds, profile, projects } from "../data";
import { useLang } from "../i18n";
import { withBase } from "../base";
import { responsive } from "../images";
import { projectTarget } from "./ProjectCard";
import { BrandIcon } from "./ui";

const spotlight = projects.find((p) => p.key === "markodience") || projects[0];

// Le portrait s'incline légèrement vers le pointeur (valeurs lissées, écrites en variables CSS).
function usePointerTilt(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    const onMove = (e) => {
      const r = root.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      root.style.setProperty("--px", cur.x.toFixed(4));
      root.style.setProperty("--py", cur.y.toFixed(4));
      // S'arrête une fois le portrait en place ; le prochain mouvement relance.
      const moving = Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.001;
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [rootRef]);
}

export default function Hero() {
  const { t, tr } = useLang();
  const rootRef = useRef(null);
  usePointerTilt(rootRef);

  return (
    <section id="top" className="nx" ref={rootRef}>
      <a className="nx-quote-mobile" href={`${profile.whatsapp}?text=${encodeURIComponent(t.quoteMsg)}`} target="_blank" rel="noopener noreferrer">
        <BrandIcon name="whatsapp" size={18} color="currentColor" /> {t.quote}
        <span className="sr-only"> {t.newTab}</span>
      </a>

      <div className="nx-portrait" aria-hidden="true">
        {/* Décor « digital » : grille de points et cadre de sélection façon Figma autour du portrait */}
        <div className="nx-grid" />
        <div className="nx-frame">
          <i className="h tl" />
          <i className="h tr" />
          <i className="h bl" />
          <i className="h br" />
          <span className="nx-frame-size mono">W 1080  H 1080</span>
        </div>
        <span className="nx-chip nx-chip-code mono">&lt;/&gt;</span>
        <span className="nx-chip nx-chip-hex mono">
          <b /> #6F52CC
        </span>
        <span className="nx-cursor">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <path d="M4 3l7 18 2.6-7.4L21 11z" />
          </svg>
          <span>Cisse</span>
        </span>
        <img className="nx-photo" src={withBase("/images/cisse-cutout.webp")} alt="" width="900" height="880" fetchPriority="high" />
      </div>

      <div className="nx-panel">
        <div className="nx-left">
          <a className="nx-founder" href={profile.civart} target="_blank" rel="noopener noreferrer">
            <img src={withBase("/images/civart-logo.jpg")} alt="" width="160" height="160" />
            <span>
              {t.founderPre} <b>Civ&apos;Art</b>
              <small>{t.founderSub}</small>
            </span>
            <span className="sr-only"> {t.newTab}</span>
          </a>
          <p className="nx-tag">
            <Sparkles size={16} aria-hidden="true" /> {t.status}
          </p>
          <h1 className="nx-title">
            <span className="sr-only">{profile.name}, </span>
            {t.heroTitle}
          </h1>
          <p className="nx-lead">{t.heroLead}</p>
          <div className="nx-ctas">
            <a className="nx-cta" href={withBase("/projets/")}>
            {t.ctaWork}
            <span className="nx-cta-ico">
              <ArrowRight size={16} aria-hidden="true" />
            </span>
          </a>
            <a className="nx-quote" href={`${profile.whatsapp}?text=${encodeURIComponent(t.quoteMsg)}`} target="_blank" rel="noopener noreferrer">
              {t.quote}
              <span className="sr-only"> {t.newTab}</span>
            </a>
          </div>
        </div>

        <div className="nx-right">
          <article className="nx-spot">
            <p className="nx-spot-label">{t.spotlight}</p>
            <img src={withBase(spotlight.image)} alt="" {...responsive(spotlight.image)} width="1600" height="1200" />
            <h2>{tr(spotlight.title)}</h2>
            <p className="nx-spot-sub">{tr(kinds[spotlight.key])}</p>
            <a className="nx-spot-btn" {...projectTarget(spotlight)} data-cursor="view">
              {spotlight.links.behance ? t.viewBehance : t.open} <ArrowRight size={14} aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
