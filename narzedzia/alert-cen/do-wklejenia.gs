// Rakietomat – cały skrypt w jednym pliku do wklejenia (Kod.gs + Ogloszenia.gs). Generowany: cat Kod.gs Ogloszenia.gs > do-wklejenia.gs
/**
 * Rakietomat – alert ceny „Powiadom mnie, gdy rakieta stanieje”.
 * Skrypt Google Apps Script przypięty do arkusza Google (Rozszerzenia → Apps Script).
 *
 * Co robi:
 *  - doPost: przyjmuje zapis z formularza na rakietomat.pl, dopisuje wiersz do arkusza i wysyła mail z linkiem potwierdzającym (double opt-in),
 *  - doGet: obsługuje linki „potwierdź” i „wypisz się”,
 *  - sprawdzCeny: raz dziennie czyta https://rakietomat.pl/ceny-alerty.json i wysyła maile, gdy cena spadła do progu,
 *  - usuwa niepotwierdzone zapisy po 7 dniach, wypisane adresy i wysłane alerty (bez newslettera) po 30 dniach (RODO),
 *  - opinie graczy: doPost z typ=opinia zapisuje opinię do arkusza „Opinie” (do moderacji, mail do Rakietomatu),
 *    doGet ?a=opinie zwraca opinie z „TAK” w kolumnie „Publikuj” (pobiera je strona przy publikacji),
 *  - ogłoszenia używanych rakiet: osobny plik Ogloszenia.gs w tym samym projekcie.
 * Instrukcja wdrożenia: narzedzia/alert-cen/INSTRUKCJA.md
 */

var CENY_URL = 'https://rakietomat.pl/ceny-alerty.json';
var STRONA = 'https://rakietomat.pl';
var NADAWCA = 'Rakietomat';
var ODPOWIEDZ_DO = 'kontakt@rakietomat.pl';
var MAX_ALERTOW_NA_ADRES = 20;
var MAX_ZAPISOW_NA_GODZINE = 60; // ochrona limitu maili (Gmail: 100 odbiorców dziennie)
var NAGLOWKI = ['Data', 'Email', 'Sport', 'Rakieta (slug)', 'Nazwa', 'Cena przy zapisie', 'Próg', 'Newsletter', 'Token', 'Potwierdzony', 'Wysłano alert', 'Wypisany', 'Strona'];
var K = { data: 0, email: 1, sport: 2, slug: 3, nazwa: 4, cena: 5, prog: 6, newsletter: 7, token: 8, potw: 9, wyslano: 10, wypisany: 11, strona: 12 };

// Arkusz z danymi: ten, do którego przypięty jest skrypt, a w samodzielnym projekcie (script.google.com)
// arkusz „Rakietomat – formularze” tworzony automatycznie przy pierwszym uruchomieniu (jego adres jest w Dzienniku po „instaluj”).
function arkuszGlowny_() {
  var a = SpreadsheetApp.getActiveSpreadsheet();
  if (a) return a;
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('ARKUSZ_ID');
  if (id) return SpreadsheetApp.openById(id);
  var nowy = SpreadsheetApp.create('Rakietomat – formularze');
  p.setProperty('ARKUSZ_ID', nowy.getId());
  return nowy;
}
function arkusz_() {
  var ss = arkuszGlowny_();
  var sh = ss.getSheetByName('Alerty') || ss.insertSheet('Alerty');
  if (sh.getLastRow() === 0) { sh.appendRow(NAGLOWKI); sh.setFrozenRows(1); }
  return sh;
}
function wiersze_(sh) {
  var n = sh.getLastRow();
  return n < 2 ? [] : sh.getRange(2, 1, n - 1, NAGLOWKI.length).getValues();
}
function zl_(n) { return (Math.round(n * 100) / 100).toLocaleString('pl-PL') + ' zł'; }
function esc_(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function link_(akcja, token) { return ScriptApp.getService().getUrl() + '?a=' + akcja + '&t=' + token; }

// ---------- zapis z formularza ----------
function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.typ === 'opinia') return zapiszOpinie_(p);
  if (p.typ === 'ogl-nowe') return zapiszOgloszenie_(p); // Ogloszenia.gs
  var email = String(p.email || '').trim().toLowerCase();
  var slug = String(p.slug || '');
  var prog = Number(p.prog);
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(email) || email.length > 120) return odp_('zly-email');
  if (!/^[a-z0-9-]{3,140}$/.test(slug) || !(prog >= 0) || prog > 100000) return odp_('zle-dane');
  if (!/^(tenis|padel|squash)$/.test(p.sport)) return odp_('zle-dane');

  var cache = CacheService.getScriptCache();
  var licznik = Number(cache.get('zapisy') || 0);
  if (licznik >= MAX_ZAPISOW_NA_GODZINE) return odp_('limit');
  cache.put('zapisy', String(licznik + 1), 3600);

  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = arkusz_();
    var w = wiersze_(sh);
    var aktywne = w.filter(function (r) { return r[K.email] === email && !r[K.wypisany]; });
    if (aktywne.length >= MAX_ALERTOW_NA_ADRES) return odp_('limit');
    var potwierdzonyAdres = aktywne.some(function (r) { return r[K.potw]; });
    // Ten sam adres i ta sama rakieta: aktualizujemy próg zamiast dublować.
    for (var i = 0; i < w.length; i++) {
      if (w[i][K.email] === email && w[i][K.slug] === slug && !w[i][K.wypisany]) {
        sh.getRange(i + 2, K.prog + 1).setValue(prog);
        sh.getRange(i + 2, K.wyslano + 1).setValue('');
        if (!w[i][K.potw]) wyslijPotwierdzenie_(email, w[i][K.nazwa], w[i][K.token]);
        return odp_('ok');
      }
    }
    var token = Utilities.getUuid().replace(/-/g, '');
    var nazwa = String(p.nazwa || slug).slice(0, 120);
    sh.appendRow([new Date(), email, p.sport, slug, nazwa, Number(p.cena) || '', prog, p.newsletter === 'tak' ? 'tak' : 'nie', token, potwierdzonyAdres ? new Date() : '', '', '', String(p.strona || '').slice(0, 200)]);
    if (!potwierdzonyAdres) wyslijPotwierdzenie_(email, nazwa, token);
  } finally { lock.releaseLock(); }
  return odp_('ok');
}
function odp_(status) { return ContentService.createTextOutput(JSON.stringify({ status: status })).setMimeType(ContentService.MimeType.JSON); }

