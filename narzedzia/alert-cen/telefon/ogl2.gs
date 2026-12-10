// Rakietomat – ogłoszenia, część 2 z 3. Wklej jako osobny plik „ogl2”. Na końcu musi być linia KONIEC OGL 2.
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

// KONIEC OGL 2
