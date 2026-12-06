// Kluby partnerskie: gdzie grać w Polsce.
// Klub trafia tu, gdy zgodzi się zawiesić plakat Rakietomatu (z kodem QR).
// sporty: t = tenis, p = padel, s = squash
export const miasta = [
  'Warszawa', 'Kraków', 'Wrocław', 'Poznań', 'Gdańsk / Gdynia / Sopot', 'Łódź', 'Katowice i Śląsk',
  'Szczecin', 'Bydgoszcz', 'Lublin', 'Białystok', 'Rzeszów', 'Toruń', 'Kielce', 'Olsztyn', 'Opole',
  'Zielona Góra', 'Gorzów Wielkopolski',
];

export const kluby = [
  // { nazwa: 'Nazwa klubu', miasto: 'Wrocław', adres: '', sporty: ['p'], url: '', opis: '' },
];

export const klubyWMiescie = (m) => kluby.filter((k) => k.miasto === m);
