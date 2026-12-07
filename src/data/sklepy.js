// Sklepy i dystrybutorzy. Źródło: research/sklepy-rakiety-pl.xlsx (5.12.2026).
// sporty: t = tenis, p = padel, s = squash
// online: czy sklep sprzedaje przez internet; miasta: sklepy stacjonarne.
// afiliacja: znany program partnerski (null = brak / nieznany).

export const sklepy = [
  { id: 'netpadel', nazwa: 'NET Padel (Net Academy)', url: 'https://netpadel.pl', sporty: ['p'], online: true, miasta: [{ miasto: 'Wrocław', adres: 'Kiełczów, ul. Rzeczna (NET Padel Country Club)' }], odbior: true, afiliacja: null, tylkoPrawdziwe: true, opis: 'Sklep klubu NET Padel pod Wrocławiem: Siux, Head, Babolat i marka Endless. Ceny sprawdzone ręcznie.' },
  { id: 'sportano', nazwa: 'Sportano', url: 'https://sportano.pl', sporty: ['t', 'p', 's'], online: true, miasta: [{ miasto: 'Warszawa', adres: 'ul. Malborska 47' }, { miasto: 'Zielona Góra', adres: '' }], odbior: true, afiliacja: 'Circlewise', opis: 'Największy wybór we wszystkich trzech sportach, rezerwacja do obejrzenia w sklepie.' },
  { id: 'decathlon', nazwa: 'Decathlon', url: 'https://www.decathlon.pl', sporty: ['t', 'p', 's'], online: true, miasta: [{ miasto: 'Cała Polska', adres: 'sieć sklepów' }], odbior: true, afiliacja: 'TradeTracker / Convertiser / Webgains', opis: 'Sieć multisport z marką własną (Artengo, Kuikma) i marketplace.' },
  { id: 'strefatenisa', nazwa: 'Strefa Tenisa', url: 'https://strefatenisa.com.pl', sporty: ['t', 's'], online: true, miasta: [{ miasto: 'Warszawa', adres: 'al. Bohaterów Września 12' }, { miasto: 'Warszawa', adres: 'ul. Puławska 531' }], odbior: null, afiliacja: null, opis: 'Specjalista tenis i squash, serwis i naciąganie rakiet.' },
  { id: 'strefapadla', nazwa: 'Strefa Padla', url: 'https://strefapadla.com.pl', sporty: ['p'], online: true, miasta: [{ miasto: 'Warszawa', adres: 'al. Bohaterów Września 12' }], odbior: null, afiliacja: null, opis: 'Padlowa część Strefy Tenisa.' },
  { id: 'protenis', nazwa: 'ProTenis', url: 'https://www.protenis.com.pl', sporty: ['t', 'p'], online: true, miasta: [{ miasto: 'Warszawa', adres: 'ul. Myśliwiecka 4/4a' }], odbior: true, afiliacja: null, opis: 'Tenis i padel, wypożyczanie rakiet testowych.' },
  { id: 'dopadla', nazwa: 'DoPadla.pl', url: 'https://dopadla.pl', sporty: ['p'], online: true, miasta: [{ miasto: 'Warszawa', adres: 'ul. Augustówka 21' }], odbior: true, afiliacja: null, opis: 'Specjalista padel, salon w Warszawie, testowanie rakiet.' },
  { id: 'dotenisa', nazwa: 'DoTenisa.pl', url: 'https://dotenisa.pl', sporty: ['t'], online: true, miasta: [{ miasto: 'Warszawa', adres: 'ul. Augustówka 21' }], odbior: null, afiliacja: null, opis: 'Specjalista tenis, siostrzany sklep DoPadla.pl.' },
  { id: 'squashtime', nazwa: 'SquashTime.pl', url: 'https://www.squashtime.pl', sporty: ['s'], online: true, miasta: [], odbior: null, afiliacja: null, opis: 'Specjalista squash.' },
  { id: 'rakietydosquasha', nazwa: 'Rakiety Do Squasha', url: 'https://rakietydosquasha.pl', sporty: ['s'], online: true, miasta: [{ miasto: 'Kraków', adres: 'ul. Księcia Józefa 54a (Paolo Squash Club)' }], odbior: null, afiliacja: null, opis: 'Mały sklep prowadzony przez trenera squasha.' },
  { id: 'comeon', nazwa: 'Come-on.pl', url: 'https://come-on.pl', sporty: ['t', 's'], online: true, miasta: [{ miasto: 'Wrocław', adres: 'ul. Piłsudskiego 40' }], odbior: true, afiliacja: null, opis: 'Tenis i squash, odbiór osobisty we Wrocławiu.' },
  { id: 'radicalpadel', nazwa: 'Radical Padel (pro shop)', url: 'https://radicalpadel.pl/sklep/', sporty: ['p'], online: false, miasta: [{ miasto: 'Wrocław', adres: 'Bielany Wrocławskie, ul. Logistyczna 8' }], odbior: true, afiliacja: null, opis: 'Sklep w klubie padlowym.' },
  { id: 'propadel', nazwa: 'ProPadel Jutrzenki (pro shop)', url: 'https://wapwarsaw.pl/sklep/', sporty: ['p'], online: false, miasta: [{ miasto: 'Warszawa', adres: 'klub ProPadel Jutrzenki' }], odbior: null, afiliacja: null, opis: 'Sklep w klubie padlowym.' },
  { id: 'padelproshop', nazwa: 'PadelPROShop', url: 'https://padelproshop.com/pl', sporty: ['p'], online: true, miasta: [], odbior: false, afiliacja: null, opis: 'Hiszpański sklep padlowy z polską wersją i cenami w złotych.' },
  { id: 'padelowcy', nazwa: 'Padelowcy.pl', url: 'https://padelowcy.pl', sporty: ['p'], online: true, miasta: [{ miasto: 'Poznań', adres: 'siedziba firmy' }], odbior: false, afiliacja: null, opis: 'Specjalista padel.' },
  { id: 'padlowo', nazwa: 'Padlowo.pl', url: 'https://padlowo.pl', sporty: ['p'], online: true, miasta: [], odbior: null, afiliacja: null, opis: 'Szeroki wybór marek padlowych.' },
  { id: 'intopadel', nazwa: 'Intopadel.pl', url: 'https://intopadel.pl', sporty: ['p'], online: true, miasta: [], odbior: null, afiliacja: null, opis: 'Sklep padel z doradztwem w wyborze rakiety.' },
  { id: 'padelshop', nazwa: 'PadelShop.pl', url: 'https://www.padelshop.pl', sporty: ['p'], online: true, miasta: [], odbior: null, afiliacja: null, opis: 'Sklep padel online.' },
  { id: 'labandeja', nazwa: 'Labandeja.pl', url: 'https://labandeja.pl', sporty: ['p'], online: true, miasta: [], odbior: null, afiliacja: null, opis: 'Sklep padel (do weryfikacji).' },
  { id: 'tennispoint', nazwa: 'Tennis-Point.pl', url: 'https://www.tennis-point.pl', sporty: ['t', 'p', 's'], online: true, miasta: [], odbior: false, afiliacja: null, opis: 'Duży sklep rakietowy (niemiecka sieć).' },
  { id: 'skleptenisa', nazwa: 'SklepTenisa.pl', url: 'https://skleptenisa.pl', sporty: ['t', 'p', 's'], online: true, miasta: [{ miasto: 'Poznań', adres: 'os. Oświecenia 59' }], odbior: null, afiliacja: null, opis: 'Tenis, squash i padel, sklep stacjonarny w Poznaniu.' },
  { id: 'tenisista', nazwa: 'Tenisista.pl', url: 'https://tenisista.pl', sporty: ['t'], online: true, miasta: [{ miasto: 'Kraków', adres: 'ul. Na Błoniach 1' }], odbior: null, afiliacja: null, opis: 'Specjalista tenis.' },
  { id: 'skleptenisisty', nazwa: 'Skleptenisisty.pl', url: 'https://skleptenisisty.pl', sporty: ['t'], online: true, miasta: [{ miasto: 'Kraków', adres: 'ul. Szlak 65' }], odbior: null, afiliacja: null, opis: 'Tenis, badminton, tenis stołowy.' },
  { id: 'squashmarket', nazwa: 'Squashmarket.pl', url: 'https://squashmarket.pl', sporty: ['s'], online: true, miasta: [], odbior: null, afiliacja: null, opis: 'Specjalista squash.' },
  { id: 'martes', nazwa: 'Martes Sport', url: 'https://sklepmartes.pl', sporty: ['t', 'p'], online: true, miasta: [{ miasto: 'Cała Polska', adres: 'sieć sklepów' }], odbior: null, afiliacja: null, opis: 'Sieć multisport, głównie tańszy segment.' },
  { id: 'babolatpl', nazwa: 'Babolat Polska (sklep marki)', url: 'https://babolat-tenis.pl', sporty: ['t'], online: true, miasta: [{ miasto: 'Szczecin', adres: 'ul. Łukasińskiego 110' }], odbior: null, afiliacja: null, opis: 'Oficjalny sklep marki Babolat.' },
  { id: 'tytan', nazwa: 'TYTAN.shop', url: 'https://www.tytan.shop', sporty: ['t', 's'], online: true, miasta: [{ miasto: 'Wrocław', adres: '' }], odbior: null, afiliacja: null, opis: 'Tenis i squash we Wrocławiu.' },
  { id: 'ltech', nazwa: 'L.TECH', url: 'https://skleptech.pl', sporty: ['t', 'p'], online: true, miasta: [{ miasto: 'Rzeszów', adres: '' }], odbior: true, afiliacja: null, opis: 'Sklep z działem tenisowym.' },
  { id: 'ganador', nazwa: 'Ganador Sport', url: 'https://www.ganadorsport.pl', sporty: ['t'], online: true, miasta: [{ miasto: 'Warszawa', adres: 'ul. Płochocińska 97B' }], odbior: null, afiliacja: null, opis: 'Autoryzowany sprzedawca Yonex.' },
  { id: 'tenislab', nazwa: 'TenisLab.pl', url: 'https://tenislab.pl', sporty: ['t'], online: true, miasta: [{ miasto: 'Gdańsk', adres: 'Rokitnica, ul. Bursztynowa 4B/3' }], odbior: null, afiliacja: null, opis: 'Autoryzowany sprzedawca Yonex.' },
  { id: 'forehand', nazwa: 'Forehand', url: 'https://forehand.pl', sporty: ['t'], online: true, miasta: [{ miasto: 'Częstochowa', adres: 'ul. Św. Rocha 53' }], odbior: null, afiliacja: null, opis: 'Sklep tenisowy w Częstochowie (W&W Racket Sports) ze sklepem internetowym forehand.pl. Sprzedaje też na marketplace Decathlonu.' },
  { id: 'sportclub', nazwa: 'Grupa Sport Club', url: null, sporty: ['t'], online: false, miasta: [{ miasto: 'Szczecin', adres: 'ul. Wojska Polskiego 127' }], odbior: null, afiliacja: null, opis: 'Sklep tenisowy.' },
  { id: 'gigatennis', nazwa: 'GigaTennis Europe', url: null, sporty: ['t'], online: false, miasta: [{ miasto: 'Lublin', adres: 'Al. Zygmuntowskie 4' }], odbior: null, afiliacja: null, opis: 'Sklep tenisowy.' },
  { id: 'novasport', nazwa: 'Novasport', url: null, sporty: ['t'], online: false, miasta: [{ miasto: 'Kraków', adres: 'ul. Bandurskiego 24, I piętro' }], odbior: null, afiliacja: null, opis: 'Sklep tenisowy.' },
  { id: 'sportskitenis', nazwa: 'Sport-Ski-Tenis', url: null, sporty: ['t'], online: false, miasta: [{ miasto: 'Wrocław', adres: 'ul. Januszowicka 9/1' }], odbior: null, afiliacja: null, opis: 'Sklep sportowy.' },
  { id: 'tenisbadminton', nazwa: 'Tenis i Badminton', url: null, sporty: ['t'], online: false, miasta: [{ miasto: 'Łódź', adres: 'ul. Tymienieckiego 22/24' }], odbior: null, afiliacja: null, opis: 'Sklep tenisowy.' },
  { id: 'tenispoint-bdg', nazwa: 'TenisPoint Bydgoszcz', url: null, sporty: ['t'], online: false, miasta: [{ miasto: 'Bydgoszcz', adres: 'ul. Szajnochy 9' }], odbior: null, afiliacja: null, opis: 'Sklep tenisowy.' },
  { id: 'bazasport', nazwa: 'Baza Sport Gdynia', url: null, sporty: ['t'], online: false, miasta: [{ miasto: 'Gdynia', adres: 'ul. Grottgera 19' }], odbior: null, afiliacja: null, opis: 'Sklep sportowy.' },
  { id: 'megasport', nazwa: 'Mega Sport Hurt-Detal', url: null, sporty: ['t'], online: false, miasta: [{ miasto: 'Kielce', adres: 'ul. Duża 5' }], odbior: null, afiliacja: null, opis: 'Sklep sportowy.' },
  { id: 'kampinosport', nazwa: 'Kampinosport', url: null, sporty: ['t'], online: false, miasta: [{ miasto: 'Stare Babice', adres: 'ul. Izabelińska 79' }], odbior: null, afiliacja: null, opis: 'Sklep sportowy pod Warszawą.' },
  { id: 'gemsetmecz', nazwa: 'GemSetMecz', url: null, sporty: ['t'], online: false, miasta: [{ miasto: 'Gdańsk', adres: 'Lublewo Gdańskie, ul. Kwiatowa 1' }], odbior: null, afiliacja: null, opis: 'Sklep tenisowy.' },
  { id: 'silesiaclub', nazwa: 'Silesia Club Tennis&Squash', url: null, sporty: ['t', 's'], online: false, miasta: [{ miasto: 'Bytom', adres: 'ul. Dzierżonia 19' }], odbior: null, afiliacja: null, opis: 'Klub z pro shopem.' },
];

const kod = { tenis: 't', padel: 'p', squash: 's' };

export function sklepyDlaSportu(sport) {
  return sklepy.filter((s) => s.sporty.includes(kod[sport]));
}

export function sklepyOnlineDlaSportu(sport) {
  return sklepyDlaSportu(sport).filter((s) => s.online && s.url);
}

export function sklep(id) {
  return sklepy.find((s) => s.id === id);
}
