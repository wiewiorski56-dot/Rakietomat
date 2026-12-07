import { poziomy, budzety, sporty } from './sporty.js';
import { rakietyDlaSportu } from './rakiety.js';
import { cenaOrientacyjna as najnizszaCena } from './ceny.js';

// Krótkie porady do wpisów „dobierz rakietę do stażu gry”, osobno dla każdego sportu.
export const poradyPoziom = {
  padel: {
    1: ['Wybierz rakietę okrągłą: ma największy sweet spot i wybacza niecentralne trafienia.', 'Szukaj miękkiej pianki EVA (soft) i włókna szklanego. Taka rakieta daje moc bez wysiłku i chroni łokieć.', 'Nie przepłacaj: na start wystarczy 200–450 zł.'],
    2: ['Okrągła lub lekka „łza” to dalej najlepszy wybór.', 'Możesz poszukać rakiety z domieszką karbonu, będzie trwalsza.', 'Waga 350–365 g jest bezpieczna dla ręki.'],
    3: ['To moment, w którym warto wiedzieć, czy wolisz bronić z tyłu (okrągła), czy atakować przy siatce (łza).', 'Karbon 3K–12K daje lepszą kontrolę i trwałość.', 'Rakiety za 600–900 zł dają tu najwięcej za swoją cenę.'],
    4: ['Ofensywni gracze mogą przejść na kształt łzy lub diamentu.', 'Twardsza pianka daje więcej kontroli przy mocnych uderzeniach, ale wymaga techniki.', 'Rakieta poprzedniego rocznika bywa kilkaset złotych tańsza przy niemal tych samych parametrach.'],
    5: ['Dobierasz rakietę pod styl: diament do smeczu, łza do gry uniwersalnej, okrągła do kontroli.', 'Zwracaj uwagę na balans i możliwość regulacji wagi.', 'Przed zakupem przetestuj rakietę, różnice między modelami są tu wyraźnie odczuwalne.'],
  },
  tenis: {
    1: ['Wybierz lżejszą rakietę (255–280 g) z dużą główką (105 in² i więcej).', 'Gotowa, fabrycznie naciągnięta rakieta w zupełności wystarczy.', 'Na start nie trzeba wydawać więcej niż 300–450 zł.'],
    2: ['Rakieta 270–290 g i główka 100–105 in² to dobry kompromis.', 'Zwróć uwagę na rozmiar uchwytu: źle dobrany męczy nadgarstek.', 'Nie wybieraj jeszcze modeli „Pro” i „Tour”.'],
    3: ['Rakiety 285–300 g z główką 100 in² to najczęstszy wybór graczy klubowych.', 'Jeśli bolą Cię łokcie, wybierz elastyczniejszą ramę (niższe RA).', 'Naciąg zacznij dobierać świadomie: poliester dla rotacji, multifilament dla komfortu.'],
    4: ['Wybierasz między mocą (Pure Drive, Ultra) a kontrolą (Blade, Percept).', 'Waga 300–305 g daje stabilność przy szybkich piłkach.', 'Wzór naciągu 16x19 daje więcej rotacji, 18x20 więcej kontroli.'],
    5: ['Rakiety 305–320 g z główką 95–98 in² dla pełnego zamachu.', 'Personalizacja: ołów, owijka, naciąg hybrydowy.', 'Przetestuj kilka modeli przed zakupem.'],
  },
  squash: {
    1: ['Rakieta 140–160 g wybacza błędy i jest wytrzymała.', 'Duża główka (500 cm²) ułatwia trafienie w piłkę.', 'Na start 200–300 zł w zupełności wystarczy.'],
    2: ['Przejdź na rakietę grafitową 135–145 g.', 'Otwarty wzór naciągu daje więcej rotacji i mocy.', 'Zadbaj o dobrą owijkę.'],
    3: ['Lżejsze rakiety (125–135 g) są szybsze przy volleyach.', 'Balans w główce daje moc, w rączce daje zwrotność.', 'Rakiety za 500–650 zł to złoty środek.'],
    4: ['Wybieraj pod styl: kontrola (zamknięta główka) albo moc (otwarta).', 'Rakiety 120–130 g wymagają już dobrej techniki.', 'Rozważ dobry naciąg i jego regularną wymianę.'],
    5: ['Topowe modele 120–125 g z precyzyjnym naciągiem.', 'Dobieraj naciąg i jego napięcie indywidualnie.', 'Warto mieć dwie identyczne rakiety na turnieje.'],
  },
};

