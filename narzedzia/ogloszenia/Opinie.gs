// Rakietomat - opinie graczy (plik Opinie)
var OP_POLA = ['data','sport','slug','nazwa','podpis','ocena','poziom','staz','tekst','publikuj','odp'];
function opArkusz() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('ARKUSZ_OPINII');
  if (id) return SpreadsheetApp.openById(id).getSheets()[0];
  var ss = SpreadsheetApp.create('Rakietomat - opinie');
  p.setProperty('ARKUSZ_OPINII', ss.getId());
  var sh = ss.getSheets()[0]; sh.appendRow(OP_POLA); sh.setFrozenRows(1);
  return sh;
}
function opiniaPost(p) {
  var slug = String(p.slug || ''), podpis = t(p.podpis, 30), tekst = t(p.tekst, 1200), ocena = Number(p.ocena);
  if (!/^[a-z0-9-]{3,140}$/.test(slug) || !/^(tenis|padel|squash)$/.test(p.sport)) return json({status: 'zle-dane'});
  if (podpis.length < 2 || tekst.length < 30 || !(ocena >= 1 && ocena <= 5) || p.zasady !== 'tak') return json({status: 'zle-dane'});
  if (p.www || Number(p.czas) < 8) return json({status: 'ok'});
  if (/https?:|www\.|@/i.test(tekst + ' ' + podpis)) return json({status: 'linki'});
  var c = CacheService.getScriptCache(), n = Number(c.get('op') || 0);
  if (n > 30) return json({status: 'limit'}); c.put('op', String(n + 1), 3600);
  var poziom = ['1','2','3'].indexOf(String(p.poziom)) >= 0 ? Number(p.poziom) : '';
  var staz = ['krotko','srednio','dlugo'].indexOf(String(p.staz)) >= 0 ? p.staz : '';
  var sh = opArkusz(), d = sh.getDataRange().getValues();
  for (var r = d.length - 1; r > 0; r--) if (String(d[r][9]).toUpperCase() === 'NIE' && Date.now() - new Date(d[r][0]) > 30 * 864e5) sh.deleteRow(r + 1);
  sh.appendRow([new Date(), p.sport, slug, t(p.nazwa, 120), "'" + podpis, ocena, poziom, staz, "'" + tekst, '', '']);
  MailApp.sendEmail(MOD, 'Nowa opinia: ' + t(p.nazwa, 80) + ' (' + ocena + '/5)', podpis + ':\n\n' + tekst + '\n\nZeby opublikowac, wpisz TAK w kolumnie publikuj: ' + sh.getParent().getUrl());
  return json({status: 'ok'});
}
function opinieGet() {
  var dane = opArkusz().getDataRange().getValues(), wynik = {};
  for (var i = 1; i < dane.length; i++) {
    var r = dane[i];
    if (String(r[9]).trim().toUpperCase() !== 'TAK') continue;
    var k = r[1] + '/' + r[2];
    (wynik[k] = wynik[k] || []).push({n: String(r[4]), o: Number(r[5]), p: r[6] || null, s: r[7] || null, t: String(r[8]),
      d: Utilities.formatDate(new Date(r[0]), 'Europe/Warsaw', 'yyyy-MM-dd'), odp: r[10] ? String(r[10]) : undefined});
  }
  return json({opinie: wynik});
}
// KONIEC Opinie
