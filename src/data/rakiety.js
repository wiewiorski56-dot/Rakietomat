// Baza rakiet. Dane modeli są w src/data/baza/{padel,tenis,squash}.js.
// Parametry są orientacyjne (wg producentów, do weryfikacji), ceny w sklepach w tej wersji są PRZYKŁADOWE.
// poziom: w danych [od, do] w skali 1–5; przy budowie zamieniany na 1–3 (początkujący, średnio zaawansowany, zaawansowany; patrz sporty.js)

import bazaPadel from './baza/padel.js';
import bazaTenis from './baza/tenis.js';
import bazaSquash from './baza/squash.js';
import { naTrzy } from './sporty.js';

export const marki = {
  padel: [
    { slug: 'nox', nazwa: 'Nox', kraj: 'Hiszpania', opis: 'Marka Agustína Tapii (seria AT10). Bardzo szeroka gama od rakiet dla początkujących po topowe modele turniejowe.' },
    // Oxdog zaraz pod Noxem: współpraca z Labandeja.pl (Michał 11.12.2026).
    { slug: 'oxdog', nazwa: 'Oxdog', kraj: 'Szwecja', opis: 'Szwedzka marka premium z seriami Ultimate, Hyper i Pure. W Polsce kupisz ją w Labandeja.pl.' },
    { slug: 'head', nazwa: 'Head', kraj: 'Austria', opis: 'Rakieta numeru 1 na świecie, Arturo Coello, i linie Speed, Extreme, Gravity z technologią Auxetic.' },
    { slug: 'adidas', nazwa: 'Adidas', kraj: 'Niemcy', opis: 'Seria Metalbone Ale Galána, Cross It i Arrow Hit. Rakiety z regulacją wagi.' },
    { slug: 'bullpadel', nazwa: 'Bullpadel', kraj: 'Hiszpania', opis: 'Najczęściej wybierana marka w czołówce kobiet i mężczyzn: Vertex, Hack, Neuron, Pearl, Elite.' },
    { slug: 'babolat', nazwa: 'Babolat', kraj: 'Francja', opis: 'Linia Viper Juana Lebróna i rakiety Counter dla graczy szukających kontroli.' },
    { slug: 'siux', nazwa: 'Siux', kraj: 'Hiszpania', opis: 'Twarde, mocne rakiety Stupy i Augsburgera (Electra, Fenix, Diablo).' },
    { slug: 'dropshot', nazwa: 'Drop Shot', kraj: 'Hiszpania', opis: 'Ofensywne rakiety z karbonem 24K (Jon Sanz, Lucas Campagnolo).' },
    { slug: 'lok', nazwa: 'LOK', kraj: 'Hiszpania', opis: 'Młoda marka Mike’a Yanguasa, seria Maxx.' },
    { slug: 'wilson', nazwa: 'Wilson', kraj: 'USA', opis: 'Bela, Defy i Endure. Tenisowy gigant coraz mocniej obecny w padlu.' },
    { slug: 'joma', nazwa: 'Joma', kraj: 'Hiszpania', opis: 'Hiszpańska marka sportowa z rakietami Blast i Hyper.' },
    { slug: 'starvie', nazwa: 'StarVie', kraj: 'Hiszpania', opis: 'Rakiety Triton, znane z mocy i wytrzymałości.' },
    { slug: 'tactical', nazwa: 'Tactical Padel', kraj: 'Hiszpania', opis: 'Rakiety Lucasa Bergaminiego.' },
    { slug: 'kuikma', nazwa: 'Kuikma', kraj: 'Francja (Decathlon)', opis: 'Marka Decathlonu. Od tanich rakiet na start po model Coki Nieto z czołówki świata.' },
    { slug: 'dunlop', nazwa: 'Dunlop', kraj: 'Wielka Brytania', opis: 'Klasyczna marka rakietowa z serią Galactica i tanimi modelami FX na start.' },
    { slug: 'tecnifibre', nazwa: 'Tecnifibre', kraj: 'Francja', opis: 'Seria Wall Breaker: od rakiet rekreacyjnych po mocne modele z karbonem.' },
    { slug: 'forza', nazwa: 'FZ Forza', kraj: 'Dania', opis: 'Duńska marka z serią Brace w rozsądnych cenach.' },
    { slug: 'endless', nazwa: 'Endless', kraj: 'Hiszpania', opis: 'Hiszpańska marka padlowa z seriami Magnet i Razor, dostępna m.in. w sklepie NET Padel.' },
    { slug: 'blackcrown', nazwa: 'Black Crown', kraj: 'Hiszpania', opis: 'Hiszpańska marka z seriami Piton i Hurricane, znana z twardych, ofensywnych rakiet.' },
    { slug: 'vibora', nazwa: 'Vibora', kraj: 'Hiszpania', opis: 'Hiszpańska marka z wężowymi seriami Black Mamba i Yarara.' },
    // Geo Shot: marka partnerska z kodem RAKIETOMAT, sprzedaż tylko w sklepie marki (15.12.2026).
    { slug: 'geoshot', nazwa: 'Geo Shot', kraj: 'Polska', opis: 'Polska marka rakiet do padla z kosmicznym designem: seria Geo (Aurora, Puera) i Gotation (Nyctanthus, Aestus). Kupisz je w sklepie marki geoshotpadel.com, z kodem RAKIETOMAT taniej o 10%.' },
  ],
  tenis: [
    { slug: 'babolat', nazwa: 'Babolat', kraj: 'Francja', opis: 'Pure Aero Carlosa Alcaraza, Pure Drive i Pure Strike. Moc i rotacja.' },
    { slug: 'wilson', nazwa: 'Wilson', kraj: 'USA', opis: 'Blade (najpopularniejsza rama w top 100 ATP), Pro Staff, Defyer, Ultra i Clash.' },
    { slug: 'head', nazwa: 'Head', kraj: 'Austria', opis: 'Speed Sinnera, Gravity Zvereva, Boom Gauff, a także Radical, Extreme i Prestige.' },
    { slug: 'yonex', nazwa: 'Yonex', kraj: 'Japonia', opis: 'VCORE, EZONE i PERCEPT. Izometryczna główka z dużym sweet spotem.' },
    { slug: 'tecnifibre', nazwa: 'Tecnifibre', kraj: 'Francja', opis: 'Tempo Igi Świątek i T-Fight Daniiła Miedwiediewa.' },
    { slug: 'dunlop', nazwa: 'Dunlop', kraj: 'Wielka Brytania', opis: 'Seria CX (kontrola), SX (rotacja) i FX (moc).' },
    { slug: 'diadem', nazwa: 'Diadem', kraj: 'USA', opis: 'Mała marka, którą gra Aleksander Bublik.' },
    { slug: 'artengo', nazwa: 'Artengo', kraj: 'Francja (Decathlon)', opis: 'Marka Decathlonu: tanie rakiety na start i modele, którymi grali Monfils i Kasatkina.' },
    { slug: 'pacific', nazwa: 'Pacific', kraj: 'Niemcy', opis: 'Niemiecka marka z serią X Fast z włóknem bazaltowym (BasaltX).' },
    { slug: 'gamma', nazwa: 'Gamma', kraj: 'USA', opis: 'Amerykańska marka znana z naciągów, robi też tanie rakiety dla dzieci.' },
    { slug: 'msv', nazwa: 'MSV', kraj: 'Niemcy', opis: 'Budżetowe rakiety na start, dla dzieci i rekreacyjnych graczy.' },
  ],
  squash: [
    { slug: 'tecnifibre', nazwa: 'Tecnifibre', kraj: 'Francja', opis: 'Slash Mostafy Asala i Carboflex Nouran Gohar, czyli rakiety liderów obu rankingów.' },
    { slug: 'dunlop', nazwa: 'Dunlop', kraj: 'Wielka Brytania', opis: 'Seria CX (Diego Elías, Amina Orfi) i Sonic Core.' },
    { slug: 'head', nazwa: 'Head', kraj: 'Austria', opis: 'Radical Paula Colla i Speed Hanii El Hammamy.' },
    { slug: 'harrow', nazwa: 'Harrow', kraj: 'USA', opis: 'Vapor i Response. Rakiety cenione przez graczy szukających kontroli.' },
    { slug: 'eye', nazwa: 'Eye Rackets', kraj: 'Dania', opis: 'Lekkie rakiety X.Lite bez tradycyjnych przelotek.' },
    { slug: 'salming', nazwa: 'Salming', kraj: 'Szwecja', opis: 'Skandynawska marka z serią Fusione i Cannone.' },
    { slug: 'wilson', nazwa: 'Wilson', kraj: 'USA', opis: 'Tanie, wytrzymałe rakiety na start: Hyper Hammer, Pro Staff, Ultra.' },
    { slug: 'karakal', nazwa: 'Karakal', kraj: 'Wielka Brytania', opis: 'Brytyjska marka squashowa z serią Raw.' },
    { slug: 'victor', nazwa: 'Victor', kraj: 'Tajwan', opis: 'Marka znana z badmintona, z lekkimi rakietami do squasha.' },
    { slug: 'oliver', nazwa: 'Oliver', kraj: 'Niemcy', opis: 'Niemiecka marka squashowa z seriami Apex, Supralight i Dragon.' },
    { slug: 'prince', nazwa: 'Prince', kraj: 'USA', opis: 'Klasyk sportów rakietowych z seriami Hyper, Venom i Vortex.' },
    { slug: 'unsquashable', nazwa: 'Unsquashable', kraj: 'Wielka Brytania', opis: 'Brytyjska marka z rakietami Y-Tec.' },
    { slug: 'blackknight', nazwa: 'Black Knight', kraj: 'Kanada', opis: 'Kanadyjska marka z serią Hex.' },
  ],
};

