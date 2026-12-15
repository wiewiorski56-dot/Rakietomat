// Treści karty rakiety generowane z danych (bez wymyślania opinii):
// - podobne rakiety innych marek dobrane po parametrach (a nie „pierwsze 4 z listy”),
// - tańsza alternatywa o podobnych parametrach,
// - „Jak gra i dla kogo” – interpretacja parametrów,
// - różnice względem innego rocznika tego samego modelu,
// - FAQ (cena, waga, poziom, zawodnicy, różnice).
// Parametry wielu modeli są orientacyjne, więc teksty mówią „według zebranych danych”, a nie „na pewno”.
import { rakietyDlaSportu } from './rakiety.js';
import { oferty, zl } from './ceny.js';
import { jestJunior } from './poradniki.js';

const num = (v) => parseInt(String(v), 10);
const cenaMin = (r) => oferty(r)[0]?.cena ?? null;
const twardosc = (s) => (/bardzo twarda|twarda|high density/i.test(s) ? (/średnio/i.test(s) ? 1.5 : 2) : /miękka/i.test(s) ? 0 : 1);
const balansPadel = (b) => (/średni\/wysoki/i.test(b) ? 1.5 : /wysoki/i.test(b) ? 2 : /niski/i.test(b) ? 0 : 1);
const balansSquash = (b) => (/wysoki/i.test(b) ? 2 : /niski/i.test(b) ? 0 : 1);
const karbon = (f) => (/karbon/i.test(f) ? (/szklane/i.test(f) ? 0.5 : 1) : 0);
const KSZ = { 'Okrągła': 0, 'Łza': 1, 'Diament': 2 };

// Odległość parametrów (0 = identyczne). Tylko w obrębie jednego sportu.
function odleglosc(a, b) {
  const x = a.liczby, y = b.liczby;
  let d = 0;
  if (a.sport === 'tenis') {
    d += Math.abs(x.w - y.w) / 10 + Math.abs(x.h - y.h) / 4 + Math.abs(x.ra - y.ra) / 3 + Math.abs(x.b - y.b) / 8 + (x.n === y.n ? 0 : 0.5);
  } else if (a.sport === 'padel') {
    d += Math.abs((KSZ[x.k] ?? 1) - (KSZ[y.k] ?? 1)) * 1.5 + Math.abs(twardosc(x.r) - twardosc(y.r)) + Math.abs(balansPadel(x.b) - balansPadel(y.b)) + Math.abs(karbon(x.f) - karbon(y.f));
    d += Math.abs((num(x.w) || 360) - (num(y.w) || 360)) / 15;
  } else {
    d += Math.abs(x.w - y.w) / 6 + Math.abs(x.h - y.h) / 25 + Math.abs(balansSquash(x.b) - balansSquash(y.b)) * 0.7 + (x.k === y.k ? 0 : 1);
  }
  // poziom: brak wspólnego zakresu = duża kara
  const wspolny = a.poziom[0] <= b.poziom[1] && b.poziom[0] <= a.poziom[1];
  d += wspolny ? Math.abs(a.poziom[0] - b.poziom[0]) * 0.3 : 4;
  return d;
}

const damska = (r) => /\b(woman|women|lady|girl)\b/i.test(r.model);
const kandydaci = (r) => rakietyDlaSportu(r.sport).filter((x) => x !== r && jestJunior(x) === jestJunior(r) && (damska(r) || !damska(x)));

// Podobne rakiety innych marek: najbliższe parametrami, max 1 na markę, z ceną przed tymi bez ceny, nowsze przed starymi.
export function podobneRakiety(r, n = 4) {
  const lista = kandydaci(r).filter((x) => x.marka !== r.marka).map((x) => {
    let s = odleglosc(r, x);
    if (cenaMin(x) == null) s += 1.5;
    if (x.rok < r.rok - 2) s += 0.6;
    return { x, s };
  }).sort((a, b) => a.s - b.s);
  const marki = new Set(), wynik = [];
  for (const { x } of lista) {
    if (marki.has(x.marka)) continue;
    marki.add(x.marka); wynik.push(x);
    if (wynik.length === n) break;
  }
  return wynik;
}

