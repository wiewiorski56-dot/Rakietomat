import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rakietomat.pl',
  trailingSlash: 'ignore',
  // Stare adresy wpisów o 5 poziomach (do 7.12) -> 3 poziomy.
  redirects: {
    '/tenis/blog/poziom-pierwsze-gry': '/tenis/blog/poziom-poczatkujacy/',
    '/tenis/blog/poziom-gram-2-miesiace': '/tenis/blog/poziom-poczatkujacy/',
    '/tenis/blog/poziom-gram-pol-roku': '/tenis/blog/poziom-sredniozaawansowany/',
    '/tenis/blog/poziom-gram-rok': '/tenis/blog/poziom-zaawansowany/',
    '/padel/blog/poziom-pierwsze-gry': '/padel/blog/poziom-poczatkujacy/',
    '/padel/blog/poziom-gram-2-miesiace': '/padel/blog/poziom-poczatkujacy/',
    '/padel/blog/poziom-gram-pol-roku': '/padel/blog/poziom-sredniozaawansowany/',
    '/padel/blog/poziom-gram-rok': '/padel/blog/poziom-zaawansowany/',
    '/squash/blog/poziom-pierwsze-gry': '/squash/blog/poziom-poczatkujacy/',
    '/squash/blog/poziom-gram-2-miesiace': '/squash/blog/poziom-poczatkujacy/',
    '/squash/blog/poziom-gram-pol-roku': '/squash/blog/poziom-sredniozaawansowany/',
    '/squash/blog/poziom-gram-rok': '/squash/blog/poziom-zaawansowany/',
  },
  // Artykuły-kopie kart rakiet (blog/recenzja-*) mają canonical na kartę, więc nie trafiają do sitemapy.
  integrations: [sitemap({ filter: (u) => !u.includes('/blog/recenzja-') })],
});
