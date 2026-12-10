# Alert ceny – uruchomienie (ok. 5 minut, raz)

Zaloguj się w Google na konto **rakietomatpl@gmail.com** (z niego będą wychodzić maile).

1. Wejdź na https://sheets.new i nazwij arkusz „Rakietomat – alerty cen”.
2. Menu **Rozszerzenia → Apps Script**. Usuń przykładowy kod i wklej całą zawartość pliku `Kod.gs`. Zapisz (ikona dyskietki).
3. Na górze wybierz funkcję **instaluj** i kliknij **▶ Uruchom**. Google poprosi o uprawnienia: „Przejrzyj uprawnienia” → wybierz konto → „Zaawansowane” → „Przejdź do projektu (niebezpieczne)” → „Zezwól”. (To Twój własny skrypt, ostrzeżenie pojawia się zawsze przy skryptach, których Google nie weryfikował.)
4. Kliknij **Wdróż → Nowe wdrożenie** → typ (ikona koła zębatego) **Aplikacja internetowa**.
   - Wykonaj jako: **Ja**
   - Kto ma dostęp: **Każdy**
   - **Wdróż**
5. Skopiuj **adres URL aplikacji internetowej** (kończy się na `/exec`) i wyślij go Claude'owi. Claude wpisze go w `src/data/alerty.js` i formularz pojawi się na stronie.

Gdzie są dane: arkusz „Alerty” (jeden wiersz = jeden alert). Kolumna „Newsletter” = zgoda na newsletter.
Limity: Gmail pozwala skryptowi wysłać ok. 100 maili dziennie. Gdy zabraknie, reszta alertów pójdzie następnego dnia.
Zmiana kodu: po każdej zmianie w `Kod.gs` trzeba zrobić **Wdróż → Zarządzaj wdrożeniami → edytuj → Nowa wersja** (adres się nie zmienia).

## Opinie graczy (ten sam skrypt)

Skrypt obsługuje też opinie pod rakietami („Grałeś tą rakietą? Daj swoją opinię”). Funkcja **instaluj** tworzy drugą zakładkę **Opinie**.
- Każda nowa opinia trafia do zakładki „Opinie” z pustą kolumną **Publikuj**, a na rakietomatpl@gmail.com przychodzi mail „Nowa opinia do moderacji”.
- Moderacja: wpisz **TAK** w kolumnie „Publikuj”, żeby opublikować, albo **NIE**, żeby odrzucić (odrzucone skrypt kasuje po 30 dniach). W kolumnie „Odpowiedź Rakietomatu” możesz dopisać odpowiedź, pojawi się pod opinią.
- Zatwierdzone opinie pojawiają się na stronie przy najbliższej publikacji (codziennie ok. 5:17 albo po każdej zmianie strony).
- Publikujemy też negatywne opinie. Odrzucamy: spam, reklamy, linki, wulgaryzmy, dane osobowe, opinie niedotyczące rakiety lub pisane na zlecenie (szczegóły: regulamin § 9a).
- Po aktualizacji kodu: **Wdróż → Zarządzaj wdrożeniami → edytuj → Nowa wersja** i raz uruchom **instaluj**.
- Włączenie na stronie: `OPINIE_WLACZONE = true` w `src/data/opinie.js` (wymaga ustawionego `ALERT_URL`).

## Ogłoszenia używanych rakiet (ten sam skrypt, drugi plik)

1. W edytorze Apps Script kliknij **+ → Skrypt**, nazwij plik **Ogloszenia** i wklej całą zawartość `Ogloszenia.gs`. Podmień też `Kod.gs` na nową wersję. Zapisz.
2. Uruchom raz **instaluj** (▶). Google zapyta o nowe uprawnienia: **Dysk** (zdjęcia ogłoszeń w folderze „Rakietomat – zdjęcia ogłoszeń”). Powstanie zakładka **Ogloszenia** i codzienne zadanie o 8:00.
3. **Wdróż → Zarządzaj wdrożeniami → edytuj → Nowa wersja** (adres /exec się nie zmienia).
4. Włączenie na stronie: `OGLOSZENIA_WLACZONE = true` w `src/data/ogloszenia.js` (wymaga `ALERT_URL`).

Jak to działa:
- Sprzedający dodaje ogłoszenie bez konta → dostaje mail „Potwierdź ogłoszenie” → po kliknięciu na **rakietomatpl@gmail.com** przychodzi mail „Ogłoszenie do moderacji” ze zdjęciami i przyciskami **Publikuj** / **Odrzuć: powód** (sprzedający dostaje wtedy uzasadnienie – wymóg aktu o usługach cyfrowych). Bez moderacji: `OGL_AUTOPUBLIKACJA = true` w `Ogloszenia.gs`.
- Ogłoszenie ma link do oferty sprzedającego na Vinted / Allegro / Allegro Lokalnie / OLX (inne adresy skrypt odrzuca; parametry z linku są obcinane). Kupujący klika „Kup na …” i kupuje tam. Nie przekazujemy wiadomości ani pieniędzy. Przy moderacji sprawdź, czy link działa i pokazuje tę rakietę. Lista serwisów: OGL_SERWISY (i SERWISY w src/data/ogloszenia.js).
- Ogłoszenie wisi 30 dni, 3 dni przed końcem sprzedający dostaje „Przedłuż / Sprzedane”. Niepotwierdzone znikają po 3 dniach, zakończone/odrzucone/wygasłe po 30 dniach razem ze zdjęciami.
- Ochrona: pułapka na boty, minimalny czas wypełniania, blokada telefonów/e-maili/linków w treści, limity (20 nowych ogłoszeń na godzinę, 5 aktywnych ogłoszeń na adres), rezerwa 25 maili dziennie dla alertów.
- Usunięcie ogłoszenia ręcznie: zmień „Status” w arkuszu na `zakonczone` (zniknie ze strony od razu).
- Limit Gmaila (ok. 100 maili/dzień na zwykłym koncie) wystarczy na start. Każde ogłoszenie to ok. 3–4 maile (potwierdzenie, moderacja, publikacja, przypomnienie). Przy większym ruchu: Google Workspace (1500/dzień) albo zewnętrzna wysyłka.

## Wersja samodzielna (script.google.com, np. z telefonu)

Skrypt działa też bez arkusza: przy pierwszym uruchomieniu **instaluj** sam tworzy arkusz „Rakietomat – formularze” na Dysku (adres w Dzienniku wykonania). Najprościej wkleić jeden plik `do-wklejenia.gs` (= `Kod.gs` + `Ogloszenia.gs`; po zmianie któregoś: `cat Kod.gs Ogloszenia.gs` z nagłówkiem → `do-wklejenia.gs`).
