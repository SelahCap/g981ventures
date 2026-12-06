import { Header } from "./Header";
import { Footer } from "./Footer";
import { RevealObserver } from "./RevealObserver";
import { Hero } from "./sections/Hero";
import { Story } from "./sections/Story";
import { Philosophy } from "./sections/Philosophy";
import { Enterprises } from "./sections/Enterprises";
import { Legacy } from "./sections/Legacy";
import { Letter } from "./sections/Letter";
import { Contact } from "./sections/Contact";

export function FullSite() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Story />
        <Philosophy />
        <Enterprises />
        <Legacy />
        <Letter />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
