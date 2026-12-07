// Okazje cenowe (strona /promocje/, /{sport}/promocje/, karty rakiet, „okazja dnia” na Instagramie).
// Dwa rodzaje, liczone WYŁĄCZNIE z prawdziwych cen, które sami zapisujemy:
//  1. SPADKI CEN: dzisiejsza najniższa cena w polskich sklepach jest niższa od NAJNIŻSZEJ ceny z poprzednich 30 dni
//     (wzorem dyrektywy Omnibus). Procent zawsze liczymy od tej najniższej ceny, nigdy od „ceny katalogowej” ani ceny sprzed promocji ogłoszonej przez sklep.
//  2. RÓŻNICE MIĘDZY SKLEPAMI: ten sam model dziś w kilku sklepach; to nie jest obniżka, tylko różnica najtańszy vs najdroższy.
import { rakiety } from './rakiety.js';
import { oferty, afiliacja } from './ceny.js';
import { zdjecie } from './zdjecia.js';
import { wzgledem30dni, kluczRakiety, dzisiaj } from './historia.js';

const MIN_PROC = 8;   // mniejsze różnice między sklepami to szum
const MAX_PROC = 50;  // większe zwykle oznaczają złe dopasowanie wariantu – pomijamy

export const SPADEK_MIN_PROC = 5;   // spadek musi mieć co najmniej 5%…
export const SPADEK_MIN_ZL = 20;    // …i co najmniej 20 zł
const SPADEK_MAX_PROC = 50;         // więcej to zwykle błąd dopasowania wariantu

export { dzisiaj };

export function okazje(sport, limit = 30) {
  const lista = [];
  for (const r of rakiety) {
    if (sport && r.sport !== sport) continue;
    const o = oferty(r);
    if (o.length < 2) continue;
    const min = o[0].cena, max = o[o.length - 1].cena;
    const proc = Math.round(((max - min) / max) * 100);
    if (proc < MIN_PROC || proc > MAX_PROC) continue;
    lista.push({ r, o, min, max, oszczednosc: Math.round(max - min), proc });
  }
  return lista.sort((a, b) => b.oszczednosc - a.oszczednosc).slice(0, limit);
}

// Spadek ceny jednej rakiety albo null. Oferta musi nadal być na stronie (oferty(r)), żeby link prowadził do aktualnej ceny.
export function spadekCeny(r) {
  const w = wzgledem30dni(kluczRakiety(r));
  if (!w) return null;
  const o = oferty(r);
  if (!o.length) return null;
  const oferta = o.find((x) => x.sklep.id === w.teraz.sklep) || o[0];
  if (oferta.cenaRegularna !== w.teraz.cena) return null; // dane historii nieaktualne względem strony – nie ryzykujemy
  if (w.proc < SPADEK_MIN_PROC || w.roznica < SPADEK_MIN_ZL || w.proc > SPADEK_MAX_PROC) return null;
  return { r, o, oferta, ...w };
}

export function spadkiCen(sport, limit = 60) {
  const lista = [];
  for (const r of rakiety) {
    if (sport && r.sport !== sport) continue;
    const s = spadekCeny(r);
    if (s) lista.push(s);
  }
  // Najpierw największy spadek w złotówkach, przy remisie większy procent.
  return lista.sort((a, b) => b.roznica - a.roznica || b.proc - a.proc).slice(0, limit);
}

// Okazja dnia (Instagram): najlepszy spadek ceny, a gdy go nie ma, największa różnica między sklepami.
// Wynik w formacie prostym do JSON (bez obiektów rakiet).
export function okazjaDnia() {
  const sp = spadkiCen(null, 200).filter((x) => x.roznica >= 40 && x.oferta.bezposredni);
  const kandydaci = sp.map((x) => ({
    rodzaj: 'spadek', r: x.r, cena: x.teraz.cena, sklep: x.oferta.sklep.nazwa, sklepId: x.oferta.sklep.id, link: x.oferta.link,
    odniesienie: x.min30.cena, okres: x.okres, proc: x.proc, roznica: x.roznica, sklepow: x.o.length,
  }));
  if (!kandydaci.length) {
    for (const x of okazje(null, 50)) {
      if (x.oszczednosc < 40 || !x.o[0].bezposredni || !x.o.at(-1).bezposredni) continue;
      kandydaci.push({ rodzaj: 'roznica', r: x.r, cena: x.min, sklep: x.o[0].sklep.nazwa, sklepId: x.o[0].sklep.id, link: x.o[0].link, odniesienie: x.max, sklepDrogi: x.o.at(-1).sklep.nazwa, proc: x.proc, roznica: x.oszczednosc, sklepow: x.o.length });
    }
  }
  return kandydaci.map(({ r, ...k }) => ({ ...k, partner: typeof afiliacja[k.sklepId] === 'function' || !!r && oferty(r).some((o) => o.sklep.id === k.sklepId && o.kod), zdjecie: zdjecie(r)?.url ?? null, sport: r.sport, marka: r.markaNazwa, model: r.model, rok: r.rok, nazwa: r.pelnaNazwa, url: `https://rakietomat.pl${r.url}`, gracze: r.gracze }));
}
