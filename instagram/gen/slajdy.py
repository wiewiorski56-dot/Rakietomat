import os as _os
import sys, html, base64, os
sys.path.insert(0,_os.path.dirname(_os.path.abspath(__file__)))
from plan import POSTY, KTO, g, gracze, poziom, SPORT, KOLOR
ikona = base64.b64encode(open(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)),'ikona.svg'),'rb').read()).decode()
E = html.escape
CSS = """
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;font-family:Inter,sans-serif;background:#fff;color:#14202e;overflow:hidden}
.s{width:1080px;height:1350px;position:relative;padding:90px 80px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center}
.badge{font-weight:800;font-size:30px;letter-spacing:3px;text-transform:uppercase;color:#fff;padding:14px 28px;border-radius:40px}
.logo{display:flex;align-items:center;gap:16px;font-weight:800;font-size:34px}
.logo img{width:64px;height:64px}
.big{font-weight:900;font-size:118px;line-height:1.0;letter-spacing:-3px;margin-top:120px}
.vs{color:#d0192f}
.sub{font-size:40px;line-height:1.35;color:#4a5868;margin-top:40px;font-weight:500}
.pair{margin-top:auto;display:flex;gap:30px}
.card{flex:1;border-radius:32px;padding:36px;color:#fff}
.card .l{font-size:28px;font-weight:700;opacity:.8}
.card .m{font-size:40px;font-weight:800;margin-top:10px;line-height:1.15}
.foot{margin-top:50px;font-size:28px;color:#8794a3;display:flex;justify-content:space-between}
.marka{font-size:44px;font-weight:700;color:#4a5868;margin-top:60px}
.model{font-size:92px;font-weight:900;line-height:1.02;letter-spacing:-2px;margin-top:10px}
.gr{font-size:36px;margin-top:30px;color:#4a5868}
.gr b{color:#14202e}
.params{margin-top:36px;border-top:3px solid #e8ecf0}
.row{display:flex;justify-content:space-between;padding:19px 0;border-bottom:3px solid #e8ecf0;font-size:36px}
.row span:first-child{color:#8794a3}
.row span:last-child{font-weight:700;text-align:right;max-width:620px}
.price{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end}
.price .c{font-size:80px;font-weight:900}
.price .n{font-size:28px;color:#8794a3}
table{width:100%;border-collapse:collapse;margin-top:36px;font-size:30px}
th{font-size:30px;text-align:left;padding:18px 12px;color:#fff}
td{padding:15px 12px;border-bottom:3px solid #e8ecf0;font-weight:700;vertical-align:top}
td.k{color:#8794a3;font-weight:500;width:230px}
.kto{margin-top:auto;display:flex;flex-direction:column;gap:16px}
.kto div{font-size:33px;line-height:1.28;padding:20px 28px;border-radius:24px;background:#f3f5f7}
.cta{justify-content:center;align-items:flex-start;color:#fff;background:linear-gradient(135deg,#ef3b4a,#d0192f 50%,#9e0f24)}
.cta .h{font-size:96px;font-weight:900;line-height:1.02;letter-spacing:-2px}
.cta .t{font-size:42px;margin-top:40px;line-height:1.35;opacity:.95}
.cta .url{margin-top:70px;font-size:56px;font-weight:800;background:#fff;color:#d0192f;padding:22px 40px;border-radius:60px}
.cta .z{margin-top:60px;font-size:36px;opacity:.9}
"""
LAB = {'tenis': [('waga','Waga'),('glowka','Główka'),('balans','Balans'),('naciag','Naciąg'),('sztywnosc','Sztywność')],
       'padel': [('waga','Waga'),('ksztalt','Kształt'),('balans','Balans'),('rdzen','Rdzeń'),('powierzchnia','Powierzchnia')],
       'squash': [('waga','Waga'),('glowka','Główka'),('balans','Balans'),('naciag','Naciąg'),('ksztalt','Kształt')]}
def top(s, n):
    return f'<div class="top"><div class="badge" style="background:{KOLOR[s]}">{SPORT[s]}</div><div class="logo"><img src="data:image/svg+xml;base64,{ikona}">Rakietomat</div></div>'
