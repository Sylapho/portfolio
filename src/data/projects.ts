import type { CaseStudy, SideProject } from '../types/content';

import boDashboard from '../assets/projects/cocottes/backoffice-dashboard-desktop.png';
import boPreparation from '../assets/projects/cocottes/backoffice-preparation-desktop.png';
import boStock from '../assets/projects/cocottes/backoffice-stock-desktop.png';
import shopCatalog from '../assets/projects/cocottes/shop-catalog-desktop.png';
import shopCheckout from '../assets/projects/cocottes/shop-checkout-desktop.png';
import shopMobile from '../assets/projects/cocottes/shop-home-mobile.png';
import shopTracking from '../assets/projects/cocottes/shop-order-tracking-desktop.png';

const demoData = 'Données fictives, capture générée par le script du dépôt.';

const cocottes = {
  slug: 'les-cocottes-de-diane',
  title: 'Les Cocottes de Diane',
  theme: 'cocottes',
  tagline:
    'Une boutique Click & Collect, un back-office et une API pour un commerce de produits fermiers et artisanaux.',
  seoDescription:
    'Étude de cas : boutique Click & Collect Next.js, back-office et API NestJS, paiement Stripe, stock PostgreSQL et déploiement Docker sur VPS, en production depuis juillet 2026.',
  status: { label: 'En production', detail: 'depuis juillet 2026', ongoing: true },
  period: 'Depuis mai 2026',
  role: 'Seul développeur : conception, développement, tests, infrastructure et déploiement.',
  links: [
    { label: 'Voir le site', href: 'https://lescocottesdediane.fr' },
    { label: 'Code source', href: 'https://github.com/Sylapho/les-cocottes-de-diane' },
  ],
  keyFacts: [
    { term: '3 applications', detail: 'boutique, back-office et API dans un monorepo pnpm' },
    { term: '7 rôles', detail: 'vérifiés par l’API, du vendeur au comptable' },
    { term: '1 manifeste', detail: 'les mêmes images Docker vont du staging à la production' },
  ],
  summary:
    'Les Cocottes de Diane vend des produits locaux en Click & Collect. J’ai construit la boutique où les clients commandent et paient, le back-office où l’équipe gère le catalogue, le stock et la préparation, et l’API qui relie les deux. L’ensemble tourne sur un VPS et se déploie depuis GitHub Actions.',
  context: [
    'Le commerce voulait vendre en ligne sans perdre le fil de ses opérations. Une commande payée doit réserver du stock, apparaître en préparation et pouvoir être remboursée proprement.',
    'Les clients commandent souvent depuis leur téléphone, sans créer de compte. Ils choisissent un point et une date de retrait, paient en ligne, puis suivent leur commande grâce à un lien privé.',
  ],
  built: [
    'La boutique Next.js : catalogue filtrable, panier, choix du retrait, paiement Stripe Checkout et suivi de commande par lien privé.',
    'Le back-office Next.js : commandes, préparation, catalogue, stock et lots avec dates limites, utilisateurs et rôles.',
    'L’API NestJS : logique métier, validation stricte des entrées, webhooks Stripe et e-mails de confirmation envoyés avec Resend.',
    'La chaîne de livraison : CI, images Docker publiées sur GHCR, staging puis production sur un VPS derrière Caddy.',
  ],
  architecture: {
    intro: 'Trois applications et une seule source de vérité métier.',
    layers: [
      { name: 'Interfaces', items: ['Boutique publique (Next.js)', 'Back-office (Next.js)'] },
      { name: 'Métier', items: ['API NestJS', 'Sessions Better Auth', 'Contrôle des rôles'] },
      { name: 'Données et services', items: ['PostgreSQL et Prisma', 'Stripe Checkout', 'Resend'] },
      { name: 'Exploitation', items: ['Docker Compose', 'Caddy', 'VPS OVH', 'GitHub Actions'] },
    ],
    note: 'Prisma n’est utilisé que dans l’API : la boutique et le back-office passent par elle pour lire et écrire.',
  },
  challenges: [
    {
      thesis: 'Deux clients ne doivent pas acheter le même dernier pot.',
      problem: 'Ventes, précommandes, productions et annulations modifient le stock en même temps.',
      solution:
        'Transactions PostgreSQL, verrous de lignes et consommation des lots par date limite (FEFO). Des tests E2E dédiés vérifient les accès concurrents.',
    },
    {
      thesis: 'Un webhook Stripe peut arriver deux fois, ou pas du tout.',
      problem:
        'Stripe réessaie ses notifications, et une session de paiement peut expirer après la création de la commande.',
      solution:
        'Webhooks signés et dédupliqués, traitements rejouables, et une file de réconciliation qui met de côté les cas ambigus pour une revue manuelle.',
    },
    {
      thesis: 'Chaque métier n’accède qu’à ce qui le concerne.',
      problem: 'L’équipe couvre plusieurs métiers : vente, production, stock, comptabilité.',
      solution:
        'Sept rôles Better Auth contrôlés par l’API. Le rôle en lecture seule est refusé sur toute méthode d’écriture avant d’atteindre la logique métier.',
    },
    {
      thesis: 'Ce qui part en production a déjà tourné en staging.',
      problem:
        'Reconstruire les images pour la production, c’est risquer de déployer autre chose que ce qui a été testé.',
      solution:
        'Un manifeste JSON fige les trois images. Il est déployé en staging, vérifié par les endpoints de santé, puis promu tel quel en production, avec retour arrière automatique de l’application.',
    },
  ],
  results: [
    'La boutique est en ligne sur lescocottesdediane.fr depuis juillet 2026.',
    'Commandes, stock, concurrence et webhooks sont couverts par des tests unitaires, d’intégration et E2E, avec Stripe et Resend simulés en CI.',
    'Les analyses CodeQL et la revue des dépendances tournent dans GitHub Actions à côté de la CI.',
    'Limite connue : le retour arrière automatique ne couvre pas les migrations PostgreSQL.',
  ],
  tools: [
    {
      name: 'Next.js',
      use: 'Boutique publique et back-office, métadonnées et sitemap pour le référencement.',
    },
    { name: 'NestJS', use: 'API découpée en modules métier, guards de session et de rôles.' },
    {
      name: 'PostgreSQL et Prisma',
      use: 'Schéma, migrations, transactions et verrous sur le stock.',
    },
    { name: 'Better Auth', use: 'Sessions du back-office, inscriptions désactivées.' },
    {
      name: 'Stripe Checkout',
      use: 'Paiement, webhooks, expirations, remboursements, réconciliation.',
    },
    { name: 'Resend', use: 'Confirmations de commande en HTML et texte, avec lien de suivi.' },
    {
      name: 'Docker, Caddy, GitHub Actions',
      use: 'Images immuables, reverse proxy HTTPS, staging puis production.',
    },
  ],
  cover: {
    src: shopCatalog,
    alt: 'Catalogue de la boutique : champ de recherche, catégories de produits en pastilles et grille de produits, sur fond rose pâle.',
    caption: `Boutique, catalogue. ${demoData}`,
  },
  gallery: [
    {
      src: shopCheckout,
      alt: 'Page de commande : choix du point et de la date de retrait, coordonnées, récapitulatif du panier.',
      caption: 'Boutique, choix du retrait et coordonnées avant paiement.',
    },
    {
      src: shopTracking,
      alt: 'Page de suivi publique d’une commande avec son état et les informations de retrait.',
      caption: 'Boutique, suivi de commande par lien privé.',
    },
    {
      src: shopMobile,
      alt: 'Accueil de la boutique sur un écran de téléphone.',
      caption: 'Boutique, accueil sur mobile.',
    },
    {
      src: boDashboard,
      alt: 'Tableau de bord du back-office : menu latéral, indicateurs du jour et liste des commandes à traiter.',
      caption: 'Back-office, tableau de bord.',
    },
    {
      src: boPreparation,
      alt: 'Vue de préparation listant les commandes à préparer et les quantités par produit.',
      caption: 'Back-office, préparation des commandes.',
    },
    {
      src: boStock,
      alt: 'Pilotage du stock : compteurs de ruptures et de dates limites, alertes, tableau des lots à surveiller.',
      caption: 'Back-office, stock et dates limites.',
    },
  ],
} as const satisfies CaseStudy;

