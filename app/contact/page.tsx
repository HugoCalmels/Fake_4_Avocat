import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Contact } from "@/components/Accueil";

export const metadata: Metadata = {
  title: "Prendre rendez-vous | Camille Fauxmier, avocate à Toulouse",
  description:
    "Prendre rendez-vous avec Camille Fauxmier, avocate en droit de la famille et du travail, 12 rue des Filatiers à Toulouse. Formulaire, téléphone ou réservation en ligne.",
};

// Même bloc que la section Contact de l'accueil : formulaire, coordonnées,
// réservation en ligne et plan.
export default function PageContact() {
  return (
    <>
      <Header />
      <main id="contenu">
        <Contact page />
      </main>
      <Footer />
    </>
  );
}
