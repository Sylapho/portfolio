import type { SiteConfig } from '../types/content';

export const site = {
  name: 'Arthur Dubos',
  role: 'Développeur web fullstack',
  region: 'Normandie',
  siteUrl: 'https://arthurdubos.fr',
  email: 'arthur.dubos23@gmail.com',
  githubUrl: 'https://github.com/Sylapho',
  linkedinUrl: 'https://www.linkedin.com/in/arthur-dubos/',
  cvPath: '/cv/arthur-dubos-cv-ats.pdf',
  lede: 'Diplômé d’un BUT Informatique en 2025, en Normandie. Parmi mes projets : une boutique Click & Collect en production depuis juillet 2026, et une caisse Android qui a servi pendant un festival de quatre jours.',
  about: [
    'Je m’occupe d’une application de sa conception jusqu’à sa maintenance en production.',
    'Ce qui m’intéresse le plus, ce sont les cas que la démo ne montre pas : un webhook Stripe reçu deux fois, une imprimante qui manque de papier au milieu d’une commande.',
  ],
  seo: {
    title: 'Arthur Dubos, développeur web fullstack',
    description:
      'Portfolio d’Arthur Dubos, développeur web fullstack en Normandie : études de cas sur une boutique Click & Collect en production et une caisse Android hors ligne utilisée en festival.',
  },
} as const satisfies SiteConfig;
