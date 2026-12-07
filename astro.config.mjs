import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rakietomat.pl',
  trailingSlash: 'ignore',
  // Artykuły-kopie kart rakiet (blog/recenzja-*) mają canonical na kartę, więc nie trafiają do sitemapy.
  integrations: [sitemap({ filter: (u) => !u.includes('/blog/recenzja-') })],
});
