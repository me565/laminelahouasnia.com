// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import entryPoints from './scripts/check-entry-points.mjs';

// SITE_URL and BASE_PATH are set by the deploy workflow.
// While the site lives at me565.github.io/laminelahouasnia.com the base is
// "/laminelahouasnia.com"; once the custom domain is live it becomes "/".
const site = process.env.SITE_URL ?? 'https://laminelahouasnia.com';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap(), mdx(), entryPoints()],
  // Inline the small stylesheets so the first paint doesn't wait on an extra request.
  build: { inlineStylesheets: 'always' },
});
