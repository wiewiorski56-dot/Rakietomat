import json,re,unicodedata
sp=json.load(open('/tmp/pilki/raw/sportano.json'))
def slug(t):
  t=unicodedata.normalize('NFKD',t.replace('ł','l').replace('Ł','L')).encode('ascii','ignore').decode().lower()
  return re.sub(r'[^a-z0-9]+','-',t).strip('-')
BR={'HEAD':'HEAD','Wilson':'Wilson','Tretorn':'Tretorn','Tecnifibre':'Tecnifibre','Dunlop':'Dunlop','Babolat':'Babolat','Bullpadel':'Bullpadel','NOX':'NOX','Siux':'Siux','VICTOR':'Victor','Karakal':'Karakal'}
def clean(n,sport):
  n=re.sub(r'^Pi(ł|l)k[ai] (tenisow[ea]|do padla|do squasha)( dziecięce)?( na autografy)?\s*','',n)
  n=re.sub(r'\s+(yellow/red|yellow/orange|yellow red|yellow|green|orange|red|black|white)$','',n.strip())
  n=re.sub(r'\s+(700\d+)$','',n)
  return re.sub(r'\s+',' ',n).strip()
def szt(n):
  m=re.search(r'(\d+)\s*x\s*(\d+)\s*szt',n)
  if m: return int(m.group(1))*int(m.group(2))
  m=re.search(r'(\d+)\s*(szt|pack|pcs|Ball)',n) or re.search(r'\b(\d+)B\b',n)
  if m: return int(m.group(1))
  if 'Single' in n or re.search(r'^Piłka ',n): return 1
  return None
def typ(sport,n,s):
  l=n.lower()
  if sport=='tenis':
    if any(k in l for k in ['stage','starter','tip red','mini','my new ball','orange box','foam']): return 'dzieci'
    if s and s>=12: return 'karton'
    if any(k in l for k in ['team practice','trainer','training','bezciśn','champion one','club pet','head team','premium puszka']): return 'trening'
    return 'mecz'
  if sport=='padel':
    if s and s>=12: return 'karton'
    if 'speed' in l or ' s ' in l+' ' and 'one s' in l or 's+' in l: return 'szybkie'
    return 'standard'
  if s and s>=12: return 'karton'
  if 'double yellow' in l or 'tournament' in l or '2 yellow' in l or 'elite' in l: return 'dwie-zolte'
  if 'yellow' in l or 'competition' in l or 'prime' in l or 'comp ' in l: return 'zolta'
  if 'red' in l or 'progress' in l or 'impro' in l or 'start' in l and 'starter' not in l: return 'czerwona'
  if 'blue' in l or 'intro' in l: return 'niebieska'
  return 'zolta'
modele={}
for x in sp:
  if 'autografy' in x['nazwa'] or not x['dostepny']: continue
  nm=clean(x['nazwa'],x['sport']); s=szt(x['nazwa'])
  mid=slug(nm)
  modele[(x['sport'],mid)]=dict(sport=x['sport'],id=mid,marka=x['marka'],nazwa=nm,szt=s,typ=typ(x['sport'],x['nazwa'],s),zdjecie=x['img'],oferty=[['sportano',x['cena'],x['url']]])
