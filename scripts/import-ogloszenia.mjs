// Pobiera aktywne ogłoszenia używanych rakiet ze skryptu Apps Script (?a=ogloszenia) i zapisuje src/data/ogloszenia.json
// (dzięki temu ogłoszenia są w HTML strony i widzi je Google). Gdy funkcja jest wyłączona albo skrypt nie odpowiada,
// zostawia poprzedni plik. Katalog w przeglądarce i tak dociąga aktualną listę na żywo.
import fs from 'fs';
import { OGLOSZENIA_URL, SERWISY } from '../src/data/ogloszenia.js';

const PLIK = new URL('../src/data/ogloszenia.json', import.meta.url);
if (!OGLOSZENIA_URL) { console.log('Ogłoszenia wyłączone (OGLOSZENIA_WLACZONE / ALERT_URL) – pomijam import.'); process.exit(0); }
const tekst = (v, max) => String(v ?? '').slice(0, max);
try {
  const res = await fetch(`${OGLOSZENIA_URL}?a=ogloszenia`, { redirect: 'follow' });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const dane = await res.json();
  if (!dane || !Array.isArray(dane.ogloszenia)) throw new Error('zły format odpowiedzi');
  // Ostrożnie: tylko znane pola, przycięte długości.
  const lista = dane.ogloszenia.filter((o) => /^[a-f0-9]{8}$/.test(o.id) && /^(tenis|padel|squash)$/.test(o.sport)).slice(0, 500).map((o) => ({
    id: o.id, sport: o.sport, slug: /^[a-z0-9-]{3,140}$/.test(o.slug || '') ? o.slug : undefined, model: o.model ? tekst(o.model, 120) : undefined,
    tytul: tekst(o.tytul, 80), stan: ['nowa', 'jak-nowa', 'dobry', 'uzywana'].includes(o.stan) ? o.stan : 'dobry', cena: Math.round(Number(o.cena)) || 0, neg: !!o.neg,
    miasto: tekst(o.miasto, 40), wysylka: !!o.wysylka, odbior: !!o.odbior, uchwyt: o.uchwyt ? tekst(o.uchwyt, 6) : undefined, opis: tekst(o.opis, 1500),
    link: /^https:\/\/(www\.|m\.)?(vinted\.pl|allegro\.pl|allegrolokalnie\.pl|olx\.pl)\/[^\s?#"<>]{5,300}$/.test(o.link || '') ? o.link : '',
    serwis: Object.values(SERWISY).includes(o.serwis) ? o.serwis : '',
    zdjecia: (Array.isArray(o.zdjecia) ? o.zdjecia : []).filter((z) => /^[\w-]{10,80}$/.test(z)).slice(0, 5), podpis: tekst(o.podpis, 30), data: tekst(o.data, 10),
  })).filter((o) => o.cena > 0 && o.zdjecia.length && o.link && o.serwis);
  fs.writeFileSync(PLIK, JSON.stringify({ data: new Date().toISOString().slice(0, 10), ogloszenia: lista }, null, 1));
  console.log(`Ogłoszenia: ${lista.length} aktywnych.`);
} catch (e) {
  console.log('::warning::Nie udało się pobrać ogłoszeń: ' + e.message + ' – zostaje poprzedni plik.');
}
