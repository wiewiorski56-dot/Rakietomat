// Silnik poradników zakupowych: wybór rakiet do zestawień, oznaczenia, krótkie uzasadnienia z danych.
// Do zestawień trafiają TYLKO rakiety z prawdziwą ceną w polskim sklepie (oferty z ceny-sklepy.js / feedów).
import { rakietyDlaSportu } from './rakiety.js';
import { oferty, zl } from './ceny.js';
import { budzety, poziomy } from './sporty.js';

export const cenaMin = (r) => oferty(r)[0]?.cena ?? null;
const num = (v) => parseInt(String(v), 10);
export const waga = (r) => num(r.liczby.w);

export function jestJunior(r) {
  if (/junior|\bjr\b|kids|girl|\bboy\b/i.test(r.model)) return true;
  return r.sport === 'tenis' && /(^|\s)(19|21|23|24|25|26)(\s|$)/.test(r.model);
}
export const dlugoscJunior = (r) => { const m = r.model.match(/(^|\s)(19|21|23|24|25|26)(\s|$)/); return m ? num(m[2]) : null; };

export function wynik(r) {
  const o = oferty(r).length;
  return o * 2 + (r.gracze.length ? 2 : 0) + (r.ekspert ? 2 : 0) + (r.rok >= 2026 ? 2 : r.rok === 2025 ? 1 : 0);
}

// Najlepsze n rakiet z różnorodnością: max 2 z marki, 1 z serii (o ile wystarczy kandydatów).
export function wybierz(lista, n = 10, sortuj = (a, b) => wynik(b) - wynik(a) || cenaMin(a) - cenaMin(b)) {
  const kand = lista.filter((r) => cenaMin(r) != null).sort(sortuj);
  const out = [], marki = new Map(), serie = new Set();
  for (const r of kand) {
    if (out.length >= n) break;
    if ((marki.get(r.marka) ?? 0) >= 2 || serie.has(r.marka + r.seria)) continue;
    out.push(r); marki.set(r.marka, (marki.get(r.marka) ?? 0) + 1); serie.add(r.marka + r.seria);
  }
  for (const r of kand) { if (out.length >= n) break; if (!out.includes(r)) out.push(r); }
  return out;
}

export function naPoziom(sport, p, n = 10) {
  return wybierz(rakietyDlaSportu(sport).filter((r) => !jestJunior(r) && r.poziom[0] <= p && r.poziom[1] >= p), n);
}
export function wBudzecie(sport, b, n = 10) {
  const idx = budzety.indexOf(b);
  const dolny = idx > 0 ? budzety[idx - 1] * 0.8 : 0;
  const wPasmie = (d) => rakietyDlaSportu(sport).filter((r) => { const c = cenaMin(r); return c != null && c <= b && c > d && !jestJunior(r); });
  const l = wPasmie(dolny);
  // Mało rakiet w paśmie (np. squash do 1500 zł): bierzemy najdroższe poniżej progu.
  return l.length >= 4 ? wybierz(l, n) : wybierz(wPasmie(0), n, (a, c) => cenaMin(c) - cenaMin(a));
}
export const wPrzedziale = (sport, od, doo, n, filtr = () => true) =>
  wybierz(rakietyDlaSportu(sport).filter((r) => { const c = cenaMin(r); return c != null && c > od && c <= doo && !jestJunior(r) && filtr(r); }), n);

// Oznaczenia „Nasz wybór”, „Najlepsza cena” itd. Zwraca Map(rakieta -> etykieta).
export function oznaczenia(lista) {
  const m = new Map();
  if (!lista.length) return m;
  const ustaw = (r, t) => { if (r && !m.has(r)) m.set(r, t); };
  ustaw(lista[0], 'Nasz wybór');
  ustaw([...lista].sort((a, b) => cenaMin(a) - cenaMin(b))[0], 'Najlepsza cena');
  const s = lista[0].sport;
  if (s === 'padel') {
    ustaw(lista.find((r) => r.liczby.k === 'Okrągła' && !m.has(r)), 'Dla kontroli');
    ustaw(lista.find((r) => r.liczby.k === 'Diament' && !m.has(r)), 'Do ataku');
    ustaw(lista.find((r) => /miękka|soft/i.test(r.liczby.r) && !m.has(r)), 'Komfort dla ręki');
  } else if (s === 'tenis') {
    ustaw([...lista].filter((r) => r.liczby.ra <= 64 && !m.has(r)).sort((a, b) => a.liczby.ra - b.liczby.ra)[0], 'Komfort dla łokcia');
    ustaw(lista.find((r) => r.liczby.n === '16x19' && r.liczby.h <= 100 && /aero|extreme|vcore/i.test(r.model) && !m.has(r)), 'Pod rotację');
    ustaw([...lista].filter((r) => !m.has(r)).sort((a, b) => a.liczby.w - b.liczby.w)[0], 'Najłatwiejsza w prowadzeniu');
  } else {
    ustaw([...lista].filter((r) => !m.has(r)).sort((a, b) => waga(a) - waga(b))[0], 'Najszybsza');
    ustaw([...lista].filter((r) => !m.has(r)).sort((a, b) => waga(b) - waga(a))[0], 'Najbardziej wybaczająca');
  }
  ustaw(lista.find((r) => r.gracze.length && !m.has(r)), 'Rakieta zawodowca');
  return m;
}

