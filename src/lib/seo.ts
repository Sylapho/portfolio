import { education } from '../data/career';
import { site } from '../data/site';
import type { CaseStudy } from '../types/content';

import { projectPath } from './projects';

const personId = `${site.siteUrl}/#person`;
const websiteId = `${site.siteUrl}/#website`;

/** URL absolue sur le domaine canonique ; la racine garde sa barre finale. */
export const absoluteUrl = (path: string): string => new URL(path, site.siteUrl).href;

export function personSchema(): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    url: site.siteUrl,
    jobTitle: site.role,
    sameAs: [site.githubUrl, site.linkedinUrl],
    homeLocation: { '@type': 'Place', name: `${site.region}, France` },
    alumniOf: { '@type': 'CollegeOrUniversity', name: education.institution },
  };
}

export function homeSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: site.siteUrl,
        name: `Portfolio d’${site.name}`,
        inLanguage: 'fr-FR',
        publisher: { '@id': personId },
      },
      { '@type': 'ProfilePage', url: site.siteUrl, mainEntity: { '@id': personId } },
      personSchema(),
    ],
  };
}

export function caseStudySchema(study: CaseStudy): Record<string, unknown> {
  const url = absoluteUrl(projectPath(study));
  const repository = study.links.find((link) => link.href.startsWith('https://github.com/'));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: `${study.title} : étude de cas`,
        description: study.seoDescription,
        url,
        inLanguage: 'fr-FR',
        author: { '@id': personId },
        isPartOf: { '@id': websiteId },
        about: {
          '@type': 'SoftwareApplication',
          name: study.title,
          description: study.tagline,
          ...(repository ? { codeRepository: repository.href } : {}),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: site.siteUrl },
          { '@type': 'ListItem', position: 2, name: study.title, item: url },
        ],
      },
      personSchema(),
    ],
  };
}
