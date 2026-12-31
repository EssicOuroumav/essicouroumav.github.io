"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { designCategories } from "../designs";
import { useLang } from "../i18n";
import { withBase } from "../base";

const best = { key: "best", items: designCategories.flatMap((c) => c.items.filter((it) => it.best)) };
const total = designCategories.reduce((n, c) => n + c.items.length, 0);
// Quatre familles de formats : chaque grille a une proportion unique, les visuels y sont centrés.
const FAMILY = { portrait: "portrait", a4: "portrait", story: "portrait", square: "square", landscape: "landscape", wide: "landscape", tall: "tall" };
const FORMATS = ["portrait", "square", "landscape", "tall"];

const name = (c) => (typeof c === "string" ? c : c.fr);

// Regroupe les visuels d'une catégorie par famille de format, puis par client.
const byFormat = (items) =>
  FORMATS.map((f) => [f, items.filter((it) => FAMILY[it.f] === f).sort((a, b) => name(a.client).localeCompare(name(b.client)))]).filter(([, list]) => list.length);

// Aperçu de la sélection : par format, au plus trois visuels, de clients différents.
const PER_FORMAT = 3;
const preview = byFormat(best.items).flatMap(([, list]) => list.filter((it, i) => list.findIndex((x) => name(x.client) === name(it.client)) === i).slice(0, PER_FORMAT));

// Galerie « Design graphique », dans la page Civ'Art : une section par catégorie, puis un bloc par format,
// chaque visuel avec son titre, son client et sa nature. Vue agrandie au clic.
// Aucun lien externe : les visuels sont servis par le site lui-même.
export default function DesignGallery() {
  const { t, tr } = useLang();
  const [filter, setFilter] = useState("best");
  const [more, setMore] = useState(false);
  const [open, setOpen] = useState(-1);
  const opener = useRef(null);
  const box = useRef(null);

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      if (!designCategories.some((c) => c.key === h)) return;
      setFilter(h);
      document.getElementById("realisations")?.scrollIntoView();
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const cats = useMemo(() => {
    if (filter === "best") return [{ ...best, label: t.designBest, desc: t.designBestDesc }];
    return filter === "all" ? designCategories : designCategories.filter((c) => c.key === filter);
  }, [filter, t]);
  // Ordre d'affichage à plat (catégorie, puis format) pour naviguer dans la vue agrandie.
  const short = filter === "best" && !more;
  const flat = useMemo(() => cats.flatMap((c) => byFormat(short ? preview : c.items).flatMap(([, list]) => list)), [cats, short]);
  const indexOf = new Map(flat.map((it, i) => [it.src, i]));

  // À la fermeture, le clavier revient sur la vignette d'où l'on vient.
  const close = useCallback(() => {
    setOpen(-1);
    opener.current?.focus({ preventScroll: true });
  }, []);
  const step = useCallback((d) => setOpen((i) => (i + d + flat.length) % flat.length), [flat.length]);

  useEffect(() => {
    if (open < 0) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      // Tab tourne entre les trois boutons de la visionneuse.
      if (e.key === "Tab") {
        const list = [...box.current.querySelectorAll("button")];
        const i = list.indexOf(document.activeElement);
        e.preventDefault();
        list[(i + (e.shiftKey ? -1 : 1) + list.length) % list.length].focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  const cur = open >= 0 ? flat[open] : null;
  const label = (it) => `${tr(it.title)} · ${tr(it.client)}`;

  return (
    <section className="sec st-block" id="realisations" aria-labelledby="realisations-h">
      <div className="pp-head">
        <p className="kicker mono">
          <span>({String(total).padStart(2, "0")})</span>
          {t.designKicker}
        </p>
        <h2 id="realisations-h">{t.designH}</h2>
        <p className="sec-intro">{t.designIntro}</p>
      </div>
      <div className="filters dg-filters" role="group" aria-label={t.designFilters}>
        <button type="button" aria-pressed={filter === "best"} onClick={() => setFilter("best")}>
          {t.designBest} <span className="mono">{best.items.length}</span>
        </button>
        {designCategories.map((c) => (
          <button key={c.key} type="button" aria-pressed={filter === c.key} onClick={() => setFilter(c.key)}>
            {tr(c.label)} <span className="mono">{c.items.length}</span>
          </button>
        ))}
        <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
          {t.designAll} <span className="mono">{total}</span>
        </button>
      </div>

      {cats.map((c) => (
        <section key={c.key} className="dg-cat" aria-labelledby={`dg-${c.key}`}>
          <header className="dg-cat-head">
            <h3 id={`dg-${c.key}`}>{tr(c.label)}</h3>
            <p>
              <span className="mono">
                {c.items.length} {t.designVisuals}
              </span>
              {tr(c.desc)}
            </p>
          </header>
          {byFormat(short ? preview : c.items).map(([f, list]) => (
            <div key={f} className="dg-fmt">
              <p className="dg-fmt-label mono">
                {t.designFormats[f]} {!short && <span>{list.length}</span>}
              </p>
              <ul className={`dg-grid dg-${f}`}>
                {list.map((it) => (
                  <li key={it.src}>
                    <button type="button" className="dg-card" onClick={(e) => ((opener.current = e.currentTarget), setOpen(indexOf.get(it.src)))} data-cursor="view" aria-label={`${t.designOpen} : ${label(it)}`}>
                      <span className="dg-media">
                        <img src={withBase(it.src)} alt="" width={it.w} height={it.h} loading="lazy" decoding="async" />
                      </span>
                      <span className="dg-info">
                        <b>{tr(it.title)}</b>
                        <span className="dg-meta">
                          <span>{tr(it.client)}</span>
                          <span className="dg-kind">{t.designKinds[it.k]}</span>
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}

      {short && (
        <p className="dg-more">
          <button type="button" className="btn line" onClick={() => setMore(true)}>
            {t.designMore.replace("{n}", best.items.length)}
          </button>
        </p>
      )}

      {cur && (
        <div ref={box} className="dg-box" role="dialog" aria-modal="true" aria-label={label(cur)} onClick={close}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={withBase(cur.src)} alt={label(cur)} width={cur.w} height={cur.h} />
            <figcaption>
              <b>{tr(cur.title)}</b>
              <span>
                {tr(cur.client)} · {t.designKinds[cur.k]} · {t.designFormats[FAMILY[cur.f]]}
              </span>
              <span className="mono">
                {open + 1} / {flat.length}
              </span>
            </figcaption>
          </figure>
          <button type="button" className="dg-btn dg-close" onClick={close} aria-label={t.designClose} autoFocus>
            <X size={22} aria-hidden="true" />
          </button>
          <button type="button" className="dg-btn dg-prev" onClick={(e) => (e.stopPropagation(), step(-1))} aria-label={t.designPrev}>
            <ArrowLeft size={22} aria-hidden="true" />
          </button>
          <button type="button" className="dg-btn dg-next" onClick={(e) => (e.stopPropagation(), step(1))} aria-label={t.designNext}>
            <ArrowRight size={22} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
