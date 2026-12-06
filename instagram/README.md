# Instagram @rakietomat – automatyczne publikowanie

- `harmonogram.json` – każdy post i relacja: data, godzina, typ, adresy grafik, opis, status.
  - `karuzela` / `relacja` – grafiki gotowe w `public/ig/...` (adresy https://rakietomat.pl/ig/...).
  - `rakieta_dnia` – grafika robiona w dniu publikacji: rano sprawdzić ceny w polskich sklepach (min. 2 sklepy, żeby napisać „najtaniej”), zapisać wejście JSON i uruchomić
    `python3 instagram/gen/rakieta_dnia.py wejscie.json public/ig/rakieta-dnia-RRRR-MM-DD && node instagram/gen/shot.cjs public/ig/rakieta-dnia-RRRR-MM-DD/_jobs.json`.
    Zdjęcie Premier Padel tylko wtedy, gdy w „Banku zdjęć” Michał potwierdził, kto jest na zdjęciu.
- Publikacja przez Windsor.ai (Social Media), konto @rakietomat (id 17841435865691733). Nigdy inne konto.
- Publikujemy tylko pozycje zaakceptowane przez Michała. Po publikacji status = „opublikowane”.
- Zdjęcia Premier Padel zawsze z podpisem „Fot. Premier Padel”.
- Generatory grafik: `instagram/gen/` (dane rakiet: `rak.json`, `marki.json` zrzucone z `src/data`).
