"""Pakiet 2: dni 15–28 (23.12.2026–5.01.2027), porównania A vs B, kolejność squash → tenis → padel (ciąg dalszy po dniu 14).
Dopisuje pozycje do plan.POSTY / plan.KTO (indeksy 14–27), więc slajdy.slides(i) i relacje.stories(i) działają bez zmian."""
import os as _os, sys as _sys
_sys.path.insert(0, _os.path.dirname(_os.path.abspath(__file__)))
import plan

POSTY2 = [
 ('squash', 'Slash 130', 'Carboflex 130 X-Top', 'ZAMKNIĘTA vs OTWARTA', 'Ta sama waga (130 g), inny kształt główki. Co to zmienia?',
  'Slash 130 ma zamkniętą, mniejszą główkę (460 cm²): precyzja i kontrola przy niskich, szybkich zagraniach. Carboflex 130 X-Top ma otwartą główkę 500 cm²: większy sweet spot, więcej mocy i łatwiejsze uderzenia z niewygodnych pozycji. Obie mają średni balans.',
  'Zamknięta czy otwarta główka? Którą wolisz? 👇'),
 ('tenis', 'Clash 100L v3', 'Pure Aero Lite', 'PREZENT POD CHOINKĘ', 'Dwie lekkie „setki” na prezent dla kogoś, kto gra rekreacyjnie.',
  'Obie mają główkę 100 in² i ważą poniżej 300 g, więc łatwo się nimi gra. Clash 100L (280 g) to bardzo elastyczna rama (55 RA): dużo komfortu i czucia, dobra dla łokcia. Pure Aero Lite (270 g) jest sztywniejsza (66 RA) i lżejsza: łatwiej o moc i rotację przy krótszym zamachu.',
  'Komu kupujesz rakietę pod choinkę? 🎁 Oznacz tę osobę 👇'),
 ('padel', 'Ventus Hybrid Lite 12K', 'Cross It Light 3.5', 'LEKKA ŁZA DO 900 ZŁ', 'Dwie lżejsze rakiety (345–360 g) dla graczy od średniego poziomu.',
  'Obie to łzy ze średnim balansem i miękką pianką, czyli uniwersalne i przyjazne dla ręki. Ventus Hybrid Lite Noxa ma karbon 12K, a Cross It Light Adidasa karbon 3K. Grają nimi zawodniczki Premier Padel. Dobry wybór, gdy pełnowagowa rakieta męczy rękę.',
  'Grasz lżejszą czy cięższą rakietą? 👇'),
 ('squash', 'Speed 120', 'CX 120', '120 GRAMÓW', 'Dwie bardzo lekkie rakiety dla graczy, którzy grają szybko.',
  'Obie ważą 120 g i mają balans w rączce, więc są bardzo zwrotne. Head Speed 120 ma zamkniętą główkę: precyzja i kontrola. Dunlop CX 120 (gra nią Amina Orfi) ma otwartą główkę 490 cm²: trochę więcej mocy i większy sweet spot. Obie wymagają już dobrej techniki.',
  'Speed czy CX? Napisz w komentarzu 👇'),
 ('tenis', 'Prestige Pro', 'Pro Staff 97 v14', 'KLASYKA vs KLASYKA', 'Dwie ciężkie rakiety dla graczy z pełnym zamachem.',
  'Prestige Pro waży 320 g i jest elastyczna (62 RA): maksimum kontroli i czucia, ale wymaga techniki i siły. Pro Staff 97 waży 315 g, ma ciut mniejszą główkę (97 in²) i jest sztywniejszy (66 RA), więc daje trochę więcej mocy. Obie są dla graczy zaawansowanych.',
  'Prestige czy Pro Staff? Która klasyka jest Twoja? 👇'),
 ('padel', 'Ventus Attack 12K Xtrem', 'Fenix Pro', 'GOÑI vs AUGSBURGER', 'Dwa diamenty do ataku z Premier Padel.',
  'Obie to diamenty z wysokim balansem i twardą pianką: rakiety do ataku dla zaawansowanych. Ventus Attack Noxa ma karbon 12K, Fenix Pro Siux karbon 24K, który daje twardsze, bardziej „suche” uderzenie. Przy obu potrzebna jest dobra technika, bo sweet spot jest mniejszy niż w łzie.',
  'Smecz po x3 czy po x4? 😅 Napisz w komentarzu 👇'),
 ('squash', 'Extreme 135', 'Fusione', 'TA SAMA CENA', 'Dwie rakiety z otwartą główką i balansem w głowie.',
  'Obie mają otwartą główkę 500 cm² i wysoki balans, więc dają dużo mocy z głębi kortu. Head Extreme 135 jest cięższy (135 g) i stabilniejszy przy mocnych piłkach. Salming Fusione waży 122 g, więc jest szybszy przy volleyach. Dobre dla graczy od średniego poziomu.',
  'Ciężej i stabilniej czy lżej i szybciej? 👇'),
 ('tenis', 'Defyer 98 Pro', 'Extreme Tour', 'RUNE vs MUSETTI', 'Dwie „98-ki” po 305 g dla zaawansowanych.',
  'Obie ważą 305 g, mają główkę 98 in² i sztywność 64 RA. Defyer 98 Pro ma naciąg 16x20 i trochę cięższą głowę (324 mm): stabilność i kontrola przy mocnych uderzeniach. Extreme Tour ma otwarty naciąg 16x19, który ułatwia mocną rotację.',
  'Defyer czy Extreme? Głosuj w komentarzu 👇'),
 ('padel', 'Speed Motion', 'Fenix 4', 'NOWY ROK, NOWA RAKIETA', 'Następna rakieta po pierwszej, do 750 zł.',
  'Obie to łzy ze średnim balansem, dobre dla graczy, którzy grają od kilku miesięcy i chcą więcej niż okrągła rakieta na start. Head Speed Motion ma miękką piankę i włókno szklane z karbonem: komfort i kontrola. Siux Fenix 4 ma średnią piankę i karbon 3K: trochę więcej mocy, a jest tańsza.',
  'Jakie masz sportowe postanowienie na nowy rok? 🥂 👇'),
 ('squash', 'Suprem 130 SB', 'Pro Staff L', 'POSTANOWIENIE: SQUASH', 'Zaczynasz grać w nowym roku? Dwie rakiety na start.',
  'Wilson Pro Staff L jest tańszy i cięższy (135 g), z otwartą główką: stabilny i wybaczający błędy, idealny na pierwsze miesiące. Tecnifibre Suprem 130 SB jest lżejszy, ma zamkniętą główkę i lepiej pasuje, gdy grasz już regularnie i chcesz więcej precyzji.',
  'Kto zaczyna squasha w nowym roku? 🙋 👇'),
 ('tenis', 'VCORE 100', 'Pure Aero', 'RYBAKINA vs AUGER-ALIASSIME', 'Dwie „setki” do rotacji dla graczy od średniego poziomu.',
  'Obie ważą 300 g, mają główkę 100 in² i naciąg 16x19, więc łatwo nimi o topspin. Pure Aero jest sztywniejsza (67 RA) i daje więcej darmowej mocy. VCORE 100 jest odrobinę bardziej elastyczna (65 RA), co daje lepsze czucie piłki.',
  'Yonex czy Babolat? Napisz w komentarzu 👇'),
 ('padel', 'Pearl', 'Valkiria Pro', 'GONZÁLEZ vs ARAÚJO', 'Rakiety dwóch zawodniczek z czołówki Premier Padel.',
  'Obie to lżejsze diamenty (345–360 g) z wysokim balansem i średnią pianką: dużo mocy przy smeczu przy niższej wadze. Bullpadel Pearl i Siux Valkiria Pro mają bardzo podobne parametry, więc o wyborze najczęściej decyduje czucie piłki i cena w sklepie.',
  'Kto lepiej smeczuje: Bea czy Sofía? 👇'),
 ('squash', 'Radical 135 X', 'X.Lite 120 Control', 'STABILNOŚĆ vs SZYBKOŚĆ', 'Dwie rakiety o zupełnie innym charakterze.',
  'Head Radical 135 X waży 135 g, ma zamkniętą główkę i balans w rączce: stabilny, precyzyjny i łatwy w prowadzeniu. Eye X.Lite 120 Control jest dużo lżejszy (120 g), ma otwartą główkę i balans w głowie: szybki, z dużą mocą, ale wymaga techniki.',
  'Stabilność czy szybkość? 👇'),
 ('tenis', 'Speed MP', 'Boom MP', 'SPEED vs BOOM', 'Dwie „setki” Heada dla graczy klubowych.',
  'Obie mają główkę 100 in² i naciąg 16x19. Speed MP (300 g, 62 RA) jest elastyczny i daje kontrolę przy płaskich uderzeniach. Boom MP (295 g, 64 RA) ma ciut więcej wagi w głowie (325 mm), więc łatwiej nim o moc. Boom MP gra Coco Gauff.',
  'Speed czy Boom? Którą bierzesz? 👇'),
]
KTO2 = [
 ('chcesz precyzji przy niskich zagraniach', 'chcesz większego sweet spotu i mocy'),
 ('szukasz komfortu i czucia', 'chcesz lekkiej rakiety z mocą'),
 ('lubisz karbon 12K i Noxa', 'lubisz bardziej miękkie czucie Adidasa'),
 ('cenisz precyzję', 'chcesz trochę więcej mocy'),
 ('chcesz maksimum kontroli', 'chcesz kontroli i trochę mocy'),
 ('lubisz Noxa i karbon 12K', 'lubisz twardsze uderzenie'),
 ('chcesz stabilności', 'chcesz szybkości przy volleyach'),
 ('chcesz stabilności i kontroli', 'lubisz mocną rotację'),
 ('cenisz komfort i kontrolę', 'chcesz więcej mocy za mniej'),
 ('grasz regularnie i chcesz precyzji', 'dopiero zaczynasz'),
 ('cenisz czucie piłki', 'chcesz więcej mocy z ramy'),
 ('wolisz Bullpadel', 'wolisz Siux'),
 ('chcesz stabilności i kontroli', 'chcesz szybkości i mocy'),
 ('grasz płasko i cenisz kontrolę', 'chcesz łatwej mocy'),
]
assert len(POSTY2) == len(KTO2) == 14
if len(plan.POSTY) == 14:
    plan.POSTY.extend(POSTY2); plan.KTO.extend(KTO2)
for p in POSTY2: plan.g(p[0], p[1]); plan.g(p[0], p[2])
