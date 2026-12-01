import Link from "next/link";
import { cabinet } from "@/data/cabinet";
import Accent from "./Accent";
import s from "./Page.module.css";

export function Faq({ items, accent = false }: { items: { q: string; r: string }[]; accent?: boolean }) {
  return (
    <div className={s.faq}>
      {items.map((i) => (
        <details key={i.q}>
          <summary>{i.q}</summary>
          <p>{accent ? <Accent>{i.r}</Accent> : i.r}</p>
        </details>
      ))}
    </div>
  );
}

export function Appel({ texte = "Parlons de votre situation." }: { texte?: string }) {
  return (
    <aside className={s.appel} aria-label="Prendre rendez-vous">
      <p>{texte}</p>
      <div className={s.appelActions}>
        <Link href="/contact/" className={s.bouton}>
          Prendre rendez-vous
        </Link>
        <a href={`tel:${cabinet.telephoneLien}`} className={s.lien}>
          {cabinet.telephone}
        </a>
      </div>
    </aside>
  );
}

// Données FAQ au format schema.org (pour Google).
export function FaqJsonLd({ items }: { items: { q: string; r: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.r },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
