import type { APIRoute } from 'astro';

import { caseStudies } from '../data/projects';
import { projectPath } from '../lib/projects';
import { absoluteUrl } from '../lib/seo';

/** Sitemap généré au build à partir des pages réellement publiées. */
export const GET: APIRoute = () => {
  const paths = ['/', ...caseStudies.map(projectPath)];
  const urls = paths.map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
