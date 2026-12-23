// Contrôles du lot « accueil-allege » : pages exportées (out/) et mesures dans Chrome sans fenêtre.
// `node tests/allege.test.mjs` lance tout ; `node tests/allege.test.mjs a4` lance un seul groupe.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { dict } from "../app/dict.js";
import { offers, profile, projects } from "../app/data.js";
import { caseStudies } from "../app/stories.js";
import { contrastReport, outside, revealAll, withBrowser } from "./navigateur.mjs";
import { pdfText } from "./pdf.mjs";

const OUT = "out";
// Affiches réalisées pour la sélection MTN Academy, toutes signalées comme exercice.
const MTN = 2;
const only = process.argv[2];
// Empreinte de l'ancienne image de partage, avec l'ancien titre
const OLD_OG = "60778ad76a646848e0511bd793105e519518a999";
const errors = [];
const fail = (id, msg) => errors.push(`[${id}] ${msg}`);

const files = [];
const list = (dir) => readdirSync(dir).forEach((n) => (statSync(join(dir, n)).isDirectory() ? list(join(dir, n)) : files.push(join(dir, n))));
if (existsSync(OUT)) list(OUT);
const textFiles = files.filter((f) => [".html", ".txt", ".js", ".css", ".xml", ".vcf", ".json"].includes(extname(f)));
const read = (f) => readFileSync(f, "utf8");

// Texte réellement affiché, dans la langue demandée, sans la liste des certifications.
const visibleText = async (b, path, lang) => {
  await b.open(path, 1280);
  await b.evaluate((l) => localStorage.setItem("lang", l), lang);
  await b.open(path, 1280);
  const text = await b.evaluate(() => {
    document.querySelectorAll(".certs").forEach((n) => n.remove());
    return document.body.innerText;
  });
  await b.evaluate(() => localStorage.setItem("lang", "fr"));
  return text;
};

// Fond, cartes et contrastes de cinq pages, dans un thème.
const colours = async (b, scheme) => {
  const pages = ["/", "/projets/", "/projets/gescom/", "/design-graphique/", "/mentions-legales/"];
  await b.media(scheme);
  for (const p of pages) {
    await b.open(p, 1280);
    await b.evaluate(revealAll);
    const r = await b.evaluate(() => {
      const cs = (el, x) => getComputedStyle(el, x);
      const layers = [document.documentElement, document.body, document.querySelector("main")].flatMap((el) => [null, "::before", "::after"].map((x) => cs(el, x))).filter((s) => s.display !== "none");
      return {
        bg: cs(document.body).backgroundColor,
        gradient: layers.some((s) => /gradient/.test(s.backgroundImage)),
        cards: [...document.querySelectorAll(".offers article, .brief button[aria-pressed='false']")].map((el) => [String(el.className || el.tagName), cs(el).backgroundColor, parseFloat(cs(el).borderTopWidth)]),
      };
    });
    if (scheme === "light" && r.bg !== "rgb(253, 251, 247)") fail("a4", `${p} : fond ${r.bg}`);
    if (!r.cards.length && p !== "/mentions-legales/") fail("a4", `${p} : aucune carte mesurée`);
    if (r.gradient) fail("a4", `${p} ${scheme} : dégradé peint sur le fond`);
    if (scheme === "light") for (const [n, bg, bw] of r.cards) if (bg !== "rgb(255, 255, 255)" || !(bw >= 1)) fail("a4", `${p} : carte ${n} ${bg}, bordure ${bw}px`);
    const { bad, checked } = await b.evaluate(contrastReport, 4.5);
    if (checked < 10) fail("a4", `${p} ${scheme} : trop peu de textes mesurés (${checked})`);
    for (const x of bad) fail("a4", `${p} ${scheme} : contraste ${x}`);
  }
};