function wyslijPotwierdzenie_(email, nazwa, token) {
  var html = '<p>Cześć!</p><p>Ktoś (mamy nadzieję, że Ty) poprosił na rakietomat.pl o powiadomienie, gdy stanieje <b>' + esc_(nazwa) + '</b>.</p>'
    + '<p><a href="' + link_('potwierdz', token) + '" style="background:#d0192f;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold">Potwierdzam, chcę dostać alert</a></p>'
    + '<p>Jeśli to nie Ty, zignoruj tę wiadomość. Bez potwierdzenia usuniemy adres po 7 dniach.</p>'
    + '<p style="color:#667">Rakietomat – porównywarka rakiet · <a href="' + STRONA + '/prywatnosc/">Polityka prywatności</a></p>';
  MailApp.sendEmail({ to: email, subject: 'Potwierdź alert ceny: ' + nazwa, htmlBody: html, name: NADAWCA, replyTo: ODPOWIEDZ_DO });
}

// ---------- linki z maili ----------
function doGet(e) {
  var a = e && e.parameter && e.parameter.a, t = e && e.parameter && e.parameter.t;
  if (a === 'opinie') return listaOpinii_();
  if (a === 'ogloszenia' || /^ogl/.test(a || '')) return doGetOgl_(e); // Ogloszenia.gs
  if (!t || !/^[a-f0-9]{32}$/.test(t)) return strona_('Nieprawidłowy link.');
  var sh = arkusz_(), w = wiersze_(sh);
  var idx = -1;
  for (var i = 0; i < w.length; i++) if (w[i][K.token] === t) { idx = i; break; }
  if (idx < 0) return strona_('Ten link już nie działa. Możesz zapisać się ponownie na rakietomat.pl.');
  var email = w[idx][K.email];
  if (a === 'potwierdz') {
    // potwierdzamy wszystkie oczekujące alerty tego adresu
    for (var j = 0; j < w.length; j++) if (w[j][K.email] === email && !w[j][K.potw] && !w[j][K.wypisany]) sh.getRange(j + 2, K.potw + 1).setValue(new Date());
    return strona_('Gotowe! Alert dla <b>' + esc_(w[idx][K.nazwa]) + '</b> jest aktywny. Napiszemy, gdy cena spadnie.');
  }
  if (a === 'wypisz') {
    for (var k = 0; k < w.length; k++) if (w[k][K.email] === email && !w[k][K.wypisany]) sh.getRange(k + 2, K.wypisany + 1).setValue(new Date());
    return strona_('Wypisaliśmy Cię ze wszystkich alertów i newslettera Rakietomatu. Nie dostaniesz od nas więcej maili.');
  }
  return strona_('Nieznana akcja.');
}
function strona_(tekst) {
  return HtmlService.createHtmlOutput('<div style="font-family:sans-serif;max-width:520px;margin:60px auto;text-align:center"><h2 style="color:#d0192f">Rakietomat</h2><p>' + tekst + '</p><p><a href="' + STRONA + '">Wróć na rakietomat.pl</a></p></div>').setTitle('Rakietomat');
}

