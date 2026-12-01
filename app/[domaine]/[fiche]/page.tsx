import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Accent from "@/components/Accent";
import Gabarit from "@/components/Gabarit";
import { Faq, FaqJsonLd } from "@/components/Blocs";
import s from "@/components/Page.module.css";
import { CATEGORIES, trouverCategorie } from "@/data/fiches";

// Page d'une situation (/divorce/divorce-amiable/…), même gabarit pour les 25.
type Params = { domaine: string; fiche: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return CATEGORIES.flatMap((c) => c.situations.map((x) => ({ domaine: c.slug, fiche: x.slug })));
}

async function trouver(params: Promise<Params>) {
  const { domaine, fiche } = await params;
  const c = trouverCategorie(domaine);
  return { c, f: c?.situations.find((x) => x.slug === fiche) };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { f } = await trouver(params);
  if (!f) return {};
  return { title: `${f.titre} · Avocate à Toulouse · Camille Fauxmier`, description: f.resume };
}


export default async function PageSituation({ params }: { params: Promise<Params> }) {
  const { c, f } = await trouver(params);
  if (!c || !f) notFound();
  const autres = c.situations.filter((x) => x.slug !== f.slug);

  // Temps de lecture estimé (≈ 200 mots/minute)
  const mots = [f.situation, ...f.concerne, ...f.loi.map((l) => l.texte), ...f.etapes.map((e) => e.texte), f.duree, f.cout, ...f.faq.map((q) => q.q + q.r)]
    .join(" ")
    .split(/\s+/).length;
  const minutes = Math.max(2, Math.round(mots / 200));

  return (
    <Gabarit miettes={[{ label: c.titre, href: `/${c.slug}/` }, { label: f.titre }]} titre={f.titre}
      intro={f.situation}
      aside={
        <aside className={s.encadre} aria-label="En bref">
          <dl className={s.coord}>
            <div>
              <dt>Combien de temps</dt>
              <dd>{f.duree}</dd>
            </div>
            <div>
              <dt>Combien ça coûte</dt>
              <dd>{f.cout}</dd>
            </div>
            <div>
              <dt>Premier rendez-vous</dt>
              <dd>60 €, 1 heure</dd>
            </div>
          </dl>
          <Link href="/contact/" className={s.bouton}>
            Prendre rendez-vous
          </Link>
        </aside>
      }
    >
      <FaqJsonLd items={f.faq} />
      <p className={s.meta}>Mis à jour le 1er décembre 2026 · {minutes} min de lecture</p>

        <article className={s.prose}>
          <section id="concerne" aria-labelledby="t-concerne">
            <h2 id="t-concerne" className={s.h2}>
              Qui est concerné
            </h2>
            <ul className={s.puces}>
              {f.concerne.map((x) => (
                <li key={x}>
                  <Accent>{x}</Accent>
                </li>
              ))}
            </ul>
          </section>

          <section id="loi" className={s.bloc} aria-labelledby="t-loi">
            <h2 id="t-loi" className={s.h2}>
              Ce que prévoit la loi
            </h2>
            {f.loi.map((l) => (
              <p key={l.ref + l.texte} className={s.paragraphe}>
                <Accent>{l.texte}</Accent> <span className={s.refInline}>({l.ref})</span>
              </p>
            ))}
          </section>

          <section id="etapes" className={s.bloc} aria-labelledby="t-etapes">
            <h2 id="t-etapes" className={s.h2}>
              Comment ça se passe
            </h2>
            <ol className={s.etapes}>
              {f.etapes.map((e) => (
                <li key={e.titre}>
                  <h3 className={s.h3}>{e.titre}</h3>
                  <p className={s.texte}>
                    <Accent>{e.texte}</Accent>
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section id="questions" className={s.bloc} aria-labelledby="t-questions">
            <h2 id="t-questions" className={s.h2}>
              Questions fréquentes
            </h2>
            <Faq items={f.faq} accent />
          </section>

          <section className={s.bloc} aria-labelledby="t-aussi">
            <h2 id="t-aussi" className={s.h2}>
              {c.titre} : les autres situations
            </h2>
            <ul className={s.liens}>
              {autres.map((x) => (
                <li key={x.slug}>
                  <Link href={`/${c.slug}/${x.slug}/`}>{x.titre} →</Link>
                </li>
              ))}
            </ul>
          </section>

          <p className={s.avertissement}>Informations générales. Chaque situation est différente : un rendez-vous permet de regarder la vôtre.</p>
        </article>

    </Gabarit>
  );
}
