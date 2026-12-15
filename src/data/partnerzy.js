// Partnerzy Rakietomatu (wymiana bez opłat – zwykły link, bez rel="sponsored").
// TennisFinalsPro: zatwierdzone przez Michała 14.12.2026.
// prowizja: true = partner płaci nam prowizję od sprzedaży (link rel="sponsored" + dopisek „Partner z prowizją”).
// logoBiale opcjonalne – bez niego w stopce pokazujemy nazwę.
export const partnerzy = [
  {
    id: 'tennisfinalspro',
    nazwa: 'TennisFinalsPro',
    url: 'https://tennisfinalspro.com',
    kafelek: '/partnerzy/tennisfinalspro.webp',
    kafelekMaly: '/partnerzy/tennisfinalspro-767.webp',
    logoBiale: '/partnerzy/tennisfinalspro-logo-biale.png',
    opis: 'TennisFinalsPro – polska platforma tenisowa: turnieje i ligi, rezerwacja kortów, kluby i akademie, rankingi i wyniki LIVE.',
    dodatek: 'Jeśli grasz w tenisa amatorsko, znajdziesz tam turnieje i ligi w swojej okolicy, wolne korty oraz aktualne wyniki. To świetne uzupełnienie Rakietomatu: u nas wybierzesz i porównasz rakietę, a na TennisFinalsPro znajdziesz, gdzie nią zagrać.',
  },
  {
    // Geo Shot: kod RAKIETOMAT −10% dla graczy, 10% prowizji dla nas (propozycja marki 15.12.2026).
    id: 'geoshot',
    nazwa: 'Geo Shot',
    url: 'https://geoshotpadel.com/pl',
    prowizja: true,
    kafelek: '/partnerzy/geoshot.webp',
    kafelekMaly: '/partnerzy/geoshot-767.webp',
    opis: 'Geo Shot – polska marka rakiet do padla z kosmicznym designem. W ofercie Aurora, Puera, Nyctanthus i Aestus: od miękkich rakiet na start po diamenty z karbonem 18K.',
    dodatek: 'Z kodem RAKIETOMAT kupisz rakiety Geo Shot 10% taniej w sklepie marki. Wszystkie modele z parametrami i ceną po kodzie znajdziesz też w naszej bazie rakiet do padla.',
    link2: { url: '/padel/rakiety/geoshot/', tekst: 'Rakiety Geo Shot w Rakietomacie' },
  },
];
