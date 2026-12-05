import os as _os
import sys, html, base64, os, json
sys.path.insert(0,_os.path.dirname(_os.path.abspath(__file__)))
from plan import POSTY, KTO, g, gracze, SPORT, KOLOR
E=html.escape
ikona=base64.b64encode(open(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)),'ikona.svg'),'rb').read()).decode()
CSS="""*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;font-family:Inter,sans-serif;overflow:hidden}
.s{width:1080px;height:1920px;padding:220px 90px 260px;display:flex;flex-direction:column;position:relative;color:#fff;background:linear-gradient(160deg,#ef3b4a,#d0192f 45%,#9e0f24)}
.logo{display:flex;align-items:center;gap:18px;font-weight:800;font-size:40px}.logo img{width:76px;height:76px;border-radius:18px;box-shadow:0 0 0 4px #fff}
.badge{display:inline-block;font-weight:800;font-size:32px;letter-spacing:3px;text-transform:uppercase;padding:14px 30px;border-radius:40px;margin-top:80px;align-self:flex-start;background:#fff}
.h{font-weight:900;font-size:120px;line-height:1;letter-spacing:-3px;margin-top:50px}
.t{font-size:48px;line-height:1.3;margin-top:50px;font-weight:500}
.ab{margin-top:auto;display:flex;flex-direction:column;gap:28px}
.ab div{background:#fff;color:#14202e;border-radius:32px;padding:36px 40px;font-size:46px;font-weight:800}
.ab span{display:inline-block;width:70px;color:#d0192f}
.f{position:absolute;bottom:150px;left:90px;right:90px;font-size:36px;opacity:.9;display:flex;justify-content:space-between}
.ph{background-size:cover;background-position:center}
.ph:before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.55),rgba(0,0,0,.1) 35%,rgba(0,0,0,.75) 70%,rgba(0,0,0,.9))}
.ph>*{position:relative}
.list{margin-top:auto;display:flex;flex-direction:column;gap:22px}
.list div{font-size:40px;line-height:1.25}.list b{font-size:44px}
.cred{position:absolute;bottom:80px;right:90px;font-size:30px;opacity:.85}
"""
def logo(): return f'<div class="logo"><img src="data:image/svg+xml;base64,{ikona}">Rakietomat</div>'
GWIAZDY=[['Agustín Tapia','Arturo Coello','Alejandro Galán'],['Juan Lebrón','Federico Chingotto','Franco Stupaczuk'],
 ['Ariana Sánchez','Paula Josemaría','Delfina Brea'],['Bea González','Gemma Triay','Claudia Fernández'],
 ['Martín Di Nenno','Paquito Navarro','Mike Yanguas'],['Juan Tello','Leandro Augsburger','Tino Libaak'],
 ['Marta Ortega','Sofía Araújo','Alejandra Salazar'],['Jon Sanz','Momo González','Edu Alonso']]
FOTO=['pp-02.jpg','pp-11.jpg','pp-25.jpg','pp-38.jpg','pp-47.jpg','pp-56.jpg','pp-72.jpg','pp-88.jpg']
PDNI=[1,2,4,5,7,8,10,13]
RAK=json.load(open(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)),'rak.json')))
def rak_of(p):
    for r in RAK:
        if r['sport']=='padel' and p in r['gracze']: return f"{r['marka']} {r['model']}"
def stories(i):
    s,ma,mb,hook,sub=POSTY[i][:5]; a,b=g(s,ma),g(s,mb); col=KOLOR[s]
    out={}
    out['rano']=(f'<div class="s">{logo()}<div class="badge" style="color:{col}">{SPORT[s]} · dziś o 18:30</div>'
        f'<div class="h">A czy B?</div><div class="t">{E(sub)}<br><br>Którą wybierasz? Napisz w komentarzu pod dzisiejszym postem 👇</div>'
        f'<div class="ab"><div><span>A</span>{E(a["marka"]+" "+a["model"])}</div><div><span>B</span>{E(b["marka"]+" "+b["model"])}</div></div>'
        f'<div class="f"><span>rakietomat.pl</span><span>link w bio</span></div></div>')
    out['post']=(f'<div class="s">{logo()}<div class="badge" style="color:{col}">Nowy post</div>'
        f'<div class="h">{E(hook)}</div><div class="t">Parametry, porównanie i dla kogo jest każda z nich. Zobacz post na profilu i napisz w komentarzu: A czy B?</div>'
        f'<div class="ab"><div><span>👉</span>Profil @rakietomat</div><div><span>🔖</span>Zapisz na później</div></div>'
        f'<div class="f"><span>rakietomat.pl</span><span>ceny: link w bio</span></div></div>')
    d=i+1
    if d in PDNI:
        k=PDNI.index(d); foto=FOTO[k]
        lst=''.join(f'<div><b>{E(p)}</b><br>{E(rak_of(p) or "")}</div>' for p in GWIAZDY[k])
        out['gwiazdy']=(f'<div class="s ph" style="background-image:url(file:///mnt/project-files/zdjecia/premier-padel/{foto})">{logo()}'
            f'<div class="badge" style="color:#0b63ce">Padel</div><div class="h" style="font-size:100px">Czym grają gwiazdy Premier Padel?</div>'
            f'<div class="list">{lst}<div style="font-size:36px;opacity:.9">Ceny tych rakiet w polskich sklepach: link w bio</div></div>'
            f'<div class="cred">Fot. Premier Padel</div></div>')
    return out
if __name__=='__main__':
    jobs=[]
    for i in range(14):
        slug=f'dzien-{i+1:02d}-{POSTY[i][0]}'
        for k,body in stories(i).items():
            h=f'/tmp/ig/html/rel-{i+1:02d}-{k}.html'
            open(h,'w').write(f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{body}</body></html>')
            jobs.append([h,f'/home/user/rakietomat/public/ig/{slug}/relacja-{k}.jpg'])
    json.dump(jobs,open('/tmp/ig/jobs2.json','w'))
    for p in sum(GWIAZDY,[]): assert rak_of(p), p
