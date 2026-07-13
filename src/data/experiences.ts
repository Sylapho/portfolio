import type { Experience } from '../types/portfolio';

export const experiences = [
  {
    id: 'manumesure-2025',
    organization: 'Manumesure',
    role: 'Développeur logiciel stagiaire',
    contractType: 'Stage',
    period: {
      label: 'Janvier 2025 — juin 2025',
      duration: 'Environ 6 mois',
      start: '2025-01',
      end: '2025-06',
    },
    summary:
      'Développement d’une application Python pour Windows destinée aux opérations quotidiennes de techniciens répartis dans plusieurs agences.',
    responsibilities: [
      'Développer des écrans, des modèles et des fonctionnalités métier',
      'Communiquer avec des appareils connectés en USB',
      'Manipuler et générer des documents PDF',
      'Adapter l’application à un environnement d’utilisation Windows',
    ],
    results: [
      'Contribution à une application utilisée par environ 100 techniciens dans 10 agences.',
      'Prise en compte de contraintes matérielles et documentaires dans un même outil métier.',
    ],
    metrics: [
      { value: '≈ 100', label: 'techniciens utilisateurs' },
      { value: '10', label: 'agences' },
    ],
    technologies: ['Python', 'Windows', 'USB', 'PDF'],
  },
  {
    id: 'iut-grand-ouest-normandie-2024',
    organization: 'IUT Grand Ouest Normandie',
    role: 'Développeur web stagiaire',
    contractType: 'Stage',
    period: {
      label: '2024',
      duration: '8 semaines',
    },
    summary:
      'Conception depuis zéro d’une application web de gestion des absences non justifiées pour l’IUT, avec des parcours adaptés aux étudiants et aux équipes pédagogiques.',
    responsibilities: [
      'Concevoir l’application avec Laravel et MySQL',
      'Gérer le dépôt puis la validation des justificatifs',
      'Automatiser l’envoi de courriels',
      'Intégrer l’authentification CAS de l’Université de Caen',
      'Mettre en place plusieurs rôles et une FAQ',
    ],
    results: [
      'Application prévue pour environ 240 étudiants et 10 enseignants.',
      'Organisation prévue pour 3 promotions et 8 groupes de TD.',
    ],
    metrics: [
      { value: '≈ 240', label: 'étudiants prévus' },
      { value: '10', label: 'enseignants prévus' },
      { value: '3', label: 'promotions prévues' },
      { value: '8', label: 'groupes de TD prévus' },
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'CAS'],
  },
] as const satisfies readonly Experience[];