const POZ = ['', 'początkujących', 'średnio zaawansowanych', 'zaawansowanych'];
const poziomTekst = (r) => r.poziom[0] === r.poziom[1] ? `dla ${POZ[r.poziom[0]]}` : `dla ${POZ[r.poziom[0]]} i ${POZ[r.poziom[1]]}`;

// Krótkie, rzeczowe uzasadnienie z parametrów i cen (bez wymyślania opinii).
export function dlaczego(r) {
  const x = r.liczby, zd = [];
  if (r.sport === 'padel') {
    const k = { 'Okrągła': 'okrągły kształt z dużym sweet spotem (kontrola, łatwe trafienie)', 'Łza': 'kształt łzy, czyli balans mocy i kontroli', 'Diament': 'kształt diamentu z mocą przy smeczu' }[x.k];
    if (k) zd.push(`Ma ${k}.`);
    if (x.r) zd.push(`Rdzeń: ${x.r}${/miękka|soft/i.test(x.r) ? ', wygodny dla łokcia' : /twarda|hard/i.test(x.r) ? ', precyzyjny przy mocnych uderzeniach' : ''}.`);
    if (x.f) zd.push(`Powierzchnia: ${x.f[0].toLowerCase() + x.f.slice(1)}, waga ${x.w}.`);
  } else if (r.sport === 'tenis') {
    zd.push(`Waga ${x.w} g, główka ${x.h} in², naciąg ${x.n}, sztywność ${x.ra} RA.`);
    const c = [];
    if (x.h >= 102) c.push('duży sweet spot'); else if (x.h <= 98) c.push('precyzja dla graczy z pełnym zamachem');
    if (x.ra <= 64) c.push('elastyczna, przyjazna dla ręki rama'); else if (x.ra >= 69) c.push('sztywna rama z dużą ilością mocy');
    if (x.w <= 285) c.push('łatwa w prowadzeniu'); else if (x.w >= 310) c.push('stabilna przy szybkiej piłce');
    if (c.length) zd.push(`W praktyce: ${c.join(', ')}.`);
  } else {
    zd.push(`Waga ${x.w} g, główka ${x.h} cm², balans ${String(x.b).toLowerCase()}${x.k ? `, główka ${{ Otwarty: 'otwarta', Zamknięty: 'zamknięta' }[x.k] ?? String(x.k).toLowerCase()}` : ''}.`);
  }
  zd.push(`Rakieta ${poziomTekst(r)}.`);
  if (r.gracze.length) zd.push(`Grają nią m.in. ${r.gracze.slice(0, 2).join(' i ')}.`);
  const o = oferty(r);
  if (o.length >= 2) zd.push(`Sprawdziliśmy ${o.length} ${o.length >= 5 ? 'sklepów' : 'sklepy'}: od ${zl(o[0].cena)} do ${zl(o[o.length - 1].cena)}${o[o.length - 1].cena - o[0].cena >= 20 ? ` (różnica ${zl(Math.round(o[o.length - 1].cena - o[0].cena))})` : ''}.`);
  else if (o.length === 1) zd.push(`Cena ${zl(o[0].cena)} w sklepie ${o[0].sklep.nazwa} (stan na ${o[0].data}).`);
  return zd.join(' ');
}

