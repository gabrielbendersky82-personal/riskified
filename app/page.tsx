import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import Ask from "@/components/Ask";
import Arc from "@/components/Arc";
import FitMap from "@/components/FitMap";
import ProofBand from "@/components/ProofBand";
import Approach from "@/components/Approach";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Statement />
      <Ask />
      <Arc />
      <FitMap />
      <ProofBand />
      <Approach />
      <Contact />
      <Footer />
    </main>
  );
}
