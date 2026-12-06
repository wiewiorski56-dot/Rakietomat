"""Shorty na YouTube z grafik Instagrama (ffmpeg) + wpisy typu "youtube" w harmonogramie.
Uzycie: python3 instagram/gen/shorty.py   (renderuje public/yt/*.mp4 i dopisuje pozycje do harmonogram.json)
"""
import json, os, subprocess, re
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
IG = os.path.join(R, 'public/ig'); YT = os.path.join(R, 'public/yt'); os.makedirs(YT, exist_ok=True)
H = os.path.join(R, 'instagram/harmonogram.json')

def render(slides, out, t=3.5, fade=0.4):
    args = []
    for s in slides: args += ['-loop', '1', '-t', str(t), '-i', s]
    f = ''.join(f'[{i}]scale=1080:1350,pad=1080:1920:0:285:color=0x9e0f24,setsar=1,fps=30[v{i}];' for i in range(len(slides)))
    prev = 'v0'
    for i in range(1, len(slides)):
        nxt = 'out' if i == len(slides) - 1 else f'x{i}'
        f += f'[{prev}][v{i}]xfade=transition=slideleft:duration={fade}:offset={i*(t-fade):.2f}' + (',format=yuv420p' if nxt == 'out' else '') + f'[{nxt}];'
        prev = nxt
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *args, '-filter_complex', f.rstrip(';'), '-map', '[out]',
                    '-c:v', 'libx264', '-crf', '20', '-movflags', '+faststart', out], check=True)

def tytul(t, sport):
    if t.upper().startswith('NA START'):
        return f'Pierwsza rakieta do { {"tenis":"tenisa","padel":"padla","squash":"squasha"}[sport] }: co wybrać? #shorts'
    return f'{t.title().replace(" Vs ", " vs ")}: która rakieta? ({sport}) #shorts'[:100]

h = json.load(open(H))
h = [x for x in h if x['typ'] != 'youtube']
kar = [x for x in h if x['typ'] == 'karuzela']
TAGS = ['rakietomat', 'rakiety', 'porównanie rakiet', 'tenis', 'padel', 'squash', 'shorts']
nowe = []
# dni marek: 4 okladki marek dnia
for d in sorted({x['data'] for x in kar if x['temat'].startswith('Poznaj markę')}):
    dz = [x for x in kar if x['data'] == d]
    dirs = [x['obrazy'][0].split('/ig/')[1].split('/')[0] for x in dz]
    out = f'marki-{d}.mp4'
    render([f'{IG}/{k}/slajd-1.jpg' for k in dirs], f'{YT}/{out}')
    marki = ', '.join(x['temat'].split(': ')[1] for x in dz)
    nowe.append(dict(data=d, godzina='20:00', typ='youtube', status='zaakceptowane',
        temat=f'Shorts: marki dnia ({marki})', wideo=f'https://rakietomat.pl/yt/{out}',
        tytul=f'Poznaj marki rakiet: {marki} #shorts',
        opis=f'Cztery marki rakiet w kilka sekund: {marki}. Porównaj modele i ceny w polskich sklepach na https://rakietomat.pl\n\n#rakietomat #tenis #padel #squash #shorts'))
# porownania A vs B
for x in kar:
    if x['temat'].startswith('Poznaj markę'): continue
    k = x['obrazy'][0].split('/ig/')[1].split('/')[0]
    out = f'{k}.mp4'
    render([f'{IG}/{k}/slajd-{i}.jpg' for i in range(1, 6)], f'{YT}/{out}')
    sport = k.split('-')[-1]
    first = x['opis'].split('\n')[0]
    nowe.append(dict(data=x['data'], godzina=x['godzina'], typ='youtube', status='zaakceptowane',
        temat=f'Shorts: {x["temat"]}', wideo=f'https://rakietomat.pl/yt/{out}',
        tytul=tytul(x['temat'], sport),
        opis=f'{first}\n\nA czy B? Napisz w komentarzu! Pełne porównanie i ceny w polskich sklepach: https://rakietomat.pl\n\n#rakietomat #{sport} #rakiety #shorts'))
h += nowe
h.sort(key=lambda x: (x['data'], x['godzina'], x['typ']))
json.dump(h, open(H, 'w'), ensure_ascii=False, indent=1)
print(len(nowe), 'shortow;', len(h), 'pozycji')
