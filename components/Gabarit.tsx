import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import s from "./Page.module.css";

type Miette = { label: string; href?: string };

// Gabarit des pages intérieures : navbar, fil d'Ariane, en-tête, contenu, footer.
export default function Gabarit({
  miettes,
  sur,
  titre,
  intro,
  visuel,
  aside,
  apres,
  children,
}: {
  miettes: Miette[];
  sur?: string;
  titre: string;
  intro?: string;
  // Illustration à droite de l'en-tête (pages catégorie)
  visuel?: React.ReactNode;
  // Colonne de droite qui démarre en haut de page, à côté du titre (pages de situation)
  aside?: React.ReactNode;
  // Contenu pleine largeur après les deux colonnes
  apres?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main id="contenu" className={s.main}>
        {aside ? (
          <div className={s.avecAside}>
            <div>
                <header className={`${s.entete} ${visuel ? s.enteteVisuel : ""}`}>
                  <div>
                    <nav aria-label="Fil d'Ariane" className={s.ariane}>
                      <ol>
                        <li>
                          <Link href="/">Accueil</Link>
                        </li>
                        {miettes.map((m) => (
                          <li key={m.label} aria-current={m.href ? undefined : "page"}>
                            {m.href ? <Link href={m.href}>{m.label}</Link> : m.label}
                          </li>
                        ))}
                      </ol>
                    </nav>
                    {sur && <p className={s.sur}>{sur}</p>}
                    <h1 className={s.h1}>{titre}</h1>
                    {intro && <p className={s.intro}>{intro}</p>}
                  </div>
                  {visuel && <div className={s.visuel}>{visuel}</div>}
                </header>
                {children}
            </div>
            <div className={s.colAside}>{aside}</div>
          </div>
        ) : (
          <>
            <header className={`${s.entete} ${visuel ? s.enteteVisuel : ""}`}>
              <div>
                <nav aria-label="Fil d'Ariane" className={s.ariane}>
                  <ol>
                    <li>
                      <Link href="/">Accueil</Link>
                    </li>
                    {miettes.map((m) => (
                      <li key={m.label} aria-current={m.href ? undefined : "page"}>
                        {m.href ? <Link href={m.href}>{m.label}</Link> : m.label}
                      </li>
                    ))}
                  </ol>
                </nav>
                {sur && <p className={s.sur}>{sur}</p>}
                <h1 className={s.h1}>{titre}</h1>
                {intro && <p className={s.intro}>{intro}</p>}
              </div>
              {visuel && <div className={s.visuel}>{visuel}</div>}
            </header>
            {children}
          </>
        )}
        {apres}
      </main>
      <Footer />
    </>
  );
}
