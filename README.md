# Portfolio d'Arthur Dubos

Portfolio professionnel de **Arthur Dubos**, développeur fullstack. Cette application statique
présente ses projets, ses expériences, ses compétences et sa méthode de travail. La cible de
production est [arthurdubos.fr](https://arthurdubos.fr).

Le contenu est rédigé en français et s'adresse en priorité aux équipes techniques, aux entreprises,
aux recruteurs et aux autres développeurs.

## Principaux choix

- React 19 et Vite pour une application statique légère, sans backend ni routage inutile ;
- TypeScript en mode strict pour fiabiliser les composants et les sources de données ;
- CSS Modules pour conserver des styles locaux, explicites et sans dépendance d'exécution ;
- navigation par ancres afin de garder des URL simples et un déploiement statique universel ;
- thème sombre et thème clair avec détection système, persistance locale et script anti-flash ;
- Vitest, React Testing Library et `jest-axe` pour tester les comportements et l'accessibilité ;
- ESLint en flat config, règles React Hooks et `jsx-a11y`, complétés par Prettier ;
- métadonnées SEO, données structurées, sitemap, robots.txt et manifeste servis statiquement.

## Stack

| Domaine                | Outils                                                         |
| ---------------------- | -------------------------------------------------------------- |
| Interface              | React 19, TypeScript, CSS Modules                              |
| Build et développement | Vite                                                           |
| Qualité                | ESLint, typescript-eslint, jsx-a11y, Prettier                  |
| Tests                  | Vitest, Testing Library, user-event, jest-dom, jest-axe, jsdom |
| Intégration continue   | GitHub Actions, pnpm, Node.js 22                               |

## Prérequis

- Node.js 20.19+ (branche 20) ou 22.12+ ; Node.js 22 LTS est recommandé ;
- pnpm 10, idéalement la version déclarée dans `package.json` ;
- Git.

Avec Corepack :

```bash
corepack enable
corepack prepare pnpm@10.15.1 --activate
```

## Installation et lancement

```bash
pnpm install
pnpm dev
```

Vite indique l'adresse locale dans le terminal, généralement
[http://localhost:5173](http://localhost:5173).

Le fichier `pnpm-lock.yaml` produit par l'installation doit être versionné : la CI installe les
dépendances avec `--frozen-lockfile`.

## Scripts

| Commande            | Rôle                                                    |
| ------------------- | ------------------------------------------------------- |
| `pnpm dev`          | Lance le serveur Vite avec rechargement à chaud         |
| `pnpm build`        | Vérifie TypeScript puis génère le build dans `dist/`    |
| `pnpm preview`      | Sert localement le build de production                  |
| `pnpm lint`         | Exécute ESLint et refuse les avertissements             |
| `pnpm typecheck`    | Vérifie les projets TypeScript sans générer de fichiers |
| `pnpm test`         | Lance Vitest en mode interactif                         |
| `pnpm test:run`     | Exécute une passe de tests, adaptée à la CI             |
| `pnpm format`       | Formate les fichiers pris en charge par Prettier        |
| `pnpm format:check` | Vérifie le formatage sans modifier les fichiers         |

Avant une proposition de changement :

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test:run
pnpm build
```

## Structure

```text
.
├── .github/workflows/ci.yml  # Contrôles automatisés
├── public/
│   ├── cv/                   # Emplacement documenté du CV
│   ├── favicon.svg
│   ├── manifest.webmanifest
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/                  # Composition principale et tests de l'application
│   ├── components/
│   │   ├── layout/           # En-tête et pied de page
│   │   ├── navigation/       # Navigation basse et sélecteur de thème
│   │   ├── sections/         # Sections métier de la page
│   │   └── ui/               # Composants d'interface partagés et tests ciblés
│   ├── config/               # Informations personnelles centralisées
│   ├── data/                 # Projets, expériences et compétences typés
│   ├── hooks/                # Comportements partagés, dont le thème
│   ├── styles/               # Fondations visuelles et variables globales
│   ├── test/                 # Configuration globale de Vitest
│   ├── types/                # Types métier partagés
│   ├── utils/                # Utilitaires de navigation
│   └── main.tsx              # Point d'entrée React
├── index.html                # Métadonnées SEO et script anti-flash
├── vite.config.ts
└── tsconfig*.json
```

L'application reste volontairement organisée par responsabilités. Les textes structurés et les
informations modifiables ne doivent pas être dupliqués dans les composants.

## Modifier les informations personnelles

Les informations utilisées par l'interface sont centralisées dans `src/config/site.ts`. Les champs
suivants doivent être vérifiés avant une mise en production :

- `linkedinUrl` : URL LinkedIn exacte, sans valeur inventée ;
- `email` : adresse à utiliser pour le lien `mailto:` ;
- `cvPath` et `cvAvailable` : chemin et disponibilité réelle du CV.

Le profil GitHub actuel est [github.com/Sylapho](https://github.com/Sylapho) et l'URL de production
est `https://arthurdubos.fr`.

Vite injecte le nom, le rôle, la description SEO, le domaine et le profil GitHub de cette
configuration dans `index.html` pendant le développement et le build. Après une modification du
domaine, vérifier aussi les fichiers publics statiques qui ne passent pas par cette transformation :

- `public/robots.txt` et `public/sitemap.xml` pour le domaine ;
- `public/manifest.webmanifest` pour le nom, les couleurs et la description.

## Ajouter ou modifier un projet

Les projets sont déclarés dans la source de données typée du dossier `src/data/`. Pour ajouter un
projet :

1. reprendre le type existant au lieu d'ajouter des champs informels dans un composant ;
2. fournir un titre, des descriptions factuelles, un statut et les technologies utiles ;
3. renseigner uniquement les liens vers un dépôt ou une démonstration réellement disponibles ;
4. préciser les défis, résultats ou apprentissages vérifiables ;
5. indiquer explicitement si le projet est principal ou bientôt disponible ;
6. ajouter l'illustration locale avec des dimensions connues et une alternative pertinente, ou la
   marquer comme décorative.

Un projet en cours ne doit pas être présenté comme achevé. Les cartes « bientôt disponible » restent
sobres et ne doivent pas servir à remplir artificiellement la page.

## Ajouter le CV

1. générer le PDF final sous `public/cv/arthur-dubos-cv-ats.pdf` avec
   `scripts/build_cv.py` ;
2. vérifier son poids, son accessibilité et ses métadonnées ;
3. passer `cvAvailable` à `true` dans `src/config/site.ts` ;
4. tester le téléchargement dans le build de production.

Tant que le PDF n'existe pas, la configuration doit conserver `cvAvailable: false` afin que
l'interface n'affiche aucun lien cassé. Le dossier `public/cv/` peut être créé au moment d’y déposer
le document final ; aucun faux PDF ni fichier d’instructions n’est publié avec le site.

## Thèmes

Le script inline de `index.html` s'exécute avant React pour éviter l'apparition du mauvais thème.
Il :

1. lit la clé `arthur-dubos-theme` dans `localStorage` ;
2. accepte uniquement `light` ou `dark` ;
3. utilise `prefers-color-scheme` en l'absence de choix ;
4. applique le résultat à `data-theme` sur l'élément `html`.

Le hook React et les tests doivent utiliser exactement la même clé et le même attribut. Les
transitions visuelles doivent rester désactivées lorsque `prefers-reduced-motion: reduce` est actif.

## Tests et accessibilité

Les tests privilégient les comportements observables : identité principale, navigation par ancres,
projet principal, configuration des liens, disponibilité du CV et changement de thème. La
configuration `src/test/setup.ts` active `jest-dom` et prépare les API du navigateur simulé ; le test
d'accessibilité appelle `jest-axe` directement.

Les vérifications automatisées ne remplacent pas une revue manuelle. Avant publication, contrôler au
minimum :

- l'ordre de tabulation, le lien d'évitement et la visibilité du focus ;
- les noms accessibles des contrôles et la structure des titres ;
- les contrastes dans les deux thèmes ;
- l'affichage à 320, 375, 768, 1024 et 1440 px ;
- les zones tactiles et la navigation basse sur un écran de faible hauteur ;
- le rendu avec mouvement réduit et JavaScript/storage restreint ;
- Lighthouse et, si possible, un lecteur d'écran.

## SEO et domaine

La configuration fournie cible exclusivement `https://arthurdubos.fr` :

- URL canonique et données structurées dans `index.html` ;
- indexation autorisée dans `public/robots.txt` ;
- page d'accueil déclarée dans `public/sitemap.xml` ;
- manifeste et favicon sans ressource externe.

Le site utilise une seule page et des ancres : aucune règle de réécriture propre à un routeur client
n'est requise. Après le premier déploiement, vérifier la propriété du domaine dans Google Search
Console et soumettre `https://arthurdubos.fr/sitemap.xml`.

## Build et déploiement

Créer puis tester le build :

```bash
pnpm build
pnpm preview
```

Le dossier `dist/` peut être servi par Vercel, Netlify, Cloudflare Pages, GitHub Pages avec domaine
personnalisé, ou par un serveur web classique. Réglages génériques :

- commande de build : `pnpm build` ;
- dossier publié : `dist` ;
- version Node.js : 22 ;
- aucune variable d'environnement nécessaire pour la première version.

Pour un domaine personnalisé, ajouter `arthurdubos.fr` dans la plateforme choisie, suivre ses
instructions DNS, activer HTTPS puis tester les variantes avec et sans `www`. Une seule variante
doit être canonique et l'autre redirigée de façon permanente.

## Intégration continue

Le workflow `.github/workflows/ci.yml` s'exécute sur les pull requests et les pushes vers `main`
ou `master`. Elle installe les dépendances de manière reproductible puis contrôle le formatage, le
lint, TypeScript, les tests et le build. Aucun déploiement automatique n'est inclus.

## Informations encore attendues

- URL LinkedIn exacte d'Arthur Dubos ;
- adresse électronique publique ;
- fichier PDF final du CV ;
- éventuellement une image sociale raster de 1200 × 630 px si une carte Open Graph illustrée est
  souhaitée.

Ces valeurs doivent rester absentes ou explicitement indisponibles tant qu'elles n'ont pas été
fournies.
