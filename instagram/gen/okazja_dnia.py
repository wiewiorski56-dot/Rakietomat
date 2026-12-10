"""Okazja dnia (relacja IG 1080x1920).
python3 okazja_dnia.py <okazje-dnia.json> <katalog_wyjscia> [--harmonogram ../harmonogram.json] [--pomin "Nazwa rakiety"]... [--cena 999.99]

okazje-dnia.json: https://raw.githubusercontent.com/wiewiorski56-dot/Rakietomat/dane-ceny/okazje-dnia.json
(liczy GitHub Actions codziennie ok. 5:17: najpierw prawdziwe SPADKI cen wobec najniższej ceny z 30 dni, a gdy ich brak,
największe RÓŻNICE cen tego samego modelu między sklepami; tylko oferty z linkiem do konkretnego produktu).
Wybiera pierwszego kandydata, którego nie było w okazjach z ostatnich 14 dni (pole `rakieta` w harmonogramie) ani w --pomin.
--cena: cena sprawdzona dziś na stronie sklepu, gdy różni się od zapisanej (wyższa cena = NIE używaj, weź kolejnego kandydata).
Wynik: <katalog>/relacja.jpg (po shot.cjs), _jobs.json, wybor.json (co wybrano), opis.txt (tekst do ewentualnego posta)."""
import sys, os, json, html, base64, datetime, argparse
GEN = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, GEN)
from relacje import CSS as RCSS, logo
from plan import SPORT, KOLOR
E = html.escape
CSS = RCSS + """
.okz{margin-top:60px;background:#fff;color:#14202e;border-radius:44px;padding:44px 50px;display:flex;flex-direction:column;gap:14px;box-shadow:0 30px 80px rgba(0,0,0,.25)}
.okz .img{height:360px;display:flex;align-items:center;justify-content:center}.okz .img img{max-height:360px;max-width:100%;object-fit:contain}
.okz .nm{font-size:58px;font-weight:900;line-height:1.08;letter-spacing:-1px}
.okz .pr{display:flex;align-items:baseline;gap:22px;flex-wrap:wrap}.okz .pr b{font-size:104px;font-weight:900;color:#d0192f;letter-spacing:-3px}
.okz .pr span{font-size:38px;color:#5b6573;font-weight:600}
.okz .ref{font-size:38px;line-height:1.3}.okz .ref s{color:#8794a3}.okz .ref strong{color:#17803d}
.okz .pc{position:absolute;right:60px;top:-40px;background:#16121a;color:#fff;font-weight:900;font-size:56px;padding:18px 34px;border-radius:60px}
.okz{position:relative}
.nt{font-size:28px;opacity:.9;margin-top:22px;line-height:1.35}
.cta{margin-top:30px;background:#16121a;color:#fff;border-radius:32px;padding:34px 40px;font-size:44px;font-weight:800;text-align:center}
.rk{position:absolute;top:120px;right:90px;font-size:28px;font-weight:700;background:rgba(0,0,0,.35);padding:8px 18px;border-radius:20px}
"""
def zl(x):
    s = f"{x:,.2f}".replace(',', ' ').replace('.', ',')
    return (s[:-3] if s.endswith(',00') else s) + ' zł'

def wybierz(kand, harmonogram, pomin):
    juz = set(pomin)
    if harmonogram and os.path.exists(harmonogram):
        dzis = datetime.date.today()
        for p in json.load(open(harmonogram)):
            if p.get('typ') == 'okazja_dnia' and p.get('rakieta'):
                try:
                    if (dzis - datetime.date.fromisoformat(p['data'])).days <= 14: juz.add(p['rakieta'])
                except ValueError: pass
    for k in kand:
        if k['nazwa'] in juz: continue
        # Michał 10.12: nie zestawiamy cen z Forehandem (nasz partner) – pomijamy różnice, w których jest Forehand.
        if k.get('rodzaj') == 'roznica' and any('forehand' in (k.get(x) or '').lower() for x in ('sklep', 'sklepDrogi')): continue
        return k
    return None

