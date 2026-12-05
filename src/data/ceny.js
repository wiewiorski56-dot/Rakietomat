// Oferty sklepów dla rakiet.
// WERSJA DEMONSTRACYJNA: ceny są generowane z ceny katalogowej, żeby pokazać wygląd porównywarki.
// Docelowo ten plik zastąpi import feedów XML ze sklepów (Ceneo-format) i linki afiliacyjne.

import { sklepyOnlineDlaSportu } from './sklepy.js';

export const CENY_DEMO = true;

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Prawdziwe ceny sprawdzone ręcznie w sklepach (slug rakiety -> sklep -> cena).
// Sprawdzone: NET Padel, 5.12.2026.
export const cenyRzeczywiste = {
  netpadel: {
    data: '5.12.2026',
    link: 'https://netpadel.pl/collections/rakiety',
    ceny: {
      'siux-diablo-pro-se-2026': 1179,
      'siux-trilogy-pro-2026': 699,
      'head-coello-junior-2026': 335,
      'siux-astra-hybrid-air-2026': 519,
      'siux-fenix-elite-6-2026': 599,
      'siux-valkiria-elite-2026': 679,
      'siux-fenix-pro-2026': 799,
      'babolat-viper-3-0-juan-lebron-2026': 1000,
      'endless-magnet-pro-2026': 899,
      'endless-magnet-react-2026': 899,
      'endless-magnet-flow-2026': 799,
      'endless-razor-pro-2026': 999,
    },
  },
};

export function oferty(rakieta) {
  const sklepy = sklepyOnlineDlaSportu(rakieta.sport);
  const wynik = [];
  for (const [id, dane] of Object.entries(cenyRzeczywiste)) {
    const cena = dane.ceny[rakieta.slug];
    const s = sklepy.find((x) => x.id === id);
    if (cena && s) wynik.push({ sklep: s, cena, dostepnosc: 'dostępna', dostawa: null, link: dane.link, prawdziwa: true, data: dane.data });
  }
  for (const s of sklepy) {
    if (s.tylkoPrawdziwe || cenyRzeczywiste[s.id]) continue;
    const h = hash(rakieta.slug + s.id);
    if (h % 100 < 45) continue; // nie każdy sklep ma każdy model
    const mnoznik = 0.8 + (h % 26) / 100; // 0.80–1.05
    const cena = Math.max(99, Math.round((rakieta.cena * mnoznik) / 10) * 10 - 1);
    wynik.push({
      sklep: s,
      cena,
      dostepnosc: h % 7 === 0 ? 'na zamówienie' : 'dostępna',
      dostawa: h % 3 === 0 ? 0 : 15 + (h % 4) * 5,
      link: s.url, // tu trafi link afiliacyjny
    });
  }
  if (wynik.length < 2) {
    // zawsze pokaż co najmniej dwa sklepy w wersji demo
    for (const s of sklepy.filter((x) => !x.tylkoPrawdziwe).slice(0, 2)) {
      if (!wynik.find((w) => w.sklep.id === s.id)) {
        wynik.push({ sklep: s, cena: Math.round(rakieta.cena / 10) * 10 - 1, dostepnosc: 'dostępna', dostawa: 15, link: s.url });
      }
    }
  }
  return wynik.sort((a, b) => a.cena - b.cena);
}

export function najnizszaCena(rakieta) {
  const o = oferty(rakieta);
  return o.length ? o[0].cena : rakieta.cena;
}

export const zl = (n) => `${n.toLocaleString('pl-PL')} zł`;
