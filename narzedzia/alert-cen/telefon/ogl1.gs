// Rakietomat – ogłoszenia, część 1 z 3. Wklej jako osobny plik „ogl1”. Na końcu musi być linia KONIEC OGL 1.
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
// KONIEC OGL 1
