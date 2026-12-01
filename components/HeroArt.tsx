import styles from "./HeroArt.module.css";

// Illustration de Toulouse en plein écran (AVIF, WebP en secours).
// Pour la remplacer : écraser les fichiers public/illustrations/toulouse*.
export default function HeroArt() {
  return (
    <picture className={styles.art}>
      <source type="image/avif" srcSet="/illustrations/toulouse.avif" />
      <source type="image/webp" srcSet="/illustrations/toulouse-800.webp 800w, /illustrations/toulouse.webp 1376w" sizes="100vw" />
      <img src="/illustrations/toulouse.webp" alt="" width={1376} height={768} fetchPriority="high" decoding="async" />
    </picture>
  );
}
