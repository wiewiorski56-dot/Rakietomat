# Studio filmów (relacje/rolki ze stroną w telefonie)
1. `npm ci && npx astro build`, potem `cd dist && python3 -m http.server 8765`.
2. Skopiuj `studio.html` do `dist/_studio.html` i logo (`logo-przezroczyste.png`) do `dist/_logo.png`.
3. `node instagram/studio/rolka1.cjs` (klatki w /tmp/studio/f_rolka1), potem `instagram/studio/mk.sh /tmp/studio/f_rolka1 out.mp4` (wersja z muzyką i bez).
4. Kontrola: `python3 instagram/studio/sheet.py <klatki> podglad.jpg`.

## Rolki z głosem Michała (od 6.12.2026)

Każde nagranie Michała przechodzi ten sam proces:

1. **Transkrypcja**: `python3 glos/tr.py <audio16k.wav> <tr.json>` (faster-whisper „medium”, model z huggingface.co). Wypisuje zdania z czasami słów.
2. **Zasady cięcia**: „stop / wytnij / złe” = ujęcie odrzucone (Michał powtarza całą linijkę). „dobre / dobra / super / git / idziemy dalej / tak zostaw” = bierzemy ostatnią wersję przed tym słowem. Kilka powtórek bez słowa = ostatnia. Same słowa-komendy zawsze wycinamy.
3. **Granice cięć** bierz z `silencedetect` (noise=-35dB:d=0.3) na nagraniu 48 kHz, nie z czasów słów Whispera (te potrafią się spóźniać i ucinać początek/koniec).
4. **Preset głosu „studio”**: `glos/vocal.sh <nagranie48k.wav> <start> <koniec> <lN.wav>`. v2 (6.12 wieczór, Michał: „za duże echo”): odszumienie, EQ, de-esser, LEKKA kompresja, potem `glos/dereverb.py` (tłumienie pogłosu pokoju, siła SILA=3.0), łagodny ekspander, skrócenie pauz. BEZ sztucznego pogłosu. Kompresja przed dereverbem, bo kompresor po nim podbija ogon pokoju (zmierzone: v1 miała więcej echa niż surowe nagranie). Głos ma być suchy i blisko. Zawsze tniemy z pełnej jakości (48 kHz), nigdy z pliku 16 kHz do Whispera.
5. **Sprawdzenie**: `python3 glos/chk.py l*.wav` (zero „wytnij”/„dobre” w gotowych klipach).
6. **Napisy**: `txt.json` z poprawną pisownią linijek → `python3 glos/words.py txt.json <katalog>` → `words.json`.
7. **Obraz**: skrypt rolki (wzór `nowe/n*.cjs`, pomocnicze `sceny.cjs`, `vo.cjs`). `V.L(n)` zaczyna linijkę n i wydłuża scenę do długości głosu. Strona z `dist` na localhost:8765 (+ `_studio.html`, `_logo.png`). Baner cookies wyłączamy (`localStorage.zgodaCookies='nie'` – robi to `sceny.start`).
8. **Miks**: `glos/mixvo2.sh <klatki> <katalog_głosu> <wyjście.mp4>`. Głos -14 LUFS, muzyka `glos/music.py` przyciszana pod głosem, ciche SFX.

Karty rakiet pokazujemy tylko dla modeli ze zdjęciem (zdjęcia ładują się z sportano.pl, cdn.shopify.com, img.tennis-warehouse.com – muszą być dozwolone w sieci środowiska). Słowo „najtaniej” na ekranie tylko przy cenach z min. 2 sklepów. Na razie każda rolka idzie do akceptacji Michała przed publikacją.