// ---------- codzienne sprawdzanie ----------
function sprawdzCeny() {
  var dane = JSON.parse(UrlFetchApp.fetch(CENY_URL, { muteHttpExceptions: false }).getContentText());
  var ceny = dane.ceny || {};
  var sh = arkusz_(), w = wiersze_(sh);
  var teraz = new Date(), DZIEN = 86400000;
  var doUsuniecia = [];
  for (var i = 0; i < w.length; i++) {
    var r = w[i];
    if (!r[K.potw] && teraz - new Date(r[K.data]) > 7 * DZIEN) { doUsuniecia.push(i + 2); continue; }
    if (r[K.wypisany] && teraz - new Date(r[K.wypisany]) > 30 * DZIEN) { doUsuniecia.push(i + 2); continue; }
    // Wysłany alert bez zgody na newsletter: usuwamy po 30 dniach (zgodnie z polityką prywatności).
    if (r[K.wyslano] && r[K.newsletter] !== 'tak' && teraz - new Date(r[K.wyslano]) > 30 * DZIEN) { doUsuniecia.push(i + 2); continue; }
    if (!r[K.potw] || r[K.wypisany] || r[K.wyslano]) continue;
    var c = ceny[r[K.slug]];
    if (!c || c[0] == null) continue;
    var cena = Number(c[0]), prog = Number(r[K.prog]);
    if (prog > 0 && cena > prog) continue;
    if (MailApp.getRemainingDailyQuota() < 3) break; // resztę wyślemy jutro
    wyslijAlert_(r, cena, c[1], c[3]);
    sh.getRange(i + 2, K.wyslano + 1).setValue(teraz);
  }
  doUsuniecia.reverse().forEach(function (n) { sh.deleteRow(n); });
  usunOdrzuconeOpinie_();
}
// Odrzucone opinie (NIE w „Publikuj”) usuwamy po 30 dniach (polityka prywatności, pkt 6b).
function usunOdrzuconeOpinie_() {
  var sh = arkuszOpinii_(), n = sh.getLastRow();
  if (n < 2) return;
  var w = sh.getRange(2, 1, n - 1, NAGLOWKI_OPINII.length).getValues(), teraz = new Date();
  for (var i = w.length - 1; i >= 0; i--) {
    if (String(w[i][KO.publikuj]).trim().toUpperCase() === 'NIE' && teraz - new Date(w[i][KO.data]) > 30 * 86400000) sh.deleteRow(i + 2);
  }
}
function wyslijAlert_(r, cena, sklep, adres) {
  var bylo = Number(r[K.cena]);
  var temat = (bylo ? 'Taniej! ' : 'Jest w sklepie: ') + r[K.nazwa] + ' od ' + zl_(cena);
  var html = '<p>Cześć!</p><p><b>' + esc_(r[K.nazwa]) + '</b> kosztuje teraz <b>' + zl_(cena) + '</b> (najtaniej w ' + esc_(sklep) + ')'
    + (bylo ? ', a w chwili zapisu na alert kosztowała ' + zl_(bylo) + '.' : '.') + '</p>'
    + '<p><a href="' + adres + '?utm_source=alert&utm_medium=email" style="background:#d0192f;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold">Zobacz ceny w sklepach</a></p>'
    + '<p>Ceny w sklepach szybko się zmieniają, więc sprawdź aktualną cenę przed zakupem. To jednorazowy alert dla tej rakiety.</p>'
    + '<p style="color:#667">Nie chcesz więcej maili? <a href="' + link_('wypisz', r[K.token]) + '">Wypisz się jednym kliknięciem</a>.</p>';
  MailApp.sendEmail({ to: r[K.email], subject: temat, htmlBody: html, name: NADAWCA, replyTo: ODPOWIEDZ_DO });
}

// ---------- jednorazowa instalacja ----------
// Uruchom raz z edytora (przycisk ▶ przy funkcji „instaluj”). Tworzy arkusz „Alerty” i codzienne sprawdzanie o 9:00.
function instaluj() {
  arkusz_();
  arkuszOpinii_();
  instalujOgloszenia_();
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'sprawdzCeny') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('sprawdzCeny').timeBased().everyDays(1).atHour(9).inTimezone('Europe/Warsaw').create();
  console.log('Gotowe. Arkusz z danymi: ' + arkuszGlowny_().getUrl());
}

// ---------- opinie graczy ----------
// Arkusz „Opinie”: jeden wiersz = jedna opinia. Moderacja: wpisz TAK w kolumnie „Publikuj”, żeby opinia pojawiła się
// na stronie przy najbliższej publikacji (codziennie ok. 5:17 albo po każdej zmianie strony), NIE = odrzucona.
// „Odpowiedź Rakietomatu” (opcjonalnie) wyświetla się pod opinią.
var NAGLOWKI_OPINII = ['Data', 'Sport', 'Rakieta (slug)', 'Nazwa', 'Podpis', 'Ocena', 'Poziom', 'Jak długo gra', 'Opinia', 'Publikuj', 'Odpowiedź Rakietomatu', 'Strona'];
var KO = { data: 0, sport: 1, slug: 2, nazwa: 3, podpis: 4, ocena: 5, poziom: 6, staz: 7, tekst: 8, publikuj: 9, odp: 10, strona: 11 };
var MAX_OPINII_NA_GODZINE = 30;
var POWIADOM_O_OPINII = 'rakietomatpl@gmail.com';