// ---------------- automatyczne opisy, plusy i minusy ----------------

function cechyPadel(par) {
  const plusy = [], minusy = [];
  if (par.ksztalt === 'Okrągła') { plusy.push('Duży sweet spot', 'Łatwa kontrola piłki'); minusy.push('Mniej mocy przy smeczu'); }
  if (par.ksztalt === 'Łza') { plusy.push('Uniwersalna: atak i obrona', 'Balans mocy i kontroli'); minusy.push('Mniej wybacza niż okrągła'); }
  if (par.ksztalt === 'Diament') { plusy.push('Duża moc przy smeczu', 'Agresywna gra przy siatce'); minusy.push('Mniejszy sweet spot', 'Bardziej męczy rękę'); }
  if (/miękka/.test(par.rdzen)) plusy.push('Komfort dla łokcia');
  if (/twarda/.test(par.rdzen)) { plusy.push('Precyzja przy mocnych uderzeniach'); minusy.push('Twarda w odbiorze, wymaga techniki'); }
  return { plusy, minusy };
}
function cechyTenis(x) {
  const plusy = [], minusy = [];
  if (x.h >= 104) plusy.push('Duży sweet spot');
  if (x.h <= 98) { plusy.push('Precyzja'); minusy.push('Mniejszy sweet spot'); }
  if (x.w <= 285) { plusy.push('Lekka i zwrotna'); minusy.push('Mniej stabilna przy szybkich piłkach'); }
  if (x.w >= 310) { plusy.push('Stabilność'); minusy.push('Wymaga szybkiego, pełnego zamachu'); }
  if (x.ra >= 68) { plusy.push('Dużo darmowej mocy'); minusy.push('Sztywna, mniej przyjazna dla łokcia'); }
  if (x.ra <= 62) plusy.push('Komfort i czucie piłki');
  if (x.n === '18x20') { plusy.push('Kontrola'); minusy.push('Trudniej o rotację'); }
  else plusy.push('Łatwa rotacja');
  return { plusy, minusy };
}
function cechySquash(x) {
  const plusy = [], minusy = [];
  if (x.w <= 125) { plusy.push('Bardzo szybka przy volleyach'); minusy.push('Wymaga dobrej techniki'); }
  if (x.w >= 140) { plusy.push('Stabilna i wybaczająca'); minusy.push('Cięższa, wolniejsza'); }
  if (x.k === 'Otwarty') plusy.push('Moc i łatwa rotacja');
  if (x.k === 'Zamknięty') plusy.push('Kontrola i stabilność');
  if (x.h <= 470) minusy.push('Mniejsza główka');
  return { plusy, minusy };
}