TP='https://tennis-point.pl/products/'
DC='https://www.decathlon.pl/p/'
dop=[ # (sport, id_istniejacego lub None, marka, nazwa, szt, sklep, cena, url)
('tenis','head-tour-4b-4-szt',None,None,None,'tennispoint',35.20,TP+'head-tour-puszka-4-szt-00624601516000'),
('tenis','tecnifibre-x-one-4-szt',None,None,None,'tennispoint',37.10,TP+'tecnifibre-x-one-puszka-4-szt-01221801249000'),
('tenis','dunlop-australian-open-4b-4-szt',None,None,None,'tennispoint',32.60,TP+'dunlop-australian-open-puszka-4-szt-01627501741000'),
('tenis','wilson-team-practice-4b-4-szt',None,None,None,'tennispoint',25.90,TP+'wilson-team-w-practice-puszka-4-szt-00722601545000'),
('tenis','dunlop-atp-championship-4b-4-szt',None,None,None,'decathlon',32.00,DC+'mp/4-ball-can-dunlop-atp-championship/7622b9ba-11de-4073-82b9-cbc1ad023541/c22'),
('tenis',None,'Dunlop','Dunlop Australian Open 3 szt.',3,'tennispoint',25.90,TP+'dunlop-australian-open-puszka-3-szt-01627501740000'),
('tenis',None,'Dunlop','Dunlop Tour Brilliance 3 szt.',3,'tennispoint',35.60,TP+'dunlop-tour-brilliance-puszka-3-szt-01627501751000'),
('tenis',None,'Dunlop','Dunlop Tour Performance 3 szt.',3,'tennispoint',21.20,TP+'dunlop-tour-performance-puszka-3-szt-01627501753000'),
('tenis',None,'Dunlop','Dunlop Fort Tournament 4 szt.',4,'tennispoint',60.20,TP+'dunlop-fort-tournament-puszka-4-szt-01627501748000'),
('tenis',None,'Dunlop','Dunlop ATP 4 szt.',4,'tennispoint',39.90,TP+'dunlop-atp-puszka-4-szt-01627501750000'),
('tenis',None,'Dunlop','Dunlop ATP 3 szt.',3,'tennispoint',28.20,TP+'dunlop-atp-puszka-3-szt-01627501749000'),
('tenis',None,'Wilson','Wilson US Open 4 szt.',4,'tennispoint',29.90,TP+'wilson-us-open-puszka-4-szt-00722601537000'),
('tenis',None,'Slazenger','Slazenger Wimbledon 4 szt.',4,'tennispoint',37.10,TP+'slazenger-wimbledon-puszka-4-szt-p0000005090201'),
('tenis',None,'Tennis-Point','Tennis-Point Premium 4 szt.',4,'tennispoint',27.90,TP+'tennis-point-premium-puszka-4-szt-03122801205000'),
('tenis',None,'Tennis-Point','Tennis-Point Training 72 szt. (bezciśnieniowe)',72,'tennispoint',343.90,TP+'tennis-point-training-opakowanie-72-szt-bezcinieniowy-03123201215000'),
('tenis',None,'Tennis-Point','Tennis-Point Stage 1 12 szt.',12,'tennispoint',76.90,TP+'tennis-point-stage-1-worek-12-szt-03124401252000'),
('padel','babolat-court-3-szt',None,None,None,'tennispoint',25.70,TP+'babolat-court-padel-x3-puszka-3-szt-00925701409000'),
('padel','wilson-padel-3b-3-szt',None,None,None,'tennispoint',22.80,TP+'wilson-padel-x3-ball-puszka-3-szt-00725401650000'),
('padel','wilson-padel-3b-3-szt',None,None,None,'decathlon',23.00,DC+'mp/pilki-do-padla-wilson-padel-3b-3/288dcfff-58e3-490d-92e1-a843dc77fccc/c255'),
('padel','bullpadel-next-pro-3-szt',None,None,None,'tennispoint',25.90,TP+'bullpadel-fip-next-pro-puszka-3-szt-14925800008000'),
('padel','bullpadel-next-pro-3-szt',None,None,None,'decathlon',29.99,DC+'mp/bullpadel-fip-next-pro-yellow-ball-jars/ea379401-e646-4ee0-b1a7-f45aef358d33/c1'),
('padel','wilson-premier-padel-3-szt',None,None,None,'tennispoint',23.80,TP+'wilson-premier-padel-x3-ball-puszka-3-szt-00726601678000'),
('padel','wilson-premier-padel-3-szt',None,None,None,'decathlon',27.49,DC+'pilki-do-padla-cisnieniowe-wilson-premier-padel-3-szt/365147/m8940946'),
('padel','wilson-premier-padel-speed-3b-3-szt',None,None,None,'decathlon',28.99,DC+'mp/pilki-do-padla-wilson-premier-padel-speed-3b-3/f5a9d4c6-6a52-45d6-965b-1ef1359c31b4/c1'),
('padel','bullpadel-premium-pro-3-szt',None,None,None,'decathlon',29.99,DC+'mp/bullpadel-premium-pro-ball-can/f4e0996c-1cf4-4f82-b46e-2e80bac8e59d/c1'),
('padel','dunlop-fort-padel-3pcs',None,None,None,'decathlon',32.00,DC+'mp/pilka-do-padla-dunlop-fort-padel-3-szt/9bf7712a-8624-4631-bb54-04fdf8e0ddee/c22'),
('padel',None,'Kuikma','Kuikma PB Speed 3 szt.',3,'decathlon',29.99,DC+'pilki-do-padla-cisnieniowe-kuikma-pb-speed-puszka-z-3-szt/345162/c165m8788980'),
('padel',None,'Kuikma','Kuikma PB Speed karton 24 × 3 szt.',72,'decathlon',499.99,DC+'pilki-do-padla-cisnieniowe-kuikma-pb-speed-karton-z-24-puszkami-po-3-pilki/347207/m8804645'),
('padel',None,'HEAD','HEAD Padel Pro+ karton 24 × 3 szt.',72,'decathlon',549.99,DC+'pilka-do-padla-cisnieniowa-head-pro-24-puszki-po-3-pilki/356305/m8961090'),
('padel',None,'HEAD','HEAD Padel Pro S+ karton 24 × 3 szt.',72,'decathlon',549.99,DC+'pilka-do-padla-cisnieniowa-head-pro-s-24-puszki-po-3-pilki/356348/m8961091'),
('padel',None,'Bullpadel','Bullpadel Next Pro karton 24 × 3 szt.',72,'decathlon',519.99,DC+'pilki-do-padla-cisnieniowe-bullpadel-next-pro-karton-z-24-puszkami-po-3-pilki/356059/m8891910'),
('padel',None,'Dunlop','Dunlop Pro Padel 3 szt.',3,'decathlon',28.00,DC+'mp/pilki-do-padla-dunlop-pro-padel-3-szt/549952f3-55df-4e85-8910-b5d880aec504/c22'),
('padel',None,'Tretorn','Tretorn Serie+ Padel Tour 3 szt.',3,'decathlon',39.99,DC+'mp/pilki-do-padla-tretorn-serie-padel-tour/02327495-4b7c-4c63-b331-ea97c70928b1/c22'),
('padel',None,'Tecnifibre','Tecnifibre Padel Tour 3 szt.',3,'decathlon',33.00,DC+'mp/pilki-do-padla-tecnifibre-padel-tour-3b/67d2a08d-8459-4296-afcd-c32ef3905f37/c9'),
('padel',None,'Adidas','Adidas Speed RX 3 szt.',3,'tennispoint',23.80,TP+'adidas-speed-rx-puszka-3-szt-00526200005000'),
('padel',None,'Dunlop','Dunlop Match 3 szt.',3,'tennispoint',19.90,TP+'dunlop-match-puszka-3-szt-p0000008180201'),
('padel',None,'HEAD','HEAD Padel Team 3 szt.',3,'tennispoint',20.90,TP+'head-padel-team-puszka-3-szt-00626201543000'),
('padel',None,'HEAD','HEAD Padel One 3 szt.',3,'tennispoint',21.90,TP+'head-padel-one-puszka-3-szt-00626901565000'),
]
for sport,mid,marka,nazwa,s,sk,c,u in dop:
  if mid:
    k=(sport,mid); assert k in modele,k
    modele[k]['oferty'].append([sk,c,u])
  else:
    i=slug(nazwa); modele[(sport,i)]=dict(sport=sport,id=i,marka=marka,nazwa=nazwa,szt=s,typ=typ(sport,nazwa,s),zdjecie=None,oferty=[[sk,c,u]])
