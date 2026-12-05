// Baza rakiet, wersja 0.1.
// UWAGA: parametry są orientacyjne (wg producentów, do weryfikacji), a ceny w sklepach
// w tej wersji są PRZYKŁADOWE. Po podpięciu feedów ze sklepów zastąpią je prawdziwe ceny.
//
// poziom: [od, do] w skali 1–5 (1 = pierwsze gry, 5 = zaawansowany, patrz sporty.js)
// ekspert: true = rakietę ocenił Maciej Talko (Net Academy Wrocław), pokazujemy link do jego profilu.

export const marki = {
  padel: [
    { slug: 'nox', nazwa: 'Nox', kraj: 'Hiszpania', opis: 'Hiszpańska marka kojarzona z Agustínem Tapią (seria AT10). Bardzo szeroka gama od rakiet dla początkujących po topowe modele turniejowe.' },
    { slug: 'adidas', nazwa: 'Adidas', kraj: 'Niemcy', opis: 'Seria Metalbone (Ale Galán) to jedne z najpopularniejszych rakiet ofensywnych na świecie.' },
    { slug: 'bullpadel', nazwa: 'Bullpadel', kraj: 'Hiszpania', opis: 'Jedna z najstarszych marek padlowych. Seria Vertex i Hack to klasyki dla graczy ofensywnych.' },
    { slug: 'babolat', nazwa: 'Babolat', kraj: 'Francja', opis: 'Linia Viper (Juan Lebrón) i rakiety Counter dla graczy szukających kontroli.' },
    { slug: 'siux', nazwa: 'Siux', kraj: 'Hiszpania', opis: 'Marka ceniona za twarde, mocne rakiety (Electra, Diablo) i dobry stosunek ceny do jakości.' },
    { slug: 'head', nazwa: 'Head', kraj: 'Austria', opis: 'Rakiety Extreme i Delta, znane z technologii Auxetic i świetnego czucia piłki.' },
    { slug: 'kuikma', nazwa: 'Kuikma', kraj: 'Francja (Decathlon)', opis: 'Marka własna Decathlonu. Najtańszy sposób na dobrą pierwszą rakietę.' },
  ],
  tenis: [
    { slug: 'babolat', nazwa: 'Babolat', kraj: 'Francja', opis: 'Pure Aero (Alcaraz), Pure Drive i Pure Strike. Rakiety z dużą mocą i rotacją.' },
    { slug: 'wilson', nazwa: 'Wilson', kraj: 'USA', opis: 'Pro Staff, Blade, Clash i Ultra. Od klasycznego czucia po komfort i moc.' },
    { slug: 'head', nazwa: 'Head', kraj: 'Austria', opis: 'Speed (Sinner), Radical, Boom i Gravity. Bardzo szeroka oferta dla każdego poziomu.' },
    { slug: 'yonex', nazwa: 'Yonex', kraj: 'Japonia', opis: 'EZONE i Percept. Charakterystyczna izometryczna główka z dużym „sweet spotem”.' },
    { slug: 'artengo', nazwa: 'Artengo', kraj: 'Francja (Decathlon)', opis: 'Marka własna Decathlonu, tanie i solidne rakiety na start.' },
  ],
  squash: [
    { slug: 'tecnifibre', nazwa: 'Tecnifibre', kraj: 'Francja', opis: 'Carboflex i Suprem. Bardzo popularne wśród zawodowców.' },
    { slug: 'dunlop', nazwa: 'Dunlop', kraj: 'Wielka Brytania', opis: 'Sonic Core i Blackstorm. Klasyka squasha od dekad.' },
    { slug: 'head', nazwa: 'Head', kraj: 'Austria', opis: 'Speed i Radical. Lekkie, zwrotne rakiety dla każdego poziomu.' },
    { slug: 'harrow', nazwa: 'Harrow', kraj: 'USA', opis: 'Vapor i Response. Rakiety cenione przez graczy szukających kontroli.' },
  ],
};

const P = (o) => ({ sport: 'padel', ...o });
const T = (o) => ({ sport: 'tenis', ...o });
const S = (o) => ({ sport: 'squash', ...o });

