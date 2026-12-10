"""Promocje tygodnia (karuzela IG 1080x1350, co środę).
python3 promocje_tygodnia.py <promocje-tygodnia.json> <katalog_wyjscia> [--ile 8] [--pomin "Nazwa"]... [--cena "Nazwa=999.99"]...

Dane: https://rakietomat.pl/promocje-tygodnia.json (pole `lista`; liczy strona przy każdej publikacji).
Bierze pierwsze --ile pozycji (max 8, bo karuzela ma max 10 slajdów: okładka + rakiety + koniec), pomijając --pomin.
--cena: cena sprawdzona dziś w sklepie, gdy jest NIŻSZA od zapisanej (wyższa cena = daj --pomin).
Procenty i ceny odniesienia tylko z pliku (przy --cena różnica liczona od tej samej ceny odniesienia).
Wynik: slajd-N.jpg (po shot.cjs), _jobs.json, wybor.json, opis.txt."""
import sys, os, json, html, datetime, argparse
GEN = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, GEN)
from slajdy import CSS as SCSS, ikona
from plan import SPORT, KOLOR
E = html.escape
EMO = {'tenis': '🎾', 'padel': '🏓', 'squash': '🟠'}
CSS = SCSS + """
.logo2{display:flex;align-items:center;gap:16px;font-weight:800;font-size:34px}.logo2 img{width:64px;height:64px}
.okl{background:linear-gradient(135deg,#ef3b4a,#d0192f 50%,#9e0f24);color:#fff}
.okl .t{font-weight:900;font-size:130px;line-height:.98;letter-spacing:-4px;margin-top:150px}
.okl .d{font-size:44px;font-weight:600;margin-top:40px;opacity:.95}
.okl .sp{margin-top:auto;display:flex;gap:18px;flex-wrap:wrap}.okl .sp div{background:rgba(0,0,0,.25);border-radius:40px;padding:16px 30px;font-size:34px;font-weight:800}
.okl .sw{font-size:30px;margin-top:40px;opacity:.9}
.img{height:470px;display:flex;align-items:center;justify-content:center;margin-top:30px}.img img{max-height:470px;max-width:100%;object-fit:contain}
.nm{font-size:62px;font-weight:900;line-height:1.06;letter-spacing:-1px;margin-top:20px}
.pr{display:flex;align-items:baseline;gap:22px;flex-wrap:wrap;margin-top:16px}.pr b{font-size:100px;font-weight:900;color:#d0192f;letter-spacing:-3px}
.pr span{font-size:38px;color:#5b6573;font-weight:600}
.ref{font-size:36px;line-height:1.3;margin-top:8px}.ref s{color:#8794a3}.ref strong{color:#17803d}
.pc{background:#16121a;color:#fff;font-weight:900;font-size:40px;padding:12px 26px;border-radius:40px}
.rk{font-size:26px;font-weight:700;color:#5b6573;background:#f3f5f7;padding:8px 18px;border-radius:20px;align-self:flex-start;margin-top:18px}
.nt{font-size:26px;color:#8794a3;margin-top:auto}
"""
def zl(x):
    s = f"{x:,.2f}".replace(',', ' ').replace('.', ',')
    return (s[:-3] if s.endswith(',00') else s) + ' zł'
def logo(): return f'<div class="logo2"><img src="data:image/svg+xml;base64,{ikona}">Rakietomat</div>'

def okladka(lista, data_pl):
    sp = sorted({k['sport'] for k in lista}, key=['tenis', 'padel', 'squash'].index)
    return (f'<div class="s okl"><div class="top">{logo()}<div class="badge" style="background:rgba(0,0,0,.25)">{data_pl}</div></div>'
            f'<div class="t">Promocje<br>tygodnia</div><div class="d">{len(lista)} rakiet taniej niż zwykle albo taniej niż w innych sklepach</div>'
            f'<div class="sp">' + ''.join(f'<div>{EMO[s]} {SPORT[s]}</div>' for s in sp) + '</div>'
            f'<div class="sw">Przesuń →</div></div>')

def slajd(k, n, razem, data_pl):
    s = k['sport']
    img = f'<img src="{E(k["zdjecie"])}">' if k.get('zdjecie') else f'<div style="font-size:220px">{EMO[s]}</div>'
    if k['rodzaj'] == 'spadek':
        ref = f'Najniższa cena {E(k.get("okres") or "z 30 dni")}: <s>{zl(k["odniesienie"])}</s> · <strong>taniej o {zl(k["roznica"])}</strong>'
        pc = f'−{k["proc"]}%'
    else:
        ref = f'W {E(k["sklepDrogi"])}: {zl(k["odniesienie"])} · <strong>oszczędzasz {zl(k["roznica"])}</strong>'
        pc = f'{zl(k["roznica"])} taniej'
    rek = '<div class="rk">Reklama · link partnerski</div>' if k.get('partner') else ''
    kod = f' z kodem {E(k["kod"])}' if k.get('kod') else ''
    return (f'<div class="s"><div class="top"><div class="badge" style="background:{KOLOR[s]}">{SPORT[s]}</div><div class="pc">{E(pc)}</div></div>'
            f'{rek}<div class="img">{img}</div><div class="nm">{E(k["nazwa"])}</div>'
            f'<div class="pr"><b>{zl(k["cena"])}</b><span>w {E(k["sklep"])}{kod}</span></div><div class="ref">{ref}</div>'
            f'<div class="nt">Ceny sprawdzone {data_pl}. Wiążąca jest cena w sklepie.</div>'
            f'<div class="foot"><span>rakietomat.pl/promocje-tygodnia</span><span>{n}/{razem} →</span></div></div>')

