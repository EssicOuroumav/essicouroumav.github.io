import Header from "../components/Header";
import { StudioPage } from "../components/Studio";
import { Contact, Footer } from "../components/Sections";
import { Cursor, Motion, WhatsAppFloat } from "../components/ui";
import { SITE_URL } from "../data";
import { ldJson } from "../seo";
import { studioJsonLd } from "../civart";

const title = "Civ'Art · Studio de design à Abidjan : logo, vidéo, réseaux sociaux";
const description = "Civ'Art est un studio de design graphique, motion design et community management à Abidjan. Logos, affiches, vidéos, sites web. Devis gratuit sur WhatsApp.";
const url = `${SITE_URL}/civart/`;

export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", url, title, description, siteName: "Civ'Art", locale: "fr_FR", images: [{ url: `${SITE_URL}/og.jpg`, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/og.jpg`] },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(studioJsonLd)} />
      <Motion />
      <Cursor />
      <Header />
      <div className="page-band" aria-hidden="true" />
      <main>
        <StudioPage />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
