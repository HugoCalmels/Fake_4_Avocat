import type { Metadata } from "next";
import Gabarit from "@/components/Gabarit";
import s from "@/components/Page.module.css";
import { cabinet } from "@/data/cabinet";

export const metadata: Metadata = {
  title: "Mentions légales | Camille Fauxmier",
  robots: { index: false },
};

export default function MentionsLegales() {
  const { rue, cp, ville } = cabinet.adresse;
  return (
    <Gabarit miettes={[{ label: "Mentions légales" }]} titre="Mentions légales" intro="Site de démonstration : le cabinet, l'avocate et les coordonnées sont fictifs.">
      <div className={s.legal}>
        <h2>Éditeur</h2>
        <p>
          {cabinet.nom}, avocate au barreau de Toulouse (fictive)
          <br />
          {rue}, {cp} {ville}
          <br />
          {cabinet.telephone} · {cabinet.email}
        </p>
        <p>
          Profession réglementée : avocat. Règles professionnelles : Règlement intérieur national de la profession d'avocat (RIN), consultable sur le site
          du Conseil national des barreaux.
        </p>

        <h2>Conception et développement</h2>
        <p>
          <a href="https://hugo-calmels.fr/" target="_blank" rel="noopener">
            Hugo Calmels
          </a>
          , développeur web à Toulouse.
        </p>

        <h2>Hébergement</h2>
        <p>Netlify, Inc., San Francisco, États-Unis (netlify.com).</p>

        <h2>Contenus</h2>
        <p>
          Les pages de situation donnent des informations générales et ne constituent pas un conseil juridique. Les illustrations ont été créées pour
          ce site.
        </p>

        <h2>Données personnelles</h2>
        <p>
          Le formulaire de contact et la réservation en ligne de cette démonstration n'envoient et ne conservent aucune donnée. Aucun cookie de mesure
          d'audience n'est utilisé.
        </p>

        <h2>Cookies tiers</h2>
        <p>
          Le plan d'accès est fourni par Google Maps, qui peut déposer ses propres cookies. La carte ne se charge que si vous cliquez sur « Afficher le plan ». Voir la politique de
          confidentialité de Google.
        </p>

        <h2>Médiation</h2>
        <p>
          En cas de litige sur les honoraires, le client d'un avocat peut saisir gratuitement le Médiateur de la consommation de la profession
          d'avocat.
        </p>
      </div>
    </Gabarit>
  );
}
