"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./Header.module.css";

export type Menu = {
  label: string;
  categories: { titre: string; court: string; href: string; situations: { titre: string; href: string }[] }[];
};

type Props = {
  surImage: boolean;
  menus: Menu[];
  avant: { label: string; href: string }[];
  liens: { label: string; href: string }[];
  cabinet: { nom: string; titre: string; barreau: string; telephone: string; telephoneLien: string };
};

export default function HeaderNav({ surImage, menus, avant, liens, cabinet }: Props) {
  const [mobile, setMobile] = useState(false);
  const [ouvert, setOuvert] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  // La barre se cache quand on descend, revient dès qu'on remonte.
  const [cache, setCache] = useState(false);
  const [solide, setSolide] = useState(!surImage);

  useEffect(() => {
    let dernier = window.scrollY;
    const DELTA = 8;
    const auScroll = () => {
      const y = window.scrollY;
      setSolide(!surImage || y > 10);
      if (Math.abs(y - dernier) < DELTA) return;
      setCache(y > dernier && y > 120);
      if (y > dernier) setOuvert(null);
      dernier = y;
    };
    auScroll();
    window.addEventListener("scroll", auScroll, { passive: true });
    return () => window.removeEventListener("scroll", auScroll);
  }, [surImage]);

  // Fermer le menu : touche Échap ou clic ailleurs
  useEffect(() => {
    const clavier = (e: KeyboardEvent) => e.key === "Escape" && setOuvert(null);
    const clic = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOuvert(null);
    };
    document.addEventListener("keydown", clavier);
    document.addEventListener("click", clic);
    return () => {
      document.removeEventListener("keydown", clavier);
      document.removeEventListener("click", clic);
    };
  }, []);

  // Menu mobile ouvert : la page derrière ne défile plus
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const fermer = () => {
    setOuvert(null);
    setMobile(false);
  };

  return (
    <>
    <header
      ref={ref}
      className={`${styles.header} ${solide ? styles.solide : ""} ${cache && !mobile ? styles.cache : ""}`}
    >
      <Link href="/" className={styles.logo} aria-label={`${cabinet.nom}, accueil`} onClick={fermer}>
        <span className={styles.logoNom}>{cabinet.nom}</span>
        <span className={styles.logoTag}>
          {cabinet.titre} · {cabinet.barreau}
        </span>
      </Link>

      <button
        type="button"
        className={styles.burger}
        aria-expanded={mobile}
        aria-controls="menu-principal"
        onClick={() => setMobile((v) => !v)}
      >
        <span className="sr-only">{mobile ? "Fermer le menu" : "Ouvrir le menu"}</span>
        <span aria-hidden="true" className={styles.burgerLines} />
      </button>

      <nav id="menu-principal" aria-label="Menu principal" className={`${styles.nav} ${mobile ? styles.navOuvert : ""}`}>
        <ul className={styles.liens}>
          {avant.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={styles.lien} onClick={fermer}>
                {l.label}
              </Link>
            </li>
          ))}
          {menus.map((m) => {
            const estOuvert = ouvert === m.label;
            const id = `menu-${m.label.toLowerCase()}`;
            return (
              <li
                key={m.label}
                className={styles.deroulant}
                onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setOuvert(m.label)}
                onMouseLeave={() => window.matchMedia("(hover: hover)").matches && setOuvert(null)}
              >
                <button
                  type="button"
                  className={styles.declencheur}
                  aria-expanded={estOuvert}
                  aria-controls={id}
                  onClick={() => setOuvert(estOuvert ? null : m.label)}
                >
                  {m.label}
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 4.5 6 8l3.5-3.5" />
                  </svg>
                </button>
                <div id={id} className={`${styles.panneau} ${estOuvert ? styles.panneauOuvert : ""}`}>
                  <div className={styles.colonnes}>
                    {m.categories.map((c) => (
                      <div key={c.href} className={styles.colonne}>
                        <Link href={c.href} className={styles.colTitre} onClick={fermer}>
                          {c.titre}
                        </Link>
                        <ul className={styles.situations}>
                          {c.situations.map((x) => (
                            <li key={x.href}>
                              <Link href={x.href} onClick={fermer}>
                                {x.titre}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
          {liens.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={styles.lien} onClick={fermer}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <a href={`tel:${cabinet.telephoneLien}`} className={styles.tel}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8Z" />
            </svg>
            {cabinet.telephone}
          </a>
          <Link href={surImage ? "#contact" : "/contact/"} className={styles.cta} onClick={fermer}>
            Prendre rendez-vous
          </Link>
        </div>
      </nav>
    </header>
    {/* hors accueil, réserve la place de la barre fixe */}
    {!surImage && <div className={styles.espace} aria-hidden="true" />}
    </>
  );
}
