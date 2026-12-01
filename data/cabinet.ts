// Contenus du cabinet (fictif). Plus tard, ces données viendront de Sanity.
// À remplacer par l'adresse réelle du déploiement Netlify.
export const SITE_URL = "https://cabinet-fauxmier.netlify.app";

export const cabinet = {
  nom: "Camille Fauxmier",
  titre: "Avocate",
  barreau: "Barreau de Toulouse",
  telephone: "05 61 00 00 00",
  telephoneLien: "+33561000000",
  email: "contact@cabinet-fauxmier.fr",
  adresse: { rue: "12 rue des Filatiers", cp: "31000", ville: "Toulouse" },
  domaines: "Droit de la famille · Droit du travail",
  accroche:
    "Avocate au barreau de Toulouse. Je vous explique où vous en êtes, ce qui peut se passer ensuite, et combien ça coûte.",
  mentionDemo: "Site de démonstration – cabinet fictif",
};

// Navbar : deux menus déroulants (les catégories de chaque spécialité), puis deux liens.
// Les mêmes groupes structurent l'accueil (une grande section par spécialité).
export const menus = [
  {
    label: "Famille",
    titre: "Vous vous séparez ?",
    intro: "Le divorce, les enfants, l'argent : trouvez votre situation, je vous explique ce que dit la loi et comment ça se passe.",
    image: { src: "/illustrations/famille-scene.webp", petite: "/illustrations/famille-scene-800.webp", w: 1400, h: 1022 },
    categories: ["divorce", "enfants", "argent"],
  },
  {
    label: "Travail",
    titre: "Un problème avec votre employeur ?",
    intro: "Licenciement, rupture conventionnelle, harcèlement, salaire impayé : trouvez votre situation. Je défends uniquement les salariés.",
    image: { src: "/illustrations/travail.webp", petite: "/illustrations/travail-800.webp", w: 1400, h: 1141 },
    categories: ["licenciement", "travail"],
  },
];
// Liens simples : avant les menus déroulants, puis après.
export const liensAvant = [{ label: "À propos", href: "/#a-propos" }];
export const liensNav = [{ label: "Honoraires", href: "/honoraires/" }];

// Footer : le reste.
export const navigationPied = [
  { label: "À propos", href: "/#a-propos" },
  { label: "Honoraires", href: "/honoraires/" },
  { label: "Contact", href: "/contact/" },
  { label: "Mentions légales", href: "/mentions-legales/" },
];
