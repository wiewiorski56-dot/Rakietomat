// Rakietomat – kod główny, część 2 z 2. Na końcu musi być linia KONIEC KOD 2.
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

// KONIEC KOD 2
