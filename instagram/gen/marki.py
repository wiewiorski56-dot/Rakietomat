import os as _os
import sys, html, base64, json
sys.path.insert(0,_os.path.dirname(_os.path.abspath(__file__)))
from slajdy import CSS as BASECSS
E=html.escape
ikona=base64.b64encode(open(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)),'ikona.svg'),'rb').read()).decode()
D=json.load(open(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)),'marki.json')))
KOL={'tenis':'#9cc31a','padel':'#0b63ce','squash':'#d4570f'}; SP={'tenis':'Tenis','padel':'Padel','squash':'Squash'}
# (slug, kategoria, ciekawostka, żart)
MARKI=[
 ('babolat','tenis','Najstarsza marka rakietowa na świecie: Babolat powstał w 1875 roku w Lyonie i zaczynał od naciągów z naturalnych jelit.','150 lat w branży, a dalej ktoś mówi: „to tylko rakieta” 😅'),
 ('nox','padel','Nox to marka Agustína Tapii, numeru 1 na świecie. Seria AT10 nosi jego inicjały i numer.','Jeśli przegrywasz z kimś z AT10, zawsze możesz powiedzieć, że to wina rakiety 😉'),
 ('tecnifibre','squash','Tecnifibre zaczynał od produkcji naciągów. Dziś jego rakietami grają liderzy obu rankingów squasha: Mostafa Asal i Nouran Gohar.','Najpierw naciągi, potem rakiety, a na koniec numer 1 na świecie. Dobry plan 💪'),
 ('wilson','tenis','Wilson Blade to najczęściej używana rama w czołówce ATP. Gra nią m.in. Hubert Hurkacz i Aryna Sabalenka.','Wilson robi też piłki do NBA i NFL. Zawsze to jakaś alternatywa, gdy forhend nie siedzi 🏀'),
 ('yonex','tenis','Yonex powstał w Japonii w 1946 roku i zaczynał od drewnianych pływaków do sieci rybackich.','Od sieci rybackich do siatki na korcie. Z siecią mają po prostu po drodze 🎣'),
 ('bullpadel','padel','Bullpadel to marka, którą gra najwięcej zawodników i zawodniczek z czołówki Premier Padel.','Szukasz rakiety jak u zawodowców? Statystycznie trafisz na Bullpadela 🎯'),
 ('harrow','squash','Harrow to amerykańska marka ceniona przez graczy, którzy grają na kontrolę i precyzję.','Squash: jedyny sport, w którym ściana zawsze odbija i nigdy się nie myli 🧱'),
 ('head','tenis','Head robi rakiety do wszystkich trzech sportów. Grają nimi Jannik Sinner w tenisie, Arturo Coello w padlu i Paul Coll w squashu.','Jedna marka, trzy sporty. Idealna, jeśli nie umiesz się zdecydować 🤷'),
 ('dunlop','tenis','Dunlop robi rakiety do tenisa i squasha. W squashu seria CX to wybór Diego Elíasa.','Brytyjska marka, więc rakieta grzecznie przeprasza po każdym autowym uderzeniu 🇬🇧'),
 ('adidas','padel','Adidas Metalbone to rakieta Alejandro Galána, z odważnikami, którymi można zmienić wagę rakiety.','Rakieta z regulacją wagi: można dociążyć rakietę, ale wymówek niestety nie 😅'),
 ('eye','squash','Eye Rackets to duńska marka. Rakiety X.Lite nie mają tradycyjnych przelotek na naciąg.','Duńczycy: najpierw klocki, potem design, teraz rakiety do squasha 🇩🇰'),
 ('siux','padel','Siux to hiszpańska marka twardych, mocnych rakiet. Grają nią Franco Stupaczuk i Leandro Augsburger.','Siux: dla tych, którzy smeczują tak, że piłka wraca dopiero po przerwie 🚀'),
]
CSS=BASECSS+"""
.chips{display:flex;gap:16px;margin-top:40px}.chip{font-size:30px;font-weight:800;color:#fff;padding:12px 26px;border-radius:30px}
.brand{font-weight:900;font-size:150px;line-height:.95;letter-spacing:-4px;margin-top:40px}
.kicker{font-size:36px;font-weight:700;color:#d0192f;margin-top:110px;letter-spacing:2px;text-transform:uppercase}
.ser{margin-top:30px;display:flex;flex-direction:column;gap:14px}
.ser div{font-size:38px;padding:20px 30px;border-radius:22px;background:#f3f5f7;font-weight:700}
.ser small{display:block;font-size:28px;font-weight:500;color:#4a5868;margin-top:4px}
.fact{font-size:52px;line-height:1.3;font-weight:700;margin-top:60px}
.joke{margin-top:auto;font-size:40px;line-height:1.35;padding:34px;border-radius:28px;background:#fff4f5;color:#9e0f24}
"""
def top(lbl,col): return f'<div class="top"><div class="badge" style="background:{col}">{lbl}</div><div class="logo"><img src="data:image/svg+xml;base64,{ikona}">Rakietomat</div></div>'
def foot(n,t): return f'<div class="foot"><span>rakietomat.pl</span><span>{n}/{t} →</span></div>'
def info(slug):
    out={}
    for s in ['tenis','padel','squash']:
        m=[x for x in D['marki'][s] if x['slug']==slug]
        rs=[r for r in D['rak'] if r['sport']==s and r['marka']==slug]
        if not rs: continue
        ser={}
        for r in rs: ser.setdefault(r['seria'],[]).append(r)
        out[s]={'m':m[0],'ser':ser,'min':min(r['cena'] for r in rs),'max':max(r['cena'] for r in rs),'n':len(rs)}
    return out
