import type { SiteConfig } from '../types/portfolio';

export const siteConfig = {
  name: 'Arthur Dubos',
  role: 'Développeur fullstack',
  siteUrl: 'https://arthurdubos.fr',
  githubUrl: 'https://github.com/Sylapho',
  // TODO: renseigner l’URL publique du profil LinkedIn d’Arthur.
  linkedinUrl: '',
  // TODO: renseigner l’adresse e-mail professionnelle à afficher.
  email: '',
  cvPath: '/cv/arthur-dubos-cv.pdf',
  cvAvailable: false,
  headline: 'Je développe des applications web complètes, de l’interface au déploiement.',
  introduction:
    'J’accorde une attention particulière à la maintenabilité, à la sécurité et aux contraintes concrètes de la mise en production.',
  about: [
    'Diplômé d’un BUT Informatique en 2025, je travaille sur l’ensemble du cycle d’une application : interfaces, logique métier, données, tests et déploiement.',
    'Je m’intéresse à la construction de produits réellement utilisables. Cette approche m’amène à considérer autant l’expérience utilisateur que le backend, l’infrastructure, la sécurité et l’exploitation.',
  ],
  education: {
    degree: 'BUT Informatique',
    institution: 'IUT Grand Ouest Normandie / Université de Caen',
    graduationYear: 2025,
  },
  contactPrompt:
    'Vous souhaitez échanger à propos d’un poste, d’une mission ou d’un projet technique ? Utilisez les coordonnées disponibles ci-dessous.',
  seo: {
    title: 'Arthur Dubos — Développeur fullstack',
    description:
      'Portfolio d’Arthur Dubos, développeur fullstack : projets web, expériences, compétences et approche de la mise en production.',
    locale: 'fr_FR',
  },
} as const satisfies SiteConfig;