// Tańsza rakieta o bardzo podobnych parametrach (dowolna marka, inny model), tańsza o min. 15% i 60 zł.
export function tanszaAlternatywa(r) {
  const c = cenaMin(r);
  if (c == null) return null;
  const lista = kandydaci(r)
    .filter((x) => !(x.marka === r.marka && x.model === r.model))
    .map((x) => ({ x, c: cenaMin(x), s: odleglosc(r, x) }))
    .filter((k) => k.c != null && k.c <= c * 0.85 && c - k.c >= 60 && k.s <= 1.6 && k.x.rok >= r.rok - 2)
    .sort((a, b) => a.s - b.s || a.c - b.c);
  return lista[0] ? { r: lista[0].x, cena: lista[0].c, oszczednosc: Math.round(c - lista[0].c) } : null;
}

// Tańsza alternatywa od marki partnerskiej (Michał 15.12.2026: rakiety Geo Shot jako tańsze zamienniki droższych rakiet).
// Łagodniejszy próg podobieństwa niż w tanszaAlternatywa, ale ta sama zasada ceny (min. 15% i 60 zł taniej).
export const MARKI_ALTERNATYWY = ['geoshot'];
export function alternatywaPartnera(r) {
  if (MARKI_ALTERNATYWY.includes(r.marka)) return null;
  const c = cenaMin(r);
  if (c == null) return null;
  const lista = kandydaci(r)
    .filter((x) => MARKI_ALTERNATYWY.includes(x.marka))
    .map((x) => ({ x, c: cenaMin(x), s: odleglosc(r, x) }))
    .filter((k) => k.c != null && k.c <= c * 0.85 && c - k.c >= 60 && k.s <= 2.5)
    .sort((a, b) => a.s - b.s || a.c - b.c);
  return lista[0] ? { r: lista[0].x, cena: lista[0].c, oszczednosc: Math.round(c - lista[0].c) } : null;
}

// Ten sam model z innego rocznika (najbliższy rok), do sekcji „czym się różni”.
export function innyRocznik(r) {
  const lista = rakietyDlaSportu(r.sport).filter((x) => x !== r && x.marka === r.marka && x.model === r.model);
  return lista.sort((a, b) => Math.abs(a.rok - r.rok) - Math.abs(b.rok - r.rok) || b.rok - a.rok)[0] ?? null;
}

// ---------------- interpretacja parametrów ----------------

