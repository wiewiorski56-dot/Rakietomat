import { poziomy, budzety, sporty } from './sporty.js';
import { rakietyDlaSportu } from './rakiety.js';
import { cenaOrientacyjna as najnizszaCena } from './ceny.js';
import { naPoziom, wBudzecie } from './poradniki.js';
import { prezenty, specjalne } from './poradniki-tresci.js';

// Krótkie porady do wpisów „dobierz rakietę do stażu gry”, osobno dla każdego sportu.
export const poradyPoziom = {
  padel: {
    1: ['Wybierz rakietę okrągłą: ma największy sweet spot i wybacza niecentralne trafienia.', 'Szukaj miękkiej pianki EVA (soft) i włókna szklanego albo domieszki karbonu. Taka rakieta daje moc bez wysiłku i chroni łokieć.', 'Waga 350–365 g jest bezpieczna dla ręki.', 'Nie przepłacaj: na start wystarczy 200–450 zł.'],
    2: ['To moment, w którym warto wiedzieć, czy wolisz bronić z tyłu (okrągła), czy atakować przy siatce (łza).', 'Karbon 3K–12K daje lepszą kontrolę i trwałość.', 'Rakiety za 600–900 zł dają tu najwięcej za swoją cenę.', 'Rakieta poprzedniego rocznika bywa kilkaset złotych tańsza przy niemal tych samych parametrach.'],
    3: ['Dobierasz rakietę pod styl: diament do smeczu, łza do gry uniwersalnej, okrągła do kontroli.', 'Twardsza pianka daje więcej kontroli przy mocnych uderzeniach, ale wymaga techniki.', 'Zwracaj uwagę na balans i możliwość regulacji wagi.', 'Przed zakupem przetestuj rakietę, różnice między modelami są tu wyraźnie odczuwalne.'],
  },
  tenis: {
    1: ['Wybierz lżejszą rakietę (255–290 g) z dużą główką (100–110 in²).', 'Gotowa, fabrycznie naciągnięta rakieta w zupełności wystarczy.', 'Zwróć uwagę na rozmiar uchwytu: źle dobrany męczy nadgarstek.', 'Na start nie trzeba wydawać więcej niż 300–450 zł. Nie wybieraj jeszcze modeli „Pro” i „Tour”.'],
    2: ['Rakiety 285–300 g z główką 100 in² to najczęstszy wybór graczy klubowych.', 'Wybierasz między mocą (Pure Drive, Ultra) a kontrolą (Blade, Percept).', 'Jeśli bolą Cię łokcie, wybierz elastyczniejszą ramę (niższe RA).', 'Naciąg dobieraj świadomie: poliester dla rotacji, multifilament dla komfortu.'],
    3: ['Rakiety 305–320 g z główką 95–98 in² dla pełnego zamachu.', 'Wzór naciągu 16x19 daje więcej rotacji, 18x20 więcej kontroli.', 'Personalizacja: ołów, owijka, naciąg hybrydowy.', 'Przetestuj kilka modeli przed zakupem.'],
  },
  squash: {
    1: ['Rakieta 140–160 g wybacza błędy i jest wytrzymała. Gdy grasz regularnie, przejdź na grafitową 135–145 g.', 'Duża główka (500 cm²) ułatwia trafienie w piłkę.', 'Zadbaj o dobrą owijkę.', 'Na start 200–300 zł w zupełności wystarczy.'],
    2: ['Lżejsze rakiety (125–135 g) są szybsze przy volleyach.', 'Balans w główce daje moc, w rączce daje zwrotność.', 'Otwarty wzór naciągu daje więcej rotacji i mocy.', 'Rakiety za 500–650 zł to złoty środek.'],
    3: ['Wybieraj pod styl: kontrola (zamknięta główka) albo moc (otwarta).', 'Topowe modele 120–125 g wymagają dobrej techniki.', 'Dobieraj naciąg i jego napięcie indywidualnie, wymieniaj go regularnie.', 'Warto mieć dwie identyczne rakiety na turnieje.'],
  },
};

// Zestawienia: tylko rakiety z prawdziwą ceną, bez juniorskich, z różnorodnością marek (logika w poradniki.js).
export const rakietyNaPoziom = (sport, poziom) => naPoziom(sport, poziom);
export const rakietyWBudzecie = (sport, budzet) => wBudzecie(sport, budzet);

export const kategorie = [
  { id: 'poziom', nazwa: 'Dobierz rakietę do zaawansowania' },
  { id: 'budzet', nazwa: 'Dobierz rakietę do budżetu' },
  { id: 'recenzja', nazwa: 'Opisy rakiet' },
];

// Tytuły pod wyszukiwania w Google (tag <title>); nagłówek H1 na stronie zostaje „ludzki”.
const frazaPoziom = {
  1: (R) => `${R} dla początkującego: jaką wybrać na start?`,
  2: (R) => `${R} dla średnio zaawansowanego: kontrola czy moc?`,
  3: (R) => `${R} dla zaawansowanego i turniejowa`,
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
  for (const [klucz, x] of Object.entries(specjalne)) {
    if (x.sport !== sport) continue;
    const wpis = { sport, kategoria: x.kategoria, typ: 'specjalny', klucz, slug: klucz.split('/')[1], tytul: x.tytul, seo: x.seo, opis: x.opis, przypiety: !!x.filar };
    if (x.filar) lista.unshift(wpis); else lista.push(wpis);
  }
  // Poradnik prezentowy (sezonowy) – pierwszy w kategorii budżetu.
  const pr = prezenty[sport];
  if (pr) lista.push({ sport, kategoria: 'budzet', typ: 'prezent', slug: pr.slug, tytul: pr.tytul, seo: pr.seo, opis: pr.opis, wyrozniony: true });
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
