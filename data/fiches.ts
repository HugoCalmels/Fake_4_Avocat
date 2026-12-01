// Catégories et situations. Contenu de démonstration : informations générales,
// à faire relire par un avocat avant toute mise en ligne réelle.
// Plus tard : types « categorie » et « situation » dans Sanity.

export type Situation = {
  slug: string;
  titre: string;
  // intitulé court affiché dans le menu déroulant
  menu: string;
  resume: string;
  situation: string;
  concerne: string[];
  loi: { texte: string; ref: string }[];
  etapes: { titre: string; texte: string }[];
  duree: string;
  cout: string;
  faq: { q: string; r: string }[];
};

export type Categorie = {
  slug: string;
  court: string;
  titre: string;
  tagline: string;
  // null = illustration pas encore livrée : un cadre indique le fichier attendu
  image: { src: string; petite: string; w: number; h: number } | null;
  attendu: string | null;
  situations: Situation[];
};

export const CATEGORIES: Categorie[] = [
  {
    "slug": "divorce",
    "court": "Divorce",
    "titre": "Séparation et divorce",
    "tagline": "Divorcer à l'amiable ou devant le juge, se séparer sans être marié.",
    "image": {
      "src": "/illustrations/famille-scene.webp",
      "petite": "/illustrations/famille-scene-800.webp",
      "w": 1400,
      "h": 1022
    },
    "attendu": null,
    "situations": [
      {
        "slug": "divorce-amiable",
        "titre": "Divorcer à l'amiable",
        "menu": "Divorce à l'amiable",
        "resume": "Deux avocats, une convention, pas de juge. Les étapes et les délais.",
        "situation": "Vous êtes d'accord pour divorcer et sur ses conséquences : enfants, logement, partage, pension. Depuis 2017, ce divorce se fait sans juge, par une convention signée par les époux et leurs avocats.",
        "concerne": [
          "Vous êtes d'accord sur le principe du divorce",
          "Vous êtes d'accord sur la garde des enfants et la pension",
          "Vous êtes d'accord sur le partage des biens",
          "Aucun enfant mineur ne demande à être entendu par le juge"
        ],
        "loi": [
          {
            "texte": "Les époux peuvent divorcer par une convention signée par eux et leurs avocats, déposée chez un notaire.",
            "ref": "Code civil, art. 229-1"
          },
          {
            "texte": "Chaque époux reçoit le projet de convention et dispose d'un délai de réflexion de 15 jours avant de signer.",
            "ref": "Code civil, art. 229-4"
          },
          {
            "texte": "Si un enfant mineur demande à être entendu par le juge, le divorce sans juge n'est pas possible.",
            "ref": "Code civil, art. 229-2"
          }
        ],
        "etapes": [
          {
            "titre": "Chacun son avocat",
            "texte": "Chaque époux choisit son avocat. Un seul avocat pour deux n'est pas permis."
          },
          {
            "titre": "La convention",
            "texte": "Les avocats rédigent la convention : enfants, pension, logement, partage, éventuelle prestation compensatoire."
          },
          {
            "titre": "Le délai de réflexion",
            "texte": "Le projet vous est envoyé en recommandé. Vous ne pouvez pas signer avant 15 jours."
          },
          {
            "titre": "La signature",
            "texte": "Les époux et les deux avocats signent ensemble la convention."
          },
          {
            "titre": "Le dépôt chez le notaire",
            "texte": "Le notaire enregistre la convention. Le divorce prend effet à cette date."
          }
        ],
        "duree": "Souvent 1 à 3 mois, selon le temps nécessaire pour vous mettre d'accord.",
        "cout": "Forfait par époux, fixé à l'avance. Frais de dépôt chez le notaire en plus (environ 50 €). Aide juridictionnelle possible.",
        "faq": [
          {
            "q": "Et s'il y a un bien immobilier ?",
            "r": "Il faut en plus un acte de partage chez le notaire, ce qui ajoute des frais et un peu de délai."
          },
          {
            "q": "Peut-on modifier la convention plus tard ?",
            "r": "Oui, pour ce qui concerne les enfants (garde, pension), par un nouvel accord ou en saisissant le juge."
          },
          {
            "q": "Que se passe-t-il si l'un change d'avis ?",
            "r": "Tant que la convention n'est pas signée, chacun reste libre. Il faut alors passer par un divorce devant le juge."
          }
        ]
      },
      {
        "slug": "conjoint-refuse-divorcer",
        "titre": "Mon conjoint refuse de divorcer",
        "menu": "Mon conjoint refuse",
        "resume": "On ne peut pas vous obliger à rester marié. Les solutions possibles.",
        "situation": "Vous voulez divorcer, votre conjoint dit non. Il ne peut pas bloquer le divorce indéfiniment : le juge aux affaires familiales peut le prononcer, notamment après un an de séparation.",
        "concerne": [
          "Votre conjoint refuse le principe du divorce",
          "Vous vivez déjà séparés, ou vous allez l'être",
          "Vous voulez éviter un divorce pour faute"
        ],
        "loi": [
          {
            "texte": "Le divorce peut être demandé quand le lien conjugal est définitivement altéré.",
            "ref": "Code civil, art. 237"
          },
          {
            "texte": "L'altération définitive résulte d'une séparation d'au moins un an au moment de la demande, ou au moment du jugement.",
            "ref": "Code civil, art. 238"
          },
          {
            "texte": "Si l'autre accepte finalement le principe de la rupture, le juge ne règle plus que les conséquences.",
            "ref": "Code civil, art. 233"
          }
        ],
        "etapes": [
          {
            "titre": "L'assignation",
            "texte": "Votre avocat saisit le juge aux affaires familiales et fixe une date d'audience."
          },
          {
            "titre": "Les mesures provisoires",
            "texte": "À la première audience, le juge organise la vie pendant la procédure : logement, enfants, pension."
          },
          {
            "titre": "L'échange des arguments",
            "texte": "Chaque avocat présente ses demandes et ses pièces."
          },
          {
            "titre": "Le jugement",
            "texte": "Le juge prononce le divorce et règle ses conséquences."
          }
        ],
        "duree": "En général 12 à 24 mois.",
        "cout": "Taux horaire, avec une estimation écrite au départ. Aide juridictionnelle possible.",
        "faq": [
          {
            "q": "Faut-il prouver une faute pour divorcer ?",
            "r": "Non. La faute n'est qu'un cas parmi trois, et souvent pas le plus simple. On choisit ensemble le fondement le plus adapté."
          },
          {
            "q": "Peut-on passer à l'amiable en cours de route ?",
            "r": "Oui. Si vous trouvez un accord, la procédure peut se terminer par un divorce par consentement mutuel."
          }
        ]
      },
      {
        "slug": "divorce-pour-faute",
        "titre": "Divorcer pour faute",
        "menu": "Divorce pour faute",
        "resume": "Quand votre conjoint a gravement manqué à ses obligations. Ce qu'il faut prouver.",
        "situation": "Violences, infidélité, abandon du domicile : certains comportements peuvent justifier un divorce pour faute. Il faut les prouver, et ce n'est pas toujours la voie la plus simple.",
        "concerne": [
          "Votre conjoint a eu un comportement grave ou répété",
          "Vous avez des preuves (écrits, témoignages, certificats)",
          "Vous voulez que la faute soit reconnue"
        ],
        "loi": [
          {
            "texte": "Le divorce pour faute suppose des faits graves ou répétés, imputables au conjoint, qui rendent la vie commune intolérable.",
            "ref": "Code civil, art. 242"
          },
          {
            "texte": "Les faits se prouvent par tout moyen, sauf les preuves obtenues par violence ou par fraude.",
            "ref": "Code civil, art. 259 et 259-1"
          },
          {
            "texte": "Les enfants ne peuvent jamais témoigner sur les griefs invoqués par leurs parents.",
            "ref": "Code de procédure civile, art. 205"
          }
        ],
        "etapes": [
          {
            "titre": "Rassembler les preuves",
            "texte": "Messages, attestations de proches, certificats médicaux, mains courantes."
          },
          {
            "titre": "L'assignation",
            "texte": "Votre avocat saisit le juge aux affaires familiales."
          },
          {
            "titre": "Les mesures provisoires",
            "texte": "Le juge organise la vie pendant la procédure : logement, enfants, pension."
          },
          {
            "titre": "Le jugement",
            "texte": "Le juge dit si la faute est prouvée et prononce le divorce."
          }
        ],
        "duree": "Souvent 18 mois à 2 ans et demi.",
        "cout": "Taux horaire, avec une estimation écrite au départ. Aide juridictionnelle possible.",
        "faq": [
          {
            "q": "La faute change-t-elle la garde des enfants ?",
            "r": "Pas automatiquement. Le juge décide de la résidence selon l'intérêt de l'enfant, pas selon la faute."
          },
          {
            "q": "Peut-on obtenir des dommages et intérêts ?",
            "r": "Oui, si le divorce ou les faits vous ont causé un préjudice particulier."
          }
        ]
      },
      {
        "slug": "violences-conjugales",
        "titre": "Violences conjugales : se protéger vite",
        "menu": "Violences conjugales",
        "resume": "L'ordonnance de protection : éloigner le conjoint, garder le logement, en quelques jours.",
        "situation": "Vous subissez des violences, physiques ou psychologiques, de la part de votre conjoint, partenaire ou ex. Le juge aux affaires familiales peut vous protéger en urgence, même sans plainte déposée. En cas de danger immédiat, appelez le 17.",
        "concerne": [
          "Vous subissez des violences de votre conjoint, partenaire de PACS, concubin, ou d'un ex",
          "Vous ou vos enfants êtes en danger",
          "Vous voulez rester dans le logement et éloigner l'autre"
        ],
        "loi": [
          {
            "texte": "Le juge aux affaires familiales peut délivrer en urgence une ordonnance de protection quand des violences mettent en danger la victime ou ses enfants.",
            "ref": "Code civil, art. 515-9"
          },
          {
            "texte": "Le juge statue dans un délai de 6 jours à compter de la fixation de la date d'audience. Le dépôt d'une plainte n'est pas exigé.",
            "ref": "Code civil, art. 515-11"
          },
          {
            "texte": "Il peut notamment interdire tout contact, attribuer le logement à la victime et statuer sur les enfants et la pension. Les mesures valent 12 mois, prolongeables.",
            "ref": "Code civil, art. 515-11 et 515-12"
          }
        ],
        "etapes": [
          {
            "titre": "Se mettre à l'abri",
            "texte": "En cas de danger : le 17. Le 3919 écoute et oriente, gratuitement et anonymement."
          },
          {
            "titre": "Rassembler les preuves",
            "texte": "Certificats médicaux, photos, messages, attestations, main courante ou plainte."
          },
          {
            "titre": "La requête",
            "texte": "Votre avocat saisit le juge aux affaires familiales en urgence."
          },
          {
            "titre": "L'audience et l'ordonnance",
            "texte": "Le juge entend les deux parties et rend sa décision dans les 6 jours."
          }
        ],
        "duree": "Une décision en quelques jours.",
        "cout": "L'aide juridictionnelle peut être accordée en urgence, à titre provisoire. Sinon, forfait annoncé à l'avance.",
        "faq": [
          {
            "q": "Faut-il avoir porté plainte ?",
            "r": "Non. La plainte aide comme preuve, mais elle n'est pas obligatoire pour demander une ordonnance de protection."
          },
          {
            "q": "Mon adresse peut-elle rester secrète ?",
            "r": "Oui, le juge peut vous autoriser à dissimuler votre adresse."
          }
        ]
      },
      {
        "slug": "separation-sans-mariage",
        "titre": "Se séparer sans être marié",
        "menu": "Concubinage ou PACS",
        "resume": "Concubinage ou PACS : la rupture, le logement, les biens, les enfants.",
        "situation": "Pas de divorce à faire, mais des questions bien réelles : comment rompre un PACS, qui garde le logement, comment partager ce qui a été acheté ensemble, et comment s'organiser pour les enfants.",
        "concerne": [
          "Vous vivez en concubinage ou vous êtes pacsés",
          "Votre partenaire refuse de signer la dissolution du PACS",
          "Vous avez des enfants ou des biens en commun"
        ],
        "loi": [
          {
            "texte": "Le concubinage est une union de fait : aucune formalité n'est nécessaire pour y mettre fin.",
            "ref": "Code civil, art. 515-8"
          },
          {
            "texte": "Le PACS se dissout par déclaration conjointe ou par décision d'un seul partenaire, signifiée à l'autre par commissaire de justice.",
            "ref": "Code civil, art. 515-7"
          },
          {
            "texte": "Sauf convention contraire, chaque partenaire reste propriétaire des biens qu'il a acquis seul.",
            "ref": "Code civil, art. 515-5"
          },
          {
            "texte": "Pour les enfants, les règles sont les mêmes que pour des parents mariés : résidence, droit de visite, pension.",
            "ref": "Code civil, art. 373-2 et suivants"
          }
        ],
        "etapes": [
          {
            "titre": "La rupture",
            "texte": "Rien à faire en concubinage. Pour un PACS : déclaration conjointe en mairie ou chez le notaire, ou signification par commissaire de justice si un seul partenaire le décide."
          },
          {
            "titre": "Les enfants",
            "texte": "Une convention homologuée par le juge, ou une décision du juge en cas de désaccord."
          },
          {
            "titre": "Le logement",
            "texte": "Le titulaire du bail ou le propriétaire reste, sauf accord. Un bien acheté à deux est en indivision."
          },
          {
            "titre": "Les biens",
            "texte": "Chacun reprend ce qu'il prouve avoir payé. Le reste se partage, à l'amiable ou devant le juge."
          }
        ],
        "duree": "De quelques semaines à plusieurs mois selon les points à régler.",
        "cout": "Forfait pour une convention, taux horaire en cas de procédure. Aide juridictionnelle possible.",
        "faq": [
          {
            "q": "Faut-il un avocat pour rompre un PACS ?",
            "r": "Non pour la démarche elle-même. Oui, souvent, s'il y a un logement, des biens ou des enfants à organiser."
          },
          {
            "q": "Ai-je droit à une prestation compensatoire ?",
            "r": "Non, elle est réservée aux époux."
          }
        ]
      }
    ]
  },
  {
    "slug": "enfants",
    "court": "Enfants",
    "titre": "Les enfants",
    "tagline": "Résidence, droit de visite, déménagement : organiser la vie des enfants après la séparation.",
    "image": {
      "src": "/illustrations/famille-scene.webp",
      "petite": "/illustrations/famille-scene-800.webp",
      "w": 1400,
      "h": 1022
    },
    "attendu": null,
    "situations": [
      {
        "slug": "residence-des-enfants",
        "titre": "Où vivront les enfants ?",
        "menu": "Résidence des enfants",
        "resume": "Chez un parent ou en résidence alternée : comment on décide.",
        "situation": "Vous vous séparez et il faut décider où vivront les enfants : chez l'un des parents avec un droit de visite pour l'autre, ou en résidence alternée. Les parents peuvent se mettre d'accord ; à défaut, le juge tranche selon l'intérêt de l'enfant.",
        "concerne": [
          "Vous vous séparez, mariés ou non",
          "Vous voulez une résidence alternée, ou l'autre parent la refuse",
          "Une organisation existe mais ne fonctionne plus"
        ],
        "loi": [
          {
            "texte": "La résidence de l'enfant peut être fixée en alternance chez chacun des parents ou au domicile de l'un d'eux.",
            "ref": "Code civil, art. 373-2-9"
          },
          {
            "texte": "Le juge peut ordonner une résidence alternée à titre provisoire, pour une durée qu'il fixe, puis statuer définitivement.",
            "ref": "Code civil, art. 373-2-9"
          },
          {
            "texte": "Le juge prend notamment en compte les accords passés, les sentiments exprimés par l'enfant et l'aptitude de chaque parent à respecter les droits de l'autre.",
            "ref": "Code civil, art. 373-2-11"
          }
        ],
        "etapes": [
          {
            "titre": "Chercher un accord",
            "texte": "Si vous êtes d'accord, une convention peut être homologuée par le juge."
          },
          {
            "titre": "Saisir le juge",
            "texte": "Sinon, le juge aux affaires familiales est saisi par requête ou assignation."
          },
          {
            "titre": "L'audience",
            "texte": "Chaque parent présente sa proposition. Le juge peut ordonner une enquête sociale."
          },
          {
            "titre": "La décision",
            "texte": "Elle reste modifiable si la situation change."
          }
        ],
        "duree": "Quelques mois en moyenne à Toulouse, plus en cas d'enquête sociale.",
        "cout": "Forfait si accord, taux horaire si audience contestée. Aide juridictionnelle possible.",
        "faq": [
          {
            "q": "La résidence alternée est-elle automatique ?",
            "r": "Non. Elle est fréquente quand les parents habitent près l'un de l'autre et s'entendent, mais le juge décide au cas par cas."
          },
          {
            "q": "À partir de quel âge l'enfant choisit-il ?",
            "r": "Aucun âge n'est fixé. L'enfant capable de discernement peut être entendu, mais c'est le juge qui décide."
          },
          {
            "q": "Y a-t-il une pension en résidence alternée ?",
            "r": "Ça peut arriver, si les revenus des parents sont très différents."
          },
          {
            "q": "Qui touche les allocations familiales ?",
            "r": "Elles peuvent être partagées entre les deux parents."
          }
        ]
      },
      {
        "slug": "droit-de-visite-non-respecte",
        "titre": "Droit de visite non respecté",
        "menu": "Droit de visite non respecté",
        "resume": "L'autre parent ne présente pas l'enfant, ou ne vient jamais le chercher.",
        "situation": "Un jugement fixe vos jours avec l'enfant, mais l'autre parent ne le respecte pas. Il existe des recours, du rappel à l'ordre jusqu'à la plainte.",
        "concerne": [
          "L'autre parent refuse de vous remettre l'enfant",
          "Il ne vient pas chercher l'enfant aux dates prévues",
          "Vous êtes sans nouvelles de l'enfant"
        ],
        "loi": [
          {
            "texte": "Refuser de remettre un enfant à la personne qui a le droit de le réclamer est un délit, puni d'un an d'emprisonnement et 15 000 € d'amende.",
            "ref": "Code pénal, art. 227-5"
          },
          {
            "texte": "Le juge aux affaires familiales peut modifier ses décisions à tout moment à la demande d'un parent.",
            "ref": "Code civil, art. 373-2-13"
          }
        ],
        "etapes": [
          {
            "titre": "Garder une trace",
            "texte": "Messages, attestations, et main courante ou plainte à chaque refus."
          },
          {
            "titre": "Rappeler la règle",
            "texte": "Un courrier d'avocat suffit parfois à faire respecter le jugement."
          },
          {
            "titre": "Saisir le juge",
            "texte": "Pour faire constater les manquements et adapter les modalités."
          }
        ],
        "duree": "De quelques semaines à quelques mois.",
        "cout": "Forfait pour la mise en demeure, taux horaire en cas de procédure.",
        "faq": [
          {
            "q": "Puis-je arrêter de payer la pension ?",
            "r": "Non. Les deux obligations sont indépendantes : ne pas payer vous mettrait en tort."
          },
          {
            "q": "Et si c'est l'autre parent qui ne vient jamais ?",
            "r": "Ce n'est pas un délit, mais le juge peut revoir l'organisation et la pension."
          }
        ]
      },
      {
        "slug": "demenager-avec-les-enfants",
        "titre": "Déménager avec les enfants",
        "menu": "Déménager avec les enfants",
        "resume": "Prévenir l'autre parent, et ce que le juge peut décider.",
        "situation": "Vous voulez déménager loin, ou l'autre parent part avec les enfants. Un déménagement qui change l'organisation doit être annoncé à l'avance, et peut être tranché par le juge.",
        "concerne": [
          "Vous voulez déménager dans une autre ville",
          "L'autre parent veut partir avec les enfants",
          "Le déménagement a déjà eu lieu sans prévenir"
        ],
        "loi": [
          {
            "texte": "Tout changement de résidence d'un parent qui modifie l'exercice de l'autorité parentale doit être annoncé à l'autre, à l'avance et en temps utile.",
            "ref": "Code civil, art. 373-2"
          },
          {
            "texte": "En cas de désaccord, le juge statue selon l'intérêt de l'enfant et répartit les frais de déplacement.",
            "ref": "Code civil, art. 373-2"
          }
        ],
        "etapes": [
          {
            "titre": "Prévenir par écrit",
            "texte": "Annoncez le projet tôt, avec la date et la nouvelle adresse."
          },
          {
            "titre": "Proposer une organisation",
            "texte": "Vacances, week-ends, transports : chercher un accord."
          },
          {
            "titre": "Saisir le juge",
            "texte": "Si l'accord est impossible, avant le départ si possible."
          }
        ],
        "duree": "Quelques mois devant le juge ; en urgence, une procédure plus rapide existe.",
        "cout": "Taux horaire avec estimation écrite. Aide juridictionnelle possible.",
        "faq": [
          {
            "q": "Peut-on m'interdire de déménager ?",
            "r": "Non, mais le juge peut fixer la résidence des enfants chez l'autre parent."
          }
        ]
      },
      {
        "slug": "modifier-un-jugement",
        "titre": "Modifier un jugement",
        "menu": "Modifier un jugement",
        "resume": "Garde, visites ou pension : changer ce qui a été décidé quand la vie change.",
        "situation": "Un jugement sur les enfants n'est pas figé. Un nouveau travail, un déménagement, des revenus qui baissent : vous pouvez demander au juge de l'adapter.",
        "concerne": [
          "Vos revenus ou ceux de l'autre parent ont changé",
          "L'enfant a grandi et ses besoins aussi",
          "L'organisation actuelle ne fonctionne plus"
        ],
        "loi": [
          {
            "texte": "Le juge peut modifier ou compléter à tout moment les décisions relatives à l'autorité parentale, à la demande d'un parent.",
            "ref": "Code civil, art. 373-2-13"
          },
          {
            "texte": "La pension est fixée selon les ressources des parents et les besoins de l'enfant : un changement important justifie une révision.",
            "ref": "Code civil, art. 371-2"
          }
        ],
        "etapes": [
          {
            "titre": "Identifier le changement",
            "texte": "Ce qui est nouveau depuis le jugement, avec les justificatifs."
          },
          {
            "titre": "Chercher un accord",
            "texte": "Une convention peut être homologuée par le juge."
          },
          {
            "titre": "Saisir le juge",
            "texte": "À défaut, requête au juge aux affaires familiales."
          }
        ],
        "duree": "Quelques semaines à quelques mois.",
        "cout": "Forfait pour une modification simple. Aide juridictionnelle possible.",
        "faq": [
          {
            "q": "Faut-il un avocat ?",
            "r": "Non, ce n'est pas obligatoire, mais il aide à bien chiffrer et justifier la demande."
          }
        ]
      }
    ]
  },
  {
    "slug": "argent",
    "court": "Argent",
    "titre": "L'argent après la séparation",
    "tagline": "Pension, prestation compensatoire, logement, partage des biens.",
    "image": {
      "src": "/illustrations/famille-scene.webp",
      "petite": "/illustrations/famille-scene-800.webp",
      "w": 1400,
      "h": 1022
    },
    "attendu": null,
    "situations": [
      {
        "slug": "pension-alimentaire",
        "titre": "Calculer la pension alimentaire",
        "menu": "Calcul de la pension",
        "resume": "Les revenus, le nombre d'enfants, le mode de garde : ce qui compte vraiment.",
        "situation": "Après une séparation, le parent chez qui l'enfant ne vit pas (ou moins) verse en général une contribution à son entretien et à son éducation : c'est la pension alimentaire.",
        "concerne": [
          "Vous vous séparez et vous avez des enfants",
          "Vos revenus ou ceux de l'autre parent ont changé",
          "La pension n'est pas payée"
        ],
        "loi": [
          {
            "texte": "Chaque parent contribue à l'entretien et à l'éducation des enfants selon ses ressources, celles de l'autre parent et les besoins de l'enfant.",
            "ref": "Code civil, art. 371-2"
          },
          {
            "texte": "Après la séparation, cette contribution prend la forme d'une pension alimentaire versée à l'autre parent.",
            "ref": "Code civil, art. 373-2-2"
          }
        ],
        "etapes": [
          {
            "titre": "Le calcul",
            "texte": "On part de vos revenus, de vos charges et du mode de garde. Le ministère publie un barème indicatif."
          },
          {
            "titre": "L'accord ou le juge",
            "texte": "Le montant est fixé dans une convention ou par le juge aux affaires familiales."
          },
          {
            "titre": "Le versement",
            "texte": "Par défaut, la pension passe par la CAF (intermédiation financière), ce qui limite les impayés."
          },
          {
            "titre": "La révision",
            "texte": "Si les revenus ou les besoins changent, le montant peut être révisé."
          }
        ],
        "duree": "Quelques mois devant le juge, quelques semaines si accord.",
        "cout": "Forfait pour une fixation ou une révision simple. Aide juridictionnelle possible.",
        "faq": [
          {
            "q": "Le barème est-il obligatoire ?",
            "r": "Non, il est indicatif. Le juge s'en inspire souvent, mais il tient compte de votre situation réelle."
          },
          {
            "q": "Que faire si la pension n'est pas payée ?",
            "r": "La CAF peut récupérer les sommes et verser une allocation en attendant. D'autres recours existent, dont la saisie sur salaire."
          }
        ]
      },
      {
        "slug": "pension-impayee",
        "titre": "Pension alimentaire impayée",
        "menu": "Pension impayée",
        "resume": "La CAF, la saisie sur salaire, la plainte : les recours qui marchent.",
        "situation": "La pension fixée par le juge ou la convention n'est pas payée, ou seulement en partie. Plusieurs recours existent, et certains sont rapides.",
        "concerne": [
          "La pension n'est plus versée",
          "Elle est payée en retard ou en partie",
          "L'autre parent a disparu"
        ],
        "loi": [
          {
            "texte": "Ne pas payer une pension pendant plus de deux mois est un délit (abandon de famille), puni de 2 ans d'emprisonnement et 15 000 € d'amende.",
            "ref": "Code pénal, art. 227-3"
          },
          {
            "texte": "La CAF peut verser la pension et la récupérer auprès du parent débiteur (intermédiation financière).",
            "ref": "Code de la sécurité sociale, art. L582-1"
          }
        ],
        "etapes": [
          {
            "titre": "Prévenir la CAF",
            "texte": "Elle peut récupérer les sommes et verser l'allocation de soutien familial en attendant."
          },
          {
            "titre": "Le paiement direct",
            "texte": "Un commissaire de justice fait prélever la pension directement sur le salaire."
          },
          {
            "titre": "La plainte",
            "texte": "Pour abandon de famille, si les impayés durent."
          }
        ],
        "duree": "Quelques semaines pour un paiement direct.",
        "cout": "Forfait. Aide juridictionnelle possible.",
        "faq": [
          {
            "q": "Peut-on récupérer les mois passés ?",
            "r": "Oui, en général sur les 5 dernières années."
          }
        ]
      },
      {
        "slug": "prestation-compensatoire",
        "titre": "La prestation compensatoire, c'est quoi ?",
        "menu": "Prestation compensatoire",
        "resume": "Une somme pour compenser l'écart de niveau de vie créé par le divorce.",
        "situation": "Le divorce peut créer un déséquilibre entre les époux, par exemple quand l'un a réduit son activité pour la famille. La prestation compensatoire sert à compenser cet écart.",
        "concerne": [
          "Vous divorcez (elle n'existe pas pour les concubins ou les pacsés)",
          "Vos revenus sont très différents de ceux de votre conjoint",
          "Vous avez mis votre carrière entre parenthèses"
        ],
        "loi": [
          {
            "texte": "L'un des époux peut être tenu de verser à l'autre une prestation pour compenser la disparité créée par la rupture du mariage.",
            "ref": "Code civil, art. 270"
          },
          {
            "texte": "Le juge tient compte notamment de la durée du mariage, de l'âge, de la santé, de la situation professionnelle et du patrimoine.",
            "ref": "Code civil, art. 271"
          },
          {
            "texte": "Elle prend en principe la forme d'un capital, qui peut être versé en plusieurs fois sur 8 ans au maximum.",
            "ref": "Code civil, art. 274 et 275"
          }
        ],
        "etapes": [
          {
            "titre": "L'évaluation",
            "texte": "On compare les situations des deux époux aujourd'hui et dans les années à venir."
          },
          {
            "titre": "La proposition",
            "texte": "On chiffre une demande, ou on évalue celle de l'autre partie."
          },
          {
            "titre": "L'accord ou le juge",
            "texte": "Le montant est fixé dans la convention de divorce ou par le juge."
          }
        ],
        "duree": "Elle se règle dans le cadre du divorce.",
        "cout": "Compris dans le forfait ou le taux horaire du divorce.",
        "faq": [
          {
            "q": "Existe-t-il un barème ?",
            "r": "Non. Plusieurs méthodes de calcul existent, mais le montant dépend de chaque situation."
          },
          {
            "q": "Peut-on la verser avec un bien ?",
            "r": "Oui, par exemple en attribuant la part d'un bien immobilier."
          }
        ]
      },
      {
        "slug": "qui-garde-le-logement",
        "titre": "Qui garde le logement ?",
        "menu": "Le logement",
        "resume": "Locataires ou propriétaires, mariés ou non : qui reste, et à quelles conditions.",
        "situation": "Pendant la séparation, il faut décider qui reste dans le logement familial. La réponse dépend de votre situation : mariés ou non, locataires ou propriétaires.",
        "concerne": [
          "Vous vivez encore ensemble et vous vous séparez",
          "Le logement est loué à vos deux noms",
          "Vous êtes propriétaires ensemble"
        ],
        "loi": [
          {
            "texte": "Pendant le divorce, le juge peut attribuer la jouissance du logement à l'un des époux, gratuitement ou contre une indemnité.",
            "ref": "Code civil, art. 255"
          },
          {
            "texte": "Le bail du logement familial appartient aux deux époux, même s'il n'a été signé que par l'un d'eux.",
            "ref": "Code civil, art. 1751"
          }
        ],
        "etapes": [
          {
            "titre": "Faire le point",
            "texte": "Bail, titre de propriété, crédit en cours, qui paie quoi."
          },
          {
            "titre": "Chercher un accord",
            "texte": "Qui reste, qui rembourse le crédit, à quel prix racheter la part de l'autre."
          },
          {
            "titre": "Le juge",
            "texte": "À défaut, il décide pendant la procédure puis au moment du divorce."
          }
        ],
        "duree": "Décidé dès la première audience en cas de divorce.",
        "cout": "Compris dans le divorce ou forfait selon le cas.",
        "faq": [
          {
            "q": "Puis-je partir du logement ?",
            "r": "Oui, mais parlez-en avant : partir sans organisation peut compliquer la suite, surtout avec des enfants."
          }
        ]
      },
      {
        "slug": "partager-les-biens",
        "titre": "Partager les biens",
        "menu": "Partage des biens",
        "resume": "Communauté, indivision, notaire : comment se fait le partage.",
        "situation": "La séparation oblige à partager ce que vous possédez : maison, comptes, voiture, dettes. Les règles dépendent de votre régime matrimonial ou de votre situation.",
        "concerne": [
          "Vous divorcez et vous avez des biens en commun",
          "Vous êtes propriétaires d'un bien à deux",
          "Vous n'êtes pas d'accord sur le partage"
        ],
        "loi": [
          {
            "texte": "Sans contrat de mariage, les biens acquis pendant le mariage sont communs.",
            "ref": "Code civil, art. 1401"
          },
          {
            "texte": "À défaut d'accord, le juge du divorce peut statuer sur la liquidation et le partage.",
            "ref": "Code civil, art. 267"
          }
        ],
        "etapes": [
          {
            "titre": "L'inventaire",
            "texte": "Lister les biens, les dettes et qui a payé quoi."
          },
          {
            "titre": "Le notaire",
            "texte": "Obligatoire s'il y a un bien immobilier."
          },
          {
            "titre": "L'accord ou le juge",
            "texte": "Partage amiable, sinon partage judiciaire."
          }
        ],
        "duree": "Quelques mois à plusieurs années selon les biens et l'entente.",
        "cout": "Taux horaire avec estimation écrite. Frais de notaire en plus.",
        "faq": [
          {
            "q": "Que deviennent les dettes ?",
            "r": "Les dettes communes se partagent aussi. La banque peut réclamer le crédit à chacun des emprunteurs."
          }
        ]
      }
    ]
  },
  {
    "slug": "licenciement",
    "court": "Licenciement",
    "titre": "Licenciement et départ",
    "tagline": "Entretien préalable, licenciement, rupture conventionnelle, démission.",
    "image": {
      "src": "/illustrations/travail.webp",
      "petite": "/illustrations/travail-800.webp",
      "w": 1400,
      "h": 1141
    },
    "attendu": null,
    "situations": [
      {
        "slug": "entretien-prealable",
        "titre": "Je suis convoqué à un entretien préalable",
        "menu": "Entretien préalable",
        "resume": "Ce qui va se passer, vos droits, et comment vous préparer.",
        "situation": "Vous avez reçu une lettre de convocation à un entretien préalable. C'est l'étape obligatoire avant une sanction ou un licenciement. Ce que vous direz peut compter.",
        "concerne": [
          "Vous avez reçu une convocation par courrier",
          "L'entretien a lieu dans les prochains jours",
          "Vous ne savez pas ce qu'on vous reproche"
        ],
        "loi": [
          {
            "texte": "La convocation indique l'objet, la date, l'heure et le lieu de l'entretien. Il a lieu au moins 5 jours ouvrables après sa réception.",
            "ref": "Code du travail, art. L1232-2"
          },
          {
            "texte": "Vous pouvez vous faire assister par un salarié de l'entreprise, ou par un conseiller du salarié s'il n'y a pas de représentants du personnel.",
            "ref": "Code du travail, art. L1232-4"
          },
          {
            "texte": "La lettre de licenciement ne peut pas être envoyée moins de 2 jours ouvrables après l'entretien.",
            "ref": "Code du travail, art. L1232-6"
          }
        ],
        "etapes": [
          {
            "titre": "Préparer",
            "texte": "Relire votre contrat, vos évaluations, les échanges récents. Noter les faits."
          },
          {
            "titre": "Se faire assister",
            "texte": "La personne qui vous accompagne peut prendre des notes."
          },
          {
            "titre": "Pendant l'entretien",
            "texte": "Écouter les reproches, répondre calmement, ne rien signer."
          },
          {
            "titre": "Après",
            "texte": "Attendre la lettre et consulter avant d'agir."
          }
        ],
        "duree": "L'entretien, puis 2 jours ouvrables minimum avant toute décision.",
        "cout": "Une consultation avant l'entretien suffit souvent.",
        "faq": [
          {
            "q": "Suis-je obligé d'y aller ?",
            "r": "Non. Mais c'est souvent votre seule occasion de donner votre version avant la décision."
          },
          {
            "q": "Puis-je venir avec mon avocat ?",
            "r": "Non, l'avocat ne peut pas assister à l'entretien. Il vous prépare avant."
          }
        ]
      },
      {
        "slug": "licenciement",
        "titre": "Contester un licenciement",
        "menu": "Contester un licenciement",
        "resume": "Le motif, la procédure, les indemnités. Et le délai de 12 mois.",
        "situation": "Vous venez de recevoir votre lettre de licenciement, ou une convocation à un entretien préalable. Un licenciement doit reposer sur un motif réel et sérieux et suivre une procédure précise.",
        "concerne": [
          "Vous avez reçu une convocation à un entretien préalable",
          "Vous avez reçu votre lettre de licenciement",
          "Le motif vous semble faux ou exagéré"
        ],
        "loi": [
          {
            "texte": "L'entretien préalable ne peut pas avoir lieu moins de 5 jours ouvrables après la convocation.",
            "ref": "Code du travail, art. L1232-2"
          },
          {
            "texte": "Le licenciement doit être justifié par une cause réelle et sérieuse.",
            "ref": "Code du travail, art. L1232-1"
          },
          {
            "texte": "Après 8 mois d'ancienneté, le salarié a droit à une indemnité légale de licenciement, sauf faute grave.",
            "ref": "Code du travail, art. L1234-9"
          },
          {
            "texte": "La contestation d'un licenciement se prescrit par 12 mois à compter de sa notification.",
            "ref": "Code du travail, art. L1471-1"
          }
        ],
        "etapes": [
          {
            "titre": "L'entretien préalable",
            "texte": "Vous pouvez vous faire assister par un salarié de l'entreprise ou un conseiller du salarié."
          },
          {
            "titre": "La lettre",
            "texte": "Elle fixe les motifs. Vous pouvez demander des précisions dans les 15 jours."
          },
          {
            "titre": "L'analyse",
            "texte": "On vérifie le motif, la procédure et le calcul de vos indemnités."
          },
          {
            "titre": "La contestation",
            "texte": "Négociation avec l'employeur, puis conseil de prud'hommes si besoin."
          }
        ],
        "duree": "Une négociation peut aboutir en quelques semaines. Aux prud'hommes, comptez souvent plus d'un an.",
        "cout": "Taux horaire ou forfait, éventuellement avec un honoraire complémentaire de résultat prévu par écrit. Aide juridictionnelle possible.",
        "faq": [
          {
            "q": "Combien puis-je obtenir ?",
            "r": "Les dommages et intérêts sont encadrés par un barème selon votre ancienneté (art. L1235-3). Je vous donne une fourchette après avoir vu votre dossier."
          },
          {
            "q": "Puis-je toucher le chômage ?",
            "r": "Oui, même en cas de faute grave, si vous remplissez les conditions de France Travail."
          }
        ]
      },
      {
        "slug": "faute-grave",
        "titre": "Licenciement pour faute grave",
        "menu": "Faute grave",
        "resume": "Pas de préavis ni d'indemnité : ce qui reste dû, et comment contester.",
        "situation": "L'employeur vous reproche une faute grave, souvent avec une mise à pied immédiate. Les conséquences sont lourdes, mais la faute grave doit être prouvée par l'employeur.",
        "concerne": [
          "Vous êtes mis à pied à titre conservatoire",
          "Votre lettre parle de faute grave",
          "Les faits reprochés sont anciens ou faux"
        ],
        "loi": [
          {
            "texte": "La faute grave prive du préavis et de l'indemnité de licenciement.",
            "ref": "Code du travail, art. L1234-1 et L1234-9"
          },
          {
            "texte": "L'employeur a 2 mois à partir du moment où il connaît les faits pour engager la procédure.",
            "ref": "Code du travail, art. L1332-4"
          }
        ],
        "etapes": [
          {
            "titre": "Vérifier les dates",
            "texte": "Faits, connaissance par l'employeur, convocation : le délai de 2 mois est souvent décisif."
          },
          {
            "titre": "Vérifier les preuves",
            "texte": "C'est à l'employeur de prouver la faute grave."
          },
          {
            "titre": "Contester",
            "texte": "Négociation, puis prud'hommes si besoin, dans les 12 mois."
          }
        ],
        "duree": "Négociation en quelques semaines, plus d'un an aux prud'hommes.",
        "cout": "Taux horaire ou forfait, avec convention écrite. Aide juridictionnelle possible.",
        "faq": [
          {
            "q": "Ai-je droit au chômage ?",
            "r": "Oui, si vous remplissez les conditions de France Travail."
          },
          {
            "q": "Mes congés payés sont-ils perdus ?",
            "r": "Non, l'indemnité de congés payés reste due."
          }
        ]
      },
      {
        "slug": "rupture-conventionnelle",
        "titre": "Rupture conventionnelle : à vérifier avant de signer",
        "menu": "Rupture conventionnelle",
        "resume": "L'indemnité minimum, le délai pour changer d'avis, le chômage.",
        "situation": "Votre employeur vous propose une rupture conventionnelle, ou vous voulez la demander. C'est une rupture d'un commun accord : rien ne vous oblige à signer, et tout se négocie.",
        "concerne": [
          "On vous propose une rupture conventionnelle",
          "Vous voulez partir et toucher le chômage",
          "Vous avez déjà signé et vous hésitez"
        ],
        "loi": [
          {
            "texte": "L'employeur et le salarié peuvent convenir ensemble de la rupture du contrat de travail à durée indéterminée.",
            "ref": "Code du travail, art. L1237-11"
          },
          {
            "texte": "Après la signature, chacun dispose de 15 jours calendaires pour se rétracter.",
            "ref": "Code du travail, art. L1237-13"
          },
          {
            "texte": "L'indemnité ne peut pas être inférieure à l'indemnité légale de licenciement.",
            "ref": "Code du travail, art. L1237-13"
          },
          {
            "texte": "La convention doit être homologuée par l'administration, qui dispose de 15 jours ouvrables.",
            "ref": "Code du travail, art. L1237-14"
          }
        ],
        "etapes": [
          {
            "titre": "Un ou plusieurs entretiens",
            "texte": "Vous pouvez vous faire assister. C'est le moment de négocier l'indemnité et la date de départ."
          },
          {
            "titre": "La signature",
            "texte": "Le formulaire est signé par les deux parties."
          },
          {
            "titre": "15 jours pour changer d'avis",
            "texte": "Une simple lettre suffit pour se rétracter."
          },
          {
            "titre": "L'homologation",
            "texte": "Sans réponse de l'administration dans les 15 jours ouvrables, la rupture est homologuée."
          }
        ],
        "duree": "Environ 1 mois et demi entre le premier entretien et la fin du contrat.",
        "cout": "Forfait pour vérifier ou négocier la convention.",
        "faq": [
          {
            "q": "Ai-je droit au chômage ?",
            "r": "Oui, dans les conditions habituelles de France Travail, contrairement à une démission."
          },
          {
            "q": "Puis-je la contester après ?",
            "r": "Oui, dans les 12 mois après l'homologation, par exemple si votre consentement a été forcé."
          }
        ]
      },
      {
        "slug": "demission",
        "titre": "Démissionner",
        "menu": "Démission",
        "resume": "Préavis, chômage, abandon de poste : éviter les mauvaises surprises.",
        "situation": "Vous voulez quitter votre emploi. La démission est simple, mais elle a des conséquences : préavis, et en principe pas de chômage. D'autres solutions existent parfois.",
        "concerne": [
          "Vous voulez quitter votre poste",
          "Vous hésitez entre démission et rupture conventionnelle",
          "Votre employeur a des torts graves envers vous"
        ],
        "loi": [
          {
            "texte": "Le contrat à durée indéterminée peut être rompu à l'initiative du salarié.",
            "ref": "Code du travail, art. L1237-1"
          },
          {
            "texte": "Un abandon de poste volontaire, après mise en demeure, est présumé être une démission.",
            "ref": "Code du travail, art. L1237-1-1"
          }
        ],
        "etapes": [
          {
            "titre": "Vérifier les options",
            "texte": "Rupture conventionnelle, prise d'acte ou résiliation judiciaire si l'employeur a commis des manquements graves."
          },
          {
            "titre": "Écrire",
            "texte": "Une lettre claire, datée, remise en main propre ou en recommandé."
          },
          {
            "titre": "Le préavis",
            "texte": "Sa durée dépend de votre convention collective. Il peut être dispensé d'un commun accord."
          }
        ],
        "duree": "La durée du préavis, souvent 1 à 3 mois.",
        "cout": "Une consultation suffit souvent.",
        "faq": [
          {
            "q": "Ai-je droit au chômage ?",
            "r": "En principe non, sauf démission dite légitime (suivi de conjoint, par exemple) ou projet de reconversion validé."
          }
        ]
      }
    ]
  },
  {
    "slug": "travail",
    "court": "Travail",
    "titre": "Problèmes au travail",
    "tagline": "Harcèlement, heures et salaires impayés, accident, prud'hommes.",
    "image": {
      "src": "/illustrations/travail.webp",
      "petite": "/illustrations/travail-800.webp",
      "w": 1400,
      "h": 1141
    },
    "attendu": null,
    "situations": [
      {
        "slug": "harcelement-au-travail",
        "titre": "Harcèlement au travail",
        "menu": "Harcèlement",
        "resume": "Comment le reconnaître, garder des preuves et se protéger.",
        "situation": "Des remarques répétées, une mise à l'écart, des tâches humiliantes, une pression constante. Quand cela dégrade votre santé ou vos conditions de travail, il peut s'agir de harcèlement moral.",
        "concerne": [
          "Vous subissez des agissements répétés au travail",
          "Votre santé en souffre (arrêt maladie, anxiété)",
          "Vous avez alerté et rien ne bouge"
        ],
        "loi": [
          {
            "texte": "Aucun salarié ne doit subir des agissements répétés de harcèlement moral qui dégradent ses conditions de travail.",
            "ref": "Code du travail, art. L1152-1"
          },
          {
            "texte": "Le salarié présente des éléments qui laissent supposer un harcèlement ; c'est ensuite à l'employeur de prouver le contraire.",
            "ref": "Code du travail, art. L1154-1"
          },
          {
            "texte": "L'employeur doit prendre les mesures nécessaires pour assurer la sécurité et protéger la santé des salariés.",
            "ref": "Code du travail, art. L4121-1"
          }
        ],
        "etapes": [
          {
            "titre": "Garder des traces",
            "texte": "Mails, messages, notes datées, témoignages, certificats médicaux."
          },
          {
            "titre": "Alerter",
            "texte": "Par écrit : employeur, représentants du personnel, médecin du travail."
          },
          {
            "titre": "Se protéger",
            "texte": "Arrêt maladie si besoin, inspection du travail, et conseil d'un avocat."
          },
          {
            "titre": "Agir",
            "texte": "Demande de dommages et intérêts, voire rupture du contrat aux torts de l'employeur."
          }
        ],
        "duree": "Variable : de la négociation rapide à une procédure prud'homale de plus d'un an.",
        "cout": "Taux horaire avec estimation écrite. Aide juridictionnelle possible.",
        "faq": [
          {
            "q": "Puis-je enregistrer mon employeur ?",
            "r": "Un enregistrement à l'insu de l'autre peut, sous conditions, être admis comme preuve. Parlons-en avant."
          }
        ]
      },
      {
        "slug": "heures-supplementaires",
        "titre": "Heures supplémentaires impayées",
        "menu": "Heures sup impayées",
        "resume": "Ce qu'il faut garder, comment calculer, jusqu'à quand réclamer.",
        "situation": "Vous restez régulièrement plus tard, vous travaillez le week-end, et votre bulletin de paie ne bouge pas. Les heures au-delà de 35 h par semaine doivent être payées ou récupérées.",
        "concerne": [
          "Vous travaillez plus de 35 h par semaine",
          "Vos heures supplémentaires n'apparaissent pas sur vos bulletins",
          "Vous quittez l'entreprise et voulez être payé de ces heures"
        ],
        "loi": [
          {
            "texte": "Les heures au-delà de la durée légale ouvrent droit à une majoration de salaire de 25 % pour les 8 premières, puis 50 %, sauf accord prévoyant un autre taux (10 % minimum).",
            "ref": "Code du travail, art. L3121-33 et L3121-36"
          },
          {
            "texte": "En cas de litige, le salarié présente des éléments précis sur ses horaires, et l'employeur doit y répondre avec ses propres éléments.",
            "ref": "Code du travail, art. L3171-4"
          },
          {
            "texte": "Les salaires peuvent être réclamés sur les 3 dernières années.",
            "ref": "Code du travail, art. L3245-1"
          }
        ],
        "etapes": [
          {
            "titre": "Reconstituer les horaires",
            "texte": "Agenda, mails envoyés tard, badges, témoignages : tout ce qui date vos journées."
          },
          {
            "titre": "Calculer",
            "texte": "On chiffre les heures et les majorations, semaine par semaine."
          },
          {
            "titre": "Réclamer",
            "texte": "Courrier à l'employeur, puis conseil de prud'hommes si besoin."
          }
        ],
        "duree": "Quelques semaines si l'employeur paie, plus d'un an en cas de procédure.",
        "cout": "Forfait pour le calcul et la mise en demeure, taux horaire ensuite.",
        "faq": [
          {
            "q": "Je suis cadre au forfait jours, ça s'applique ?",
            "r": "Pas les heures supplémentaires classiques, mais le forfait jours doit respecter des règles strictes. S'il est irrégulier, les heures peuvent être réclamées."
          }
        ]
      },
      {
        "slug": "salaire-impaye",
        "titre": "Salaire ou primes non versés",
        "menu": "Salaire impayé",
        "resume": "Le salaire n'arrive pas, une prime promise manque : comment récupérer l'argent.",
        "situation": "Votre salaire est en retard, incomplet, ou une prime prévue n'a pas été payée. Le salaire est dû : il existe des procédures rapides pour l'obtenir.",
        "concerne": [
          "Votre salaire n'a pas été versé ou est incomplet",
          "Une prime prévue au contrat ou par la convention manque",
          "Votre employeur est en difficulté financière"
        ],
        "loi": [
          {
            "texte": "Les salaires peuvent être réclamés sur les 3 dernières années.",
            "ref": "Code du travail, art. L3245-1"
          },
          {
            "texte": "En référé, le conseil de prud'hommes peut accorder rapidement une provision quand la somme n'est pas sérieusement contestable.",
            "ref": "Code du travail, art. R1455-7"
          }
        ],
        "etapes": [
          {
            "titre": "Réclamer par écrit",
            "texte": "Un courrier ou une mise en demeure, avec le détail des sommes."
          },
          {
            "titre": "Le référé",
            "texte": "Une procédure rapide devant les prud'hommes pour les sommes évidentes."
          },
          {
            "titre": "Si l'entreprise est en faillite",
            "texte": "Une assurance (l'AGS) garantit le paiement des salaires."
          }
        ],
        "duree": "Quelques semaines en référé.",
        "cout": "Forfait pour la mise en demeure et le référé.",
        "faq": [
          {
            "q": "Puis-je arrêter de travailler si je ne suis pas payé ?",
            "r": "Pas sans risque. Des non-paiements répétés peuvent justifier une rupture aux torts de l'employeur, mais il faut en parler avant."
          }
        ]
      },
      {
        "slug": "accident-du-travail",
        "titre": "Accident du travail",
        "menu": "Accident du travail",
        "resume": "Déclarer, être indemnisé, et protégé contre le licenciement.",
        "situation": "Vous vous êtes blessé au travail ou sur le trajet. Il faut le déclarer vite pour être bien indemnisé. Votre emploi est aussi protégé pendant l'arrêt.",
        "concerne": [
          "Vous avez eu un accident sur le lieu ou le temps de travail",
          "Ou sur le trajet domicile-travail",
          "Votre employeur refuse de le déclarer"
        ],
        "loi": [
          {
            "texte": "Est présumé accident du travail celui survenu par le fait ou à l'occasion du travail.",
            "ref": "Code de la sécurité sociale, art. L411-1"
          },
          {
            "texte": "Pendant l'arrêt dû à un accident du travail, l'employeur ne peut vous licencier que pour faute grave ou impossibilité de maintenir le contrat sans lien avec l'accident.",
            "ref": "Code du travail, art. L1226-9"
          },
          {
            "texte": "Si l'employeur a commis une faute inexcusable, l'indemnisation est majorée.",
            "ref": "Code de la sécurité sociale, art. L452-1"
          }
        ],
        "etapes": [
          {
            "titre": "Prévenir l'employeur",
            "texte": "Dans les 24 heures, sauf impossibilité."
          },
          {
            "titre": "Le certificat médical",
            "texte": "Votre médecin le remplit et l'envoie à la CPAM."
          },
          {
            "titre": "La déclaration",
            "texte": "L'employeur doit déclarer l'accident à la CPAM. S'il refuse, vous pouvez le faire vous-même."
          },
          {
            "titre": "La reconnaissance",
            "texte": "La CPAM décide. Sa décision peut être contestée."
          }
        ],
        "duree": "Quelques semaines pour la reconnaissance ; plus en cas de contestation.",
        "cout": "Taux horaire avec estimation écrite. Votre protection juridique peut intervenir.",
        "faq": [
          {
            "q": "Et si la CPAM refuse ?",
            "r": "Vous pouvez contester, d'abord devant une commission, puis devant le tribunal judiciaire."
          }
        ]
      },
      {
        "slug": "arret-maladie-inaptitude",
        "titre": "Arrêt maladie, inaptitude et licenciement",
        "menu": "Maladie et inaptitude",
        "resume": "Peut-on vous licencier pendant un arrêt ? Et après un avis d'inaptitude ?",
        "situation": "Vous êtes en arrêt maladie, ou le médecin du travail vous a déclaré inapte à votre poste. L'employeur doit respecter des règles précises : on ne peut pas licencier quelqu'un parce qu'il est malade, et l'inaptitude ouvre des obligations de reclassement.",
        "concerne": [
          "Vous êtes en arrêt maladie long ou répété",
          "Le médecin du travail vous a déclaré inapte",
          "Votre employeur vous parle de licenciement"
        ],
        "loi": [
          {
            "texte": "Aucun salarié ne peut être licencié en raison de son état de santé.",
            "ref": "Code du travail, art. L1132-1"
          },
          {
            "texte": "Après un avis d'inaptitude, l'employeur doit vous proposer un autre emploi adapté, sauf dispense du médecin du travail.",
            "ref": "Code du travail, art. L1226-2 et L1226-10"
          },
          {
            "texte": "Si vous n'êtes ni reclassé ni licencié un mois après l'avis, l'employeur doit reprendre le paiement de votre salaire.",
            "ref": "Code du travail, art. L1226-4 et L1226-11"
          },
          {
            "texte": "Si l'inaptitude vient d'un accident du travail ou d'une maladie professionnelle, l'indemnité de licenciement est doublée.",
            "ref": "Code du travail, art. L1226-14"
          }
        ],
        "etapes": [
          {
            "titre": "La visite de reprise",
            "texte": "Après un arrêt long, une visite chez le médecin du travail est obligatoire."
          },
          {
            "titre": "L'avis d'inaptitude",
            "texte": "Il peut être contesté dans les 15 jours devant le conseil de prud'hommes."
          },
          {
            "titre": "Le reclassement",
            "texte": "L'employeur cherche et vous propose un poste adapté, par écrit."
          },
          {
            "titre": "Le licenciement",
            "texte": "S'il intervient, on vérifie le reclassement, le motif et le calcul des indemnités."
          }
        ],
        "duree": "Un mois entre l'avis et la reprise du salaire ; plus d'un an en cas de procédure.",
        "cout": "Consultation, puis forfait ou taux horaire. Aide juridictionnelle possible.",
        "faq": [
          {
            "q": "Peut-on me licencier pendant mon arrêt maladie ?",
            "r": "Pas à cause de la maladie. Un licenciement reste possible pour un autre motif, ou si des absences longues désorganisent l'entreprise et imposent de vous remplacer définitivement."
          },
          {
            "q": "Ai-je droit au chômage après un licenciement pour inaptitude ?",
            "r": "Oui, dans les conditions habituelles de France Travail."
          }
        ]
      },
      {
        "slug": "saisir-les-prudhommes",
        "titre": "Aller aux prud'hommes",
        "menu": "Les prud'hommes",
        "resume": "Qui saisir à Toulouse, comment, et combien de temps ça prend.",
        "situation": "Votre employeur refuse de payer, de reconnaître un licenciement abusif ou de régler un litige. Le conseil de prud'hommes est le tribunal des conflits entre salariés et employeurs.",
        "concerne": [
          "Un litige avec votre employeur ou ancien employeur",
          "Aucun accord n'a été trouvé à l'amiable",
          "Vous êtes encore dans les délais pour agir"
        ],
        "loi": [
          {
            "texte": "Le conseil de prud'hommes règle les différends nés à l'occasion d'un contrat de travail.",
            "ref": "Code du travail, art. L1411-1"
          },
          {
            "texte": "L'affaire passe d'abord devant le bureau de conciliation et d'orientation, qui cherche un accord.",
            "ref": "Code du travail, art. L1454-1"
          }
        ],
        "etapes": [
          {
            "titre": "La requête",
            "texte": "Elle expose vos demandes et vos pièces. Elle est déposée au greffe du conseil de prud'hommes."
          },
          {
            "titre": "La conciliation",
            "texte": "Une première audience pour tenter un accord. Beaucoup de dossiers s'arrêtent là."
          },
          {
            "titre": "Le jugement",
            "texte": "À défaut d'accord, l'affaire est plaidée devant le bureau de jugement."
          },
          {
            "titre": "L'appel",
            "texte": "Possible devant la cour d'appel de Toulouse dans un délai d'un mois."
          }
        ],
        "duree": "Souvent 12 à 18 mois jusqu'au jugement.",
        "cout": "Taux horaire ou forfait par étape, avec estimation écrite. Aide juridictionnelle possible.",
        "faq": [
          {
            "q": "Faut-il payer pour saisir les prud'hommes ?",
            "r": "Non, la saisine est gratuite. Seuls les honoraires de l'avocat sont à prévoir."
          }
        ]
      }
    ]
  }
];

export function trouverCategorie(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}
