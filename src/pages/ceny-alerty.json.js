import { rakiety } from '../data/rakiety.js';
import { oferty } from '../data/ceny.js';

// Aktualne najniższe ceny dla skryptu alertów (Apps Script czyta ten plik raz dziennie).
// Format: { data, ceny: { slug: [cena, sklep, nazwa, adres] } }. Rakiety bez ceny mają cenę null.
export function GET() {
  const ceny = {};
  for (const r of rakiety) {
    const o = oferty(r)[0];
    ceny[r.slug] = [o ? o.cena : null, o ? o.sklep.nazwa : null, r.pelnaNazwa, `https://rakietomat.pl${r.url}`];
  }
  return new Response(JSON.stringify({ data: new Date().toISOString().slice(0, 10), ceny }), { headers: { 'Content-Type': 'application/json' } });
}
