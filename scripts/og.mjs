// Refait l'image de partage (1200 × 630) depuis docs/design/og.html, avec Chrome sans fenêtre.
// `node scripts/og.mjs` → public/og.jpg
import { readFile, writeFile } from "node:fs/promises";
import { withBrowser } from "../tests/navigateur.mjs";

await withBrowser(async (b) => {
  await b.send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  // Page servie par le petit serveur des contrôles : les fichiers sont intégrés à la page.
  const data = async (file, type) => `data:${type};base64,${(await readFile(file)).toString("base64")}`;
  const html = (await readFile("docs/design/og.html", "utf8"))
    .replace("../../app/fonts/bricolage-grotesque.woff2", await data("app/fonts/bricolage-grotesque.woff2", "font/woff2"))
    .replace("../../public/images/cisse-cutout.webp", await data("public/images/cisse-cutout.webp", "image/webp"));
  const { frameTree } = await b.send("Page.getFrameTree");
  await b.send("Page.setDocumentContent", { frameId: frameTree.frame.id, html });
  await b.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode()));
  });
  const { data: jpg } = await b.send("Page.captureScreenshot", { format: "jpeg", quality: 88 });
  await writeFile("public/og.jpg", Buffer.from(jpg, "base64"));
});
console.log("Image de partage écrite : public/og.jpg");
