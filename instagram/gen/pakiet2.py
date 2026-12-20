"""Pakiet 2 (23.12.2026–5.01.2027): python3 instagram/gen/pakiet2.py <repo>
Renderuje slajdy i relacje dni 15–28 do public/ig/dzien-NN-sport/ i dopisuje pozycje do instagram/harmonogram.json."""
import sys, os, json, datetime
GEN = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, GEN)
import plan2, plan
from plan import POSTY, caption
from slajdy import slides, CSS as SCSS
import relacje
from relacje import stories, CSS as RCSS
REPO = sys.argv[1]
RAW = 'https://raw.githubusercontent.com/wiewiorski56-dot/Rakietomat/claude/project-thread-v80o1r/public/ig'
D0 = datetime.date(2026, 12, 23)
FH = {'sklep': 'Forehand.pl', 'ig': '@forehand_pl', 'kod': 'RAKIETOMAT', 'procent': 5, 'strona': 'https://forehand.pl/index.php?d=szukaj&szukaj='}
LB = {'sklep': 'Labandeja.pl', 'strona': 'https://www.labandeja.pl/collections/rakiety-do-padla/products.json'}
# rakieta dnia 9:00: (sport, model, partner)
RD = [('squash', 'Speed 135', FH), ('tenis', 'Blade 100 v9', None), ('padel', 'Hyper Pro 2.0', LB), ('squash', 'Slash 130', FH),
      ('tenis', 'Gravity MP', FH), ('padel', 'AT10 Genius 12K Alum Xtrem', None), ('squash', 'CX 120', None), ('tenis', 'Pure Strike 98 16x19', FH),
      ('padel', 'Vertex 05', None), ('squash', 'Radical 135 X', FH), ('tenis', 'PERCEPT 97', None), ('padel', 'Air Viper', None),
      ('squash', 'Carboflex 130 X-Top', FH), ('tenis', 'Speed MP', FH)]
FOTO = {'Hyper Pro 2.0': 'https://cdn.shopify.com/s/files/1/1110/6267/9877/files/hyper-pro-2-0-2027-1.webp'}

def render():
    """Zapisuje HTML + _jobs-slajdy.json / _jobs-relacje.json w /tmp/pakiet2; zrzuty: node instagram/gen/shot.cjs <jobs> [1920]."""
    tmp = '/tmp/pakiet2'; os.makedirs(tmp, exist_ok=True); js, jr = [], []
    for i in range(14, 28):
        dzien = D0 + datetime.timedelta(days=i - 14)
        godz = '20:00' if dzien.weekday() == 2 else '17:00'
        d = f'{REPO}/public/ig/dzien-{i+1:02d}-{POSTY[i][0]}'; os.makedirs(d, exist_ok=True)
        for n, body in enumerate(slides(i), 1):
            h = f'{tmp}/s-{i+1}-{n}.html'
            open(h, 'w').write(f'<html><head><meta charset="utf-8"><style>{SCSS}</style></head><body>{body}</body></html>')
            js.append([h, f'{d}/slajd-{n}.jpg'])
        for k, body in stories(i).items():
            body = body.replace('dziś o 18:30', f'dziś o {godz}').replace('Profil @rakietomat', 'Zobacz nasz profil')
            h = f'{tmp}/r-{i+1}-{k}.html'
            open(h, 'w').write(f'<html><head><meta charset="utf-8"><style>{RCSS}</style></head><body>{body}</body></html>')
            jr.append([h, f'{d}/relacja-{k}.jpg'])
    json.dump(js, open(f'{tmp}/_jobs-slajdy.json', 'w')); json.dump(jr, open(f'{tmp}/_jobs-relacje.json', 'w'))

def harmonogram():
    f = f'{REPO}/instagram/harmonogram.json'; H = json.load(open(f))
    istn = {(p['data'], p['godzina'], p['typ']) for p in H}
    R = {(r['sport'], r['model']): r for r in json.load(open(f'{GEN}/rak.json'))}
    nowe = []
    def add(d, godz, typ, **kw):
        if (d.isoformat(), godz, typ) not in istn:
            nowe.append(dict(data=d.isoformat(), godzina=godz, typ=typ, status='czeka na akceptację', **kw))
    for k, i in enumerate(range(14, 28)):
        d = D0 + datetime.timedelta(days=k); slug = f'dzien-{i+1:02d}-{POSTY[i][0]}'
        add(d, '09:00', 'relacja', obraz=f'{RAW}/{slug}/relacja-rano.jpg')
        s, m, pa = RD[k]; r = R[(s, m)]
        kw = dict(sport=s, model=m, rok=r['rok'])
        if pa:
            kw.update(partner=pa, facebook=True,
                      temat=f"Rakieta dnia – PARTNER {pa['sklep']} (Michał 15.12: więcej Oxdoga i Forehandu). Cena tylko z tego sklepu, bez innych sklepów.")
            if m in FOTO: kw['foto'] = FOTO[m]
        else:
            kw['temat'] = 'Rakieta dnia – ceny z polskich sklepów sprawdzone rano'
        add(d, '09:00', 'rakieta_dnia', **kw)
        add(d, '14:00', 'okazja_dnia', temat='Okazja dnia (relacja): prawdziwy spadek ceny albo największa różnica cen między sklepami, cena sprawdzona przed publikacją')
        sroda = d.weekday() == 2
        if sroda:
            add(d, '17:00', 'promocje_tygodnia', temat='Promocje tygodnia (karuzela, co środę) z rakietomat.pl/promocje-tygodnia.json, ceny sprawdzone przed publikacją')
        add(d, '20:00' if sroda else '17:00', 'karuzela', temat=POSTY[i][3], obrazy=[f'{RAW}/{slug}/slajd-{j}.jpg' for j in range(1, 6)], opis=caption(i))
        add(d, '21:00', 'relacja', obraz=f'{RAW}/{slug}/relacja-post.jpg')
    H += nowe
    H.sort(key=lambda p: (p['data'], p['godzina']))
    json.dump(H, open(f, 'w'), ensure_ascii=False, indent=2); open(f, 'a').write('\n')
    print('dopisano', len(nowe))

if __name__ == '__main__':
    if '--bez-grafik' not in sys.argv: render()
    harmonogram()
