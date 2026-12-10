// Données structurées (JSON-LD) lues par les moteurs de recherche.
import { SITE_URL, fcfa, offerCards, profile } from "./data";

const fr = (v) => (v && typeof v === "object" ? v.fr : v);
const amounts = offerCards.flatMap((o) => o.prices.map((p) => p.from).filter(Boolean));

const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: profile.name,
  jobTitle: "Designer produit · développement agentique",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}${profile.photo}`,
  email: profile.email,
  telephone: profile.phones[0].number,
  sameAs: [profile.linkedin, profile.behance],
  worksFor: { "@id": `${SITE_URL}/#civart` },
};

// Accueil : la personne et son studio (adresse sans rue, volontairement).
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#civart`,
      name: "Civ'Art",
      description: "Studio créatif à Abidjan : identité visuelle, sites et applications, motion design.",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/og.jpg`,
      founder: { "@id": `${SITE_URL}/#person` },
      telephone: profile.phones[1].number,
      areaServed: { "@type": "Country", name: "Côte d'Ivoire" },
      address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" },
      priceRange: `${fcfa(Math.min(...amounts))} – ${fcfa(Math.max(...amounts))}`,
      sameAs: [profile.civart],
    },
  ],
};

// Page projet : une œuvre signée.
export const projectJsonLd = (p) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: fr(p.title),
  description: fr(p.desc),
  url: `${SITE_URL}/projets/${p.key}/`,
  image: `${SITE_URL}${p.visual === "video" ? p.poster : p.image || p.logo || "/og.jpg"}`,
  author: { "@type": "Person", name: profile.name, url: `${SITE_URL}/` },
});

// Contenu sûr pour une balise <script> (aucun « </script> » possible).
export const ldJson = (obj) => ({ __html: JSON.stringify(obj).replace(/</g, "\\u003c") });
