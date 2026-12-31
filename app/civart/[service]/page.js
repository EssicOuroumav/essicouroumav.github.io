import Header from "../../components/Header";
import { ServicePage } from "../../components/Studio";
import { Contact, Footer } from "../../components/Sections";
import { Cursor, Motion, WhatsAppFloat } from "../../components/ui";
import { SITE_URL } from "../../data";
import { ldJson } from "../../seo";
import { serviceBySlug, serviceJsonLd, services } from "../../civart";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ service: s.slug }));

export async function generateMetadata({ params }) {
  const s = serviceBySlug((await params).service);
  const url = `${SITE_URL}/civart/${s.slug}/`;
  const title = `${s.h1.fr} · Civ'Art`;
  return {
    title,
    description: s.meta,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description: s.meta, siteName: "Civ'Art", locale: "fr_FR", images: [{ url: `${SITE_URL}/og.jpg`, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description: s.meta, images: [`${SITE_URL}/og.jpg`] },
  };
}

export default async function Page({ params }) {
  const { service } = await params;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(serviceJsonLd(serviceBySlug(service)))} />
      <Motion />
      <Cursor />
      <Header />
      <div className="page-band" aria-hidden="true" />
      <main>
        <ServicePage slug={service} />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
