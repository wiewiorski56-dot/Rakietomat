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
 *  5. Kupujący pisze przez formularz pod ogłoszeniem. Skrypt wysyła wiadomość na e-mail sprzedającego z „Odpowiedz do” = e-mail kupującego.
 *     Sprzedający odpowiada zwykłym „Odpowiedz” w poczcie. Adres sprzedającego kupujący pozna dopiero, gdy sprzedający odpisze.
 *  6. Sprzątanie (RODO): niepotwierdzone po 3 dniach, zakończone/wygasłe/odrzucone po 30 dniach – razem ze zdjęciami.
 */

var OGL_AUTOPUBLIKACJA = false;
var OGL_DNI_WAZNOSCI = 30;
var OGL_MAX_AKTYWNYCH_NA_ADRES = 5;
var OGL_MAX_NOWYCH_NA_GODZINE = 20;
var OGL_MAX_WIADOMOSCI_NA_GODZINE = 40;
var OGL_MAX_WIADOMOSCI_NA_OGLOSZENIE = 8; // na 6 godzin
var OGL_REZERWA_MAILI = 25; // tyle dziennego limitu Gmaila zostawiamy dla alertów cen i potwierdzeń
var OGL_MODERATOR = 'rakietomatpl@gmail.com';
var OGL_FOLDER = 'Rakietomat – zdjęcia ogłoszeń';
var OGL_STANY = { nowa: 'Nowa, nieużywana', 'jak-nowa': 'Jak nowa', dobry: 'Dobry, ślady użytkowania', uzywana: 'Mocno używana' };
var OGL_POWODY = {
  zakazane: 'ogłoszenie dotyczy rzeczy, której nie można sprzedawać w Serwisie (np. podróbki, rzeczy niepochodzące z legalnego źródła) albo nie dotyczy sprzętu do tenisa, padla lub squasha',
  firma: 'ogłoszenie wygląda na ofertę firmy lub sklepu, a dział „Używane” jest na razie tylko dla osób prywatnych',
  dane: 'ogłoszenie zawiera dane kontaktowe, linki lub dane osobowe innych osób w treści albo na zdjęciach',
  zdjecia: 'zdjęcia nie pokazują sprzedawanej rakiety albo nie są Twoimi zdjęciami',
  cena: 'cena lub opis są nierzetelne albo wprowadzają w błąd',
  spam: 'ogłoszenie jest powielone, wygląda na spam albo próbę oszustwa',
};
var NAGLOWKI_OGL = ['ID', 'Data', 'Email', 'Token', 'Status', 'Sport', 'Rakieta (slug)', 'Marka i model', 'Tytuł', 'Stan', 'Cena', 'Do negocjacji',
  'Miasto', 'Wysyłka', 'Odbiór osobisty', 'Uchwyt', 'Opis', 'Zdjęcia (Dysk)', 'Podpis', 'Potwierdzono', 'Opublikowano', 'Wygasa', 'Przypomniano', 'Zakończono',
  'Wiadomości', 'Ostatnia wiadomość', 'Powód odrzucenia', 'Strona'];
var KG = {};
NAGLOWKI_OGL.forEach(function (n, i) { KG[['id', 'data', 'email', 'token', 'status', 'sport', 'slug', 'model', 'tytul', 'stan', 'cena', 'neg', 'miasto', 'wysylka', 'odbior',
  'uchwyt', 'opis', 'zdjecia', 'podpis', 'potw', 'opubl', 'wygasa', 'przyp', 'konc', 'wiad', 'ostWiad', 'powod', 'strona'][i]] = i; });

