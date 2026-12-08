# Rakietomat – porównywarka rakiet

Strona [rakietomat.pl](https://rakietomat.pl): porównywarka cen rakiet do tenisa, padla i squasha w polskich sklepach, z blogiem i poradnikiem.

## Uruchomienie

```bash
npm install
npm run dev      # podgląd na http://localhost:4321
npm run build    # gotowa strona statyczna w dist/
```

Strona jest w pełni statyczna (Astro), więc można ją wgrać na dowolny hosting (OVH, Netlify, Cloudflare Pages, GitHub Pages).

## Struktura

- `src/data/baza/{padel,tenis,squash}.js` – modele rakiet (parametry, ceny katalogowe, kto z zawodowców nimi gra)
- `src/data/rakiety.js` – marki i logika (slugi, opisy, plusy/minusy liczone z parametrów)
- `src/data/sklepy.js` – sklepy i dystrybutorzy (z arkusza `research/sklepy-rakiety-pl.xlsx`)
- `src/data/ceny.js` – oferty sklepów. **Obecnie ceny przykładowe** (`CENY_DEMO = true`); docelowo import feedów XML i linki afiliacyjne
- `src/data/blog.js`, `src/data/poradnik.js` – treści bloga i poradnika
- `src/data/eksperci.js` – link do profilu trenera (Maciej Talko, Net Academy Wrocław) – do uzupełnienia
- `public/bg/*.svg` – tła kortów (własne ilustracje; można podmienić na zdjęcia z wolną licencją)

## Strony (dla każdego sportu)

- `/{sport}/` – marki i najnowsze modele
- `/{sport}/rakiety/{marka}/` i `/{sport}/rakiety/{marka}/{seria}/` – serie i roczniki
- `/{sport}/rakieta/{model}/` – karta rakiety: ceny w sklepach, parametry, YouTube, ocena trenera
- `/{sport}/dobierz/` – quiz doboru rakiety (5 pytań po kolei: poziom, styl, kontuzje, budżet, waga) → 3 rakiety z najlepszą ceną i kodem rabatowym; wyniki w adresie (#poziom=…, poza GA) do udostępniania
- `/{sport}/zawodowcy/` – czym grają zawodowcy (ATP/WTA, Premier Padel, PSA)
- `/{sport}/ranking/` – tabela wszystkich rakiet z filtrami i porównaniem do 3 modeli
- `/{sport}/blog/` – dobór wg zaawansowania (5 przypiętych), wg budżetu (300–1500 zł), opis każdej rakiety
- `/{sport}/poradnik/` – wszystko o rakietach (twardość, karbon, waga, balans)
- `/{sport}/dystrybutorzy/` – sklepy według miast, przewijana lista