const samhain = {
  slug: 'samhain-pos',
  title: 'Samhain POS',
  theme: 'samhain',
  tagline:
    'Une caisse tactile Android pour un festival : commandes, encaissement et tickets imprimés, sans dépendre du réseau.',
  seoDescription:
    'Étude de cas : caisse Android hors ligne en React, Capacitor et Room/SQLite, impression USB ESC/POS, journal d’encaissement chaîné, utilisée pendant un festival de quatre jours.',
  status: {
    label: 'Utilisée en festival',
    detail: 'du 29 octobre au 1er novembre 2026',
    ongoing: false,
  },
  period: 'Septembre à novembre 2026',
  role: 'Seul développeur : application, plugins Android natifs, impression, synchronisation et serveur.',
  links: [{ label: 'Code source', href: 'https://github.com/Sylapho/samhain-pos' }],
  keyFacts: [
    { term: '4 jours', detail: 'de festival, avec des corrections livrées pendant l’événement' },
    { term: 'Hors ligne', detail: 'vente, encaissement et impression sans connexion' },
    { term: '2 tickets', detail: 'client et préparation, suivis séparément' },
  ],
  summary:
    'Samhain POS est la caisse du festival Samhain. Sur une tablette Android reliée en USB à une imprimante Epson, elle prend les commandes, encaisse en carte ou en espèces et imprime le ticket client et le ticket de préparation. Chaque vente est enregistrée sur la tablette : elle ne dépend jamais du réseau.',
  context: [
    'Sur un festival, la caisse ne peut pas compter sur le réseau, et la file d’attente n’attend pas. Une caisse qui se bloque faute de connexion, ou qui perd une vente après un redémarrage, n’est pas acceptable.',
    'Il fallait aussi faire fonctionner plusieurs caisses, un catalogue de menus avec options et retraits d’ingrédients, des tickets lisibles en cuisine et une clôture fiable en fin de journée.',
  ],
  built: [
    'L’interface tactile React : catégories, variantes, options de menu, retrait d’ingrédients et rendu de monnaie.',
    'La persistance locale Room/SQLite, via des plugins Capacitor écrits en Kotlin (IndexedDB sur le web).',
    'L’impression ESC/POS directe en USB sur une Epson TM-T88V, avec lecture de l’état de l’imprimante : capot, papier, erreurs.',
    'Le journal d’encaissement en ajout seul, chaîné en SHA-256, avec corrections et remboursements partiels liés à la vente d’origine, clôture et sauvegarde vérifiée.',
    'Un mode responsable protégé par PIN, dérivé en PBKDF2, pour les opérations sensibles.',
    'Une synchronisation différée vers une API Fastify et MongoDB, par une outbox, qui n’intervient jamais dans l’encaissement.',
  ],
  architecture: {
    intro: 'La tablette est autonome. Le serveur ne reçoit qu’une copie.',
    layers: [
      { name: 'Tablette', items: ['Interface React et Zustand', 'Capacitor (WebView Android)'] },
      {
        name: 'Android natif',
        items: [
          'Room/SQLite : ventes, journal, catalogue',
          'Plugin USB ESC/POS',
          'Outbox et WorkManager',
        ],
      },
      { name: 'Matériel', items: ['Epson TM-T88V en USB'] },
      {
        name: 'Serveur, en différé',
        items: ['API Fastify', 'MongoDB', 'Publication du catalogue'],
      },
    ],
    note: 'Aucun appel réseau n’entre dans une vente, un paiement, une clôture ou une impression.',
  },
  challenges: [
    {
      thesis: 'Une vente payée ne doit jamais disparaître.',
      problem:
        'La tablette peut redémarrer, l’application être fermée de force, l’imprimante tomber en panne au milieu d’une commande.',
      solution:
        'La commande, son paiement et ses numéros sont écrits dans une seule transaction, avant toute impression. Une erreur d’impression n’annule jamais une vente confirmée.',
    },
    {
      thesis: 'Après une coupure, on vérifie le papier avant de réimprimer.',
      problem: 'Le transport USB confirme l’envoi des octets, pas la sortie du papier.',
      solution:
        'Chaque document passe à l’état « inconnu » avant l’envoi. Après une interruption, la caisse demande ce contrôle et ne duplique pas les tickets déjà sortis.',
    },
    {
      thesis: 'Une correction ne réécrit pas l’historique.',
      problem: 'Remboursements et erreurs de saisie doivent rester traçables jusqu’à la clôture.',
      solution:
        'Chaque correction est une nouvelle entrée du journal, liée à la vente d’origine. La chaîne SHA-256 permet de détecter une altération des données.',
    },
    {
      thesis: 'Le menu change pendant le festival.',
      problem: 'Le catalogue doit évoluer sans réinstaller l’application sur chaque tablette.',
      solution:
        'Catalogue administrable sur place et publications versionnées, activées sur une caisse au repos. Le 31 octobre, en plein festival, j’ai ajouté l’édition de la composition des menus.',
    },
  ],
  results: [
    'Utilisée pendant le festival, du 29 octobre au 1er novembre 2026.',
    'Ajustements livrés pendant l’événement, dont l’édition des menus le 31 octobre.',
    'Le build de production échoue tant qu’une information administrative ou un prix reste provisoire.',
    'La CI GitHub Actions exécute les tests Vitest, le lint, le build web et les tests unitaires Android.',
    'Limite documentée : l’empreinte locale détecte une altération, elle ne vaut pas certification d’un logiciel de caisse.',
  ],
  tools: [
    { name: 'React, TypeScript, Zustand', use: 'Interface tactile et état du panier.' },
    { name: 'Capacitor', use: 'Application Android à partir du code web, ponts vers le natif.' },
    {
      name: 'Kotlin et Room',
      use: 'Plugins natifs : stockage SQLite, migrations, export de documents.',
    },
    {
      name: 'ESC/POS en USB',
      use: 'Rendu des tickets sur 42 colonnes et contrôle de l’imprimante.',
    },
    {
      name: 'Fastify et MongoDB',
      use: 'Ingestion idempotente des ventes et distribution du catalogue.',
    },
    { name: 'Vitest', use: 'Tests des services de commande, d’impression et du journal.' },
  ],
  cover: null,
  gallery: [],
} as const satisfies CaseStudy;

