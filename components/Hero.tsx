import { cabinet } from "@/data/cabinet";
import HeroArt from "./HeroArt";
import styles from "./Hero.module.css";

// Accueil : le dessin de Toulouse en plein écran, la navbar posée dessus,
// et l'intro dans le ciel, entre le dôme et le pont.
export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-titre">
      <HeroArt />
      <div className={styles.intro} id="contenu">
        <p className={styles.surtitre}>{cabinet.domaines}</p>
        <h1 id="hero-titre" className={styles.titre}>
          Camille
          <br />
          Fauxmier
        </h1>
        <p className={styles.accroche}>{cabinet.accroche}</p>
      </div>
    </section>
  );
}
