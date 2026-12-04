import Header from "./components/Header";
import Hero from "./components/Hero";
import { Method, Pillars, Proofs, Showcase } from "./components/Home";
import { Contact, Footer, Journey } from "./components/Sections";
import { Cursor, Motion, WhatsAppFloat } from "./components/ui";

export default function Home() {
  return (
    <>
      <Motion />
      <Cursor />
      <Header />
      <main>
        <Hero />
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