export function rakietyNaPoziom(sport, poziom) {
  return rakietyDlaSportu(sport)
    .filter((r) => r.poziom[0] <= poziom && r.poziom[1] >= poziom)
    .sort((a, b) => najnizszaCena(a) - najnizszaCena(b))
    .slice(0, 6);
}

export function rakietyWBudzecie(sport, budzet) {
  const idx = budzety.indexOf(budzet);
  const dolny = idx > 0 ? budzety[idx - 1] * 0.75 : 0;
  return rakietyDlaSportu(sport)
    .filter((r) => { const c = najnizszaCena(r); return c <= budzet && c > dolny; })
    .sort((a, b) => najnizszaCena(b) - najnizszaCena(a))
    .slice(0, 6);
}

export const kategorie = [
  { id: 'poziom', nazwa: 'Dobierz rakietę do zaawansowania' },
  { id: 'budzet', nazwa: 'Dobierz rakietę do budżetu' },
  { id: 'recenzja', nazwa: 'Opisy rakiet' },
];

// Tytuły pod wyszukiwania w Google (tag <title>); nagłówek H1 na stronie zostaje „ludzki”.
const frazaPoziom = {
  1: (R) => `${R} dla początkującego: jaką wybrać na start?`,
  2: (R) => `${R} dla początkujących po 2 miesiącach gry`,
  3: (R) => `${R} dla średniozaawansowanych: pół roku gry`,
  4: (R) => `${R} po roku gry: kontrola czy moc?`,
  5: (R) => `${R} dla zaawansowanych i turniejowa`,
};
const duza = (t) => t[0].toUpperCase() + t.slice(1);

export function wpisy(sport) {
  const s = sporty[sport];
  const lista = [];
  const rok = new Date().getFullYear();
  for (const p of poziomy) {
    lista.push({
      sport, kategoria: 'poziom', przypiety: true, poziom: p,
      slug: `poziom-${p.slug}`,
      tytul: `${p.tytul}: jaką ${s.rakieta.replace('rakieta', 'rakietę')} wybrać?`,
      seo: frazaPoziom[p.id](duza(s.rakieta)),
      opis: `${p.opis} Podpowiadamy, jakie ${s.rakiety} sprawdzą się na tym etapie.`,
    });
  }
  for (const b of budzety) {
    lista.push({
      sport, kategoria: 'budzet', budzet: b,
      slug: `rakieta-do-${b}-zl`,
      tytul: `Jaka ${s.rakieta} do ${b} zł?`,
      seo: `Najlepsza ${s.rakieta} do ${b} zł – ranking ${rok}`,
      opis: `Najlepsze ${s.rakiety} do ${b} zł: zestawienie według najniższych aktualnych cen w polskich sklepach, z parametrami i poziomem gry.`,
    });
  }
  for (const r of rakietyDlaSportu(sport)) {
    lista.push({
      sport, kategoria: 'recenzja', rakieta: r,
      slug: `recenzja-${r.slug}`,
      tytul: `${r.pelnaNazwa}: opis, parametry i cena`,
      seo: `${r.pelnaNazwa} (${s.rakieta}): opis, parametry i cena`,
      opis: `${r.opis.startsWith(`${r.markaNazwa} ${r.model} `) ? r.pelnaNazwa + r.opis.slice(`${r.markaNazwa} ${r.model}`.length) : `${r.pelnaNazwa}: ${r.opis}`} Parametry, dla kogo jest ta ${s.rakieta} i aktualne ceny w polskich sklepach.`,
    });
  }
  return lista;
}
