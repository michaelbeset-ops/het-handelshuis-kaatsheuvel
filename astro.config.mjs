// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import seo from './seo.config.json' with { type: 'json' };

// ignorePaths = noindex en niet in de sitemap (SEO.astro leest dezelfde lijst).
const ignore = (seo.ignorePaths ?? []).map((p) => p.replace(/\/?$/, '/'));

// Twee builds:
// - voorstel (standaard, of PUBLIC_VOORSTEL=1): submap van de Sitefront-verzamelrepo, noindex.
// - klant (PUBLIC_VOORSTEL=0, of "mode": "klant" in seo.config.json): het eigen domein uit seo.config.json.
const klant = process.env.PUBLIC_VOORSTEL === '0' || (process.env.PUBLIC_VOORSTEL !== '1' && seo.mode === 'klant');
const BASE = klant ? '' : '/sitefront/het-handelshuis-kaatsheuvel';
export default defineConfig({
  site: klant ? seo.site : 'https://michaelbeset-ops.github.io',
  ...(klant ? {} : { base: '/sitefront/het-handelshuis-kaatsheuvel' }),
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => {
        const p = new URL(page).pathname.slice(BASE.length) || '/';
        return !ignore.includes(p) && p !== '/404/';
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
