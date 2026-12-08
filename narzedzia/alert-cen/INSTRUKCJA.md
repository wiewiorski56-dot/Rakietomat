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
