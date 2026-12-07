// Dopisuje dzisiejsze ceny do historii (src/data/historia-cen.json) i liczy kandydatów na „okazję dnia”.
// Uruchamia GitHub Actions po imporcie feedów, przed budową strony. Historia jest trzymana na gałęzi `dane-ceny`
// (workflow kopiuje ją tu przed uruchomieniem i odsyła po nim), żeby codzienne zapisy nie mieszały się z pracą nad stroną.
// Uruchomienie: node scripts/historia-cen.mjs [katalog_na_okazje]
import fs from 'fs';
import { rakiety } from '../src/data/rakiety.js';
import { oferty } from '../src/data/ceny.js';

const PLIK = new URL('../src/data/historia-cen.json', import.meta.url);
const TRZYMAJ_DNI = 400; // ponad rok: wystarczy na „najniższą cenę z 30 dni” i wykresy roczne

const dzis = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Warsaw' }).format(new Date()); // RRRR-MM-DD
let h = { dni: [], ceny: {} };
if (fs.existsSync(PLIK)) {
  const tekst = fs.readFileSync(PLIK, 'utf8');
  h = JSON.parse(tekst); // błąd parsowania = przerwij (nie nadpisujemy historii pustą)
  h.dni ||= []; h.ceny ||= {};
}

// Dzisiejszy stan: cena regularna (bez naszego kodu) w każdym sklepie.
const teraz = new Map();
for (const r of rakiety) {
  const o = oferty(r);
  if (!o.length) continue;
  const k = `${r.sport}|${r.marka}|${r.model}|${r.rok}`;
  const m = {};
  for (const x of o) if (!(x.sklep.id in m) || x.cenaRegularna < m[x.sklep.id]) m[x.sklep.id] = x.cenaRegularna;
  teraz.set(k, m);
}

// Ponowne uruchomienie tego samego dnia nadpisuje dzisiejsze punkty.
const ostatnia = (pkt) => pkt.at(-1);
let zmian = 0;
for (const [k, sklepy] of Object.entries(h.ceny)) {
  for (const [s, pkt] of Object.entries(sklepy)) {
    while (pkt.length && ostatnia(pkt)[0] === dzis) pkt.pop();
    const stara = pkt.length ? ostatnia(pkt)[1] : null;
    const nowa = teraz.get(k)?.[s] ?? null;
    if (nowa !== stara) { pkt.push([dzis, nowa]); zmian++; }
    if (!pkt.length) delete sklepy[s];
  }
}
for (const [k, m] of teraz) {
  h.ceny[k] ||= {};
  for (const [s, c] of Object.entries(m)) if (!h.ceny[k][s]) { h.ceny[k][s] = [[dzis, c]]; zmian++; }
}
if (h.dni.at(-1) !== dzis) h.dni.push(dzis);

// Przycinanie: dni starsze niż TRZYMAJ_DNI; z punktów sprzed granicy zostaje ostatni (przesunięty na granicę).
if (h.dni.length > TRZYMAJ_DNI) {
  h.dni = h.dni.slice(-TRZYMAJ_DNI);
  const granica = h.dni[0];
  for (const [k, sklepy] of Object.entries(h.ceny)) {
    for (const [s, pkt] of Object.entries(sklepy)) {
      const przed = pkt.filter(([d]) => d < granica);
      const po = pkt.filter(([d]) => d >= granica);
      if (przed.length && !(po.length && po[0][0] === granica)) po.unshift([granica, przed.at(-1)[1]]);
      if (!po.length || (po.length === 1 && po[0][1] === null)) delete sklepy[s]; else sklepy[s] = po;
    }
    if (!Object.keys(sklepy).length) delete h.ceny[k];
  }
}

fs.writeFileSync(PLIK, JSON.stringify(h));
console.log(`Historia cen: ${dzis}, ${h.dni.length} dni, ${Object.keys(h.ceny).length} rakiet, zmian dziś: ${zmian}`);

// Kandydaci na okazję dnia (dla Instagrama), liczeni na świeżej historii.
const katalog = process.argv[2];
if (katalog) {
  const { okazjaDnia } = await import('../src/data/okazje.js');
  const lista = okazjaDnia().slice(0, 30);
  fs.mkdirSync(katalog, { recursive: true });
  fs.writeFileSync(`${katalog}/okazje-dnia.json`, JSON.stringify({ data: dzis, kandydaci: lista }, null, 1));
  console.log(`Okazje dnia: ${lista.length} kandydatów (${lista[0]?.rodzaj ?? 'brak'})`);
}
