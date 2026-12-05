import os as _os
import json
R = {(r['sport'], r['model']): r for r in json.load(open(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)),'rak.json')))}
def g(s, m): return R[(s, m)]

# 14 dni: tenis -> padel -> squash
POSTY = [
 ('tenis', 'Pure Aero 98', 'Speed Pro', 'ALCARAZ vs SINNER', 'Czym grają dwaj najlepsi tenisiści świata?',
  'Pure Aero 98 to rakieta do agresywnego topspinu: naciąg 16x20 i sztywniejsza rama (67 RA) dają dużo rotacji i mocy. Speed Pro jest cięższy (310 g) i ma gęsty naciąg 18x20, więc daje kontrolę przy płaskich, szybkich uderzeniach i jest bardziej komfortowy (62 RA). Obie są dla zaawansowanych.',
  'Team Carlos czy Team Jannik? Napisz w komentarzu 👇'),
 ('padel', 'AT10 Genius 12K Alum Xtrem', 'Coello Pro', 'TAPIA vs COELLO', 'Rakiety dwóch najlepszych padlistów świata.',
  'AT10 Tapii to łza ze średnim balansem i średnio twardą pianką: uniwersalna, z dużym czuciem piłki, da się nią grać już od średniego poziomu. Coello Pro to diament z wysokim balansem i twardą pianką: ogromna moc przy smeczu, ale wymaga techniki i mocniej męczy rękę.',
  'Kontrola i czucie czy moc przy smeczu? Którą bierzesz? 👇'),
 ('squash', 'Slash 120', 'CX 132', 'ASAL vs ELÍAS', 'Rakiety dwóch gwiazd PSA.',
  'Slash 120 Asala jest bardzo lekki (120 g), ma zamkniętą, małą główkę (460 cm²) i daje dużą precyzję i szybkość przy volleyach. CX 132 Elíasa jest cięższy (132 g), ma otwartą główkę 500 cm² i gęsty naciąg 16x19, więc łatwiej nim o moc i stabilność.',
  'Lekka i szybka czy cięższa i stabilna? Jaką rakietą grasz? 👇'),
 ('tenis', 'Tempo 298 Iga', 'Blade 98 16x19 v9', 'IGA vs BLADE', 'Rakieta Igi Świątek kontra najpopularniejsza rama w czołówce ATP (Hurkacz, Sabalenka, Tsitsipas).',
  'Obie mają główkę 98 in² i elastyczną ramę (62 RA). Tempo 298 jest lżejsza (298 g), więc szybciej się nią macha i łatwiej ją opanować. Blade 98 waży 305 g i daje więcej stabilności przy mocnych piłkach. Tempo pasuje już graczom średnio zaawansowanym, Blade raczej zaawansowanym.',
  'Grasz jak Iga czy jak Hubi? 👇'),
 ('padel', 'Metalbone HRD+ 3.5', 'Viper 3.0 Juan Lebrón', 'GALÁN vs LEBRÓN', 'Dwa diamenty dla tych, którzy kochają smecz.',
  'Obie to diamenty z wysokim balansem. Metalbone HRD+ ma bardzo twardą piankę, karbon 18K i odważniki do regulacji wagi: to rakieta tylko dla bardzo zaawansowanych. Viper Lebróna jest trochę cięższy (360–380 g), z twardą pianką i karbonem 3K, czyli ciut więcej czucia przy tej samej agresji.',
  'Ile razy w meczu smeczujesz po x3? 😅 Napisz w komentarzu 👇'),
 ('squash', 'Carboflex 120 X-Top V2', 'Speed 135', 'GOHAR vs EL HAMMAMY', 'Rakiety liderek kobiecego squasha.',
  'Carboflex 120 Gohar jest bardzo lekki (120 g), z otwartą główką: dynamiczny, z łatwą rotacją, ale wymaga techniki. Speed 135 El Hammamy waży 135 g, ma zamkniętą główkę i daje stabilność i kontrolę. Jest też wyraźnie tańszy i nada się już od drugiego sezonu gry.',
  'Która bardziej pasuje do Twojej gry? 👇'),
 ('tenis', 'Radical Pro', 'Gravity Pro', 'FRITZ vs ZVEREV', 'Dwie rakiety Heada, dwa różne charaktery.',
  'Obie ważą 315 g. Radical Pro ma główkę 98 in², naciąg 16x19 i sztywność 64 RA: precyzja i łatwa rotacja. Gravity Pro ma większą główkę 100 in², gęsty naciąg 18x20 i bardzo elastyczną ramę (59 RA): świetne czucie i kontrola, ale trudniej o topspin.',
  'Radical czy Gravity? Który Head jest Twój? 👇'),
 ('padel', 'Neuron 02 Edge', 'Vertex 05', 'CHINGOTTO vs TELLO', 'Bullpadel kontra Bullpadel.',
  'Neuron 02 Edge Chingotto to łza ze średnim balansem: zwrotna, do szybkich wymian przy siatce i gry na kontrolę. Vertex 05 Tello to diament z wysokim balansem i twardszą pianką: więcej mocy przy smeczu, mniejszy sweet spot.',
  'Neuron czy Vertex? Głosuj w komentarzu 👇'),
 ('squash', 'Radical 135 SB', 'Vapor 125', 'COLL vs HARROW', 'Dwie rakiety dla graczy, którzy grają na kontrolę.',
  'Radical 135 SB Paula Colla waży 135 g i ma balans w rączce: zwrotna i stabilna zarazem, dla graczy od średniego poziomu. Harrow Vapor 125 jest lżejszy (125 g) i ma trochę mniejszą główkę (490 cm²): jeszcze szybszy i precyzyjniejszy, ale wymaga dobrej techniki.',
  'Znasz Harrow? Grał ktoś? 👇'),
 ('tenis', 'Pure Drive', 'Clash 100 v3', 'MOC vs KOMFORT', 'Dwie „setki” dla graczy rekreacyjnych i klubowych.',
  'Pure Drive to sztywna rama (71 RA), która daje dużo darmowej mocy, ale mniej oszczędza łokieć. Clash 100 to jedna z najbardziej elastycznych ram na rynku (55 RA): świetny komfort i czucie, dobra przy problemach z łokciem. Obie mają główkę 100 in² i ważą około 300 g.',
  'Bolał Cię kiedyś łokieć od tenisa? 👇'),
 ('padel', 'Arrow Hit Pro EDT', 'Extreme Motion', 'SÁNCHEZ vs JOSEMARÍA', 'Rakiety dwóch zawodniczek z czołówki Premier Padel.',
  'Obie to łzy, czyli rakiety uniwersalne. Arrow Hit Pro EDT ma karbon 12K i średnio wysoki balans: dla zaawansowanych. Extreme Motion jest lżejsza (350–365 g), ma włókno szklane z karbonem i jest wyraźnie tańsza: dobry wybór dla średnio zaawansowanych.',
  'Gracie z kimś w parze na stałe? Oznacz partnera 👇'),
 ('squash', 'Blackstorm Titanium', 'Cyber Pro', 'NA START', 'Pierwsza rakieta do squasha do 300 zł.',
  'Cyber Pro jest najtańsza i najcięższa (150 g): stabilna i wybaczająca błędy, idealna na pierwsze wyjścia na kort. Blackstorm Titanium waży 135 g, jest szybsza i wytrzyma dłużej, więc lepiej pasuje, jeśli wiesz już, że squash zostanie z Tobą na dłużej.',
  'Ile kosztowała Twoja pierwsza rakieta? 👇'),
 ('tenis', 'Boost Drive', 'TR500 Graphite', 'NA START', 'Pierwsza rakieta tenisowa do 450 zł.',
  'Obie są lekkie, mają dużą główkę 105 in² i dużo mocy z ramy, więc wybaczają błędy. Boost Drive jest lżejszy (260 g) i fabrycznie naciągnięty. TR500 Graphite jest tańsza, trochę cięższa (275 g), przez co stabilniejsza przy szybszych piłkach.',
  'Od jakiej rakiety zaczynałeś/zaczynałaś? 👇'),
 ('padel', 'X-One Evo', 'Drive 3.3', 'NA START', 'Pierwsza rakieta do padla do 400 zł.',
  'Obie są okrągłe, z miękką pianką i włóknem szklanym: duży sweet spot, łatwa kontrola i komfort dla łokcia. X-One Evo jest trochę lżejszy i tańszy. Drive 3.3 jest odrobinę cięższy, więc daje ciut więcej stabilności. Na pierwsze miesiące gry obie są dobrym wyborem.',
  'Kto z Was zaczyna przygodę z padlem? 🙋 Napisz w komentarzu 👇'),
]

