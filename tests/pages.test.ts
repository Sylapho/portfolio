import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import axe from 'axe-core';
import { JSDOM } from 'jsdom';
import { beforeAll, describe, expect, it } from 'vitest';

import { caseStudies } from '../src/data/projects';
import { site } from '../src/data/site';
import NotFound from '../src/pages/404.astro';
import Home from '../src/pages/index.astro';
import CaseStudyPage from '../src/pages/projets/[slug].astro';

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const parse = (html: string): Document => new JSDOM(html).window.document;

async function renderHome(): Promise<Document> {
  return parse(await container.renderToString(Home));
}

async function renderCase(slug: string): Promise<Document> {
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) throw new Error(`Étude de cas inconnue : ${slug}`);
  return parse(
    await container.renderToString(CaseStudyPage, { params: { slug }, props: { study } }),
  );
}

/** Lance axe-core sur le document ; le contraste est vérifié dans un vrai navigateur. */
async function axeViolations(doc: Document): Promise<string[]> {
  const { window } = new JSDOM(doc.documentElement.outerHTML, { runScripts: 'outside-only' });
  window.eval(axe.source);
  const runner = (window as unknown as { axe: typeof axe }).axe;
  const result = await runner.run(window.document, {
    rules: { 'color-contrast': { enabled: false } },
  });
  window.close();
  return result.violations.map(
    (violation) =>
      `${violation.id}: ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`,
  );
}

function expectSoundStructure(doc: Document): void {
  expect(doc.querySelectorAll('h1')).toHaveLength(1);
  expect(doc.querySelector('a.skip-link')?.getAttribute('href')).toBe('#contenu');
  expect(doc.getElementById('contenu')?.tagName).toBe('MAIN');

  // Aucun saut de niveau de titre (h2 → h4).
  let previous = 1;
  for (const heading of doc.querySelectorAll('main h1, main h2, main h3, main h4')) {
    const level = Number(heading.tagName.slice(1));
    expect(level - previous, heading.textContent ?? '').toBeLessThanOrEqual(1);
    previous = level;
  }

  // Chaque ancre interne mène à un élément existant de la page.
  for (const link of doc.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
    const id = link.getAttribute('href')?.slice(1) ?? '';
    expect(doc.getElementById(id), `#${id}`).not.toBeNull();
  }

  for (const image of doc.querySelectorAll('img')) {
    expect(image.hasAttribute('alt')).toBe(true);
    expect(image.getAttribute('width')).toBeTruthy();
    expect(image.getAttribute('height')).toBeTruthy();
  }
}

describe('page d’accueil', () => {
  it('présente l’identité, les accès directs et les métadonnées', async () => {
    const doc = await renderHome();
    expectSoundStructure(doc);

    expect(doc.querySelector('h1')?.textContent).toContain('Arthur');
    expect(doc.title).toBe(site.seo.title);
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://arthurdubos.fr/',
    );
    expect(doc.querySelector('meta[property="og:image"]')?.getAttribute('content')).toMatch(
      /^https:\/\/arthurdubos\.fr\//,
    );
    expect(doc.querySelector('script[type="application/ld+json"]')?.textContent).toContain(
      'Person',
    );

    const cvLinks = doc.querySelectorAll(`a[href="${site.cvPath}"][download]`);
    expect(cvLinks.length).toBeGreaterThanOrEqual(2);
    expect(doc.querySelector(`a[href="mailto:${site.email}"]`)).not.toBeNull();
    expect(doc.querySelector(`a[href="${site.githubUrl}"]`)).not.toBeNull();
    expect(doc.querySelector(`a[href="${site.linkedinUrl}"]`)).not.toBeNull();

    for (const study of caseStudies) {
      expect(doc.querySelector(`a[href="/projets/${study.slug}"]`)).not.toBeNull();
    }
  });

  it('marque le ticket comme une illustration et le cache aux lecteurs d’écran', async () => {
    const doc = await renderHome();
    const receipt = doc.querySelector('.receipt');
    expect(receipt?.querySelector('pre')?.getAttribute('aria-hidden')).toBe('true');
    expect(receipt?.querySelector('figcaption')?.textContent).toContain('commande fictive');
  });

  it('ne présente aucune violation axe-core', async () => {
    expect(await axeViolations(await renderHome())).toEqual([]);
  });
});

describe.each(caseStudies.map((study) => [study.slug] as const))('étude de cas %s', (slug) => {
  it('a une structure complète et indexable', async () => {
    const doc = await renderCase(slug);
    expectSoundStructure(doc);
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      `https://arthurdubos.fr/projets/${slug}`,
    );
    expect(doc.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe('article');
    for (const id of ['contexte', 'realisation', 'architecture', 'defis', 'resultats', 'outils']) {
      expect(doc.getElementById(id), id).not.toBeNull();
    }
    expect(
      doc.querySelector('nav[aria-label="Fil d’Ariane"] [aria-current="page"]'),
    ).not.toBeNull();
  });

  it('ne présente aucune violation axe-core', async () => {
    expect(await axeViolations(await renderCase(slug))).toEqual([]);
  });
});

describe('page 404', () => {
  it('est exclue de l’index et propose des chemins de retour', async () => {
    const doc = parse(await container.renderToString(NotFound));
    expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex');
    expect(doc.querySelector('link[rel="canonical"]')).toBeNull();
    expect(doc.querySelector('a[href="/"]')).not.toBeNull();
  });
});
