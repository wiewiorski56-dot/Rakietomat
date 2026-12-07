// Historia cen rakiet (do okazji i „najniższej ceny z 30 dni”).
// Plik historia-cen.json uzupełnia codziennie GitHub Actions (scripts/historia-cen.mjs) i trzyma go na gałęzi `dane-ceny`.
// W repozytorium leży pusty plik: lokalnie strona buduje się bez historii (sekcje spadków cen są wtedy ukryte).
// Format: { dni: ['RRRR-MM-DD', ...], ceny: { 'sport|marka|model|rok': { sklepId: [['RRRR-MM-DD', cena | null], ...] } } }
// Ceny to punkty zmiany: cena obowiązuje od daty do następnego punktu; null = oferta zniknęła. Ceny regularne (bez naszych kodów).
import historia from './historia-cen.json' with { type: 'json' };

export const dni = historia.dni || [];
export const dzisiaj = dni.at(-1) || null;
const ceny = historia.ceny || {};

export const kluczRakiety = (r) => `${r.sport}|${r.marka}|${r.model}|${r.rok}`;

// Cena w sklepie w danym dniu (null, gdy oferty nie było lub dzień sprzed śledzenia).
export function cenaWSklepie(punkty, dzien) {
  let cena = null;
  for (const [d, c] of punkty) { if (d > dzien) break; cena = c; }
  return cena;
}

// Najniższa cena wśród sklepów w danym dniu: { cena, sklep } albo null.
export function najnizszaWDniu(klucz, dzien) {
  const s = ceny[klucz];
  if (!s) return null;
  let best = null;
  for (const [sklep, punkty] of Object.entries(s)) {
    const c = cenaWSklepie(punkty, dzien);
    if (c != null && (!best || c < best.cena)) best = { cena: c, sklep };
  }
  return best;
}

export const minusDni = (dzien, n) => { const d = new Date(dzien + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - n); return d.toISOString().slice(0, 10); };
export const dataPL = (dzien) => { const [y, m, d] = dzien.split('-'); return `${+d}.${+m}.${y}`; };

// Seria najniższych cen dzień po dniu (do wykresu): [{ dzien, cena, sklep }].
export function seria(klucz, ileDni = 90) {
  if (!dzisiaj || !ceny[klucz]) return [];
  const od = minusDni(dzisiaj, ileDni);
  return dni.filter((d) => d > od).map((d) => ({ dzien: d, ...(najnizszaWDniu(klucz, d) || { cena: null, sklep: null }) }));
}

// Podsumowanie ceny względem poprzednich 30 dni (wzorem dyrektywy Omnibus: punkt odniesienia to NAJNIŻSZA cena z 30 dni przed dniem dzisiejszym).
// Zwraca null, gdy brak danych z wcześniejszych dni.
export function wzgledem30dni(klucz) {
  if (!dzisiaj) return null;
  const teraz = najnizszaWDniu(klucz, dzisiaj);
  if (!teraz) return null;
  const od = minusDni(dzisiaj, 30);
  const wczesniej = dni.filter((d) => d >= od && d < dzisiaj);
  let min30 = null, pierwszy = null;
  for (const d of wczesniej) {
    const x = najnizszaWDniu(klucz, d);
    if (!x) continue;
    if (!pierwszy) pierwszy = d;
    if (!min30 || x.cena < min30.cena) min30 = { ...x, dzien: d };
  }
  if (!min30) return null;
  // Czy już tyle śledzimy, żeby uczciwie pisać „z 30 dni”? Jeśli nie, piszemy „od <data>”.
  const pelne30 = dni[0] <= od;
  return { teraz, min30, pierwszy, pelne30, okres: pelne30 ? 'z ostatnich 30 dni' : `od ${dataPL(pierwszy)}`, roznica: Math.round((min30.cena - teraz.cena) * 100) / 100, proc: Math.round(((min30.cena - teraz.cena) / min30.cena) * 100) };
}
