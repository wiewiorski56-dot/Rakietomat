import { rakiety } from '../../data/rakiety.js';
import { najnizszaCena } from '../../data/ceny.js';
import { OGLOSZENIA_WIDOCZNE } from '../../data/ogloszenia.js';

// Lista rakiet dla działu „Używane”: podpowiedzi modelu w formularzu i „nowa kosztuje od…” przy ogłoszeniach.
export function getStaticPaths() { return OGLOSZENIA_WIDOCZNE ? [{ params: { plik: 'rakiety' } }] : []; }
export function GET() {
  const lista = rakiety.map((r) => ({ s: r.slug, sp: r.sport, n: r.pelnaNazwa, u: r.url, c: najnizszaCena(r) ?? null }));
  return new Response(JSON.stringify(lista), { headers: { 'Content-Type': 'application/json' } });
}
