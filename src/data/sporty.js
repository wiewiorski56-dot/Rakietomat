export const sporty = {
  tenis: {
    id: 'tenis',
    nazwa: 'Tenis',
    dopelniacz: 'tenisa',
    rakieta: 'rakieta tenisowa',
    rakiety: 'rakiety tenisowe',
    tlo: '/img/tenis/tlo-tenis.jpg',
    panel: '/img/tenis/panel-tenis.jpg',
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
    rakiety: 'rakiety do padla',
    tlo: '/img/padel/tlo-padel.jpg',
    panel: '/img/padel/panel-padel.jpg',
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
    rakiety: 'rakiety do squasha',
    tlo: '/img/squash/tlo-squash.jpg',
    panel: '/img/squash/panel-squash.jpg',
    tloOpis: 'kort do squasha z drewnianym parkietem i szklaną ścianą',
    kolor: '#ee6a0c',
    kolor2: '#ffc46b',
    ciemny: '#2b1405',
    motyw: 'Pomarańczowa energia i drewniany parkiet',
    haslo: 'Porównaj ceny rakiet do squasha w polskich sklepach',
  },
};

export const listaSportow = [sporty.tenis, sporty.padel, sporty.squash];

// Pięć przypiętych wpisów: dobór rakiety do stażu gry.
export const poziomy = [
  { id: 1, slug: 'pierwsze-gry', tytul: 'Zagrałem kilka gier', krotko: 'Pierwsze gry', opis: 'Dopiero zaczynasz, grasz rekreacyjnie raz na jakiś czas.' },
  { id: 2, slug: 'gram-2-miesiace', tytul: 'Gram od 2 miesięcy', krotko: '2 miesiące', opis: 'Grasz regularnie, opanowałeś podstawowe uderzenia.' },
  { id: 3, slug: 'gram-pol-roku', tytul: 'Gram od pół roku', krotko: 'Pół roku', opis: 'Grasz 1–2 razy w tygodniu, zaczynasz myśleć o taktyce.' },
  { id: 4, slug: 'gram-rok', tytul: 'Gram od roku', krotko: 'Rok', opis: 'Grasz pewnie, wiesz, czy wolisz kontrolę czy siłę.' },
  { id: 5, slug: 'zaawansowany', tytul: 'Gram od lat, turniejowo', krotko: 'Zaawansowany', opis: 'Grasz w ligach lub turniejach i szukasz sprzętu pod swój styl.' },
];

// Wpisy „rakieta za X zł”.
export const budzety = [300, 500, 800, 1000, 1500];
