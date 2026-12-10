// Rakietomat – ogłoszenia używanych rakiet (wersja prosta, jeden plik).
var MOD = 'rakietomatpl@gmail.com', DNI = 30;
var SERWISY = {'vinted.pl':'Vinted','allegro.pl':'Allegro','allegrolokalnie.pl':'Allegro Lokalnie','olx.pl':'OLX'};
var POLA = ['id','data','email','token','publikuj','sport','slug','model','tytul','stan','cena','neg','miasto','wysylka','odbior','uchwyt','opis','zdjecia','podpis','link','serwis'];

function arkusz() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('ARKUSZ');
  if (id) return SpreadsheetApp.openById(id).getSheets()[0];
  var ss = SpreadsheetApp.create('Rakietomat – ogłoszenia');
  p.setProperty('ARKUSZ', ss.getId());
  var sh = ss.getSheets()[0]; sh.appendRow(POLA); sh.setFrozenRows(1);
  return sh;
}
function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function t(s, n) { return String(s || '').replace(/\r/g, '').trim().slice(0, n); }

function doPost(e) {
  var p = e.parameter, email = t(p.email, 120).toLowerCase();
  var m = String(p.link || '').match(/^https:\/\/((?:www\.|m\.)?([a-z0-9.-]+))(\/[^\s?#]{5,300})/i);
  var serwis = m && SERWISY[m[2].toLowerCase()];
  if (p.www || !serwis || !/^\S+@\S+\.\S+$/.test(email) || !/^(tenis|padel|squash)$/.test(p.sport)) return json({status: 'zle-dane'});
  if (/https?:|www\.|@|\d{3}[\s-]?\d{3}[\s-]?\d{3}/i.test(p.tytul + ' ' + p.opis)) return json({status: 'kontakt-w-tresci'});
  var c = CacheService.getScriptCache(), n = Number(c.get('n') || 0);
  if (n > 20) return json({status: 'limit'}); c.put('n', String(n + 1), 3600);
  var id = Utilities.getUuid().slice(0, 8), token = Utilities.getUuid().replace(/-/g, '');
  var folder = DriveApp.getFoldersByName('Rakietomat – zdjęcia');
  folder = folder.hasNext() ? folder.next() : DriveApp.createFolder('Rakietomat – zdjęcia');
  var zdj = [];
  for (var i = 0; i < 5; i++) if (p['zdj' + i]) {
    var f = folder.createFile(Utilities.newBlob(Utilities.base64Decode(p['zdj' + i]), 'image/jpeg', id + '-' + i + '.jpg'));
    f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); zdj.push(f.getId());
  }
  if (!zdj.length) return json({status: 'brak-zdjec'});
  var w = {id: id, data: new Date(), email: email, token: token, publikuj: '', sport: p.sport, slug: t(p.slug, 140), model: t(p.model, 120),
    tytul: t(p.tytul, 80), stan: t(p.stan, 10), cena: Math.round(Number(p.cena)) || 0, neg: p.neg === 'tak', miasto: t(p.miasto, 40),
    wysylka: p.wysylka === 'tak', odbior: p.odbior === 'tak', uchwyt: t(p.uchwyt, 6), opis: t(p.opis, 1500), zdjecia: zdj.join(','),
    podpis: t(p.podpis, 30), link: 'https://' + m[1].toLowerCase() + m[3], serwis: serwis};
  var sh = arkusz();
  sh.appendRow(POLA.map(function (k) { return typeof w[k] === 'string' && k !== 'publikuj' ? "'" + w[k] : w[k]; }));
  var usun = ScriptApp.getService().getUrl() + '?usun=' + token;
  MailApp.sendEmail(email, 'Rakietomat: dostaliśmy ogłoszenie „' + w.tytul + '”', 'Cześć ' + w.podpis + '!\n\nSprawdzimy ogłoszenie i opublikujemy je na rakietomat.pl/uzywane (zwykle w kilka godzin). Będzie widoczne ' + DNI + ' dni.\n\nSprzedane? Zakończ ogłoszenie tym linkiem: ' + usun + '\n\nTwój e-mail nie jest widoczny na stronie.\nRakietomat', {name: 'Rakietomat', replyTo: 'kontakt@rakietomat.pl'});
  MailApp.sendEmail(MOD, 'Nowe ogłoszenie: ' + w.tytul + ' – ' + w.cena + ' zł', w.opis + '\n\nOferta: ' + w.link + '\n\nŻeby opublikować, wpisz TAK w kolumnie „publikuj”: ' + sh.getParent().getUrl());
  return json({status: 'ok'});
}

function doGet(e) {
  var p = e.parameter, sh = arkusz(), dane = sh.getDataRange().getValues(), teraz = Date.now();
  if (p.usun) {
    for (var r = 1; r < dane.length; r++) if (dane[r][3] === p.usun) { usunWiersz(sh, dane[r], r); return HtmlService.createHtmlOutput('<h2 style="font-family:sans-serif">Ogłoszenie usunięte. Dzięki!</h2>'); }
    return HtmlService.createHtmlOutput('Tego ogłoszenia już nie ma.');
  }
  var lista = [];
  for (var i = 1; i < dane.length; i++) {
    var o = {}; POLA.forEach(function (k, j) { o[k] = dane[i][j]; });
    if (String(o.publikuj).toUpperCase() !== 'TAK' || teraz - new Date(o.data) > DNI * 864e5) continue;
    o.data = Utilities.formatDate(new Date(o.data), 'Europe/Warsaw', 'yyyy-MM-dd'); o.zdjecia = String(o.zdjecia).split(',');
    o.id = String(o.id); o.neg = o.neg === true; o.wysylka = o.wysylka === true; o.odbior = o.odbior === true;
    delete o.email; delete o.token; delete o.publikuj; lista.unshift(o);
  }
  return json({ogloszenia: lista});
}

function usunWiersz(sh, w, r) {
  String(w[17]).split(',').forEach(function (z) { try { DriveApp.getFileById(z).setTrashed(true); } catch (x) {} });
  sh.deleteRow(r + 1);
}
// Codziennie: kasuje ogłoszenia starsze niż 60 dni (30 dni widoczne + 30 dni zapasu) razem ze zdjęciami.
function sprzataj() {
  var sh = arkusz(), d = sh.getDataRange().getValues();
  for (var r = d.length - 1; r > 0; r--) if (Date.now() - new Date(d[r][1]) > 60 * 864e5) usunWiersz(sh, d[r], r);
}
function instaluj() {
  ScriptApp.getProjectTriggers().forEach(function (x) { ScriptApp.deleteTrigger(x); });
  ScriptApp.newTrigger('sprzataj').timeBased().everyDays(1).atHour(4).create();
  console.log('Arkusz: ' + arkusz().getParent().getUrl());
}