function arkuszOpinii_() {
  var ss = arkuszGlowny_();
  var sh = ss.getSheetByName('Opinie') || ss.insertSheet('Opinie');
  if (sh.getLastRow() === 0) { sh.appendRow(NAGLOWKI_OPINII); sh.setFrozenRows(1); }
  return sh;
}
function zapiszOpinie_(p) {
  var slug = String(p.slug || ''), sport = String(p.sport || '');
  var podpis = String(p.podpis || '').replace(/\s+/g, ' ').trim();
  var tekst = String(p.tekst || '').replace(/\r/g, '').replace(/\n{3,}/g, '\n\n').trim();
  var ocena = Number(p.ocena);
  if (!/^[a-z0-9-]{3,140}$/.test(slug) || !/^(tenis|padel|squash)$/.test(sport)) return odp_('zle-dane');
  if (podpis.length < 2 || podpis.length > 30 || !(ocena >= 1 && ocena <= 5) || tekst.length < 30 || tekst.length > 1200) return odp_('zle-dane');
  if (p.zasady !== 'tak') return odp_('zle-dane');
  // Antyspam: pułapka, zbyt szybkie wysłanie, linki i adresy e-mail w treści (resztę wyłapuje moderacja).
  if (p.www || Number(p.czas) < 8) return odp_('ok');
  if (/https?:|www\.|\.(com|net|eu|xyz|ru|info|shop)\b|[a-z0-9-]\.pl\/|@/i.test(tekst + ' ' + podpis)) return odp_('linki');
  var cache = CacheService.getScriptCache();
  var licznik = Number(cache.get('opinie') || 0);
  if (licznik >= MAX_OPINII_NA_GODZINE) return odp_('limit');
  cache.put('opinie', String(licznik + 1), 3600);
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = arkuszOpinii_();
    var n = sh.getLastRow();
    var w = n < 2 ? [] : sh.getRange(2, 1, n - 1, NAGLOWKI_OPINII.length).getValues();
    for (var i = 0; i < w.length; i++) if (w[i][KO.slug] === slug && String(w[i][KO.tekst]) === tekst) return odp_('ok'); // duplikat
    var nazwa = String(p.nazwa || slug).slice(0, 120);
    var poziom = ['1', '2', '3'].indexOf(String(p.poziom)) >= 0 ? Number(p.poziom) : '';
    var staz = ['krotko', 'srednio', 'dlugo'].indexOf(String(p.staz)) >= 0 ? p.staz : '';
    // Apostrof na początku: arkusz nie potraktuje treści jak formuły.
    sh.appendRow([new Date(), sport, slug, nazwa, "'" + podpis, ocena, poziom, staz, "'" + tekst, '', '', String(p.strona || '').slice(0, 200)]);
  } finally { lock.releaseLock(); }
  if (MailApp.getRemainingDailyQuota() > 20) {
    MailApp.sendEmail({ to: POWIADOM_O_OPINII, subject: 'Nowa opinia do moderacji: ' + String(p.nazwa || slug).slice(0, 80), name: NADAWCA,
      htmlBody: '<p><b>' + esc_(podpis) + '</b> (' + ocena + '/5) o <b>' + esc_(p.nazwa || slug) + '</b>:</p><blockquote>' + esc_(tekst).replace(/\n/g, '<br>') + '</blockquote>'
        + '<p>Żeby opublikować, wpisz <b>TAK</b> w kolumnie „Publikuj” w arkuszu „Opinie” (<a href="' + arkuszGlowny_().getUrl() + '">otwórz arkusz</a>).</p>' });
  }
  return odp_('ok');
}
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

