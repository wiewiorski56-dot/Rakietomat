// Zdjęcia rakiet. Wpis pojawia się na stronie TYLKO, gdy sklep/marka z listy `zgody` dał na to zgodę.
// Klucz: sport|marka|model|rok (jak w bazie).
// zrodlo: id z `zgody`; url: adres zdjęcia; link: strona produktu (do podpisu „Fot. …”).

export const zgody = {
  // sportano: { nazwa: 'Sportano', data: '', aktywna: false },
  // netpadel: { nazwa: 'NET Padel', data: '', aktywna: false },
};

export const zdjecia = {
  // 'padel|nox|AT10 Genius 18K|2026': { zrodlo: 'sportano', url: 'https://…jpg', link: 'https://sportano.pl/…' },
};

export function zdjecie(r) {
  const z = zdjecia[`${r.sport}|${r.marka}|${r.model}|${r.rok}`];
  if (!z) return null;
  const zg = zgody[z.zrodlo];
  if (!zg || !zg.aktywna) return null;
  return { ...z, podpis: `Fot. ${zg.nazwa}` };
}
