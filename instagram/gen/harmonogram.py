import sys, os, json, datetime
GEN=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,GEN)
from plan import POSTY, caption as cap_por
from marki import MARKI, caption as cap_marka
U='https://rakietomat.pl/ig'
RD=[('tenis','EZONE 98'),('padel','Hack 04 Hybrid'),('squash','Carboflex 125 X-Top'),('tenis','Pro Staff 97 v14'),('padel','Electra ST5 Pro'),('squash','Sonic Core Pro 130'),
    ('tenis','VCORE 98'),('padel','ML10 Pro Cup Luxury'),('squash','Speed 120'),('tenis','Boom MP'),('padel','Air Viper'),('squash','Suprem 125'),('tenis','T-Fight 305 Isoflex'),('padel','Speed Motion')]
d0=datetime.date(2026,12,7); H=[]
def add(d,godz,typ,**kw): H.append(dict(data=d.isoformat(),godzina=godz,typ=typ,status='czeka na akceptację',**kw))
for dz in range(3):
    d=d0+datetime.timedelta(days=dz)
    add(d,'09:00','relacja',obraz=f'{U}/marki-dzien-{dz+1}/relacja-rano.jpg')
    for i,g in enumerate(['11:00','14:00','17:00','20:00']):
        k=dz*4+i; slug=f'marka-{k+1:02d}-{MARKI[k][0]}'
        n=len([f for f in os.listdir(f'{sys.argv[1]}/{slug}') if f.startswith('slajd')])
        add(d,g,'karuzela',temat='Poznaj markę: '+cap_marka(k).split(':',1)[1].split('(')[0].strip().title(),obrazy=[f'{U}/{slug}/slajd-{j}.jpg' for j in range(1,n+1)],opis=cap_marka(k))
    add(d,'21:00','relacja',obraz=f'{U}/marki-dzien-{dz+1}/relacja-wieczor.jpg')
for i in range(14):
    d=d0+datetime.timedelta(days=3+i); slug=f'dzien-{i+1:02d}-{POSTY[i][0]}'
    add(d,'09:00','relacja',obraz=f'{U}/{slug}/relacja-rano.jpg')
    add(d,'11:00','rakieta_dnia',sport=RD[i][0],model=RD[i][1],uwaga='Ceny sprawdzić tego dnia rano; wyrenderować instagram/gen/rakieta_dnia.py; najtaniej tylko gdy min. 2 sklepy.')
    add(d,'18:30','karuzela',temat=POSTY[i][3],obrazy=[f'{U}/{slug}/slajd-{j}.jpg' for j in range(1,6)],opis=cap_por(i))
    ev='relacja-gwiazdy' if os.path.exists(f'{sys.argv[1]}/{slug}/relacja-gwiazdy.jpg') else 'relacja-post'
    add(d,'21:00','relacja',obraz=f'{U}/{slug}/{ev}.jpg')
json.dump(H,open(sys.argv[2],'w'),ensure_ascii=False,indent=1)
print(len(H))
