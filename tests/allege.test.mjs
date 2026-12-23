// Contrôles du lot « accueil-allege » : pages exportées (out/) et mesures dans Chrome sans fenêtre.
// `node tests/allege.test.mjs` lance tout ; `node tests/allege.test.mjs a4` lance un seul groupe.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { withBrowser } from "./navigateur.mjs";

const OUT = "out";
const only = process.argv[2];
const errors = [];
const fail = (id, msg) => errors.push(`[${id}] ${msg}`);

const files = [];
const list = (dir) => readdirSync(dir).forEach((n) => (statSync(join(dir, n)).isDirectory() ? list(join(dir, n)) : files.push(join(dir, n))));
if (existsSync(OUT)) list(OUT);
const textFiles = files.filter((f) => [".html", ".txt", ".js", ".css", ".xml", ".vcf", ".json"].includes(extname(f)));
const read = (f) => readFileSync(f, "utf8");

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
};

await withBrowser(async (b) => {
  for (const [id, run] of Object.entries(tests)) if (!only || only === id) await run(b);
});

if (errors.length) {
  console.error(`Accueil allégé : ${errors.length} problème(s)\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("Accueil allégé : tout est conforme.");