const POZIOM_OPIS = ['', 'początkujących', 'średnio zaawansowanych', 'zaawansowanych'];

function zbuduj(sport, wiersz) {
  const [marka, seria, model, rok, cena, poziom5, x, gracze = [], opis, ekspert] = wiersz;
  const poziom = poziom5.map(naTrzy);
  let parametry, cechy;
  if (sport === 'padel') {
    parametry = { waga: x.w, ksztalt: x.k, balans: x.b, rdzen: x.r, powierzchnia: x.f, profil: '38 mm' };
    cechy = cechyPadel(parametry);
  } else if (sport === 'tenis') {
    parametry = { waga: `${x.w} g`, glowka: `${Math.round(x.h * 6.4516)} cm² (${x.h} in²)`, balans: `${x.b} mm`, naciag: x.n, sztywnosc: `${x.ra} RA` };
    cechy = cechyTenis(x);
  } else {
    parametry = { waga: `${x.w} g`, glowka: `${x.h} cm²`, balans: x.b, naciag: x.n, ksztalt: x.k };
    cechy = cechySquash(x);
  }
  return { sport, marka, seria, model, rok, cena, poziom, parametry, gracze, opis, ekspert: !!ekspert, plusy: cechy.plusy, minusy: cechy.minusy, liczby: x };
}