function arkuszOgl_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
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
      '', '', '', '', '', 0, '', '', String(p.strona || '').slice(0, 200)]);
  } finally { lock.releaseLock(); }

  MailApp.sendEmail({ to: email, name: NADAWCA, replyTo: ODPOWIEDZ_DO, subject: 'Potwierdź ogłoszenie: ' + tytul,
    htmlBody: tekstOgl_('<p>Cześć ' + esc_(podpis) + '!</p><p>Dostaliśmy Twoje ogłoszenie <b>' + esc_(tytul) + '</b> (' + cena + ' zł) w dziale Używane na rakietomat.pl.</p>'
      + '<p>Kliknij, żeby potwierdzić, że to Ty. ' + (OGL_AUTOPUBLIKACJA ? 'Ogłoszenie od razu pojawi się na stronie.' : 'Potem szybko je sprawdzimy (zwykle w ciągu kilku godzin) i opublikujemy.') + '</p>'
      + '<p>' + przycisk_(linkOgl_('ogl-potw', 't=' + token), 'Potwierdzam ogłoszenie') + '</p>'
      + '<p>Zachowaj tego maila: pod tym linkiem możesz też w każdej chwili <a href="' + linkOgl_('ogl', 't=' + token) + '">zakończyć lub usunąć ogłoszenie</a>.</p>'
      + '<p>Twój adres e-mail nie będzie widoczny na stronie. Wiadomości od kupujących przekażemy na ten adres.</p>'
      + '<p style="color:#667">Jeśli to nie Ty, zignoruj tę wiadomość. Bez potwierdzenia usuniemy ogłoszenie i zdjęcia po 3 dniach.</p>') });
  return odp_('ok');
}
function folderOgl_() {
  var it = DriveApp.getFoldersByName(OGL_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(OGL_FOLDER);
}

// ---------- wiadomość od kupującego ----------
function wiadomoscOgl_(p) {
  var id = String(p.id || ''), email = String(p.email || '').trim().toLowerCase();
  var imie = czysty_(p.imie, 40).replace(/\n/g, ' '), tekst = czysty_(p.tekst, 1500);
  if (!/^[a-f0-9]{8}$/.test(id)) return odp_('zle-dane');
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(email) || email.length > 120) return odp_('zly-email');
  if (imie.length < 2 || tekst.length < 10 || p.zasady !== 'tak') return odp_('zle-dane');
  if (p.www || Number(p.czas) < 5) return odp_('ok');
  // Linków nie przepuszczamy: to najczęstszy sposób oszustw („kurier”, „płatność”, „odbierz pieniądze”).
  if (LINK_RE.test(tekst + ' ' + imie)) return odp_('linki');
  // Limity: łącznie na godzinę, od jednego kupującego na godzinę i do jednego ogłoszenia (okno 6 h – maks. czas pamięci podręcznej).
  if (!licznik_('ogl-wiad', OGL_MAX_WIADOMOSCI_NA_GODZINE) || !licznik_('ogl-wiad-' + email, 5)) return odp_('limit');
  var c = CacheService.getScriptCache(), kl = 'ogl-do-' + id, ile = Number(c.get(kl) || 0);
  if (ile >= OGL_MAX_WIADOMOSCI_NA_OGLOSZENIE) return odp_('limit');
  if (!moznaWyslac_(1)) return odp_('limit');

  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  var r;
  try {
    var sh = arkuszOgl_(), w = wierszeOgl_(sh), i = znajdzOgl_(w, 'id', id);
    if (i < 0 || w[i][KG.status] !== 'aktywne') return odp_('nieaktywne');
    r = w[i];
    if (r[KG.email] === email) return odp_('zle-dane');
    ustawOgl_(sh, i, 'wiad', Number(r[KG.wiad] || 0) + 1);
    ustawOgl_(sh, i, 'ostWiad', new Date());
  } finally { lock.releaseLock(); }
  c.put(kl, String(ile + 1), 21600);

  MailApp.sendEmail({ to: r[KG.email], name: imie + ' przez Rakietomat', replyTo: email, subject: 'Pytanie o Twoje ogłoszenie: ' + r[KG.tytul],
    htmlBody: tekstOgl_('<p><b>' + esc_(imie) + '</b> pisze w sprawie ogłoszenia <a href="' + STRONA + '/uzywane/#o-' + id + '"><b>' + esc_(r[KG.tytul]) + '</b></a> (' + r[KG.cena] + ' zł):</p>'
      + '<blockquote style="border-left:4px solid #d0192f;margin:12px 0;padding:8px 14px;background:#faf7f8">' + esc_(tekst).replace(/\n/g, '<br>') + '</blockquote>'
      + '<p><b>Żeby odpowiedzieć, kliknij po prostu „Odpowiedz”</b> – wiadomość trafi do ' + esc_(imie) + ' (' + esc_(email) + '). Od tej chwili kupujący zobaczy Twój adres e-mail.</p>'
      + '<div style="background:#fff8e0;border-radius:8px;padding:10px 14px;font-size:14px"><b>Uważaj na oszustów.</b> Nie klikaj w linki do „odbioru płatności”, „kuriera” czy „weryfikacji konta” i nie podawaj danych karty ani kodów BLIK. Rakietomat nie pośredniczy w płatnościach ani wysyłce. Najbezpieczniej: odbiór osobisty albo wysyłka po otrzymaniu przelewu na Twoje konto.</div>'
      + '<p>Sprzedane? ' + przycisk_(linkOgl_('ogl', 't=' + r[KG.token]), 'Zakończ ogłoszenie', '#16121a') + '</p>') });
  return odp_('ok');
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
      + (r[KG.model] ? '<br>Model z bazy: ' + esc_(r[KG.model]) : '') + '<br>Podpis: ' + esc_(r[KG.podpis]) + '</p>'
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
      + '<p>Wiadomości od kupujących przyjdą na ten adres jako zwykłe maile – odpowiadasz przyciskiem „Odpowiedz”. Gdy sprzedasz rakietę, <a href="' + linkOgl_('ogl', 't=' + r[KG.token]) + '">zakończ ogłoszenie</a>.</p>') });
}

