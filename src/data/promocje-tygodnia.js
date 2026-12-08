// „Promocje tygodnia”: cotygodniowe wydanie (środa) najlepszych okazji ze wszystkich sportów.
// Wydanie nosi datę ostatniej środy, ale ceny i lista liczą się codziennie od nowa (strona buduje się co rano):
// rakieta, której promocja się skończyła, znika z listy – nie pokazujemy nieaktualnych cen.
// Źródło: spadki cen względem najniższej ceny z 30 dni (Omnibus) i różnice między sklepami (src/data/okazje.js).
import { spadkiCen, okazje } from './okazje.js';
import { dzisiaj } from './historia.js';
import { zdjecie } from './zdjecia.js';
import { listaSportow } from './sporty.js';

export const ILE = 12;
export const START = '2026-12-09'; // pierwsze wydanie
const MAX_NA_SPORT = 6; // żeby jeden sport nie zajął całej listy; z jednej serii (np. Nox AT10) tylko jedna rakieta

// Ostatnia środa (RRRR-MM-DD) nie późniejsza niż dzień ostatniego zapisu cen (albo dziś).
export function sroda(dzien = dzisiaj || new Date().toISOString().slice(0, 10)) {
  const d = new Date(dzien + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() - 3 + 7) % 7));
  return d.toISOString().slice(0, 10);
}

export function promocjeTygodnia() {
  const naSport = Object.fromEntries(listaSportow.map((s) => [s.id, 0]));
  const lista = [];
  // Tylko oferty z linkiem do konkretnego produktu (jak „okazja dnia” na IG) – lista sklepu to zbyt słaby dowód ceny.
  const dodaj = (x) => { if (!x.oferta.bezposredni || lista.length >= ILE || naSport[x.r.sport] >= MAX_NA_SPORT || lista.some((y) => y.r.sport === x.r.sport && y.r.marka === x.r.marka && y.r.seria === x.r.seria)) return; naSport[x.r.sport]++; lista.push(x); };
  for (const x of spadkiCen(null, 200)) dodaj({ rodzaj: 'spadek', r: x.r, cena: x.oferta.cena, oferta: x.oferta, odniesienie: x.min30.cena, okres: x.okres, proc: x.proc, roznica: x.roznica, sklepow: x.o.length });
  for (const x of okazje(null, 200)) dodaj({ rodzaj: 'roznica', r: x.r, cena: x.o[0].cena, oferta: x.o[0], odniesienie: x.max, sklepDrogi: x.o.at(-1).sklep.nazwa, proc: x.proc, roznica: x.oszczednosc, sklepow: x.o.length });
  const w = sroda();
  return { wydanie: w < START ? START : w, pierwsze: w < START, lista };
}

// Wersja do JSON (generator posta na Instagram, /promocje-tygodnia.json).
export function promocjeTygodniaJSON() {
  const { wydanie, pierwsze, lista } = promocjeTygodnia();
  return {
    wydanie, przedPierwszym: pierwsze, dzien: dzisiaj,
    lista: lista.map((x) => ({
      rodzaj: x.rodzaj, sport: x.r.sport, nazwa: x.r.pelnaNazwa, marka: x.r.markaNazwa, model: x.r.model, rok: x.r.rok,
      url: `https://rakietomat.pl${x.r.url}`, zdjecie: zdjecie(x.r)?.url ?? null,
      cena: x.cena, sklep: x.oferta.sklep.nazwa, link: x.oferta.link, bezposredni: !!x.oferta.bezposredni,
      kod: x.oferta.kod ? x.oferta.kod.kod : null, partner: !!x.oferta.sklep.partner || !!x.oferta.kod,
      odniesienie: x.odniesienie, okres: x.okres ?? null, sklepDrogi: x.sklepDrogi ?? null, proc: x.proc, roznica: x.roznica, sklepow: x.sklepow,
    })),
  };
}
