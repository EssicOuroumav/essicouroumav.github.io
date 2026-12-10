// Versions 640 px (WebP) des images de projets et d'études de cas, pour les téléphones.
// À relancer après l'ajout d'une image : `node scripts/images.mjs` (sharp est fourni avec Next.js).
// Écrit aussi app/imageWidths.js : largeur d'origine de chaque image, lue par srcset.
import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const DIRS = ["images/projects", "images/cases"];
const widths = {};

for (const dir of DIRS) {
  for (const f of readdirSync(join("public", dir)).sort()) {
    if (!/\.(jpe?g|png|webp)$/.test(f) || /-640\.webp$/.test(f)) continue;
    const src = join("public", dir, f);
    const { width } = await sharp(src).metadata();
    widths[`/${dir}/${f}`] = width;
    const out = join("public", dir, f.replace(/\.(jpe?g|png|webp)$/, "-640.webp"));
    await sharp(src).resize({ width: 640 }).webp({ quality: 78 }).toFile(out);
  }
}

writeFileSync(
  "app/imageWidths.js",
  `// Généré par scripts/images.mjs : largeur d'origine des images qui ont une version 640 px.\nexport const imageWidths = ${JSON.stringify(widths, null, 2)};\n`,
);
console.log(`${Object.keys(widths).length} images traitées.`);
