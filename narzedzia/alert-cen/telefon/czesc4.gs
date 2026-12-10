// Rakietomat – część 4 z 6. Wklej jako osobny plik „czesc4”. Koniec części oznacza linia KONIEC CZĘŚCI 4.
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
// KONIEC CZĘŚCI 4
