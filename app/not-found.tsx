import Link from "next/link";
import Gabarit from "@/components/Gabarit";
import s from "@/components/Page.module.css";

export default function NotFound() {
  return (
    <Gabarit miettes={[{ label: "Page introuvable" }]} sur="Erreur 404" titre="Cette page n'existe pas" intro="Le lien est peut-être ancien, ou l'adresse mal tapée.">
      <p>
        <Link href="/" className={s.lien}>
          Revenir à l'accueil →
        </Link>
      </p>
    </Gabarit>
  );
}