// ---------- nowe ogłoszenie ----------
function zapiszOgloszenie_(p) {
  var email = String(p.email || '').trim().toLowerCase();
  var sport = String(p.sport || '');
  var tytul = czysty_(p.tytul, 80).replace(/\n/g, ' ');
  var opis = czysty_(p.opis, 1500);
  var miasto = czysty_(p.miasto, 40).replace(/\n/g, ' ');
  var podpis = czysty_(p.podpis, 30).replace(/\n/g, ' ');
  var cena = Math.round(Number(p.cena));
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(email) || email.length > 120) return odp_('zly-email');
  if (!/^(tenis|padel|squash)$/.test(sport) || !OGL_STANY[p.stan]) return odp_('zle-dane');
  if (tytul.length < 5 || opis.length < 20 || miasto.length < 2 || podpis.length < 2 || !(cena >= 10 && cena <= 5000)) return odp_('zle-dane');
  if (p.zasady !== 'tak' || p.prywatny !== 'tak') return odp_('zle-dane');
  if (p.wysylka !== 'tak' && p.odbior !== 'tak') return odp_('zle-dane');
  var link = sprawdzLink_(p.link);
  if (!link) return odp_('zly-link');
  // Antyspam: pułapka i zbyt szybkie wysłanie (boty) – udajemy sukces.
  if (p.www || Number(p.czas) < 15) return odp_('ok');
  if (LINK_RE.test(tytul + ' ' + opis + ' ' + podpis + ' ' + miasto) || KONTAKT_RE.test(tytul + ' ' + opis + ' ' + podpis)) return odp_('kontakt-w-tresci');
  var slug = /^[a-z0-9-]{3,140}$/.test(String(p.slug || '')) ? String(p.slug) : '';
  var model = czysty_(p.model, 120).replace(/\n/g, ' ');
  var uchwyt = /^[0-9LG ]{1,6}$/i.test(String(p.uchwyt || '')) ? String(p.uchwyt).toUpperCase() : '';

  // Zdjęcia: 1–5 JPEG-ów przeskalowanych w przeglądarce (bez EXIF/GPS), każdy do 1,5 MB.
  var zdjecia = [];
  for (var z = 0; z < 5; z++) {
    var b64 = String(p['zdj' + z] || '');
    if (!b64) continue;
    var bajty;
    try { bajty = Utilities.base64Decode(b64.replace(/^data:image\/jpeg;base64,/, '')); } catch (err) { return odp_('zle-zdjecie'); }
    if (bajty.length > 1.5 * 1024 * 1024 || bajty.length < 2000 || (bajty[0] & 255) !== 0xFF || (bajty[1] & 255) !== 0xD8) return odp_('zle-zdjecie');
    zdjecia.push(bajty);
  }
  if (!zdjecia.length) return odp_('brak-zdjec');

  if (!licznik_('ogl-nowe', OGL_MAX_NOWYCH_NA_GODZINE)) return odp_('limit');
  if (!moznaWyslac_(2)) return odp_('limit');

  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  var id, token;
  try {
    var sh = arkuszOgl_(), w = wierszeOgl_(sh);
    var aktywne = w.filter(function (r) { return r[KG.email] === email && /^(niepotwierdzone|do moderacji|aktywne)$/.test(r[KG.status]); });
    if (aktywne.length >= OGL_MAX_AKTYWNYCH_NA_ADRES) return odp_('limit-adres');
    if (w.some(function (r) { return r[KG.email] === email && String(r[KG.opis]) === opis; })) return odp_('ok'); // duplikat
    do { id = Utilities.getUuid().replace(/-/g, '').slice(0, 8); } while (znajdzOgl_(w, 'id', id) >= 0);
    token = Utilities.getUuid().replace(/-/g, '');
    var folder = folderOgl_();
    var ids = zdjecia.map(function (bajty, i) {
      var f = folder.createFile(Utilities.newBlob(bajty, 'image/jpeg', id + '-' + (i + 1) + '.jpg'));
      f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      return f.getId();
    });
    // Apostrof na początku pól tekstowych: arkusz nie potraktuje treści jak formuły.
    sh.appendRow([id, new Date(), email, token, 'niepotwierdzone', sport, slug, "'" + model, "'" + tytul, p.stan, cena, p.neg === 'tak' ? 'tak' : 'nie',
      "'" + miasto, p.wysylka === 'tak' ? 'tak' : 'nie', p.odbior === 'tak' ? 'tak' : 'nie', uchwyt, "'" + opis, ids.join(','), "'" + podpis,
      '', '', '', '', '', link.url, link.serwis, '', String(p.strona || '').slice(0, 200)]);
  } finally { lock.releaseLock(); }

  MailApp.sendEmail({ to: email, name: NADAWCA, replyTo: ODPOWIEDZ_DO, subject: 'Potwierdź ogłoszenie: ' + tytul,
    htmlBody: tekstOgl_('<p>Cześć ' + esc_(podpis) + '!</p><p>Dostaliśmy Twoje ogłoszenie <b>' + esc_(tytul) + '</b> (' + cena + ' zł) w dziale Używane na rakietomat.pl.</p>'
      + '<p>Kliknij, żeby potwierdzić, że to Ty. ' + (OGL_AUTOPUBLIKACJA ? 'Ogłoszenie od razu pojawi się na stronie.' : 'Potem szybko je sprawdzimy (zwykle w ciągu kilku godzin) i opublikujemy.') + '</p>'
      + '<p>' + przycisk_(linkOgl_('ogl-potw', 't=' + token), 'Potwierdzam ogłoszenie') + '</p>'
      + '<p>Zachowaj tego maila: pod tym linkiem możesz też w każdej chwili <a href="' + linkOgl_('ogl', 't=' + token) + '">zakończyć lub usunąć ogłoszenie</a>.</p>'
      + '<p>Twój adres e-mail nie będzie widoczny na stronie. Kupujący przejdą do Twojej oferty na ' + link.serwis + ' i tam kupią rakietę.</p>'
      + '<p style="color:#667">Jeśli to nie Ty, zignoruj tę wiadomość. Bez potwierdzenia usuniemy ogłoszenie i zdjęcia po 3 dniach.</p>') });
  return odp_('ok');
}
function folderOgl_() {
  var it = DriveApp.getFoldersByName(OGL_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(OGL_FOLDER);
}

// ---------- linki z maili ----------
function doGetOgl_(e) {
  var p = (e && e.parameter) || {}, a = p.a;
  if (a === 'ogloszenia') return listaOgl_();
  if (a === 'ogl-mod') return moderuj_(p);
  var t = p.t;
  if (!t || !/^[a-f0-9]{32}$/.test(t)) return strona_('Nieprawidłowy link.');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = arkuszOgl_(), w = wierszeOgl_(sh), i = znajdzOgl_(w, 'token', t);
    if (i < 0) return strona_('Tego ogłoszenia już nie ma. Możesz dodać nowe na <a href="' + STRONA + '/uzywane/dodaj/">rakietomat.pl/uzywane/dodaj</a>.');
    var r = w[i], st = r[KG.status], tytul = esc_(r[KG.tytul]);
    if (a === 'ogl-potw') {
      if (st !== 'niepotwierdzone') return panelOgl_(r, 'Ogłoszenie było już potwierdzone.');
      ustawOgl_(sh, i, 'potw', new Date());
      if (OGL_AUTOPUBLIKACJA) { publikuj_(sh, i); return panelOgl_(wierszeOgl_(sh)[i], 'Gotowe! Ogłoszenie <b>' + tytul + '</b> jest już na stronie.'); }
      ustawOgl_(sh, i, 'status', 'do moderacji');
      powiadomModeratora_(r);
      return panelOgl_(wierszeOgl_(sh)[i], 'Dzięki! Ogłoszenie <b>' + tytul + '</b> jest potwierdzone. Sprawdzimy je i opublikujemy, zwykle w ciągu kilku godzin. Dostaniesz maila.');
    }
    if (a === 'ogl-koniec' && /^(aktywne|do moderacji|niepotwierdzone|wygasle)$/.test(st)) {
      ustawOgl_(sh, i, 'status', 'zakonczone'); ustawOgl_(sh, i, 'konc', new Date());
      return strona_('Ogłoszenie <b>' + tytul + '</b> zostało zakończone i zniknie ze strony w ciągu kilku minut. Dane i zdjęcia usuniemy automatycznie po 30 dniach. Powodzenia!');
    }
    if (a === 'ogl-usun') {
      usunZdjecia_(r); sh.deleteRow(i + 2);
      return strona_('Ogłoszenie i zdjęcia zostały trwale usunięte.');
    }
    if (a === 'ogl-przedluz' && (st === 'aktywne' || st === 'wygasle')) {
      var wygasa = new Date(Date.now() + OGL_DNI_WAZNOSCI * 86400000);
      ustawOgl_(sh, i, 'status', 'aktywne'); ustawOgl_(sh, i, 'wygasa', wygasa); ustawOgl_(sh, i, 'przyp', '');
      return panelOgl_(wierszeOgl_(sh)[i], 'Przedłużone! Ogłoszenie będzie widoczne do ' + dataPl_(wygasa) + '.');
    }
    return panelOgl_(r, '');
  } finally { lock.releaseLock(); }
}
function dataPl_(d) { return Utilities.formatDate(new Date(d), 'Europe/Warsaw', 'dd.MM.yyyy'); }
var OPIS_STATUSU = { niepotwierdzone: 'czeka na potwierdzenie e-mailem', 'do moderacji': 'czeka na sprawdzenie przez Rakietomat', aktywne: 'widoczne na stronie',
  wygasle: 'wygasło (możesz je przedłużyć)', zakonczone: 'zakończone', odrzucone: 'odrzucone' };
