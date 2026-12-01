# Cabinet Fauxmier — site démo

Site de démonstration d'une avocate fictive à Toulouse (droit de la famille, droit du travail côté salariés).
Next.js (App Router) + TypeScript + CSS Modules, sans framework CSS. Export statique (`out/`), prêt pour Netlify.

## Lancer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # génère out/
```

## Où sont les choses

- `data/cabinet.ts` : coordonnées, menus de la navbar, liens du footer, `SITE_URL` (à remplacer après la mise en ligne).
- `data/fiches.ts` : les 5 catégories et 25 situations (pages `/[domaine]/` et `/[domaine]/[fiche]/`).
- `data/honoraires.ts` : grille de tarifs.
- `data/accueil.ts` : horaires et accès.
- `components/` : un composant par bloc (Header, Hero, Accueil, Gabarit des pages intérieures, formulaire, réservation…).
- `public/illustrations/` : dessins au crayon (WebP transparents, versions 800 px pour mobile).

Les fichiers `data/` sont le futur contenu Sanity.

## Démo

- Le formulaire valide les champs mais n'envoie rien.
- La réservation en ligne est une maquette (en vrai : Cal.com, paiement au nom du cabinet).
- Le cabinet, l'avocate et les coordonnées sont fictifs.
