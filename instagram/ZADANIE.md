# Zadanie: publikacja Instagrama konto Rakietomatu (dawne @odkryj_padel) (uruchamiane automatycznie)

> 6.12 Michał zmienił konto: publikujemy na koncie Instagram id **17841452869390751** (dawne @odkryj_padel, przemianowane na Rakietomat). Starego konta 17841435865691733 NIE używamy.

Strefa czasowa: Europe/Warsaw. Repo: wiewiorski56-dot/rakietomat, gałąź strony `claude/project-thread-v80o1r` (push = publikacja strony na rakietomat.pl przez GitHub Pages, ok. 1–2 min).

1. `git fetch origin claude/project-thread-v80o1r && git checkout -B claude/project-thread-v80o1r origin/claude/project-thread-v80o1r`.
2. Wczytaj `instagram/harmonogram.json`. Weź pozycje z dzisiejszą datą, `status == "zaakceptowane"` i godziną nie późniejszą niż teraz + 15 min, a nie wcześniejszą niż teraz − 3 h. Pozycje `opublikowane` pomiń. Jeśli nic – zakończ bez publikowania.
3. Dla każdej pozycji, po kolei:
   - `karuzela`: Windsor.ai (Social Media) `execute_action`, connector `instagram`, konto `17841452869390751`, akcja `create_carousel_post`, `image_urls` = `obrazy`, `caption` = `opis`.
   - `relacja`: akcja `create_story`, `image_url` = `obraz`.
   - `rakieta_dnia`: sprawdź aktualne ceny modelu (`sport`, `model`; dane w `instagram/gen/rak.json`) w polskich sklepach internetowych (lista sklepów: zakładka „Sklepy”; dobrze działa sportano.pl, dopadla.pl, padlowo.pl, skleptenisa.pl, padelproshop.com/pl – cena w zł). Tylko nowe rakiety (nie testowe/używane), dokładnie ten model i rocznik. Zapisz `wejscie.json` jak w docstringu `instagram/gen/rakieta_dnia.py` (`data` = DD.MM, `zdjecie` = null, pole `ig` = konto sklepu z arkusza, jeśli znane), wygeneruj do `public/ig/rakieta-dnia-RRRR-MM-DD/`, zrób zrzuty `node instagram/gen/shot.cjs <katalog>/_jobs.json`, usuń pliki `_*`, commit + push na gałąź strony, poczekaj aż `https://raw.githubusercontent.com/wiewiorski56-dot/Rakietomat/claude/project-thread-v80o1r/public/ig/rakieta-dnia-RRRR-MM-DD/slajd-1.jpg` będzie dostępny (do 10 min) i użyj adresów raw.githubusercontent.com (pewniejsze niż rakietomat.pl), opublikuj karuzelę z `opis.txt`. Jeśli nie znajdziesz ceny w co najmniej 1 sklepie – nie publikuj, oznacz `pominięte` i napisz dlaczego.
   - `rolka`: akcja `create_video_post` na koncie 17841452869390751, `video_url` = `wideo`, `caption` = `opis`, `share_to_feed` = true (Michał zatwierdził rolki promo 6.12).
   - `youtube` (Short): Windsor.ai (Social Media) `execute_action`, connector `youtube`, konto `139477`, akcja `upload_video` z `video_url` = `wideo`, `title` = `tytul`, `description` = `opis`, `made_for_kids` = false, `privacy_status` = "public", `category_id` = "17" (Sport), `tags` = ["rakietomat","rakiety","tenis","padel","squash","shorts"]. Jeśli rakietomat.pl nie odpowiada, użyj tego samego pliku z `https://raw.githubusercontent.com/wiewiorski56-dot/Rakietomat/claude/project-thread-v80o1r/public/yt/<plik>`. Zapisz `video_id`. Michał zgodził się (6.12) na publikację na tym podłączonym kanale.
   - Nigdy nie publikuj na innym koncie niż 17841452869390751 (Instagram) i 139477 (YouTube). Nie publikuj nic spoza harmonogramu.
4. Po każdej publikacji ustaw `status = "opublikowane"` (oraz `media_id`, jeśli zwrócone), commit + push na gałąź strony. Jeśli push odrzucony – `git pull --rebase` i ponów.
5. Błąd publikacji (np. grafika niedostępna): nie ponawiaj więcej niż raz; ustaw `status = "błąd"` z opisem i zakończ z krótkim podsumowaniem.
6. Gdy do końca harmonogramu zostały ≤ 2 dni, w podsumowaniu napisz, że trzeba przygotować kolejny pakiet.