function opisTenis(r) {
  const x = r.liczby, z = [];
  const waga = x.w <= 270 ? 'bardzo lekka' : x.w <= 290 ? 'lekka' : x.w <= 304 ? 'średniej wagi' : x.w <= 314 ? 'dość ciężka' : 'ciężka';
  const glowka = x.h <= 97 ? 'małą główkę (midsize)' : x.h <= 99 ? 'średnią, precyzyjną główkę' : x.h <= 102 ? 'standardową główkę (midplus)' : 'dużą główkę (oversize)';
  z.push(`${r.markaNazwa} ${r.model} to ${waga} rakieta (${x.w} g bez naciągu) i ma ${glowka} o powierzchni ${x.h} in².`);
  if (x.w <= 290) z.push('Mała waga ułatwia szybki zamach i manewrowanie przy siatce, ale przy mocnych piłkach przeciwnika rakieta może być mniej stabilna.');
  else if (x.w >= 305) z.push('Większa masa daje stabilność i „przebijanie” piłki, ale wymaga pełnego, szybkiego zamachu i dobrej kondycji ręki.');
  else z.push('Waga w środku skali to kompromis między zwrotnością a stabilnością, dlatego takie rakiety pasują wielu graczom klubowym.');
  const bal = x.b <= 320 ? 'wyraźnie przesunięty w stronę rączki (head light), co ułatwia grę przy siatce i szybkie reakcje' : x.b <= 330 ? 'lekko przesunięty w stronę rączki, co pomaga w zwrotności' : x.b <= 340 ? 'neutralny, bez wyraźnej przewagi główki ani rączki' : 'przesunięty w stronę główki (head heavy), co dodaje mocy z linii końcowej, szczególnie lżejszym rakietom';
  z.push(`Balans ${x.b} mm jest ${bal}.`);
  const szt = x.ra <= 62 ? 'elastyczna, przyjemna dla łokcia i z dobrym czuciem piłki' : x.ra <= 67 ? 'średnio sztywna, czyli rozsądny kompromis między mocą a komfortem' : 'sztywna: oddaje dużo „darmowej” mocy, ale mocniej przenosi drgania na rękę';
  z.push(`Przy sztywności ${x.ra} RA rama jest ${szt}.`);
  const nac = x.n === '18x20' ? 'Gęsty wzór naciągu 18x20 daje kontrolę i przewidywalny tor lotu, ale trudniej nim o mocną rotację.'
    : x.n === '16x19' ? 'Wzór naciągu 16x19 to standard: łatwo o rotację i nie brakuje kontroli.'
    : x.n === '16x20' ? 'Wzór 16x20 jest odrobinę gęstszy niż standardowe 16x19, więc daje trochę więcej kontroli przy zachowaniu rotacji.'
    : `Otwarty wzór naciągu ${x.n} ułatwia rotację (topspin), kosztem trwałości naciągu.`;
  z.push(nac);
  return z;
}

function opisPadel(r) {
  const p = r.parametry, z = [];
  const styl = { 'Okrągła': 'kontrolna', 'Łza': 'uniwersalna', 'Diament': 'ofensywna' }[p.ksztalt] ?? '';
  const ksz = p.ksztalt === 'Okrągła' ? 'Okrągła główka ma duży i nisko położony sweet spot, więc wybacza niecentralne uderzenia i ułatwia kontrolę, za to daje mniej mocy przy smeczu.'
    : p.ksztalt === 'Łza' ? 'Kształt łzy łączy cechy rakiet okrągłych i diamentowych: daje rozsądną moc w ataku i nie odbiera kontroli w obronie.'
    : 'Diamentowy kształt przesuwa sweet spot wyżej, co daje dużo mocy przy smeczu i grze przy siatce, ale mniej wybacza i bardziej męczy rękę.';
  z.push(`${r.markaNazwa} ${r.model} to ${styl ? styl + ' ' : ''}rakieta do padla ${p.waga ? `o wadze ${p.waga}` : ''}.`.replace(' .', '.'));
  z.push(ksz);
  const t = twardosc(p.rdzen);
  z.push(t === 0 ? `Rdzeń z miękkiej pianki (${p.rdzen.replace(/\s*\(.*\)/, '')}) sprawia, że piłka łatwo „wychodzi” z rakiety przy wolniejszych uderzeniach, a ręka dostaje mniej drgań. To dobry wybór dla osób, którym zależy na komforcie.`
    : t === 1.5 ? `Średnio twardy rdzeń (${p.rdzen.replace(/\s*\(.*\)/, '')}) daje więcej precyzji niż średnia pianka, a jednocześnie nie jest tak wymagający jak twarde rakiety.`
    : t >= 2 ? `Twardy rdzeń (${p.rdzen.replace(/\s*\(.*\)/, '')}) daje precyzję i moc przy szybkich, mocnych uderzeniach, ale przy wolnej grze wymaga więcej siły i techniki.`
    : `Rdzeń o średniej twardości (${p.rdzen.replace(/\s*\(.*\)/, '')}) to kompromis między komfortem a precyzją.`);
  const b = balansPadel(p.balans);
  z.push(b >= 1.5 ? `Balans (${p.balans.toLowerCase()}) przesuwa masę w stronę główki, co pomaga w ataku, ale spowalnia rakietę w obronie.`
    : b === 0 ? `Niski balans sprawia, że rakieta jest zwrotna i łatwa w prowadzeniu, co ułatwia obronę i grę przy siatce.`
    : 'Średni balans sprawia, że rakieta jest wystarczająco zwrotna w obronie i nie brakuje jej mocy w ataku.');
  if (p.powierzchnia) z.push(karbon(p.powierzchnia) === 1 ? `Powierzchnia z karbonu (${p.powierzchnia.replace(/^K/, 'k')}) jest sztywniejsza i trwalsza od włókna szklanego i daje więcej kontroli przy mocnych uderzeniach.`
    : karbon(p.powierzchnia) === 0 ? `Powierzchnia z włókna szklanego jest bardziej elastyczna: łatwiej nią o moc przy wolnych uderzeniach i jest przyjemniejsza dla ręki, ale szybciej się zużywa.`
    : `Połączenie włókna szklanego i karbonu to kompromis między elastycznością a trwałością.`);
  return z;
}