export const rakiety = [
  // ---------------- PADEL ----------------
  P({ marka: 'nox', seria: 'AT10', model: 'AT10 Genius 18K', rok: 2026, cena: 1199, poziom: [4, 5], ekspert: true,
      parametry: { waga: '360–375 g', ksztalt: 'Łza', balans: 'Średni/wysoki', rdzen: 'EVA średnio twarda', powierzchnia: 'Karbon 18K', rama: '100% karbon', profil: '38 mm' },
      opis: 'Rakieta sygnowana przez Agustína Tapię. Połączenie mocy i kontroli dla graczy, którzy chcą jednej rakiety do wszystkiego.',
      plusy: ['Uniwersalna: atak i obrona', 'Świetne czucie piłki', 'Bardzo dobra przy smeczu'], minusy: ['Wysoka cena', 'Wymaga dobrej techniki'] }),
  P({ marka: 'nox', seria: 'AT10', model: 'AT10 Genius 12K', rok: 2026, cena: 999, poziom: [3, 5], ekspert: true,
      parametry: { waga: '360–375 g', ksztalt: 'Łza', balans: 'Średni', rdzen: 'EVA miękka', powierzchnia: 'Karbon 12K', rama: '100% karbon', profil: '38 mm' },
      opis: 'Łagodniejsza wersja AT10. Bardziej miękka, łatwiej wybacza błędy, mniej męczy rękę.',
      plusy: ['Komfort', 'Dobra kontrola', 'Łatwiejsza od 18K'], minusy: ['Mniej mocy przy smeczu'] }),
  P({ marka: 'nox', seria: 'AT10', model: 'AT10 Genius 18K', rok: 2025, cena: 1099, poziom: [4, 5],
      parametry: { waga: '360–375 g', ksztalt: 'Łza', balans: 'Średni/wysoki', rdzen: 'EVA średnio twarda', powierzchnia: 'Karbon 18K', rama: '100% karbon', profil: '38 mm' },
      opis: 'Poprzedni rocznik AT10. Często dużo tańszy od nowej wersji przy bardzo podobnych parametrach.',
      plusy: ['Niższa cena niż wersja 2026', 'Sprawdzona konstrukcja'], minusy: ['Wymaga dobrej techniki'] }),
  P({ marka: 'nox', seria: 'ML10', model: 'ML10 Pro Cup Luxury', rok: 2025, cena: 749, poziom: [2, 4], ekspert: true,
      parametry: { waga: '360–375 g', ksztalt: 'Okrągła', balans: 'Niski', rdzen: 'EVA miękka', powierzchnia: 'Włókno szklane + karbon', rama: 'Karbon', profil: '38 mm' },
      opis: 'Legendarna rakieta kontrolna Miguela Lamperti. Okrągła główka, duży sweet spot, bardzo łatwa w prowadzeniu.',
      plusy: ['Duży sweet spot', 'Świetna kontrola', 'Uniwersalna dla średniozaawansowanych'], minusy: ['Mniej mocy w ataku'] }),
  P({ marka: 'nox', seria: 'X-One', model: 'X-One Evo', rok: 2025, cena: 349, poziom: [1, 2],
      parametry: { waga: '350–365 g', ksztalt: 'Okrągła', balans: 'Niski', rdzen: 'EVA miękka', powierzchnia: 'Włókno szklane', rama: 'Włókno szklane', profil: '38 mm' },
      opis: 'Jedna z najpopularniejszych rakiet na start. Lekka, miękka i wybaczająca błędy.',
      plusy: ['Niska cena', 'Bardzo łatwa w grze', 'Lekka'], minusy: ['Szybko z niej wyrośniesz'] }),

  P({ marka: 'adidas', seria: 'Metalbone', model: 'Metalbone 3.4', rok: 2025, cena: 1199, poziom: [4, 5],
      parametry: { waga: '360–375 g', ksztalt: 'Diament', balans: 'Wysoki', rdzen: 'EVA twarda', powierzchnia: 'Karbon 12K', rama: 'Karbon', profil: '38 mm' },
      opis: 'Rakieta Ale Galána. Ofensywna, z regulacją wagi (system Weight & Balance). Dla graczy, którzy kończą punkty smeczem.',
      plusy: ['Ogromna moc', 'Regulacja wagi', 'Świetna przy vibora i bandeja'], minusy: ['Męczy rękę', 'Mały sweet spot'] }),
  P({ marka: 'adidas', seria: 'Metalbone', model: 'Metalbone HRD 3.4', rok: 2025, cena: 1199, poziom: [5, 5],
      parametry: { waga: '360–375 g', ksztalt: 'Diament', balans: 'Wysoki', rdzen: 'EVA bardzo twarda', powierzchnia: 'Karbon 18K', rama: 'Karbon', profil: '38 mm' },
      opis: 'Twardsza wersja Metalbone dla bardzo mocno uderzających graczy.',
      plusy: ['Maksymalna moc', 'Precyzja przy mocnych uderzeniach'], minusy: ['Bardzo wymagająca', 'Twarda w odbiorze'] }),
  P({ marka: 'adidas', seria: 'Drive', model: 'Drive 3.3', rok: 2025, cena: 399, poziom: [1, 2],
      parametry: { waga: '355–370 g', ksztalt: 'Okrągła', balans: 'Niski', rdzen: 'EVA miękka', powierzchnia: 'Włókno szklane', rama: 'Włókno szklane', profil: '38 mm' },
      opis: 'Prosta, miękka rakieta dla osób, które dopiero poznają padla.',
      plusy: ['Komfort', 'Wybacza błędy'], minusy: ['Mało mocy'] }),

  P({ marka: 'bullpadel', seria: 'Vertex', model: 'Vertex 04', rok: 2025, cena: 1099, poziom: [4, 5],
      parametry: { waga: '360–375 g', ksztalt: 'Diament', balans: 'Wysoki', rdzen: 'EVA średnio twarda', powierzchnia: 'Karbon 12K (Xtend)', rama: 'Karbon', profil: '38 mm' },
      opis: 'Klasyczna rakieta ofensywna. Dużo mocy przy smeczu, wymaga szybkiej ręki.',
      plusy: ['Moc', 'Świetna do ataku przy siatce'], minusy: ['Mało wybacza'] }),
  P({ marka: 'bullpadel', seria: 'Hack', model: 'Hack 04', rok: 2025, cena: 1049, poziom: [4, 5],
      parametry: { waga: '360–375 g', ksztalt: 'Diament', balans: 'Wysoki', rdzen: 'EVA twarda', powierzchnia: 'Karbon 18K', rama: 'Karbon', profil: '38 mm' },
      opis: 'Rakieta Paquito Navarro. Bardzo ofensywna, dla graczy z mocnym smeczem.',
      plusy: ['Moc', 'Agresywny styl'], minusy: ['Twarda', 'Wymaga techniki'] }),
  P({ marka: 'bullpadel', seria: 'Indiga', model: 'Indiga W', rok: 2025, cena: 449, poziom: [1, 3],
      parametry: { waga: '345–360 g', ksztalt: 'Okrągła', balans: 'Niski', rdzen: 'EVA miękka', powierzchnia: 'Włókno szklane', rama: 'Włókno szklane', profil: '38 mm' },
      opis: 'Lekka rakieta dla początkujących, często wybierana przez kobiety i juniorów.',
      plusy: ['Lekka', 'Wygodna'], minusy: ['Mniej mocy'] }),

  P({ marka: 'babolat', seria: 'Viper', model: 'Technical Viper', rok: 2025, cena: 1149, poziom: [4, 5], ekspert: true,
      parametry: { waga: '360–375 g', ksztalt: 'Diament', balans: 'Wysoki', rdzen: 'EVA twarda', powierzchnia: 'Karbon 3K', rama: 'Karbon', profil: '38 mm' },
      opis: 'Rakieta Juana Lebróna. Bardzo mocna i precyzyjna, dla zaawansowanych graczy ofensywnych.',
      plusy: ['Moc', 'Precyzja'], minusy: ['Twarda', 'Wysoka cena'] }),
  P({ marka: 'babolat', seria: 'Viper', model: 'Air Viper', rok: 2025, cena: 999, poziom: [3, 5],
      parametry: { waga: '355–370 g', ksztalt: 'Diament', balans: 'Średni/wysoki', rdzen: 'EVA średnia', powierzchnia: 'Karbon 3K', rama: 'Karbon', profil: '38 mm' },
      opis: 'Lżejsza wersja Vipera. Łatwiejsza w prowadzeniu, ale wciąż ofensywna.',
      plusy: ['Zwrotność', 'Moc przy niższej wadze'], minusy: ['Mniej stabilna'] }),
  P({ marka: 'babolat', seria: 'Counter', model: 'Counter Veron', rok: 2025, cena: 899, poziom: [3, 4],
      parametry: { waga: '355–370 g', ksztalt: 'Okrągła', balans: 'Niski', rdzen: 'EVA miękka', powierzchnia: 'Karbon', rama: 'Karbon', profil: '38 mm' },
      opis: 'Rakieta kontrolna dla graczy, którzy budują punkty cierpliwie z tyłu kortu.',
      plusy: ['Kontrola', 'Komfort'], minusy: ['Mniej mocy przy smeczu'] }),
  P({ marka: 'babolat', seria: 'Contact', model: 'Contact', rok: 2025, cena: 329, poziom: [1, 2],
      parametry: { waga: '340–360 g', ksztalt: 'Okrągła', balans: 'Niski', rdzen: 'EVA miękka', powierzchnia: 'Włókno szklane', rama: 'Włókno szklane', profil: '38 mm' },
      opis: 'Tania, lekka rakieta na pierwsze gry.',
      plusy: ['Cena', 'Lekkość'], minusy: ['Podstawowe materiały'] }),

  P({ marka: 'siux', seria: 'Electra', model: 'Electra ST3 Pro', rok: 2025, cena: 1049, poziom: [4, 5],
      parametry: { waga: '360–375 g', ksztalt: 'Diament', balans: 'Wysoki', rdzen: 'EVA twarda', powierzchnia: 'Karbon 24K', rama: 'Karbon', profil: '38 mm' },
      opis: 'Rakieta Stupy. Mocna i precyzyjna, dla zaawansowanych.',
      plusy: ['Moc', 'Solidna konstrukcja'], minusy: ['Twarda'] }),
  P({ marka: 'siux', seria: 'Fenix', model: 'Fenix 4', rok: 2025, cena: 699, poziom: [2, 4],
      parametry: { waga: '355–370 g', ksztalt: 'Łza', balans: 'Średni', rdzen: 'EVA średnia', powierzchnia: 'Karbon 3K', rama: 'Karbon', profil: '38 mm' },
      opis: 'Uniwersalna rakieta z karbonem w rozsądnej cenie.',
      plusy: ['Stosunek ceny do jakości', 'Uniwersalna'], minusy: ['Brak wyraźnej specjalizacji'] }),

  P({ marka: 'head', seria: 'Extreme', model: 'Extreme Pro', rok: 2025, cena: 1099, poziom: [4, 5],
      parametry: { waga: '360–375 g', ksztalt: 'Łza', balans: 'Wysoki', rdzen: 'EVA twarda', powierzchnia: 'Karbon (Auxetic 2.0)', rama: 'Karbon', profil: '38 mm' },
      opis: 'Ofensywna rakieta z technologią Auxetic, dająca bardzo dobre czucie piłki.',
      plusy: ['Czucie piłki', 'Moc'], minusy: ['Wymagająca'] }),
  P({ marka: 'head', seria: 'Delta', model: 'Delta Motion', rok: 2025, cena: 599, poziom: [2, 3],
      parametry: { waga: '350–365 g', ksztalt: 'Łza', balans: 'Średni', rdzen: 'EVA miękka', powierzchnia: 'Włókno szklane', rama: 'Karbon', profil: '38 mm' },
      opis: 'Rakieta dla graczy, którzy wyrośli z pierwszej rakiety i chcą więcej mocy.',
      plusy: ['Dobra na rozwój', 'Komfort'], minusy: ['Mniej precyzji'] }),

  P({ marka: 'kuikma', seria: 'PR', model: 'PR 990 Power', rok: 2025, cena: 599, poziom: [3, 4],
      parametry: { waga: '360–375 g', ksztalt: 'Diament', balans: 'Wysoki', rdzen: 'EVA twarda', powierzchnia: 'Karbon', rama: 'Karbon', profil: '38 mm' },
      opis: 'Ofensywna rakieta Decathlonu z karbonem w cenie średniej półki.',
      plusy: ['Cena', 'Moc'], minusy: ['Mniejszy prestiż marki'] }),
  P({ marka: 'kuikma', seria: 'PR', model: 'PR 190', rok: 2025, cena: 199, poziom: [1, 1],
      parametry: { waga: '340–360 g', ksztalt: 'Okrągła', balans: 'Niski', rdzen: 'EVA miękka', powierzchnia: 'Włókno szklane', rama: 'Włókno szklane', profil: '38 mm' },
      opis: 'Najtańszy sensowny sposób, żeby spróbować padla.',
      plusy: ['Bardzo niska cena'], minusy: ['Tylko na start'] }),

  // ---------------- TENIS ----------------
  T({ marka: 'babolat', seria: 'Pure Aero', model: 'Pure Aero', rok: 2026, cena: 1099, poziom: [3, 5],
      parametry: { waga: '300 g', glowka: '645 cm² (100 in²)', balans: '320 mm', naciag: '16x19', sztywnosc: '67 RA', dlugosc: '685 mm' },
      opis: 'Rakieta Carlosa Alcaraza. Stworzona do topspinu i agresywnej gry z linii.',
      plusy: ['Rotacja', 'Moc'], minusy: ['Sztywna dla wrażliwego łokcia'] }),
  T({ marka: 'babolat', seria: 'Pure Drive', model: 'Pure Drive', rok: 2025, cena: 999, poziom: [3, 5],
      parametry: { waga: '300 g', glowka: '645 cm² (100 in²)', balans: '320 mm', naciag: '16x19', sztywnosc: '71 RA', dlugosc: '685 mm' },
      opis: 'Jedna z najlepiej sprzedających się rakiet w historii. Dużo darmowej mocy.',
      plusy: ['Moc', 'Uniwersalność'], minusy: ['Sztywna'] }),
  T({ marka: 'babolat', seria: 'Boost', model: 'Boost Drive', rok: 2024, cena: 429, poziom: [1, 2],
      parametry: { waga: '260 g', glowka: '670 cm² (105 in²)', balans: '330 mm', naciag: '16x19', sztywnosc: '69 RA', dlugosc: '685 mm' },
      opis: 'Lekka, naciągnięta fabrycznie rakieta na start.',
      plusy: ['Lekka', 'Cena'], minusy: ['Mało stabilna przy mocnych piłkach'] }),

  T({ marka: 'wilson', seria: 'Pro Staff', model: 'Pro Staff 97 v14', rok: 2023, cena: 1099, poziom: [4, 5],
      parametry: { waga: '315 g', glowka: '626 cm² (97 in²)', balans: '310 mm', naciag: '16x19', sztywnosc: '66 RA', dlugosc: '685 mm' },
      opis: 'Klasyczna rakieta dla graczy z pełnym zamachem. Precyzja i czucie.',
      plusy: ['Czucie', 'Stabilność'], minusy: ['Wymagająca', 'Mały sweet spot'] }),
  T({ marka: 'wilson', seria: 'Blade', model: 'Blade 98 v9', rok: 2024, cena: 1049, poziom: [4, 5],
      parametry: { waga: '305 g', glowka: '632 cm² (98 in²)', balans: '320 mm', naciag: '16x19', sztywnosc: '62 RA', dlugosc: '685 mm' },
      opis: 'Rakieta dla graczy szukających kontroli i elastycznej ramy.',
      plusy: ['Kontrola', 'Miękkie czucie'], minusy: ['Mniej darmowej mocy'] }),
  T({ marka: 'wilson', seria: 'Clash', model: 'Clash 100 v3', rok: 2025, cena: 999, poziom: [2, 4],
      parametry: { waga: '295 g', glowka: '645 cm² (100 in²)', balans: '320 mm', naciag: '16x19', sztywnosc: '55 RA', dlugosc: '685 mm' },
      opis: 'Bardzo elastyczna rama. Dobra dla graczy z problemami z łokciem.',
      plusy: ['Komfort', 'Przyjazna dla ręki'], minusy: ['Mniej precyzji przy płaskich uderzeniach'] }),
  T({ marka: 'wilson', seria: 'Ultra', model: 'Ultra 100 v5', rok: 2025, cena: 849, poziom: [2, 4],
      parametry: { waga: '300 g', glowka: '645 cm² (100 in²)', balans: '320 mm', naciag: '16x19', sztywnosc: '70 RA', dlugosc: '685 mm' },
      opis: 'Rakieta mocy dla graczy, którzy chcą łatwo dostać głęboką piłkę.',
      plusy: ['Moc', 'Duży sweet spot'], minusy: ['Sztywna'] }),

  T({ marka: 'head', seria: 'Speed', model: 'Speed MP', rok: 2024, cena: 1049, poziom: [3, 5],
      parametry: { waga: '300 g', glowka: '645 cm² (100 in²)', balans: '320 mm', naciag: '16x19', sztywnosc: '62 RA', dlugosc: '685 mm' },
      opis: 'Linia, którą gra Jannik Sinner. Szybka, uniwersalna rakieta.',
      plusy: ['Zwrotność', 'Balans mocy i kontroli'], minusy: ['Brak wyraźnych'] }),
  T({ marka: 'head', seria: 'Radical', model: 'Radical MP', rok: 2025, cena: 999, poziom: [3, 5],
      parametry: { waga: '300 g', glowka: '632 cm² (98 in²)', balans: '320 mm', naciag: '16x19', sztywnosc: '64 RA', dlugosc: '685 mm' },
      opis: 'Uniwersalna rakieta dla graczy all-round.',
      plusy: ['Uniwersalność'], minusy: ['Nic wybitnego w jednym kierunku'] }),
  T({ marka: 'head', seria: 'Ti', model: 'Ti S6', rok: 2024, cena: 299, poziom: [1, 1],
      parametry: { waga: '225 g', glowka: '742 cm² (115 in²)', balans: '360 mm', naciag: '16x19', sztywnosc: '71 RA', dlugosc: '700 mm' },
      opis: 'Bardzo lekka rakieta z dużą główką dla rekreacyjnych graczy.',
      plusy: ['Bardzo łatwa', 'Tania'], minusy: ['Niestabilna przy szybkich piłkach'] }),

  T({ marka: 'yonex', seria: 'EZONE', model: 'EZONE 100', rok: 2025, cena: 1049, poziom: [3, 5],
      parametry: { waga: '300 g', glowka: '645 cm² (100 in²)', balans: '320 mm', naciag: '16x19', sztywnosc: '65 RA', dlugosc: '685 mm' },
      opis: 'Komfortowa rakieta mocy z charakterystyczną izometryczną główką.',
      plusy: ['Komfort', 'Duży sweet spot'], minusy: ['Cena'] }),
  T({ marka: 'yonex', seria: 'Percept', model: 'Percept 97', rok: 2023, cena: 999, poziom: [4, 5],
      parametry: { waga: '310 g', glowka: '626 cm² (97 in²)', balans: '310 mm', naciag: '16x19', sztywnosc: '61 RA', dlugosc: '685 mm' },
      opis: 'Rakieta kontrolna dla zaawansowanych graczy.',
      plusy: ['Kontrola', 'Czucie'], minusy: ['Wymagająca'] }),

  T({ marka: 'artengo', seria: 'TR', model: 'TR500 Graphite', rok: 2025, cena: 299, poziom: [1, 2],
      parametry: { waga: '275 g', glowka: '670 cm² (105 in²)', balans: '330 mm', naciag: '16x19', sztywnosc: '68 RA', dlugosc: '685 mm' },
      opis: 'Tania rakieta grafitowa na pierwsze sezony.',
      plusy: ['Cena', 'Lekka'], minusy: ['Na krótko'] }),
  T({ marka: 'artengo', seria: 'TR', model: 'TR960 Control Tour', rok: 2025, cena: 699, poziom: [3, 4],
      parametry: { waga: '305 g', glowka: '632 cm² (98 in²)', balans: '315 mm', naciag: '18x20', sztywnosc: '63 RA', dlugosc: '685 mm' },
      opis: 'Kontrolna rakieta Decathlonu dla graczy klubowych.',
      plusy: ['Cena', 'Kontrola'], minusy: ['Mało darmowej mocy'] }),

  // ---------------- SQUASH ----------------
  S({ marka: 'tecnifibre', seria: 'Carboflex', model: 'Carboflex 125 X-Top', rok: 2024, cena: 699, poziom: [3, 5],
      parametry: { waga: '125 g', glowka: '500 cm²', balans: 'Niski', naciag: '14x18', ksztalt: 'Otwarty', material: 'Grafit' },
      opis: 'Jedna z najpopularniejszych rakiet zawodowych. Szybka i precyzyjna.',
      plusy: ['Szybkość', 'Kontrola'], minusy: ['Mniej darmowej mocy'] }),
  S({ marka: 'tecnifibre', seria: 'Suprem', model: 'Suprem 125', rok: 2024, cena: 649, poziom: [3, 5],
      parametry: { waga: '125 g', glowka: '500 cm²', balans: 'Średni', naciag: '14x18', ksztalt: 'Zamknięty', material: 'Grafit' },
      opis: 'Rakieta mocy i stabilności dla graczy klubowych i turniejowych.',
      plusy: ['Moc', 'Stabilność'], minusy: ['Cena'] }),
  S({ marka: 'dunlop', seria: 'Sonic Core', model: 'Sonic Core Pro 130', rok: 2024, cena: 649, poziom: [3, 5],
      parametry: { waga: '130 g', glowka: '470 cm²', balans: 'Niski', naciag: '14x18', ksztalt: 'Zamknięty', material: 'Grafit + Sonic Core' },
      opis: 'Precyzyjna rakieta z technologią tłumienia drgań.',
      plusy: ['Precyzja', 'Czucie'], minusy: ['Mniejsza główka'] }),
  S({ marka: 'dunlop', seria: 'Blackstorm', model: 'Blackstorm Titanium', rok: 2024, cena: 299, poziom: [1, 2],
      parametry: { waga: '135 g', glowka: '500 cm²', balans: 'Średni', naciag: '14x18', ksztalt: 'Otwarty', material: 'Grafit + tytan' },
      opis: 'Tania, wytrzymała rakieta na start.',
      plusy: ['Cena', 'Wytrzymałość'], minusy: ['Cięższa'] }),
  S({ marka: 'head', seria: 'Speed', model: 'Speed 135 SB', rok: 2025, cena: 549, poziom: [2, 4],
      parametry: { waga: '135 g', glowka: '500 cm²', balans: 'Średni', naciag: '14x18', ksztalt: 'Zamknięty', material: 'Grafit + Auxetic' },
      opis: 'Uniwersalna rakieta z dobrą stabilnością.',
      plusy: ['Uniwersalna', 'Stabilna'], minusy: ['Nic wybitnego'] }),
  S({ marka: 'head', seria: 'Radical', model: 'Radical 135 X', rok: 2025, cena: 599, poziom: [3, 5],
      parametry: { waga: '135 g', glowka: '500 cm²', balans: 'Niski', naciag: '14x18', ksztalt: 'Zamknięty', material: 'Grafit' },
      opis: 'Rakieta dla graczy ofensywnych, dobra przy siatce.',
      plusy: ['Zwrotność'], minusy: ['Wymaga techniki'] }),
  S({ marka: 'head', seria: 'Cyber', model: 'Cyber Pro', rok: 2024, cena: 229, poziom: [1, 1],
      parametry: { waga: '150 g', glowka: '500 cm²', balans: 'Wysoki', naciag: '14x18', ksztalt: 'Otwarty', material: 'Aluminium' },
      opis: 'Najprostsza rakieta na pierwsze wyjścia na kort.',
      plusy: ['Bardzo tania'], minusy: ['Ciężka'] }),
  S({ marka: 'harrow', seria: 'Vapor', model: 'Vapor 125', rok: 2024, cena: 799, poziom: [4, 5],
      parametry: { waga: '125 g', glowka: '490 cm²', balans: 'Niski', naciag: '14x18', ksztalt: 'Zamknięty', material: 'Grafit' },
      opis: 'Lekka i bardzo precyzyjna rakieta dla zaawansowanych.',
      plusy: ['Precyzja', 'Lekkość'], minusy: ['Wysoka cena'] }),
];

