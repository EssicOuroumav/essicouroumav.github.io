// Contrôles avant publication, lancés après `npm run build` (aussi dans GitHub Actions).
// 1. dictionnaires FR/EN identiques ; 2. chaque texte { fr, en } complet ;
// 3. dans out/ : fichiers requis présents, aucune source map, aucun emoji, aucune donnée personnelle exclue, aucun secret.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { dict } from "../app/dict.js";
import * as data from "../app/data.js";
import * as stories from "../app/stories.js";
import * as civart from "../app/civart.js";

const errors = [];
const fail = (msg) => errors.push(msg);

// 1. Mêmes clés dans les deux langues, récursivement.
function keys(obj, prefix = "") {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" && !Array.isArray(v) ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}${Array.isArray(v) ? `[${v.length}]` : ""}`],
  );
}
const fr = keys(dict.fr).sort().join("\n");
const en = keys(dict.en).sort().join("\n");
if (fr !== en) fail("dict.fr et dict.en n'ont pas les mêmes clés");

// 2. Tout objet { fr, en } du contenu doit avoir les deux langues.
function walk(v, path) {
  if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${path}[${i}]`));
  if (v && typeof v === "object") {
    if ("fr" in v || "en" in v) {
      if (typeof v.fr !== "string" || typeof v.en !== "string") fail(`traduction incomplète : ${path}`);
      return;
    }
    Object.entries(v).forEach(([k, x]) => walk(x, `${path}.${k}`));
  }
}
walk(data, "data");
walk(civart, "civart");

// Chaque image référencée par le contenu existe.
const refs = JSON.stringify(data).match(/\/(images|videos)\/[^"]+/g) || [];
for (const r of new Set(refs)) if (!existsSync(join("public", r))) fail(`fichier manquant : public${r}`);

// Chaque image de projet ou d'étude de cas a sa version 640 px pour les téléphones (node scripts/images.mjs).
const projectRefs = (JSON.stringify(data) + JSON.stringify(stories)).match(/\/images\/(projects|cases)\/[^"]+/g) || [];
for (const r of new Set(projectRefs)) {
  const s640 = r.replace(/\.(jpe?g|png|webp)$/, "-640.webp");
  if (!existsSync(join("public", s640))) fail(`version 640 px absente (node scripts/images.mjs) : public${s640}`);
}

// 3. Dossier exporté.
const OUT = "out";
if (!existsSync(OUT)) {
  fail("dossier out/ absent : lance npm run build");
} else {
  for (const f of ["index.html", "404.html", "mentions-legales/index.html", "sitemap.xml", "robots.txt", "og.jpg", "icon.png", "apple-icon.png", "projets/index.html", "design-graphique/index.html", "projets/markodience/index.html", "projets/novembre-bleu/index.html", "images/tools/figma.png"]) {
    if (!existsSync(join(OUT, f))) fail(`fichier attendu absent : out/${f}`);
  }

  const files = [];
  const list = (dir) =>
    readdirSync(dir).forEach((n) => {
      const p = join(dir, n);
      statSync(p).isDirectory() ? list(p) : files.push(p);
    });
  list(OUT);

  // Données du CV qui ne doivent jamais être publiées, et motifs de secrets.
  const forbidden = [
    [/1997/, "date de naissance"],
    [/[Cc]élibataire/, "situation familiale"],
    [/(?<!Soci(?:é|\\xe9)t(?:é|\\xe9) )Ivoirien/, "nationalité"],
    [/0707725982|07 07 72 59 82/, "téléphone de la référence"],
    [/Kourouma/, "nom de la référence"],
    [/sk-ant-|ghp_|gho_|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY/, "secret"],
    // Lot accueil-allege : l'IA n'est plus un argument autour du profil.
    [/agentique|agentic/i, "ancien titre de profil"],
    [/claude/i, "mention de Claude"],
  ];
  // Emoji et symboles typographiques utilisés comme icônes (règle : vraies icônes uniquement).
  const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}•✓✔×]/u;

  // Une page détail par projet.
  for (const p of data.projects) if (!existsSync(join(OUT, "projets", p.key, "index.html"))) fail(`page détail absente : projets/${p.key}/`);

  // Données structurées : JSON-LD valide partout, une fiche CreativeWork par page projet.
  const ld = (html) => [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  for (const p of data.projects) {
    const f = join(OUT, "projets", p.key, "index.html");
    if (!existsSync(f)) continue;
    const works = ld(readFileSync(f, "utf8")).filter((b) => {
      try {
        return JSON.parse(b)["@type"] === "CreativeWork";
      } catch {
        return false;
      }
    });
    if (!works.length) fail(`fiche CreativeWork (JSON-LD) absente : projets/${p.key}/`);
  }

  for (const f of files) {
    if (/\.(mp4|webm)$/.test(f) && statSync(f).size > 5 * 1024 * 1024) fail(`vidéo trop lourde (> 5 Mo) : ${f}`);
    if (f.endsWith(".map")) fail(`source map publiée : ${f}`);
    if (!/\.(html|txt|xml|js|css|json|vcf)$/.test(f)) continue;
    const text = readFileSync(f, "utf8");
    for (const [re, label] of forbidden) if (re.test(text)) fail(`${label} trouvé dans ${f}`);
    if (f.endsWith(".html")) {
      for (const b of ld(text)) {
        try {
          JSON.parse(b);
        } catch {
          fail(`JSON-LD invalide dans ${f}`);
        }
      }
    }
    if (/\.(html|txt)$/.test(f)) {
      const visible = text.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
      const m = visible.match(emoji);
      if (m) fail(`symbole ou emoji « ${m[0]} » dans ${f}`);
    }
  }
}

// Coordonnées : aucun e-mail ni numéro ivoirien autre que ceux de profile.email et profile.phones (anciennes valeurs).
{
  const okMail = data.profile.email.toLowerCase();
  const okTel = new Set(data.profile.phones.map((ph) => ph.number.replace(/\D/g, "")));
  const list = (d) => (existsSync(d) ? readdirSync(d, { recursive: true }).map((f) => join(d, String(f))) : []);
  for (const f of [...list(OUT), ...list("public/contact")]) {
    if (!/\.(html|txt|vcf|xml)$/.test(f) || !statSync(f).isFile()) continue;
    const text = readFileSync(f, "utf8");
    for (const m of text.matchAll(/[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-z]{2,}/gi)) if (m[0].toLowerCase() !== okMail && !/\.(png|jpe?g|webp|svg)$/i.test(m[0])) fail(`e-mail inconnu « ${m[0]} » dans ${f}`);
    for (const m of text.matchAll(/(?:\+|wa\.me\/|tel:)\s?225[\s.]?(?:\d[\s.]?){10}/g)) {
      const digits = m[0].replace(/\D/g, "");
      if (!okTel.has(digits)) fail(`numéro inconnu « ${m[0].trim()} » dans ${f}`);
    }
  }
}

if (errors.length) {
  console.error(`Contrôle : ${errors.length} problème(s)\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("Contrôle : tout est conforme.");
