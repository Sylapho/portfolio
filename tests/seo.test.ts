import { describe, expect, it } from 'vitest';

import { caseStudies } from '../src/data/projects';
import { site } from '../src/data/site';
import { isTheme, oppositeTheme } from '../src/scripts/theme';
import { absoluteUrl, caseStudySchema, homeSchema } from '../src/lib/seo';

describe('URL canoniques', () => {
  it('restent sur arthurdubos.fr', () => {
    expect(absoluteUrl('/')).toBe('https://arthurdubos.fr/');
    expect(absoluteUrl('/projets/samhain-pos')).toBe('https://arthurdubos.fr/projets/samhain-pos');
  });
});

describe('données structurées', () => {
  it('décrivent la personne avec ses profils publics', () => {
    const graph = homeSchema()['@graph'] as Record<string, unknown>[];
    const person = graph.find((node) => node['@type'] === 'Person');
    expect(person?.sameAs).toEqual([site.githubUrl, site.linkedinUrl]);
  });

  it.each(caseStudies.map((study) => [study.slug, study] as const))(
    'décrivent l’étude de cas %s avec son dépôt',
    (_slug, study) => {
      const graph = caseStudySchema(study)['@graph'] as Record<string, unknown>[];
      const article = graph.find((node) => node['@type'] === 'Article');
      const about = article?.about as Record<string, unknown> | undefined;
      expect(about?.codeRepository).toMatch(/^https:\/\/github\.com\/Sylapho\//);
      expect(article?.url).toBe(`https://arthurdubos.fr/projets/${study.slug}`);
    },
  );
});

describe('thème', () => {
  it('n’accepte que les deux valeurs prévues', () => {
    expect(isTheme('dark')).toBe(true);
    expect(isTheme('sepia')).toBe(false);
    expect(isTheme(null)).toBe(false);
    expect(oppositeTheme('dark')).toBe('light');
  });
});
