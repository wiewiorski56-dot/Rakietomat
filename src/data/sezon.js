// Sezonowy pasek „Prezenty na święta” na stronie głównej i w zakładkach sportów.
// Włączony za zgodą Michała 7.12. WYŁĄCZYĆ po 24.12 (PASEK_SWIETA = false).
export const PASEK_SWIETA = false;
// Lekki świąteczny wygląd (czapka Mikołaja na logo, kilka śnieżynek w nagłówku). Wyłącza się razem z paskiem.
export const SWIATECZNY_WYGLAD = PASEK_SWIETA;
export const prezentyLinki = [
  { sport: 'tenis', t: 'Prezent dla tenisisty', u: '/tenis/blog/prezent-dla-tenisisty/' },
  { sport: 'padel', t: 'Prezent dla padlisty', u: '/padel/blog/prezent-dla-padlisty/' },
  { sport: 'squash', t: 'Prezent dla squashisty', u: '/squash/blog/prezent-dla-squashisty/' },
];
