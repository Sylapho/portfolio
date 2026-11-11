import { caseStudies } from '../data/projects';
import type { CaseStudy } from '../types/content';

export const projectPath = (study: Pick<CaseStudy, 'slug'>): string => `/projets/${study.slug}`;

/** Nom de transition partagé entre la carte de l'accueil et l'en-tête de l'étude de cas. */
export const titleTransitionName = (study: Pick<CaseStudy, 'slug'>): string =>
  `project-title-${study.slug}`;

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

/** Étude de cas suivante, en boucle, pour la navigation en bas de page. */
export function getNextCaseStudy(slug: string): CaseStudy {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  if (!next) throw new Error('Aucune étude de cas déclarée.');
  return next;
}
