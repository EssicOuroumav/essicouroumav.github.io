// Refait le CV public en PDF (A4) depuis docs/cv/cv.html, avec Chrome sans fenêtre.
// `node scripts/cv.mjs` → public/cv/cv-cisse-vamourou.pdf
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
if (!existsSync(CHROME)) throw new Error(`Chrome introuvable : ${CHROME} (définir CHROME_PATH)`);
const src = pathToFileURL(resolve("docs/cv/cv.html")).href;
const out = resolve("public/cv/cv-cisse-vamourou.pdf");
execFileSync(CHROME, ["--headless=new", "--no-pdf-header-footer", "--allow-file-access-from-files", `--print-to-pdf=${out}`, src], { stdio: "inherit" });
console.log(`CV écrit : ${out}`);
