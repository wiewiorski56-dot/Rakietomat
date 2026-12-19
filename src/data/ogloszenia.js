// Ogłoszenia używanych rakiet („Używane”): /uzywane/ (katalog) i /uzywane/dodaj/ (formularz).
// Ogłoszenie = zdjęcia, opis, cena i link do oferty sprzedającego na Vinted/Allegro/Allegro Lokalnie/OLX (tam płatność, wysyłka, kontakt).
// Zapis, moderacja (TAK w kolumnie „publikuj” w arkuszu) i wygasanie: osobny, prosty skrypt Apps Script narzedzia/ogloszenia/Kod.gs
// (jeden plik do wklejenia, także z telefonu). Pełniejsza wersja w narzedzia/alert-cen/Ogloszenia.gs na razie nieużywana.
// Lista ogłoszeń: przy publikacji strony scripts/import-ogloszenia.mjs zapisuje src/data/ogloszenia.json (SEO),
// a katalog w przeglądarce dociąga aktualną listę prosto ze skryptu (nowe ogłoszenia widać od razu, bez czekania na publikację).
import zapisane from './ogloszenia.json' with { type: 'json' };

// Adres wdrożonego skryptu narzedzia/ogloszenia/Kod.gs (https://script.google.com/macros/s/…/exec). Pusty = dział ukryty.
// 11.12: nowe wdrożenie (ogłoszenia + opinie). Stare wdrożenie AKfycbx1n5x… zostaje aktywne dla starych linków usuwania.
export const SKRYPT_OGLOSZEN = 'https://script.google.com/macros/s/AKfycbyPBdPJDfoUVcjNH5F5XEoz3cG82_3eLDZSQwpXCdhpTXF67oZvEwKpNr52FoaPzSWq/exec';
// Włącznik całej funkcji (strony, link w menu i stopce, sekcje w regulaminie i polityce prywatności).
export const OGLOSZENIA_WLACZONE = true; // Michał zatwierdził model z linkami 9.12
export const OGLOSZENIA_URL = OGLOSZENIA_WLACZONE ? SKRYPT_OGLOSZEN : '';
// Podgląd lokalny (z przykładowymi ogłoszeniami): PUBLIC_PODGLAD_ALERTU=1 npm run build
export const PODGLAD_OGLOSZEN = !OGLOSZENIA_URL && import.meta.env?.PUBLIC_PODGLAD_ALERTU === '1';
export const OGLOSZENIA_WIDOCZNE = !!OGLOSZENIA_URL || PODGLAD_OGLOSZEN;

export const DNI_WAZNOSCI = 30;
// Serwisy, do których można linkować (musi się zgadzać z OGL_SERWISY w Ogloszenia.gs).
export const SERWISY = { 'vinted.pl': 'Vinted', 'allegro.pl': 'Allegro', 'allegrolokalnie.pl': 'Allegro Lokalnie', 'olx.pl': 'OLX' };
// Link „Kup na …”. Tu można później podpiąć program partnerski (np. Allegro), tak jak linkDoSklepu() w ceny.js.
export const linkOgloszenia = (o) => o.link;
// Wyszukiwania używanych rakiet w innych serwisach (blok „Więcej używanych rakiet” na /uzywane/).
// Allegro: oficjalne API do wyszukiwania cudzych ofert jest zamknięte (tylko zweryfikowane aplikacje), więc linkujemy do wyszukiwania.
// ALLEGRO_SHARE: gdy Michał dołączy do Allegro Share (share.allegro.pl), tu można dopisać parametr z jego linku polecającego.
export const ALLEGRO_SHARE = '';
const FRAZY = { tenis: 'rakieta tenisowa', padel: 'rakieta do padla', squash: 'rakieta do squasha' };
export const wyszukiwaniaUzywanych = (sport) => {
  const f = FRAZY[sport]; if (!f) return [];
  const q = encodeURIComponent(f);
  return [
    { serwis: 'Allegro', url: `https://allegro.pl/listing?string=${q}&stan=${encodeURIComponent('używane')}${ALLEGRO_SHARE ? '&' + ALLEGRO_SHARE : ''}` },
    { serwis: 'OLX', url: `https://www.olx.pl/sport-hobby/q-${f.replace(/ /g, '-')}/?search%5Bfilter_enum_state%5D%5B0%5D=used` },
    { serwis: 'Vinted', url: `https://www.vinted.pl/catalog?search_text=${q}` },
  ];
};
export const STANY = { nowa: 'Nowa, nieużywana', 'jak-nowa': 'Jak nowa', dobry: 'Dobry, ślady użytkowania', uzywana: 'Mocno używana' };

