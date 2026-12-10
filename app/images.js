// srcset des images de projets : version 640 px (WebP) pour les téléphones, taille d'origine ailleurs.
// Sous 700 px, l'image est annoncée à 320 px : la version 640 px suffit même sur un écran 2x.
// Au-delà, 1400 px annoncés : un ordinateur garde toujours la grande image.
import { withBase } from "./base";
import { imageWidths } from "./imageWidths";

export const PHONE_SIZES = "(max-width: 700px) 320px, 1400px";

export const small640 = (src) => src.replace(/\.(jpe?g|png|webp)$/, "-640.webp");

export function responsive(src, sizes = PHONE_SIZES) {
  const w = imageWidths[src];
  if (!w) return {};
  return { srcSet: `${withBase(small640(src))} 640w, ${withBase(src)} ${w}w`, sizes };
}
