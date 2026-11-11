import type { Experience, SkillDomain } from '../types/content';

export const experiences = [
  {
    id: 'manumesure-2025',
    organization: 'Manumesure',
    role: 'Développeur logiciel, stage',
    year: 2025,
    period: 'Janvier à juin 2025, 6 mois',
    summary:
      'Adaptation sous Windows d’une application Python conçue à l’origine pour Raspberry Pi, utilisée par les techniciens dans leur travail quotidien.',
    work: [
      'Écrans, modèles et fonctionnalités métier',
      'Communication avec des appareils connectés en USB',
      'Génération et manipulation de documents PDF',
    ],
    context: 'Environ 100 techniciens répartis dans 10 agences.',
    stack: ['Python', 'Windows', 'USB', 'PDF'],
  },
  {
    id: 'iut-gon-2024',
    organization: 'IUT Grand Ouest Normandie',
    role: 'Développeur web, stage',
    year: 2024,
    period: '2024, 8 semaines',
    summary:
      'Conception depuis zéro d’une application de gestion des absences, des retards et d’une FAQ, pour les étudiants et l’équipe pédagogique.',
    work: [
      'Dépôt puis validation des justificatifs',
      'Envoi automatique des e-mails',
      'Authentification CAS de l’Université de Caen et plusieurs rôles',
    ],
    context: 'Prévue pour environ 240 étudiants et 10 enseignants.',
    stack: ['Laravel', 'PHP', 'MySQL', 'CAS'],
  },
] as const satisfies readonly Experience[];

export const education = {
  degree: 'BUT Informatique',
  institution: 'IUT Grand Ouest Normandie, Université de Caen',
  year: 2025,
} as const;

const cocottes = { label: 'Les Cocottes de Diane', href: '/projets/les-cocottes-de-diane' };
const samhain = { label: 'Samhain POS', href: '/projets/samhain-pos' };

export const skillDomains = [
  {
    name: 'Interfaces',
    description:
      'Chaque interface part de son écran réel, du téléphone d’un client à la tablette tactile d’une caisse.',
    tools: ['TypeScript', 'React', 'Next.js', 'Vue.js', 'Astro', 'Tailwind CSS'],
    provenIn: [cocottes, samhain],
  },
  {
    name: 'Backend et données',
    description:
      'Des API qui portent la logique métier, avec des transactions là où l’argent et le stock sont en jeu.',
    tools: [
      'NestJS',
      'Fastify',
      'Express.js',
      'Laravel',
      'PostgreSQL',
      'Prisma',
      'MySQL',
      'MongoDB',
    ],
    provenIn: [cocottes, samhain],
  },
  {
    name: 'Mise en production',
    description:
      'L’image vérifiée en staging est celle qui part en production, avec un retour arrière prévu.',
    tools: ['Docker', 'GitHub Actions', 'Caddy', 'VPS Linux', 'Vercel'],
    provenIn: [cocottes],
  },
  {
    name: 'Mobile et matériel',
    description:
      'Imprimante de tickets, stockage natif Android et, en stage, appareils connectés en USB.',
    tools: ['Capacitor', 'Kotlin', 'Room/SQLite', 'ESC/POS', 'Python'],
    provenIn: [samhain],
  },
  {
    name: 'Qualité',
    description:
      'Des tests sur les parcours qui coûtent cher quand ils cassent, et une CI qui bloque avant la mise en ligne.',
    tools: ['Vitest', 'Jest', 'Playwright', 'ESLint', 'TypeScript strict'],
    provenIn: [cocottes, samhain],
  },
] as const satisfies readonly SkillDomain[];

export const exploring = ['Go', 'Rust', 'C++', 'Tauri'] as const;
