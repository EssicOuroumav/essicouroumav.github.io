"use client";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { profile, projects } from "../data";
import { faq, films, packs, serviceBySlug, services, studio } from "../civart";
import { useLang } from "../i18n";
import { withBase } from "../base";
import { BrandIcon, LoopVideo } from "./ui";
import { GlassCard, projectTarget } from "./ProjectCard";
import DesignGallery from "./DesignGallery";
import { designCategories } from "../designs";

// Haut de page : trois créations de secteurs différents, prises dans la galerie.
const heroShots = ["entreprises/12", "logos/33", "logos/20"].map((n) => designCategories.flatMap((c) => c.items).find((it) => it.src === `/images/design/${n}.webp`));

function Quote({ subject }) {
  const { t, tr } = useLang();
  return (
    <a className="btn dark" href={`${profile.whatsapp}?text=${encodeURIComponent(tr(studio.msg).replace("{s}", tr(subject)))}`} target="_blank" rel="noopener noreferrer">
      <BrandIcon name="whatsapp" size={18} color="currentColor" /> {tr(studio.quote)}
      <span className="sr-only"> {t.newTab}</span>
    </a>
  );
}

// Une ligne par prestation : nom et contenu.
function Items({ rows }) {
  const { tr } = useLang();
  return (
    <ul className="st-items">
      {rows.map(([name, desc]) => (
        <li key={name.fr}>
          <h3>{tr(name)}</h3>
          <p>{tr(desc)}</p>
        </li>
      ))}
    </ul>
  );
}

function Faq({ list }) {
  const { tr } = useLang();
  return (
    <section className="sec st-block" aria-labelledby="faq-h">
      <h2 id="faq-h">{tr(studio.faqH)}</h2>
      <div className="st-faq">
        {list.map(([q, a]) => (
          <div key={q.fr}>
            <h3>{tr(q)}</h3>
            <p>{tr(a)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServiceLinks({ list }) {
  const { tr } = useLang();
  return (
    <ul className="st-services">
      {list.map((s) => (
        <li key={s.slug}>
          <a href={withBase(`/civart/${s.slug}/`)}>
            <h3>{tr(s.title)}</h3>
            <p>{tr(s.ideal)}</p>
            <span>
              {tr(studio.see)} <ArrowRight size={18} aria-hidden="true" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Films() {
  const { tr } = useLang();
  return (
    <section className="sec st-block" id="videos" aria-labelledby="films-h">
      <h2 id="films-h">{tr(studio.filmsH)}</h2>
      <ul className="st-films">
        {films.map((k) => projects.find((p) => p.key === k)).map((p) => (
          <li key={p.key}>
            <a className="st-film" {...projectTarget(p)} data-cursor="view">
              <LoopVideo src={withBase(p.video)} poster={withBase(p.poster)} hoverTarget=".st-film" />
              <span className="st-film-t">
                <strong>{tr(p.title)}</strong>
                <span>{tr(p.client)}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function StudioPage() {
  const { tr } = useLang();
  return (
    <>
      <section className="sec projects-page st-hero">
        <div className="st-hero-head">
          <p className="kicker mono">
            <img className="st-logo" src={withBase("/images/civart-logo.jpg")} alt="Logo Civ'Art" width="160" height="160" />
            {tr(studio.kicker)}
          </p>
          <h1 className="pp-title">{tr(studio.h1)}</h1>
          <p className="sec-intro st-identity">{tr(studio.identity)}</p>
        </div>
        <div className="st-shots">
          {heroShots.map((it) => (
            <img key={it.src} src={withBase(it.src)} alt={`${tr(it.title)} · ${tr(it.client)}`} width={it.w} height={it.h} />
          ))}
        </div>
        <div className="st-hero-body">
          <p className="sec-intro">{tr(studio.intro)}</p>
          <p className="st-cta">
            <Quote subject={studio.allSubject} />
            <a className="btn line" href="#realisations">
              {tr(studio.works)} <ArrowDown size={18} aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>
      <section className="sec st-block" aria-labelledby="services-h">
        <h2 id="services-h">{tr(studio.servicesH)}</h2>
        <ServiceLinks list={services} />
      </section>
      <Films />
      <DesignGallery />
      <section className="sec st-block" aria-labelledby="packs-h">
        <h2 id="packs-h">{tr(studio.packsH)}</h2>
        <Items rows={packs} />
      </section>
      <Faq list={faq} />
    </>
  );
}

export function ServicePage({ slug }) {
  const { tr } = useLang();
  const s = serviceBySlug(slug);
  return (
    <>
      <section className="sec projects-page">
        <div className="pp-head">
          <p className="kicker mono">Civ&apos;Art</p>
          <h1 className="pp-title st-title">{tr(s.h1)}</h1>
          <p className="sec-intro">{tr(s.lead)}</p>
          <p className="sec-intro">{tr(s.ideal)}</p>
          <p className="st-cta">
            <Quote subject={s.title} />
            <a className="btn line" href={withBase("/civart/")}>
              <ArrowLeft size={18} aria-hidden="true" /> {tr(studio.back)}
            </a>
          </p>
        </div>
      </section>
      <section className="sec st-block" aria-labelledby="items-h">
        <h2 id="items-h">{tr(studio.itemsH)}</h2>
        <Items rows={s.items} />
      </section>
      <section className="sec st-block" aria-labelledby="ex-h">
        <h2 id="ex-h">{tr(studio.examplesH)}</h2>
        <div className="cards-grid">
          {s.examples.map((k) => (
            <GlassCard key={k} p={projects.find((p) => p.key === k)} />
          ))}
        </div>
      </section>
      <Faq list={s.faq} />
      <section className="sec st-block" aria-labelledby="other-h">
        <h2 id="other-h">{tr(studio.otherH)}</h2>
        <ServiceLinks list={services.filter((x) => x !== s)} />
      </section>
    </>
  );
}
