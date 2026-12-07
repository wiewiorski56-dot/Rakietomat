// Kluby: gdzie grać w Polsce. Strona /kluby/ z mapą województw.
// partner: true = klub partnerski (zgodził się na plakat Rakietomatu z kodem QR albo wspólny post).
// partner: false = klub polecany (dodany przez nas, bez umowy).
// sporty: t = tenis, p = padel, s = squash. woj: slug województwa (gdy puste, liczony z miasta).
import { wojewodztwa } from './mapa-polski.js';

export const kluby = [
  // { nazwa: 'Nazwa klubu', miasto: 'Wrocław', adres: 'ul. Przykładowa 1', sporty: ['t', 'p'], url: 'https://...', partner: true, opis: '' },
];

// Miasto -> województwo (dopisuj nowe miasta tutaj).
export const MIASTO_WOJ = {
  'Warszawa': 'mazowieckie', 'Radom': 'mazowieckie', 'Płock': 'mazowieckie', 'Piaseczno': 'mazowieckie', 'Pruszków': 'mazowieckie', 'Konstancin-Jeziorna': 'mazowieckie',
  'Kraków': 'malopolskie', 'Tarnów': 'malopolskie', 'Nowy Sącz': 'malopolskie', 'Zakopane': 'malopolskie',
  'Wrocław': 'dolnoslaskie', 'Kiełczów': 'dolnoslaskie', 'Bielany Wrocławskie': 'dolnoslaskie', 'Wałbrzych': 'dolnoslaskie', 'Legnica': 'dolnoslaskie', 'Jelenia Góra': 'dolnoslaskie',
  'Poznań': 'wielkopolskie', 'Kalisz': 'wielkopolskie', 'Konin': 'wielkopolskie', 'Leszno': 'wielkopolskie',
  'Gdańsk': 'pomorskie', 'Gdynia': 'pomorskie', 'Sopot': 'pomorskie', 'Słupsk': 'pomorskie',
  'Łódź': 'lodzkie', 'Piotrków Trybunalski': 'lodzkie',
  'Katowice': 'slaskie', 'Gliwice': 'slaskie', 'Chorzów': 'slaskie', 'Bielsko-Biała': 'slaskie', 'Częstochowa': 'slaskie', 'Sosnowiec': 'slaskie', 'Tychy': 'slaskie', 'Rybnik': 'slaskie', 'Zabrze': 'slaskie', 'Bytom': 'slaskie',
  'Szczecin': 'zachodniopomorskie', 'Koszalin': 'zachodniopomorskie', 'Kołobrzeg': 'zachodniopomorskie', 'Świnoujście': 'zachodniopomorskie',
  'Bydgoszcz': 'kujawsko-pomorskie', 'Toruń': 'kujawsko-pomorskie', 'Włocławek': 'kujawsko-pomorskie', 'Grudziądz': 'kujawsko-pomorskie',
  'Lublin': 'lubelskie', 'Zamość': 'lubelskie', 'Biała Podlaska': 'lubelskie', 'Chełm': 'lubelskie',
  'Białystok': 'podlaskie', 'Suwałki': 'podlaskie', 'Łomża': 'podlaskie',
  'Rzeszów': 'podkarpackie', 'Przemyśl': 'podkarpackie', 'Krosno': 'podkarpackie',
  'Kielce': 'swietokrzyskie', 'Ostrowiec Świętokrzyski': 'swietokrzyskie',
  'Olsztyn': 'warminsko-mazurskie', 'Elbląg': 'warminsko-mazurskie', 'Ełk': 'warminsko-mazurskie',
  'Opole': 'opolskie', 'Kędzierzyn-Koźle': 'opolskie', 'Nysa': 'opolskie',
  'Zielona Góra': 'lubuskie', 'Gorzów Wielkopolski': 'lubuskie',
};

export const wojKlubu = (k) => k.woj || MIASTO_WOJ[k.miasto] || null;
export const klubyWWoj = (id) => kluby.filter((k) => wojKlubu(k) === id);
export const listaWoj = [...wojewodztwa].sort((a, b) => a.nazwa.localeCompare(b.nazwa, 'pl'));
// Kluby z województwa pogrupowane po miastach: [[miasto, [kluby]]], partnerzy na górze.
export function miastaWWoj(id) {
  const m = new Map();
  for (const k of klubyWWoj(id)) { if (!m.has(k.miasto)) m.set(k.miasto, []); m.get(k.miasto).push(k); }
  for (const l of m.values()) l.sort((a, b) => (b.partner === true) - (a.partner === true) || a.nazwa.localeCompare(b.nazwa, 'pl'));
  return [...m.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], 'pl'));
}