def foot(n): return f'<div class="foot"><span>rakietomat.pl</span><span>{n}/5 →</span></div>'
def slides(i):
    s, ma, mb, hook, sub, werdykt, cta = POSTY[i]
    a, b = g(s, ma), g(s, mb); ka, kb = KTO[i]; col = KOLOR[s]
    h = hook.replace(' vs ', ' <span class="vs">vs</span><br>') if ' vs ' in hook else hook
    out = []
    out.append(f'<div class="s">{top(s,1)}<div class="big">{h}</div><div class="sub">{E(sub)}</div>'
               f'<div class="pair"><div class="card" style="background:{col}"><div class="l">A</div><div class="m">{E(a["marka"]+" "+a["model"])}</div></div>'
               f'<div class="card" style="background:#14202e"><div class="l">B</div><div class="m">{E(b["marka"]+" "+b["model"])}</div></div></div>{foot(1)}</div>')
    for n, (r, lit, c) in enumerate([(a,'A',col),(b,'B','#14202e')], 2):
        rows = ''.join(f'<div class="row"><span>{lab}</span><span>{E(str(r["parametry"][k]))}</span></div>' for k, lab in LAB[s])
        rows += f'<div class="row"><span>Poziom</span><span>{E(poziom(r))}</span></div>'
        gr = f'<div class="gr">Gra nią: <b>{E(gracze(r))}</b></div>' if gracze(r) else ''
        out.append(f'<div class="s">{top(s,n)}<div class="marka"><span class="badge" style="background:{c};font-size:26px;padding:8px 20px;margin-right:18px">{lit}</span>{E(r["marka"])}</div>'
                   f'<div class="model" style="font-size:{92 if len(r["model"])<=16 else 68}px">{E(r["model"])}</div>{gr}<div class="params">{rows}</div>'
                   f'<div class="price"><div><div class="n">cena katalogowa ok.</div><div class="c">{r["cena"]} zł</div></div><div class="n">aktualne ceny w sklepach<br>na rakietomat.pl</div></div>{foot(n)}</div>')
    trs = ''.join(f'<tr><td class="k">{lab}</td><td>{E(str(a["parametry"][k]))}</td><td>{E(str(b["parametry"][k]))}</td></tr>' for k, lab in LAB[s])
    trs += f'<tr><td class="k">Cena ok.</td><td>{a["cena"]} zł</td><td>{b["cena"]} zł</td></tr>'
    out.append(f'<div class="s">{top(s,4)}<div class="big" style="font-size:76px;margin-top:70px">Porównanie</div>'
               f'<table><tr><th></th><th style="background:{col};border-radius:16px 0 0 0">A · {E(a["model"])}</th><th style="background:#14202e;border-radius:0 16px 0 0">B · {E(b["model"])}</th></tr>{trs}</table>'
               f'<div class="kto"><div><b style="color:{col}">Wybierz A,</b> jeśli {E(ka)}.</div><div><b>Wybierz B,</b> jeśli {E(kb)}.</div></div>{foot(4)}</div>')
    out.append(f'<div class="s cta"><div class="h">Gdzie kupić najtaniej?</div><div class="t">Porównujemy ceny {E(a["model"])} i {E(b["model"])} w polskich sklepach.</div>'
               f'<div class="url">rakietomat.pl</div><div class="z">🔖 Zapisz post · 💬 A czy B? Napisz w komentarzu</div></div>')
    return out

if __name__ == '__main__':
    from playwright.sync_api import sync_playwright
    base = sys.argv[1]
    with sync_playwright() as p:
        br = p.chromium.launch(); pg = br.new_page(viewport={'width':1080,'height':1350}, device_scale_factor=1)
        for i in range(14):
            d = f'{base}/dzien-{i+1:02d}-{POSTY[i][0]}'; os.makedirs(d, exist_ok=True)
            for n, body in enumerate(slides(i), 1):
                pg.set_content(f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{body}</body></html>')
                pg.screenshot(path=f'{d}/slajd-{n}.jpg', type='jpeg', quality=92)
        br.close()
