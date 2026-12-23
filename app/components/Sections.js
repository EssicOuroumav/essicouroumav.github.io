"use client";
import { useState } from "react";
import { profile, waLink } from "../data";
import { useLang } from "../i18n";
import { withBase } from "../base";
import { BrandIcon } from "./ui";

// Contact : deux questions, un message WhatsApp prérempli, puis trois autres façons de joindre.
export function Contact() {
  const { t } = useLang();
  const [need, setNeed] = useState(0);
  const [when, setWhen] = useState(0);
  const message = t.briefMsg.replace("{n}", t.briefNeeds[need].toLowerCase()).replace("{w}", t.briefTimes[when].toLowerCase());
  return (
    <section id="contact" className="wrap contact" aria-labelledby="contact-h">
      <h2 id="contact-h" className="h-sec">
        {t.ctaKicker}
      </h2>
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
        <a className="btn-main brief-send" href={`${profile.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
          <BrandIcon name="whatsapp" size={20} color="currentColor" /> {t.briefSend}
          <span className="sr-only"> {t.newTab}</span>
        </a>
      </div>
      <ul className="contact-links">
        <li>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        <li>
          <a href={profile.tel}>{t.call}</a>
        </li>
        <li>
          <a href={withBase(profile.cv)} download>
            {t.cv}
          </a>
        </li>
      </ul>
    </section>
  );
}

export function Footer() {
  const { t, tr } = useLang();
  const ext = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <footer className="foot">
      <p className="foot-id">
        <b>{profile.name}</b>
        {tr(profile.title)}, Abidjan
      </p>
      <ul>
        {profile.phones.map((ph) => (
          <li key={ph.number}>
            <a href={waLink(ph)} {...ext}>
              {tr(ph.label)} : {ph.display}
              <span className="sr-only"> WhatsApp {t.newTab}</span>
            </a>
          </li>
        ))}
        <li>
          <a href={withBase(profile.vcard)} download>
            {t.saveContact}
          </a>
        </li>
      </ul>
      <ul>
        {[["LinkedIn", profile.linkedin], ["Behance", profile.behance], ["Civ'Art", profile.civart]].map(([label, href]) => (
          <li key={label}>
            <a href={href} {...ext}>
              {label}
              <span className="sr-only"> {t.newTab}</span>
            </a>
          </li>
        ))}
      </ul>
      <ul>
        <li>
          <a href={withBase("/projets/")}>{t.nav[1]}</a>
        </li>
        <li>
          <a href={withBase("/design-graphique/")}>{t.nav[2]}</a>
        </li>
        <li>
          <a href={withBase("/mentions-legales/")}>{t.legal}</a>
        </li>
      </ul>
    </footer>
  );
}