HASH = {
 'tenis': '#rakietomat #tenis #tenisziemny #rakietatenisowa #tenispolska #tennis #tennisracket',
 'padel': '#rakietomat #padel #padelpolska #rakietadopadla #padellife #padeltennis #premierpadel',
 'squash': '#rakietomat #squash #squashpolska #rakietadosquasha #squashlife #psasquash',
}
SPORT = {'tenis': 'Tenis', 'padel': 'Padel', 'squash': 'Squash'}
KOLOR = {'tenis': '#9cc31a', 'padel': '#0b63ce', 'squash': '#d4570f'}
POZ = ['', 'początkujący', 'kilka miesięcy gry', 'średnio zaawansowani', 'zaawansowani', 'turniejowi']

def poziom(r):
    a, b = r['poziom']
    return POZ[a] if a == b else f'{POZ[a]} → {POZ[b]}'

GR_OVR={'Blade 98 16x19 v9':['Hubert Hurkacz','Aryna Sabalenka','Stefanos Tsitsipas']}
def gracze(r):
    gl=GR_OVR.get(r['model'], r['gracze'])
    return ', '.join(gl[:3]) if gl else ''

def caption(i):
    s, ma, mb, hook, sub, werdykt, cta = POSTY[i]
    a, b = g(s, ma), g(s, mb)
    def blok(r, lit):
        gr = f" (gra nią {gracze(r)})" if gracze(r) else ''
        return f"{lit} {r['marka']} {r['model']}{gr}\nok. {r['cena']} zł · {poziom(r)}"
    return (f"{hook} 🎾 {sub}\n\n{blok(a,'🅰️')}\n\n{blok(b,'🅱️')}\n\n{werdykt}\n\n"
            f"Aktualne ceny w polskich sklepach i pełne parametry: link w bio → rakietomat.pl\n\n{cta}\n\n{HASH[s]}").replace('🎾', {'tenis':'🎾','padel':'🟦','squash':'🟧'}[s])

