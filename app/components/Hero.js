"use client";
import { profile } from "../data";
import { useLang } from "../i18n";
import { withBase } from "../base";

// Premier écran : grand titre, portrait dans son cadre violet, une phrase et un seul bouton.
export default function Hero() {
  const { t } = useLang();
  return (
    <section id="top" className="hero">
      <div className="hero-top">
        <h1>
          <span className="sr-only">{profile.name} : </span>
          {t.heroTitle}
        </h1>
        <div className="hero-photo">
          <img src={withBase("/images/cisse-cutout.webp")} alt={profile.name} width="900" height="880" fetchPriority="high" />
        </div>
      </div>
      <div className="hero-bar">
        <p>{t.heroLead}</p>
        <a className="btn-main" href={`${profile.whatsapp}?text=${encodeURIComponent(t.quoteMsg)}`} target="_blank" rel="noopener noreferrer">
          {t.quote}
          <span className="sr-only"> {t.newTab}</span>
        </a>
      </div>
    </section>
  );
}
