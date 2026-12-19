// Oferty sklepów dla rakiet: TYLKO prawdziwe ceny (ceny-sklepy.js).
// Gdy ceny nie znamy, strona pokazuje „Sprawdź cenę” z linkami do sklepów.
// Wszystkie linki do sklepów przechodzą przez linkDoSklepu(), gdzie później dopniemy afiliację.

import { sklep as sklepPoId } from './sklepy.js';
import { wpisyCen, zrodlaCen } from './ceny-sklepy.js';
import { zdjecia } from './zdjecia.js';

export const CENY_DEMO = false;

// Parametry afiliacyjne per sklep. null = brak programu (na razie tylko UTM, żeby sklep widział ruch od nas).
// Przykład po podpisaniu umowy: sportano: (url) => `https://track.example/?aff=123&url=${encodeURIComponent(url)}`
// DECATHLON przez Convertiser (kampania Decathlon.pl, 4,5% CPS, cookie 30 dni; Michał 15.12.2026).
// DECATHLON_PARTNER: link partnerski z panelu (prowadzi na stronę główną decathlon.pl, z naliczaniem prowizji).
// DECATHLON_CONVERTISER: wzór deeplinku do konkretnego produktu; w miejscu adresu produktu wpisz {url}.
//   Sprawdzone 15.12: converti.se/click/…/?url= (oraz u=, dl=, deeplink=, redirect=) NIE działa, zawsze ląduje na stronie głównej.
//   Dokładny format bierzemy z generatora deeplinków w panelu Convertiser. Pusty = link do produktu z UTM (bez prowizji).
// Działa od razu dla wszystkich ofert Decathlonu: rakiety, piłki, „Sprawdź cenę”.
export const DECATHLON_PARTNER = 'https://converti.se/click/ecc5f7b9-e282f7b18e-c12212ae/';
export const DECATHLON_CONVERTISER = '';

export const afiliacja = {
  sportano: null,
  padelproshop: null,
  netpadel: null,
  decathlon: DECATHLON_CONVERTISER ? (url) => DECATHLON_CONVERTISER.replace('{url}', encodeURIComponent(url)) : null,
  dopadla: null,
  dotenisa: null,
  squashtime: null,
  intopadel: null,
  padlowo: null,
  tenisista: null,
  skleptenisisty: null,
  padelowcy: null,
  tennispoint: null,
  forehand: null,
  labandeja: null,
};

export function linkDoSklepu(sklepId, url) {
  const af = afiliacja[sklepId];
  if (typeof af === 'function') return af(url);
  const u = new URL(url);
  u.searchParams.set('utm_source', 'rakietomat.pl');
  u.searchParams.set('utm_medium', 'porownywarka');
  return u.toString();
}

// Kody rabatowe uzgodnione ze sklepami (np. −5% dla klienta, prowizja dla nas).
// Wpisuj WYŁĄCZNIE kod potwierdzony przez sklep na piśmie. Pusty obiekt = brak kodów na stronie.
// Pola: kod, procent, sporty (opcjonalnie, np. ['tenis']), waznyDo (opcjonalnie, 'RRRR-MM-DD'), bezMarek (opcjonalnie, np. ['oxdog'] – marki z polityką cen, bez ceny z kodem), uwagi (opcjonalnie).
// Przykład: sportano: { kod: 'RAKIETOMAT', procent: 5, waznyDo: '2027-06-30', uwagi: 'nie łączy się z innymi promocjami' },
export const kodyRabatowe = {
  // Forehand.pl: kod aktywny od 8.12.2026 (potwierdzenie mailem M. Wieczorek), wszystkie kategorie.
  forehand: { kod: 'RAKIETOMAT', procent: 5, uwagi: 'na cały sklep, łączy się z promocjami' },
  // Geo Shot (geoshotpadel.com): kod zaproponowany przez markę 15.12.2026 (−10% dla graczy).
  geoshot: { kod: 'RAKIETOMAT', procent: 10 },
};

// Marki pilnujące cen (MAP): na ich rakietach nigdy nie pokazujemy ceny z kodem.
const MARKI_BEZ_KODU = ['oxdog'];

export function kodSklepu(sklepId, sport, marka) {
  const k = kodyRabatowe[sklepId];
  if (!k || !k.kod || !(k.procent > 0)) return null;
  if (k.sporty && sport && !k.sporty.includes(sport)) return null;
  if (marka && (MARKI_BEZ_KODU.includes(marka) || k.bezMarek?.includes(marka))) return null;
  if (k.waznyDo && new Date(k.waznyDo + 'T23:59:59') < new Date()) return null;
  return k;
}
const poRabacie = (cena, procent) => Math.round(cena * (100 - procent)) / 100;

const SPORTANO_KAT = { tenis: 'tenis/rakiety-tenisowe', padel: 'padel/rakiety-do-padla', squash: 'squash/rakiety-do-squasha' };

