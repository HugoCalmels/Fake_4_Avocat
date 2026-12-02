import type { Categorie } from "@/data/fiches";
import s from "./Illustration.module.css";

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
  const { src, w } = cat.image;
  // Pages intérieures : toujours les versions « m » (traits plus appuyés, et pour la famille
  // le dessin recadré), plus lisibles à cette taille que la grande scène de l'accueil.
  const base = src.replace(/\.webp$/, "");
  const max = Math.min(w, 1200);
  return (
    <img
      className={`${s.img} ${className}`}
      src={`${base}-m800.webp`}
      srcSet={`${base}-m400.webp 400w, ${base}-m800.webp 800w, ${base}-m${max}.webp ${max}w`}
      sizes={sizes}
      width={4}
      height={3}
      alt=""
      loading={eager ? undefined : "lazy"}
      decoding="async"
    />
  );
}
