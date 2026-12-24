// Refait l'image de partage (1200 × 630) depuis docs/design/og.html, avec Chrome sans fenêtre.
// `node scripts/og.mjs` → public/og.jpg (ou le fichier donné en argument)
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { withBrowser } from "../tests/navigateur.mjs";

const TYPES = { woff2: "font/woff2", webp: "image/webp" };

await withBrowser(async (b) => {
  await b.send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  // Polices et portrait sont intégrés à la page : elle ne charge aucun fichier.
  let html = await readFile("docs/design/og.html", "utf8");
  for (const path of new Set(html.match(/\.\.\/\.\.\/[\w./-]+\.(?:woff2|webp)/g))) {
    const file = join("docs/design", path);
    html = html.replaceAll(path, `data:${TYPES[path.split(".").pop()]};base64,${(await readFile(file)).toString("base64")}`);
  }
  const { frameTree } = await b.send("Page.getFrameTree");
  await b.send("Page.setDocumentContent", { frameId: frameTree.frame.id, html });
  await b.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode()));
  });
  const { data: jpg } = await b.send("Page.captureScreenshot", { format: "jpeg", quality: 88 });
  await writeFile(process.argv[2] || "public/og.jpg", Buffer.from(jpg, "base64"));
});
console.log("Image de partage écrite.");
