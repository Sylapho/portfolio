import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { experiences, skillDomains } from '../src/data/career';
import { caseStudies, sideProjects } from '../src/data/projects';
import { site } from '../src/data/site';
import { cvLabel, formatFileSize } from '../src/lib/cv';
import { getCaseStudy, getNextCaseStudy, projectPath } from '../src/lib/projects';

/** Formulations creuses ou marqueurs de brouillon qui ne doivent jamais être publiés. */
const forbidden = /lorem|ipsum|todo|tbd|xxx|extraordinaire|passionné|révolutionn|innovant/i;

const allText = (value: unknown): string[] => {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(allText);
  if (value && typeof value === 'object') return Object.values(value).flatMap(allText);
  return [];
};

describe('études de cas', () => {
  it('ont des slugs uniques au format URL', () => {
    const slugs = caseStudies.map((study) => study.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  it.each(caseStudies.map((study) => [study.title, study] as const))(
    '%s contient toutes les rubriques remplies',
    (_title, study) => {
      expect(study.context.length).toBeGreaterThan(0);
      expect(study.built.length).toBeGreaterThan(0);
      expect(study.architecture.layers.length).toBeGreaterThan(1);
      expect(study.challenges.length).toBeGreaterThan(0);
      expect(study.results.length).toBeGreaterThan(0);
      expect(study.tools.length).toBeGreaterThan(0);
      expect(study.seoDescription.length).toBeLessThanOrEqual(200);
      for (const text of allText(study)) {
        expect(text.trim()).not.toBe('');
        expect(text).not.toMatch(forbidden);
      }
    },
  );

  it('ne publient que des liens HTTPS vers le site du projet ou GitHub', () => {
    for (const study of caseStudies) {
      for (const link of study.links) {
        const url = new URL(link.href);
        expect(url.protocol).toBe('https:');
        expect(['github.com', 'lescocottesdediane.fr']).toContain(url.hostname);
      }
    }
  });

  it('décrivent chaque image par un texte alternatif et une légende', () => {
    const images = caseStudies.flatMap((study) => [
      ...(study.cover ? [study.cover] : []),
      ...study.gallery,
    ]);
    expect(images.length).toBeGreaterThan(0);
    for (const image of images) {
      expect(image.alt.length).toBeGreaterThan(20);
      expect(image.caption.length).toBeGreaterThan(0);
    }
  });

  it('se parcourent en boucle', () => {
    const [first, second] = caseStudies;
    expect(first && second).toBeTruthy();
    if (!first || !second) return;
    expect(getNextCaseStudy(first.slug).slug).toBe(second.slug);
    expect(getNextCaseStudy(caseStudies.at(-1)?.slug ?? '').slug).toBe(first.slug);
    expect(getCaseStudy('inconnu')).toBeUndefined();
    expect(projectPath(first)).toBe(`/projets/${first.slug}`);
  });
});

describe('autres contenus', () => {
  it('pointent les projets secondaires vers les dépôts GitHub du compte', () => {
    for (const project of sideProjects) {
      expect(project.repositoryUrl).toMatch(/^https:\/\/github\.com\/Sylapho\/[\w-]+$/);
      expect(project.status).not.toBe('');
    }
  });

  it('relient chaque domaine de compétences à une étude de cas existante', () => {
    const paths = new Set(caseStudies.map(projectPath));
    for (const domain of skillDomains) {
      expect(domain.provenIn.length).toBeGreaterThan(0);
      for (const proof of domain.provenIn) expect(paths.has(proof.href)).toBe(true);
    }
  });

  it('présentent les expériences de la plus récente à la plus ancienne', () => {
    const years = experiences.map((experience) => experience.year);
    expect(years).toEqual([...years].sort((a, b) => b - a));
  });
});

describe('coordonnées et CV', () => {
  it('utilisent des adresses valides', () => {
    expect(site.email).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/);
    expect(new URL(site.githubUrl).hostname).toBe('github.com');
    expect(new URL(site.linkedinUrl).hostname).toBe('www.linkedin.com');
  });

  it('référencent un CV PDF présent dans public/', () => {
    expect(existsSync(join(process.cwd(), 'public', site.cvPath))).toBe(true);
    expect(cvLabel()).toMatch(/^PDF, \d+ Ko$/);
  });

  it('formatent la taille du fichier en français', () => {
    expect(formatFileSize(10)).toBe('1 Ko');
    expect(formatFileSize(4757)).toBe('5 Ko');
    expect(formatFileSize(1.5 * 1024 * 1024)).toBe('1,5 Mo');
  });
});
