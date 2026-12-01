// Honoraires (fictifs mais réalistes pour Toulouse). Montants TTC.
export type Ligne = { prestation: string; detail: string; prix: string };

export const tarifs: { groupe: string; lignes: Ligne[] }[] = [
  {
    groupe: "Premier rendez-vous",
    lignes: [
      { prestation: "Consultation", detail: "1 heure, au cabinet ou en visio. Analyse de votre situation et devis si besoin.", prix: "60 €" },
      { prestation: "Consultation téléphonique", detail: "30 minutes, pour une question précise.", prix: "40 €" },
    ],
  },
  {
    groupe: "Droit de la famille",
    lignes: [
      { prestation: "Divorce à l'amiable", detail: "Par époux. Convention, signature, dépôt chez le notaire (environ 50 € en plus).", prix: "1 500 €" },
      { prestation: "Divorce devant le juge", detail: "Divorce accepté, pour faute ou après un an de séparation.", prix: "180 € / h" },
      { prestation: "Ordonnance de protection", detail: "Violences conjugales. Procédure en urgence.", prix: "800 €" },
      { prestation: "Séparation concubins ou PACS", detail: "Convention pour les enfants, homologuée par le juge.", prix: "900 €" },
      { prestation: "Résidence des enfants, droit de visite", detail: "Fixation ou modification devant le juge aux affaires familiales.", prix: "dès 900 €" },
      { prestation: "Pension alimentaire", detail: "Fixation, révision ou recouvrement des impayés.", prix: "dès 800 €" },
      { prestation: "Prestation compensatoire, partage des biens", detail: "Évaluation et négociation, ou procédure.", prix: "180 € / h" },
    ],
  },
  {
    groupe: "Droit du travail",
    lignes: [
      { prestation: "Préparer un entretien préalable", detail: "Avant l'entretien : vos droits, ce qu'il faut dire ou non.", prix: "120 €" },
      { prestation: "Rupture conventionnelle", detail: "Vérification de la convention et négociation de l'indemnité.", prix: "350 €" },
      { prestation: "Mise en demeure", detail: "Heures supplémentaires, salaires ou primes impayés. Calcul compris.", prix: "450 €" },
      { prestation: "Contester un licenciement", detail: "Négociation puis conseil de prud'hommes si besoin.", prix: "dès 1 800 €" },
      { prestation: "Harcèlement, inaptitude, accident du travail", detail: "Selon le dossier, estimation écrite au départ.", prix: "180 € / h" },
    ],
  },
];

export const aSavoir = [
  { titre: "Convention écrite", texte: "Le prix est fixé par écrit avant de commencer." },
  { titre: "Aide juridictionnelle", texte: "Acceptée, selon vos revenus." },
  { titre: "Protection juridique", texte: "Votre assurance peut prendre en charge une partie des frais." },
  { titre: "Paiement en 3 fois", texte: "Sans frais, pour les forfaits." },
];
