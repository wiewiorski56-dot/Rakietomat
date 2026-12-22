export const sporty = {
  tenis: {
    id: 'tenis',
    nazwa: 'Tenis',
    dopelniacz: 'tenisa',
    rakieta: 'rakieta tenisowa',
    rakietaB: 'rakietę tenisową', // biernik: „jak wybrać rakietę tenisową”
    rakiety: 'rakiety tenisowe',
    tlo: '/img/tenis/tlo-tenis.webp',
    panel: '/img/tenis/panel-tenis.webp',
    tloOpis: 'rakiety i piłki na korcie ziemnym',
    kolor: '#17803d',
    kolor2: '#e6f03c',
    ciemny: '#0b2b17',
    motyw: 'Mączka, trawa i żółta piłka',
    haslo: 'Porównaj ceny rakiet tenisowych w polskich sklepach',
  },
  padel: {
    id: 'padel',
    nazwa: 'Padel',
    dopelniacz: 'padla',
    rakieta: 'rakieta do padla',
    rakietaB: 'rakietę do padla',
    rakiety: 'rakiety do padla',
    tlo: '/img/padel/tlo-padel.webp',
    panel: '/img/padel/panel-padel.webp',
    podpis: 'Fot. Premier Padel',
    tloOpis: 'kort padlowy z przeszkleniami, klimat finałów World Padel Tour',
    kolor: '#0a5bd6',
    kolor2: '#5ec8ff',
    ciemny: '#061a40',
    motyw: 'Niebieski kort i szklane ściany',
    haslo: 'Porównaj ceny rakiet do padla w polskich sklepach',
  },
  squash: {
    id: 'squash',
    nazwa: 'Squash',
    dopelniacz: 'squasha',
    rakieta: 'rakieta do squasha',
    rakietaB: 'rakietę do squasha',
    rakiety: 'rakiety do squasha',
    tlo: '/img/squash/tlo-squash.webp',
    panel: '/img/squash/panel-squash.webp',
    tloOpis: 'kort do squasha z drewnianym parkietem i szklaną ścianą',
    kolor: '#ad4708',
    kolor2: '#ffc46b',
    ciemny: '#2b1405',
    motyw: 'Pomarańczowa energia i drewniany parkiet',
    haslo: 'Porównaj ceny rakiet do squasha w polskich sklepach',
  },
};

export const listaSportow = [sporty.tenis, sporty.padel, sporty.squash];

// Pięć przypiętych wpisów: dobór rakiety do stażu gry.
// Trzy poziomy (Michał 7.12): początkujący, średnio zaawansowany, zaawansowany.
export const poziomy = [
  { id: 1, slug: 'poczatkujacy', tytul: 'Początkujący', krotko: 'Początkujący', dopelniacz: 'początkującego', opis: 'Zaczynasz albo grasz od kilku miesięcy, rekreacyjnie.' },
  { id: 2, slug: 'sredniozaawansowany', tytul: 'Średnio zaawansowany', krotko: 'Średnio zaawansowany', dopelniacz: 'średnio zaawansowanego', opis: 'Grasz regularnie od pół roku lub dłużej i masz opanowane podstawowe uderzenia.' },
  { id: 3, slug: 'zaawansowany', tytul: 'Zaawansowany', krotko: 'Zaawansowany', dopelniacz: 'zaawansowanego', opis: 'Grasz od lat, w lidze lub turniejach, i szukasz sprzętu pod swój styl.' },
];
// Stara skala 1–5 w danych rakiet -> 1–3.
export const naTrzy = (x) => (x <= 2 ? 1 : x === 3 ? 2 : 3);

// Wpisy „rakieta za X zł”.
export const budzety = [300, 500, 800, 1000, 1500];
