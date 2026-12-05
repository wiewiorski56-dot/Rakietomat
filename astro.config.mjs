import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rakietomat.pl',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
