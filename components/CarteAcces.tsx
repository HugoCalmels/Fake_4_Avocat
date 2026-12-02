"use client";

import { useState } from "react";
import s from "./Accueil.module.css";

// Plan Google Maps chargé seulement au clic : pas de cookies Google tant que
// le visiteur ne l'a pas demandé (RGPD), et une page plus légère.
const SRC = "https://maps.google.com/maps?q=12%20rue%20des%20Filatiers%2C%2031000%20Toulouse&z=16&output=embed";

export default function CarteAcces({ adresse }: { adresse: string }) {
  const [affichee, setAffichee] = useState(false);
  if (affichee) {
    return <iframe className={s.gmap} title={`Plan d'accès au cabinet, ${adresse}`} src={SRC} referrerPolicy="no-referrer-when-downgrade" />;
  }
  return (
    <div className={`${s.gmap} ${s.gmapAttente}`}>
      <p>{adresse}</p>
      <button type="button" className={s.gmapBouton} onClick={() => setAffichee(true)}>
        Afficher le plan
      </button>
      <small>Google Maps peut déposer des cookies.</small>
    </div>
  );
}