POZ=['','start','kilka miesięcy','średni','zaawansowany','turniejowy']
def slides(k):
    slug,kat,fact,joke=MARKI[k]; inf=info(slug); m=next(iter(inf.values()))['m']; nazwa=m['nazwa']
    tot=2+len(inf)+1; out=[]
    chips=''.join(f'<span class="chip" style="background:{KOL[s]}">{SP[s]}</span>' for s in inf)
    out.append(f'<div class="s">{top("Poznaj markę",KOL[kat])}<div class="kicker">Marka {k+1}/12 · {E(m["kraj"])}</div><div class="brand">{E(nazwa)}</div>'
      f'<div class="chips">{chips}</div><div class="sub" style="margin-top:50px">{E(m["opis"])}</div><div style="margin-top:auto"></div>{foot(1,tot)}</div>')
    n=2
    for s,x in inf.items():
        items=''
        for ser,rs in list(x['ser'].items())[:4]:
            gr=[g for r in rs for g in r['gracze']][:2]
            a_=min(r['poziom'][0] for r in rs); b_=max(r['poziom'][1] for r in rs); lv=POZ[a_] if a_==b_ else f'{POZ[a_]} – {POZ[b_]}'
            items+=f'<div>{E(ser)}<small>{"Gra: "+E(", ".join(gr))+"<br>" if gr else ""}poziom: {lv}</small></div>'
        out.append(f'<div class="s">{top(SP[s],KOL[s])}<div class="kicker" style="color:{KOL[s]};margin-top:70px">{E(nazwa)} do {"tenisa" if s=="tenis" else "padla" if s=="padel" else "squasha"}</div>'
          f'<div class="model" style="font-size:72px">Serie rakiet</div><div class="ser">{items}</div>'
          f'<div class="price" style="margin-top:auto"><div><div class="n">ceny w naszej bazie</div><div class="c" style="font-size:60px">{x["min"]}–{x["max"]} zł</div></div><div class="n">{x["n"]} modeli na<br>rakietomat.pl</div></div>{foot(n,tot)}</div>')
        n+=1
    out.append(f'<div class="s">{top("Ciekawostka","#14202e")}<div class="fact">{E(fact)}</div><div class="joke">{E(joke)}</div>{foot(n,tot)}</div>')
    s0=next(iter(inf))
    out.append(f'<div class="s cta"><div class="h">Którą markę wybierasz?</div><div class="t">Wszystkie rakiety {E(nazwa)} z parametrami i cenami w polskich sklepach znajdziesz na stronie.</div>'
      f'<div class="url">rakietomat.pl</div><div class="z">💬 Grasz {E(nazwa)}? Napisz w komentarzu, jakim modelem</div></div>')
    return out
def caption(k):
    slug,kat,fact,joke=MARKI[k]; inf=info(slug); m=next(iter(inf.values()))['m']; nazwa=m['nazwa']
    lines=[]
    for s,x in inf.items():
        lines.append(f"{ {'tenis':'🎾','padel':'🟦','squash':'🟧'}[s]} {SP[s]}: {', '.join(list(x['ser'])[:5])}")
    tags={'tenis':'#tenis #tenisziemny #tenispolska','padel':'#padel #padelpolska','squash':'#squash #squashpolska'}
    ht=' '.join(['#rakietomat',f'#{slug}']+[tags[s] for s in inf])
    return (f"Poznaj markę: {nazwa.upper()} ({m['kraj']}) 👀\n\n{m['opis']}\n\n"+'\n'.join(lines)+
            f"\n\n💡 {fact}\n\n{joke}\n\nWszystkie modele {nazwa} z cenami w polskich sklepach: link w bio → rakietomat.pl\n\nGrasz {nazwa}? Napisz w komentarzu, jakim modelem 👇\n\n{ht}")
if __name__=='__main__':
    import os
    jobs=[]
    for k in range(12):
        slug=MARKI[k][0]; d=f'/home/user/rakietomat/public/ig/marka-{k+1:02d}-{slug}'; os.makedirs(d,exist_ok=True)
        for n,b in enumerate(slides(k),1):
            h=f'/tmp/ig/html/m{k+1:02d}-{n}.html'; open(h,'w').write(f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{b}</body></html>'); jobs.append([h,f'{d}/slajd-{n}.jpg'])
        open(f'/tmp/ig/opis-marka-{k+1:02d}.txt','w').write(caption(k))
    json.dump(jobs,open('/tmp/ig/jobs3.json','w'))