// Zdjęcie: adres Dysku Google (id pliku) albo pełny adres (tylko przykłady w podglądzie).
export const adresZdjecia = (z, szer = 800) => (/^https?:/.test(z) ? z : `https://drive.google.com/thumbnail?id=${encodeURIComponent(z)}&sz=w${szer}`);

const PRZYKLADY = [
  { id: 'a1b2c3d4', sport: 'tenis', slug: 'babolat-pure-drive-2025', model: 'Babolat Pure Drive 2025', tytul: 'Babolat Pure Drive 2025, G2, naciąg RPM Blast', stan: 'dobry', cena: 520, neg: true, miasto: 'Wrocław', wysylka: true, odbior: true, uchwyt: 'G2',
    opis: 'Grana ok. pół roku, 2 razy w tygodniu. Rama bez pęknięć, drobne otarcia na górze główki (widać na zdjęciu). Naciąg Babolat RPM Blast 24 kg, założony miesiąc temu. Sprzedaję, bo przechodzę na lżejszą rakietę.',
    zdjecia: ['https://sportano.pl/img/listing_product_thumbnail/3/3/3324922165553_20-jpg/rakieta-tenisowa-babolat-pure-drive-gen11-blue.jpg'], podpis: 'Kuba', data: '2026-12-09', link: 'https://www.vinted.pl/items/0000000-przyklad', serwis: 'Vinted' },
  { id: 'e5f6a7b8', sport: 'padel', slug: 'bullpadel-flow-legend-2026', model: 'Bullpadel Flow Legend 2026', tytul: 'Bullpadel Flow Legend – zagrana 5 razy', stan: 'jak-nowa', cena: 690, neg: false, miasto: 'Warszawa', wysylka: true, odbior: false,
    opis: 'Kupiona w listopadzie, zagrana pięć razy. Za ciężka dla mnie, stąd sprzedaż. Pokrowiec w zestawie. Wysyłka Allegro Smart.',
    zdjecia: ['https://sportano.pl/img/listing_product_thumbnail/8/4/8445402974122_40-jpg/rakieta-do-padla-bullpadel-flow-legend.jpg'], podpis: 'Ola', data: '2026-12-08', link: 'https://allegro.pl/oferta/przyklad-0000000', serwis: 'Allegro' },
  { id: 'c9d0e1f2', sport: 'squash', slug: 'black-knight-hex-blaze-2025', model: 'Black Knight Hex Blaze 2025', tytul: 'Black Knight Hex Blaze, nowy naciąg', stan: 'dobry', cena: 260, neg: true, miasto: 'Kraków', wysylka: false, odbior: true,
    opis: 'Rakieta w dobrym stanie, nowa owijka i naciąg. Odbiór osobisty w Krakowie, szczegóły na OLX.',
    zdjecia: ['https://sportano.pl/img/listing_product_thumbnail/6/2/628069890471_20-jpg/rakieta-do-squasha-black-knight-hex-blaze.jpg'], podpis: 'Marek', data: '2026-12-07', link: 'https://www.olx.pl/d/oferta/przyklad-CID0.html', serwis: 'OLX' },
];

export const ogloszenia = PODGLAD_OGLOSZEN ? PRZYKLADY : (zapisane.ogloszenia || []);
export const ogloszeniaRakiety = (r) => ogloszenia.filter((o) => o.sport === r.sport && o.slug === r.slug);
