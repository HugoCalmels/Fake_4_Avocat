import Link from "next/link";
import { cabinet, menus } from "@/data/cabinet";
import { contact } from "@/data/accueil";
import { CATEGORIES, type Categorie } from "@/data/fiches";
import FormulaireContact from "./FormulaireContact";
import Reservation from "./Reservation";
import Reveal from "./Reveal";
import Dessin from "./Dessin";
import s from "./Accueil.module.css";

// Liste des situations (pages catégorie) : une ligne = une situation = une page.
export function Cartes({ cat }: { cat: Categorie }) {
  return (
    <ul className={s.situations}>
      {cat.situations.map((x) => (
        <li key={x.slug}>
          <Link href={`/${cat.slug}/${x.slug}/`} className={s.situation}>
            <span className={s.situationTitre}>{x.titre}</span>
            <span className={s.situationTexte}>{x.resume}</span>
            <span className={s.fleche} aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Accueil : une grande section par spécialité, organisée comme le menu.
// L'illustration occupe une moitié et se « dévoile » au défilement.
export function Specialites() {
  return (
    <>
      {menus.map((m, i) => {
        const cats = m.categories.flatMap((slug) => CATEGORIES.filter((c) => c.slug === slug));
        return (
          <section key={m.label} id={m.label.toLowerCase()} className={`${s.section} ${i % 2 ? "" : s.fond}`} aria-labelledby={`t-${m.label}`}>
            <Reveal className={`${s.contenu} ${s.split} ${i % 2 ? "" : s.inverse}`}>
              <figure className={`${s.illu} wipe`}>
                <Dessin src={m.image.src} petite={m.image.petite} w={m.image.w} h={m.image.h} sizes="35vw" />
              </figure>
              <div className={s.texte}>
                <p className={s.sur}>{m.label}</p>
                <h2 id={`t-${m.label}`} className={s.h2}>
                  {m.titre}
                </h2>
                <p className={s.lead}>{m.intro}</p>
                <div className={s.colonnes} style={{ "--cols": cats.length } as React.CSSProperties}>
                  {cats.map((c) => (
                    <div key={c.slug}>
                      <h3 className={s.colTitre}>
                        <Link href={`/${c.slug}/`}>{c.titre}</Link>
                      </h3>
                      <ul className={s.colListe}>
                        {c.situations.map((x) => (
                          <li key={x.slug}>
                            <Link href={`/${c.slug}/${x.slug}/`}>{x.menu}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>
        );
      })}
    </>
  );
}

// Présentation (comme sur les sites d'avocats toulousains) : parcours, valeurs, façon de travailler.
const reperes = [
  { titre: "Formation", lignes: ["Master 2 de droit social, Université Toulouse Capitole", "Formée au droit collaboratif et à la médiation familiale"] },
  { titre: "Expérience", lignes: ["Avocate au barreau de Toulouse depuis 2014", "Six ans en cabinet de droit social, installée seule depuis 2020"] },
  { titre: "Au quotidien", lignes: ["Rendez-vous du lundi au samedi, au cabinet ou en visio", "Aide juridictionnelle et protection juridique acceptées"] },
];

export function APropos() {
  return (
    <section id="a-propos" className={`${s.section} ${s.premiere}`} aria-labelledby="apropos-titre">
      <Reveal className={s.contenu}>
        <div className={s.portrait}>
          <figure className={`${s.illu} wipe`}>
            <Dessin
              src="/illustrations/avocate.webp"
              petite="/illustrations/avocate-600.webp"
              w={1000}
              h={1075}
             
              sizes="30vw"
              alt="Portrait dessiné de Maître Camille Fauxmier, en robe d'avocate"
            />
          </figure>
          <div className={s.texte}>
            <p className={s.sur}>À propos</p>
            <h2 id="apropos-titre" className={s.h2}>
              Maître Fauxmier
            </h2>
            <p className={s.leadLarge}>
              Diplômée de l'Université Toulouse Capitole, j'ai prêté serment en 2014 au barreau de Toulouse. Après six ans de collaboration dans un
              cabinet de droit social, j'ai ouvert mon cabinet rue des Filatiers, en plein centre-ville.
            </p>
            <p className={s.leadLarge}>
              J'accompagne les particuliers dans les moments difficiles : séparation, divorce, garde des enfants, licenciement ou conflit avec un
              employeur. Mon rôle est de vous écouter, de vous expliquer vos droits et de défendre vos intérêts, à l'amiable comme devant le juge. Proximité, écoute, disponibilité et rigueur guident mon travail au quotidien.
            </p>
            <dl className={s.reperes}>
              {reperes.map((r) => (
                <div key={r.titre}>
                  <dt>{r.titre}</dt>
                  {r.lignes.map((l) => (
                    <dd key={l}>{l}</dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

// Utilisée sur l'accueil et comme contenu de la page /contact/ (titre en h1).
export function Contact({ page = false }: { page?: boolean }) {
  const Titre = page ? "h1" : "h2";
  const { rue, cp, ville } = cabinet.adresse;
  return (
    <section id="contact" className={`${s.section} ${s.fond}`} aria-labelledby="contact-titre">
      <div className={s.contenu}>
        <p className={s.sur}>Contact</p>
        <Titre id="contact-titre" className={s.h2}>
          Prendre rendez-vous
        </Titre>
        <p className={s.lead}>Décrivez votre situation en quelques lignes, je vous rappelle sous 48 h. Premier rendez-vous : 60 €, 1 heure.</p>
        <div className={s.contact}>
          <FormulaireContact />
          <div className={s.colDroite}>
          <dl className={s.coordContact}>
            <div>
              <dt>Téléphone</dt>
              <dd>
                <a href={`tel:${cabinet.telephoneLien}`} className={s.grand}>
                  {cabinet.telephone}
                </a>
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${cabinet.email}`} className={s.grand}>
                  {cabinet.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>Adresse</dt>
              <dd>
                {rue}, {cp} {ville}
                <br />
                {contact.acces.join(" · ")}
              </dd>
            </div>
            <div>
              <dt>Horaires</dt>
              <dd>
                {contact.horaires.map((h) => (
                  <span key={h.jours}>
                    {h.jours} : {h.heures}
                    <br />
                  </span>
                ))}
              </dd>
            </div>
          </dl>
          <Reservation />
          </div>
        </div>
        <iframe
          className={s.gmap}
          title="Plan d'accès au cabinet, 12 rue des Filatiers à Toulouse"
          src="https://maps.google.com/maps?q=12%20rue%20des%20Filatiers%2C%2031000%20Toulouse&z=16&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
