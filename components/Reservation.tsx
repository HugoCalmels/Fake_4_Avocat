"use client";

import { useRef, useState } from "react";
import s from "./Reservation.module.css";

// Démo de réservation en ligne (aucune réservation réelle).
// Sur un vrai site : remplacer le contenu de la fenêtre par l'intégration Cal.com
// (@calcom/embed-react) ou le module de réservation de consultation.avocat.fr.
const HEURES = ["9 h 00", "10 h 00", "11 h 00", "14 h 00", "15 h 00", "16 h 00", "17 h 00"];

function prochainsJours(n: number) {
  const jours: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (jours.length < n) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) jours.push(new Date(d));
  }
  return jours;
}

export default function Reservation() {
  const dialog = useRef<HTMLDialogElement>(null);
  // Calculés à l'ouverture (pas au rendu) : la page est générée à l'avance,
  // la date du build ne doit pas différer de celle du visiteur.
  const [jours, setJours] = useState<Date[]>([]);
  const [jour, setJour] = useState<number | null>(null);
  const [heure, setHeure] = useState<string | null>(null);
  const [confirme, setConfirme] = useState(false);

  // Créneaux « déjà pris » fixes, pour que le calendrier ait l'air vivant.
  const pris = (j: number, h: string) => (j * 3 + HEURES.indexOf(h)) % 4 === 0;

  const fermer = () => {
    dialog.current?.close();
    setJour(null);
    setHeure(null);
    setConfirme(false);
  };

  return (
    <>
      <button type="button" className={s.bouton} onClick={() => {
          setJours(prochainsJours(10));
          dialog.current?.showModal();
        }}>
        Réserver un créneau en ligne
      </button>

      <dialog ref={dialog} className={s.dialog} aria-labelledby="resa-titre" onClose={fermer}>
        <div className={s.tete}>
          <h2 id="resa-titre" className={s.titre}>
            Premier rendez-vous · 1 h · 60 €
          </h2>
          <button type="button" className={s.fermer} onClick={fermer} aria-label="Fermer">
            ×
          </button>
        </div>

        {confirme && jour !== null && heure ? (
          <div className={s.ok} role="status">
            <p>
              <strong>
                Créneau réservé : {jours[jour].toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })} à {heure}.
              </strong>
            </p>
            <p>Site de démonstration : aucun rendez-vous n'a réellement été pris.</p>
            <button type="button" className={s.bouton} onClick={fermer}>
              Fermer
            </button>
          </div>
        ) : (
          <>
            <p className={s.etape}>1. Choisissez un jour</p>
            <div className={s.jours}>
              {jours.map((d, i) => (
                <button
                  key={d.toISOString()}
                  type="button"
                  aria-pressed={jour === i}
                  className={s.jour}
                  onClick={() => {
                    setJour(i);
                    setHeure(null);
                  }}
                >
                  <span>{d.toLocaleDateString("fr-FR", { weekday: "short" })}</span>
                  <strong>{d.getDate()}</strong>
                  <span>{d.toLocaleDateString("fr-FR", { month: "short" })}</span>
                </button>
              ))}
            </div>

            {jour !== null && (
              <>
                <p className={s.etape}>2. Choisissez une heure</p>
                <div className={s.heures}>
                  {HEURES.map((h) => (
                    <button key={h} type="button" disabled={pris(jour, h)} aria-pressed={heure === h} className={s.heure} onClick={() => setHeure(h)}>
                      {h}
                    </button>
                  ))}
                </div>
              </>
            )}

            {heure && (
              <form
                className={s.form}
                onSubmit={(e) => {
                  e.preventDefault();
                  setConfirme(true);
                }}
              >
                <p className={s.etape}>3. Vos coordonnées</p>
                <input name="nom" placeholder="Nom" autoComplete="name" required aria-label="Nom" />
                <input name="email" type="email" placeholder="E-mail" autoComplete="email" required aria-label="E-mail" />
                <label className={s.case}>
                  <input type="checkbox" required /> Je ne suis pas en litige avec un client du cabinet
                </label>
                <button type="submit" className={s.bouton}>
                  Confirmer et payer 60 €
                </button>
              </form>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