function panelOgl_(r, komunikat) {
  var t = r[KG.token], st = r[KG.status];
  var html = (komunikat ? '<p>' + komunikat + '</p><hr style="border:0;border-top:1px solid #eee">' : '')
    + '<p style="text-align:left"><b>' + esc_(r[KG.tytul]) + '</b> · ' + r[KG.cena] + ' zł<br>Status: <b>' + (OPIS_STATUSU[st] || st) + '</b>'
    + (st === 'aktywne' && r[KG.wygasa] ? '<br>Widoczne do: ' + dataPl_(r[KG.wygasa]) : '') + (st === 'aktywne' ? '<br><a href="' + STRONA + '/uzywane/#o-' + r[KG.id] + '">Zobacz na stronie</a>' : '') + '</p><p>';
  if (st === 'aktywne' || st === 'wygasle') html += przycisk_(linkOgl_('ogl-przedluz', 't=' + t), 'Przedłuż o ' + OGL_DNI_WAZNOSCI + ' dni', '#17803d');
  if (st !== 'zakonczone' && st !== 'odrzucone') html += przycisk_(linkOgl_('ogl-koniec', 't=' + t), 'Sprzedane – zakończ', '#16121a');
  html += przycisk_(linkOgl_('ogl-usun', 't=' + t), 'Usuń trwale z danymi', '#888') + '</p>';
  return strona_(html);
}