function opisSquash(r) {
  const x = r.liczby, z = [];
  const waga = x.w <= 120 ? 'bardzo lekka' : x.w <= 130 ? 'lekka' : x.w <= 140 ? 'średniej wagi' : 'cięższa';
  const gl = x.h >= 500 ? 'dużą główką' : x.h >= 470 ? 'standardową główką' : 'małą główką';
  z.push(`${r.markaNazwa} ${r.model} to ${waga} rakieta do squasha (${x.w} g) z ${gl} (${x.h} cm²).`);
  z.push(x.w <= 125 ? 'Mała waga ułatwia szybkie volleye i reakcje przy ścianie, ale wymaga czystej techniki, bo rakieta mniej „pomaga” przy uderzeniu.'
    : x.w >= 140 ? 'Większa masa daje stabilność i wybacza błędy, co pomaga początkującym, kosztem szybkości przy wymianach przy przedniej ścianie.'
    : 'Waga w środku skali to kompromis między szybkością a stabilnością.');
  if (x.k) z.push(x.k === 'Otwarty' ? 'Otwarte gardło (otwarta główka) daje większy sweet spot, więcej mocy i łatwiejszą rotację.' : 'Zamknięte gardło (główka w kształcie łzy z mostkiem) daje więcej kontroli i stabilności, ale mniejszy sweet spot.');
  const b = balansSquash(x.b);
  z.push(b === 2 ? 'Balans przesunięty w stronę główki dodaje mocy przy długich uderzeniach z tyłu kortu.' : b === 0 ? 'Balans przesunięty w stronę rączki ułatwia szybkie manewrowanie rakietą i grę przy przedniej ścianie.' : 'Neutralny balans nie faworyzuje ani mocy, ani zwrotności.');
  return z;
}

const POZ = ['', 'początkujących', 'średnio zaawansowanych', 'zaawansowanych'];
const dlaKogo = (r) => (r.poziom[0] === r.poziom[1] ? POZ[r.poziom[0]] : `${POZ[r.poziom[0]]} i ${POZ[r.poziom[1]]}`);

export function jakGra(r) {
  const akapity = r.sport === 'tenis' ? opisTenis(r) : r.sport === 'padel' ? opisPadel(r) : opisSquash(r);
  return akapity;
}

// ---------------- różnice roczników ----------------
const ETYK = { tenis: { w: ['Waga', 'g'], h: ['Główka', 'in²'], b: ['Balans', 'mm'], n: ['Naciąg', ''], ra: ['Sztywność', 'RA'] }, padel: { w: ['Waga', ''], k: ['Kształt', ''], b: ['Balans', ''], r: ['Rdzeń', ''], f: ['Powierzchnia', ''] }, squash: { w: ['Waga', 'g'], h: ['Główka', 'cm²'], b: ['Balans', ''], n: ['Naciąg', ''], k: ['Gardło', ''] } };

