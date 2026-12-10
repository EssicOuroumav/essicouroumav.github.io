"use client";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { fcfa, offerCards, offerOf, profile, projects, tools } from "../data";
import { proofs, showcase, caseStudies } from "../stories";
import { themeVars } from "../themes";
import { useLang } from "../i18n";
import { withBase } from "../base";
import { responsive } from "../images";
import { SectionHead } from "./Sections";
import { BrandIcon } from "./ui";
import { ProjectVisual, detailHref } from "./ProjectCard";

const byKey = new Map(projects.map((p) => [p.key, p]));

// Preuves de l'accueil : du travail livré ou en service, chacune avec sa nature (valeurs reprises de app/stories.js).
const facts = [
  { status: { fr: "En service", en: "In use" }, tag: { fr: "GESCOM · gestion du studio Civ'Art", en: "GESCOM · Civ'Art studio management" }, n: { fr: "Depuis novembre 2026", en: "Since November 2026" }, l: { fr: "contacts, devis, factures et paiements, sur téléphone et ordinateur", en: "contacts, quotes, invoices and payments, on phone and desktop" }, href: "/projets/gescom/" },
  { status: { fr: "En ligne", en: "Live" }, tag: { fr: "Markodience · plateforme pour community managers", en: "Markodience · platform for community managers" }, n: { fr: "En ligne", en: "Live" }, l: { fr: "et ouvert à l'inscription, formule gratuite comprise", en: "and open for sign-up, including a free plan" }, href: "/projets/markodience/" },
  { status: { fr: "Bénévolat", en: "Volunteer" }, tag: { fr: "ONG AICHA · santé publique", en: "ONG AICHA · public health" }, n: { fr: "3 langues", en: "3 languages" }, l: { fr: "un site en français, anglais et arabe, plus films et affiches depuis 2021", en: "a site in French, English and Arabic, plus films and posters since 2021" }, href: "/projets/ong-aicha/" },
  { status: { fr: "Client", en: "Client" }, tag: { fr: "O'Braisé chez Camara · restaurant", en: "O'Braisé chez Camara · restaurant" }, n: { fr: "9 supports", en: "9 pieces" }, l: { fr: "une identité visuelle déclinée : menu, dépliant, sous-verres, kakémono, tenues…", en: "one visual identity across menu, leaflet, coasters, roll-up, uniforms…" }, href: "/projets/obraise/" },
];

export function Proofs() {
  const { t, tr } = useLang();
  return (
    <section className="sec proofs" aria-labelledby="proofs-h">
      <p className="kicker mono">{t.proofKicker}</p>
      <h2 id="proofs-h" className="sr-only">
        {t.proofH}
      </h2>
      <ul>
        {facts.map((f) => (
          <li key={f.l.fr}>
            <a href={withBase(f.href)} data-status={f.status.en.toLowerCase().replace(/\s+/g, "-")}>
              <span className="proof-media">
                <img src={withBase(byKey.get(f.href.split("/")[2]).image)} alt="" loading="lazy" width="640" height="400" {...responsive(byKey.get(f.href.split("/")[2]).image, "(max-width: 640px) 100vw, 320px")} />
                <span className="proof-status">{tr(f.status)}</span>
                <ArrowUpRight className="proof-arrow" size={18} aria-hidden="true" />
              </span>
              <span className="proof-body">
                <b>{tr(f.n)}</b>
                <small>{tr(f.tag)}</small>
                <span className="proof-desc">{tr(f.l)}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="proofs-note">{t.proofNote}</p>
    </section>
  );
}

// Projets phares : un grand panneau par projet, chacun dans son univers de couleurs.
export function Showcase() {
  const { t, tr } = useLang();
  return (
    <section id="work" className="sec">
      <SectionHead index={2} kicker={t.workKicker} title={t.workH} intro={t.workP}>
        <a className="btn line" href={withBase("/projets/")}>
          {t.allProjects.replace("{n}", projects.length)} <ArrowRight size={18} aria-hidden="true" />
        </a>
      </SectionHead>
      <div className="show">
        {showcase.map((key, i) => {
          const p = byKey.get(key);
          const title = tr(p.title);
          return (
            <article key={key} className={i % 2 ? "show-item is-flip" : "show-item"} style={themeVars(key)}>
              <div className="show-text">
                <p className="show-meta mono">
                  0{i + 1} · {t.offers[offerOf(p.category)]}
                </p>
                <h3>
                  <a href={detailHref(p)}>{title}</a>
                </h3>
                <p className="show-tag">{tr(caseStudies[key].tagline)}</p>
                {proofs[key] && (
                  <p className="show-proof">
                    <b>{tr(proofs[key].n)}</b> {tr(proofs[key].l)}
                  </p>
                )}
                <a className="show-btn" href={detailHref(p)}>
                  {t.viewDetails} <ArrowRight size={18} aria-hidden="true" />
                  <span className="sr-only"> : {title}</span>
                </a>
              </div>
              <a className="show-media" href={detailHref(p)} tabIndex={-1} aria-hidden="true" data-cursor="view">
                <ProjectVisual p={p} title={title} hoverTarget=".show-item" />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}


export function Pillars() {
  const { t, tr } = useLang();
  return (
    <section id="skills" className="sec">
      <SectionHead index={1} kicker={t.pillKicker} title={t.pillH} intro={t.pillP} />
      <div className="pillars">
        {offerCards.map((x) => (
          <article key={x.h.fr} className="pcard pillar">
            <div className="pcard-media">
              <img src={withBase(x.img)} alt="" {...responsive(x.img)} width="1600" height="1000" loading="lazy" />
            </div>
            <div className="pcard-body">
              <h3>{tr(x.h)}</h3>
              <p className="pcard-desc">{tr(x.p)}</p>
              <div className="offer-buy">
                <ul className="offer-prices">
                  {x.prices.map((p) => (
                    <li key={p.l.fr}>
                      {tr(p.l)}
                      {p.from ? <b> {fcfa(p.from)}</b> : null}
                    </li>
                  ))}
                </ul>
                <a className="offer-quote" href={`${profile.whatsapp}?text=${encodeURIComponent(t.offerQuoteMsg.replace("{offre}", tr(x.h)))}`} target="_blank" rel="noopener noreferrer">
                  <BrandIcon name="whatsapp" size={18} color="currentColor" /> {t.quote}
                </a>
              </div>
              <ul className="pillar-links">
                {x.links.map(([href, l]) => (
                  <li key={href}>
                    <a href={withBase(href)}>
                      {tr(l)} <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <div className="offer-buy">
        <p className="offer-note">{t.offerNote}</p>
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
    <section className="sec">
      <SectionHead index={3} kicker={t.methodKicker} title={t.methodH} />
      <ol className="method">
        {steps.map(([h, p], i) => (
          <li key={h.fr}>
            <span className="mono" aria-hidden="true">
              0{i + 1}
            </span>
            <h3>{tr(h)}</h3>
            <p>{tr(p)}</p>
          </li>
        ))}
      </ol>
      <div className="toolstrip">
        <h3>{t.toolsShort}</h3>
        <ul>
          {tools.map((x) => (
            <li key={x.key}>
              <img src={withBase(x.logo)} alt="" width="256" height="256" loading="lazy" /> {x.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
