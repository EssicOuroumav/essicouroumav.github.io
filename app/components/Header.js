"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data";
import { useLang } from "../i18n";
import { withBase } from "../base";
import { LangSwitch, ThemeToggle } from "./ui";

const links = ["/#top", "/projets/", "/design-graphique/", "/#journey", "/#contact"];

// Menu des petits écrans (sous 900 px) : bouton qui ouvre un panneau avec tous les liens.
function MobileMenu() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector("a")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onDown = (e) => {
      if (!panelRef.current?.contains(e.target) && !btnRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const toggle = () => {
    if (open) btnRef.current?.focus();
    setOpen(!open);
  };

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className="menu-btn"
        aria-expanded={open ? "true" : "false"}
        aria-controls="menu-panel"
        aria-label={open ? t.menuClose : t.menuOpen}
        onClick={toggle}
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>
      <nav id="menu-panel" ref={panelRef} className="menu-panel" aria-label={t.menuLabel} hidden={!open}>
        <ul>
          {links.map((href, i) => (
            <li key={href}>
              <a href={withBase(i === 0 ? "/" : href)} onClick={() => setOpen(false)}>
                {t.nav[i]}
              </a>
            </li>
          ))}
          <li>
            <a className="menu-civart" href={profile.civart} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
              <img src={withBase("/images/civart-logo.jpg")} alt="" width="160" height="160" />
              <span>
                {t.founderPre} <b>Civ&apos;Art</b>
              </span>
              <span className="sr-only"> {t.newTab}</span>
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}

// En-tête : le nom (retour à l'accueil), trois liens, la langue, le thème et le contact.
export default function Header() {
  const { t } = useLang();
  return (
    <header className="top">
      <div className="top-bar">
        <a href={withBase("/")} className="top-name">
          {profile.name}
        </a>
        <nav className="top-nav" aria-label={t.menuLabel}>
          {links.slice(1, 4).map((href, i) => (
            <a key={href} className="top-link" href={withBase(href)}>
              {t.nav[i + 1]}
            </a>
          ))}
        </nav>
        <div className="top-right">
          <LangSwitch />
          <ThemeToggle />
          <a className="top-cta" href={withBase(links[4])}>
            {t.contactCta}
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
