// Składa dane jednego wpisu-poradnika (poziom, budżet, prezent, specjalny): grupy rakiet, FAQ, linki.
import { sporty, poziomy, budzety } from './sporty.js';
import { poradyPoziom } from './blog.js';
import { naPoziom, wBudzecie, grupyPrezent, grupySpecjalne, cenaMin } from './poradniki.js';
import { tresciPoziom, tresciBudzet, faqBudzet, prezenty, faqPrezent, specjalne } from './poradniki-tresci.js';
import { paryDlaSportu } from './porownania.js';
import { oferty } from './ceny.js';

const rok = new Date().getFullYear();

export function zbudujPoradnik(w) {
  const s = sporty[w.sport];
  let filar = false, grupy = [], faq = [], wstep = [], sekcje = [], bledy = [], sciaga = null, tabela = null, uwaga = null, prezent = null;
  if (w.typ === 'prezent') {
    prezent = prezenty[w.sport];
    grupy = grupyPrezent(w.sport);
    faq = faqPrezent(s, prezent);
  } else if (w.typ === 'specjalny') {
    const x = specjalne[w.klucz];
    wstep = x.wstep; sekcje = x.sekcje; tabela = x.tabela ?? null; faq = x.faq; filar = !!x.filar;
    grupy = grupySpecjalne(w.klucz);
  } else if (w.kategoria === 'poziom') {
    const t = tresciPoziom[w.sport][w.poziom.id];
    wstep = t.wstep; sekcje = t.sekcje; bledy = t.bledy; faq = t.faq;
    sciaga = poradyPoziom[w.sport][w.poziom.id];
    grupy = [{ h: `Najlepsze ${s.rakiety} dla ${w.poziom.dopelniacz} – zestawienie ${rok}`, rakiety: naPoziom(w.sport, w.poziom.id), glowna: true }];
  } else if (w.kategoria === 'budzet') {
    const t = tresciBudzet[w.sport][w.budzet];
    wstep = [t.wstep]; uwaga = t.uwaga;
    const p = w.budzet <= 500 ? 1 : w.budzet <= 1000 ? 2 : 3;
    sciaga = poradyPoziom[w.sport][p];
    faq = faqBudzet(s, w.budzet);
    grupy = [{ h: `Najlepsze ${s.rakiety} do ${w.budzet} zł – ranking ${rok}`, rakiety: wBudzecie(w.sport, w.budzet), glowna: true }];
  }
  const wszystkie = [...new Set(grupy.flatMap((g) => g.rakiety))];
  const sklepy = new Set(wszystkie.flatMap((r) => oferty(r).map((o) => o.sklep.id)));
  // Porównania „X vs Y” z rakietami z tego wpisu, potem klasyki sportu.
  const pary = paryDlaSportu(w.sport);
  const zWpisu = pary.filter((p) => wszystkie.includes(p.a) || wszystkie.includes(p.b));
  const porownania = [...new Set([...zWpisu, ...pary.filter((p) => p.klasyk)])].slice(0, 6);
  // Szybka odpowiedź na górze: 3 pierwsze rakiety z głównej grupy.
  const skrot = w.typ === 'prezent' || w.typ === 'specjalny'
    ? grupy.filter((g) => g.rakiety.length).map((g) => ({ r: g.rakiety[0], t: g.h.replace(/ \(.*\)$/, '') })).slice(0, 5)
    : ((grupy.find((g) => g.glowna) ?? grupy[0])?.rakiety.slice(0, 3) ?? []).map((r) => ({ r }));
  // Filar: lista wszystkich poradników sportu (poziom, budżet, specjalne).
  const poradnikiSportu = [];
  if (filar) {
    for (const p of poziomy) poradnikiSportu.push({ t: `Rakieta dla ${p.dopelniacz}`, u: `/${w.sport}/blog/poziom-${p.slug}/` });
    for (const b of budzety) poradnikiSportu.push({ t: `Najlepsze ${s.rakiety} do ${b} zł`, u: `/${w.sport}/blog/rakieta-do-${b}-zl/` });
    for (const [k, x] of Object.entries(specjalne)) if (x.sport === w.sport && !x.filar) poradnikiSportu.push({ t: x.tytul.split(':')[0], u: `/${w.sport}/blog/${k.split('/')[1]}/` });
    if (prezenty[w.sport]) poradnikiSportu.push({ t: prezenty[w.sport].tytul.split(':')[0], u: `/${w.sport}/blog/${prezenty[w.sport].slug}/` });
  }
  return { filar, poradnikiSportu, s, grupy, wszystkie, faq, wstep, sekcje, bledy, sciaga, tabela, uwaga, prezent, porownania, skrot, liczbaSklepow: sklepy.size };
}

// Linki „Zobacz też” w obrębie sportu (bez nowych kategorii: tylko poziom/budżet/narzędzia).
export function powiazane(w) {
  const sp = w.sport, l = [];
  for (const [k, x] of Object.entries(specjalne)) if (x.sport === sp && x.filar && w.klucz !== k) l.push({ t: `📘 ${x.tytul.split('?')[0]}?`, u: `/${sp}/blog/${k.split('/')[1]}/` });
  if (w.kategoria === 'budzet' && w.budzet) {
    const i = budzety.indexOf(w.budzet);
    if (i > 0) l.push({ t: `Rakiety do ${budzety[i - 1]} zł`, u: `/${sp}/blog/rakieta-do-${budzety[i - 1]}-zl/` });
    if (i < budzety.length - 1) l.push({ t: `Rakiety do ${budzety[i + 1]} zł`, u: `/${sp}/blog/rakieta-do-${budzety[i + 1]}-zl/` });
  }
  for (const p of poziomy) if (!(w.kategoria === 'poziom' && w.poziom?.id === p.id)) l.push({ t: `Dla ${p.dopelniacz}`, u: `/${sp}/blog/poziom-${p.slug}/` });
  if (w.typ !== 'prezent' && prezenty[sp]) l.push({ t: `🎁 ${prezenty[sp].tytul.split(':')[0]}`, u: `/${sp}/blog/${prezenty[sp].slug}/` });
  for (const [k, x] of Object.entries(specjalne)) if (x.sport === sp && !x.filar && w.klucz !== k) l.push({ t: x.tytul.split(':')[0], u: `/${sp}/blog/${k.split('/')[1]}/` });
  l.push({ t: '🎯 Dobieracz rakiety', u: `/${sp}/dobierz/` }, { t: 'Ranking i filtry', u: `/${sp}/ranking/` }, { t: 'Wszystko o rakietach', u: `/${sp}/poradnik/` }, { t: 'Promocje: największe różnice cen', u: '/promocje/' });
  return l;
}

export { cenaMin };

// Odwrotny indeks: w których poradnikach jest dana rakieta (linki z karty rakiety do zestawień).
let indeksPoradnikow = null;
export async function poradnikiRakiety(r) {
  if (!indeksPoradnikow) {
    const { wpisy } = await import('./blog.js');
    indeksPoradnikow = new Map();
    for (const sp of ['tenis', 'padel', 'squash']) {
      for (const w of wpisy(sp)) {
        if (w.rakieta) continue;
        for (const x of zbudujPoradnik(w).wszystkie) {
          if (!indeksPoradnikow.has(x)) indeksPoradnikow.set(x, []);
          indeksPoradnikow.get(x).push({ t: w.tytul, u: `/${sp}/blog/${w.slug}/` });
        }
      }
    }
  }
  return indeksPoradnikow.get(r) ?? [];
}