def koniec(razem):
    return (f'<div class="s cta"><div class="top">{logo()}</div><div class="big" style="color:#fff;margin-top:180px">Wszystkie<br>promocje</div>'
            f'<div class="sub" style="color:#fff">Pełna lista, ceny w każdym sklepie i historia cen na rakietomat.pl</div>'
            f'<div class="sub" style="color:#fff;font-weight:800;margin-top:auto">Link w bio → rakietomat.pl/promocje-tygodnia</div>'
            f'<div class="foot" style="color:#fff;width:100%"><span>Nowe promocje co środę</span><span>{razem}/{razem}</span></div></div>')

def opis(lista, data_pl):
    rek = '#reklama · część linków to linki partnerskie\n\n' if any(k.get('partner') for k in lista) else ''
    w = []
    for k in lista:
        if k['rodzaj'] == 'spadek': w.append(f"{EMO[k['sport']]} {k['nazwa']}: {zl(k['cena'])} w {k['sklep']} (−{k['proc']}% wobec najniższej ceny z 30 dni)")
        else: w.append(f"{EMO[k['sport']]} {k['nazwa']}: {zl(k['cena'])} w {k['sklep']} ({zl(k['roznica'])} taniej niż w {k['sklepDrogi']})")
    return (f"{rek}🔥 Promocje tygodnia {data_pl}\n\n" + '\n'.join(w) +
            f"\n\nCeny sprawdzone {data_pl}, mogą się zmienić. Pełna lista: link w bio → rakietomat.pl/promocje-tygodnia\n\nKtóra Cię kusi? 👇\n\n#rakietomat #promocje #tenis #padel #squash #rakiety")

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('wejscie'); a.add_argument('katalog')
    a.add_argument('--ile', type=int, default=8); a.add_argument('--pomin', action='append', default=[])
    a.add_argument('--cena', action='append', default=[])
    x = a.parse_args()
    dane = json.load(open(x.wejscie))
    ceny = {c.rsplit('=', 1)[0]: float(c.rsplit('=', 1)[1].replace(',', '.')) for c in x.cena}
    lista = []
    for k in dane.get('lista', []):
        if k['nazwa'] in x.pomin or not k.get('bezposredni', True): continue
        # Michał 10.12: nie zestawiamy cen z Forehandem (nasz partner).
        if k.get('rodzaj') == 'roznica' and any('forehand' in (k.get(f) or '').lower() for f in ('sklep', 'sklepDrogi')): continue
        if k['nazwa'] in ceny:
            c = ceny[k['nazwa']]
            if c > k['cena']: print(f"{k['nazwa']}: cena w sklepie wyższa – daj --pomin"); sys.exit(3)
            k['roznica'] = round(k['roznica'] + (k['cena'] - c), 2); k['cena'] = c
            k['proc'] = round(k['roznica'] / k['odniesienie'] * 100)
        lista.append(k)
        if len(lista) >= min(x.ile, 8): break
    if len(lista) < 3: print('BRAK: mniej niż 3 promocje – nie publikuj'); sys.exit(2)
    d = datetime.date.today(); data_pl = f'{d.day}.{d.month:02d}'
    razem = len(lista) + 2
    sl = [okladka(lista, data_pl)] + [slajd(k, i + 2, razem, data_pl) for i, k in enumerate(lista)] + [koniec(razem)]
    os.makedirs(x.katalog, exist_ok=True); jobs = []
    for i, s in enumerate(sl, 1):
        h = os.path.abspath(f'{x.katalog}/_s{i}.html')
        open(h, 'w').write(f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{s}</body></html>')
        jobs.append([h, os.path.abspath(f'{x.katalog}/slajd-{i}.jpg')])
    json.dump(jobs, open(f'{x.katalog}/_jobs.json', 'w'))
    json.dump(lista, open(f'{x.katalog}/wybor.json', 'w'), ensure_ascii=False, indent=1)
    open(f'{x.katalog}/opis.txt', 'w').write(opis(lista, data_pl))
    print(f'{len(sl)} slajdów. Sprawdź ceny przed publikacją:')
    for k in lista: print(f"- {k['nazwa']}: {zl(k['cena'])} w {k['sklep']} → {k['link']}" + (f" (droższy: {k['sklepDrogi']} {zl(k['odniesienie'])})" if k['rodzaj'] == 'roznica' else ''))