export function roznice(r, inny) {
  if (!inny) return null;
  const e = ETYK[r.sport];
  const wiersze = Object.entries(e).filter(([k]) => String(r.liczby[k]) !== String(inny.liczby[k])).map(([k, [nazwa, j]]) => ({ nazwa, a: `${r.liczby[k]}${j ? ' ' + j : ''}`, b: `${inny.liczby[k]}${j ? ' ' + j : ''}` }));
  const ca = cenaMin(r), cb = cenaMin(inny);
  return { inny, wiersze, ca, cb };
}

function zdanieRoznic(r, d) {
  const { inny, wiersze, ca, cb } = d;
  const kt = inny.rok > r.rok ? 'z nowszą' : 'ze starszą';
  let s = wiersze.length === 0
    ? `Według zebranych przez nas danych ${r.model} ${r.rok} i ${inny.rok} mają takie same podstawowe parametry, więc różnią się głównie wykończeniem, technologiami i ceną.`
    : `W porównaniu ${kt} wersją (${inny.rok}) zmieniły się: ${wiersze.map((w) => `${w.nazwa.toLowerCase()} (${w.a} zamiast ${w.b})`).join(', ')}.`;
  if (ca != null && cb != null && Math.abs(ca - cb) >= 30) s += ` Wersja ${ca < cb ? r.rok : inny.rok} jest obecnie tańsza o ${zl(Math.round(Math.abs(ca - cb)))}.`;
  else if (ca != null && cb == null) s += ` Wersji ${inny.rok} nie znaleźliśmy teraz w polskich sklepach.`;
  return s;
}

// ---------------- FAQ ----------------
export function faq(r) {
  const o = oferty(r), q = [];
  const n = `${r.markaNazwa} ${r.model} ${r.rok}`;
  if (o.length) q.push({ p: `Ile kosztuje ${n}?`, o: o.length > 1
    ? `Najniższa sprawdzona cena to ${zl(o[0].cena)} w sklepie ${o[0].sklep.nazwa}${o[0].kod ? ` (z kodem ${o[0].kod.kod})` : ''}. Porównaliśmy ${o.length} ${o.length < 5 ? 'sklepy' : 'sklepów'}, ceny wynoszą od ${zl(o[0].cena)} do ${zl(o[o.length - 1].cena)}.`
    : `Najniższa sprawdzona cena to ${zl(o[0].cena)} w sklepie ${o[0].sklep.nazwa}${o[0].data ? ` (sprawdzono ${o[0].data})` : ''}${o[0].kod ? `, z kodem ${o[0].kod.kod}` : ''}.` });
  else q.push({ p: `Gdzie kupić ${n}?`, o: 'Tej wersji nie znaleźliśmy teraz w polskich sklepach, które sprawdzamy. Na tej stronie podpowiadamy nowszą lub podobną wersję z aktualną ceną, a w sekcji „Gdzie kupić” znajdziesz sklepy, w których warto jej poszukać.' });
  const waga = r.parametry.waga;
  if (waga) q.push({ p: `Ile waży ${n}?`, o: `${r.markaNazwa} ${r.model} waży ${waga}${r.sport === 'tenis' ? ' bez naciągu (z naciągiem zwykle o 15–20 g więcej)' : ''}. To dane orientacyjne, pojedyncze egzemplarze mogą się różnić o kilka gramów.` });
  q.push({ p: `Dla kogo jest ${r.markaNazwa} ${r.model}?`, o: `To rakieta dla graczy ${dlaKogo(r)}. ${jakGra(r)[1]}` });
  if (r.gracze.length) q.push({ p: `Kto gra rakietą ${r.markaNazwa} ${r.model}?`, o: `Według naszych danych grają nią: ${r.gracze.join(', ')}. Zawodowcy często używają wersji dopasowanych do siebie (inna waga, balans, naciąg), więc rakieta ze sklepu może się trochę różnić.` });
  const d = roznice(r, innyRocznik(r));
  if (d) q.push({ p: `Czym różni się ${r.model} ${r.rok} od wersji ${d.inny.rok}?`, o: zdanieRoznic(r, d) });
  return q;
}

export { zdanieRoznic };

