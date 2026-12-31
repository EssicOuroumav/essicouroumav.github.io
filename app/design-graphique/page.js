import { withBase } from "../base";
import { SITE_URL } from "../data";

// Ancienne adresse de la galerie, déjà partagée : elle mène à la page Civ'Art (choix du propriétaire, 31/12/2026).
const target = withBase("/civart/");

export const metadata = {
  title: "Design graphique · Civ'Art",
  description: "La galerie de design graphique se trouve maintenant sur la page Civ'Art.",
  alternates: { canonical: `${SITE_URL}/civart/` },
};

export default function Page() {
  return (
    <main className="sec">
      {/* L'ancre est gardée : #carrousels ouvre toujours les carrousels. */}
      <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(target)}+(location.hash||"#realisations"))` }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${target}#realisations`} />
      </noscript>
      <p>
        <a href={`${target}#realisations`}>La galerie est maintenant sur la page Civ&apos;Art</a>
      </p>
    </main>
  );
}
