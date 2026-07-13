import type { LearningSkill, SkillGroup } from '../types/portfolio';

export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Interfaces web typées et composants adaptés aux usages du produit.',
    skills: ['TypeScript', 'JavaScript', 'React', 'Next.js'],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'API, logique métier et intégration des services applicatifs.',
    skills: ['NestJS', 'Express.js', 'Laravel'],
  },
  {
    id: 'databases',
    title: 'Bases de données',
    description: 'Modélisation relationnelle ou documentaire et accès aux données.',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma'],
  },
  {
    id: 'testing-quality',
    title: 'Tests et qualité',
    description:
      'Validation automatisée des comportements importants et prévention des régressions.',
    skills: ['Jest'],
  },
  {
    id: 'infrastructure-deployment',
    title: 'Infrastructure et déploiement',
    description: 'Environnements reproductibles et automatisation de la livraison.',
    skills: ['Docker', 'GitHub Actions'],
  },
  {
    id: 'tools',
    title: 'Outils',
    description: 'Versionnement et organisation du travail de développement.',
    skills: ['Git'],
  },
] as const satisfies readonly SkillGroup[];

export const learningSkills = [
  {
    name: 'Go',
    focus: 'Approfondissement du développement backend et des services.',
  },
  {
    name: 'C++',
    focus: 'Approfondissement du langage et de la programmation système.',
  },
  {
    name: 'Tauri',
    focus: 'Exploration d’applications desktop construites avec des technologies web.',
  },
] as const satisfies readonly LearningSkill[];

export const skills = skillGroups;
