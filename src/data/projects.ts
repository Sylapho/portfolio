import type { PortfolioProject } from '../types/portfolio';

export const projects = [
  {
    id: 'les-cocottes-de-diane',
    title: 'Les Cocottes de Diane',
    shortDescription:
      'Une boutique Click & Collect et un outil de gestion pour une activité de produits fermiers et artisanaux locaux.',
    description:
      'Le projet réunit une boutique destinée aux clients, un back-office pour l’équipe et une API métier commune. Il implémente le catalogue, les commandes Click & Collect, les réservations de stock, l’intégration Stripe Checkout et le suivi opérationnel, puis déploie les trois services conteneurisés sur un VPS.',
    problem:
      'Centraliser la vente en ligne et les opérations internes sans dissocier les commandes, les paiements et les mouvements de stock.',
    users: [
      'Clients qui commandent des produits locaux en Click & Collect',
      'Équipe qui administre le catalogue, les commandes, la production et les stocks',
    ],
    role: 'Conception et développement fullstack, de l’architecture applicative à l’automatisation du déploiement.',
    technologies: [
      'TypeScript',
      'React',
      'Next.js',
      'NestJS',
      'PostgreSQL',
      'Prisma',
      'Better Auth',
      'Stripe Checkout',
      'Resend',
      'Docker',
      'GitHub Actions',
      'Caddy',
      'pnpm',
    ],
    architecture: [
      'Monorepo organisé avec pnpm workspaces',
      'Boutique publique Next.js pour le parcours Click & Collect',
      'Back-office Next.js pour les opérations internes',
      'API NestJS centralisant la logique métier',
      'PostgreSQL et Prisma pour les données et les migrations',
      'Services conteneurisés avec Docker, exposés par Caddy sur un VPS',
    ],
    features: [
      'Catalogue d’articles et catégories pour la boutique',
      'Création et suivi des commandes avec points de retrait',
      'Intégration de Stripe Checkout : sessions, webhooks signés et dédupliqués, expirations, remboursements et réconciliation',
      'Back-office protégé par Better Auth avec cinq rôles métier',
      'Gestion des stocks, lots, précommandes et besoins de production avec transactions et verrous PostgreSQL',
      'Upload d’images réservé au gérant, limité en taille et en formats, avec stockage persistant hors conteneur',
      'Intégration Resend pour les confirmations de commande en HTML et texte avec lien de suivi',
      'Socle SEO technique : métadonnées, URLs canoniques, robots.txt, sitemap et données structurées',
      'Validation stricte des entrées, CORS explicite, webhooks signés et limitation du checkout par IP',
      'Endpoints de santé et de readiness vérifiés automatiquement lors des déploiements',
      'CI/CD, publication d’images Docker et déploiement sur VPS',
    ],
    image: null,
    repositoryUrl: 'https://github.com/Sylapho/les-cocottes-de-diane',
    demoUrl: 'https://lescocottesdediane.fr',
    status: 'production-active',
    statusLabel: 'Déployé en production · développement actif',
    statusDescription:
      'La boutique, le back-office et l’API sont déployés et leurs contrôles de disponibilité répondent. Au 12 juillet 2026, aucun article n’est toutefois publié dans le catalogue public ; Stripe et Resend sont configurés, mais aucun paiement ni envoi d’e-mail réel n’a été déclenché pendant cet audit.',
    challenges: [
      {
        title: 'Préserver l’intégrité des commandes et des stocks',
        description:
          'Utiliser des transactions PostgreSQL, des verrous de lignes et une consommation FEFO des lots pour coordonner ventes, productions, annulations et précommandes concurrentes.',
      },
      {
        title: 'Rendre les traitements Stripe rejouables',
        description:
          'Vérifier et dédupliquer les webhooks, reprendre les traitements interrompus et conserver les cas ambigus pour une réconciliation manuelle.',
      },
      {
        title: 'Séparer les usages sans dupliquer le métier',
        description:
          'Faire évoluer une boutique publique et un outil interne autour d’une API commune, avec des droits adaptés aux différents rôles.',
      },
      {
        title: 'Fiabiliser la mise en production',
        description:
          'Construire et promouvoir des images Docker immuables, appliquer les migrations et vérifier la santé des trois applications lors du déploiement.',
      },
    ],
    results: [
      'Une plateforme fullstack déployée reliant la boutique publique aux opérations internes.',
      'Des flux critiques couverts par des tests unitaires, d’intégration et E2E autour des commandes, des stocks, de la concurrence et des webhooks, avec les services externes simulés en CI.',
      'Une chaîne de livraison intégrant CI, images Docker immuables, staging, production, contrôles de disponibilité et retour arrière applicatif — hors migrations PostgreSQL.',
    ],
    featured: true,
    comingSoon: false,
  },
] as const satisfies readonly PortfolioProject[];
