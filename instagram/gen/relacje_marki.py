import sys, os, json
GEN=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,GEN)
from relacje import CSS, logo, E
from marki import MARKI, info, D
def nazwa(slug):
    for s in D['marki']:
        for m in D['marki'][s]:
            if m['slug']==slug: return m['nazwa']
GODZ=['11:00','14:00','17:00','20:00']
def stories(dzien):
    ms=[nazwa(MARKI[k][0]) for k in range(4*dzien,4*dzien+4)]
    lst=''.join(f'<div><span style="width:150px">{GODZ[i]}</span>{E(m)}</div>' for i,m in enumerate(ms))
    rano=(f'<div class="s">{logo()}<div class="badge" style="color:#d0192f">Seria: poznaj markę</div><div class="h">Dziś 4 marki</div>'
          f'<div class="t">Jakie rakiety robią do tenisa, padla i squasha i kto z zawodowców nimi gra.</div>'
          f'<div class="ab">{lst}</div><div class="f"><span>rakietomat.pl</span><span>dzień {dzien+1}/3</span></div></div>')
    lst2=''.join(f'<div><span>{"ABCD"[i]}</span>{E(m)}</div>' for i,m in enumerate(ms))
    wiecz=(f'<div class="s">{logo()}<div class="badge" style="color:#d0192f">Twoja kolej</div><div class="h">Która jest Twoja?</div>'
           f'<div class="t">Napisz w komentarzu pod postem swojej marki, jakim modelem grasz 👇</div>'
           f'<div class="ab">{lst2}</div><div class="f"><span>rakietomat.pl</span><span>link w bio</span></div></div>')
    return {'rano':rano,'wieczor':wiecz}
if __name__=='__main__':
    out=sys.argv[1]; jobs=[]
    for d in range(3):
        dd=f'{out}/marki-dzien-{d+1}'; os.makedirs(dd,exist_ok=True)
        for k,b in stories(d).items():
            h=f'{dd}/_{k}.html'; open(h,'w').write(f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{b}</body></html>'); jobs.append([h,f'{dd}/relacja-{k}.jpg'])
    json.dump(jobs,open(f'{out}/_jobs_rm.json','w'))