// Grupy na stronach specjalnych.
export function grupySpecjalne(klucz) {
  if (klucz === 'tenis/rakieta-tenisowa-dla-dziecka') {
    const jr = rakietyDlaSportu('tenis').filter((r) => jestJunior(r) && cenaMin(r) != null);
    return [19, 21, 23, 25, 26].map((d) => ({
      h: `Rakiety ${d} cali${{ 19: ' (2–4 lata)', 21: ' (4–6 lat)', 23: ' (6–8 lat)', 25: ' (8–10 lat)', 26: ' (10–12 lat)' }[d]}`,
      rakiety: wybierz(jr.filter((r) => dlugoscJunior(r) === d), 6, (a, b) => wynik(b) - wynik(a) || cenaMin(a) - cenaMin(b)),
    })).filter((g) => g.rakiety.length);
  }
  if (klucz === 'tenis/rakieta-tenisowa-na-lokiec-tenisisty') {
    const l = rakietyDlaSportu('tenis').filter((r) => !jestJunior(r) && r.liczby.ra <= 64 && r.liczby.w >= 280 && r.liczby.w <= 310 && r.liczby.h >= 98);
    return [
      { h: 'Do 700 zł', rakiety: wybierz(l.filter((r) => cenaMin(r) <= 700), 8) },
      { h: 'Powyżej 700 zł', rakiety: wybierz(l.filter((r) => cenaMin(r) > 700), 8) },
    ].filter((g) => g.rakiety.length);
  }
  if (klucz === 'padel/rakieta-do-padla-na-lokiec') {
    const l = rakietyDlaSportu('padel').filter((r) => !jestJunior(r) && /miękka|soft/i.test(r.liczby.r ?? '') && ['Okrągła', 'Łza'].includes(r.liczby.k) && !/wysoki/i.test(r.liczby.b ?? ''));
    return [
      { h: 'Okrągłe, z miękką pianką', rakiety: wybierz(l.filter((r) => r.liczby.k === 'Okrągła'), 8) },
      { h: 'Łzy z miękką pianką', rakiety: wybierz(l.filter((r) => r.liczby.k === 'Łza'), 8) },
    ].filter((g) => g.rakiety.length);
  }
  if (klucz === 'padel/rakieta-do-padla-dla-kobiety') {
    const p = rakietyDlaSportu('padel').filter((r) => !jestJunior(r));
    const damskie = p.filter((r) => /woman|women|\bw\b|lady|pearl|indiga|\bgirl/i.test(r.model));
    const lekkie = p.filter((r) => !damskie.includes(r) && (waga(r) <= 350 || /light|superlight|ctrl|flow/i.test(r.model)) && r.liczby.k !== 'Diament');
    return [
      { h: 'Modele z serii kobiecych', rakiety: wybierz(damskie, 8) },
      { h: 'Lżejsze rakiety uniwersalne', rakiety: wybierz(lekkie, 8) },
    ].filter((g) => g.rakiety.length);
  }
  if (klucz === 'padel/rakieta-do-padla-dla-dziecka') {
    const p = rakietyDlaSportu('padel');
    return [
      { h: 'Rakiety juniorskie (300–320 g)', rakiety: wybierz(p.filter(jestJunior), 8) },
      { h: 'Lekkie rakiety dorosłe dla nastolatków', rakiety: wybierz(p.filter((r) => !jestJunior(r) && waga(r) <= 345 && r.liczby.k !== 'Diament' && /miękka|soft/i.test(r.liczby.r ?? '')), 6) },
    ].filter((g) => g.rakiety.length);
  }
  if (klucz === 'squash/rakieta-do-squasha-dla-dziecka') {
    const q = rakietyDlaSportu('squash');
    return [
      { h: 'Rakiety juniorskie', rakiety: wybierz(q.filter(jestJunior), 6) },
      { h: 'Lekkie rakiety na start dla starszych dzieci (do 300 zł)', rakiety: wybierz(q.filter((r) => !jestJunior(r) && cenaMin(r) != null && cenaMin(r) <= 300 && r.poziom[0] === 1), 6) },
    ].filter((g) => g.rakiety.length);
  }
  const seria = (sport, marka, re, n = 10, sort = (a, b) => (b.gracze.length - a.gracze.length) || (b.rok - a.rok) || cenaMin(b) - cenaMin(a)) =>
    wybierz(rakietyDlaSportu(sport).filter((r) => r.marka === marka && re.test(r.model) && !jestJunior(r)), n, sort);
  const taniej = (a, b) => cenaMin(a) - cenaMin(b);
  if (klucz === 'tenis/rakieta-igi-swiatek') {
    const t = rakietyDlaSportu('tenis').filter((r) => r.marka === 'tecnifibre' && /^Tempo/.test(r.model));
    return [
      { h: 'Tecnifibre Tempo dla dorosłych', rakiety: wybierz(t.filter((r) => !jestJunior(r)), 10, (a, b) => (b.gracze.length - a.gracze.length) || cenaMin(b) - cenaMin(a)) },
      { h: 'Tempo Iga dla dzieci (19–26 cali)', rakiety: wybierz(t.filter(jestJunior), 8, (a, b) => dlugoscJunior(a) - dlugoscJunior(b)) },
    ].filter((g) => g.rakiety.length);
  }
  if (klucz === 'tenis/rakieta-huberta-hurkacza') {
    return [{ h: 'Wilson Blade v10: wszystkie wersje', rakiety: seria('tenis', 'wilson', /^Blade (98|100|104)/) }].filter((g) => g.rakiety.length);
  }
  if (klucz === 'tenis/rakiety-sinnera-alcaraza-djokovicia') {
    return [
      { h: 'Head Speed (Sinner, Djoković)', rakiety: seria('tenis', 'head', /^Speed/, 8) },
      { h: 'Babolat Pure Aero (Alcaraz)', rakiety: seria('tenis', 'babolat', /^Pure Aero(?! Junior)/, 8) },
    ].filter((g) => g.rakiety.length);
  }
  if (klucz === 'padel/rakiety-tapii-coello-galana') {
    const KOL = ['Tapia', 'Coello', 'Galán', 'Lebrón', 'Chingotto', 'Stupaczuk', 'Triay', 'Brea', 'Sánchez', 'Josemaría', 'Salazar'];
    const poz = (r) => { const i = KOL.findIndex((k) => r.gracze.some((g) => g.includes(k))); return i < 0 ? 99 : i; };
    const zaw = wybierz(rakietyDlaSportu('padel').filter((r) => r.gracze.length && !jestJunior(r)), 12, (a, b) => poz(a) - poz(b) || b.rok - a.rok);
    return [
      { h: 'Rakiety zawodników z czołówki', rakiety: zaw },
      { h: 'Tańsze wersje: Nox AT10', rakiety: seria('padel', 'nox', /^AT10/, 6, taniej).filter((r) => !zaw.includes(r)) },
      { h: 'Tańsze wersje: Head Coello i Adidas Metalbone', rakiety: [...seria('padel', 'head', /Coello/, 4, taniej), ...seria('padel', 'adidas', /^Metalbone/, 4, taniej)].filter((r) => !zaw.includes(r)) },
    ].filter((g) => g.rakiety.length);
  }
  if (/jak-wybrac-rakiete/.test(klucz)) {
    const sp = klucz.split('/')[0];
    const uzyte = new Set();
    return poziomy.map((p) => ({ h: `Polecane dla poziomu: ${p.tytul.toLowerCase()}`, rakiety: naPoziom(sp, p.id, 15).filter((r) => !uzyte.has(r)).slice(0, 5).map((r) => (uzyte.add(r), r)), link: { t: `Pełne zestawienie: rakieta dla ${p.dopelniacz} →`, u: `/${sp}/blog/poziom-${p.slug}/` } }));
  }
  return [];
}

