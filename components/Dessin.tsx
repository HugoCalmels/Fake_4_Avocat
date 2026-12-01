// Dessin au crayon. Sur mobile, il prend toute la largeur et utilise des fichiers
// dédiés (-m400, -m800, -m1200) : redimensionnés proprement et aux traits renforcés,
// sinon les traits fins deviennent flous et pâles en petit.
export default function Dessin({
  src,
  petite,
  w,
  h,
  sizes,
  media = "(max-width: 900px)",
  alt = "",
  className,
  eager = false,
}: {
  src: string;
  petite: string;
  w: number;
  h: number;
  sizes: string;
  media?: string;
  alt?: string;
  className?: string;
  eager?: boolean;
}) {
  const base = src.replace(/\.webp$/, "");
  const pw = Number(petite.match(/-(\d+)\.webp$/)?.[1] ?? 800);
  return (
    <picture>
      <source media={media} sizes="100vw" srcSet={`${base}-m400.webp 400w, ${base}-m800.webp 800w, ${base}-m${Math.min(w, 1200)}.webp ${Math.min(w, 1200)}w`} />
      <img
        className={className}
        src={src}
        srcSet={`${petite} ${pw}w, ${src} ${w}w`}
        sizes={sizes}
        width={w}
        height={h}
        alt={alt}
        loading={eager ? undefined : "lazy"}
        decoding="async"
      />
    </picture>
  );
}
