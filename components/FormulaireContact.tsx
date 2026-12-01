"use client";

import { useRef, useState } from "react";
import s from "./Page.module.css";

// Démo : aucun envoi réel. Validation maison (messages en français, sous chaque champ).
type Champ = "nom" | "tel" | "email" | "domaine" | "message";
type Valeurs = Record<Champ, string>;

const VIDE: Valeurs = { nom: "", tel: "", email: "", domaine: "", message: "" };

function valider(v: Valeurs): Partial<Record<Champ, string>> {
  const e: Partial<Record<Champ, string>> = {};
  if (v.nom.trim().length < 2) e.nom = "Indiquez votre nom.";
  if (!v.email.trim()) e.email = "Indiquez votre e-mail pour que je puisse vous répondre.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Cet e-mail ne semble pas valide (exemple : nom@domaine.fr).";
  if (v.tel.trim() && v.tel.replace(/[\s.\-]/g, "").replace(/^\+33/, "0").length !== 10)
    e.tel = "Ce numéro ne semble pas complet (10 chiffres).";
  if (!v.domaine) e.domaine = "Choisissez le domaine qui vous concerne.";
  if (v.message.trim().length < 20) e.message = "Décrivez votre situation en quelques mots (20 caractères minimum).";
  return e;
}

export default function FormulaireContact() {
  const [valeurs, setValeurs] = useState<Valeurs>(VIDE);
  const [touches, setTouches] = useState<Partial<Record<Champ, boolean>>>({});
  const [tente, setTente] = useState(false);
  const [envoi, setEnvoi] = useState<"non" | "en-cours" | "ok">("non");
  const form = useRef<HTMLFormElement>(null);

  const erreurs = valider(valeurs);
  const nbErreurs = Object.keys(erreurs).length;
  const montrer = (c: Champ) => (tente || touches[c]) && erreurs[c];

  const changer = (c: Champ) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValeurs((v) => ({ ...v, [c]: e.target.value }));
  const quitter = (c: Champ) => () => setTouches((t) => ({ ...t, [c]: true }));

  const attrs = (c: Champ) => ({
    id: c,
    name: c,
    value: valeurs[c],
    onChange: changer(c),
    onBlur: quitter(c),
    "aria-invalid": montrer(c) ? true : undefined,
    "aria-describedby": montrer(c) ? `${c}-erreur` : undefined,
    className: montrer(c) ? s.invalide : undefined,
  });

  const Erreur = ({ c }: { c: Champ }) =>
    montrer(c) ? (
      <p id={`${c}-erreur`} className={s.erreur}>
        {erreurs[c]}
      </p>
    ) : null;

  if (envoi === "ok") {
    return (
      <div className={s.merci} role="status">
        <p style={{ margin: 0, fontWeight: 700 }}>Merci {valeurs.nom.trim().split(" ")[0]}, votre message est bien parti.</p>
        <p style={{ margin: "8px 0 0" }}>Je vous réponds sous 48 h. (Site de démonstration : aucun message n'a réellement été envoyé.)</p>
      </div>
    );
  }

  return (
    <form
      ref={form}
      className={s.form}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTente(true);
        if (nbErreurs > 0) {
          const premier = (Object.keys(erreurs) as Champ[])[0];
          form.current?.querySelector<HTMLElement>(`#${premier}`)?.focus();
          return;
        }
        setEnvoi("en-cours");
        setTimeout(() => setEnvoi("ok"), 700);
      }}
    >
      <div className={s.duo}>
        <div className={s.champ}>
          <label htmlFor="nom">
            Nom <span className={s.requis}>*</span>
          </label>
          <input {...attrs("nom")} autoComplete="name" />
          <Erreur c="nom" />
        </div>
        <div className={s.champ}>
          <label htmlFor="tel">
            Téléphone <span className={s.facultatif}>(facultatif)</span>
          </label>
          <input {...attrs("tel")} type="tel" autoComplete="tel" />
          <Erreur c="tel" />
        </div>
      </div>
      <div className={s.champ}>
        <label htmlFor="email">
          E-mail <span className={s.requis}>*</span>
        </label>
        <input {...attrs("email")} type="email" autoComplete="email" />
        <Erreur c="email" />
      </div>
      <div className={s.champ}>
        <label htmlFor="domaine">
          Votre demande concerne <span className={s.requis}>*</span>
        </label>
        <select {...attrs("domaine")}>
          <option value="" disabled>
            Choisir…
          </option>
          <option>Droit de la famille</option>
          <option>Droit du travail</option>
          <option>Autre / je ne sais pas</option>
        </select>
        <Erreur c="domaine" />
      </div>
      <div className={s.champ}>
        <label htmlFor="message">
          Votre situation, en quelques lignes <span className={s.requis}>*</span>
        </label>
        <textarea {...attrs("message")} rows={6} />
        <Erreur c="message" />
      </div>
      <div className={s.envoiLigne}>
        <button type="submit" className={s.bouton} disabled={envoi === "en-cours"}>
          {envoi === "en-cours" ? "Envoi…" : "Envoyer"}
        </button>
        {tente && nbErreurs > 0 && (
          <p className={s.erreur} role="alert">
            {nbErreurs === 1 ? "Un champ est à corriger." : `${nbErreurs} champs sont à corriger.`}
          </p>
        )}
      </div>
    </form>
  );
}
