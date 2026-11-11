# Portfolio d'Arthur Dubos

Site statique de [arthurdubos.fr](https://arthurdubos.fr) : une page d'accueil et une étude de cas
indexable par projet principal. Contenu en français.

## Choix techniques

- **Astro**, rendu entièrement statique : chaque page est du HTML généré au build. Quelques Ko de
  JavaScript au total (thème, copie de l'adresse, sommaire actif, visionneuse de captures, léger
  effet de profondeur au pointeur) ; le contenu reste
  lisible sans JS.
- **TypeScript strict** (`astro/tsconfigs/strictest`), données de contenu typées dans `src/data/`.
- **CSS natif** : styles scopés par composant (`scopedStyleStrategy: 'where'`, sans gain de
  spécificité) et design tokens dans `src/styles/tokens.css`.
- **Polices auto-hébergées** (Instrument Sans, une seule famille variable, sous-ensemble latin,
  préchargée), aucune
  requête tierce.
- **Images** optimisées au build par `astro:assets` (AVIF, WebP, plusieurs largeurs).
- **Transitions entre pages** natives (`@view-transition`), sans bibliothèque ; désactivées avec
  `prefers-reduced-motion`.

## Démarrage

Prérequis : Node.js 22.23.4 ou plus récent et pnpm 10.

```bash
pnpm install
pnpm dev        # http://localhost:4321
```

> Avec Node.js 25 ou plus, Corepack n'est plus fourni : installer pnpm séparément ou utiliser
> `npx pnpm@10.15.1 <commande>`.

| Commande            | Rôle                                                   |
| ------------------- | ------------------------------------------------------ |
| `pnpm dev`          | Serveur de développement                               |
| `pnpm build`        | `astro check` puis génération du site dans `dist/`     |
| `pnpm preview`      | Sert le build de production                            |
| `pnpm typecheck`    | Vérification TypeScript des fichiers `.ts` et `.astro` |
| `pnpm lint`         | ESLint (TypeScript, Astro, jsx-a11y), zéro warning     |
| `pnpm test:run`     | Tests Vitest                                           |
| `pnpm format:check` | Vérification Prettier                                  |

## Structure

```text
src/
├── assets/projects/   # Captures réelles (générées par le dépôt du projet, données fictives)
├── components/        # Hero, ProjectShowcase, Device, Receipt, Career, Contact…
├── data/              # site.ts, projects.ts, career.ts : tout le contenu éditorial
├── layouts/Base.astro # <head>, SEO, Open Graph, JSON-LD, script anti-flash du thème
├── lib/               # Chemins des projets, SEO, taille du CV, rendu du ticket ESC/POS
├── pages/             # index, projets/[slug], 404, sitemap.xml
├── scripts/           # Scripts client : thème, copie d'adresse, sommaire
└── styles/            # tokens.css, global.css
tests/                 # Contenu, ticket, SEO, rendu des pages + axe-core
scripts/og/            # Génération des images Open Graph
public/                # CV, favicon, manifeste, robots.txt, images OG
```

## Modifier le contenu

- **Coordonnées, accroche, SEO** : `src/data/site.ts`.
- **Études de cas et autres travaux** : `src/data/projects.ts`. Le type `CaseStudy` impose chaque
  rubrique (contexte, réalisation, architecture, problèmes, résultats, outils). Une nouvelle étude de
  cas génère automatiquement sa page, son entrée de sitemap et ses données structurées.
- **Parcours et compétences** : `src/data/career.ts`.

Règle éditoriale : chaque fait doit pouvoir être vérifié dans le dépôt du projet, son historique
Git ou une source fournie. Les tests refusent les textes vides et quelques formulations creuses.

## CV

Le fichier servi est `public/cv/arthur-dubos-cv-ats.pdf` (généré par `scripts/build_cv.py`). Sa
taille affichée est calculée au build ; le build et les tests échouent si le fichier manque.

## Images Open Graph

`public/og/default.png` et `public/og/samhain-pos.png` sont générées par
`python scripts/og/render_og.py` (Playwright pour Python requis). L'image de l'étude de cas Les
Cocottes de Diane est dérivée de sa capture au build.

## Déploiement (Vercel)

- Framework détecté : Astro, commande `pnpm build`, dossier `dist`.
- `vercel.json` active `cleanUrls` (`/projets/samhain-pos` sert `samhain-pos.html`), ajoute des
  en-têtes de sécurité et un cache long sur `/_astro/*` (fichiers hachés).
- Après déploiement, soumettre `https://arthurdubos.fr/sitemap.xml` dans Google Search Console.

## Qualité

La CI (`.github/workflows/ci.yml`) exécute formatage, lint, typecheck, tests et build sur chaque pull
request. Les tests de rendu passent axe-core sur chaque page (le contraste est vérifié séparément
dans un navigateur réel, voir `.ui-design/` en local).
