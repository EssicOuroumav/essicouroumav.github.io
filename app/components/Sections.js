"use client";
import { useState } from "react";
import { Download, Mail, Phone, UserPlus } from "lucide-react";

import { profile, waLink } from "../data";
import { useLang } from "../i18n";
import { withBase } from "../base";
import { BrandIcon } from "./ui";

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
          <a href={withBase("/mentions-legales/")}>{t.legal}</a>
        </div>
      </div>
      <p className="foot-legal mono">
        © {new Date().getFullYear()} {profile.name} · Abidjan, Côte d'Ivoire
      </p>
    </footer>
  );
}