// ---------- lista dla strony (bez e-maili i tokenów) ----------
function listaOgl_() {
  var w = wierszeOgl_(arkuszOgl_()), teraz = new Date();
  var lista = w.filter(function (r) { return r[KG.status] === 'aktywne' && (!r[KG.wygasa] || new Date(r[KG.wygasa]) > teraz); }).map(function (r) {
    return { id: String(r[KG.id]), sport: r[KG.sport], slug: r[KG.slug] || undefined, model: String(r[KG.model]) || undefined, tytul: String(r[KG.tytul]), stan: r[KG.stan],
      cena: Number(r[KG.cena]), neg: r[KG.neg] === 'tak', miasto: String(r[KG.miasto]), wysylka: r[KG.wysylka] === 'tak', odbior: r[KG.odbior] === 'tak',
      uchwyt: r[KG.uchwyt] ? String(r[KG.uchwyt]) : undefined, opis: String(r[KG.opis]), zdjecia: String(r[KG.zdjecia] || '').split(',').filter(String),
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
  // Kopie przekazanych wiadomości kupujących w „Wysłanych” usuwamy po 30 dniach (polityka prywatności, pkt 6c).
  try {
    GmailApp.search('in:sent subject:"Pytanie o Twoje ogłoszenie" older_than:30d', 0, 100).forEach(function (t) { t.moveToTrash(); });
  } catch (e) { console.log('Sprzątanie Wysłanych: ' + e); }
}
function usunZdjecia_(r) {
  String(r[KG.zdjecia] || '').split(',').filter(String).forEach(function (f) { try { DriveApp.getFileById(f).setTrashed(true); } catch (e) {} });
}
function instalujOgloszenia_() {
  arkuszOgl_(); folderOgl_(); kluczAdmina_();
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'ogloszeniaCodziennie') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('ogloszeniaCodziennie').timeBased().everyDays(1).atHour(8).inTimezone('Europe/Warsaw').create();
}
