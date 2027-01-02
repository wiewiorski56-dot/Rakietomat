// Porównywarka piłek (tenis, padel, squash).
// Dane: pilki-dane.js (ceny odczytane ze sklepów; brak ceny = brak oferty, niczego nie zgadujemy).
// Linki do sklepów idą przez linkDoSklepu() z ceny.js, więc afiliacja działa tu automatycznie.

import { pilkiDane, DATA_CEN_PILEK } from './pilki-dane.js';
import { sklep } from './sklepy.js';
import { linkDoSklepu } from './ceny.js';
import { zgody } from './zdjecia.js';
import feed from './ceny-feed.json' with { type: 'json' };

// Ceny piłek z feedów sklepów (scripts/import-feed.mjs): [idPiłki, sklep, cena, url].
const zFeedu = new Map();
for (const [id, sklepId, cena, url] of feed.pilki || []) {
  if (!zFeedu.has(id)) zFeedu.set(id, []);
  zFeedu.get(id).push([sklepId, cena, url]);
}

export { DATA_CEN_PILEK };

// Rodzaje piłek w każdym sporcie (kolejność = kolejność filtrów na stronie).
export const rodzajePilek = {
  tenis: [
    { id: 'mecz', nazwa: 'Meczowe', opis: 'Piłki ciśnieniowe do meczów i normalnej gry.' },
    { id: 'trening', nazwa: 'Treningowe', opis: 'Tańsze piłki klubowe i treningowe.' },
    { id: 'dzieci', nazwa: 'Dla dzieci (stage)', opis: 'Wolniejsze piłki: czerwone (stage 3), pomarańczowe (stage 2), zielone (stage 1).' },
    { id: 'karton', nazwa: 'Kartony i worki', opis: 'Duże opakowania dla klubów, trenerów i do kosza.' },
  ],
  padel: [
    { id: 'standard', nazwa: 'Standardowe', opis: 'Uniwersalne piłki do gry rekreacyjnej i treningów.' },
    { id: 'szybkie', nazwa: 'Szybkie (speed)', opis: 'Więcej ciśnienia: szybsza gra, dla zaawansowanych i na wolne korty.' },
    { id: 'karton', nazwa: 'Kartony', opis: 'Kartony po 24 puszki dla klubów i grup.' },
  ],
  squash: [
    { id: 'dwie-zolte', nazwa: 'Dwie żółte kropki', opis: 'Najwolniejsza piłka turniejowa, dla zaawansowanych.' },
    { id: 'zolta', nazwa: 'Żółta kropka', opis: 'Dla dobrze grających klubowiczów, trochę więcej odbicia.' },
    { id: 'czerwona', nazwa: 'Czerwona kropka', opis: 'Dla średnio zaawansowanych, łatwiej utrzymać wymianę.' },
    { id: 'niebieska', nazwa: 'Niebieska kropka', opis: 'Najszybsza i największe odbicie: na początek.' },
    { id: 'karton', nazwa: 'Opakowania po 12', opis: 'Dla klubów i trenerów.' },
  ],
};

const zaokr = (n) => Math.round(n * 100) / 100;

// Lista piłek dla sportu z policzoną najtańszą ofertą i ceną za piłkę.
export function pilkiDlaSportu(sport) {
  return pilkiDane
    .filter((p) => p.sport === sport)
    .map((p) => {
      const oferty = [...p.oferty.filter(([s]) => !(zFeedu.get(p.id) || []).some(([f]) => f === s)), ...(zFeedu.get(p.id) || [])]
        .map(([sklepId, cena, url]) => ({ sklepId, sklep: sklep(sklepId)?.nazwa ?? sklepId, cena, url: linkDoSklepu(sklepId, url) }))
        .sort((a, b) => a.cena - b.cena);
      const naj = oferty[0];
      const zdj = p.zdjecie && zgody.sportano?.aktywna ? { url: p.zdjecie, zrodlo: 'Sportano', link: p.oferty.find((o) => o[0] === 'sportano')?.[2] } : null;
      return { ...p, oferty, naj, zaSztuke: zaokr(naj.cena / p.szt), oszczednosc: oferty.length > 1 ? zaokr(oferty[oferty.length - 1].cena - naj.cena) : 0, zdj };
    })
    .sort((a, b) => a.zaSztuke - b.zaSztuke);
}

export const liczbaPilek = (sport) => pilkiDane.filter((p) => p.sport === sport).length;
