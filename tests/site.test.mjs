// Contrôles du site exporté (out/), avec des mesures dans Chrome sans fenêtre.
// `node tests/site.test.mjs` lance tout ; `node tests/site.test.mjs a4` lance un seul groupe.
import sharp from "sharp";
import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { promisify } from "node:util";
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

// Cartes blanches posées sur la page blanche : bordure d'au moins 1 px, qui se distingue du blanc.
const flatCards = () =>
  [...document.querySelectorAll(".nx, .pcard, .proofs a, .dg-cta, .certs, .filters button[aria-pressed='false'], .btn.line, .top-bar, .lang, .icon-btn")].filter((el) => {
    const s = getComputedStyle(el), r = el.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    const [cr, cg, cb, a = 1] = s.borderTopColor.match(/[\d.]+/g).map(Number);
    const ink = Math.min(cr, cg, cb) * a + 255 * (1 - a);
    return parseFloat(s.borderTopWidth) < 1 || ink > 240;
  }).map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(" ").join(".")}`);

// Fond, police, contrastes de cinq pages, dans un thème.
const BG = { light: "rgb(255, 255, 255)", dark: "rgb(22, 17, 42)" };
const colours = async (b, scheme) => {
  await b.media(scheme);
  for (const p of ["/", "/projets/", "/projets/gescom/", "/civart/", "/mentions-legales/", "/404.html"]) {
    await b.open(p, 1440);
    for (const w of [1440, 390]) {
      // Animations réduites : tout est affiché sans défiler (vérifié par a5).
      await b.resize(w);
      const r = await b.evaluate(() => ({ bg: getComputedStyle(document.body).backgroundColor, font: getComputedStyle(document.body).fontFamily, halo: getComputedStyle(document.body, "::before").backgroundImage, under: getComputedStyle(document.body, "::before").backgroundColor }));
      if (r.bg !== BG[scheme]) fail("a4", `${p} ${scheme} ${w} px : fond ${r.bg} au lieu de ${BG[scheme]}`);
      // Blanc pur en clair (choix du propriétaire, 24/12/2026) : aucun halo par-dessus.
      if (scheme === "light" && (r.halo !== "none" || r.under !== BG.light)) fail("a4", `${p} ${w} px : halo ${r.halo.slice(0, 60)} sur ${r.under}`);
      if (scheme === "light") for (const x of await b.evaluate(flatCards)) fail("a4", `${p} ${w} px : ${x} sans bordure visible sur le blanc`);
      if (p === "/") {
        const lost = await b.evaluate(() => [".nx", ".proofs a", ".certs", ".top-bar", ".kicker.light span"].filter((q) => !document.querySelector(q)));
        for (const q of lost) fail("a4", `${q} introuvable : bordure non vérifiée`);
        // Pastille posée sur le violet : son contour reste blanc.
        const edge = await b.evaluate(() => getComputedStyle(document.querySelector(".kicker.light span")).borderTopColor);
        if (scheme === "light" && !/^rgba\(255, 255, 255, 0\.9\)$/.test(edge)) fail("a4", `${w} px : contour de la pastille ${edge}`);
      }
      if (!/^"?poppins/i.test(r.font)) fail("a4", `${p} : police ${r.font}`);
      const { bad, checked } = await b.evaluate(contrastReport);
      if (checked < (p === "/404.html" ? 5 : 10)) fail("a4", `${p} ${scheme} : trop peu de textes mesurés (${checked})`);
      for (const x of bad) fail("a4", `${p} ${scheme} ${w} px : contraste ${x}`);
    }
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
      const w = (c, fallback) => ((ctx.font = `800 100px "${family}", ${fallback}`), ctx.measureText(c).width);
      const missing = [..."éèêçàœÉÀ’«»"].filter((c) => w(c, "monospace") !== w(c, "serif"));
      return { family, loaded: !!face, missing };
    });
    if (!/poppins/i.test(r.family)) fail("a1", `police du h1 : ${r.family}`);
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
    const badFr = fr.match(/FCFA|(?:^|\s)dès\s(?!que possible)|tarif|acompte/i);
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

  // Fond blanc pur, Poppins, contrastes
  a4: (b) => colours(b, "light"),
  a4sombre: (b) => colours(b, "dark"),

  // Accueil : toutes les parties du design rétabli, visibles, sur ordinateur et téléphone
  async a5(b) {
    const parts = [".nx-portrait", ".nx-photo", ".nx-title", ".nx-spot", ".marquee", ".proofs", ".pillars", ".show", ".method", ".toolstrip", ".timeline", ".certs", ".contact", ".foot-big"];
    for (const motion of ["reduce", "no-preference"]) {
      await b.media("light", motion);
      for (const w of [1440, 390]) {
        await b.open("/", w);
        // Animations réduites : tout doit être visible sans défiler.
        if (motion !== "reduce") await b.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 2) { scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 80)); } await new Promise((r) => setTimeout(r, 1200)); });
        const bad = await b.evaluate((list) => {
          const seen = (el) => { const r = el.getBoundingClientRect(); let o = 1; for (let n = el; n; n = n.parentElement) o *= +getComputedStyle(n).opacity; return r.width > 0 && r.height > 0 && o > 0.95 && getComputedStyle(el).visibility !== "hidden"; };
          return [...list.filter((q) => !document.querySelector(q) || !seen(document.querySelector(q))), ...[...document.querySelectorAll("[data-reveal]")].filter((el) => !seen(el)).map((el) => `[data-reveal] ${el.className}`)];
        }, parts);
        for (const q of bad) fail("a5", `${w} px, animations ${motion} : ${q} absent ou invisible`);
      }
    }
    await b.media("light");
    await b.open("/", 1440);
    const n = await b.evaluate(() => ({
      proofs: document.querySelectorAll(".proofs li").length, offers: document.querySelectorAll(".pillar img").length, show: document.querySelectorAll(".show-item").length,
      certs: document.querySelectorAll(".certs li").length, steps: document.querySelectorAll(".timeline > li").length, clock: document.querySelector(".top-clock")?.innerText || "",
    }));
    const want = { proofs: 4, offers: 3, show: 4, certs: 4, steps: 5 };
    for (const [k, v] of Object.entries(want)) if (n[k] !== v) fail("a5", `${k} : ${n[k]} au lieu de ${v}`);
    if (!/ABJ\s+\d\d:\d\d/.test(n.clock)) fail("a5", `heure d'Abidjan : « ${n.clock} »`);
    // Rien ne dépasse, dans les deux langues
    for (const lang of ["fr", "en"]) {
      await b.evaluate((l) => localStorage.setItem("lang", l), lang);
      await b.open("/", 1440);
      for (const w of [360, 390, 768, 1024, 1440, 1920]) {
        await b.resize(w);
        for (const x of (await b.evaluate(outside)).slice(0, 3)) fail("a5", `${w} px ${lang} : ${x} dépasse de l'écran`);
      }
    }
    await b.evaluate(() => localStorage.setItem("lang", "fr"));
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

  // Contact : message WhatsApp et liens
  async a7(b) {
    await b.open("/", 390);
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
    const r = await b.evaluate(() => ({ hrefs: [...document.querySelectorAll("#contact a, footer a")].map((a) => a.getAttribute("href")) }));
    for (const x of [`mailto:${profile.email}`, profile.tel, profile.cv, profile.vcard, profile.linkedin, profile.behance, profile.civart, "/mentions-legales/"]) if (!r.hrefs.includes(x)) fail("a7", `lien absent : ${x}`);
  },

  // Page Projets, pages de projet et galerie
  async a8(b) {
    const count = (o) => projects.filter((p) => !o || offers[o].includes(p.category)).length;
    const cards = () => document.querySelectorAll(".cards-grid article").length;
    for (const [hash, o] of [["", null], ["#brand", "brand"], ["#product", "product"], ["#motion", "motion"], ["#web", "product"], ["#branding", "brand"]]) {
      await b.open(`/projets/${hash}`, 390);
      // Le filtre de l'adresse s'applique après l'affichage : 5 s au plus, puis le nombre lu fait foi.
      let n = await b.evaluate(cards);
      for (let i = 0; i < 50 && n !== count(o); i++) {
        await new Promise((ok) => setTimeout(ok, 100));
        n = await b.evaluate(cards);
      }
      if (n !== count(o)) fail("a8", `/projets/${hash} : ${n} projets au lieu de ${count(o)}`);
    }
    await b.open("/projets/", 390);
    const r = await b.evaluate(async () => {
      const out = { clicks: [] };
      out.links = [...document.querySelectorAll(".cards-grid article")].map((a) => [...a.querySelectorAll("a")].map((x) => [x.getAttribute("href"), x.target, x.rel]));
      out.text = [...document.querySelectorAll(".cards-grid article")].map((a) => a.innerText);
      for (const btn of document.querySelectorAll(".filters button")) {
        btn.click();
        await new Promise((ok) => setTimeout(ok, 60));
        out.clicks.push([btn.innerText.replace(/\s+/g, " "), document.querySelectorAll(".cards-grid article").length]);
      }
      return out;
    });
    // L'ancienne vignette de « Vague Rose » était presque vide.
    if (createHash("sha1").update(readFileSync("out/videos/vague-rose.jpg")).digest("hex") === "a1b2561d97a807f598de5251f728386314dcdb74") fail("a8", "Vague Rose : ancienne vignette presque vide");
    if (projects.length !== 34) fail("a8", `${projects.length} projets au lieu de 34`);
    const wantClicks = [["Tous", null], ["La marque", "brand"], ["Le produit", "product"], ["Le mouvement", "motion"]].map(([l, o]) => `${l} ${count(o)}:${count(o)}`);
    if (wantClicks.join() !== "Tous 34:34,La marque 9:9,Le produit 13:13,Le mouvement 12:12") fail("a8", `répartition des projets : ${wantClicks}`);
    if (r.clicks.map(([l, n]) => `${l}:${n}`).join() !== wantClicks.join()) fail("a8", `filtres : ${JSON.stringify(r.clicks)}`);
    // Chaque carte : client, titre, étiquettes et bouton du design rétabli.
    projects.length === r.text.length && r.text.forEach((x, i) => { if (!r.links[i].length || x.split("\n").length < 4) fail("a8", `carte ${i + 1} incomplète : ${x.slice(0, 60)}`); });
    for (const p of projects.filter((x) => x.links.behance)) if (!r.links.some(([l]) => l[0] === p.links.behance && l[1] === "_blank" && /noopener/.test(l[2]))) fail("a8", `${p.key} ne mène plus à Behance dans un nouvel onglet`);
    for (const p of projects) {
      const html = read(`out/projets/${p.key}/index.html`).replace(/&amp;/g, "&");
      for (const href of Object.values(p.links)) if (!html.includes(`href="${href}"`)) fail("a8", `projets/${p.key} : lien ${href} absent`);
      const study = caseStudies[p.key];
      // Le client, ou « Projet personnel » : sans lui, un exercice passerait pour une commande.
      const client = typeof p.client === "string" ? p.client : p.client.fr;
      if (!(html.replace(/&#x27;/g, "'").match(/<p class="pcard-meta pd-meta">[\s\S]*?<\/p>/)?.[0] || "").includes(`<span>${client}</span>`)) fail("a8", `projets/${p.key} : client « ${client} » absent`);
      const plain = html.replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
      if (study) for (const c of study.chapters) if (!plain.includes(c.p.fr)) fail("a8", `projets/${p.key} : récit incomplet (${c.h.fr})`);
      for (const g of study?.gallery || []) if (!html.includes(`src="${typeof g === "string" ? g : g.src}"`)) fail("a8", `projets/${p.key} : image absente`);
      // Légendes des images, avec les crédits photo
      for (const g of study?.gallery || []) if (typeof g !== "string" && !plain.includes(`<span>${g.title.fr}</span>`)) fail("a8", `projets/${p.key} : légende absente (${g.title.fr})`);
    }
    await b.open("/civart/", 390);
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
    // Rien ne dépasse de l'écran, à quatre largeurs
    for (const p of ["/projets/", "/projets/gescom/", "/projets/obraise/", "/projets/novembre-bleu/", "/civart/", "/mentions-legales/", "/404.html"]) {
      await b.open(p, 1440);
      for (const w of [360, 390, 768, 1440]) {
        await b.resize(w);
        for (const x of (await b.evaluate(outside)).slice(0, 3)) fail("a8", `${p} ${w} px : ${x} dépasse de l'écran`);
      }
    }
  },

  // Accueil : chaque carte dit quel projet et de quel type ; bouton de devis réduit
  async a10(b) {
    const KIND = {
      fr: { GESCOM: "CRM, gestion commerciale", Markodience: "Plateforme SaaS pour community managers", "ONG AICHA": "Site web d'association", "O'Braisé chez Camara": "Identité visuelle de restaurant", "P'KOS Sandwich": "Identité visuelle de sandwicherie", "Novembre Bleu": "Film de sensibilisation", AquaPay: "Application mobile de recharge d'eau" },
      en: { GESCOM: "CRM, sales management", Markodience: "SaaS platform for community managers", "ONG AICHA": "Association website", "O'Braisé chez Camara": "Restaurant visual identity", "P'KOS Sandwich": "Sandwich shop visual identity", "Novembre Bleu": "Awareness film", AquaPay: "Mobile app for water top-ups" },
    };
    // Images des offres : montages de plusieurs projets, nommés dans la légende.
    const OFFERS = { fr: ["Affiches : ONG AICHA, Congrès JID, P'KOS", `AquaPay : ${KIND.fr.AquaPay.toLowerCase()}`, "ONG AICHA : carrousel de sensibilisation"], en: ["Posters: ONG AICHA, JID Congress, P'KOS", `AquaPay: ${KIND.en.AquaPay.toLowerCase()}`, "ONG AICHA: awareness carousel"] };
    await b.media("light");
    for (const lang of ["fr", "en"]) {
      await b.open("/", 1440);
      await b.evaluate(async (l) => { [...document.querySelectorAll(".lang button")].find((x) => x.textContent.trim().toLowerCase().startsWith(l)).click(); await new Promise((r) => setTimeout(r, 300)); }, lang);
      for (const w of [1440, 360, 390, 768, 1920]) {
        await b.resize(w);
        const r = await b.evaluate(() => {
          const read = (el, q) => { const x = el.querySelector(q), k = x?.getBoundingClientRect(); return x && k.width && k.height && getComputedStyle(x).visibility === "visible" ? { t: x.innerText.replace(/\s+/g, " ").trim(), size: parseFloat(getComputedStyle(x).fontSize), y: k.y } : { t: "", size: 0, y: 0 }; };
          const cards = (q, name, kind, note) => [...document.querySelectorAll(q)].map((el) => ({ name: read(el, name), kind: read(el, kind), note: note && read(el, note) }));
          return {
            spot: cards(".nx-spot", "h2", ".nx-spot-sub"), proofs: cards(".proofs li", "b", "small", "strong"), show: cards(".show-item", "h3", ".show-kind"),
            offers: [...document.querySelectorAll(".pillar")].map((el) => read(el, ".offer-shown").t),
            quotes: [...document.querySelectorAll(".offer-quote")].map((a) => ({ h: a.getBoundingClientRect().height, size: getComputedStyle(a).fontSize, href: a.href })),
          };
        });
        const at = `${lang} ${w} px`;
        for (const [k, n] of [["spot", 1], ["proofs", 4], ["show", 4]]) {
          if (r[k].length !== n) fail("a10", `${at} : ${r[k].length} carte(s) ${k} au lieu de ${n}`);
          for (const c of r[k]) if (c.kind.t.toLowerCase() !== (KIND[lang][c.name.t] || "?").toLowerCase()) fail("a10", `${at} ${k} : « ${c.name.t} » de type « ${c.kind.t} »`);
        }
        for (const c of r.proofs) {
          if (!(c.kind.y < c.name.y && c.name.y < c.note.y)) fail("a10", `${at} : « ${c.name.t} » : ordre type, nom, accroche non tenu`);
          if (!(c.name.size > c.kind.size && c.name.size > c.note.size) || !c.note.t) fail("a10", `${at} : « ${c.name.t} » n'est pas le plus grand titre`);
        }
        if (r.offers.join("|") !== OFFERS[lang].join("|")) fail("a10", `${at} : légendes des offres : ${r.offers.join(" | ")}`);
        if (r.quotes.length !== 3) fail("a10", `${at} : ${r.quotes.length} boutons de devis`);
        for (const q of r.quotes) if (q.h < 32 || q.h > 36 || q.size !== "14px" || !/^https:\/\/wa\.me\/\d+\?text=./.test(q.href)) fail("a10", `${at} : bouton de devis ${q.h} px, ${q.size}`);
        for (const x of (await b.evaluate(outside)).slice(0, 3)) fail("a10", `${at} : ${x} dépasse de l'écran`);
      }
    }
    await b.evaluate(() => localStorage.clear());
  },

  // GESCOM : captures de la version du 24/12/2026 (menu violet, fond blanc, Prospects)
  async a11() {
    // Fichier, taille, empreinte de l'ancienne image (à ne plus retrouver)
    const list = [
      ["projects/gescom", "jpg", 1600, 1000, "241c521b47ef46f5ec972a260f8d2a4939916655"],
      ["cases/gescom-1", "webp", 1360, 850, "e93500ffdddee2746a6412f3a7fa0aa904100f2d"],
      ["cases/gescom-2", "webp", 1360, 850, "e8f82399b63cd5b6d6893edd8ac0f510adff949f"],
      ["cases/gescom-3", "webp", 1360, 850, "32548ccdf3f20a2bff8810e4f7b8e05de940461d"],
      ["cases/gescom-4", "webp", 1400, 896, "32f74487984546561a400c12c3bd13cf105780c0"],
    ];
    const near = (px, want, tol) => px.every((v, i) => Math.abs(v - want[i]) <= tol);
    for (const [f, ext, w, h, old] of list) {
      const big = `public/images/${f}.${ext}`;
      if (createHash("sha1").update(readFileSync(big)).digest("hex") === old) fail("a11", `${big} : ancienne capture`);
      const { data, info } = await sharp(big).removeAlpha().raw().toBuffer({ resolveWithObject: true });
      if (info.width !== w || info.height !== h) fail("a11", `${big} : ${info.width} × ${info.height} au lieu de ${w} × ${h}`);
      const at = (x, y) => [...data.subarray((y * info.width + x) * 3, (y * info.width + x) * 3 + 3)];
      if (/cases\/gescom-[123]$/.test(f)) {
        if (!near(at(8, 500), [61, 10, 94], 14)) fail("a11", `${big} : menu violet absent (${at(8, 500)})`);
        if (!near(at(700, 10), [255, 255, 255], 3)) fail("a11", `${big} : fond non blanc (${at(700, 10)})`);
      }
      // Ancien crème de l'application (#fffdf8 et proches) : presque aucun pixel.
      let cream = 0;
      for (let i = 0; i < data.length; i += 3) if (data[i] > 250 && data[i + 1] > 246 && data[i] - data[i + 2] >= 5 && data[i + 1] - data[i + 2] >= 3) cream++;
      if (cream > info.width * info.height * 0.01) fail("a11", `${big} : ${cream} pixels crème`);
      const small = await sharp(`public/images/${f}-640.webp`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
      if (small.info.width !== 640 || Math.abs(small.info.height - (640 * h) / w) > 1) fail("a11", `${f}-640.webp : ${small.info.width} × ${small.info.height}`);
      const ref = await sharp(big).resize({ width: 640, height: small.info.height, fit: "fill" }).removeAlpha().raw().toBuffer();
      const gap = ref.reduce((n, v, i) => n + Math.abs(v - small.data[i]), 0) / ref.length;
      if (gap > 4) fail("a11", `${f}-640.webp ne montre pas la même image (écart moyen ${gap.toFixed(1)})`);
    }
    const p = projects.find((x) => x.key === "gescom"), st = caseStudies.gescom;
    for (const l of ["fr", "en"]) {
      const text = [p.desc[l], ...st.compare.flat().map((x) => x[l]), ...st.features.map((x) => x[l])].join(" ");
      if (/contact/i.test(text)) fail("a11", `GESCOM (${l}) : « ${text.match(/.{20}contact.{10}/i)?.[0]} » : l'application dit Prospects`);
      if (!st.gallery.every((g) => (l === "fr" ? /données d'exemple/ : /sample data/).test(g.title[l]))) fail("a11", `GESCOM (${l}) : légende sans la mention des données d'exemple`);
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
    // Image de partage violette (choix du propriétaire, 24/12/2026) : bord blanc, panneau #6f52cc, moins de 300 Ko.
    if (og.length >= 300 * 1024) fail("a9", `og.jpg : ${Math.round(og.length / 1024)} Ko`);
    const pixels = (x) => sharp(x).removeAlpha().raw().toBuffer();
    const px = await pixels(og);
    let violet = 0;
    for (let k = 0; k < px.length; k += 3) if (Math.abs(px[k] - 111) + Math.abs(px[k + 1] - 82) + Math.abs(px[k + 2] - 204) < 24) violet++;
    if (violet < 1200 * 630 * 0.45) fail("a9", `og.jpg : violet sur ${Math.round(violet / 7560)} % de l'image`);
    if (Math.min(...px.subarray(0, 30)) < 250) fail("a9", "og.jpg : bord non blanc");
    const model = read("docs/design/og.html").replace(/<br \/>/g, " ");
    for (const w of ["Cisse Vamourou", "Je crée la marque et le produit qui va avec", "Designer &amp; créateur de produits digitaux", "Poppins"]) if (!model.includes(w)) fail("a9", `og.html sans « ${w} »`);
    // Le script refait la même image (rendu des lettres : écart moyen toléré de 2 sur 255).
    const redo = join(mkdtempSync(join(tmpdir(), "og-")), "og.jpg");
    await promisify(execFile)("node", ["scripts/og.mjs", redo], { timeout: 60000 });
    const again = existsSync(redo) ? await pixels(redo) : [];
    const diff = px.reduce((n, v, k) => n + Math.abs(v - again[k]), 0) / px.length;
    if (!(diff <= 2)) fail("a9", `scripts/og.mjs ne refait pas og.jpg (écart moyen ${diff.toFixed(1)})`);
    // CV gardé tel quel (choix du propriétaire, 23/12/2026).
    for (const [f, h] of [["public/cv/cv-cisse-vamourou.pdf", "44ef0064647da2e822373ffaeba2cfb5b3e89b73"]]) if (createHash("sha1").update(readFileSync(f)).digest("hex") !== h) fail("a9", `${f} a changé`);
    const shots = existsSync("docs/captures/design-precedent") ? readdirSync("docs/captures/design-precedent").filter((f) => f.endsWith(".jpg")) : [];
    const distinct = new Set(shots.map((f) => createHash("sha1").update(readFileSync(`docs/captures/design-precedent/${f}`)).digest("hex"))).size;
    if (distinct !== 8) fail("a9", `captures différentes : ${distinct} au lieu de 8`);
    const log = read("docs/PROGRESS.md").split("## Lot « design-precedent »")[1] || "";
    if (!/cb749cf/.test(log) || !/Designer & créateur de produits digitaux/.test(log) || !/aucun prix/i.test(log)) fail("a9", "journal : section design-precedent incomplète");
    if (/Designer produit · développement agentique/.test(read("docs/PROGRESS.md").split("Lot « accueil-allege »")[1] || "x")) fail("a9", "journal : ancien titre dans la section du lot");
    if (!/accueil-allege[\s\S]*1200 × 630/.test(read("docs/PROGRESS.md"))) fail("a9", "journal : CV et image de partage non notés");
    const now = read("docs/PROGRESS.md").split("## Lot « blanc-et-cartes »")[1] || "";
    for (const w of ["#ffffff", "36 px", "Prospects", "données d'exemple", "og.jpg"]) if (!now.includes(w)) fail("a9", `journal : « ${w} » absent de la section blanc-et-cartes`);
    b.logs.length = 0;
    for (const w of [1440, 390]) for (const p of ["/", "/projets/", "/projets/markodience/", "/civart/"]) {
      await b.open(p, w);
      await b.evaluate(revealAll);
    }
    if (b.logs.length) fail("a9", `erreurs dans la console : ${b.logs.slice(0, 3).join(" | ")}`);
  },
};

// Un Chrome par groupe, trois à la fois : chaque groupe garde sa langue et son thème pour lui.
const queue = Object.entries(tests).filter(([id]) => !only || id.replace("sombre", "") === only);
// Tous vont au bout, même si l'un échoue : sinon leurs Chrome resteraient ouverts et chargeraient l'ordinateur.
const ends = await Promise.allSettled([0, 1, 2].map(async () => {
  for (let next = queue.shift(); next; next = queue.shift()) await withBrowser(next[1]);
}));
const broken = ends.find((e) => e.status === "rejected");
if (broken) throw broken.reason;
errors.sort();

if (errors.length) {
  console.error(`Site : ${errors.length} problème(s)\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("Site : tout est conforme.");
