import Header from "./components/Header";
import Hero from "./components/Hero";
import { Method, Pillars, Proofs, Showcase } from "./components/Home";
import { Contact, Footer, Journey, Marquee } from "./components/Sections";
import { Cursor, Motion, WhatsAppFloat } from "./components/ui";
import { homeJsonLd, ldJson } from "./seo";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(homeJsonLd)} />
      <Motion />
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Proofs />
        <Pillars />
        <Showcase />
        <Method />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
