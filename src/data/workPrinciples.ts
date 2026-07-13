import type { WorkPrinciple } from '../types/portfolio';

export const workPrinciples = [
  {
    id: 'understand',
    title: 'Comprendre le besoin',
    description:
      'Clarifier les utilisateurs, le contexte et les contraintes avant de choisir une solution.',
  },
  {
    id: 'simplify',
    title: 'Construire simplement',
    description:
      'Privilégier une réponse lisible et proportionnée au problème, sans complexité prématurée.',
  },
  {
    id: 'maintain',
    title: 'Écrire pour la suite',
    description:
      'Structurer un code typé, explicite et maintenable afin qu’il puisse évoluer sans fragiliser l’existant.',
  },
  {
    id: 'test',
    title: 'Tester les comportements importants',
    description:
      'Concentrer les tests sur les parcours métier, les intégrations sensibles et les risques de régression.',
  },
  {
    id: 'document',
    title: 'Documenter les décisions',
    description:
      'Laisser les informations nécessaires pour comprendre, utiliser et faire évoluer la solution.',
  },
  {
    id: 'secure',
    title: 'Intégrer la sécurité',
    description:
      'Traiter les accès, les données, les secrets et les entrées externes comme des contraintes de conception.',
  },
  {
    id: 'operate',
    title: 'Préparer la production',
    description:
      'Anticiper le déploiement, les migrations, la supervision et les procédures utiles en cas d’incident.',
  },
] as const satisfies readonly WorkPrinciple[];
