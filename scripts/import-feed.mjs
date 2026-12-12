// Import cen z feedów produktowych sklepów (formaty: Google Merchant XML i Ceneo XML).
// Adresy feedów są niepubliczne: podajemy je w zmiennych środowiskowych (sekret GitHub Actions), nigdy w repozytorium.
//   FEED_FOREHAND=https://...         (sklep 'forehand', Google Merchant)
//   FEED_FOREHAND_CENEO=https://...   (sklep 'forehand', Ceneo – uzupełnia rakiety, których nie ma w feedzie Google)
// Wynik: src/data/ceny-feed.json  { data: 'D.M.RRRR', wpisy: [[sklep, sport, marka, model, rok, cena, url], ...] }
// Uruchomienie: FEED_FOREHAND=... node scripts/import-feed.mjs
import fs from 'fs';
import { rakiety } from '../src/data/rakiety.js';
import { dopasuj } from './dopasuj-lib.mjs';

const FEEDY = [
  { sklep: 'forehand', nazwa: 'forehand (Google)', url: process.env.FEED_FOREHAND, format: 'google' },
  { sklep: 'forehand', nazwa: 'forehand (Ceneo)', url: process.env.FEED_FOREHAND_CENEO, format: 'ceneo' },
];
const attr = (xml, n) => { const m = xml.match(new RegExp(`\\b${n}="([^"]*)"`)); return m ? m[1] : ''; };
const dekoduj = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
// Zwraca listę { tytul, typ, cena, link, dostepny } niezależnie od formatu.
function produkty(xml, format) {
  if (format === 'ceneo') {
    return xml.split(/<o\s/).slice(1).map((it) => {
      const tytul = dekoduj(tag(it, 'name'));
      return { tytul, typ: `${dekoduj(tag(it, 'cat'))} ${tytul}`, cena: parseFloat(attr(it, 'price').replace(',', '.')), link: dekoduj(attr(it, 'url')), dostepny: attr(it, 'avail') !== '99' && attr(it, 'stock') !== '0' };
    });
  }
  return xml.split(/<item>|<entry>/).slice(1).map((it) => {
    const tytul = dekoduj(tag(it, 'title'));
    return { tytul, typ: `${tag(it, 'product_type')} ${tytul}`, cena: parseFloat((tag(it, 'sale_price') || tag(it, 'price')).replace(',', '.')), link: dekoduj(tag(it, 'link')), dostepny: !/out[ _]of[ _]stock|niedost/i.test(tag(it, 'availability')) };
  });
}
const PLIK = new URL('../src/data/ceny-feed.json', import.meta.url);
const tag = (xml, n) => {
  const m = xml.match(new RegExp(`<(?:g:)?${n}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</(?:g:)?${n}>`));
  return m ? m[1].trim() : '';
};
const SPORT = [[/padel|padl/i, 'padel'], [/squash/i, 'squash'], [/tenis|tennis/i, 'tenis']];

const wpisy = [];
let jakikolwiek = false;
const juz = new Set(); // sklep|klucz rakiety – pierwszy feed sklepu ma pierwszeństwo
for (const { sklep, nazwa, url, format } of FEEDY) {
  if (!url) { console.log(`${nazwa}: brak adresu feedu, pomijam`); continue; }
  const adres = url.trim().replace(/&amp;/g, '&');
  const odp = await fetch(adres, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; RakietomatFeed/1.0; +https://rakietomat.pl)', Accept: 'application/xml,text/xml,*/*' } });
  if (!odp.ok) { console.log(`${nazwa}: błąd ${odp.status}, pomijam`); continue; }
  jakikolwiek = true;
  const tekst = await odp.text();
  const lista = produkty(tekst, format);
  if (!lista.length) console.log(`${nazwa}: pusty wynik (adres: ${adres.length} znaków, ma klucz=: ${/klucz=\w{10,}/.test(adres)}, status ${odp.status}), ${tekst.length} znaków, typ ${odp.headers.get('content-type')}, początek: ${JSON.stringify(tekst.slice(0, 300).replace(/https?:\/\/\S+/g, '<URL>'))}`);
  let ok = 0, nowe = 0, rakiet = 0;
  const nie = [];
  for (const p of lista) {
    if (!/rakiet|racket|pala/i.test(p.typ)) continue;
    if (!p.dostepny) continue;
    const sport = (SPORT.find(([re]) => re.test(p.typ)) || [])[1];
    if (!sport || !(p.cena > 0) || !p.link) continue;
    rakiet++;
    const r = dopasuj(rakiety, sport, p.tytul, p.cena);
    if (!r) { nie.push(p.tytul); continue; }
    ok++;
    const k = `${sklep}|${r.sport}|${r.marka}|${r.model}|${r.rok}`;
    if (juz.has(k)) continue;
    juz.add(k); nowe++;
    wpisy.push([sklep, r.sport, r.marka, r.model, r.rok, p.cena, p.link]);
  }
  console.log(`${nazwa}: ${lista.length} produktów, rakiet dostępnych: ${rakiet}, dopasowane: ${ok} (nowe względem wcześniejszych feedów: ${nowe}), bez dopasowania: ${nie.length}`);
  nie.filter((n) => /^RAKIET/i.test(n)).forEach((n) => console.log('  —', n));
}
if (jakikolwiek) {
  const d = new Date();
  fs.writeFileSync(PLIK, JSON.stringify({ data: `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`, wpisy }));
  console.log(`Zapisano ${wpisy.length} cen do src/data/ceny-feed.json`);
} else {
  console.log('Brak feedów, ceny-feed.json bez zmian');
}
