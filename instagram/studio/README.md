# Studio filmów (relacje/rolki ze stroną w telefonie)
1. `npm ci && npx astro build`, potem `cd dist && python3 -m http.server 8765`.
2. Skopiuj `studio.html` do `dist/_studio.html` i logo (`logo-przezroczyste.png`) do `dist/_logo.png`.
3. `node instagram/studio/rolka1.cjs` (klatki w /tmp/studio/f_rolka1), potem `instagram/studio/mk.sh /tmp/studio/f_rolka1 out.mp4` (wersja z muzyką i bez).
4. Kontrola: `python3 instagram/studio/sheet.py <klatki> podglad.jpg`.
