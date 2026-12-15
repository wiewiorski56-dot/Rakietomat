import os as _os
"""Rakieta dnia: python3 rakieta_dnia.py <wejscie.json> <katalog_wyjscia>
wejscie.json: {"sport":"tenis","model":"EZONE 98","data":"10.12","ceny":[{"sklep":"Sportano","ig":"@...","cena":1099,"url":"..."}], "zdjecie": null}
Wariant partnerski (Michał 15.12: więcej Oxdoga z Labandeja.pl i rakiet z Forehand.pl): dodaj
"partner": {"sklep":"Forehand.pl","ig":"@forehand_pl","kod":"RAKIETOMAT","procent":5}  (Labandeja: bez kodu – Oxdog ma politykę cen)
oraz "ceny" = JEDNA pozycja tego sklepu (bez innych sklepów – partnerów nie zestawiamy z innymi), "foto" = URL zdjęcia produktu (opcjonalnie).
Grafika dostaje napis „Reklama”, opis zaczyna się od #reklama."""
import sys, os, html, base64, json
GEN=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,GEN)
from plan import g, gracze, poziom, SPORT, KOLOR
from slajdy import CSS as BASECSS, LAB
E=html.escape
ikona=base64.b64encode(open(f'{GEN}/ikona.svg','rb').read()).decode()
CSS=BASECSS+"""
.hero{color:#fff;background:#14202e;background-size:cover;background-position:center}
.hero:before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.05) 35%,rgba(0,0,0,.85))}
.hero>*{position:relative}.hero .logo{color:#fff}
.rd{font-size:40px;font-weight:800;letter-spacing:3px;text-transform:uppercase;margin-top:auto}
.shop{display:flex;justify-content:space-between;align-items:center;padding:26px 30px;border-radius:24px;background:#f3f5f7;font-size:40px;font-weight:700;margin-top:16px}
.shop.best{background:#14202e;color:#fff}.shop .tag{font-size:24px;font-weight:800;background:#d0192f;color:#fff;padding:8px 16px;border-radius:20px;margin-left:16px}
.note{font-size:28px;color:#8794a3;margin-top:24px}
.cred{position:absolute;bottom:40px;right:80px;font-size:26px;opacity:.85}
.prod{position:absolute;right:60px;top:170px;height:600px;width:480px;display:flex;align-items:center;justify-content:center;background:#fff;border-radius:36px;padding:30px;box-shadow:0 30px 60px rgba(0,0,0,.35)}
.prod img{max-height:100%;max-width:100%;object-fit:contain;}
.rek{display:inline-block;font-size:24px;font-weight:800;letter-spacing:2px;text-transform:uppercase;background:#fff;color:#14202e;padding:8px 16px;border-radius:12px;margin-top:20px}
.kodbox{margin-top:22px;padding:28px 30px;border-radius:24px;border:4px dashed #d0192f;background:#fff6f7;font-size:38px;font-weight:800;display:flex;justify-content:space-between;align-items:center}
.plus{margin-top:40px;font-size:34px;line-height:1.5}.plus b{display:block;font-size:40px;margin-bottom:10px}
.kodbox small{display:block;font-size:26px;font-weight:600;color:#5b6573;margin-top:6px}
"""
def zl(x):
    x=round(float(x),2)
    s=(f"{x:,.2f}" if x!=int(x) else f"{int(x):,}").replace(","," ").replace(".",",")
    return s+" zł"
def top(lbl,col,dark=False):
    return f'<div class="top"><div class="badge" style="background:{col}">{lbl}</div><div class="logo"><img src="data:image/svg+xml;base64,{ikona}">Rakietomat</div></div>'
