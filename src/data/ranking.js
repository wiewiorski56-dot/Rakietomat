// Dane rankingu jednego sportu: wspólne dla strony /{sport}/ranking/ (pierwsze wiersze w HTML) i pliku /{sport}/ranking.json.
import { rakietyDlaSportu } from './rakiety.js';
import { oferty, cenaOrientacyjna } from './ceny.js';
import { odpowiednik, odpowiednikTekst } from './odpowiedniki.js';

export function daneRankingu(sport) {
  return rakietyDlaSportu(sport).map((r) => {
    const o = oferty(r);
    return { n: `${r.markaNazwa} ${r.model}`, rok: r.rok, m: r.markaNazwa, u: r.url, cena: cenaOrientacyjna(r), znana: o.length > 0, sklepy: o.length, kod: o[0]?.kod ? `−${o[0].kod.procent}% z kodem ${o[0].kod.kod}` : '', pz: r.poziom, p: r.parametry, e: !!r.ekspert, alt: o.length ? '' : (odpowiednik(r) ? odpowiednikTekst(odpowiednik(r)) : 'brak w sklepach PL') };
  });
}