// ---------------- pomocnicze ----------------

export const slugify = (s) =>
  s.toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/ł/g, 'l')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

for (const r of rakiety) {
  r.markaSlug = r.marka;
  r.markaNazwa = marki[r.sport].find((m) => m.slug === r.marka)?.nazwa ?? r.marka;
  r.seriaSlug = slugify(r.seria);
  r.pelnaNazwa = `${r.markaNazwa} ${r.model} ${r.rok}`;
  r.slug = slugify(`${r.markaNazwa} ${r.model} ${r.rok}`);
  r.url = `/${r.sport}/rakieta/${r.slug}/`;
  r.artykulUrl = `/${r.sport}/blog/recenzja-${r.slug}/`;
  r.yt = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${r.markaNazwa} ${r.model} ${r.rok} test recenzja`)}`;
}

export const rakietyDlaSportu = (sport) => rakiety.filter((r) => r.sport === sport);
export const markiZRakietami = (sport) => marki[sport].filter((m) => rakiety.some((r) => r.sport === sport && r.marka === m.slug));

export const serieMarki = (sport, marka) => {
  const map = new Map();
  for (const r of rakiety.filter((r) => r.sport === sport && r.marka === marka)) {
    if (!map.has(r.seriaSlug)) map.set(r.seriaSlug, { slug: r.seriaSlug, nazwa: r.seria, rakiety: [] });
    map.get(r.seriaSlug).rakiety.push(r);
  }
  return [...map.values()];
};
