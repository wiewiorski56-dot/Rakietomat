// Rakietomat – część 3 z 6. Wklej jako osobny plik „czesc3”. Koniec części oznacza linia KONIEC CZĘŚCI 3.
function listaOpinii_() {
  var sh = arkuszOpinii_(), n = sh.getLastRow();
  var w = n < 2 ? [] : sh.getRange(2, 1, n - 1, NAGLOWKI_OPINII.length).getValues();
  var wynik = {};
  w.forEach(function (r) {
    if (String(r[KO.publikuj]).trim().toUpperCase() !== 'TAK') return;
    var k = r[KO.sport] + '/' + r[KO.slug];
    (wynik[k] = wynik[k] || []).push({
      n: String(r[KO.podpis]), o: Number(r[KO.ocena]), p: r[KO.poziom] || null, s: r[KO.staz] || null, t: String(r[KO.tekst]),
      d: Utilities.formatDate(new Date(r[KO.data]), 'Europe/Warsaw', 'yyyy-MM-dd'), odp: r[KO.odp] ? String(r[KO.odp]) : undefined,
    });
  });
  return ContentService.createTextOutput(JSON.stringify({ opinie: wynik })).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Rakietomat – ogłoszenia używanych rakiet („Używane”).
 * Drugi plik w TYM SAMYM projekcie Apps Script co Kod.gs (Plik → + → Skrypt, nazwa „Ogloszenia”).
 * doPost/doGet w Kod.gs przekazują tu zapytania z typ=ogl-* / a=ogl-*.
 *
 * Jak to działa:
 *  1. Sprzedający wypełnia formularz na rakietomat.pl/uzywane/dodaj/ (bez konta). Podaje e-mail, który NIGDY nie jest publikowany.
 *  2. Skrypt zapisuje ogłoszenie (status „niepotwierdzone”), zdjęcia na Dysku Google, i wysyła mail z linkiem potwierdzającym.
 *  3. Po kliknięciu linku ogłoszenie czeka na moderację (status „do moderacji”), a na rakietomatpl@gmail.com przychodzi mail
 *     z przyciskami „Publikuj” / „Odrzuć”. (AUTOPUBLIKACJA = true pomija moderację: publikujemy od razu po potwierdzeniu.)
 *  4. Opublikowane ogłoszenie wisi 30 dni. 3 dni przed końcem sprzedający dostaje mail „Przedłuż”.
 *  5. Ogłoszenie zawiera link do oferty sprzedającego na Vinted, Allegro, Allegro Lokalnie lub OLX. Kupujący klika „Kup na …”
 *     i kupuje tam (płatność, wysyłka, kontakt i ochrona kupującego po stronie tego serwisu). My nie przekazujemy wiadomości ani pieniędzy.
 *  6. Sprzątanie (RODO): niepotwierdzone po 3 dniach, zakończone/wygasłe/odrzucone po 30 dniach – razem ze zdjęciami.
 */

var OGL_AUTOPUBLIKACJA = false;
var OGL_DNI_WAZNOSCI = 30;
var OGL_MAX_AKTYWNYCH_NA_ADRES = 5;
var OGL_MAX_NOWYCH_NA_GODZINE = 20;
var OGL_REZERWA_MAILI = 25; // tyle dziennego limitu Gmaila zostawiamy dla alertów cen i potwierdzeń
// Serwisy, do których można linkować ofertę (host → nazwa na przycisku).
var OGL_SERWISY = { 'vinted.pl': 'Vinted', 'allegro.pl': 'Allegro', 'allegrolokalnie.pl': 'Allegro Lokalnie', 'olx.pl': 'OLX' };
var OGL_MODERATOR = 'rakietomatpl@gmail.com';
var OGL_FOLDER = 'Rakietomat – zdjęcia ogłoszeń';
var OGL_STANY = { nowa: 'Nowa, nieużywana', 'jak-nowa': 'Jak nowa', dobry: 'Dobry, ślady użytkowania', uzywana: 'Mocno używana' };
var OGL_POWODY = {
  zakazane: 'ogłoszenie dotyczy rzeczy, której nie można sprzedawać w Serwisie (np. podróbki, rzeczy niepochodzące z legalnego źródła) albo nie dotyczy sprzętu do tenisa, padla lub squasha',
  firma: 'ogłoszenie wygląda na ofertę firmy lub sklepu, a dział „Używane” jest na razie tylko dla osób prywatnych',
  dane: 'ogłoszenie zawiera dane kontaktowe, linki lub dane osobowe innych osób w treści albo na zdjęciach',
  zdjecia: 'zdjęcia nie pokazują sprzedawanej rakiety albo nie są Twoimi zdjęciami',
  cena: 'cena lub opis są nierzetelne albo wprowadzają w błąd',
  link: 'link nie prowadzi do aktywnej oferty tej rakiety na Vinted, Allegro, Allegro Lokalnie lub OLX',
  spam: 'ogłoszenie jest powielone, wygląda na spam albo próbę oszustwa',
};
var NAGLOWKI_OGL = ['ID', 'Data', 'Email', 'Token', 'Status', 'Sport', 'Rakieta (slug)', 'Marka i model', 'Tytuł', 'Stan', 'Cena', 'Do negocjacji',
  'Miasto', 'Wysyłka', 'Odbiór osobisty', 'Uchwyt', 'Opis', 'Zdjęcia (Dysk)', 'Podpis', 'Potwierdzono', 'Opublikowano', 'Wygasa', 'Przypomniano', 'Zakończono',
  'Link do oferty', 'Serwis', 'Powód odrzucenia', 'Strona'];
var KG = {};
NAGLOWKI_OGL.forEach(function (n, i) { KG[['id', 'data', 'email', 'token', 'status', 'sport', 'slug', 'model', 'tytul', 'stan', 'cena', 'neg', 'miasto', 'wysylka', 'odbior',
  'uchwyt', 'opis', 'zdjecia', 'podpis', 'potw', 'opubl', 'wygasa', 'przyp', 'konc', 'link', 'serwis', 'powod', 'strona'][i]] = i; });

function arkuszOgl_() {
  var ss = arkuszGlowny_();
  var sh = ss.getSheetByName('Ogloszenia') || ss.insertSheet('Ogloszenia');
  if (sh.getLastRow() === 0) { sh.appendRow(NAGLOWKI_OGL); sh.setFrozenRows(1); }
  return sh;
}
function wierszeOgl_(sh) {
  var n = sh.getLastRow();
  return n < 2 ? [] : sh.getRange(2, 1, n - 1, NAGLOWKI_OGL.length).getValues();
}
function znajdzOgl_(w, pole, wartosc) {
  for (var i = 0; i < w.length; i++) if (String(w[i][KG[pole]]) === String(wartosc)) return i;
  return -1;
}
function ustawOgl_(sh, i, pole, wartosc) { sh.getRange(i + 2, KG[pole] + 1).setValue(wartosc); }
function linkOgl_(akcja, param) { return ScriptApp.getService().getUrl() + '?a=' + akcja + '&' + param; }
function kluczAdmina_() {
  var p = PropertiesService.getScriptProperties();
  var k = p.getProperty('OGL_ADMIN');
  if (!k) { k = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''); p.setProperty('OGL_ADMIN', k); }
  return k;
}
function moznaWyslac_(ile) { return MailApp.getRemainingDailyQuota() >= (ile || 1) + OGL_REZERWA_MAILI; }
function licznik_(klucz, limit) {
  var c = CacheService.getScriptCache(), n = Number(c.get(klucz) || 0);
  if (n >= limit) return false;
  c.put(klucz, String(n + 1), 3600);
  return true;
}
function czysty_(s, max) { return String(s || '').replace(/\r/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max); }
var LINK_RE = /https?:|www\.|\.(com|net|eu|xyz|ru|info|shop|link|top|site|online)\b|[a-z0-9-]\.pl\/|bit\.ly|t\.me|wa\.me/i;
var KONTAKT_RE = /@|(\+?48[\s-]?)?\b\d{3}[\s-]?\d{3}[\s-]?\d{3}\b/;
function tekstOgl_(html) {
  return '<div style="font-family:Arial,sans-serif;max-width:560px;line-height:1.5;color:#16121a">' + html
    + '<p style="color:#667;font-size:12px;margin-top:24px">Rakietomat – porównywarka rakiet · <a href="' + STRONA + '/regulamin/#ogloszenia">Zasady ogłoszeń</a> · <a href="' + STRONA + '/prywatnosc/#ogloszenia">Prywatność</a></p></div>';
}
function przycisk_(href, tekst, kolor) {
  return '<a href="' + href + '" style="display:inline-block;background:' + (kolor || '#d0192f') + ';color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold;margin:4px 6px 4px 0">' + tekst + '</a>';
}

// Link do oferty: tylko https i znane serwisy; usuwamy parametry (śledzenie, polecenia), zostaje sam adres oferty.
function sprawdzLink_(u) {
  var m = String(u || '').trim().match(/^https:\/\/((?:www\.|m\.)?([a-z0-9.-]+))(\/[^\s?#]*)/i);
  if (!m || m[3].length < 6 || m[3].length > 300) return null;
  var host = m[2].toLowerCase(), serwis = OGL_SERWISY[host];
  if (!serwis) return null;
  return { url: 'https://' + m[1].toLowerCase() + m[3], serwis: serwis };
}

// KONIEC CZĘŚCI 3