def foot(n): return f'<div class="foot"><span>rakietomat.pl</span><span>{n}/3 →</span></div>'
def slides(w):
    r=g(w['sport'],w['model']); s=w['sport']; col=KOLOR[s]; ceny=sorted(w['ceny'],key=lambda c:c['cena'])
    bg=f'background-image:url(file://{w["zdjecie"]})' if w.get('zdjecie') else f'background:linear-gradient(160deg,{col},#14202e 70%)'
    gr=f'<div class="gr" style="color:#fff">Gra nią: <b style="color:#fff">{E(gracze(r))}</b></div>' if gracze(r) else ''
    cred='<div class="cred">Fot. Premier Padel</div>' if w.get('zdjecie') else ''
    pa=w.get('partner')
    if pa: return slides_partner(w,r,s,col,pa)
    out=[f'<div class="s hero" style="{bg}">{top(SPORT[s],col)}<div class="rd">Rakieta dnia</div><div class="marka" style="color:#fff;margin-top:10px">{E(r["marka"])}</div>'
         f'<div class="model" style="font-size:{92 if len(r["model"])<=16 else 70}px">{E(r["model"])}</div>{gr}'
         f'<div class="foot" style="color:#fff"><span>Gdzie najtaniej? Przesuń →</span><span>1/3</span></div>{cred}</div>']
    rows=''.join(f'<div class="shop{" best" if i==0 else ""}"><span>{E(c["sklep"])}{"<span class=tag>NAJTANIEJ</span>" if i==0 and len(ceny)>1 else ""}</span><span>{c["cena"]} zł</span></div>' for i,c in enumerate(ceny))
    out.append(f'<div class="s">{top("Ceny dziś",col)}<div class="model" style="font-size:72px;margin-top:70px">Porównanie cen</div>'
               f'<div class="sub" style="font-size:34px;margin-top:16px">{E(r["marka"]+" "+r["model"])}</div><div style="margin-top:30px">{rows}</div>'
               f'<div class="note">Ceny sprawdzone {E(w["data"])} rano w sklepach internetowych. Mogą się zmienić.</div>'
               f'<div style="margin-top:auto"></div>{foot(2)}</div>')
    rows2=''.join(f'<div class="row"><span>{lab}</span><span>{E(str(r["parametry"][k]))}</span></div>' for k,lab in LAB[s])+f'<div class="row"><span>Poziom</span><span>{E(poziom(r))}</span></div>'
    out.append(f'<div class="s">{top(SPORT[s],col)}<div class="model" style="font-size:72px;margin-top:70px">Parametry</div><div class="params">{rows2}</div>'
               f'<div class="kto" style="margin-top:auto"><div>{E(r["opis"] or "")}</div></div>'
               f'<div class="foot"><span>Więcej sklepów i podobne rakiety: rakietomat.pl</span><span>3/3</span></div></div>')
    return out
def slides_partner(w,r,s,col,pa):
    c=w['ceny'][0]
    foto=f'<div class="prod"><img src="{E(w["foto"])}"></div>' if w.get('foto') else ''
    gr=f'<div class="gr" style="color:#fff">Gra nią: <b style="color:#fff">{E(gracze(r))}</b></div>' if gracze(r) else ''
    bg=f'background:linear-gradient(160deg,{col},#14202e 70%)'
    out=[f'<div class="s hero" style="{bg}">{top(SPORT[s],col)}{foto}<div class="rd">Rakieta dnia</div><div class="marka" style="color:#fff;margin-top:10px">{E(r["marka"])}</div>'
         f'<div class="model" style="font-size:{92 if len(r["model"])<=16 else 70}px">{E(r["model"])}</div>{gr}'
         f'<div><span class="rek">Reklama · {E(pa["sklep"])}</span></div>'
         f'<div class="foot" style="color:#fff"><span>Gdzie kupić? Przesuń →</span><span>1/3</span></div></div>']
    kod=''
    if pa.get('kod'):
        kod=(f'<div class="kodbox"><span>Z kodem {E(pa["kod"])}<small>−{pa["procent"]}% na cały sklep, łączy się z promocjami</small></span>'
             f'<span>{zl(c["cena"]*(100-pa["procent"])/100)}</span></div>')
    plusy=('<div class="plus"><b>Dlaczego ta rakieta</b>'+''.join(f'✓ {E(x)}<br>' for x in (r.get('plusy') or [])[:3])+'</div>') if r.get('plusy') else ''
    out.append(f'<div class="s">{top("Sklep partnerski",col)}<div class="model" style="font-size:72px;margin-top:70px">Gdzie kupić</div>'
               f'<div class="sub" style="font-size:34px;margin-top:16px">{E(r["marka"]+" "+r["model"])}</div>'
               f'<div style="margin-top:30px"><div class="shop best"><span>{E(pa["sklep"])}<span class=tag>PARTNER</span></span><span>{zl(c["cena"])}</span></div>{kod}</div>'
               f'<div class="note">Cena sprawdzona {E(w["data"])} rano w sklepie {E(pa["sklep"])}. Może się zmienić. Reklama: współpraca Rakietomatu ze sklepem.</div>'
               f'{plusy}<div style="margin-top:auto"></div>{foot(2)}</div>')
    rows2=''.join(f'<div class="row"><span>{lab}</span><span>{E(str(r["parametry"][k]))}</span></div>' for k,lab in LAB[s])+f'<div class="row"><span>Poziom</span><span>{E(poziom(r))}</span></div>'
    out.append(f'<div class="s">{top(SPORT[s],col)}<div class="model" style="font-size:72px;margin-top:70px">Parametry</div><div class="params">{rows2}</div>'
               f'<div class="kto" style="margin-top:auto"><div>{E(r["opis"] or "")}</div></div>'
               f'<div class="foot"><span>Parametry i opinie: rakietomat.pl</span><span>3/3</span></div></div>')
    return out
