// Gdy rakiety nie ma w żadnym sprawdzanym polskim sklepie, wskazujemy najbliższy model
// tej samej marki i serii, który ma prawdziwą cenę (zwykle nowszą wersję tej samej ramy).
import { rakiety } from './rakiety.js';
import { oferty, zl } from './ceny.js';

const POMIJAJ = /^(v\d+|gen|\d\.\d|20\d\d|'\d\d|\d\d?k|xtrem|alum|pro|edt|edition)$/;
const tokeny = (m) => m.toLowerCase().replace(/[()]/g, ' ').split(/\s+/).filter((t) => t && !POMIJAJ.test(t));

const pamiec = new Map();
export function odpowiednik(r) {
  if (pamiec.has(r.slug)) return pamiec.get(r.slug);
  let wynik = null;
  if (!oferty(r).length) {
    const moje = tokeny(r.model);
    let najlepszy = -Infinity;
    for (const k of rakiety) {
      if (k.slug === r.slug || k.sport !== r.sport || k.marka !== r.marka || k.seria !== r.seria) continue;
      if (/junior|jr|\b2[1-6]\b/i.test(k.model) && !/junior|jr/i.test(r.model)) continue;
      if (k.poziom[1] < r.poziom[0] || k.poziom[0] > r.poziom[1]) continue; // inny poziom gracza
      const w1 = parseInt(r.parametry?.waga), w2 = parseInt(k.parametry?.waga);
      if (w1 && w2 && Math.abs(w1 - w2) > 20) continue; // wyraźnie inna waga
      const o = oferty(k);
      if (!o.length) continue;
      if (r.cena && (o[0].cena < r.cena * 0.6 || o[0].cena > r.cena * 1.8)) continue; // inna półka cenowa = inna rakieta
      const jego = tokeny(k.model);
      const wspolne = moje.filter((t) => jego.includes(t)).length;
      const nadmiar = jego.filter((t) => !moje.includes(t)).length;
      const brakuje = moje.filter((t) => !jego.includes(t)).length;
      if (nadmiar && brakuje) continue; // inny wariant (np. Flow vs Hype, 305 vs 300)
      const liczby = (t) => t.filter((x) => /^\d/.test(x));
      const rozneLiczby = liczby(moje).length && liczby(jego).length && !liczby(moje).some((x) => liczby(jego).includes(x)) ? 1 : 0;
      const pkt = wspolne * 10 - nadmiar * 4 - rozneLiczby * 7 - Math.abs(k.rok - r.rok) + (k.rok >= r.rok ? 2 : 0);
      if (pkt > najlepszy) { najlepszy = pkt; wynik = { r: k, cena: o[0].cena, nowsza: k.rok > r.rok && !nadmiar, starsza: k.rok < r.rok && !nadmiar }; }
    }
    if (wynik && najlepszy < 0) wynik = null;
  }
  pamiec.set(r.slug, wynik);
  return wynik;
}

export const rodzaj = (x) => (x.nowsza ? 'Nowsza wersja' : x.starsza ? 'Poprzednia wersja' : 'Podobny model');
export const odpowiednikTekst = (x) => `${rodzaj(x)} od ${zl(x.cena)}`;

// Tekst ceny na kafelkach: prawdziwa cena, a gdy jej brak, cena odpowiednika albo uczciwe „brak w PL”.
export function cenaTekstPelny(r) {
  const o = oferty(r);
  if (o.length) return `od ${zl(o[0].cena)}${o[0].kod ? ' z kodem' : ''}`;
  const x = odpowiednik(r);
  return x ? odpowiednikTekst(x) : 'Brak w sklepach PL';
}
