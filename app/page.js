import Header from "./components/Header";
import Hero from "./components/Hero";
import { Journey, Method, Offers, Showcase } from "./components/Home";
import { Contact, Footer } from "./components/Sections";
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
        <Showcase />
        <Offers />
        <Method />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
