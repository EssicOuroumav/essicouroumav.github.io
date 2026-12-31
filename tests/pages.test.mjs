// Contrôles des pages exportées (out/), un groupe par ticket du lot « positionnement-mobile ».
// `node tests/pages.test.mjs` lance tout ; `node tests/pages.test.mjs t1` lance un seul groupe.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const { dict } = await import("../app/dict.js");
const { projects } = await import("../app/data.js");
const dataMod = await import("../app/data.js");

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
    const pages = ["", "projets", "civart", "projets/gescom"];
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
      for (const href of ['href="/"', 'href="/projets/"', 'href="/civart/"', 'href="/#journey"', 'href="/#contact"', "linktr.ee/civart.ci"]) {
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
    if (!quote) fail("t2", "lien « Demander un devis » du premier écran mobile (.nx-quote-mobile) absent de l'accueil");
    else {
      if (!/href="https:\/\/wa\.me\/\d+\?text=/.test(quote[0])) fail("t2", "le lien du premier écran doit ouvrir WhatsApp avec un message prérempli");
      if (!/Demander un devis/.test(quote[1])) fail("t2", "le lien du premier écran doit dire « Demander un devis »");
      // Avant le portrait dans le HTML, donc au-dessus sur mobile.
      if (home.indexOf("nx-quote-mobile") > home.indexOf("nx-portrait")) fail("t2", "le lien du premier écran doit précéder le portrait");
    }
    for (const p of ["projets", "projets/markodience", "civart", ""]) {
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
  t3() {
    const NEW_FR = "Designer & créateur de produits digitaux";
    const home = page("");
    const head = home.slice(0, home.indexOf("</head>"));
    const decode = (x) => x.replace(/&amp;/g, "&").replace(/&#x27;/g, "'");
    const title = decode((head.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
    if (!title.includes(NEW_FR)) fail("t3", `<title> sans le nouveau titre : « ${title} »`);
    for (const [label, re] of [
      ["meta description", /<meta name="description" content="([^"]*)"/],
      ["og:title", /<meta property="og:title" content="([^"]*)"/],
      ["og:image:alt", /<meta property="og:image:alt" content="([^"]*)"/],
      ["twitter:title", /<meta name="twitter:title" content="([^"]*)"/],
    ]) {
      const v = decode((head.match(re) || [])[1] || "");
      if (!/designer & créateur de produits digitaux/i.test(v)) fail("t3", `${label} sans le nouveau titre : « ${v} »`);
    }
    // H1 et accroche : la marque et le produit, un seul interlocuteur (lot accueil-allege, sans parler d'IA).
    const h1 = ((home.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "").replace(/<[^>]+>/g, "");
    if (!decode(h1).includes("Je crée la marque et le produit qui va avec")) fail("t3", "titre de l'accueil inattendu");
    if (!decode(home).includes("un seul interlocuteur à Abidjan, de l'idée à la mise en ligne")) fail("t3", "accroche de l'accueil inattendue");
    // Ancien titre absent partout
    const files = [];
    const list = (dir) => readdirSync(dir).forEach((n) => (statSync(join(dir, n)).isDirectory() ? list(join(dir, n)) : files.push(join(dir, n))));
    list(OUT);
    for (const f of files.filter((f) => /\.(html|txt|js|xml|vcf)$/.test(f)).concat(["README.md"])) {
      const tx = readFileSync(f, "utf8");
      if (/agentique|agentic/i.test(tx)) fail("t3", `ancien titre encore présent dans ${f}`);
    }
    const vcf = readFileSync(join(OUT, "contact/cisse-vamourou.vcf"), "utf8"); // produite depuis profile (t12)
    if (!/TITLE:Designer & créateur de produits digitaux/.test(vcf)) fail("t3", "la vCard doit porter le nouveau titre");
    if (!readFileSync("README.md", "utf8").includes(NEW_FR)) fail("t3", "le README doit reprendre le nouveau titre");
    // Image de partage refaite, 1200 × 630
    const og = readFileSync("public/og.jpg");
    if (createHash("sha1").update(og).digest("hex") === "ba3e8d19c1d611e306bb97cdc75f93f2add9a021") fail("t3", "public/og.jpg n'a pas été refaite");
    let i = 2;
    let size = null;
    while (i < og.length) {
      const marker = og[i + 1];
      const len = og.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xc2) {
        size = [og.readUInt16BE(i + 7), og.readUInt16BE(i + 5)];
        break;
      }
      i += 2 + len;
    }
    if (!size || size[0] !== 1200 || size[1] !== 630) fail("t3", `public/og.jpg doit mesurer 1200 × 630 (lu : ${size})`);
    // Projet à la une : Markodience, lien vers sa page
    const spot = (home.match(/<article class="nx-spot">([\s\S]*?)<\/article>/) || [])[1] || "";
    if (!/Markodience/.test(spot)) fail("t3", "le projet à la une doit être Markodience");
    if (!/href="\/projets\/markodience\/"/.test(spot)) fail("t3", "le bouton du projet à la une doit mener à /projets/markodience/");
  },
  t4() {
    const home = page("");
    const sec = (home.match(/<section class="sec proofs"[\s\S]*?<\/section>/) || [""])[0];
    const items = [...sec.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
    if (items.length !== 4) fail("t4", `4 preuves attendues, ${items.length} trouvées`);
    const strip = (x) => x.replace(/<!-- -->/g, "").replace(/<[^>]+>/g, " ").replace(/&#x27;/g, "'").replace(/\s+/g, " ").trim();
    const allowed = ["Client", "Bénévolat", "En service", "En ligne", "Projet personnel"]; // Bénévolat : ONG AICHA, choix du propriétaire (2026-12-10)
    const sources = (readFileSync("app/stories.js", "utf8") + readFileSync("app/data.js", "utf8")).toLowerCase();
    let delivered = 0;
    for (const it of items) {
      const status = strip((it.match(/<span class="proof-status[^"]*">([\s\S]*?)<\/span>/) || [])[1] || "");
      if (!allowed.includes(status)) fail("t4", `étiquette de statut absente ou inconnue : « ${status} »`);
      if (status !== "Projet personnel") delivered++;
      const href = (it.match(/href="([^"]+)"/) || [])[1] || "";
      if (!/^\/projets\/[a-z0-9-]+\/$/.test(href)) fail("t4", `chaque preuve doit mener à sa page projet (lu : ${href})`);
      const value = strip((it.match(/<b>([\s\S]*?)<\/b>/) || [])[1] || "");
      if (/3 jours/.test(value)) fail("t4", "« 3 jours » ne doit plus être un titre de preuve");
      if (!sources.includes(value.toLowerCase())) fail("t4", `valeur « ${value} » absente de app/stories.js et app/data.js (chiffre inventé ?)`);
    }
    if (delivered < 3) fail("t4", `au moins 3 preuves doivent porter sur du livré (${delivered} trouvées)`);
    const text = strip(sec);
    for (const [need, label] of [[/GESCOM/, "GESCOM en service"], [/Markodience/, "Markodience en ligne"], [/ONG AICHA/, "ONG AICHA depuis 2021"], [/O'Braisé|JID/, "une commande client en image"]]) {
      if (!need.test(text)) fail("t4", `preuve attendue : ${label}`);
    }
    // Les panneaux de projets phares n'affichent plus « 3 jours » en titre non plus.
    const show = [...home.matchAll(/<p class="show-proof"><b>([\s\S]*?)<\/b>/g)].map((m) => strip(m[1]));
    if (show.some((v) => /3 jours/.test(v))) fail("t4", "« 3 jours » encore en titre dans les projets phares");
  },
  t5() {
    const data = readFileSync("app/data.js", "utf8");
    if (/export const services\b/.test(data)) fail("t5", "app/data.js exporte encore l'ancien tableau `services`");
    if (!/export const offerCards\b/.test(data)) fail("t5", "app/data.js doit exporter les trois offres (`offerCards`)");
    const home = readFileSync("app/components/Home.js", "utf8");
    if (/const pillars\s*=/.test(home)) fail("t5", "les offres sont encore écrites en dur dans Home.js");
    if (!/offerCards/.test(home)) fail("t5", "Home.js doit lire `offerCards` depuis data.js");
    const dict = readFileSync("app/dict.js", "utf8");
    for (const k of ["skillsP", "skillsH", "skillsKicker", "servicesLabel"]) if (new RegExp(`\\b${k}:`).test(dict)) fail("t5", `texte inutilisé encore dans dict.js : ${k}`);
    if ((page("").match(/<div class="pillars">[\s\S]*?<\/section>/) || [""])[0].match(/<div class="pcard-media"><img /g)?.length !== 3) fail("t5", "les trois offres doivent avoir leur image");
    // Chaque offre mène à ses exemples.
    const sec = (page("").match(/<section id="skills"[\s\S]*?<\/section>/) || [""])[0];
    for (const o of ["brand", "product", "motion"]) if (!sec.includes(`href="/projets/#${o}"`)) fail("t5", `offre sans lien vers /projets/#${o}`);
  },
  t6() {
    // Offres sans prix (lot accueil-allege) : trois offres, chacune avec son devis WhatsApp qui la nomme.
    const sec = (page("").match(/<section id="skills"[\s\S]*?<\/section>/) || [""])[0];
    const cards = [...sec.matchAll(/<article[\s\S]*?<\/article>/g)].map((m) => m[0]);
    if (cards.length !== 3) fail("t6", `3 offres attendues, ${cards.length} trouvées`);
    ["La marque", "Le produit", "Le mouvement"].forEach((title, i) => {
      const href = ((cards[i] || "").match(/href="(https:\/\/wa\.me\/2250710571670\?text=[^"]+)"/) || [])[1];
      if (!href) return fail("t6", `offre « ${title} » : bouton de devis WhatsApp absent`);
      const msg = decodeURIComponent(href.split("text=")[1].replace(/&amp;/g, "&"));
      if (!msg.includes(title)) fail("t6", `offre « ${title} » : le message prérempli ne nomme pas l'offre (${msg})`);
    });
    const src = readFileSync("app/data.js", "utf8") + readFileSync("app/dict.js", "utf8") + readFileSync("app/seo.js", "utf8");
    if (/fcfa\(|prices:|priceRange|offerNote/.test(src)) fail("t6", "le code contient encore les prix des offres");
  },
  t7() {
    const home = page("");
    const title = (home.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
    if (!/Abidjan/.test(title)) fail("t7", `« Abidjan » absent du titre (${title})`);
    const desc = (home.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
    for (const w of ["Abidjan", "site", "application", "identité visuelle", "motion design"]) if (!desc.includes(w)) fail("t7", `description : « ${w} » absent`);
    const blocks = (html) => [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    const parse = (txt, where) => {
      try {
        return JSON.parse(txt);
      } catch {
        fail("t7", `JSON-LD invalide dans ${where}`);
        return null;
      }
    };
    const nodes = (j) => (j ? (j["@graph"] ? j["@graph"] : [j]) : []);
    const homeNodes = blocks(home).flatMap((b) => nodes(parse(b, "index.html")));
    const person = homeNodes.find((n) => n["@type"] === "Person");
    if (!person) fail("t7", "accueil : Person absent du JSON-LD");
    else {
      if (person.name !== "Cisse Vamourou") fail("t7", "Person : nom attendu « Cisse Vamourou »");
      if (person.jobTitle !== "Designer & créateur de produits digitaux") fail("t7", "Person : titre absent");
      if (!/^https:\/\/essicouroumav\.github\.io/.test(person.url || "")) fail("t7", "Person : url absente");
      const same = (person.sameAs || []).join(" ");
      if (!/linkedin\.com/.test(same) || !/behance\.net/.test(same)) fail("t7", "Person : sameAs LinkedIn et Behance attendus");
    }
    const civ = homeNodes.find((n) => n["@type"] === "ProfessionalService");
    if (!civ) fail("t7", "accueil : ProfessionalService Civ'Art absent");
    else {
      if (civ.name !== "Civ'Art") fail("t7", "ProfessionalService : nom « Civ'Art » attendu");
      if (!/Côte d'Ivoire/.test(JSON.stringify(civ.areaServed || ""))) fail("t7", "ProfessionalService : areaServed Côte d'Ivoire absent");
      const a = civ.address || {};
      if (a.addressLocality !== "Abidjan") fail("t7", "ProfessionalService : adresse Abidjan absente");
      if (a.streetAddress) fail("t7", "ProfessionalService : pas de rue dans l'adresse");
      if (civ.priceRange) fail("t7", "ProfessionalService : priceRange ne doit plus être publié");
    }
    // Une fiche CreativeWork par page projet.
    const dir = join(OUT, "projets");
    const slugs = existsSync(dir) ? readdirSync(dir).filter((d) => existsSync(join(dir, d, "index.html"))) : [];
    if (slugs.length < 10) fail("t7", `pages projet introuvables (${slugs.length})`);
    for (const slug of slugs) {
      const html = page(`projets/${slug}`);
      const work = blocks(html).flatMap((b) => nodes(parse(b, `projets/${slug}`))).find((n) => n["@type"] === "CreativeWork");
      if (!work) {
        fail("t7", `projets/${slug} : CreativeWork absent`);
        continue;
      }
      for (const k of ["name", "description", "author", "image"]) if (!work[k]) fail("t7", `projets/${slug} : CreativeWork sans ${k}`);
      if (work.image && !/^https:\/\/essicouroumav\.github\.io\//.test(work.image)) fail("t7", `projets/${slug} : image en adresse absolue attendue`);
    }
    const check = readFileSync("scripts/check.mjs", "utf8");
    if (!/CreativeWork/.test(check) || !/JSON\.parse/.test(check)) fail("t7", "scripts/check.mjs doit contrôler le JSON-LD des pages projet");
    // Textes alternatifs utiles : plus de simple répétition du titre voisin sur les captures et visuels.
    // Sur chaque page projet, le visuel principal (capture ou image) décrit le projet, pas seulement son titre.
    const esc = (x) => x.replace(/&/g, "&amp;").replace(/'/g, "&#x27;").replace(/"/g, "&quot;");
    for (const pr of projects.filter((x) => x.visual === "image" || x.visual === "browser")) {
      const html = page(`projets/${pr.key}`);
      const alt = ((html.match(new RegExp(`<img src="${pr.image.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}" alt="([^"]*)"`)) || [])[1]) || "";
      const title = typeof pr.title === "object" ? pr.title.fr : pr.title;
      const desc = pr.desc ? esc(pr.desc.fr.slice(0, 30)) : "";
      if (!alt) fail("t7", `projets/${pr.key} : visuel principal sans texte alternatif`);
      else if (alt === esc(title) || (desc && !alt.includes(desc))) fail("t7", `projets/${pr.key} : texte alternatif peu utile (« ${alt} »)`);
    }
    // Sitemap, robots et adresses canoniques.
    const sm = existsSync(join(OUT, "sitemap.xml")) ? readFileSync(join(OUT, "sitemap.xml"), "utf8") : "";
    if (!/^<\?xml/.test(sm) || !/<urlset/.test(sm) || !sm.includes("https://essicouroumav.github.io/")) fail("t7", "sitemap.xml invalide");
    const rb = existsSync(join(OUT, "robots.txt")) ? readFileSync(join(OUT, "robots.txt"), "utf8") : "";
    if (!/Sitemap: https:\/\/essicouroumav\.github\.io\/sitemap\.xml/.test(rb)) fail("t7", "robots.txt sans lien vers le sitemap");
    if (!/<link rel="canonical" href="https:\/\/essicouroumav\.github\.io\/"/.test(home)) fail("t7", "adresse canonique de l'accueil modifiée");
  },
  t8() {
    const k = projects.find((x) => x.key === "kateni");
    if (!k) return fail("t8", "projet Kateni introuvable");
    const banned = /cotes|odds|\bparis\b|betting|prédiction de matchs|match prediction/i;
    const flat = JSON.stringify({ t: k.title, d: k.desc, g: k.tags });
    if (banned.test(flat)) fail("t8", `Kateni (data.js) parle encore de paris : ${flat.match(banned)[0]}`);
    const html = page("projets/kateni");
    const visible = html.replace(/<script[\s\S]*?<\/script>/g, (m) => (/ld\+json/.test(m) ? m : ""));
    if (banned.test(visible)) fail("t8", `/projets/kateni/ contient encore « ${visible.match(banned)[0]} »`);
    const list = page("projets");
    const card = (list.match(/<article[^>]*>(?:(?!<\/article>)[\s\S])*Kateni[\s\S]*?<\/article>/) || [""])[0];
    if (banned.test(card)) fail("t8", "la carte Kateni de /projets/ parle encore de paris");
    const fr = k.desc.fr.toLowerCase();
    for (const w of ["analyse de données", "statistiques", "visualisation", "python", "streamlit"]) if (!fr.includes(w)) fail("t8", `description FR : « ${w} » attendu`);
    const en = k.desc.en.toLowerCase();
    for (const w of ["data analysis", "statistics", "visuali", "python", "streamlit"]) if (!en.includes(w)) fail("t8", `description EN : « ${w} » attendu`);
    const tag = (t, l) => (typeof t === "object" ? t[l] : t);
    const want = { fr: ["Python", "Analyse de données", "Data visualisation"], en: ["Python", "Data analysis", "Data visualisation"] };
    for (const l of ["fr", "en"]) if (JSON.stringify(k.tags.map((t) => tag(t, l))) !== JSON.stringify(want[l])) fail("t8", `étiquettes ${l} attendues : ${want[l].join(", ")}`);
    if (k.image !== "/images/projects/kateni.jpg" || k.links.github !== "https://github.com/EssicOuroumav/kateni") fail("t8", "capture ou lien de code de Kateni modifié");
    if (!html.includes("Analyse de données")) fail("t8", "/projets/kateni/ n'affiche pas l'étiquette « Analyse de données »");
  },
  t9() {
    // Largeur d'un WebP lue dans son en-tête (VP8, VP8L ou VP8X).
    const webpWidth = (f) => {
      const b = readFileSync(f);
      const kind = b.toString("ascii", 12, 16);
      if (kind === "VP8 ") return b.readUInt16LE(26) & 0x3fff;
      if (kind === "VP8L") return 1 + (((b[22] & 0x3f) << 8) | b[21]);
      if (kind === "VP8X") return 1 + b.readUIntLE(24, 3);
      return 0;
    };
    const small = (src) => src.replace(/\.(jpe?g|png|webp)$/, "-640.webp");
    for (const dir of ["images/projects", "images/cases"]) {
      for (const f of readdirSync(join("public", dir)).filter((x) => !/-640\.webp$/.test(x))) {
        const s640 = join("public", small(`${dir}/${f}`));
        if (!existsSync(s640)) fail("t9", `version 640 px absente : ${s640}`);
        else if (webpWidth(s640) !== 640) fail("t9", `${s640} : largeur ${webpWidth(s640)} au lieu de 640`);
      }
    }
    // Chaque <img> de projet ou d'étude de cas a srcset (640w + taille d'origine) et sizes.
    const pagesToCheck = ["", "projets", "projets/markodience", "projets/gescom"];
    let seen = 0;
    for (const pg of pagesToCheck) {
      const html = page(pg);
      for (const m of html.matchAll(/<img[^>]+src="(\/images\/(?:projects|cases)\/[^"]+)"[^>]*>/g)) {
        seen++;
        const tag = m[0];
        const srcset = (tag.match(/srcSet="([^"]*)"|srcset="([^"]*)"/) || []).slice(1).find(Boolean) || "";
        if (!srcset.includes(`${small(m[1])} 640w`)) fail("t9", `${pg || "accueil"} : ${m[1]} sans source 640w`);
        if (!new RegExp(`${m[1].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} (1[0-9]{3}|[7-9][0-9]{2})w`).test(srcset)) fail("t9", `${pg || "accueil"} : ${m[1]} sans sa taille d'origine dans srcset`);
        if (!/ sizes="[^"]+"/.test(tag)) fail("t9", `${pg || "accueil"} : ${m[1]} sans sizes`);
      }
    }
    if (seen < 10) fail("t9", `trop peu d'images de projet contrôlées (${seen})`);
    const check = readFileSync("scripts/check.mjs", "utf8");
    if (!/-640\.webp/.test(check)) fail("t9", "scripts/check.mjs doit exiger la version 640 px des images de projet");
    const home = page("");
    if (!/<img[^>]+cisse-cutout\.webp[^>]+fetchPriority="high"|<img[^>]+fetchPriority="high"[^>]+cisse-cutout/i.test(home)) fail("t9", "portrait du haut sans fetchpriority=high");
    const pill = (home.match(/<div class="pillars">[\s\S]*?<\/section>/) || [""])[0];
    if (/<img(?![^>]*loading="lazy")[^>]*>/.test(pill)) fail("t9", "image des offres sans loading=lazy");
  },
  t12() {
    const { profile } = dataMod;
    const PERSO = "2250777543648", CIV = "2250710571670", MAIL = "vamourou.ciisse@gmail.com";
    if (profile.email !== MAIL) fail("t12", `profile.email vaut ${profile.email}`);
    const phones = profile.phones || [];
    const p1 = phones.find((p) => p.number === `+${PERSO}`), p2 = phones.find((p) => p.number === `+${CIV}`);
    if (!p1 || p1.label?.fr !== "Personnel" || p1.label?.en !== "Personal") fail("t12", "profile.phones : numéro personnel +225 07 77 54 36 48 libellé Personnel / Personal attendu");
    if (!p2 || p2.label?.fr !== "Civ'Art" || p2.label?.en !== "Civ'Art") fail("t12", "profile.phones : numéro Civ'Art +225 07 10 57 16 70 libellé Civ'Art attendu");
    if (p1?.display !== "+225 07 77 54 36 48" || p2?.display !== "+225 07 10 57 16 70") fail("t12", "affichage des numéros (display) inattendu");
    // E-mail et numéros écrits une seule fois dans le code
    const srcs = [];
    const walk = (d) => readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(join(d, e.name)) : /\.(js|mjs)$/.test(e.name) && srcs.push(join(d, e.name))));
    walk("app");
    const count = (re) => srcs.reduce((n, f) => n + (readFileSync(f, "utf8").match(re) || []).length, 0);
    if (count(/vamourou\.ciisse@gmail\.com/g) !== 1) fail("t12", "l'e-mail doit être écrit une seule fois dans app/ (profile.email)");
    if (count(/0777543648/g) !== 1 || count(/0710571670/g) !== 1) fail("t12", "chaque numéro doit être écrit une seule fois dans app/ (profile.phones)");
    if (existsSync("public/contact/cisse-vamourou.vcf")) fail("t12", "la vCard doit être produite depuis profile, pas écrite à la main dans public/");
    // Pages : contact et pied de page de l'accueil, mentions légales
    const home = page("");
    for (const [n, lab] of [[PERSO, "Personnel"], [CIV, "Civ&#x27;Art|Civ'Art"]]) {
      const contact = (home.match(/<section id="contact"[\s\S]*?<\/section>/) || [""])[0];
      const foot = (home.match(/<footer[\s\S]*?<\/footer>/) || [""])[0];
      for (const [zone, html] of [["contact", contact], ["pied de page", foot]]) {
        const m = html.match(new RegExp(`<a[^>]+href="https://wa\\.me/${n}"[^>]*>([\\s\\S]*?)</a>`));
        if (!m) fail("t12", `accueil ${zone} : lien wa.me/${n} absent`);
        else if (!new RegExp(lab).test(m[1])) fail("t12", `accueil ${zone} : lien wa.me/${n} sans libellé ${lab}`);
      }
    }
    const legal = page("mentions-legales");
    for (const d of ["+225 07 77 54 36 48", "+225 07 10 57 16 70", MAIL]) if (!legal.includes(d)) fail("t12", `mentions légales : ${d} absent`);
    if (!/Personnel/.test(legal) || !/Civ(&#x27;|')Art/.test(legal)) fail("t12", "mentions légales : libellés des numéros absents");
    // vCard
    const vcf = existsSync(join(OUT, "contact/cisse-vamourou.vcf")) ? readFileSync(join(OUT, "contact/cisse-vamourou.vcf"), "utf8") : "";
    if (!vcf) fail("t12", "vCard absente de out/contact/");
    if (!new RegExp(`TEL;[^:]*:\\+${PERSO}`).test(vcf) || !new RegExp(`TEL;[^:]*:\\+${CIV}`).test(vcf)) fail("t12", "vCard : les deux numéros sont attendus");
    if (!vcf.includes(`EMAIL:${MAIL}`)) fail("t12", "vCard : e-mail absent");
    // JSON-LD
    const ld = [...home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("");
    if (!ld.includes(`+${PERSO}`) || !ld.includes(`+${CIV}`) || !ld.includes(MAIL)) fail("t12", "JSON-LD de l'accueil : e-mail et deux numéros attendus");
    // Boutons de devis : numéro Civ'Art (choix du propriétaire, 2026-12-31)
    for (const cls of ["nx-quote-mobile", "nx-quote", "offer-quote", "btn yellow"]) {
      const m = home.match(new RegExp(`<a class="${cls}" href="([^"]+)"`));
      if (!m || !m[1].startsWith(`https://wa.me/${CIV}?text=`)) fail("t12", `bouton ${cls} : numéro Civ'Art attendu`);
    }
    // Journal
    const log = readFileSync("docs/PROGRESS.md", "utf8");
    const tail = log.slice(log.lastIndexOf("positionnement-mobile"));
    if (!log.includes("positionnement-mobile") || !/Markodience/.test(tail) || !/Designer & créateur de produits digitaux/.test(tail) || !/services/.test(tail)) fail("t12", "docs/PROGRESS.md : section du lot positionnement-mobile avec Markodience à la une, le nouveau titre et le tableau services retiré");
    // Contrôle des anciennes valeurs dans scripts/check.mjs
    const check = readFileSync("scripts/check.mjs", "utf8");
    if (!/profile\.phones/.test(check) || !/profile\.email/.test(check)) fail("t12", "scripts/check.mjs doit refuser tout e-mail ou numéro autre que ceux de profile");
  },
  // Lot seo-civart (2026-12-31) : page du studio, pages de services, questions, aucun prix publié.
  async civart() {
    const { services, faq, studio } = await import("../app/civart.js");
    const { SITE_URL } = dataMod;
    const text = (h) => h.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<!-- -->/g, "").replace(/<[^>]+>/g, " ").replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ");
    const norm = (x) => x.replace(/\s+/g, " ");
    const sm = readFileSync(join(OUT, "sitemap.xml"), "utf8");
    const titles = new Set();
    for (const p of ["civart", ...services.map((s) => `civart/${s.slug}`)]) {
      const html = page(p);
      if (!html) { fail("civart", `page absente : /${p}/`); continue; }
      const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
      const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
      if (!/Civ(&#x27;|')Art/.test(title) || !/Abidjan/.test(title)) fail("civart", `/${p}/ : titre sans Civ'Art ou Abidjan (${title})`);
      if (titles.has(title)) fail("civart", `/${p}/ : titre en double`);
      titles.add(title);
      const len = desc.replace(/&#x27;/g, "'").length;
      if (len < 110 || len > 175) fail("civart", `/${p}/ : description de ${len} caractères`);
      if ((html.match(/<h1/g) || []).length !== 1) fail("civart", `/${p}/ : un seul h1 attendu`);
      if (!html.includes(`rel="canonical" href="${SITE_URL}/${p}/"`)) fail("civart", `/${p}/ : adresse canonique`);
      if (!sm.includes(`<loc>${SITE_URL}/${p}/</loc>`)) fail("civart", `/${p}/ absente du sitemap`);
      if (/FCFA|XOF|priceSpecification/.test(html)) fail("civart", `/${p}/ : un prix est publié`);
      if (/wa\.me\/2250777543648\?text/.test(html)) fail("civart", `/${p}/ : bouton de devis vers le numéro personnel`);
    }
    const studioText = text(page("civart"));
    if (!studioText.includes(studio.identity.fr)) fail("civart", "phrase d'identité absente");
    for (const [q, a] of faq) if (!studioText.includes(norm(q.fr)) || !studioText.includes(norm(a.fr))) fail("civart", `question absente : ${q.fr}`);
    for (const s of services) {
      const tx = text(page(`civart/${s.slug}`));
      for (const [n, d] of s.items) if (!tx.includes(n.fr) || !tx.includes(norm(d.fr))) fail("civart", `${s.slug} : prestation absente (${n.fr})`);
      if (!page("civart").includes(`href="/civart/${s.slug}/"`)) fail("civart", `lien vers ${s.slug} absent`);
    }
    if (!/<meta name="google-site-verification" content="[\w-]{20,}"/.test(page(""))) fail("civart", "balise Search Console absente de l'accueil");
    // Galerie design dans la page Civ'Art, plus d'onglet « Design » ; l'ancienne adresse redirige.
    if (!/id="realisations"/.test(page("civart")) || !/class="dg-card"/.test(page("civart"))) fail("civart", "galerie design absente de /civart/");
    // Vidéos : les sept films de clients, sans les essais personnels, chacun relié à sa page de projet.
    const films = page("civart").split('id="videos"')[1]?.split("</section>")[0] || "";
    if ((films.match(/<video/g) || []).length !== 7 || (films.match(/href="[^"]*\/projets\/[^"]+"/g) || []).length !== 7) fail("civart", "les sept vidéos de clients ne sont pas toutes là");
    if (/projets\/(odc-portail|mtn-skills-academy|adyen)/.test(films)) fail("civart", "un essai personnel est présenté comme une vidéo de client");
    // Le studio se repère dans le menu : sa pastille, sur ordinateur et dans le menu du téléphone.
    for (const p of ["", "projets", "civart"]) if ((page(p).match(/<a class="[^"]*nav-civart" href="\/civart\/">Civ(?:'|&#x27;)Art<\/a>/g) || []).length !== 2) fail(p || "accueil", "pastille Civ'Art absente du menu");
    // Dès le haut de page : le logo et trois créations ; la sélection s'ouvre en version courte, avec un bouton pour la suite.
    const top = page("civart").split('id="services-h"')[0];
    if (!/class="st-logo"/.test(top) || (top.match(/\/images\/design\//g) || []).length < 3) fail("civart", "haut de page sans logo ou sans créations");
    if (!/Voir toute la sélection \(49 visuels\)/.test(page("civart"))) fail("civart", "bouton pour voir toute la sélection absent");
    for (const p of ["", "projets", "civart"]) if (/href="\/design-graphique\//.test(page(p))) fail("civart", `/${p} : lien vers l'ancienne page Design`);
    if (sm.includes("/design-graphique/")) fail("civart", "ancienne page Design encore dans le sitemap");
    const old = page("design-graphique");
    if (!/location\.replace\("\/civart\/"/.test(old) || !/url=\/civart\/#realisations/.test(old)) fail("civart", "/design-graphique/ ne redirige pas vers /civart/");
    // Menu et pied de page : la marque « Civ'Art », et non « Services » (choix du propriétaire, 31/12/2026).
    const named = [...page("").matchAll(/<a[^>]*href="\/civart\/"[^>]*>(.*?)<\/a>/g)].map((m) => m[1].replace(/<[^>]+>/g, "").replace(/&#x27;/g, "'").trim());
    if (named.filter((x) => x === "Civ'Art").length < 2 || named.some((x) => /^Services/.test(x))) fail("civart", `liens vers /civart/ mal nommés : ${named.join(" | ")}`);
    if (!page("").includes('href="/civart/"')) fail("civart", "accueil sans lien vers /civart/");
  },
};

for (const [id, run] of Object.entries(tests)) if (!only || only === id) await run();

if (errors.length) {
  console.error(`Pages : ${errors.length} problème(s)\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("Pages : tout est conforme.");
