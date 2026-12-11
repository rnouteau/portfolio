# Portfolio — Robin Nouteau

Site personnel bilingue (FR / EN) qui présente mes projets et mes expériences d'ingénieur IA / vision par ordinateur.

**Stack** : React 19 · TypeScript (strict) · Vite · Tailwind CSS v4 · React Router · react-i18next · Motion · Vitest · Playwright · GitHub Actions · Netlify

## Lancer le projet

```bash
npm install
npm run dev          # http://localhost:5173
```

| Commande                | Rôle                                                     |
| ----------------------- | -------------------------------------------------------- |
| `npm run build`         | Vérifie les types puis construit le site dans `dist/`    |
| `npm run preview`       | Sert le build localement                                 |
| `npm run lint`          | oxlint (règles React, TypeScript), échoue sur un warning |
| `npm run format`        | Formate le code avec Prettier                            |
| `npm run typecheck`     | Vérification TypeScript                                  |
| `npm test`              | Tests unitaires et d'intégration (Vitest)                |
| `npm run test:coverage` | Idem avec rapport de couverture dans `coverage/`         |
| `npm run test:e2e`      | Tests de bout en bout (Playwright) sur le build          |

Un hook Git (husky + lint-staged) lint et formate les fichiers modifiés à chaque commit.

## v3 · carte fantasy (en cours, branche `v3`)

La v3 remplace l'accueil par une carte fantasy originale (aucun élément de Riot Games) : un aigle guide le visiteur du monde vers les territoires « Projets » et « Expériences », puis vers chaque lieu. La vue classique reste disponible.

Les cartes sont générées par un script de rendu procédural (relief, biomes, bâtiments en SVG), puis exportées en couches dans `public/maps/` :

| Fichier                             | Contenu                                                         |
| ----------------------------------- | --------------------------------------------------------------- |
| `<carte>.webp`, `<carte>-1280.webp` | Fond de carte (relief, eau, bâtiments), en 2560 et 1280 px      |
| `<carte>-trees-{a,b}[-1280].webp`   | Deux calques d'arbres transparents, animés en léger balancement |
| `<carte>-life.svg`                  | Éléments vivants (bateaux, fumées, drapeaux, moulins, vagues)   |

`<carte>` vaut `world`, `projets` ou `experiences`. Les deux cartes de territoire sont de vrais zooms de la carte du monde (mêmes côtes, mêmes lieux). Les animations du SVG s'arrêtent si l'appareil demande de réduire les mouvements.

## Architecture

```
src/
├── main.tsx              Point d'entrée : polices, i18n, router, Motion
├── routes.tsx            Arbre des routes (/:lang/…), pages chargées à la demande
├── index.css             Thème Tailwind : couleurs, polices (design tokens)
├── i18n/                 Textes de l'interface, un fichier JSON par langue (clés typées)
├── data/                 Contenu typé : projets, expériences, liens, chiffres clés
├── lib/                  Logique pure : routes localisées, validation du formulaire
├── components/           Layout, en-tête, cartes, schéma de pipeline, formulaire…
│   └── ui/               Briques de base : bouton, tag, titres, emplacement d'image
├── pages/                Une page par route
└── test/                 Configuration et utilitaires de test
e2e/                      Tests Playwright
```

**Langues.** La langue est dans l'URL (`/fr/projets`, `/en/projects`). `src/lib/routes.ts` traduit les segments d'URL et permet de changer de langue en restant sur la même page. Les textes de l'interface sont dans `src/i18n/*.json` ; le contenu (projets, expériences) est écrit dans les deux langues dans `src/data/`. Un test vérifie que les deux fichiers de traduction ont exactement les mêmes clés.

**Pages de détail.** Un projet ou une expérience qui possède un `caseStudy` obtient automatiquement sa page (`/fr/projets/sportai`, `/fr/experiences/spash-tennis`), toutes construites sur le même plan par `CaseStudyView` : résumé en 3 points, contexte, schéma d'architecture, détail, résultats.

**Couleurs.** Chaque catégorie a sa couleur : vert citron pour les projets, bleu ciel pour les expériences (`src/lib/tone.ts`, thème dans `src/index.css`). Les vignettes des cartes sont des motifs dessinés en SVG (`src/components/Thumb.tsx`), à remplacer par de vraies captures quand elles existent.

**Formulaire.** `ContactForm` valide dans le navigateur puis envoie à Netlify Forms (le formulaire est déclaré dans `index.html` pour être détecté au déploiement). Un champ caché piège les robots.

**Animations.** Motion, chargé en version allégée (`LazyMotion`) : apparitions au défilement, compteurs, survol des cartes, transitions de page. Les halos du haut de l'accueil sont en CSS pur. Toutes les animations sont coupées si le système demande de réduire les mouvements.

## Modifier le contenu

- Un projet ou une expérience : `src/data/projects.ts`, `src/data/experiences.ts`
- Liens, e-mail, CV : `src/data/site.ts`
- Textes de l'interface : `src/i18n/fr.json` et `src/i18n/en.json`
- CV : `public/cv/robin-nouteau-cv-fr.pdf` ; `-en.pdf` est pour l'instant une copie du CV français, à remplacer par un CV en anglais
- Photo : `public/photo-robin.webp` et `.jpg` (idéalement au moins 800 px de haut)

Un test vérifie qu'aucun texte provisoire entre crochets n'est publié.

## Déploiement

Netlify construit et publie `main` automatiquement, avec un aperçu pour chaque pull request (`netlify.toml`). La CI GitHub Actions lance lint, formatage, types, tests et couverture, build, tests Playwright (bureau + mobile) et un audit Lighthouse (objectif ≥ 90).

Après le premier déploiement, remplacer `https://robinnouteau.netlify.app` par l'adresse réelle dans `src/data/site.ts`, `public/sitemap.xml` et `public/robots.txt`.
