// Strony porównań „X vs Y” (np. /padel/porownanie/bullpadel-hack-04-2026-vs-nox-at10-genius-18k-2026/).
// Pary wybieramy automatycznie: popularne rakiety (zawodowcy, wiele sklepów, ocena trenera)
// zestawione z najbardziej podobnym modelem innej marki + ręczna lista klasyków, których ludzie szukają w Google.
// Każda para ma JEDEN adres: slugi w kolejności alfabetycznej (bez duplikatów A-vs-B i B-vs-A).
// Do porównania trafiają tylko rakiety z prawdziwą ceną w polskim sklepie.

import { rakiety } from './rakiety.js';
import { oferty, MARKI_WYLACZNE } from './ceny.js';
// Pary już opublikowane (i często zaindeksowane przez Google) – zawsze generujemy ich strony, żeby adresy nie znikały (404 w GSC 14.12).
import ZACHOWANE from './porownania-zachowane.json' with { type: 'json' };

// Klasyczne pary: [sport, fraza A, fraza B]. Fraza = początek nazwy modelu (bez marki), wybieramy najnowszy rocznik z ceną.
const KLASYKI = [
  ['tenis', 'babolat|Pure Aero', 'wilson|Blade 98'],
  ['tenis', 'babolat|Pure Aero', 'head|Speed MP'],
  ['tenis', 'babolat|Pure Drive', 'yonex|EZONE 100'],
  ['tenis', 'babolat|Pure Drive', 'wilson|Clash 100'],
  ['tenis', 'wilson|Blade 98', 'wilson|Pro Staff 97'],
  ['tenis', 'wilson|Blade 98', 'yonex|VCORE 98'],
  ['tenis', 'head|Speed MP', 'yonex|EZONE 100'],
  ['tenis', 'head|Radical MP', 'babolat|Pure Strike'],
  ['tenis', 'tecnifibre|Tempo', 'babolat|Pure Aero'],
  ['padel', 'bullpadel|Hack 05', 'nox|AT10 Genius 18K'],
  ['padel', 'bullpadel|Vertex', 'adidas|Metalbone'],
  ['padel', 'head|Coello', 'adidas|Metalbone'],
  ['padel', 'nox|AT10 Genius 18K', 'adidas|Metalbone'],
  ['padel', 'babolat|Technical Viper', 'bullpadel|Hack 05'],
  ['padel', 'nox|ML10 Pro Cup', 'bullpadel|Vertex'],
  // 7.12: kolejne pary, których ludzie szukają w Google (serie z tej samej marki i odwieczne dylematy).
  ['tenis', 'babolat|Pure Aero', 'babolat|Pure Drive'],
  ['tenis', 'head|Speed MP', 'head|Extreme MP'],
  ['tenis', 'head|Speed MP', 'head|Boom MP'],
  ['tenis', 'head|Gravity MP', 'head|Speed MP'],
  ['tenis', 'head|Extreme MP', 'babolat|Pure Aero'],
  ['tenis', 'wilson|Clash 100', 'wilson|Blade 100'],
  ['tenis', 'wilson|Ultra 100', 'babolat|Pure Drive'],
  ['tenis', 'wilson|Blade 98', 'yonex|PERCEPT 97'],
  ['tenis', 'head|Boom MP', 'babolat|Pure Drive'],
  ['padel', 'nox|AT10 Genius 18K', 'nox|AT10 Genius 12K'],
  ['padel', 'head|Speed Pro', 'head|Extreme Pro'],
  ['padel', 'bullpadel|Hack 05', 'bullpadel|Vertex 05'],
  ['padel', 'adidas|Metalbone', 'adidas|Metalbone HRD+'],
  ['padel', 'nox|AT10 Genius 18K', 'head|Coello'],
  ['padel', 'babolat|Air Viper', 'babolat|Technical Viper'],
  ['padel', 'siux|Electra', 'bullpadel|Vertex 05'],
  ['padel', 'head|Extreme Pro', 'bullpadel|Hack 05'],
  ['squash', 'head|Speed 135', 'head|Radical 135'],
  ['squash', 'tecnifibre|Carboflex Neo 125', 'head|Speed 120'],
  ['squash', 'tecnifibre|Slash 120', 'tecnifibre|Carboflex Neo 120'],
  ['squash', 'head|Radical 120', 'tecnifibre|Carboflex Neo 120'],
  ['squash', 'head|Radical 135', 'tecnifibre|Slash 135'],
];