export const rakiety = [
  ...bazaTenis.map((w) => zbuduj('tenis', w)),
  ...bazaPadel.map((w) => zbuduj('padel', w)),
  ...bazaSquash.map((w) => zbuduj('squash', w)),
];

// ---------------- pomocnicze ----------------

export const slugify = (s) =>
  s.toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/\+/g, '-plus')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

for (const r of rakiety) {
  r.markaNazwa = marki[r.sport].find((m) => m.slug === r.marka)?.nazwa ?? r.marka;
  r.seriaSlug = slugify(r.seria);
  r.pelnaNazwa = `${r.markaNazwa} ${r.model} ${r.rok}`;
  r.slug = slugify(r.pelnaNazwa);
  r.url = `/${r.sport}/rakieta/${r.slug}/`;
  r.artykulUrl = `/${r.sport}/blog/recenzja-${r.slug}/`;
  r.yt = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${r.markaNazwa} ${r.model} ${r.rok} test recenzja`)}`;
  if (!r.opis) {
    const styl = r.sport === 'padel'
      ? { 'Okrągła': 'kontrolna', 'Łza': 'uniwersalna', 'Diament': 'ofensywna' }[r.parametry.ksztalt] ?? ''
      : '';
    const dla = r.poziom[0] === r.poziom[1] ? POZIOM_OPIS[r.poziom[0]] : `${POZIOM_OPIS[r.poziom[0]]} i ${POZIOM_OPIS[r.poziom[1]]}`;
    r.opis = `${r.markaNazwa} ${r.model} to ${styl ? styl + ' ' : ''}rakieta dla graczy ${dla}.`
      + (r.gracze.length ? ` Gra nią ${r.gracze.slice(0, 2).join(' i ')}${r.gracze.length > 2 ? ' i inni zawodowcy' : ''}.` : '');
  }
}

const unik = new Set();
for (const r of rakiety) {
  if (unik.has(r.url)) throw new Error('Zduplikowana rakieta: ' + r.url);
  unik.add(r.url);
}

export const rakietyDlaSportu = (sport) => rakiety.filter((r) => r.sport === sport);
// Najniższa sprawdzona cena wśród rakiet z listy (do tytułów i opisów stron list). null = brak cen.
export const cenaOdListy = (lista, oferty) => {
  const ceny = lista.map((r) => oferty(r)[0]?.cena).filter((c) => c != null);
  return ceny.length ? Math.min(...ceny) : null;
};

// „1 model”, „3 modele”, „25 modeli”.
export const modeli = (n) => `${n} ${n === 1 ? 'model' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'modele' : 'modeli'}`;

export const markiZRakietami = (sport) => marki[sport].filter((m) => rakiety.some((r) => r.sport === sport && r.marka === m.slug));

export const serieMarki = (sport, marka) => {
  const map = new Map();
  for (const r of rakiety.filter((r) => r.sport === sport && r.marka === marka)) {
    if (!map.has(r.seriaSlug)) map.set(r.seriaSlug, { slug: r.seriaSlug, nazwa: r.seria, rakiety: [] });
    map.get(r.seriaSlug).rakiety.push(r);
  }
  return [...map.values()];
};

// Lista zawodników z rakietami (strona „Czym grają najlepsi”)
export const zawodowcy = (sport) =>
  rakietyDlaSportu(sport).flatMap((r) => r.gracze.map((g) => ({ gracz: g, rakieta: r })));