export const caseStudies: readonly CaseStudy[] = [cocottes, samhain];

export const sideProjects = [
  {
    title: 'Envix',
    description:
      'Un outil en ligne de commande qui compare des fichiers .env à un contrat de référence : variables manquantes, en trop, vides ou dupliquées. Sorties terminal, JSON, Markdown et GitHub Actions, sans jamais afficher les valeurs.',
    status: 'MVP 0.1.0, non publié sur npm',
    stack: ['Node.js', 'TypeScript', 'Vitest'],
    repositoryUrl: 'https://github.com/Sylapho/envix',
  },
  {
    title: 'Satisfying Factory',
    description:
      'Un moteur de vidéos verticales procédurales. Chaque générateur produit une configuration validée à partir d’une seed ; images, mouvements et sons sont calculés par le code.',
    status: 'MVP, trois générateurs',
    stack: ['TypeScript', 'React', 'Remotion'],
    repositoryUrl: 'https://github.com/Sylapho/satisfying-mill',
  },
  {
    title: 'Media Downloader',
    description:
      'Une application desktop d’analyse de médias : le cœur en Rust analyse une URL publique et affiche ses métadonnées et formats. Le téléchargement est en cours de développement.',
    status: 'Début de développement, v0.1.0',
    stack: ['Tauri 2', 'Rust', 'Svelte 5'],
    repositoryUrl: 'https://github.com/Sylapho/media-downloader',
  },
] as const satisfies readonly SideProject[];
