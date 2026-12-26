// Import cen z feedów produktowych sklepów (formaty: Google Merchant XML i Ceneo XML).
// Adresy feedów są niepubliczne: podajemy je w zmiennych środowiskowych (sekret GitHub Actions), nigdy w repozytorium.
//   FEED_FOREHAND=https://...         (sklep 'forehand', Google Merchant)
//   FEED_FOREHAND_CENEO=https://...   (sklep 'forehand', Ceneo – uzupełnia rakiety, których nie ma w feedzie Google)
//   FEED_SPORTRABAT=https://productdata.awin.com/datafeed/download/apikey/...  (sklep 'sportrabat', Awin Create-a-Feed, CSV, może być gzip)
// Wynik: src/data/ceny-feed.json  { data: 'D.M.RRRR', daty: {sklep: 'D.M.RRRR'}, wpisy: [[sklep, sport, marka, model, rok, cena, url], ...], pilki: [[idPiłki, sklep, cena, url], ...] }
// Uruchomienie: FEED_FOREHAND=... node scripts/import-feed.mjs
import fs from 'fs';
import zlib from 'zlib';
import { rakiety } from '../src/data/rakiety.js';
import { pilkiDane } from '../src/data/pilki-dane.js';
import { dopasuj, dopasujPilke } from './dopasuj-lib.mjs';

const FEEDY = [
  { sklep: 'forehand', nazwa: 'forehand (Google)', url: process.env.FEED_FOREHAND, format: 'google' },
  { sklep: 'forehand', nazwa: 'forehand (Ceneo)', url: process.env.FEED_FOREHAND_CENEO, format: 'ceneo' },
  { sklep: 'sportrabat', nazwa: 'sportrabat (Awin)', url: process.env.FEED_SPORTRABAT, format: 'awin' },
];
// Prosty parser CSV (cudzysłowy, przecinki i nowe linie w polach).
function csv(tekst, sep = ',') {
  const wiersze = []; let w = [], pole = '', cyt = false;
  for (let i = 0; i < tekst.length; i++) {
    const c = tekst[i];
    if (cyt) {
      if (c === '"') { if (tekst[i + 1] === '"') { pole += '"'; i++; } else cyt = false; } else pole += c;
    } else if (c === '"') cyt = true;
    else if (c === sep) { w.push(pole); pole = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && tekst[i + 1] === '\n') i++; w.push(pole); wiersze.push(w); w = []; pole = ''; }
    else pole += c;
  }
  if (pole || w.length) { w.push(pole); wiersze.push(w); }
  return wiersze;
}
const attr = (xml, n) => { const m = xml.match(new RegExp(`\\b${n}="([^"]*)"`)); return m ? m[1] : ''; };
const dekoduj = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
// Zwraca listę { tytul, typ, cena, link, dostepny } niezależnie od formatu.
function produkty(xml, format) {
  if (format === 'awin') {
    // Awin Create-a-Feed: nagłówek z nazwami kolumn (product_name, merchant_category, search_price, merchant_deep_link, in_stock…).
    const [nagl, ...rows] = csv(xml.replace(/^\uFEFF/, ''));
    const kol = (w, n) => { const i = nagl.indexOf(n); return i < 0 ? '' : (w[i] || '').trim(); };
    return rows.filter((w) => w.length > 1).map((w) => {
      const tytul = kol(w, 'product_name');
      const cena = parseFloat((kol(w, 'search_price') || kol(w, 'store_price') || kol(w, 'display_price')).replace(/[^\d.,]/g, '').replace(',', '.'));
      const stan = `${kol(w, 'in_stock')} ${kol(w, 'stock_status')}`;
      return { tytul, typ: `${kol(w, 'merchant_category')} ${kol(w, 'category_name')} ${kol(w, 'merchant_product_category_path')} ${tytul}`, cena, link: kol(w, 'merchant_deep_link'), dostepny: !/^\s*0\b|out[ _]of[ _]stock|niedost/i.test(stan) };
    });
  }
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
const pilki = [];
const daty = {};
const juzPilki = new Set();
let jakikolwiek = false;
const juz = new Set(); // sklep|klucz rakiety – pierwszy feed sklepu ma pierwszeństwo
for (const { sklep, nazwa, url, format } of FEEDY) {
  if (!url) { console.log(`${nazwa}: brak adresu feedu, pomijam`); continue; }
  const adres = url.trim().replace(/&amp;/g, '&');
  const odp = await fetch(adres, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; RakietomatFeed/1.0; +https://rakietomat.pl)', Accept: 'application/xml,text/xml,*/*' } });
  if (!odp.ok) { console.log(`${nazwa}: błąd ${odp.status}, pomijam`); continue; }
  jakikolwiek = true;
  // Awin oddaje feed zwykle jako gzip – rozpoznajemy po pierwszych bajtach.
  const bufor = Buffer.from(await odp.arrayBuffer());
  const tekst = (bufor[0] === 0x1f && bufor[1] === 0x8b ? zlib.gunzipSync(bufor) : bufor).toString('utf8');
  const d0 = new Date(); daty[sklep] = `${d0.getDate()}.${d0.getMonth() + 1}.${d0.getFullYear()}`;
  const lista = produkty(tekst, format);
  if (!lista.length) console.log(`${nazwa}: pusty wynik (adres: ${adres.length} znaków, ma klucz=: ${/klucz=\w{10,}/.test(adres)}, status ${odp.status}), ${tekst.length} znaków, typ ${odp.headers.get('content-type')}, początek: ${JSON.stringify(tekst.slice(0, 300).replace(/https?:\/\/\S+/g, '<URL>'))}`);
  let ok = 0, nowe = 0, rakiet = 0;
  const nie = [];
  let pilekOk = 0;
  for (const p of lista) {
    // Piłki: dopasowanie do listy piłek z pilki-dane.js (tylko te, które już porównujemy).
    if (/pi[łl]k|balls?\b|pelota/i.test(p.typ) && !/rakiet|racket/i.test(p.tytul)) {
      if (!p.dostepny || !(p.cena > 0) || !p.link) continue;
      const sportP = (SPORT.find(([re]) => re.test(p.typ)) || [])[1];
      const b = sportP && dopasujPilke(pilkiDane, sportP, p.tytul);
      if (b && !juzPilki.has(`${sklep}|${b.id}`)) { juzPilki.add(`${sklep}|${b.id}`); pilki.push([b.id, sklep, p.cena, p.link]); pilekOk++; }
      continue;
    }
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
  console.log(`${nazwa}: ${lista.length} produktów, rakiet dostępnych: ${rakiet}, dopasowane: ${ok} (nowe względem wcześniejszych feedów: ${nowe}), bez dopasowania: ${nie.length}, piłki dopasowane: ${pilekOk}`);
  nie.filter((n) => /^RAKIET/i.test(n)).forEach((n) => console.log('  —', n));
}
if (jakikolwiek) {
  const d = new Date();
  fs.writeFileSync(PLIK, JSON.stringify({ data: `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`, daty, wpisy, pilki }));
  console.log(`Zapisano ${wpisy.length} cen rakiet i ${pilki.length} cen piłek do src/data/ceny-feed.json`);
} else {
  console.log('Brak feedów, ceny-feed.json bez zmian');
}
