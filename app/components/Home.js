"use client";
import { journey, offerCards, profile, projects, tools } from "../data";
import { showcase } from "../stories";
import { useLang } from "../i18n";
import { withBase } from "../base";
import { ProjectVisual, detailHref } from "./ProjectCard";

const byKey = new Map(projects.map((p) => [p.key, p]));

// Les projets choisis : grandes images, puis le nom, la nature et le statut réel de chacun.
export function Showcase() {
  const { t, tr } = useLang();
  return (
    <section id="work" className="wrap work" aria-labelledby="work-h">
      <h2 id="work-h" className="sr-only">
        {t.workKicker}
      </h2>
      <div className="work-grid">
        {showcase.map(({ key, status }) => {
          const p = byKey.get(key);
          const title = tr(p.title);
          return (
            <article key={key} className="work-item">
              <a href={detailHref(p)} data-cursor="view" aria-labelledby={`w-${key}`}>
                <div className="work-media">
                  <ProjectVisual p={p} title={title} hoverTarget=".work-item" />
                </div>
                <div className="work-cap" id={`w-${key}`}>
                  <h3>{title}</h3>
                  <span>{tr(p.kind)}</span>
                  <span className="work-status">{tr(status)}</span>
                </div>
              </a>
            </article>
          );
        })}
      </div>
      <a className="link-strong" href={withBase("/projets/")}>
        {t.allProjects.replace("{n}", projects.length)}
      </a>
    </section>
  );
}

export function Offers() {
  const { t, tr } = useLang();
  return (
    <section id="skills" className="wrap" aria-labelledby="skills-h">
      <h2 id="skills-h" className="h-sec">
        {t.pillH}
      </h2>
      <div className="offers">
        {offerCards.map((x) => (
          <article key={x.h.fr}>
            <h3>{tr(x.h)}</h3>
            <p>{tr(x.p)}</p>
            <p className="offer-links">
              <a className="offer-quote" href={`${profile.whatsapp}?text=${encodeURIComponent(t.offerQuoteMsg.replace("{offre}", tr(x.h)))}`} target="_blank" rel="noopener noreferrer">
                {t.quote}
                <span className="sr-only">
                  {" "}
                  : {tr(x.h)} {t.newTab}
                </span>
              </a>
              <a href={withBase(x.link[0])}>{tr(x.link[1])}</a>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

const steps = [
  [{ fr: "Écouter", en: "Listen" }, { fr: "Votre besoin, votre public, votre délai.", en: "Your need, your audience, your timing." }],
  [{ fr: "Proposer", en: "Propose" }, { fr: "Un devis clair et une première direction.", en: "A clear quote and a first direction." }],
  [{ fr: "Créer", en: "Create" }, { fr: "Vous voyez les étapes et vous validez.", en: "You see each stage and approve it." }],
  [{ fr: "Livrer", en: "Deliver" }, { fr: "Fichiers prêts à l'emploi ou mise en ligne.", en: "Ready-to-use files or launch." }],
];

export function Method() {
  const { t, tr } = useLang();
  return (
    <section className="wrap" aria-labelledby="method-h">
      <h2 id="method-h" className="h-sec">
        {t.methodH}
      </h2>
      <ol className="method">
        {steps.map(([h, p]) => (
          <li key={h.fr}>
            <h3>{tr(h)}</h3>
            <p>{tr(p)}</p>
          </li>
        ))}
      </ol>
      <p className="toolline">
        <b>{t.toolsShort}</b> {tools.map((x) => x.name).join(", ")}
      </p>
    </section>
  );
}

// Trois lignes ; le parcours complet, la formation et les certifications sont dans le CV.
export function Journey() {
  const { t, tr } = useLang();
  return (
    <section id="journey" className="wrap" aria-labelledby="journey-h">
      <h2 id="journey-h" className="h-sec">
        {t.jH}
      </h2>
      <ul className="timeline">
        {journey.map((j) => (
          <li key={j.title.fr}>
            <span className="when">{tr(j.when)}</span>
            <h3>{tr(j.title)}</h3>
            <span>{tr(j.place)}</span>
          </li>
        ))}
      </ul>
      <a className="link-strong" href={withBase(profile.cv)} download>
        {t.cvFull}
      </a>
    </section>
  );
}
