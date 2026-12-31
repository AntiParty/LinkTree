import { defineConfig } from 'astro/config';

export default defineConfig({
  // GitHub Pages serves the site from /LinkTree until it has its own domain.
  // The publish workflow sets this; locally the site is at /.
  base: process.env.BASE_PATH || '/',
  // Once you own a domain, set it here: site: 'https://example.com',
  devToolbar: { enabled: false },
});
