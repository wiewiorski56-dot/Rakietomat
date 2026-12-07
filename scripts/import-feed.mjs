// Import cen z feedów produktowych sklepów (format Google Merchant XML).
// Adresy feedów są niepubliczne: podajemy je w zmiennych środowiskowych (sekret GitHub Actions), nigdy w repozytorium.
//   FEED_FOREHAND=https://...   (sklep 'forehand')
// Wynik: src/data/ceny-feed.json  { data: 'D.M.RRRR', wpisy: [[sklep, sport, marka, model, rok, cena, url], ...] }
// Uruchomienie: FEED_FOREHAND=... node scripts/import-feed.mjs
import fs from 'fs';
import { rakiety } from '../src/data/rakiety.js';
import { dopasuj } from './dopasuj-lib.mjs';

const FEEDY = { forehand: process.env.FEED_FOREHAND };
const PLIK = new URL('../src/data/ceny-feed.json', import.meta.url);
const tag = (xml, n) => {
  const m = xml.match(new RegExp(`<(?:g:)?${n}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</(?:g:)?${n}>`));
  return m ? m[1].trim() : '';
};
const SPORT = [[/padel|padl/i, 'padel'], [/squash/i, 'squash'], [/tenis|tennis/i, 'tenis']];

const wpisy = [];
let jakikolwiek = false;
for (const [sklep, url] of Object.entries(FEEDY)) {
  if (!url) { console.log(`${sklep}: brak adresu feedu, pomijam`); continue; }
  const odp = await fetch(url);
  if (!odp.ok) { console.log(`${sklep}: błąd ${odp.status}, pomijam`); continue; }
  jakikolwiek = true;
  const xml = await odp.text();
  const itemy = xml.split(/<item>|<entry>/).slice(1);
  let ok = 0;
  const nie = [];
  for (const it of itemy) {
    const tytul = tag(it, 'title').replace(/&amp;/g, '&');
    const typ = `${tag(it, 'product_type')} ${tytul}`;
    if (!/rakiet|racket|pala/i.test(typ)) continue;
    if (/out[ _]of[ _]stock|niedost/i.test(tag(it, 'availability'))) continue;
    const sport = (SPORT.find(([re]) => re.test(typ)) || [])[1];
    const cena = parseFloat((tag(it, 'sale_price') || tag(it, 'price')).replace(',', '.'));
    const link = tag(it, 'link').replace(/&amp;/g, '&');
    if (!sport || !(cena > 0) || !link) continue;
    const r = dopasuj(rakiety, sport, tytul);
    if (r) { wpisy.push([sklep, r.sport, r.marka, r.model, r.rok, cena, link]); ok++; } else nie.push(tytul);
  }
  console.log(`${sklep}: ${itemy.length} produktów, dopasowane rakiety: ${ok}, bez dopasowania: ${nie.length}`);
  nie.filter((n) => /^RAKIET/i.test(n)).forEach((n) => console.log('  —', n));
}
if (jakikolwiek) {
  const d = new Date();
  fs.writeFileSync(PLIK, JSON.stringify({ data: `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`, wpisy }));
  console.log(`Zapisano ${wpisy.length} cen do src/data/ceny-feed.json`);
} else {
  console.log('Brak feedów, ceny-feed.json bez zmian');
}
