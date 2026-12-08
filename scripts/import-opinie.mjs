// Pobiera zatwierdzone opinie graczy ze skryptu Apps Script (?a=opinie) i zapisuje src/data/opinie.json.
// Gdy funkcja jest wyłączona albo skrypt nie odpowiada, zostawia poprzedni plik (strona buduje się dalej).
import fs from 'fs';
import { OPINIE_URL } from '../src/data/opinie.js';

const PLIK = new URL('../src/data/opinie.json', import.meta.url);
if (!OPINIE_URL) { console.log('Opinie wyłączone (OPINIE_WLACZONE / ALERT_URL) – pomijam import.'); process.exit(0); }
try {
  const res = await fetch(`${OPINIE_URL}?a=opinie`, { redirect: 'follow' });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const dane = await res.json();
  if (!dane || typeof dane.opinie !== 'object') throw new Error('zły format odpowiedzi');
  // Ostrożnie: tylko znane pola, przycięte długości.
  const czyste = {};
  let n = 0;
  for (const [klucz, lista] of Object.entries(dane.opinie)) {
    if (!/^(tenis|padel|squash)\/[a-z0-9-]{3,140}$/.test(klucz) || !Array.isArray(lista)) continue;
    czyste[klucz] = lista.slice(0, 50).map((o) => ({
      n: String(o.n || 'Gracz').slice(0, 30), o: Math.min(5, Math.max(1, Math.round(Number(o.o) || 0))),
      p: [1, 2, 3].includes(Number(o.p)) ? Number(o.p) : null, s: ['krotko', 'srednio', 'dlugo'].includes(o.s) ? o.s : null,
      t: String(o.t || '').slice(0, 1200), d: String(o.d || '').slice(0, 10), odp: o.odp ? String(o.odp).slice(0, 600) : undefined,
    })).filter((o) => o.o && o.t);
    n += czyste[klucz].length;
  }
  fs.writeFileSync(PLIK, JSON.stringify({ data: new Date().toISOString().slice(0, 10), opinie: czyste }, null, 1));
  console.log(`Opinie: ${n} zatwierdzonych dla ${Object.keys(czyste).length} rakiet.`);
} catch (e) {
  console.log('::warning::Nie udało się pobrać opinii: ' + e.message + ' – zostaje poprzedni plik.');
}