const LIMIT = { tenis: 39, padel: 48, squash: 22 }; // 7.12: +klasyki, żeby nie wypadły dotychczasowe automatyczne pary
const NA_RAKIETE = 3; // najwyżej tyle stron „vs” z jedną rakietą (oprócz klasyków)

const num = (v) => parseInt(String(v), 10);
const nakladaSie = (a, b) => a.poziom[0] <= b.poziom[1] && b.poziom[0] <= a.poziom[1];
const cenaMin = (r) => oferty(r)[0]?.cena ?? null;

function popularnosc(r) {
  return r.gracze.length * 3 + oferty(r).length * 2 + (r.ekspert ? 3 : 0) + (r.rok >= 2026 ? 2 : r.rok === 2025 ? 1 : 0);
}

function podobienstwo(a, b) {
  if (a.marka === b.marka && a.seria === b.seria) return -99; // to tylko inne wersje jednej serii
  if (!nakladaSie(a, b)) return -99;
  let p = 0;
  const ca = cenaMin(a), cb = cenaMin(b);
  const stosunek = Math.max(ca, cb) / Math.min(ca, cb);
  if (stosunek > 1.6) return -99;
  p += stosunek <= 1.2 ? 3 : stosunek <= 1.35 ? 1 : 0;
  if (Math.abs(a.rok - b.rok) <= 1) p += 1;
  const x = a.liczby, y = b.liczby;
  if (a.sport === 'padel') {
    if (x.k !== y.k) return -99; // inny kształt = inny typ gracza
    p += 3;
    if (x.w === y.w) p += 1;
    if (x.r === y.r) p += 1;
  } else if (a.sport === 'tenis') {
    if (Math.abs(x.h - y.h) > 3 || Math.abs(x.w - y.w) > 15) return -99;
    p += 3 - Math.abs(x.h - y.h) / 2 + (Math.abs(x.w - y.w) <= 5 ? 1 : 0);
    if (x.n === y.n) p += 1;
  } else {
    if (Math.abs(x.w - y.w) > 15) return -99;
    p += 2 + (x.k === y.k ? 1 : 0);
  }
  return p;
}

const kolejnosc = (a, b) => (a.slug < b.slug ? [a, b] : [b, a]);
export const slugPary = (a, b) => { const [x, y] = kolejnosc(a, b); return `${x.slug}-vs-${y.slug}`; };

function znajdz(sport, fraza) {
  const [marka, model] = fraza.split('|');
  return rakiety
    .filter((r) => r.sport === sport && r.marka === marka && (r.model.toLowerCase() === model.toLowerCase() || r.model.toLowerCase().startsWith(model.toLowerCase() + ' ')) && cenaMin(r) != null && !/junior|jr\b|lite|team|\bu?l\b/i.test(r.model))
    .sort((a, b) => b.rok - a.rok || a.model.length - b.model.length || oferty(b).length - oferty(a).length)[0];
}