// Adres strony z rakietą (lub jej najbliższej listy) w danym sklepie.
function adresWSklepie(sklepId, r) {
  const fraza = encodeURIComponent(`${r.markaNazwa} ${r.model}`);
  switch (sklepId) {
    case 'sportano': {
      const z = zdjecia[`${r.sport}|${r.marka}|${r.model}|${r.rok}`];
      if (z && z.zrodlo === 'sportano' && z.link) return z.link; // dokładna strona produktu
      return `https://sportano.pl/${SPORTANO_KAT[r.sport]}?marka=${encodeURIComponent(r.markaNazwa)}`;
    }
    case 'padelproshop': {
      const z = zdjecia[`${r.sport}|${r.marka}|${r.model}|${r.rok}`];
      if (z && z.zrodlo === 'padelproshop' && z.link) return z.link;
      return `https://padelproshop.com/pl/search?q=${fraza}`;
    }
    case 'netpadel': return 'https://netpadel.pl/collections/rakiety';
    case 'labandeja': return 'https://www.labandeja.pl/collections/rakiety-do-padla';
    case 'geoshot': return 'https://geoshotpadel.com/pl';
    case 'decathlon': return `https://www.decathlon.pl/search?Ntt=${fraza}`;
    default: { const s = sklepPoId(sklepId); return s ? s.url : 'https://rakietomat.pl'; }
  }
}

// Link do listy/wyszukiwarki sklepu zamiast do konkretnego produktu (np. padelowcy.pl/rakiety).
const linkOgolny = (u) => /\/(rakiety|search|collections\/[^/]+)\/?$|-c-\d+\.html$|[?&](q|marka|Ntt)=/.test(u);

// Czy mamy adres konkretnego produktu (a nie listy/wyszukiwarki sklepu)?
function adresProduktu(sklepId, r) {
  const z = zdjecia[`${r.sport}|${r.marka}|${r.model}|${r.rok}`];
  return z && z.zrodlo === sklepId && z.link ? z.link : null;
}

// indeks cen: klucz sport|marka|model|rok -> [{sklepId, cena}]
const indeks = new Map();
for (const [sklepId, sport, marka, model, rok, cena, url] of wpisyCen) {
  const k = `${sport}|${marka}|${model}|${rok}`;
  if (!indeks.has(k)) indeks.set(k, []);
  indeks.get(k).push({ sklepId, cena, url });
}
const klucz = (r) => `${r.sport}|${r.marka}|${r.model}|${r.rok}`;

// Marki sprzedawane na stronie WYŁĄCZNIE przez jednego sklep-partnera, bez porównania cen z innymi sklepami.
// Michał 11.12.2026: Oxdog tylko z Labandeja.pl.
// Geo Shot (15.12.2026): rakiety sprzedawane tylko w sklepie marki.
export const MARKI_WYLACZNE = { oxdog: 'labandeja', geoshot: 'geoshot' };

export function oferty(r) {
  const tylko = MARKI_WYLACZNE[r.marka];
  const lista = (indeks.get(klucz(r)) || []).filter((x) => !tylko || x.sklepId === tylko).map(({ sklepId, cena, url }) => {
    const s = sklepPoId(sklepId);
    const kod = kodSklepu(sklepId, r.sport, r.marka);
    return { sklep: s, cena: kod ? poRabacie(cena, kod.procent) : cena, cenaRegularna: cena, kod, data: zrodlaCen[sklepId]?.data, dostepnosc: 'sprawdź w sklepie', dostawa: null, link: linkDoSklepu(sklepId, url || adresWSklepie(sklepId, r)), bezposredni: url ? !linkOgolny(url) : !!adresProduktu(sklepId, r), prawdziwa: true };
  }).filter((x) => x.sklep);
  return lista.sort((a, b) => a.cena - b.cena);
}

// Najniższa znana prawdziwa cena albo null.
export function najnizszaCena(r) {
  const o = oferty(r);
  return o.length ? o[0].cena : null;
}

// Do sortowania i filtrów budżetu: prawdziwa cena, a gdy jej brak, cena orientacyjna z katalogu.
export const cenaOrientacyjna = (r) => najnizszaCena(r) ?? r.cena;

// Sklepy, w których warto sprawdzić cenę (bez tych, które już mają ofertę).
export function sprawdzCene(r) {
  const maja = new Set(oferty(r).map((o) => o.sklep.id));
  const tylko = MARKI_WYLACZNE[r.marka];
  const ids = tylko ? [tylko] : ['sportano', 'decathlon', ...(r.sport === 'padel' ? ['padelproshop'] : [])];
  return ids.filter((id) => !maja.has(id)).map((id) => ({ sklep: sklepPoId(id), link: linkDoSklepu(id, adresWSklepie(id, r)) })).filter((x) => x.sklep);
}

export const zl = (n) => `${n.toLocaleString('pl-PL', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })} zł`;
export const cenaTekst = (r) => { const o = oferty(r); return o.length ? `od ${zl(o[0].cena)}${o[0].kod ? ' z kodem' : ''}` : 'Sprawdź cenę'; };
