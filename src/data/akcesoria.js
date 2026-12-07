// Budżetowe akcesoria z AliExpress (program partnerski przez Indoleads).
// Akcesoria + tanie rakiety BEZ MARKI (na start, dla dzieci, rekreacja). NIGDY markowe modele (Babolat, Wilson, Nox...) = ryzyko podróbek. Bez cen: ceny na AliExpress zmieniają się codziennie.
// link: deeplink z panelu Indoleads do strony `cel`. Gdy null, przycisk prowadzi przez ogólny link partnerski.
export const ALIEXPRESS_LINK = 'https://i08o.xyz/6b16b3432b667';

const s = (q) => `https://www.aliexpress.com/w/wholesale-${q}.html`;

export const akcesoria = [
  // Rakiety bez marki (kategoria 'rakieta')
  { sport: 'tenis', kategoria: 'rakieta', id: 'rakieta-tenis-start', nazwa: 'Rakiety na start i dla dzieci', opis: 'Proste rakiety z aluminium lub kompozytu, często w zestawie z pokrowcem i piłkami. Do odbijania na wakacjach i pierwszych lekcji.', wskazowka: 'Dla dziecka dobierz długość do wzrostu (19–25 cali). Gdy gra częściej, przejdź na rakietę z polskiego sklepu.', cel: s('tennis-racket-beginner'), link: null },
  { sport: 'padel', kategoria: 'rakieta', id: 'rakieta-padel-start', nazwa: 'Rakiety do padla na start', opis: 'Tanie rakiety z włókna szklanego lub karbonu bez marki. Wystarczą, żeby sprawdzić, czy padel Ci się spodoba.', wskazowka: 'Szukaj okrągłego kształtu i miękkiej pianki EVA, wagi 340–360 g.', cel: s('padel-racket'), link: null },
  { sport: 'squash', kategoria: 'rakieta', id: 'rakieta-squash-start', nazwa: 'Rakiety do squasha na start', opis: 'Lekkie rakiety z aluminium lub karbonu bez marki, czasem w zestawie z piłką.', wskazowka: 'Na start wybierz rakietę z dużą główką i piłkę z jedną niebieską lub czerwoną kropką.', cel: s('squash-racket'), link: null },
  // Tenis
  { sport: 'tenis', id: 'owijki-tenis', nazwa: 'Owijki wierzchnie (overgrip)', opis: 'Zużywają się najszybciej, więc tu oszczędność jest największa. Bierz paczki po 10–30 sztuk.', wskazowka: 'Szukaj owijek „tacky” (lepkich) albo „dry” (suchych), jeśli pocą Ci się dłonie.', cel: s('tennis-overgrip'), link: null },
  { sport: 'tenis', id: 'tlumiki-tenis', nazwa: 'Tłumiki drgań', opis: 'Małe gumki na naciąg. Kosztują grosze, a w sklepach sportowych potrafią kosztować kilkanaście złotych za sztukę.', wskazowka: 'Zestawy po kilka sztuk w różnych kolorach to najlepszy wybór.', cel: s('tennis-vibration-dampener'), link: null },
  { sport: 'tenis', id: 'naciagi-tenis', nazwa: 'Naciągi poliestrowe (rolki 200 m)', opis: 'Dla osób, które naciągają same albo często zrywają naciąg. Jakość bywa nierówna.', wskazowka: 'Do rakiety, którą grasz na co dzień, lepiej kup sprawdzony naciąg w polskim sklepie.', cel: s('tennis-string-reel-polyester'), link: null },
  { sport: 'tenis', id: 'pilki-tenis', nazwa: 'Piłki treningowe (bezciśnieniowe)', opis: 'Do kosza treningowego i ścianki. Nie tracą ciśnienia, ale są twardsze niż meczowe.', wskazowka: 'Do meczów i turniejów kupuj piłki markowe w Polsce.', cel: s('pressureless-tennis-balls'), link: null },
  { sport: 'tenis', id: 'torby-tenis', nazwa: 'Torby i plecaki na rakiety', opis: 'Proste torby i plecaki z komorą na rakietę za ułamek ceny markowych.', wskazowka: 'Sprawdź wymiary, żeby zmieściła się rakieta 27 cali.', cel: s('tennis-racket-bag'), link: null },
  // Padel
  { sport: 'padel', id: 'owijki-padel', nazwa: 'Owijki do padla', opis: 'Te same owijki co w tenisie pasują też do padla. Paczki po kilkanaście sztuk wychodzą bardzo tanio.', wskazowka: 'Cieńsza owijka daje lepsze czucie, grubsza więcej amortyzacji.', cel: s('padel-overgrip'), link: null },
  { sport: 'padel', id: 'oslony-padel', nazwa: 'Osłony ramy (taśmy ochronne)', opis: 'Chronią górę rakiety przed uderzeniami o szybę i podłoże. Przy padlu to podstawa.', wskazowka: 'Wybieraj przezroczyste lub w kolorze rakiety, żeby nie zmieniać jej wyglądu.', cel: s('padel-racket-protector-tape'), link: null },
  { sport: 'padel', id: 'pokrowce-padel', nazwa: 'Pokrowce na rakietę', opis: 'Pokrowiec chroni rakietę przed słońcem i zarysowaniami w torbie.', wskazowka: 'Szukaj pokrowców termicznych, jeśli zostawiasz rakietę w aucie.', cel: s('padel-racket-cover'), link: null },
  { sport: 'padel', id: 'torby-padel', nazwa: 'Torby i plecaki do padla', opis: 'Plecaki z komorą na 1–2 rakiety i osobną kieszenią na buty.', wskazowka: 'Sprawdź wymiary komory na rakietę.', cel: s('padel-bag'), link: null },
  // Squash
  { sport: 'squash', id: 'owijki-squash', nazwa: 'Owijki do squasha', opis: 'Owijka w squashu zużywa się szybko, a paczki z AliExpress kosztują niewiele.', wskazowka: 'Wiele osób woli owijki frotte lub bardzo cienkie: sprawdź opis produktu.', cel: s('squash-overgrip'), link: null },
  { sport: 'squash', id: 'okulary-squash', nazwa: 'Okulary ochronne', opis: 'Tanie okulary do treningu i gry rekreacyjnej.', wskazowka: 'Na turnieje i dla dzieci kupuj okulary z certyfikatem (np. ASTM F803) w polskim sklepie. Tu nie warto oszczędzać.', cel: s('squash-protective-goggles'), link: null },
  { sport: 'squash', id: 'torby-squash', nazwa: 'Torby i pokrowce', opis: 'Pokrowce na rakietę i proste torby sportowe za niewielkie pieniądze.', wskazowka: 'Rakieta do squasha jest dłuższa niż się wydaje (ok. 68,5 cm): sprawdź wymiary.', cel: s('squash-racket-bag'), link: null },
];

// Deeplink Indoleads: https://i08o.xyz/dpl/<id>?url=<zakodowany adres AliExpress>
export const ALIEXPRESS_DEEPLINK = (url) => `https://i08o.xyz/dpl/6b16b3432b667?url=${encodeURIComponent(url)}`;
export const linkAkcesoria = (a) => a.link || (a.cel ? ALIEXPRESS_DEEPLINK(a.cel) : ALIEXPRESS_LINK);