function zbudujPary() {
  const wynik = [];
  const zajete = new Set();
  const dodaj = (a, b, klasyk = false) => {
    if (!a || !b || a === b) return false;
    const slug = slugPary(a, b);
    if (zajete.has(slug)) return false;
    zajete.add(slug);
    const [x, y] = kolejnosc(a, b);
    wynik.push({ sport: a.sport, slug, a: x, b: y, klasyk, url: `/${a.sport}/porownanie/${slug}/` });
    return true;
  };
  for (const [sport, fa, fb] of KLASYKI) dodaj(znajdz(sport, fa), znajdz(sport, fb), true);
  const poSlugu = new Map(rakiety.map((r) => [`${r.sport}/${r.slug}`, r]));
  for (const z of ZACHOWANE) {
    const [sport, para] = z.split('/');
    const [sa, sb] = para.split('-vs-');
    const a = poSlugu.get(`${sport}/${sa}`), b = poSlugu.get(`${sport}/${sb}`);
    if (a && b && cenaMin(a) != null && cenaMin(b) != null && slugPary(a, b) === para) dodaj(a, b);
  }

  for (const sport of ['tenis', 'padel', 'squash']) {
    const zCena = rakiety.filter((r) => r.sport === sport && cenaMin(r) != null && !MARKI_WYLACZNE[r.marka]); // Oxdog: bez porównań (Michał 11.12)
    const ranking = [...zCena].sort((a, b) => popularnosc(b) - popularnosc(a));
    const licznik = new Map();
    const ile = (r) => licznik.get(r.slug) ?? 0;
    let dodane = wynik.filter((p) => p.sport === sport).length;
    for (const a of ranking.slice(0, 60)) {
      if (dodane >= LIMIT[sport]) break;
      if (ile(a) >= NA_RAKIETE) continue;
      const kandydaci = ranking.slice(0, 120)
        .filter((b) => b.marka !== a.marka && ile(b) < NA_RAKIETE)
        .map((b) => ({ b, p: podobienstwo(a, b) + popularnosc(b) / 4 }))
        .filter((k) => k.p > 0)
        .sort((x, y) => y.p - x.p);
      for (const { b } of kandydaci.slice(0, 2)) {
        if (dodane >= LIMIT[sport] || ile(a) >= NA_RAKIETE) break;
        if (dodaj(a, b)) {
          licznik.set(a.slug, ile(a) + 1); licznik.set(b.slug, ile(b) + 1); dodane++;
        }
      }
    }
  }
  return wynik;
}

export const pary = zbudujPary();
// Zachowane pary, których dziś nie da się zbudować (np. rakieta bez ceny albo usunięta): przekierowanie zamiast 404 (GSC 15.12).
export const paryPrzekierowane = (() => {
  const sa = new Set(pary.map((p) => `${p.sport}/${p.slug}`));
  const slugi = new Set(rakiety.map((r) => `${r.sport}/${r.slug}`));
  return ZACHOWANE.filter((z) => !sa.has(z)).map((z) => {
    const [sport, para] = z.split('/');
    const istniejaca = para.split('-vs-').find((x) => slugi.has(`${sport}/${x}`));
    return { sport, slug: para, cel: istniejaca ? `/${sport}/rakieta/${istniejaca}/` : `/${sport}/porownania/` };
  });
})();
export const paryDlaSportu = (sport) => pary.filter((p) => p.sport === sport);
export const paryRakiety = (r) => pary.filter((p) => p.a === r || p.b === r);

// ---------- tekst porównania (generowany z parametrów, bez wymyślania opinii) ----------

const POZIOM = ['', 'początkujących', 'średnio zaawansowanych', 'zaawansowanych'];
const twardosc = (r) => (/twarda/i.test(r) ? 2 : /miękka/i.test(r) ? 0 : 1);
const balansPadel = (b) => (/wysoki/i.test(b) && !/średni/i.test(b) ? 2 : /niski/i.test(b) ? 0 : 1);

