// Contrôles des pages exportées (out/), un groupe par ticket du lot « positionnement-mobile ».
// `node tests/pages.test.mjs` lance tout ; `node tests/pages.test.mjs t1` lance un seul groupe.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const only = process.argv[2];
const errors = [];
const fail = (id, msg) => errors.push(`[${id}] ${msg}`);

const page = (p) => {
  const f = join(OUT, p, "index.html");
  return existsSync(f) ? readFileSync(f, "utf8") : "";
};
const css = () => {
  const dir = join(OUT, "_next/static/css");
  return existsSync(dir) ? readdirSync(dir).map((f) => readFileSync(join(dir, f), "utf8")).join("\n") : "";
};
// Corps des règles d'un bloc @media (max-width: Npx), concaténés.
const mediaBlocks = (sheet, max) => {
  const out = [];
  const re = new RegExp(`@media \\(max-width: ?${max}px\\)\\{`, "g");
  let m;
  while ((m = re.exec(sheet))) {
    let depth = 1;
    let i = re.lastIndex;
    while (depth && i < sheet.length) {
      if (sheet[i] === "{") depth++;
      if (sheet[i] === "}") depth--;
      i++;
    }
    out.push(sheet.slice(re.lastIndex, i - 1));
  }
  return out.join("\n");
};
// Déclarations de toutes les règles (hors @media) dont la liste de sélecteurs contient exactement `sel`.
// Le minifieur regroupe des règles identiques (« .a,.b{display:none} »).
const rule = (sheet, sel) => {
  const flat = sheet.replace(/@media[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, "");
  const out = [];
  for (const m of flat.matchAll(/(?<=^|\})([^{}]+)\{([^}]*)\}/g)) {
    if (m[1].split(",").map((x) => x.trim()).includes(sel)) out.push(m[2]);
  }
  return out.join(";");
};

const tests = {
  t1() {
    const pages = ["", "projets", "design-graphique", "projets/gescom"];
    for (const p of pages) {
      const html = page(p);
      if (!html) {
        fail("t1", `page absente : /${p}`);
        continue;
      }
      const btn = html.match(/<button[^>]*class="[^"]*\bmenu-btn\b[^"]*"[^>]*>/);
      if (!btn) {
        fail("t1", `bouton Menu (.menu-btn) absent de /${p}`);
        continue;
      }
      if (!/aria-expanded="false"/.test(btn[0])) fail("t1", `/${p} : aria-expanded="false" absent du bouton Menu`);
      const ctl = btn[0].match(/aria-controls="([^"]+)"/);
      if (!ctl) {
        fail("t1", `/${p} : aria-controls absent du bouton Menu`);
        continue;
      }
      const panel = html.match(new RegExp(`<[a-z]+[^>]*id="${ctl[1]}"[^>]*>([\\s\\S]*?)</nav>`));
      if (!panel) {
        fail("t1", `/${p} : panneau #${ctl[1]} absent`);
        continue;
      }
      for (const href of ['href="/"', 'href="/projets/"', 'href="/design-graphique/"', 'href="/#journey"', 'href="/#contact"', "linktr.ee/civart.ci"]) {
        if (!panel[1].includes(href)) fail("t1", `/${p} : lien ${href} absent du panneau`);
      }
    }
    const sheet = css();
    const base = rule(sheet, ".menu-btn");
    if (!/display:none/.test(base)) fail("t1", "le bouton Menu doit être masqué par défaut (ordinateur)");
    if (!/width:4[4-9]px|width:[5-9]\dpx/.test(base) || !/height:4[4-9]px|height:[5-9]\dpx/.test(base)) fail("t1", "le bouton Menu doit mesurer au moins 44 × 44 px");
    if (!/\.menu-btn\{[^}]*display:(grid|flex|inline-flex)/.test(mediaBlocks(sheet, 900))) fail("t1", "le bouton Menu doit s'afficher sous 900 px");
  },
  t2() {
    const home = page("");
    const quote = home.match(/<a[^>]*class="[^"]*\bnx-quote-mobile\b[^"]*"[^>]*>([\s\S]*?)<\/a>/);
    if (!quote) fail("t2", "lien « Devis gratuit » du premier écran mobile (.nx-quote-mobile) absent de l'accueil");
    else {
      if (!/href="https:\/\/wa\.me\/\d+\?text=/.test(quote[0])) fail("t2", "le lien du premier écran doit ouvrir WhatsApp avec un message prérempli");
      if (!/Devis gratuit/.test(quote[1])) fail("t2", "le lien du premier écran doit dire « Devis gratuit »");
      // Avant le portrait dans le HTML, donc au-dessus sur mobile.
      if (home.indexOf("nx-quote-mobile") > home.indexOf("nx-portrait")) fail("t2", "le lien du premier écran doit précéder le portrait");
    }
    for (const p of ["projets", "projets/markodience", "design-graphique", ""]) {
      const html = page(p);
      const fl = html.match(/<a[^>]*class="[^"]*\bwa-float\b[^"]*"[^>]*>/);
      if (!fl) {
        fail("t2", `bouton WhatsApp fixe (.wa-float) absent de /${p}`);
        continue;
      }
      if (!/aria-label="Devis gratuit sur WhatsApp"/.test(fl[0])) fail("t2", `/${p} : nom accessible du bouton fixe incorrect`);
      if (!/rel="noopener noreferrer"/.test(fl[0])) fail("t2", `/${p} : rel="noopener noreferrer" absent du bouton fixe`);
      if (!/href="https:\/\/wa\.me\/\d+\?text=/.test(fl[0])) fail("t2", `/${p} : le bouton fixe doit ouvrir WhatsApp avec un message`);
    }
    const sheet = css();
    if (!/display:none/.test(rule(sheet, ".wa-float"))) fail("t2", "le bouton fixe doit être masqué par défaut (ordinateur)");
    if (!/display:none/.test(rule(sheet, ".nx-quote-mobile"))) fail("t2", "le lien du premier écran mobile doit être masqué sur ordinateur");
    const m900 = mediaBlocks(sheet, 900);
    if (!/\.wa-float\{[^}]*display:(grid|flex|inline-flex)/.test(m900)) fail("t2", "le bouton fixe doit s'afficher sous 900 px");
    if (!/width:(4[89]|[5-9]\d)px/.test(rule(sheet, ".wa-float"))) fail("t2", "le bouton fixe doit mesurer au moins 48 px");
    if (!/\.nx-quote-mobile\{[^}]*display:(grid|flex|inline-flex)/.test(m900)) fail("t2", "le lien du premier écran doit s'afficher sous 900 px");
  },
};

for (const [id, run] of Object.entries(tests)) if (!only || only === id) run();

if (errors.length) {
  console.error(`Pages : ${errors.length} problème(s)\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("Pages : tout est conforme.");
