import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

import { siteConfig } from './src/config/site';

function portfolioMetadata(): Plugin {
  const tokens = {
    __GITHUB_URL__: siteConfig.githubUrl,
    __SITE_DESCRIPTION__: siteConfig.seo.description,
    __SITE_LOCALE__: siteConfig.seo.locale,
    __SITE_NAME__: siteConfig.name,
    __SITE_ROLE__: siteConfig.role,
    __SITE_TITLE__: siteConfig.seo.title,
    __SITE_URL__: `${siteConfig.siteUrl}/`,
  } as const;

  return {
    name: 'portfolio-metadata',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        Object.entries(tokens).reduce(
          (transformedHtml, [token, value]) => transformedHtml.replaceAll(token, value),
          html,
        ),
    },
  };
}

export default defineConfig({
  plugins: [portfolioMetadata(), react()],
  build: {
    target: 'es2022',
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: true,
    clearMocks: true,
    restoreMocks: true,
  },
});