// ---------------- strony serii i marek ----------------
const KLUCZOWE = { tenis: ['w', 'h', 'b', 'ra', 'n'], padel: ['k', 'w', 'r', 'b'], squash: ['w', 'h', 'k', 'b'] };
export const kolumnySerii = (sport) => KLUCZOWE[sport].map((k) => ({ k, nazwa: ETYK[sport][k][0], j: ETYK[sport][k][1] }));
const POZ_KROTKO = ['', 'początkujący', 'średnio zaawansowany', 'zaawansowany'];
export const poziomTekst = (r) => (r.poziom[0] === r.poziom[1] ? POZ_KROTKO[r.poziom[0]] : `${POZ_KROTKO[r.poziom[0]]} – ${POZ_KROTKO[r.poziom[1]]}`);

export function opisSerii(markaNazwa, se, sport) {
  const lista = se.rakiety;
  const roki = lista.map((r) => r.rok);
  const zCena = lista.map((r) => ({ r, c: cenaMin(r) })).filter((x) => x.c != null).sort((a, b) => a.c - b.c);
  const gracze = [...new Set(lista.flatMap((r) => r.gracze))];
  const z = [];
  const lata = Math.min(...roki) === Math.max(...roki) ? `z roku ${roki[0]}` : `z lat ${Math.min(...roki)}–${Math.max(...roki)}`;
  z.push(`W bazie Rakietomatu seria ${markaNazwa} ${se.nazwa} to ${lista.length} ${lista.length === 1 ? 'model' : [2, 3, 4].includes(lista.length % 10) && ![12, 13, 14].includes(lista.length % 100) ? 'modele' : 'modeli'} ${lata}.`
    + (zCena.length ? ` Ceny w polskich sklepach zaczynają się od ${zl(zCena[0].c)} (${zCena[0].r.model} ${zCena[0].r.rok})${zCena.length > 1 ? `, a najdroższa sprawdzona wersja kosztuje od ${zl(zCena[zCena.length - 1].c)}` : ''}.` : ' Na razie nie znaleźliśmy tych modeli w polskich sklepach, które sprawdzamy.'));
  if (gracze.length) z.push(`Rakietami z tej serii grają m.in. ${gracze.slice(0, 4).join(', ')}.`);
  // podpowiedź „którą wybrać” wg poziomu: najtańsza z ceną dla każdego poziomu początkowego
  const rady = [];
  for (const p of [1, 2, 3]) {
    const k = zCena.filter((x) => x.r.poziom[0] <= p && x.r.poziom[1] >= p && !jestJunior(x.r));
    if (k.length) rady.push({ poziom: POZ_KROTKO[p], r: k[0].r, c: k[0].c });
  }
  return { akapity: z, rady };
}

export function opisMarki(m, serie, sport) {
  const lista = serie.flatMap((x) => x.rakiety);
  const zCena = lista.map((r) => ({ r, c: cenaMin(r) })).filter((x) => x.c != null).sort((a, b) => a.c - b.c);
  const popularne = lista.filter((r) => r.gracze.length).sort((a, b) => b.gracze.length - a.gracze.length || b.rok - a.rok).slice(0, 6);
  const tabelaSerii = serie.map((se) => {
    const c = se.rakiety.map(cenaMin).filter((x) => x != null);
    const roki = se.rakiety.map((r) => r.rok);
    return { se, n: se.rakiety.length, od: c.length ? Math.min(...c) : null, do: c.length ? Math.max(...c) : null, lata: Math.min(...roki) === Math.max(...roki) ? `${roki[0]}` : `${Math.min(...roki)}–${Math.max(...roki)}`, poziomy: [...new Set(se.rakiety.flatMap((r) => [r.poziom[0], r.poziom[1]]))].sort().map((p) => POZ_KROTKO[p]).join(', ') };
  });
  return { zCena: zCena.length, odCeny: zCena[0]?.c ?? null, popularne, tabelaSerii, najtansze: zCena.filter((x) => !jestJunior(x.r)).slice(0, 3) };
}
