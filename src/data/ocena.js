// Ocena Rakietomatu: profil rakiety na 5 osiach (0–100) i ocena ogólna = średnia osi.
// Wszystko liczymy WYŁĄCZNIE z parametrów w bazie (waga, główka, balans, sztywność, kształt, rdzeń, materiał),
// a nie z testów na korcie. Metoda jest opisana publicznie na /ocena-rakietomatu/ – zmiana wzorów = zmiana opisu.
// Osie: moc, kontrola, komfort (łagodność dla ręki), zwrotność, sweet spot (jak wybacza niecentralne uderzenia).
// Wartości osi rzutujemy na skalę 40–95, żeby żadna rakieta nie dostała „1/100” za to, że jest np. kontrolna:
// oś mówi, ILE danej cechy rakieta ma na tle innych rakiet tego sportu, a nie czy jest dobra czy zła.

const n01 = (v, min, max) => Math.min(1, Math.max(0, (v - min) / (max - min)));
const twardosc = (s = '') => (/bardzo twarda|high density/i.test(s) ? 1 : /średnio twarda/i.test(s) ? 0.75 : /twarda/i.test(s) ? 0.9 : /miękka/i.test(s) ? 0.1 : 0.5);
const balansPadel = (b = '') => (/średni\/wysoki/i.test(b) ? 0.75 : /wysoki/i.test(b) ? 1 : /niski/i.test(b) ? 0 : 0.5);
const balansSquash = (b = '') => (/wysoki/i.test(b) ? 1 : /niski/i.test(b) ? 0 : 0.5);
const KSZTALT = { 'Okrągła': 0, 'Łza': 0.5, 'Diament': 1 };
// Sztywność powierzchni: włókno szklane miękko, karbon twardziej, wyższe K (18K/24K) jeszcze twardziej.
function sztywnoscPow(f = '') {
  if (!/karbon/i.test(f)) return /kompozyt/i.test(f) ? 0.35 : 0.1;
  if (/szklane/i.test(f)) return 0.4;
  const k = parseInt((f.match(/(\d+)K/) || [])[1], 10);
  return k >= 24 ? 1 : k >= 18 ? 0.85 : k >= 12 ? 0.7 : 0.6;
}
const wagaPadel = (w = '') => {
  const liczby = String(w).match(/\d+/g)?.map(Number) ?? [];
  return liczby.length ? (liczby[0] + (liczby[1] ?? liczby[0])) / 2 : 360;
};

export const OSIE = [
  { id: 'moc', nazwa: 'Moc', opis: 'ile „darmowej” prędkości daje rakieta' },
  { id: 'kontrola', nazwa: 'Kontrola', opis: 'jak łatwo trafić tam, gdzie chcesz' },
  { id: 'komfort', nazwa: 'Komfort', opis: 'jak łagodna jest dla łokcia i nadgarstka' },
  { id: 'zwrotnosc', nazwa: 'Zwrotność', opis: 'jak szybko nią manewrujesz przy siatce i w obronie' },
  { id: 'sweetspot', nazwa: 'Sweet spot', opis: 'jak wybacza uderzenia poza środkiem' },
];

function surowe(r) {
  const x = r.liczby;
  if (r.sport === 'tenis') {
    const W = n01(x.w, 255, 330), H = n01(x.h, 95, 110), B = n01(x.b, 305, 345), RA = n01(x.ra, 58, 72);
    const N = x.n === '18x20' ? 0 : x.n === '16x20' ? 0.6 : 1;
    return {
      moc: 0.35 * RA + 0.3 * H + 0.2 * B + 0.15 * N,
      kontrola: 0.3 * (1 - H) + 0.25 * (1 - RA) + 0.25 * W + 0.2 * (1 - N),
      komfort: 0.5 * (1 - RA) + 0.25 * W + 0.25 * H,
      zwrotnosc: 0.55 * (1 - W) + 0.45 * (1 - B),
      sweetspot: 0.7 * H + 0.3 * N,
    };
  }
  if (r.sport === 'padel') {
    const K = KSZTALT[x.k] ?? 0.5, Bp = balansPadel(x.b), T = twardosc(x.r), C = sztywnoscPow(x.f), W = n01(wagaPadel(x.w), 330, 375);
    return {
      moc: 0.35 * K + 0.25 * Bp + 0.2 * T + 0.2 * C,
      kontrola: 0.4 * (1 - K) + 0.3 * (1 - Bp) + 0.15 * C + 0.15 * (1 - T),
      komfort: 0.45 * (1 - T) + 0.25 * (1 - C) + 0.15 * (1 - K) + 0.15 * (1 - W),
      zwrotnosc: 0.5 * (1 - W) + 0.5 * (1 - Bp),
      sweetspot: 0.55 * (1 - K) + 0.25 * (1 - T) + 0.2 * (1 - Bp),
    };
  }
  const W = n01(x.w, 110, 175), H = n01(x.h, 450, 500), Bs = balansSquash(x.b), O = x.k === 'Otwarty' ? 1 : 0;
  return {
    moc: 0.3 * Bs + 0.25 * H + 0.25 * O + 0.2 * W,
    kontrola: 0.35 * (1 - O) + 0.3 * (1 - H) + 0.2 * (1 - Bs) + 0.15 * W,
    komfort: 0.5 * H + 0.25 * W + 0.25 * O,
    zwrotnosc: 0.6 * (1 - W) + 0.4 * (1 - Bs),
    sweetspot: 0.6 * H + 0.4 * O,
  };
}

