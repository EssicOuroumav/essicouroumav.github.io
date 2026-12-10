// Fiche contact (vCard) produite au build depuis `profile` : e-mail et numéros écrits à un seul endroit.
import { SITE_URL, profile } from "../../data";

export const dynamic = "force-static";

export function GET() {
  const [last, first] = ["Cisse", "Vamourou"];
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${last};${first};;;`,
    `FN:${profile.name}`,
    "ORG:Civ'Art",
    "TITLE:Designer produit · développement agentique",
    ...profile.phones.flatMap((ph, i) => [`item${i + 1}.TEL;TYPE=CELL:${ph.number}`, `item${i + 1}.X-ABLabel:${ph.label.fr}`]),
    `EMAIL:${profile.email}`,
    `URL:${SITE_URL}`,
    "END:VCARD",
    "",
  ];
  return new Response(lines.join("\r\n"), { headers: { "content-type": "text/vcard; charset=utf-8" } });
}
