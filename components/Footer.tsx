import Link from "next/link";
import { cabinet, menus } from "@/data/cabinet";
import { CATEGORIES } from "@/data/fiches";
import styles from "./Footer.module.css";

const liensCabinet = [
  { label: "À propos", href: "/#a-propos" },
  { label: "Honoraires", href: "/honoraires/" },
  { label: "Contact", href: "/contact/" },
];

export default function Footer() {
  const { rue, cp, ville } = cabinet.adresse;
  return (
    <footer className={styles.footer}>
      <div className={styles.grille}>
        <div className={styles.identite}>
          <p className={styles.nom}>{cabinet.nom}</p>
          <p>Avocate au barreau de Toulouse</p>
          <p>
            {rue}
            <br />
            {cp} {ville}
          </p>
          <p>
            <a href={`tel:${cabinet.telephoneLien}`}>{cabinet.telephone}</a>
            <br />
            <a href={`mailto:${cabinet.email}`}>{cabinet.email}</a>
          </p>
        </div>

        {menus.map((m) => (
          <nav key={m.label} aria-label={`Droit ${m.label === "Famille" ? "de la famille" : "du travail"}`}>
            <p className={styles.titre}>{m.label}</p>
            <ul>
              {m.categories.flatMap((slug) => CATEGORIES.filter((c) => c.slug === slug)).map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`}>{c.titre}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <nav aria-label="Le cabinet">
          <p className={styles.titre}>Cabinet</p>
          <ul>
            {liensCabinet.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={styles.bas}>
        <p>© {new Date().getFullYear()} {cabinet.nom}</p>
        <p className={styles.demo}>{cabinet.mentionDemo}</p>
        <p>
          <Link href="/mentions-legales/">Mentions légales</Link>
          {" · "}
          Développé par{" "}
          <a href="https://hugo-calmels.fr/" target="_blank" rel="noopener" className={styles.signature}>
            Hugo Calmels
          </a>
        </p>
      </div>
    </footer>
  );
}