// Zwraca listę różnic [{cecha, a, b, kto}] i rady „wybierz A/B, jeśli…”.
export function analiza(a, b) {
  const x = a.liczby, y = b.liczby;
  const dlaA = [], dlaB = [];
  const ca = cenaMin(a), cb = cenaMin(b);
  if (Math.abs(ca - cb) / Math.min(ca, cb) >= 0.05) (ca < cb ? dlaA : dlaB).push(`chcesz wydać mniej (taniej o ${Math.round(Math.abs(ca - cb))} zł)`);
  if (a.sport === 'padel') {
    if (x.k !== y.k) {
      const KSZ = { 'Okrągła': [0, 'chcesz kontroli i dużego sweet spotu (okrągła główka)'], 'Łza': [1, 'grasz wszechstronnie, w ataku i w obronie (kształt łzy)'], 'Diament': [2, 'atakujesz i chcesz maksimum mocy przy smeczu (diament)'] };
      dlaA.push(KSZ[x.k]?.[1]); dlaB.push(KSZ[y.k]?.[1]);
    }
    const ta = twardosc(x.r), tb = twardosc(y.r);
    if (ta !== tb) { (ta < tb ? dlaA : dlaB).push('zależy Ci na komforcie i miękkim odbiorze piłki'); (ta > tb ? dlaA : dlaB).push('lubisz twardszą rakietę i precyzję przy mocnych uderzeniach'); }
    const ba = balansPadel(x.b), bb = balansPadel(y.b);
    if (ba !== bb) { (ba > bb ? dlaA : dlaB).push('grasz ofensywnie i często smeczujesz (wyższy balans)'); (ba < bb ? dlaA : dlaB).push('cenisz zwrotność i obronę (niższy balans)'); }
  } else if (a.sport === 'tenis') {
    if (x.h !== y.h) { (x.h > y.h ? dlaA : dlaB).push('chcesz większego sweet spotu i więcej wybaczania'); (x.h < y.h ? dlaA : dlaB).push('stawiasz na precyzję (mniejsza główka)'); }
    if (Math.abs(x.w - y.w) >= 5) { (x.w < y.w ? dlaA : dlaB).push('wolisz lżejszą, zwrotniejszą rakietę'); (x.w > y.w ? dlaA : dlaB).push('chcesz więcej stabilności przy szybkich piłkach'); }
    if (Math.abs(x.ra - y.ra) >= 3) { (x.ra < y.ra ? dlaA : dlaB).push('dbasz o łokieć (niższa sztywność)'); (x.ra > y.ra ? dlaA : dlaB).push('chcesz więcej darmowej mocy (wyższa sztywność)'); }
    if (x.n !== y.n) (x.n === '18x20' ? dlaA : y.n === '18x20' ? dlaB : x.n < y.n ? dlaA : dlaB).push(`grasz płasko i chcesz kontroli (naciąg ${x.n === '18x20' ? x.n : y.n === '18x20' ? y.n : x.n < y.n ? x.n : y.n})`);
  } else {
    if (Math.abs(x.w - y.w) >= 5) { (x.w < y.w ? dlaA : dlaB).push('chcesz szybszej rakiety przy volleyach'); (x.w > y.w ? dlaA : dlaB).push('wolisz stabilność i więcej masy w uderzeniu'); }
    if (x.k !== y.k) { (x.k === 'Otwarty' ? dlaA : y.k === 'Otwarty' ? dlaB : null)?.push('chcesz więcej mocy i rotacji (otwarta główka)'); }
  }
  if (a.poziom[0] < b.poziom[0]) dlaA.push(`dopiero się rozwijasz (rakieta też dla ${POZIOM[a.poziom[0]]})`);
  if (b.poziom[0] < a.poziom[0]) dlaB.push(`dopiero się rozwijasz (rakieta też dla ${POZIOM[b.poziom[0]]})`);
  if (a.gracze.length && !b.gracze.length) dlaA.push(`chcesz grać tym, czym gra ${a.gracze[0]}`);
  if (b.gracze.length && !a.gracze.length) dlaB.push(`chcesz grać tym, czym gra ${b.gracze[0]}`);
  return { dlaA: dlaA.filter(Boolean), dlaB: dlaB.filter(Boolean), ca, cb };
}
