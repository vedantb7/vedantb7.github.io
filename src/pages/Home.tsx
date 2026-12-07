import Hero from "../components/Hero";
import FeaturedWork from "../components/FeaturedWork";
import About from "../components/About";
import BillOfMaterials from "../components/BillOfMaterials";
import Traverse from "../components/Traverse";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { SITE } from "../data/site";
import { useMeta } from "../lib/meta";

export default function Home() {
  useMeta(
    `${SITE.name} | Portfolio`,
    `${SITE.name}, ${SITE.study}. ${SITE.line} Systems, security and full-stack projects.`,
    "/",
  );
  return (
    <>
      <Hero />
      <main id="main">
        <FeaturedWork />
        <About />
        <BillOfMaterials />
        <Traverse />
        <Contact />
      </main>
      <Footer sheet="Home" />
    </>
  );
}