// Grupy cenowe w poradniku prezentowym.
export function grupyPrezent(sport) {
  const progi = sport === 'squash' ? [[0, 300, 'Rakiety do 300 zł'], [300, 550, 'Rakiety 300–550 zł'], [550, 2000, 'Rakiety z topu']]
    : [[0, 400, 'Rakiety do 400 zł (na start)'], [400, 800, 'Rakiety 400–800 zł (dla grających regularnie)'], [800, 3000, 'Rakiety z topu (powyżej 800 zł)']];
  const grupy = progi.map(([od, doo, h]) => ({ h, rakiety: wPrzedziale(sport, od, doo, 6) }));
  const uzyte = new Set(grupy.flatMap((g) => g.rakiety));
  grupy.push({ h: 'Rakiety zawodowców', rakiety: wybierz(rakietyDlaSportu(sport).filter((r) => r.gracze.length && !jestJunior(r) && !uzyte.has(r)), 6) });
  if (sport === 'tenis') grupy.splice(1, 0, { h: 'Dla dziecka (rakiety juniorskie)', rakiety: wybierz(rakietyDlaSportu('tenis').filter((r) => jestJunior(r) && [23, 25, 26].includes(dlugoscJunior(r))), 6) });
  return grupy.filter((g) => g.rakiety.length);
}

// Dane strukturalne ItemList dla zestawienia.
export const ldLista = (nazwa, lista, site) => ({
  '@context': 'https://schema.org', '@type': 'ItemList', name: nazwa,
  itemListElement: lista.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.pelnaNazwa, url: new URL(r.url, site).href })),
});
export const ldFaq = (faq) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
export const ldArtykul = (tytul, opis, url, site) => ({
  '@context': 'https://schema.org', '@type': 'Article', headline: tytul, description: opis,
  dateModified: new Date().toISOString().slice(0, 10), inLanguage: 'pl-PL', mainEntityOfPage: new URL(url, site).href,
  author: { '@type': 'Organization', name: 'Rakietomat', url: 'https://rakietomat.pl/' },
  publisher: { '@type': 'Organization', name: 'Rakietomat', logo: { '@type': 'ImageObject', url: 'https://rakietomat.pl/logo.png' } },
});

export { poziomy, budzety };
