// Alert ceny „Powiadom mnie, gdy rakieta stanieje”.
// Zapisy trafiają do arkusza Google Michała przez skrypt Apps Script (narzedzia/alert-cen/Kod.gs),
// który wysyła mail z potwierdzeniem (double opt-in) i raz dziennie porównuje progi z /ceny-alerty.json.
// ALERT_URL = adres wdrożonej aplikacji internetowej Apps Script (https://script.google.com/macros/s/…/exec).
// Pusty = formularz alertu jest ukryty na stronie.
export const ALERT_URL = '';
// Podgląd formularza bez działającego skryptu (tylko lokalnie: PUBLIC_PODGLAD_ALERTU=1 npm run build).
export const ALERT_WIDOCZNY = !!ALERT_URL || import.meta.env?.PUBLIC_PODGLAD_ALERTU === '1';
