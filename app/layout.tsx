import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { SITE_URL, cabinet } from "@/data/cabinet";
import "./globals.css";

const title = Inter_Tight({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-title",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${cabinet.nom} – ${cabinet.titre} à Toulouse | Famille et travail`,
  description:
    "Avocate au barreau de Toulouse en droit de la famille et droit du travail. Premier rendez-vous à prix fixe, honoraires expliqués à l'avance.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Données structurées : Google comprend qu'il s'agit d'un cabinet d'avocat local.
const legalService = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: `${cabinet.nom}, avocate`,
  url: SITE_URL,
  telephone: cabinet.telephoneLien,
  email: cabinet.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: cabinet.adresse.rue,
    postalCode: cabinet.adresse.cp,
    addressLocality: cabinet.adresse.ville,
    addressCountry: "FR",
  },
  geo: { "@type": "GeoCoordinates", latitude: 43.5977, longitude: 1.443 },
  areaServed: "Toulouse",
  knowsAbout: ["Droit de la famille", "Droit du travail"],
  openingHours: "Mo-Fr 09:00-18:30",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${title.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(legalService) }} />
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        {children}
      </body>
    </html>
  );
}