// ---------- moderacja (linki w mailu do Rakietomatu) ----------
function powiadomModeratora_(r) {
  if (!moznaWyslac_(1)) return;
  var k = kluczAdmina_(), id = r[KG.id];
  var zdj = String(r[KG.zdjecia] || '').split(',').filter(String).map(function (f) { return '<img src="https://drive.google.com/thumbnail?id=' + f + '&sz=w300" style="height:120px;border-radius:6px;margin:2px">'; }).join('');
  var odrzuc = Object.keys(OGL_POWODY).map(function (pw) { return '<li><a href="' + linkOgl_('ogl-mod', 'id=' + id + '&k=' + k + '&d=nie&p=' + pw) + '">Odrzuć: ' + OGL_POWODY[pw] + '</a></li>'; }).join('');
  MailApp.sendEmail({ to: OGL_MODERATOR, name: NADAWCA, subject: 'Ogłoszenie do moderacji: ' + r[KG.tytul] + ' – ' + r[KG.cena] + ' zł',
    htmlBody: tekstOgl_('<p><b>' + esc_(r[KG.tytul]) + '</b> · ' + r[KG.cena] + ' zł · ' + esc_(OGL_STANY[r[KG.stan]] || '') + ' · ' + esc_(r[KG.miasto]) + ' · ' + r[KG.sport]
      + (r[KG.model] ? '<br>Model z bazy: ' + esc_(r[KG.model]) : '') + '<br>Podpis: ' + esc_(r[KG.podpis])
      + '<br>Oferta: <a href="' + esc_(r[KG.link]) + '">' + esc_(r[KG.serwis]) + ': ' + esc_(r[KG.link]) + '</a> (sprawdź, czy działa i pokazuje tę rakietę)</p>'
      + '<blockquote style="border-left:4px solid #ddd;margin:0;padding:6px 12px">' + esc_(r[KG.opis]).replace(/\n/g, '<br>') + '</blockquote><p>' + zdj + '</p>'
      + '<p>' + przycisk_(linkOgl_('ogl-mod', 'id=' + id + '&k=' + k + '&d=tak'), 'Publikuj', '#17803d') + '</p><ul style="font-size:13px">' + odrzuc + '</ul>') });
}
function moderuj_(p) {
  if (!p.k || p.k !== kluczAdmina_()) return strona_('Brak uprawnień.');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = arkuszOgl_(), w = wierszeOgl_(sh), i = znajdzOgl_(w, 'id', p.id);
    if (i < 0) return strona_('Nie ma takiego ogłoszenia (mogło zostać usunięte).');
    var r = w[i];
    if (p.d === 'tak') {
      if (r[KG.status] === 'aktywne') return strona_('Już opublikowane.');
      publikuj_(sh, i);
      return strona_('Opublikowane: <b>' + esc_(r[KG.tytul]) + '</b>. Sprzedający dostał maila.');
    }
    if (p.d === 'nie' && OGL_POWODY[p.p]) {
      ustawOgl_(sh, i, 'status', 'odrzucone'); ustawOgl_(sh, i, 'konc', new Date()); ustawOgl_(sh, i, 'powod', p.p);
      // Uzasadnienie decyzji dla sprzedającego (art. 17 aktu o usługach cyfrowych).
      if (moznaWyslac_(1)) MailApp.sendEmail({ to: r[KG.email], name: NADAWCA, replyTo: ODPOWIEDZ_DO, subject: 'Nie możemy opublikować ogłoszenia: ' + r[KG.tytul],
        htmlBody: tekstOgl_('<p>Cześć ' + esc_(r[KG.podpis]) + ',</p><p>niestety nie opublikujemy ogłoszenia <b>' + esc_(r[KG.tytul]) + '</b>, ponieważ ' + OGL_POWODY[p.p] + ' (Regulamin, § 9b).</p>'
          + '<p>Decyzję podjął człowiek, nie automat. Jeśli uważasz, że to pomyłka, odpisz na tego maila – rozpatrzymy odwołanie w ciągu 14 dni. Możesz też poprawić treść i dodać ogłoszenie ponownie: <a href="' + STRONA + '/uzywane/dodaj/">rakietomat.pl/uzywane/dodaj</a>.</p>'
          + '<p>Dane ogłoszenia i zdjęcia usuniemy automatycznie po 30 dniach.</p>') });
      return strona_('Odrzucone, sprzedający dostał uzasadnienie.');
    }
    return strona_('Nieznana decyzja.');
  } finally { lock.releaseLock(); }
}
function publikuj_(sh, i) {
  var r = wierszeOgl_(sh)[i], wygasa = new Date(Date.now() + OGL_DNI_WAZNOSCI * 86400000);
  ustawOgl_(sh, i, 'status', 'aktywne'); ustawOgl_(sh, i, 'opubl', new Date()); ustawOgl_(sh, i, 'wygasa', wygasa);
  if (moznaWyslac_(1)) MailApp.sendEmail({ to: r[KG.email], name: NADAWCA, replyTo: ODPOWIEDZ_DO, subject: 'Ogłoszenie opublikowane: ' + r[KG.tytul],
    htmlBody: tekstOgl_('<p>Cześć ' + esc_(r[KG.podpis]) + '!</p><p>Twoje ogłoszenie <b>' + esc_(r[KG.tytul]) + '</b> jest już na stronie i będzie widoczne do ' + dataPl_(wygasa) + '.</p>'
      + '<p>' + przycisk_(STRONA + '/uzywane/#o-' + r[KG.id], 'Zobacz ogłoszenie') + '</p>'
      + '<p>Przycisk „Kup na ' + esc_(r[KG.serwis]) + '” prowadzi kupujących do Twojej oferty. Gdy sprzedasz rakietę (także poza ' + esc_(r[KG.serwis]) + '), <a href="' + linkOgl_('ogl', 't=' + r[KG.token]) + '">zakończ ogłoszenie</a>, żeby nikt nie trafiał na nieaktualną ofertę.</p>') });
}