def caption_partner(w,r,s,pa):
    from plan import HASH
    c=w['ceny'][0]; em={'tenis':'🎾','padel':'🟦','squash':'🟧'}[s]
    gr=f" Gra nią {gracze(r)}." if gracze(r) else ''
    ig=' '+pa['ig'] if pa.get('ig') else ''
    if pa.get('kod'):
        cena=(f"Kupisz ją w naszym sklepie partnerskim {pa['sklep']}{ig}: {zl(c['cena'])}, a z kodem {pa['kod']} tylko {zl(c['cena']*(100-pa['procent'])/100)} "
              f"(−{pa['procent']}%, kod działa na cały sklep i łączy się z promocjami).")
    else:
        cena=f"Kupisz ją w naszym sklepie partnerskim {pa['sklep']}{ig}: {zl(c['cena'])}."
    plusy=('Dlaczego ta rakieta:\n'+'\n'.join('✓ '+x for x in (r.get('plusy') or [])[:3])+'\n\n') if r.get('plusy') else ''
    tag=' #oxdog #oxdogpadel' if r['marka'].lower()=='oxdog' else ''
    return (f"#reklama | {em} Rakieta dnia: {r['marka']} {r['model']}.{gr}\n\n{cena}\nCena sprawdzona {w['data']} rano, może się zmienić.\n\n"
            f"{plusy}Parametry, opinie i podobne rakiety: link w bio → rakietomat.pl\n\n"
            f"Gracie nią? Jak wrażenia? 👇\n\n{HASH[s]}{tag}")
def caption(w):
    if w.get('partner'):
        r=g(w['sport'],w['model']); return caption_partner(w,r,w['sport'],w['partner'])
    r=g(w['sport'],w['model']); s=w['sport']; ceny=sorted(w['ceny'],key=lambda c:c['cena']); b=ceny[0]
    from plan import HASH
    em={'tenis':'🎾','padel':'🟦','squash':'🟧'}[s]
    gr=f" Gra nią {gracze(r)}." if gracze(r) else ''
    lst='\n'.join(f"• {c['sklep']}{' '+c['ig'] if c.get('ig') else ''}: {c['cena']} zł" for c in ceny)
    naj=(f"Najtaniej dziś: {b['sklep']}{' '+b['ig'] if b.get('ig') else ''}, {b['cena']} zł.\n\n" if len(ceny)>1 else '')
    return (f"{em} Rakieta dnia: {r['marka']} {r['model']}.{gr}\n\n{naj}Ceny sprawdzone {w['data']} rano:\n{lst}\n\n"
            f"Ceny mogą się zmienić w ciągu dnia. Więcej sklepów i parametry: link w bio → rakietomat.pl\n\n"
            f"Gracie nią? Jak wrażenia? 👇\n\n{HASH[s]}")
if __name__=='__main__':
    w=json.load(open(sys.argv[1])); outd=sys.argv[2]; os.makedirs(outd,exist_ok=True)
    jobs=[]
    for n,b in enumerate(slides(w),1):
        h=f'{outd}/_s{n}.html'; open(h,'w').write(f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{b}</body></html>'); jobs.append([h,f'{outd}/slajd-{n}.jpg'])
    json.dump(jobs,open(f'{outd}/_jobs.json','w'))
    open(f'{outd}/opis.txt','w').write(caption(w))
