// Dane administratora strony i danych osobowych – wspólne dla regulaminu, polityki prywatności i cookies.
// UWAGA: przed publikacją podmień wszystkie wartości [DO UZUPEŁNIENIA]. Dopóki jakaś zostaje,
// strony prawne pokazują żółtą ramkę „Projekt dokumentu”.
export const administrator = {
  // Na razie osoba prywatna (decyzja Michała 7.12). Firma: pełna nazwa z CEIDG/KRS, np. „Jan Kowalski Rakietomat”. Osoba prywatna: imię i nazwisko.
  nazwa: 'Michał Wiewiórski',
  // Adres siedziby albo adres do korespondencji.
  adres: 'ul. Budziszyńska 65/1, 51-536 Wrocław',
  // Firma: „NIP 0000000000” (ew. REGON). Osoba prywatna: zostaw pusty tekst ''.
  identyfikatory: '', // na razie osoba prywatna (działalność nierejestrowana), bez NIP
  email: 'kontakt@rakietomat.pl',
};

export const dokumenty = {
  obowiazujeOd: '[DATA PUBLIKACJI – DO UZUPEŁNIENIA]',
  // Okres przechowywania danych w Google Analytics 4 (Administracja → Przechowywanie danych). Domyślnie 2 miesiące.
  gaRetencja: '14 miesięcy',
};

export const czyProjekt = [...Object.values(administrator), ...Object.values(dokumenty)].some((v) => String(v).includes('DO UZUPEŁNIENIA'));

// Programy partnerskie (sieci afiliacyjne), z których linki mogą pojawiać się na stronie.
export const sieciPartnerskie = [
  { nazwa: 'Awin', firma: 'AWIN AG (Niemcy)', prywatnosc: 'https://www.awin.com/pl/polityka-prywatnosci' },
  { nazwa: 'Convertiser', firma: 'Convertiser sp. z o.o. (Polska)', prywatnosc: 'https://convertiser.com/pl/privacy-policy/' },
  { nazwa: 'Circlewise', firma: 'Circlewise (program partnerski Sportano)', prywatnosc: 'https://circlewise.com/privacy-policy' },
  { nazwa: 'Indoleads (AliExpress)', firma: 'Indoleads Pte. Ltd. (Singapur)', prywatnosc: 'https://indoleads.com/privacy-policy' },
  { nazwa: 'Webgains', firma: 'Webgains Ltd. (Wielka Brytania)', prywatnosc: 'https://www.webgains.com/public/en/privacy-policy/' },
  { nazwa: 'Daisycon', firma: 'Daisycon B.V. (Holandia)', prywatnosc: 'https://www.daisycon.com/en/privacy/' },
  { nazwa: 'Adtraction', firma: 'Adtraction Marketing AB (Szwecja)', prywatnosc: 'https://adtraction.com/privacy' },
];
