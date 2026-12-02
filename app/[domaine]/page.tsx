import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Gabarit from "@/components/Gabarit";
import { Appel } from "@/components/Blocs";
import { Cartes } from "@/components/Accueil";
import Illustration from "@/components/Illustration";
import { CATEGORIES, trouverCategorie } from "@/data/fiches";

// Page catégorie (/divorce/, /enfants/…) : volontairement sobre, la grille des situations.
type Params = { domaine: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return CATEGORIES.map((c) => ({ domaine: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const c = trouverCategorie((await params).domaine);
  if (!c) return {};
  return {
    title: `${c.titre} · Avocate à Toulouse · Camille Fauxmier`,
    description: `${c.tagline} ${c.situations.map((x) => x.titre).join(", ")}.`,
  };
}

export default async function PageCategorie({ params }: { params: Promise<Params> }) {
  const c = trouverCategorie((await params).domaine);
  if (!c) notFound();

  return (
    <Gabarit miettes={[{ label: c.titre }]} titre={c.titre} intro={c.tagline} visuel={<Illustration cat={c} sizes="(max-width: 760px) 100vw, 420px" eager />}>
      <Cartes cat={c} />
      <Appel />
    </Gabarit>
  );
}