const cache = new WeakMap();
// { osie: {moc, kontrola, komfort, zwrotnosc, sweetspot}, ogolna }
export function ocena(r) {
  if (cache.has(r)) return cache.get(r);
  const s = surowe(r);
  const osie = Object.fromEntries(OSIE.map(({ id }) => [id, Math.round(40 + 55 * (Number.isFinite(s[id]) ? s[id] : 0.5))]));
  const ogolna = Math.round(OSIE.reduce((a, { id }) => a + osie[id], 0) / OSIE.length);
  const wynik = { osie, ogolna };
  cache.set(r, wynik);
  return wynik;
}

// Najmocniejsza cecha (do krótkiego opisu „charakteru” rakiety).
export const charakter = (r) => {
  const { osie } = ocena(r);
  const [id] = Object.entries(osie).sort((a, b) => b[1] - a[1])[0];
  return OSIE.find((o) => o.id === id);
};

// Rankingi według cech: strony /{sport}/najlepsze/<slug>/.
export const RANKINGI_CECH = [
  { slug: 'moc', os: 'moc', tytul: 'z największą mocą', h1: 'Najmocniejsze', dla: 'graczy, którzy chcą kończyć punkty mocnym uderzeniem' },
  { slug: 'kontrola', os: 'kontrola', tytul: 'do kontroli', h1: 'Najbardziej kontrolne', dla: 'graczy stawiających na precyzję i dokładne prowadzenie piłki' },
  { slug: 'komfort-lokiec', os: 'komfort', tytul: 'na łokieć tenisisty (najbardziej komfortowe)', h1: 'Najbardziej komfortowe', dla: 'osób z bólem łokcia lub nadgarstka i tych, którzy grają często' },
  { slug: 'zwrotne', os: 'zwrotnosc', tytul: 'najbardziej zwrotne', h1: 'Najbardziej zwrotne', dla: 'graczy grających dużo przy siatce, kobiet i juniorów szukających lekkiej rakiety' },
  { slug: 'wybaczajace', os: 'sweetspot', tytul: 'najbardziej wybaczające (duży sweet spot)', h1: 'Najbardziej wybaczające', dla: 'początkujących i graczy rekreacyjnych, którzy nie zawsze trafiają w środek' },
];

// Lista do rankingu cechy: bez juniorów i marek wyłącznych, tylko z ceną w PL, roczniki z ostatnich 3 lat,
// max 3 modele jednej marki, remis rozstrzyga ocena ogólna, potem niższa cena.
import { rakietyDlaSportu } from './rakiety.js';
import { oferty, MARKI_WYLACZNE } from './ceny.js';
import { jestJunior } from './poradniki.js';
export function rankingCechy(sport, os, n = 10) {
  const lista = rakietyDlaSportu(sport).filter((r) => !jestJunior(r) && !MARKI_WYLACZNE[r.marka] && oferty(r).length);
  const najnowszy = Math.max(...lista.map((r) => r.rok));
  const wynik = [], ileMarki = {};
  const posort = lista.filter((r) => r.rok >= najnowszy - 2)
    .sort((a, b) => ocena(b).osie[os] - ocena(a).osie[os] || ocena(b).ogolna - ocena(a).ogolna || oferty(a)[0].cena - oferty(b)[0].cena);
  const widziane = new Set();
  for (const r of posort) {
    const klucz = `${r.marka}|${r.model}`; // ten sam model z dwóch roczników – tylko raz
    if (widziane.has(klucz) || (ileMarki[r.marka] ?? 0) >= 3) continue;
    widziane.add(klucz); ileMarki[r.marka] = (ileMarki[r.marka] ?? 0) + 1;
    wynik.push(r);
    if (wynik.length === n) break;
  }
  return wynik;
}
