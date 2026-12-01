import type { Categorie } from "@/data/fiches";
import s from "./Illustration.module.css";
import Dessin from "./Dessin";

// Illustration d'une catégorie, ou un cadre propre tant que le dessin n'est pas livré.
export default function Illustration({ cat, sizes, className = "", eager = false }: { cat: Categorie; sizes: string; className?: string; eager?: boolean }) {
  if (!cat.image) {
    return (
      <div className={`${s.attente} ${className}`} aria-hidden="true">
        <span>Illustration à venir</span>
        <code>{cat.attendu}</code>
      </div>
    );
  }
  const { src, petite, w, h } = cat.image;
  return <Dessin src={src} petite={petite} w={w} h={h} media="(max-width: 760px)" sizes={sizes} className={`${s.img} ${className}`} eager={eager} />;
}