def slajd(k, data_pl):
    s = k['sport']; col = KOLOR[s]
    img = f'<img src="{E(k["zdjecie"])}">' if k.get('zdjecie') else f'<div style="font-size:200px">{ {"tenis":"🎾","padel":"🏓","squash":"🟠"}[s] }</div>'
    if k['rodzaj'] == 'spadek':
        tytul = 'Spadek ceny'
        ref = f'Najniższa cena {E(k["okres"])}: <s>{zl(k["odniesienie"])}</s><br><strong>Taniej o {zl(k["roznica"])}</strong>'
        pc = f'−{k["proc"]}%'
    else:
        tytul = 'Ta sama rakieta, różne ceny'
        ref = f'W {E(k["sklepDrogi"])}: {zl(k["odniesienie"])}<br><strong>Oszczędzasz {zl(k["roznica"])}</strong> dzięki porównaniu'
        pc = f'{zl(k["roznica"])} taniej'
    rek = '<div class="rk">Reklama · link partnerski</div>' if k.get('partner') else ''
    return (f'<div class="s">{logo()}{rek}<div class="badge" style="color:{col}">Okazja dnia · {SPORT[s]}</div>'
            f'<div class="h" style="font-size:80px;margin-top:36px;letter-spacing:-2px">{E(tytul)}</div>'
            f'<div class="okz"><div class="pc">{E(pc)}</div><div class="img">{img}</div><div class="nm">{E(k["nazwa"])}</div>'
            f'<div class="pr"><b>{zl(k["cena"])}</b><span>w {E(k["sklep"])}</span></div><div class="ref">{ref}</div></div>'
            f'<div class="nt">Ceny sprawdzone {data_pl}. Mogą się zmienić, wiążąca jest cena w sklepie.</div>'
            f'<div class="cta">Link w bio → rakietomat.pl/promocje</div></div>')

def opis(k, data_pl):
    from plan import HASH
    rek = '#reklama · link partnerski\n\n' if k.get('partner') else ''
    if k['rodzaj'] == 'spadek':
        co = f"{k['nazwa']} kosztuje dziś {zl(k['cena'])} w {k['sklep']}. Najniższa cena {k['okres']} wynosiła {zl(k['odniesienie'])}, czyli jest taniej o {zl(k['roznica'])} (−{k['proc']}%)."
    else:
        co = f"{k['nazwa']}: {zl(k['cena'])} w {k['sklep']}, a w {k['sklepDrogi']} {zl(k['odniesienie'])}. Ten sam model, {zl(k['roznica'])} różnicy."
    return (f"{rek}🔥 Okazja dnia\n\n{co}\n\nCeny sprawdzone {data_pl}, mogą się zmienić. Wszystkie promocje i historia cen: link w bio → rakietomat.pl/promocje\n\n{HASH[k['sport']]}")

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('wejscie'); a.add_argument('katalog')
    a.add_argument('--harmonogram', default=os.path.join(GEN, '..', 'harmonogram.json'))
    a.add_argument('--pomin', action='append', default=[]); a.add_argument('--cena', type=float)
    x = a.parse_args()
    dane = json.load(open(x.wejscie))
    k = wybierz(dane.get('kandydaci', []), x.harmonogram, x.pomin)
    if not k: print('BRAK: żadnej okazji do pokazania dziś'); sys.exit(2)
    if x.cena is not None:
        if x.cena > k['cena']: print('Cena w sklepie wyższa niż zapisana – weź kolejnego kandydata (--pomin)'); sys.exit(3)
        k['roznica'] = round(k['roznica'] + (k['cena'] - x.cena), 2); k['cena'] = x.cena
        k['proc'] = round(k['roznica'] / k['odniesienie'] * 100)
    d = datetime.date.today(); data_pl = f'{d.day}.{d.month:02d}'
    os.makedirs(x.katalog, exist_ok=True)
    h = f'{x.katalog}/_s1.html'
    open(h, 'w').write(f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{slajd(k, data_pl)}</body></html>')
    json.dump([[os.path.abspath(h), os.path.abspath(f'{x.katalog}/relacja.jpg')]], open(f'{x.katalog}/_jobs.json', 'w'))
    json.dump(k, open(f'{x.katalog}/wybor.json', 'w'), ensure_ascii=False, indent=1)
    open(f'{x.katalog}/opis.txt', 'w').write(opis(k, data_pl))
    print(f"Wybrano: {k['nazwa']} ({k['rodzaj']}), {zl(k['cena'])} w {k['sklep']}; sprawdź cenę: {k['link']}")
