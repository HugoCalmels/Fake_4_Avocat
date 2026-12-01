import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { APropos, Contact, Specialites } from "@/components/Accueil";
import Footer from "@/components/Footer";

// Accueil : la landing, à propos, les deux spécialités (comme le menu), contact.
export default function Accueil() {
  return (
    <>
      <Header surImage />
      <main>
        <Hero />
        <APropos />
        <Specialites />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