// ---------- lista dla strony (bez e-maili i tokenów) ----------
function listaOgl_() {
  var w = wierszeOgl_(arkuszOgl_()), teraz = new Date();
  var lista = w.filter(function (r) { return r[KG.status] === 'aktywne' && (!r[KG.wygasa] || new Date(r[KG.wygasa]) > teraz); }).map(function (r) {
    return { id: String(r[KG.id]), sport: r[KG.sport], slug: r[KG.slug] || undefined, model: String(r[KG.model]) || undefined, tytul: String(r[KG.tytul]), stan: r[KG.stan],
      cena: Number(r[KG.cena]), neg: r[KG.neg] === 'tak', miasto: String(r[KG.miasto]), wysylka: r[KG.wysylka] === 'tak', odbior: r[KG.odbior] === 'tak',
      uchwyt: r[KG.uchwyt] ? String(r[KG.uchwyt]) : undefined, link: String(r[KG.link]), serwis: String(r[KG.serwis]), opis: String(r[KG.opis]), zdjecia: String(r[KG.zdjecia] || '').split(',').filter(String),
      podpis: String(r[KG.podpis]), data: Utilities.formatDate(new Date(r[KG.opubl] || r[KG.data]), 'Europe/Warsaw', 'yyyy-MM-dd') };
  }).sort(function (a, b) { return b.data.localeCompare(a.data); });
  return ContentService.createTextOutput(JSON.stringify({ ogloszenia: lista })).setMimeType(ContentService.MimeType.JSON);
}

// ---------- codziennie: przypomnienia, wygasanie, sprzątanie ----------
function ogloszeniaCodziennie() {
  var sh = arkuszOgl_(), w = wierszeOgl_(sh), teraz = new Date(), DZIEN = 86400000, doUsuniecia = [];
  for (var i = 0; i < w.length; i++) {
    var r = w[i], st = r[KG.status];
    if (st === 'niepotwierdzone' && teraz - new Date(r[KG.data]) > 3 * DZIEN) { doUsuniecia.push(i); continue; }
    if (/^(zakonczone|odrzucone|wygasle)$/.test(st)) {
      var od = new Date(r[KG.konc] || r[KG.wygasa] || r[KG.data]);
      if (teraz - od > 30 * DZIEN) doUsuniecia.push(i);
      continue;
    }
    if (st !== 'aktywne' || !r[KG.wygasa]) continue;
    var wygasa = new Date(r[KG.wygasa]);
    if (wygasa <= teraz) { ustawOgl_(sh, i, 'status', 'wygasle'); ustawOgl_(sh, i, 'konc', teraz); continue; }
    if (!r[KG.przyp] && wygasa - teraz < 3 * DZIEN && moznaWyslac_(1)) {
      MailApp.sendEmail({ to: r[KG.email], name: NADAWCA, replyTo: ODPOWIEDZ_DO, subject: 'Ogłoszenie wygasa ' + dataPl_(wygasa) + ': ' + r[KG.tytul],
        htmlBody: tekstOgl_('<p>Cześć ' + esc_(r[KG.podpis]) + '!</p><p>Ogłoszenie <b>' + esc_(r[KG.tytul]) + '</b> zniknie ze strony ' + dataPl_(wygasa) + '. Jeśli rakieta jest nadal do sprzedania, przedłuż je jednym kliknięciem.</p>'
          + '<p>' + przycisk_(linkOgl_('ogl-przedluz', 't=' + r[KG.token]), 'Przedłuż o ' + OGL_DNI_WAZNOSCI + ' dni', '#17803d') + przycisk_(linkOgl_('ogl-koniec', 't=' + r[KG.token]), 'Sprzedane – zakończ', '#16121a') + '</p>'
          + '<p style="color:#667">Jeśli nic nie zrobisz, ogłoszenie wygaśnie, a po 30 dniach usuniemy jego dane i zdjęcia.</p>') });
      ustawOgl_(sh, i, 'przyp', teraz);
    }
  }
  for (var j = doUsuniecia.length - 1; j >= 0; j--) { usunZdjecia_(w[doUsuniecia[j]]); sh.deleteRow(doUsuniecia[j] + 2); }
}
function usunZdjecia_(r) {
  String(r[KG.zdjecia] || '').split(',').filter(String).forEach(function (f) { try { DriveApp.getFileById(f).setTrashed(true); } catch (e) {} });
}
function instalujOgloszenia_() {
  arkuszOgl_(); folderOgl_(); kluczAdmina_();
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'ogloszeniaCodziennie') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('ogloszeniaCodziennie').timeBased().everyDays(1).atHour(8).inTimezone('Europe/Warsaw').create();
}
