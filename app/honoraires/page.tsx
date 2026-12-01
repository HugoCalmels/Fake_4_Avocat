import type { Metadata } from "next";
import Gabarit from "@/components/Gabarit";
import s from "@/components/Page.module.css";
import { aSavoir, tarifs } from "@/data/honoraires";

export const metadata: Metadata = {
  title: "Honoraires | Camille Fauxmier, avocate à Toulouse",
  description: "Tarifs de Camille Fauxmier, avocate à Toulouse : premier rendez-vous à 60 €, forfaits et taux horaire en droit de la famille et du travail.",
};

export default function Honoraires() {
  return (
    <Gabarit miettes={[{ label: "Honoraires" }]} titre="Honoraires" intro="Tarifs TTC. Frais de notaire ou de commissaire de justice en plus, toujours annoncés.">
      <div className={s.tarifs}>
        {tarifs.map((g) => (
          <section key={g.groupe} className={s.tarifGroupe} aria-labelledby={`g-${g.groupe}`}>
            <h2 id={`g-${g.groupe}`} className={s.tarifTitre}>
              {g.groupe}
            </h2>
            <ul>
              {g.lignes.map((l) => (
                <li key={l.prestation} className={s.tarifLigne}>
                  <div>
                    <p className={s.tarifNom}>{l.prestation}</p>
                    <p className={s.tarifDetail}>{l.detail}</p>
                  </div>
                  <p className={s.tarifPrix}>{l.prix}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <ul className={s.aSavoir}>
        {aSavoir.map((a) => (
          <li key={a.titre}>
            <strong>{a.titre}</strong>
            <span>{a.texte}</span>
          </li>
        ))}
      </ul>
    </Gabarit>
  );
}
