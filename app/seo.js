// Données structurées (JSON-LD) lues par les moteurs de recherche.
import { SITE_URL, profile } from "./data";

const fr = (v) => (v && typeof v === "object" ? v.fr : v);

const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: profile.name,
  jobTitle: profile.title.fr,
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
    { "@type": "WebSite", name: profile.name, alternateName: "Civ'Art", url: `${SITE_URL}/` },
    person,
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#civart`,
      name: "Civ'Art",
      description: "Civ'Art est un studio de design graphique, motion design et community management à Abidjan.",
      url: `${SITE_URL}/civart/`,
      image: `${SITE_URL}/og.jpg`,
      founder: { "@id": `${SITE_URL}/#person` },
      telephone: profile.phones[1].number,
      areaServed: { "@type": "Country", name: "Côte d'Ivoire" },
      address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" },
      sameAs: [profile.civart, ...profile.civartSocial],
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
