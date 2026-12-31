"use client";
import { useState } from "react";
import { Download, Mail, Phone, UserPlus } from "lucide-react";

import { certifications, journey, marqueeItems, profile, waLink } from "../data";
import { useLang } from "../i18n";
import { withBase } from "../base";
import { BrandIcon } from "./ui";

// En-tête de section : index mono « 01 / 05 », surtitre, grand titre, introduction.
export function SectionHead({ index, total = 5, kicker, title, intro, children }) {
  return (
    <div className="sec-head" data-reveal>
      <p className="kicker mono">
        <span>
          {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        {kicker}
      </p>
      <div className="sec-head-row">
        <h2>{title}</h2>
        {children}
      </div>
      {intro && <p className="sec-intro">{intro}</p>}
    </div>
  );
}

export function Journey() {
  const { t, tr } = useLang();
  return (
    <section id="journey" className="sec">
      <SectionHead index={4} kicker={t.jKicker} title={t.jH} intro={t.jP} />
      <div className="journey">
        <ol className="timeline">
          {journey.map((j, i) => (
            <li key={i} data-reveal>
              <span className="mono when">{tr(j.when)}</span>
              <div>
                <h3>{tr(j.title)}</h3>
                <p className="where">{tr(j.place)}</p>
                {tr(j.desc) && <p className="what">{tr(j.desc)}</p>}
              </div>
            </li>
          ))}
        </ol>
        <aside className="certs" data-reveal>
          <h3 className="mono">{t.certH}</h3>
          <ul>
            {certifications.map((c, i) => (
              <li key={i}>{tr(c)}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

// Bande défilante (décorative, masquée aux lecteurs d'écran) : deux copies pour une boucle sans saut.
export function Marquee() {
  const { tr } = useLang();
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy}>
            {items.map((s, i) => (
              <span key={`${copy}-${i}`} className={i % 2 ? "outline" : ""}>
                {tr(s)}
                <i className="spark" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Contact() {
  const { t, tr } = useLang();
  const [need, setNeed] = useState(0);
  const [when, setWhen] = useState(0);
  return (
    <section id="contact" className="sec">
      <div className="contact" data-reveal>
        <p className="kicker mono light">
          <span>05 / 05</span>
          {t.ctaKicker}
        </p>
        <h2>
          <span>{t.ctaH1}</span> <span className="accent">{t.ctaH2}</span>
        </h2>
        <p className="contact-p">{t.ctaP}</p>
        <div className="brief">
          <fieldset>
            <legend>{t.briefQ}</legend>
            {t.briefNeeds.map((x, i) => (
              <button key={x} type="button" aria-pressed={need === i} onClick={() => setNeed(i)}>
                {x}
              </button>
            ))}
          </fieldset>
          <fieldset>
            <legend>{t.briefWhen}</legend>
            {t.briefTimes.map((x, i) => (
              <button key={x} type="button" aria-pressed={when === i} onClick={() => setWhen(i)}>
                {x}
              </button>
            ))}
          </fieldset>
          <a className="btn yellow" href={`${profile.whatsapp}?text=${encodeURIComponent(t.briefMsg.replace("{n}", t.briefNeeds[need].toLowerCase()).replace("{w}", t.briefTimes[when].toLowerCase()))}`} target="_blank" rel="noopener noreferrer">
            <BrandIcon name="whatsapp" size={18} color="currentColor" /> {t.briefSend}
            <span className="sr-only"> {t.newTab}</span>
          </a>
        </div>
        <ul className="contact-links">
          {[
            [`mailto:${profile.email}`, t.mail, Mail],
            [profile.tel, t.call, Phone],
            [withBase(profile.vcard), t.saveContact, UserPlus, true],
            [withBase(profile.cv), t.cv, Download, true],
          ].map(([href, label, Icon, dl]) => (
            <li key={href}>
              <a href={href} download={dl || undefined}>
                <Icon size={17} aria-hidden="true" /> {label}
              </a>
            </li>
          ))}
          {profile.phones.map((ph) => (
            <li key={ph.number}>
              <a href={waLink(ph)} target="_blank" rel="noopener noreferrer">
                <BrandIcon name="whatsapp" size={17} color="currentColor" /> {tr(ph.label)} · {ph.display}
                <span className="sr-only"> {t.newTab}</span>
              </a>
            </li>
          ))}
          {["linkedin", "behance"].map((k) => (
            <li key={k}>
              <a href={profile[k]} target="_blank" rel="noopener noreferrer">
                <BrandIcon name={k} size={17} color="currentColor" /> {k === "linkedin" ? "LinkedIn" : "Behance"}
                <span className="sr-only"> {t.newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  const { t, tr } = useLang();
  return (
    <footer className="foot">
      <div className="foot-big" aria-hidden="true">
        Cisse <span>Vamourou</span>
      </div>
      <div className="foot-cols">
        <div>
          <h3 className="mono">{t.footContact}</h3>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          {profile.phones.map((ph) => (
            <a key={ph.number} href={waLink(ph)} target="_blank" rel="noopener noreferrer">
              {tr(ph.label)} · {ph.display}
            </a>
          ))}
        </div>
        <div>
          <h3 className="mono">{t.footSocial}</h3>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.civart} target="_blank" rel="noopener noreferrer">
            Civ&apos;Art
          </a>
          <a href={profile.behance} target="_blank" rel="noopener noreferrer">
            Behance
          </a>
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
        <div>
          <h3 className="mono">{t.footLinks}</h3>
          <a href={withBase("/")}>{t.nav[0]}</a>
          <a href={withBase("/projets/")}>{t.nav[1]}</a>
          <a href={withBase("/design-graphique/")}>{t.nav[2]}</a>
          <a href={withBase("/civart/")}>{t.nav[3]} Civ&apos;Art</a>
          <a href={withBase("/mentions-legales/")}>{t.legal}</a>
        </div>
      </div>
      {/* L'année est celle du dernier build jusqu'à l'affichage : pas d'erreur au changement d'année. */}
      <p className="foot-legal mono" suppressHydrationWarning>
        © {new Date().getFullYear()} {profile.name} · Abidjan, Côte d'Ivoire
      </p>
    </footer>
  );
}
