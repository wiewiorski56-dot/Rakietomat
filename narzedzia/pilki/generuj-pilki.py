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

DOP2_DOP=[
  ('tenis','wilson-us-open-4-szt',None,None,None,'decathlon',29.99,'https://www.decathlon.pl/p/'+'pilki-tenisowe-wilson-us-open-4-sztuki-speed/X8013805/c22m8013805'),
  ('tenis','wilson-roland-garros-all-court-4b-4-szt',None,None,None,'decathlon',39.99,'https://www.decathlon.pl/p/'+'pilki-tenisowe-wilson-roland-garros-all-court-4-sztuki-speed/X8585817/m8585817'),
  ('tenis','wilson-roland-garros-clay-court-4b-4-szt',None,None,None,'decathlon',34.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-wilson-roland-garros-clay-4-sztuki-control/X8585816/m8585816'),
  ('tenis','head-pro-4b-4-szt',None,None,None,'decathlon',34.99,'https://www.decathlon.pl/p/'+'pilki-tenisowe-head-pro-4-sztuki-uniwersalne/X8210747/c22m8210747'),
  ('tenis','head-tour-4b-4-szt',None,None,None,'decathlon',39.99,'https://www.decathlon.pl/p/'+'pilki-tenisowe-head-tour-4-sztuki-uniwersalne/X8567864/m8567864'),
  ('tenis','dunlop-australian-open-4b-4-szt',None,None,None,'decathlon',34.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-australian-open-4-uniwersalna/X8825970/m8825970'),
  ('tenis','tecnifibre-court-4-szt',None,None,None,'decathlon',34.99,'https://www.decathlon.pl/p/'+'pilki-tenisowe-tecnifibre-court-4szt/X8925150/m8925150'),
  ('tenis','babolat-team-all-court-4-szt',None,None,None,'decathlon',34.99,'https://www.decathlon.pl/p/'+'pilki-tenisowe-babolat-team-all-court-4-sztuki-speed/X8585815/m8585815'),
  ('tenis','babolat-team-4-szt',None,None,None,'decathlon',34.99,'https://www.decathlon.pl/p/'+'pilki-do-tenisa-babolat-team-4-sztuki-uniwersalne/X6054107/c142m6054107'),
  ('tenis','dunlop-fort-all-court-ts-4b-2025',None,None,None,'decathlon',39.99,'https://www.decathlon.pl/p/'+'pilki-tenisowe-dunlop-fort-all-court-4-sztuki-control/X8571238/c142m8571238'),
  ('tenis','wilson-triniti-4b-4-szt',None,None,None,'decathlon',39.0,'https://www.decathlon.pl/p/'+'mp/pilki-tenisowe-triniti-zestaw-4-sztuk-jeden-rozmiar/26fd919b-7da7-4209-bb50-1ae94454610e/c22'),
  ('tenis','head-team-4b-4-szt',None,None,None,'decathlon',23.79,'https://www.decathlon.pl/p/'+'mp/pilki-tenisowe-head-team-x-4-szt/aba84bca-d9bb-4b2c-9221-3c552ede51cf/c22'),
  ('tenis','head-stage-2-3-szt',None,None,None,'decathlon',24.0,'https://www.decathlon.pl/p/'+'mp/pilki-tenisowe-dla-dzieci-metodyczne-head-stage-2-orange-3-szt/f0a3af2d-d214-447d-82d9-d4a3a009582d/c20'),
  ('tenis','head-stage-1-3-szt',None,None,None,'decathlon',24.0,'https://www.decathlon.pl/p/'+'mp/pilki-tenisowe-dla-dzieci-metodyczne-head-stage-1-green-3-szt/a590cd2d-e20d-4d58-8f28-5c3f2eb25ef3/c9'),
  ('tenis','tecnifibre-x-one-4-szt',None,None,None,'decathlon',39.99,'https://www.decathlon.pl/p/'+'pilki-tenisowe-tecnifibre-x-one-4-sztuki-uniwersalne/X8210748/c142m8210748'),
  ('tenis','tecnifibre-my-new-ball-3-szt',None,None,None,'decathlon',34.99,'https://www.decathlon.pl/p/'+'mp/pilki-juniorskie-tecnifibre-my-new-ball/872c988d-52c4-4ed6-8788-ab60007f169b/c9c14'),
  ('tenis','head-championship-4b-4-szt',None,None,None,'decathlon',28.55,'https://www.decathlon.pl/p/'+'mp/pilki-tenisowe-head-championship-4-szt/f48ce8b1-f4ef-4d7e-8fd2-cd323cc5a0b8/c22'),
  ('tenis','wilson-roland-garros-all-court-3b-3-szt',None,None,None,'decathlon',29.99,'https://www.decathlon.pl/p/'+'mp/pilki-tenisowe-wilson-roland-garros-all-court-3-szt/6362b16e-ca47-4113-9a8e-ea7d6c4e852e/c22'),
  ('tenis','slazenger-wimbledon-4-szt',None,None,None,'decathlon',44.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-dunlop-slazenger-wimbledon-all-court-x4/364814/c22m8940188'),
  ('tenis','tecnifibre-club-pet-4-szt',None,None,None,'decathlon',37.99,'https://www.decathlon.pl/p/'+'mp/4-ball-can-tecnifibre-tecnifibre-club-pet/1cedb390-df39-4945-be7e-360179be32c4/c22c14'),
  ('tenis','wilson-starter-orange-3b-3-szt',None,None,None,'decathlon',27.0,'https://www.decathlon.pl/p/'+'mp/pilki-tenisowe-dla-dzieci-wilson-starter-orange-3-szt/798250b7-6535-4c07-8127-9f0845efaaf8/c22'),
  ('tenis','wilson-team-practice-4b-4-szt',None,None,None,'decathlon',35.0,'https://www.decathlon.pl/p/'+'mp/pilki-tenisowe-wilson-team-practice-4b/67ae5490-38d9-4442-bc08-4461c954db7c/c9'),
  ('tenis','babolat-team-72-szt',None,None,None,'decathlon',929.99,'https://www.decathlon.pl/p/'+'mp/pilki-tenisowe-babolat-team-72-szt-yellow/a2cbeeb2-abaf-46a0-957d-a904fa6618e3/c22'),
  ('tenis','babolat-gold-all-court-4-szt',None,None,None,'decathlon',37.0,'https://www.decathlon.pl/p/'+'mp/pilki-tenisowe-babolat-gold-all-court-puszka-4-szt/a5cb94e0-6d96-4174-a1bf-89e967ecc106/c22'),
  ('tenis','dunlop-fort-clay-court-4b-2025',None,None,None,'decathlon',41.99,'https://www.decathlon.pl/p/'+'mp/pilki-do-tenisa-dunlop-fort-clay-4-szt/741503b7-10cd-46bf-8895-7678d7c9688c/c22'),
]
DOP2_NOWE=[
  ('tenis','Artengo','Artengo TB160 3 szt. (żółte)',3,'decathlon',19.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-artengo-tb160-3-sztuki/327414/m8600512','trening'),
  ('tenis','Artengo','Artengo TB160 karton 60 szt.',60,'decathlon',269.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-artengo-tb160-x60/343573/m8771793','karton'),
  ('tenis','Artengo','Artengo Training Club karton 60 szt. (bezciśnieniowe)',60,'decathlon',339.99,'https://www.decathlon.pl/p/'+'pilka-to-tenisa-bezcisnieniowa-na-treningi-artengo-training-club-karton-60-sztuk/344548/m8785491','karton'),
  ('tenis','Artengo','Artengo TB120 3 szt. (zielona kropka)',3,'decathlon',19.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-artengo-tb120-x3-sztuki/325846/m8590424','dzieci'),
  ('tenis','Artengo','Artengo TB120 60 szt. (zielona kropka)',60,'decathlon',299.99,'https://www.decathlon.pl/p/'+'pilka-do-tenisa-artengo-tb120-60-zielona-kropka/343528/m8771792','dzieci'),
  ('tenis','Artengo','Artengo TB110 3 szt. (pomarańczowe)',3,'decathlon',19.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-artengo-tb110-3-sztuki/325854/m8588569','dzieci'),
  ('tenis','Artengo','Artengo TB110 60 szt. (pomarańczowe)',60,'decathlon',299.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-artengo-tb110-x60/343563/m8771787','dzieci'),
  ('tenis','Artengo','Artengo TB100 3 szt. (czerwone)',3,'decathlon',19.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-artengo-tb100-3-sztuki/325864/m8588568','dzieci'),
  ('tenis','Artengo','Artengo TB100 36 szt. (czerwone)',36,'decathlon',199.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-artengo-tb100-36/343581/m8771786','dzieci'),
  ('tenis','Kuikma','Kuikma All Court 4 szt.',4,'decathlon',29.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-uniwersalna-kuikma-all-court-1-puszka-x-4-pilki/341516/c263m8751046','mecz'),
  ('tenis','Kuikma','Kuikma All Court Pro 3 szt.',3,'decathlon',24.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-uniwersalna-kuikma-all-court-pro-1-puszka-x-3-pilki/346335/m8800131','mecz'),
  ('tenis','Kuikma','Kuikma All Court Pro 4 szt.',4,'decathlon',34.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-uniwersalna-kuikma-all-court-pro-1-puszka-x4-pilki/333423/m8646329','mecz'),
  ('tenis','Kuikma','Kuikma All Court Pro 2 × 4 szt.',8,'decathlon',59.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-uniwersalna-kuikma-all-court-pro-2-puszki-po-4-pilki/346228/m8800130','mecz'),
  ('tenis','Kuikma','Kuikma Control Pro 4 szt.',4,'decathlon',34.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-kuikma-control-pro-4-sztuki/341501/c22m8750882','mecz'),
  ('tenis','Kuikma','Kuikma Speed Pro karton 18 × 4 szt.',72,'decathlon',499.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-dynamiczna-kuikma-speed-pro-18-puszek-po-4-pilki/304980/c22m8525460','karton'),
  ('tenis','Kuikma','Kuikma TB Training 1 szt. (dla początkujących)',1,'decathlon',6.49,'https://www.decathlon.pl/p/'+'pilka-tenisowa-kuikma-tb-training-poczatkujacy/386778/c22m9031017','trening'),
  ('tenis','Dunlop','Dunlop ATP Tour karton 18 × 4 szt.',72,'decathlon',569.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-dunlop-atp-tour-karton-z-18-puszkami-po-4-pilki/394840/c22m9078228','karton'),
  ('tenis','HEAD','HEAD Tour XT 2 × 4 szt.',8,'decathlon',59.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-head-tour-xt-dwupak-kontrola-2-puszki-po-4-pilki/385731/m9028017','mecz'),
  ('tenis','HEAD','HEAD Tour 2 × 4 szt.',8,'decathlon',54.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-head-tour-2-puszki-po-4-sztuki-uniwersalne/X8330348/c142m8330348','mecz'),
  ('tenis','Tecnifibre','Tecnifibre X-One 2 × 4 szt.',8,'decathlon',69.99,'https://www.decathlon.pl/p/'+'pilka-tenisowa-tecnifibre-x-one-2-puszki-po-4-pilki/X8762204/c22m8762204','mecz'),
  ('tenis','Dunlop','Dunlop Fort All Court 2 × 4 szt.',8,'decathlon',69.99,'https://www.decathlon.pl/p/'+'pilki-tenisowe-dunlop-fort-all-court-control-2-puszki-po-4-pilki/X8628561/m8628561','mecz'),
  ('padel','HEAD','HEAD Padel Pro S+ 3 szt.',3,'decathlon',29.99,'https://www.decathlon.pl/p/'+'pilka-do-padla-cisnieniowa-head-pro-s-puszka-z-3-szt/352468/c9m8942802','szybkie'),
  ('padel','Bullpadel','Bullpadel Premium Pro karton 24 × 3 szt.',72,'decathlon',529.99,'https://www.decathlon.pl/p/'+'pilki-do-padla-cisnieniowe-bullpadel-premium-pro-karton-z-24-puszkami-po-3-pilki/X8849916/m8849916','karton'),
]
dop+= DOP2_DOP
for sport,mid,marka,nazwa,s,sk,c,u in dop:
  if mid:
    k=(sport,mid); assert k in modele,k
    modele[k]['oferty'].append([sk,c,u])
  else:
    i=slug(nazwa); modele[(sport,i)]=dict(sport=sport,id=i,marka=marka,nazwa=nazwa,szt=s,typ=typ(sport,nazwa,s),zdjecie=None,oferty=[[sk,c,u]])
for sport,marka,nazwa,s_,sk,c,u,t in DOP2_NOWE:
  i=slug(nazwa); modele[(sport,i)]=dict(sport=sport,id=i,marka=marka,nazwa=nazwa,szt=s_,typ=t,zdjecie=None,oferty=[[sk,c,u]])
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
