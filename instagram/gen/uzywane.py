"""Post IG (karuzela 1080x1350) zapowiadający dział „Używane rakiety”.
python3 uzywane.py <katalog_wyjscia> && node shot.cjs <katalog_wyjscia>/_jobs.json"""
import sys, os, json
GEN = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, GEN)
from slajdy import CSS as SCSS, ikona
CSS = SCSS + """
.logo2{display:flex;align-items:center;gap:16px;font-weight:800;font-size:34px}.logo2 img{width:64px;height:64px}
.okl{background:linear-gradient(135deg,#ef3b4a,#d0192f 50%,#9e0f24);color:#fff}
.okl .t{font-weight:900;font-size:150px;line-height:.95;letter-spacing:-5px;margin-top:170px}
.okl .d{font-size:46px;font-weight:600;margin-top:44px;line-height:1.3;opacity:.95}
.chips{margin-top:auto;display:flex;gap:18px;flex-wrap:wrap}.chips div{background:rgba(0,0,0,.25);border-radius:40px;padding:16px 30px;font-size:34px;font-weight:800}
.sw{font-size:30px;margin-top:40px;opacity:.9}
.h2{font-weight:900;font-size:96px;line-height:1;letter-spacing:-3px;margin-top:90px}
.kroki{margin-top:60px;display:flex;flex-direction:column;gap:28px}
.krok{display:flex;gap:30px;align-items:flex-start;background:#f3f5f7;border-radius:30px;padding:34px}
.krok b{flex:0 0 74px;height:74px;border-radius:50%;background:#d0192f;color:#fff;font-size:40px;font-weight:900;display:flex;align-items:center;justify-content:center}
.krok div{font-size:38px;line-height:1.3}.krok strong{display:block;font-size:44px;margin-bottom:6px}
.karta{margin-top:50px;border:3px solid #e8ecf0;border-radius:36px;padding:30px;display:flex;flex-direction:column;gap:12px}
.karta .f{height:430px;background:#f3f5f7;border-radius:24px;display:flex;align-items:center;justify-content:center}.karta .f img{max-height:400px}
.sp{align-self:flex-start;background:#17803d;color:#fff;font-weight:800;font-size:26px;letter-spacing:2px;padding:8px 20px;border-radius:30px}
.kt{font-size:48px;font-weight:900;line-height:1.1}.kc{font-size:72px;font-weight:900;color:#d0192f}.km{font-size:30px;color:#5b6573}
.kup{align-self:flex-start;background:#d0192f;color:#fff;font-weight:800;font-size:36px;padding:20px 36px;border-radius:20px;margin-top:6px}
.nowa{background:#f3f5f7;border-radius:18px;padding:16px 22px;font-size:30px}
.prz{font-size:26px;color:#8794a3;margin-top:16px}
"""
def logo(): return f'<div class="logo2"><img src="data:image/svg+xml;base64,{ikona}">Rakietomat</div>'
def stopka(n, r, t='rakietomat.pl/uzywane'): return f'<div class="foot" style="margin-top:auto"><span>{t}</span><span>{n}/{r} →</span></div>'
R = 5
sl = [
  f'<div class="s okl"><div class="top">{logo()}<div class="badge" style="background:rgba(0,0,0,.25)">Nowość</div></div>'
  f'<div class="t">Używane<br>rakiety</div><div class="d">Tenis, padel i squash od graczy z całej Polski. W jednym miejscu, bez zakładania konta.</div>'
  f'<div class="chips"><div>🎾 Tenis</div><div>🏓 Padel</div><div>🟠 Squash</div></div><div class="sw">Przesuń →</div></div>',

  f'<div class="s"><div class="top">{logo()}</div><div class="h2">Sprzedajesz<br>rakietę?</div><div class="kroki">'
  f'<div class="krok"><b>1</b><div><strong>Wystaw ją jak zwykle</strong>na Vinted, Allegro, Allegro Lokalnie albo OLX.</div></div>'
  f'<div class="krok"><b>2</b><div><strong>Dodaj ogłoszenie u nas</strong>Zdjęcie, cena i link do oferty. Bez konta, podajesz tylko e-mail, którego nikt nie zobaczy.</div></div>'
  f'<div class="krok"><b>3</b><div><strong>Trafiasz do graczy</strong>którzy szukają właśnie rakiety. Kupują u Ciebie w Twoim serwisie.</div></div>'
  f'</div>{stopka(2, R)}</div>',

  f'<div class="s"><div class="top">{logo()}</div><div class="h2">Szukasz<br>taniej rakiety?</div><div class="kroki">'
  f'<div class="krok"><b>🔎</b><div><strong>Filtrujesz</strong>po sporcie, cenie, mieście i wysyłce.</div></div>'
  f'<div class="krok"><b>💰</b><div><strong>Widzisz, czy to okazja</strong>Przy ogłoszeniu pokazujemy, ile ten model kosztuje nowy w polskich sklepach.</div></div>'
  f'<div class="krok"><b>🛡️</b><div><strong>Kupujesz bezpiecznie</strong>na Vinted, Allegro lub OLX, z ich ochroną kupującego.</div></div>'
  f'</div>{stopka(3, R)}</div>',

  f'<div class="s"><div class="top">{logo()}<div class="badge" style="background:#16121a">Tak to wygląda</div></div><div class="karta">'
  f'<div class="f"><img src="https://sportano.pl/img/listing_product_thumbnail/3/3/3324922165553_20-jpg/rakieta-tenisowa-babolat-pure-drive-gen11-blue.jpg"></div>'
  f'<div class="sp">TENIS</div><div class="kt">Babolat Pure Drive 2025, G2</div><div class="kc">520 zł</div>'
  f'<div class="km">Dobry stan · Wrocław · wysyłka</div><div class="nowa">Nowa w polskich sklepach: od 760 zł</div><div class="kup">Kup na Vinted →</div></div>'
  f'<div class="prz">Przykładowe ogłoszenie. Zdjęcie poglądowe.</div>{stopka(4, R)}</div>',

  f'<div class="s cta"><div class="top">{logo()}</div><div class="big" style="color:#fff;margin-top:180px">Dodaj<br>ogłoszenie<br>za darmo</div>'
  f'<div class="sub" style="color:#fff">Masz rakietę, którą już nie grasz? Niech trafi do kogoś, kto jej szuka.</div>'
  f'<div class="sub" style="color:#fff;font-weight:800;margin-top:auto">Link w bio → rakietomat.pl/uzywane</div>'
  f'<div class="foot" style="color:#fff;width:100%"><span>Tenis · Padel · Squash</span><span>{R}/{R}</span></div></div>',
]
OPIS = """♻️ Nowość na Rakietomacie: używane rakiety!

Sprzedajesz rakietę na Vinted, Allegro albo OLX? Dodaj ją też u nas, za darmo i bez zakładania konta. Wrzucasz zdjęcie, cenę i link do swojej oferty, a podajesz tylko e-mail, którego kupujący nie zobaczą.

Szukasz taniej rakiety? Przeglądasz ogłoszenia z tenisa, padla i squasha w jednym miejscu, a przy każdym widzisz, ile ten model kosztuje nowy w polskich sklepach. Kupujesz w serwisie, w którym wystawiona jest oferta, z jego ochroną kupującego.

👉 Link w bio → rakietomat.pl/uzywane

Masz w szafie rakietę, którą już nie grasz? 👇

#rakietomat #używanerakiety #tenis #padel #squash #vinted #rakietatenisowa #padelpolska"""
if __name__ == '__main__':
    k = sys.argv[1]; os.makedirs(k, exist_ok=True); jobs = []
    for i, s in enumerate(sl, 1):
        h = os.path.abspath(f'{k}/_s{i}.html')
        open(h, 'w').write(f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{s}</body></html>')
        jobs.append([h, os.path.abspath(f'{k}/slajd-{i}.jpg')])
    json.dump(jobs, open(f'{k}/_jobs.json', 'w')); open(f'{k}/opis.txt', 'w').write(OPIS)