def model(n):
  n=re.sub(r'\b\d+\s*x\s*\d+\s*szt\.?','',n); n=re.sub(r'\bkarton 24 × 3 szt\.?','karton',n)
  n=re.sub(r'\b\d+B\b|\b\d+\s*(szt\.?|pack|pcs)|\b\d+-Ball Tube\b|\b2 Ball\b|\bSingle\b|\bBalls\b','',n)
  return re.sub(r'\s+',' ',n).replace('Yelllow','Yellow').replace('Squashball','').replace(' ()','').strip(' .')
modele[('padel','siux-neo-box-24-pack')]['szt']=72
L=list(modele.values())
for m in L: m['model']=re.sub(r'\s+',' ',model(m['nazwa']))
for m in L:
  assert m['szt'],m
  m['oferty'].sort(key=lambda o:o[1])
import collections
print(collections.Counter((m['sport'],m['typ']) for m in L))
print(sum(len(m['oferty'])>1 for m in L),'z 2+ sklepami;',len(L))
out='// AUTOGENEROWANE przez skrypt piłek (wersja startowa 14.12.2026). Ceny odczytane ze sklepów 14.12.2026.\n// oferty: [sklepId, cena zł, adres produktu]. szt = liczba piłek w opakowaniu.\n'
out+="export const DATA_CEN_PILEK = '2026-12-14';\nexport const pilkiDane = [\n"
for m in L: out+='  '+json.dumps(m,ensure_ascii=False)+',\n'
out+='];\n'
open('/home/user/rakietomat/src/data/pilki-dane.js','w').write(out)
