import { sporty } from '../data/sporty.js';
import { rakiety } from '../data/rakiety.js';

// Indeks wyszukiwarki w nagłówku (ładowany przez Base.astro dopiero po kliknięciu w pole).
export function GET() {
  const indeks = rakiety.map((r) => ({ n: r.pelnaNazwa, s: sporty[r.sport].nazwa, u: r.url, g: r.gracze.join(', ') }));
  return new Response(JSON.stringify(indeks), { headers: { 'Content-Type': 'application/json' } });
}
