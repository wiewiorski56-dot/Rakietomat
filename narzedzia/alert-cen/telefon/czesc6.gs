// Rakietomat – część 6 z 6. Wklej jako osobny plik „czesc6”. Koniec części oznacza linia KONIEC CZĘŚCI 6.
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

// KONIEC CZĘŚCI 6