const tests = {
  // Police hébergée dans le site
  async a1(b) {
    const src = readdirSync("app", { recursive: true }).map(String).filter((f) => f.endsWith(".js"));
    for (const f of src) if (/next\/font\/google/.test(read(join("app", f)))) fail("a1", `app/${f} importe encore next/font/google`);
    for (const f of textFiles) if (/fonts\.(googleapis|gstatic)\.com/.test(read(f))) fail("a1", `Google Fonts cité dans ${f}`);
    const fonts = files.filter((f) => /\.(woff2?|ttf|otf)$/.test(f));
    const total = fonts.reduce((n, f) => n + statSync(f).size, 0);
    if (!fonts.length || total >= 200 * 1024) fail("a1", `polices servies : ${fonts.length} fichier(s), ${Math.round(total / 1024)} Ko (moins de 200 Ko attendus)`);
    if (!existsSync("app/fonts/OFL.txt")) fail("a1", "licence OFL absente de app/fonts/");
    await b.open("/", 1280);
    const r = await b.evaluate(async () => {
      await document.fonts.ready;
      const family = getComputedStyle(document.querySelector("h1")).fontFamily.split(",")[0].replace(/["']/g, "");
      const face = [...document.fonts].find((f) => f.family.replace(/["']/g, "") === family && f.status === "loaded");
      // Une lettre absente de la police prendrait la largeur de la police de secours.
      const ctx = document.createElement("canvas").getContext("2d");
      const w = (c, fallback) => ((ctx.font = `700 100px "${family}", ${fallback}`), ctx.measureText(c).width);
      const missing = [..."éèêçàœÉÀ’«»"].filter((c) => w(c, "monospace") !== w(c, "serif"));
      return { family, loaded: !!face, missing };
    });
    if (!/bricolage/i.test(r.family)) fail("a1", `police du h1 : ${r.family}`);
    if (!r.loaded) fail("a1", "la police du h1 n'est pas chargée");
    if (r.missing.length) fail("a1", `caractères absents de la police : ${r.missing.join(" ")}`);
  },

  // Plus d'IA autour du profil, nouveau titre
  async a2(b) {
    const TITLE = "Designer & créateur de produits digitaux";
    for (const lang of ["fr", "en"]) {
      const text = await visibleText(b, "/", lang);
      const bad = text.match(/\bIA\b|\bAI\b|[Aa]gent|[Cc]laude/);
      if (bad) fail("a2", `accueil ${lang} : « ${text.slice(Math.max(0, bad.index - 30), bad.index + 30).replace(/\s+/g, " ")} »`);
      const h1 = lang === "fr" ? "Je crée la marque et le produit qui va avec" : "I create the brand and the product that goes with it";
      if (!text.replace(/\s+/g, " ").includes(h1)) fail("a2", `accueil ${lang} : titre « ${h1} » absent`);
    }
    for (const f of files) if (/claude/i.test(f)) fail("a2", `fichier au nom de Claude : ${f}`);
    for (const f of [...textFiles, "README.md"]) {
      const m = read(f).match(/claude|agentique|agentic/i);
      if (m) fail("a2", `« ${m[0]} » dans ${f}`);
    }
    const home = read("out/index.html").replace(/&amp;/g, "&");
    for (const [n, re] of Object.entries({ title: /<title>([^<]*)/, description: /name="description" content="([^"]*)/, "og:title": /property="og:title" content="([^"]*)/, "twitter:title": /name="twitter:title" content="([^"]*)/, "JSON-LD": /"jobTitle":"([^"]*)/ }))
      if (!(home.match(re)?.[1] || "").toLowerCase().includes(TITLE.toLowerCase())) fail("a2", `${n} sans le nouveau titre`);
    if (!read("out/contact/cisse-vamourou.vcf").includes(`TITLE:${TITLE}`)) fail("a2", "vCard sans le nouveau titre");
    const strip = (h) => h.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
    for (const slug of ["ivert", "markodience", "kerya"]) if (!/\bIA\b/.test(strip(read(`out/projets/${slug}/index.html`)))) fail("a2", `projets/${slug} n'explique plus la fonction d'IA`);
    for (const slug of readdirSync("out/projets").filter((d) => existsSync(`out/projets/${d}/index.html`))) {
      const role = read(`out/projets/${slug}/index.html`).match(/<dt>Mon rôle<\/dt><dd>([^<]*)/)?.[1] || "";
      if (/\bIA\b/.test(role)) fail("a2", `projets/${slug} : rôle « ${role} »`);
    }
    const check = read("scripts/check.mjs");
    if (!/\[\/agentique/.test(check) || !/\[\/claude/.test(check)) fail("a2", "scripts/check.mjs ne refuse pas « agentique » et « Claude »");
  },

  // Plus aucun prix affiché
  async a3(b) {
    const fr = await visibleText(b, "/", "fr");
    const en = await visibleText(b, "/", "en");
    const badFr = fr.match(/FCFA|(?:^|\s)dès\s|Tarifs|Acompte/);
    const badEn = en.match(/FCFA|from\s+[\d.,]+|deposit|[Pp]rices?\b/);
    if (badFr) fail("a3", `accueil FR : « ${badFr[0].trim()} »`);
    if (badEn) fail("a3", `accueil EN : « ${badEn[0].trim()} »`);
    const home = read("out/index.html");
    if (/priceRange/.test(home)) fail("a3", "priceRange encore dans les données structurées");
    const amount = home.match(/\b(30|85|100|400)(?:[\s\u00a0\u202f]|&nbsp;)?000\b/);
    if (amount) fail("a3", `montant « ${amount[0]} » dans out/index.html`);
    const quotes = [...home.matchAll(/<a class="offer-quote" href="(https:\/\/wa\.me\/\d+\?text=[^"]+)"/g)].map((m) => decodeURIComponent(m[1]));
    for (const o of ["La marque", "Le produit", "Le mouvement"]) if (!quotes.some((q) => q.includes(`« ${o} »`))) fail("a3", `offre « ${o} » sans lien de devis qui la nomme`);
    if (!/prix/.test(read("out/projets/prixci/index.html"))) fail("a3", "PrixCI ne parle plus de prix");
    if (!/200 FCFA/.test(read("app/designs.js"))) fail("a3", "visuel MTN retiré de la galerie");
  },

  // Fond blanc crème
  a4: (b) => colours(b, "light"),
  a4sombre: (b) => colours(b, "dark"),

  // Haut de l'accueil : le travail d'abord
  async a5(b) {
    const boxes = () => {
      const r = (s) => {
        const el = document.querySelector(s);
        if (!el) return null;
        const q = el.getBoundingClientRect();
        return { x: q.left, y: q.top, r: q.right, b: q.bottom };
      };
      const shown = (el) => { const q = el.getBoundingClientRect(); return q.width > 0 && q.top < innerHeight && q.bottom > 0 && getComputedStyle(el).visibility !== "hidden"; };
      return {
        h1: r(".hero h1"), lead: r(".hero-bar p"), quote: r(".hero-bar a"), photo: r(".hero-photo"), work: r(".work-media"),
        quotes: [...document.querySelectorAll('a[href*="wa.me"]:not(.wa-float)')].filter(shown).length,
        scroll: document.documentElement.scrollWidth, inner: innerWidth, size: parseFloat(getComputedStyle(document.querySelector("h1")).fontSize),
      };
    };
    for (const [w, h] of [[1440, 900], [390, 844]]) {
      await b.open("/", w, h);
      const v = await b.evaluate(boxes);
      if (!v.h1 || !v.photo || !v.quote || !v.lead || !v.work) return fail("a5", `${w} px : premier écran incomplet (${JSON.stringify(v)})`);
      if (v.h1.b > h || v.photo.y > h - 100 || v.quote.b > h) fail("a5", `${w} × ${h} : titre, portrait ou devis sous le premier écran`);
      if (w === 1440 && (v.lead.b > h || v.work.y > h - 60)) fail("a5", `1440 × 900 : phrase ou images de projets sous le premier écran (images à ${Math.round(v.work.y)} px)`);
      if (v.quotes !== 1) fail("a5", `${w} px : ${v.quotes} boutons de devis dans le premier écran`);
      const want = w === 1440 ? 104 : 54;
      if (Math.abs(v.size - want) > 1) fail("a5", `${w} px : titre de ${v.size} px au lieu de ${want}`);
    }
    for (const lang of ["fr", "en"]) {
      await b.evaluate((l) => localStorage.setItem("lang", l), lang);
      for (const w of [360, 390, 768, 1024, 1440, 1920]) {
        await b.open("/", w);
        const v = await b.evaluate(boxes);
        for (const x of (await b.evaluate(outside)).slice(0, 3)) fail("a5", `${w} px ${lang} : ${x} dépasse de l'écran`);
        for (const n of ["h1", "lead", "quote"]) if (v.photo.x < v[n].r - 0.5 && v[n].x < v.photo.r - 0.5 && v.photo.y < v[n].b - 0.5 && v[n].y < v.photo.b - 0.5) fail("a5", `${w} px ${lang} : le portrait recouvre ${n}`);
      }
    }
    await b.evaluate(() => localStorage.setItem("lang", "fr"));
    if (/nx-|marquee|top-clock/.test(read("out/index.html"))) fail("a5", "ancien décor du haut de page encore présent");
    // Menu, langue et thème au clavier
    await b.open("/", 390, 844);
    const act = (s) => b.evaluate((q) => { document.querySelector(q).focus(); }, s);
    await act(".menu-btn");
    await b.key("Enter", "Enter", 13);
    const state = () => b.evaluate(() => ({ open: document.querySelector(".menu-btn").getAttribute("aria-expanded"), hidden: document.getElementById("menu-panel").hidden, focus: document.activeElement.className + document.activeElement.tagName, inMenu: !!document.activeElement.closest("#menu-panel") }));
    let s = await state();
    if (s.open !== "true" || s.hidden || !s.inMenu) fail("a5", `menu : ouverture au clavier ratée (${JSON.stringify(s)})`);
    await b.key("Escape", "Escape", 27);
    s = await state();
    if (s.open !== "false" || !s.hidden || !/menu-btn/.test(s.focus)) fail("a5", `menu : Échap ne ferme pas (${JSON.stringify(s)})`);
    await act('.lang button[aria-pressed="false"]');
    await b.key("Enter", "Enter", 13);
    if ((await b.evaluate(() => document.documentElement.lang)) !== "en") fail("a5", "langue : le bouton EN ne change rien");
    await act(".icon-btn");
    await b.key("Enter", "Enter", 13);
    if ((await b.evaluate(() => document.documentElement.dataset.theme)) !== "dark") fail("a5", "thème : le bouton ne change rien");
    await b.evaluate(() => localStorage.clear());
  },

  // Accueil allégé : chaque projet une seule fois
  async a6(b) {
    for (const lang of ["fr", "en"]) {
      const text = (await visibleText(b, "/", lang)).replace(/\s+/g, " ");
      const names = new Set(projects.map((p) => (typeof p.title === "object" ? p.title[lang] : p.title)));
      for (const n of names) if (text.split(n).length > 2) fail("a6", `${lang} : « ${n} » écrit ${text.split(n).length - 1} fois`);
      const words = text.split(" ").filter((w) => /[\p{L}\d]/u.test(w)).length;
      if (words > 500) fail("a6", `${lang} : ${words} mots visibles (500 au plus)`);
    }
    for (const [w, max] of [[390, 8500], [1440, 6500]]) {
      await b.open("/", w);
      const h = await b.evaluate(() => document.documentElement.scrollHeight);
      if (h >= max) fail("a6", `${w} px : accueil de ${h} px (moins de ${max})`);
    }
    const got = await b.evaluate(() => ({
      cards: [...document.querySelectorAll("#work article")].map((a) => a.innerText.replace(/\s+/g, " ")),
      ids: ["work", "skills", "journey", "contact"].filter((i) => !document.getElementById(i)?.matches("section")),
      all: [...document.querySelectorAll('#work a[href="/projets/"]')].map((a) => a.innerText).join(),
      old: !!document.querySelector(".proofs"),
    }));
    const want = [["O'Braisé chez Camara", "Client"], ["AquaPay", "En test"], ["Markodience", "En ligne"], ["Novembre Bleu", "Bénévolat"]];
    want.forEach(([n, s], i) => { if (!got.cards[i]?.includes(n) || !got.cards[i].endsWith(s)) fail("a6", `projet ${i + 1} : « ${got.cards[i]} » au lieu de ${n}, ${s}`); });
    if (got.cards.length !== 4) fail("a6", `${got.cards.length} projets choisis au lieu de 4`);
    if (got.ids.length) fail("a6", `sections absentes : ${got.ids.join(", ")}`);
    if (!/34/.test(got.all)) fail("a6", "lien vers les 34 projets absent");
    if (got.old) fail("a6", "section des preuves encore présente");
  },

  // Contact et pied de page sans répétition
  async a7(b) {
    for (const p of ["/", "/projets/", "/projets/gescom/", "/design-graphique/", "/mentions-legales/"]) {
      const text = await visibleText(b, p, "fr");
      for (const x of [profile.email, ...profile.phones.map((ph) => ph.display)]) {
        const n = text.split(x).length - 1;
        if (n !== 1) fail("a7", `${p} : « ${x} » écrit ${n} fois`);
      }
    }
    for (const lang of ["fr", "en"]) {
      const t = dict[lang];
      await b.evaluate((l) => localStorage.setItem("lang", l), lang);
      await b.open("/", 390);
      const groups = await b.evaluate(() => [...document.querySelectorAll("#contact fieldset")].map((f) => f.querySelectorAll("button").length));
      if (groups.join() !== `${t.briefNeeds.length},${t.briefTimes.length}`) fail("a7", `questions du contact : ${groups}`);
      for (let i = 0; i < t.briefNeeds.length; i++)
        for (let j = 0; j < t.briefTimes.length; j++) {
          const href = await b.evaluate(async (x, y) => {
            const f = document.querySelectorAll("#contact fieldset");
            f[0].querySelectorAll("button")[x].click();
            f[1].querySelectorAll("button")[y].click();
            await new Promise((r) => setTimeout(r, 40));
            return decodeURIComponent(document.querySelector("#contact .brief a").href);
          }, i, j);
          if (!href.startsWith(`${profile.whatsapp}?text=`) || !href.includes(t.briefNeeds[i].toLowerCase()) || !href.includes(t.briefTimes[j].toLowerCase())) fail("a7", `${lang} : message inattendu « ${href} »`);
        }
    }
    await b.evaluate(() => localStorage.setItem("lang", "fr"));
    await b.open("/", 390);
    const r = await b.evaluate(() => ({
      hrefs: [...document.querySelectorAll("#contact a, footer a")].map((a) => a.getAttribute("href")),
      h: document.documentElement.scrollHeight - document.getElementById("contact").getBoundingClientRect().top - scrollY,
    }));
    for (const x of [`mailto:${profile.email}`, profile.tel, profile.cv, profile.vcard, profile.linkedin, profile.behance, profile.civart, "/mentions-legales/"]) if (!r.hrefs.includes(x)) fail("a7", `lien absent : ${x}`);
    if (r.h >= 1500) fail("a7", `contact et pied de page : ${Math.round(r.h)} px à 390 px (moins de 1 500)`);
  },

  // Page Projets et pages de projet plus légères
  async a8(b) {
    const count = (o) => projects.filter((p) => !o || offers[o].includes(p.category)).length;
    const cards = () => document.querySelectorAll(".cards-grid article").length;
    for (const [hash, o] of [["", null], ["#brand", "brand"], ["#product", "product"], ["#motion", "motion"], ["#web", "product"], ["#branding", "brand"]]) {
      await b.open(`/projets/${hash}`, 390);
      const n = await b.evaluate(cards);
      if (n !== count(o)) fail("a8", `/projets/${hash} : ${n} projets au lieu de ${count(o)}`);
    }
    await b.open("/projets/", 390);
    const r = await b.evaluate(async () => {
      const out = { h: document.documentElement.scrollHeight, clicks: [] };
      const tops = [...document.querySelectorAll(".cards-grid article")].slice(0, 2).map((a) => Math.round(a.getBoundingClientRect().top));
      out.twoPerRow = tops[0] === tops[1];
      out.links = [...document.querySelectorAll(".cards-grid article")].map((a) => [...a.querySelectorAll("a")].map((x) => [x.getAttribute("href"), x.target, x.rel]));
      out.text = [...document.querySelectorAll(".cards-grid article")].map((a) => a.innerText);
      for (const btn of document.querySelectorAll(".filters button")) {
        btn.click();
        await new Promise((ok) => setTimeout(ok, 60));
        out.clicks.push([btn.innerText.replace(/\s+/g, " "), document.querySelectorAll(".cards-grid article").length]);
      }
      return out;
    });
    if (projects.length !== 34) fail("a8", `${projects.length} projets au lieu de 34`);
    if (r.h >= 8500) fail("a8", `page Projets : ${r.h} px à 390 px (moins de 8 500)`);
    for (const x of (await b.evaluate(outside)).slice(0, 3)) fail("a8", `page Projets : ${x} dépasse de l'écran`);
    if (!r.twoPerRow) fail("a8", "deux projets par ligne attendus sur téléphone");
    const wantClicks = [["Tous", null], ["La marque", "brand"], ["Le produit", "product"], ["Le mouvement", "motion"]].map(([l, o]) => `${l} ${count(o)}:${count(o)}`);
    if (r.clicks.map(([l, n]) => `${l}:${n}`).join() !== wantClicks.join()) fail("a8", `filtres : ${JSON.stringify(r.clicks)}`);
    if (r.links.some((l) => l.length !== 1)) fail("a8", "une carte doit avoir un seul lien");
    for (const p of projects.filter((x) => x.links.behance)) if (!r.links.some(([l]) => l[0] === p.links.behance && l[1] === "_blank" && /noopener/.test(l[2]))) fail("a8", `${p.key} ne mène plus à Behance dans un nouvel onglet`);
    for (const p of projects) {
      const html = read(`out/projets/${p.key}/index.html`).replace(/&amp;/g, "&");
      for (const href of Object.values(p.links)) if (!html.includes(`href="${href}"`)) fail("a8", `projets/${p.key} : lien ${href} absent`);
      const study = caseStudies[p.key];
      // Le client, ou « Projet personnel » : sans lui, un exercice passerait pour une commande.
      const client = typeof p.client === "string" ? p.client : p.client.fr;
      if (!new RegExp(`<dt>Client</dt><dd>${client.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</dd>`).test(html.replace(/&#x27;/g, "'"))) fail("a8", `projets/${p.key} : client « ${client} » absent`);
      const plain = html.replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
      if (study) for (const c of study.chapters) if (!plain.includes(c.p.fr)) fail("a8", `projets/${p.key} : récit incomplet (${c.h.fr})`);
      for (const g of study?.gallery || []) if (!html.includes(`src="${typeof g === "string" ? g : g.src}"`)) fail("a8", `projets/${p.key} : image absente`);
      // Légendes des images, avec les crédits photo
      for (const g of study?.gallery || []) if (typeof g !== "string" && !plain.includes(`<span>${g.title.fr}</span>`)) fail("a8", `projets/${p.key} : légende absente (${g.title.fr})`);
    }
    await b.open("/design-graphique/", 390);
    const g = await b.evaluate(async () => {
      [...document.querySelectorAll(".filters button")].at(-1).click();
      await new Promise((ok) => setTimeout(ok, 200));
      return { n: document.querySelectorAll(".dg-card").length, mtn: [...document.querySelectorAll(".dg-card")].filter((c) => /Exercice de sélection · MTN Academy/.test(c.innerText)).length };
    });
    // Visionneuse au clavier : Tab reste dedans, Échap rend le focus à la vignette.
    await b.evaluate(() => document.querySelector(".dg-card").focus());
    await b.key("Enter", "Enter", 13);
    await new Promise((ok) => setTimeout(ok, 200));
    for (let i = 0; i < 4; i++) await b.key("Tab", "Tab", 9);
    if (!(await b.evaluate(() => !!document.activeElement.closest(".dg-box")))) fail("a8", "galerie : Tab sort de la visionneuse");
    await b.key("Escape", "Escape", 27);
    await new Promise((ok) => setTimeout(ok, 200));
    if (!(await b.evaluate(() => document.activeElement === document.querySelector(".dg-card") && !document.querySelector(".dg-box")))) fail("a8", "galerie : focus perdu à la fermeture");
    if (g.n !== 122) fail("a8", `galerie : ${g.n} visuels au lieu de 122`);
    if (g.mtn !== MTN) fail("a8", `affiches MTN avec mention d'exercice : ${g.mtn} au lieu de ${MTN}`);
    for (const x of (await b.evaluate(outside)).slice(0, 3)) fail("a8", `galerie : ${x} dépasse de l'écran`);
    for (const p of ["/", "/projets/", "/projets/gescom/", "/design-graphique/"]) {
      await b.open(p, 1280);
      const caps = await b.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => e.childElementCount === 0 && e.textContent.trim() && getComputedStyle(e).textTransform === "uppercase").map((e) => e.textContent.trim().slice(0, 30)));
      if (caps.length) fail("a8", `${p} : étiquettes en capitales (${caps.slice(0, 3).join(", ")})`);
    }
  },

  // CV, image de partage et contrôle final
  async a9(b) {
    const cv = pdfText("public/cv/cv-cisse-vamourou.pdf");
    if (cv.pages !== 1) fail("a9", `CV : ${cv.pages} pages au lieu d'une`);
    if (cv.text.length < 1500) fail("a9", "CV : texte illisible dans le PDF");
    if (!cv.text.includes(profile.title.fr)) fail("a9", "CV sans le nouveau titre");
    for (const w of ["Cissé Vamourou", "Certifications", "ONG AICHA", "+225 07 77 54 36 48", "Wina Services"]) if (!cv.text.includes(w)) fail("a9", `CV sans « ${w} »`);
    const ai = /claude|agentique|agents? IA|développement assisté/i.exec(cv.text);
    if (ai) fail("a9", `CV : « ${ai[0]} »`);
    if (/1997|célibataire|ivoirienne|nationalité|date de naissance|situation familiale|référence|0707725982|07 07 72 59 82/i.test(cv.text)) fail("a9", "CV : donnée personnelle exclue");
    const og = readFileSync("public/og.jpg");
    let i = 2;
    while (!(og[i + 1] >= 0xc0 && og[i + 1] <= 0xc2)) i += 2 + og.readUInt16BE(i + 2);
    if (og.readUInt16BE(i + 7) !== 1200 || og.readUInt16BE(i + 5) !== 630) fail("a9", "og.jpg n'est pas en 1200 × 630");
    if (createHash("sha1").update(readFileSync("public/og.jpg")).digest("hex") === OLD_OG) fail("a9", "public/og.jpg n'a pas été refaite");
    if (/Designer produit · développement agentique/.test(read("docs/PROGRESS.md").split("Lot « accueil-allege »")[1] || "x")) fail("a9", "journal : ancien titre dans la section du lot");
    if (!/accueil-allege[\s\S]*1200 × 630/.test(read("docs/PROGRESS.md"))) fail("a9", "journal : CV et image de partage non notés");
    b.logs.length = 0;
    for (const w of [1440, 390]) for (const p of ["/", "/projets/", "/projets/markodience/", "/design-graphique/"]) {
      await b.open(p, w);
      await b.evaluate(revealAll);
    }
    if (b.logs.length) fail("a9", `erreurs dans la console : ${b.logs.slice(0, 3).join(" | ")}`);
  },
};

// Un Chrome par groupe, trois à la fois : chaque groupe garde sa langue et son thème pour lui.
const queue = Object.entries(tests).filter(([id]) => !only || id.replace("sombre", "") === only);
await Promise.all([0, 1, 2].map(async () => {
  for (let next = queue.shift(); next; next = queue.shift()) await withBrowser(next[1]);
}));
errors.sort();

if (errors.length) {
  console.error(`Accueil allégé : ${errors.length} problème(s)\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("Accueil allégé : tout est conforme.");
