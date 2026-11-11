// @ts-check
import { defineConfig } from 'astro/config';

// Site entièrement statique : chaque page est générée en HTML au build.
export default defineConfig({
  site: 'https://arthurdubos.fr',
  trailingSlash: 'never',
  // Le scoping par :where() n'ajoute aucune spécificité : l'ordre des règles reste prévisible.
  scopedStyleStrategy: 'where',
  build: {
    format: 'file',
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  devToolbar: { enabled: false },
});