KTO = [
 ('lubisz rotację i grasz agresywnie z głębi kortu','grasz płasko, szybko i cenisz kontrolę'),
 ('chcesz jednej rakiety do ataku i obrony','żyjesz smeczem i masz już technikę'),
 ('grasz szybko przy przedniej ścianie','chcesz więcej mocy i stabilności'),
 ('chcesz szybkiej, łatwej w prowadzeniu ramy','szukasz stabilności przy mocnych piłkach'),
 ('grasz bardzo mocno i lubisz regulować wagę','chcesz agresji z odrobiną więcej czucia'),
 ('masz dobrą technikę i lubisz dynamikę','chcesz stabilności i niższej ceny'),
 ('lubisz rotację i precyzję','cenisz czucie i kontrolę'),
 ('grasz przy siatce szybko i na kontrolę','kończysz punkty smeczem'),
 ('chcesz zwrotności i stabilności','chcesz maksymalnej szybkości'),
 ('chcesz darmowej mocy','dbasz o łokieć i lubisz czucie'),
 ('jesteś zaawansowana/zaawansowany','grasz od roku i chcesz wydać mniej'),
 ('chcesz grać dłużej i szybciej','dopiero zaczynasz i liczysz każdy złoty'),
 ('chcesz lekką i gotową do gry','chcesz taniej i stabilniej'),
 ('chcesz taniej i lżej','chcesz trochę więcej stabilności'),
]

if __name__ == '__main__':
    for i in range(14): print(caption(i), '\n-----')
