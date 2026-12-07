// Teksty poradników zakupowych (blog: kategorie „poziom” i „budżet”).
// Pisane ręcznie, bez wymyślonych testów i opinii: tylko wiedza o sprzęcie + dane z bazy (parametry, ceny).
// Listy rakiet i ceny dokleja automatycznie src/data/poradniki.js.

// ---------------- DOBÓR WG POZIOMU ----------------
export const tresciPoziom = {
  tenis: {
    1: {
      wstep: [
        'Pierwsza rakieta tenisowa ma jedno zadanie: sprawić, żebyś trafiał w piłkę i chciał wracać na kort. Nie musi być droga ani „taka jak u Sinnera”. Zawodowe ramy są ciężkie, mają małą główkę i wymagają szybkiego, pełnego zamachu. Na początku nauki tylko utrudniają grę.',
        'Poniżej znajdziesz konkretne parametry, które warto sprawdzić, najczęstsze błędy przy pierwszym zakupie i listę rakiet z aktualnymi cenami w polskich sklepach. Zestawienie jest liczone na nowo przy każdej aktualizacji cen.',
      ],
      sekcje: [
        { h: 'Waga: 260–295 g', p: ['Lżejsza rakieta jest łatwiejsza w prowadzeniu i mniej męczy rękę przez godzinę gry. Dorosłym, którzy dopiero zaczynają, najczęściej pasuje 270–290 g (waga bez naciągu). Bardzo lekkie ramy poniżej 260 g mają sens dla młodzieży i osób z problemami z barkiem, ale przy mocnej piłce od rywala bywają niestabilne.'] },
        { h: 'Główka: 100–110 in²', p: ['Duża główka to duży sweet spot, czyli obszar naciągu, z którego piłka leci czysto i daleko. Dla początkującego to najważniejszy parametr: mniej uderzeń „z ramy”, więcej piłek w korcie. 100 in² to standard, 102–110 in² jeszcze bardziej wybacza.'] },
        { h: 'Sztywność i komfort', p: ['Sztywne ramy (powyżej ok. 68 RA) dają „darmową” moc, ale przenoszą więcej drgań na łokieć. Jeśli zaczynasz po trzydziestce albo grasz kilka razy w tygodniu, wybierz ramę średnio sztywną (63–67 RA). Więcej o tym w poradniku o rakiecie przy łokciu tenisisty.'] },
        { h: 'Rozmiar uchwytu', p: ['Za mały uchwyt wymaga mocniejszego ściskania rakiety, za duży utrudnia zmianę chwytu. Większość kobiet gra uchwytem 1–2 (L1–L2), większość mężczyzn 2–3 (L2–L3). Gdy jesteś pomiędzy rozmiarami, wybierz mniejszy: owijka pogrubi go o pół rozmiaru.'] },
      ],
      bledy: [
        'Kupno rakiety „jak zawodowiec” (wersje Pro, Tour, 97–98 in², 315 g). To rakiety dla graczy z wypracowanym zamachem.',
        'Rakieta z supermarketu za 79 zł z aluminium. Jest ciężka, twarda i szybko zniechęca. Różnica do sensownej rakiety grafitowej to często 150–200 zł.',
        'Patrzenie tylko na kolor i markę. Ta sama seria ma zwykle 4–6 wersji o zupełnie innej wadze i główce.',
        'Zakup bez porównania cen. Ten sam model potrafi kosztować w polskich sklepach kilkadziesiąt, a nawet kilkaset złotych więcej.',
      ],
      faq: [
        { q: 'Ile wydać na pierwszą rakietę tenisową?', a: 'Rozsądny przedział to 300–500 zł. Za tę kwotę kupisz grafitową rakietę renomowanej marki (często poprzedni rocznik lub lżejszą wersję popularnej serii). Taniej da się kupić rakietę aluminiową, ale gra nią jest wyraźnie trudniejsza.' },
        { q: 'Czy rakieta dla początkującego musi być naciągnięta?', a: 'Większość rakiet rekreacyjnych sprzedaje się z fabrycznym naciągiem i to w zupełności wystarczy. Rakiety z wyższej półki są zwykle sprzedawane bez naciągu: wtedy doliczyć trzeba ok. 50–120 zł za naciąg z usługą.' },
        { q: 'Jaka waga rakiety tenisowej dla początkującego?', a: 'Dla dorosłego zwykle 270–290 g bez naciągu. Lżej (255–270 g) dla osób drobniejszych lub z problemami z barkiem, ciężej (295–300 g) dla wysportowanych osób, które szybko łapią technikę.' },
        { q: 'Kiedy zmienić rakietę na lepszą?', a: 'Gdy grasz regularnie od kilku miesięcy, masz powtarzalny zamach i czujesz, że rakieta „trzepocze” przy szybkiej piłce. Wtedy sprawdź wpis dla średnio zaawansowanych.' },
      ],
    },
    2: {
      wstep: [
        'Na poziomie średnio zaawansowanym rakieta zaczyna naprawdę zmieniać grę. Masz już powtarzalny zamach, więc różnicę między ramą „na moc” a ramą „na kontrolę” poczujesz od pierwszego seta. To też etap, na którym gracze najczęściej przepłacają, kupując rakietę za ciężką albo za sztywną.',
        'Poniżej wyjaśniamy, jak wybrać między najpopularniejszymi rodzinami rakiet i podajemy listę modeli z aktualnymi cenami w polskich sklepach.',
      ],
      sekcje: [
        { h: 'Moc czy kontrola?', p: ['Rakiety „na moc” (np. Babolat Pure Drive, Wilson Ultra, Yonex EZONE) mają sztywniejszą ramę i otwarty naciąg 16x19. Piłka leci z nich szybko i głęboko nawet przy krótszym zamachu. Rakiety „na kontrolę” (Wilson Blade, Yonex Percept, Head Prestige) są bardziej elastyczne i lepiej czuć w nich piłkę, ale moc musisz wygenerować sam.', 'Pomiędzy są ramy uniwersalne, takie jak Head Speed, Head Gravity czy Tecnifibre Tempo. Dla większości graczy klubowych to najbezpieczniejszy wybór.'] },
        { h: 'Waga 285–305 g', p: ['To przedział, w którym gra większość graczy amatorskich. Cięższa rama jest stabilniejsza przy szybkiej piłce i lepiej tłumi drgania, ale przy dwóch godzinach gry męczy. Jeśli wahasz się między 285 a 300 g, wybierz lżejszą: łatwiej dociążyć rakietę taśmą ołowianą niż ją odchudzić.'] },
        { h: 'Rotacja: wzór naciągu', p: ['Wzór 16x19 ułatwia nadawanie topspinu i jest domyślnym wyborem. Gęstszy 18x20 daje kontrolę przy płaskich uderzeniach i dłużej trzyma naciąg, ale wymaga szybszego zamachu. Na tym poziomie 16x19 sprawdzi się u zdecydowanej większości graczy.'] },
        { h: 'Naciąg zmienia więcej niż rakieta', p: ['Fabryczny naciąg w rakiecie za 800 zł to często najtańszy syntetyk. Dobry multifilament (komfort) albo poliester (kontrola i rotacja) w odpowiednim napięciu potrafi zmienić odczucia bardziej niż przesiadka na inny model. Wlicz koszt naciągu w budżet.'] },
      ],
      bledy: [
        'Przesiadka od razu na wersję Pro lub Tour (315+ g). Lepiej wybrać wersję standardową (MP) tej samej serii.',
        'Sztywna rama przy bolącym łokciu. Szukaj ramy poniżej ok. 66 RA i miękkiego naciągu.',
        'Kupno najnowszego rocznika za pełną cenę. Zmiany między wersjami są zwykle kosmetyczne, a poprzedni rocznik bywa wyraźnie tańszy.',
        'Brak testu. Wiele klubów i sklepów wypożycza rakiety demo, a różnice są na tym poziomie wyczuwalne.',
      ],
      faq: [
        { q: 'Pure Drive czy Pure Aero?', a: 'Pure Drive to rakieta na moc przy płaskich i lekko rotowanych uderzeniach. Pure Aero ma profil pod topspin i lepiej służy graczom grającym wysoką rotacją. Szczegółowe porównanie znajdziesz na stronie porównania tych modeli.' },
        { q: 'Czy warto kupić rakietę z poprzedniego rocznika?', a: 'Zwykle tak. Producenci zmieniają rakiety co 2–3 lata, często głównie wizualnie. Poprzedni rocznik jest tańszy, a parametry niemal te same.' },
        { q: 'Jaka sztywność rakiety jest bezpieczna dla łokcia?', a: 'Przyjmuje się, że ramy poniżej ok. 65 RA są przyjaźniejsze dla stawów. Równie ważny jest miękki naciąg i niższe napięcie.' },
        { q: 'Ile kosztuje dobra rakieta dla średnio zaawansowanego?', a: 'Najwięcej za swoją cenę dają rakiety za 600–900 zł. Topowe ramy kosztują w Polsce ok. 1000–1300 zł, ale ten sam model w poprzedniej wersji kupisz wyraźnie taniej.' },
      ],
    },
    3: {
      wstep: [
        'Gracz zaawansowany wie już, czego chce od rakiety. Tu nie ma „najlepszej rakiety”: jest rama, która pasuje do Twojego stylu, zamachu i naciągu. Ten wpis pomoże zawęzić wybór i porównać ceny modeli turniejowych w polskich sklepach.',
        'Lista poniżej zawiera rakiety kierowane przez producentów do graczy zaawansowanych, ułożone według popularności i liczby sklepów, w których sprawdziliśmy cenę.',
      ],
      sekcje: [
        { h: 'Styl gry → rodzina rakiet', p: ['Agresywny gracz z linii końcowej z dużą rotacją: Babolat Pure Aero, Head Extreme, Yonex VCORE. Gracz all-round: Head Speed, Head Gravity, Tecnifibre Tempo. Gracz grający płasko, szukający czucia: Wilson Blade, Wilson Pro Staff, Yonex Percept, Head Prestige.'] },
        { h: 'Waga, balans, swingweight', p: ['Na tym poziomie liczy się nie tylko waga, ale też balans i swingweight, czyli to, jak ciężka rakieta „wydaje się” w zamachu. Rama 305 g z balansem w rączce może grać lżej niż 300 g z balansem w główce. Jeśli to możliwe, porównuj rakiety po naciągnięciu, z Twoją owijką.'] },
        { h: '16x19 czy 18x20?', p: ['Wersje 18x20 (np. Blade 98 18x20) dają bardziej przewidywalny lot piłki i dłużej trzymają naciąg. 16x19 pozwala na większą rotację i odrobinę więcej mocy. Wielu zawodników gra 16x19, ale dobiera mocniejszy, sztywny poliester.'] },
        { h: 'Personalizacja', p: ['Gracze turniejowi często dociążają rakietę taśmą ołowianą (godzina 3 i 9 zwiększa stabilność, 12 dodaje mocy) i grają naciągiem hybrydowym. Dlatego warto kupić dwie identyczne ramy w tym samym czasie: rakiety z różnych partii mogą się minimalnie różnić.'] },
      ],
      bledy: [
        'Wybór rakiety, bo gra nią ulubiony zawodnik. Zawodowe ramy są zwykle mocno spersonalizowane i cięższe niż sklepowe.',
        'Zbyt ciężka rama „dla stabilności”, która w trzecim secie spowalnia zamach.',
        'Ocena rakiety z fabrycznym naciągiem. Zawsze testuj z naciągiem i napięciem, którym grasz.',
        'Kupno jednej rakiety na sezon turniejowy. Zerwany naciąg w meczu bez zapasowej, identycznej ramy kosztuje punkty.',
      ],
      faq: [
        { q: 'Jaka rakieta dla zaawansowanego gracza?', a: 'Zależy od stylu: rotacja z linii końcowej (Pure Aero, Extreme, VCORE), gra wszechstronna (Speed, Gravity, Tempo) albo płaska gra na czucie (Blade, Pro Staff, Percept). Porównaj modele na stronach „X vs Y” i w rankingu.' },
        { q: 'Czy rakiety zawodowców są takie same jak w sklepie?', a: 'Zawodnicy grają zwykle ramami spersonalizowanymi (cięższymi, z innym balansem), czasem starszymi modelami pomalowanymi na nowe wersje. Sklepowa wersja to dobry punkt wyjścia, ale nie identyczny sprzęt.' },
        { q: 'Ile kosztuje rakieta turniejowa?', a: 'Topowe ramy kosztują w polskich sklepach zwykle 900–1300 zł bez naciągu. Ceny tego samego modelu potrafią się różnić o kilkaset złotych, dlatego warto porównać kilka sklepów.' },
      ],
    },
  },
  padel: {
    1: {
      wstep: [
        'Padel to sport, w którym zaczyna się grać szybko, i ze sprzętem jest podobnie: pierwsza rakieta nie musi kosztować tysiąca złotych. Rakiety „profesjonalne” z twardą pianką i kształtem diamentu wręcz utrudniają naukę: mają mały sweet spot, a wolna piłka nie chce z nich lecieć.',
        'Poniżej wyjaśniamy, na co patrzeć przy pierwszym zakupie, i pokazujemy rakiety dla początkujących z aktualnymi cenami w polskich sklepach.',
      ],
      sekcje: [
        { h: 'Kształt: okrągły', p: ['Okrągła rakieta ma sweet spot nisko i blisko środka. Łatwiej nią trafić, a niecentralne uderzenia nie „uciekają”. To najlepszy kształt na naukę, także dla osób przechodzących z tenisa. Kształt łzy też się sprawdzi, jeśli masz już doświadczenie z innym sportem rakietowym.'] },
        { h: 'Miękka pianka (soft EVA, FOAM)', p: ['Miękki rdzeń lepiej oddaje energię przy wolnych uderzeniach, więc piłka leci bez wysiłku. Jest też wygodniejszy dla łokcia. Twarda pianka ma sens dopiero wtedy, gdy uderzasz mocno i chcesz kontroli przy smeczu.'] },
        { h: 'Waga 345–365 g', p: ['Lżejsza rakieta jest szybsza przy siatce i mniej męczy przedramię. Wielu producentów robi wersje „Light”, „CTRL” albo kobiece tych samych modeli. Mężczyźni o silniejszej ręce mogą wybrać 360–370 g.'] },
        { h: 'Włókno szklane czy karbon?', p: ['Włókno szklane jest bardziej elastyczne i wybacza błędy. Karbon (3K, 12K, 18K) jest sztywniejszy, trwalszy i precyzyjniejszy. Na start dobry jest włókno szklane albo karbon 3K z miękką pianką.'] },
      ],
      bledy: [
        'Rakieta w kształcie diamentu „bo ma moc”. Na początku moc daje technika, a diament ma najmniejszy sweet spot.',
        'Twarda pianka i karbon 18K w pierwszej rakiecie. Rakieta będzie „deską”, a ręka szybko to poczuje.',
        'Za ciężka rakieta (375 g i więcej), która po godzinie męczy przedramię.',
        'Brak osłony ramy. Uderzenie o szybę lub sztuczną trawę szybko obija pierwszą rakietę.',
      ],
      faq: [
        { q: 'Ile kosztuje dobra rakieta do padla dla początkującego?', a: 'Sensowna rakieta renomowanej marki kosztuje zwykle 250–500 zł. Modele z poprzedniego rocznika bywają jeszcze tańsze.' },
        { q: 'Okrągła czy łza na start?', a: 'Okrągła daje najwięcej kontroli i wybacza błędy, dlatego jest najbezpieczniejsza. Łzę wybierz, jeśli grałeś wcześniej w tenisa lub squasha i szybko łapiesz technikę.' },
        { q: 'Jaka waga rakiety do padla na początek?', a: 'Dla większości osób 350–365 g. Kobiety i juniorzy często wybierają 340–355 g.' },
        { q: 'Czy można grać w padla rakietą tenisową?', a: 'Nie. Rakieta do padla nie ma naciągu, jest krótsza i ma perforowaną powierzchnię. Rakieta tenisowa nie jest dopuszczona do gry.' },
      ],
    },
    2: {
      wstep: [
        'Grasz regularnie, masz opanowane podstawowe uderzenia i zaczynasz grać bandeje, wolej i smecz. To moment, w którym warto wybrać rakietę pod swoją pozycję na korcie i styl gry, a nie tylko pod budżet.',
        'Poniżej opisujemy, czym kierować się przy drugiej rakiecie, i pokazujemy modele dla średnio zaawansowanych z cenami w polskich sklepach.',
      ],
      sekcje: [
        { h: 'Łza: najbardziej uniwersalny kształt', p: ['Kształt łzy ma sweet spot nieco wyżej niż rakieta okrągła, więc daje więcej mocy przy smeczu, a nadal sporo kontroli w obronie. Większość popularnych rakiet tego poziomu (Nox AT10, Bullpadel Hack, Babolat Viper w wersjach komfortowych) to łzy lub hybrydy.'] },
        { h: 'Prawa czy lewa strona?', p: ['Gracz z lewej strony zwykle kończy punkty smeczem i częściej korzysta z mocy: może wybrać łzę z wyższym balansem albo diament. Gracz z prawej (drive) częściej buduje akcję i broni się: lepiej służy mu okrągła lub łza z niższym balansem.'] },
        { h: 'Pianka średniej twardości', p: ['Pianka średnia (medium EVA) to kompromis między komfortem a kontrolą przy mocnych piłkach. Jeśli masz wrażliwy łokieć, zostań przy miękkiej. Twarda pianka ma sens, gdy uderzasz mocno i chcesz precyzji.'] },
        { h: 'Karbon 3K–12K i powierzchnia', p: ['Na tym etapie warto wybrać rakietę z karbonu: jest trwalsza i precyzyjniejsza. Szorstka (piaskowana, 3D) powierzchnia ułatwia nadawanie rotacji przy bandejach i viborach.'] },
      ],
      bledy: [
        'Diament „do smeczu”, gdy grasz głównie z prawej strony i bronisz.',
        'Kupno topowego modelu w pełnej cenie zamiast poprzedniego rocznika z niemal identycznymi parametrami.',
        'Twarda rakieta przy bolącym łokciu lub nadgarstku.',
        'Pominięcie wagi: różnica 10–15 g jest przy siatce bardzo odczuwalna.',
      ],
      faq: [
        { q: 'Jaka rakieta do padla dla średnio zaawansowanego?', a: 'Najczęściej łza z karbonu i pianką średniej twardości, w cenie ok. 600–1000 zł. Konkretne modele z aktualnymi cenami znajdziesz w zestawieniu poniżej.' },
        { q: 'Czy rakieta z poprzedniego roku jest gorsza?', a: 'Rzadko. Zmiany między rocznikami są często kosmetyczne, a rakieta sprzed roku bywa tańsza o kilkaset złotych.' },
        { q: 'Okrągła, łza czy diament dla gracza z lewej strony?', a: 'Gracze z lewej strony częściej wybierają łzę z wyższym balansem albo diament, bo kończą punkty smeczem. Jeśli dopiero wchodzisz na ten poziom, łza jest bezpieczniejsza.' },
      ],
    },
    3: {
      wstep: [
        'Gracz zaawansowany wybiera rakietę pod konkretne zadania na korcie: smecz „x3” i „x4”, vibora, gra z szyb. Tu różnice między modelami są wyraźne, a ceny topowych rakiet przekraczają często 1000 zł, więc porównanie sklepów daje realne oszczędności.',
        'Lista poniżej to rakiety kierowane do zaawansowanych graczy, w tym modele zawodników z czołówki Premier Padel, z aktualnymi cenami w Polsce.',
      ],
      sekcje: [
        { h: 'Diament, łza czy hybryda?', p: ['Diament i wysoki balans to maksimum mocy przy smeczu, ale mniejszy sweet spot i większe obciążenie ręki. Łza z wysokim balansem (np. modele typu „Attack”) daje dużo mocy przy lepszej kontroli. Wielu zawodników z lewej strony gra diamentem, z prawej łzą.'] },
        { h: 'Twardość i karbon 12K–24K', p: ['Twarda pianka i karbon o większej liczbie włókien dają precyzję przy szybkich wymianach i mocnych uderzeniach. Rakieta jest jednak mniej „sprężysta” przy wolnych piłkach: moc musisz wytworzyć sam.'] },
        { h: 'Regulacja wagi i balansu', p: ['Część rakiet (np. Adidas z systemem Weight Balance, niektóre modele Head i Nox) pozwala zmienić wagę lub balans. To przydatne, gdy grasz na zmianę w hali i na zewnątrz albo na różnych pozycjach.'] },
        { h: 'Rakiety zawodowców', p: ['Modele sygnowane przez zawodników (Tapia, Coello, Galán, Lebrón, Chingotto) są zwykle najdroższe w serii. W sklepach dostępne są też tańsze wersje tych rakiet: z mniej sztywnym karbonem i miękką pianką. Na stronie „Czym grają zawodowcy” sprawdzisz, kto czym gra.'] },
      ],
      bledy: [
        'Wybór najtwardszej rakiety „bo grają nią zawodowcy” bez techniki, która wykorzystuje jej zalety.',
        'Ignorowanie ręki: diament z wysokim balansem przy grze 4–5 razy w tygodniu to prosta droga do łokcia tenisisty.',
        'Zakup bez porównania cen: topowe modele różnią się w polskich sklepach nawet o 300–400 zł.',
        'Brak zapasowej rakiety na turniej.',
      ],
      faq: [
        { q: 'Jaka jest najlepsza rakieta do padla dla zaawansowanych?', a: 'Nie ma jednej. Gracze z lewej strony najczęściej wybierają diament lub łzę z wysokim balansem (np. Metalbone, Hack, AT10 Genius Attack), gracze z prawej łzę lub okrągłą z kontrolą. Porównaj modele na stronach „X vs Y”.' },
        { q: 'Ile kosztuje profesjonalna rakieta do padla?', a: 'W Polsce zwykle 900–1500 zł. Ten sam model różni się ceną między sklepami, a poprzedni rocznik bywa tańszy o kilkaset złotych.' },
        { q: 'Czy twarda rakieta da mi więcej mocy?', a: 'Przy mocnych, szybkich uderzeniach tak: twarda pianka daje kontrolę i „oddaje” mocny smecz. Przy wolnej piłce miękka rakieta daje więcej mocy bez wysiłku.' },
      ],
    },
  },
  squash: {
    1: {
      wstep: [
        'Na początku przygody ze squashem rakieta powinna wybaczać: duża główka, waga, która stabilizuje uderzenie, i trwała rama, bo pierwsze treningi to sporo kontaktów ze ścianą. Rakiety z topu (120 g, zamknięta główka) dają kontrolę, ale wymagają techniki, której jeszcze nie masz.',
        'Poniżej znajdziesz parametry do sprawdzenia, typowe błędy i listę rakiet dla początkujących z aktualnymi cenami w polskich sklepach.',
      ],
      sekcje: [
        { h: 'Waga 135–160 g', p: ['Cięższa rakieta jest stabilniejsza i „sama” przebija piłkę. Na start dobry jest przedział 140–160 g. Gdy grasz regularnie i poprawiasz technikę, lżejsza rakieta (130–140 g) będzie szybsza przy volleyach.'] },
        { h: 'Duża, otwarta główka', p: ['Główka ok. 490–500 cm² z otwartym gardłem (struny sięgają do rączki) daje większą powierzchnię naciągu i więcej mocy. Mniejsza, zamknięta główka to rakieta dla graczy szukających precyzji.'] },
        { h: 'Grafit zamiast aluminium', p: ['Najtańsze rakiety są aluminiowe: bardzo wytrzymałe, ale ciężkie i twarde. Jeśli planujesz grać częściej niż raz na kilka tygodni, wybierz grafit lub kompozyt grafitowy. To wydatek ok. 200–400 zł.'] },
        { h: 'Piłka ma znaczenie', p: ['Początkujący powinni grać piłką z jedną niebieską lub czerwoną kropką: dłużej się odbija i łatwiej ją dogonić. Piłka z dwiema żółtymi kropkami (zawodowa) jest bardzo „martwa” i zniechęca na starcie.'] },
      ],
      bledy: [
        'Kupno lekkiej rakiety 120 g „jak u zawodowców”. Jest szybka, ale mało stabilna i nie wybacza błędów.',
        'Wybór najtańszej rakiety aluminiowej, gdy grasz co tydzień.',
        'Gra bez okularów ochronnych. To tani element, który chroni oczy.',
        'Gra zawodową piłką z dwiema żółtymi kropkami na początku nauki.',
      ],
      faq: [
        { q: 'Jaka rakieta do squasha dla początkującego?', a: 'Rakieta 135–160 g z dużą główką, z grafitu lub kompozytu, w cenie ok. 150–400 zł. Konkretne modele z cenami są w zestawieniu poniżej.' },
        { q: 'Ile kosztuje rakieta do squasha na początek?', a: 'Rozsądna rakieta na start kosztuje 150–350 zł. Rakiety aluminiowe są tańsze, ale cięższe i mniej przyjemne w grze.' },
        { q: 'Jaka piłka do squasha dla początkującego?', a: 'Z jedną niebieską lub czerwoną kropką. Lepiej się odbija i daje więcej czasu na dojście do piłki.' },
      ],
    },
    2: {
      wstep: [
        'Na poziomie średnio zaawansowanym grasz już taktycznie: drop shoty, boasty, długie wymiany. Lżejsza, szybsza rakieta zaczyna dawać przewagę, ale tylko wtedy, gdy masz technikę, by ją wykorzystać.',
        'Poniżej wyjaśniamy, czym różnią się rakiety tego poziomu, i pokazujemy modele z aktualnymi cenami w Polsce.',
      ],
      sekcje: [
        { h: 'Waga 125–140 g', p: ['Lżejsza rakieta to szybsze volleye i łatwiejsza obrona przy ścianie. Zbyt lekka bywa jednak niestabilna przy mocnej piłce rywala. Większość graczy tego poziomu dobrze czuje się w przedziale 125–140 g.'] },
        { h: 'Balans', p: ['Balans w główce dodaje mocy, w rączce daje zwrotność i kontrolę przy krótkich piłkach. Lekka rakieta z balansem w główce to popularny kompromis: jest szybka, a mimo to „ciągnie” piłkę.'] },
        { h: 'Otwarta czy zamknięta główka', p: ['Otwarta główka (bez mostka) ma większą powierzchnię naciągu i daje moc i rotację. Zamknięta jest stabilniejsza i daje precyzję. Wersje SB (smart bridge) w rakietach Head to modele z otwartą główką.'] },
        { h: 'Naciąg', p: ['Fabryczny naciąg jest zwykle przeciętny. Cieńszy naciąg (1,10–1,20 mm) daje lepsze czucie i rotację, grubszy jest trwalszy. Regularna wymiana naciągu daje więcej niż zmiana rakiety.'] },
      ],
      bledy: [
        'Przesiadka od razu na 115–120 g.',
        'Ocena rakiety po fabrycznym naciągu.',
        'Kupno modelu z zamkniętą główką, gdy brakuje Ci mocy.',
        'Pominięcie owijki: zużyta owijka zmienia chwyt i kontrolę.',
      ],
      faq: [
        { q: 'Jaka waga rakiety do squasha dla średnio zaawansowanego?', a: 'Najczęściej 125–140 g. Lżej, jeśli grasz szybko przy przedniej ścianie, ciężej, jeśli szukasz stabilności.' },
        { q: 'Otwarta czy zamknięta główka?', a: 'Otwarta daje więcej mocy i rotacji, zamknięta więcej kontroli. Na tym poziomie większość graczy dobrze odnajdzie się z otwartą.' },
        { q: 'Ile kosztuje dobra rakieta do squasha?', a: 'Rakiety średniej półki kosztują w Polsce ok. 350–650 zł. Najwięcej za swoją cenę dają często modele z poprzedniego roku.' },
      ],
    },
    3: {
      wstep: [
        'Zaawansowani gracze wybierają rakietę pod styl: kontrola i precyzja przy przedniej ścianie albo moc i długie wymiany. Lekkie rakiety 115–125 g są najszybsze, ale wymagają czystej techniki i dobrze dobranego naciągu.',
        'Lista poniżej to rakiety dla zaawansowanych, w tym modele zawodników z czołówki PSA, z aktualnymi cenami w polskich sklepach.',
      ],
      sekcje: [
        { h: 'Kontrola czy moc?', p: ['Modele kontrolne (np. Tecnifibre Carboflex, Head Radical) mają zwykle zamkniętą główkę i są bardziej przewidywalne. Modele mocowe (Tecnifibre Slash, Head Speed) mają otwartą główkę i więcej „sprężyny”.'] },
        { h: 'Waga 115–130 g', p: ['Najlżejsze rakiety są najszybsze w wymianach przy ścianie. Część zawodników dociąża jednak rakiety, by zyskać stabilność. Liczy się czucie, nie liczba na rączce.'] },
        { h: 'Dwie identyczne rakiety', p: ['W squashu naciągi zrywają się często, a rakiety pękają po kontakcie ze ścianą. Na turnieje warto mieć dwie identyczne ramy z tym samym naciągiem.'] },
      ],
      bledy: [
        'Najlżejsza rakieta bez sprawdzenia, czy daje stabilność przy Twoim stylu.',
        'Ten sam naciąg i napięcie przez cały sezon.',
        'Zakup bez porównania cen: modele topowe różnią się między sklepami o kilkadziesiąt do kilkuset złotych.',
      ],
      faq: [
        { q: 'Jaką rakietą grają najlepsi squashowi zawodowcy?', a: 'Czołówka rankingu PSA gra najczęściej rakietami Tecnifibre, Head, Dunlop i Harrow. Pełną listę znajdziesz na stronie „Czym grają zawodowcy”.' },
        { q: 'Ile ważą rakiety zawodowców?', a: 'Najczęściej 115–135 g (bez naciągu), ale zawodnicy często je dociążają.' },
        { q: 'Ile kosztuje topowa rakieta do squasha?', a: 'Zwykle 500–900 zł w polskich sklepach, zależnie od modelu i rocznika.' },
      ],
    },
  },
};

// ---------------- DOBÓR WG BUDŻETU ----------------
export const tresciBudzet = {
  tenis: {
    300: { wstep: 'Do 300 zł kupisz rakietę na start albo rakietę dla juniora. To przedział, w którym kluczowe jest unikanie ciężkich rakiet aluminiowych: za tę kwotę znajdziesz już lekkie ramy z grafitu lub kompozytu znanych marek, często fabrycznie naciągnięte.', uwaga: 'Sprawdź, czy rakieta jest naciągnięta. Dla dzieci wybieraj rakietę po długości (19–26 cali), nie po cenie.' },
    500: { wstep: 'Do 500 zł kupisz już pełnoprawną rakietę grafitową: lżejszą wersję popularnej serii (Lite, Team, L) albo poprzedni rocznik modelu, który kosztował kiedyś dużo więcej. To najczęstszy budżet na pierwszą „prawdziwą” rakietę.', uwaga: 'W tym budżecie często trafiają się wersje Team i Lite topowych serii: mają tę samą technologię, ale mniejszą wagę i są łatwiejsze dla rekreacyjnych graczy.' },
    800: { wstep: 'Do 800 zł mieści się większość rakiet dla średnio zaawansowanych, w tym standardowe wersje (MP) najpopularniejszych serii z poprzednich roczników. To przedział, w którym porównanie cen między sklepami daje największe różnice.', uwaga: 'Rakiety z tej półki zwykle sprzedawane są bez naciągu: doliczyć trzeba 50–120 zł.' },
    1000: { wstep: 'Do 1000 zł kupisz większość aktualnych topowych ram: Pure Drive, Pure Aero, Blade, Speed czy EZONE, często w promocyjnej cenie lub w wersji sprzed roku.', uwaga: 'Najnowsze roczniki kosztują w dniu premiery najwięcej. Po kilku miesiącach ceny w sklepach wyraźnie spadają.' },
    1500: { wstep: 'Do 1500 zł mieszczą się praktycznie wszystkie rakiety tenisowe, łącznie z najnowszymi wersjami zawodowymi i edycjami limitowanymi. Wyższa cena nie oznacza tu „lepszej” rakiety, tylko nowszy rocznik albo inną specyfikację.', uwaga: 'Zamiast drugiej, droższej rakiety rozważ dwie identyczne ramy tańszego modelu: gracze turniejowi zawsze mają zapasową.' },
  },
  padel: {
    300: { wstep: 'Do 300 zł kupisz rakietę na pierwsze gry: zwykle okrągłą, z włókna szklanego i miękką pianką. To dobra opcja, jeśli dopiero sprawdzasz, czy padel Ci się spodoba, albo kupujesz rakietę do gry kilka razy w sezonie.', uwaga: 'W tym budżecie unikaj rakiet „pro wyglądających” bez marki: mają zwykle twardą piankę i słabą jakość wykończenia.' },
    500: { wstep: 'Do 500 zł kupisz bardzo dobrą rakietę na start i pierwszy rok gry: okrągłą lub łzę z miękką pianką, często z domieszką karbonu. To najpopularniejszy budżet wśród osób, które zaczynają grać regularnie.', uwaga: 'Szukaj rakiet z poprzedniego rocznika: tańsze o 100–200 zł przy niemal identycznych parametrach.' },
    800: { wstep: 'Do 800 zł kupisz rakietę z karbonu dla średnio zaawansowanego gracza, często poprzednią wersję modelu z topu. To przedział, w którym jakość rośnie najszybciej względem ceny.', uwaga: 'Zwróć uwagę na twardość pianki: rakiety z tej półki bywają już twarde, co nie każdemu odpowiada.' },
    1000: { wstep: 'Do 1000 zł kupisz większość rakiet zawodników z czołówki w wersjach z poprzedniego roku albo tańsze warianty aktualnych serii (np. wersje 12K zamiast 18K).', uwaga: 'Ten sam model potrafi kosztować w polskich sklepach 200–400 zł mniej lub więcej: porównaj ceny przed zakupem.' },
    1500: { wstep: 'Do 1500 zł mieszczą się praktycznie wszystkie rakiety do padla, w tym najnowsze modele zawodników i edycje limitowane. Wyższa cena to najczęściej nowszy rocznik i twardsza konstrukcja, nie zawsze lepsza rakieta dla Ciebie.', uwaga: 'Topowe modele są projektowane dla graczy zaawansowanych. Jeśli grasz rekreacyjnie, tańsza rakieta z miękką pianką może dać Ci więcej.' },
  },
  squash: {
    300: { wstep: 'Do 300 zł kupisz rakietę na start z grafitu lub kompozytu, a także wiele rakiet juniorskich. To wystarczający budżet dla osób grających rekreacyjnie raz w tygodniu.', uwaga: 'Rakiety aluminiowe są tańsze, ale cięższe. Jeśli grasz regularnie, dołóż do grafitu.' },
    500: { wstep: 'Do 500 zł kupisz rakietę dla średnio zaawansowanego gracza, często z serii używanych w turniejach, w wersji z poprzedniego roku.', uwaga: 'Zwróć uwagę na wagę i kształt główki: w tym budżecie znajdziesz zarówno rakiety szybkie (120–130 g), jak i stabilne (140 g i więcej).' },
    800: { wstep: 'Do 800 zł mieści się większość topowych rakiet do squasha, w tym modele zawodników z czołówki PSA.', uwaga: 'Ten sam model różni się ceną między sklepami: porównanie kilku ofert to często oszczędność 50–150 zł.' },
    1000: { wstep: 'Do 1000 zł kupisz praktycznie każdą rakietę do squasha dostępną w Polsce, łącznie z najnowszymi rocznikami.', uwaga: 'W squashu warto kupić dwie identyczne rakiety: rama potrafi pęknąć po uderzeniu o ścianę.' },
    1500: { wstep: 'Do 1500 zł mieści się każda rakieta do squasha, a często zostaje budżet na zapasową ramę, naciąg i okulary ochronne.', uwaga: 'Zamiast jednej najdroższej rakiety lepiej kupić dwie identyczne z topu.' },
  },
};

// Wspólne FAQ budżetowe (z podstawieniem kwoty).
export const faqBudzet = (s, b) => [
  { q: `Jaka ${s.rakieta} do ${b} zł jest najlepsza?`, a: `Nie ma jednej najlepszej: zależy od poziomu i stylu gry. Na górze zestawienia jest model, który najlepiej łączy cenę, popularność i dostępność w polskich sklepach. Pod listą znajdziesz też propozycje „najtaniej”, „dla kontroli” i inne.` },
  { q: `Gdzie najtaniej kupić ${s.rakieta.replace('rakieta', 'rakietę')} do ${b} zł?`, a: 'Przy każdej rakiecie podajemy najniższą cenę, którą sprawdziliśmy w polskich sklepach, z datą sprawdzenia. Na karcie rakiety jest pełna lista sklepów od najtańszego.' },
  { q: 'Skąd bierzecie ceny?', a: 'Z publicznych cenników i feedów produktowych polskich sklepów. Ceny odświeżamy regularnie, ale przed zakupem zawsze sprawdź cenę w sklepie.' },
];

// ---------------- PREZENTY (kategoria budżet) ----------------
export const prezenty = {
  tenis: {
    slug: 'prezent-dla-tenisisty',
    tytul: 'Prezent dla tenisisty: pomysły na święta 2026 od 30 do 1500 zł',
    seo: 'Prezent dla tenisisty – pomysły na święta 2026 (z cenami)',
    opis: 'Co kupić tenisiście na święta? Pomysły od drobiazgów do 100 zł po rakiety zawodników, z aktualnymi cenami w polskich sklepach i podpowiedzią, jak dobrać rakietę na prezent.',
    gracz: 'tenisisty', gracze: 'tenisistów',
    male: [
      ['Piłki tenisowe (tuba lub karton)', 'Zużywają się szybko, więc zawsze się przydadzą. Tuba 4 piłek markowych to ok. 30–60 zł, karton 18–24 tub to prezent, który starczy na cały sezon.'],
      ['Owijki wierzchnie (overgrip)', 'Gracz regularny zmienia owijkę co kilka treningów. Paczka 3–12 owijek ulubionej marki to trafiony drobiazg.'],
      ['Usługa naciągu (bon w klubie lub sklepie)', 'Dobry naciąg z usługą kosztuje zwykle 60–150 zł. To prezent, który realnie poprawia grę, a mało kto kupuje go sobie sam.'],
      ['Tłumik drgań, opaski, czapka z daszkiem', 'Tanie dodatki, które warto dołożyć do większego prezentu.'],
      ['Godzina z trenerem lub karnet na kort', 'Zimą kort w hali jest drogi. Bon na kilka godzin gry albo lekcję z trenerem ucieszy każdego tenisistę. Kluby w Twoim mieście znajdziesz w zakładce Kluby.'],
    ],
    srednie: [
      ['Torba lub plecak na rakiety', 'Torby na 3–6 rakiet z komorą termiczną kosztują zwykle 200–500 zł.'],
      ['Buty tenisowe', 'Ryzykowny prezent bez znajomości rozmiaru i typu nawierzchni (mączka, hala, twarda). Lepiej dać bon do sklepu.'],
    ],
    rozmiar: 'Rozmiar uchwytu podaje się w skali 0–5 (L0–L5). Najczęściej: kobiety 1–2, mężczyźni 2–3. Rozmiar jest zwykle wydrukowany na dole rączki obecnej rakiety albo na naklejce przy denku. Jeśli nie wiesz, wybierz mniejszy: owijką łatwo go pogrubić.',
  },
  padel: {
    slug: 'prezent-dla-padlisty',
    tytul: 'Prezent dla padlisty: pomysły na święta 2026 od 30 do 1500 zł',
    seo: 'Prezent dla padlisty – pomysły na święta 2026 (z cenami)',
    opis: 'Co kupić osobie, która gra w padla? Pomysły od drobiazgów do 100 zł po rakiety zawodników Premier Padel, z aktualnymi cenami w polskich sklepach i podpowiedzią, jak dobrać rakietę na prezent.',
    gracz: 'padlisty', gracze: 'padlistów',
    male: [
      ['Piłki do padla', 'Piłki do padla szybko tracą ciśnienie. Kilka tub markowych piłek to praktyczny prezent za ok. 30–100 zł.'],
      ['Osłona ramy (protektor)', 'Taśma chroniąca górę rakiety przed uderzeniami o szybę i sztuczną trawę. Kosztuje kilkanaście–kilkadziesiąt złotych, a przedłuża życie rakiety.'],
      ['Owijki i pokrowiec termiczny', 'Owijki zużywają się szybko, a pokrowiec chroni rakietę przed temperaturą, gdy zostaje w aucie.'],
      ['Bon na kort lub lekcję z trenerem', 'Godzina kortu do padla w hali kosztuje zimą sporo. Bon na grę albo lekcję ucieszy każdego, kto gra regularnie. Kluby znajdziesz w zakładce Kluby.'],
      ['Opaski, frotki, czapka', 'Tanie dodatki do większego prezentu.'],
    ],
    srednie: [
      ['Plecak lub torba do padla', 'Z komorą na 2–3 rakiety i osobną kieszenią na buty, zwykle 150–450 zł.'],
      ['Buty do padla', 'Padel wymaga butów z bieżnikiem „jodełka” na sztuczną trawę z piaskiem. Bez znajomości rozmiaru lepiej dać bon.'],
    ],
    rozmiar: 'Rakiety do padla nie mają rozmiarów uchwytu jak w tenisie, więc łatwiej je kupić na prezent. Najważniejsze są poziom gry, kształt i waga. Jeśli nie wiesz, czym gra obdarowywany, wybierz uniwersalną łzę z pianką średniej twardości albo okrągłą rakietę dla osób początkujących.',
  },
  squash: {
    slug: 'prezent-dla-squashisty',
    tytul: 'Prezent dla squashisty: pomysły na święta 2026 od 30 do 1000 zł',
    seo: 'Prezent dla squashisty – pomysły na święta 2026 (z cenami)',
    opis: 'Co kupić osobie, która gra w squasha? Pomysły od piłek i okularów ochronnych po rakiety zawodników PSA, z aktualnymi cenami w polskich sklepach.',
    gracz: 'squashisty', gracze: 'squashistów',
    male: [
      ['Piłki do squasha', 'Dobierz kropkę do poziomu: jedna niebieska lub czerwona dla początkujących, jedna żółta dla średnio zaawansowanych, dwie żółte dla zaawansowanych.'],
      ['Okulary ochronne', 'Najważniejszy element bezpieczeństwa w squashu, a wielu graczy ich nie ma. Wybierz model z certyfikatem (np. ASTM F803), zwłaszcza dla dzieci.'],
      ['Owijki', 'W squashu owijka zużywa się szybko. Paczka ulubionych owijek zawsze się przyda.'],
      ['Bon na kort lub trening', 'Godziny na korcie do squasha w hali to stały wydatek każdego gracza. Kluby znajdziesz w zakładce Kluby.'],
    ],
    srednie: [
      ['Torba sportowa', 'Squashowe torby mieszczą 2–6 rakiet i ubrania na zmianę, zwykle 150–400 zł.'],
      ['Buty halowe', 'Squash wymaga butów z podeszwą non-marking. Bez znajomości rozmiaru lepiej dać bon.'],
    ],
    rozmiar: 'Rakiety do squasha mają zwykle jeden standardowy rozmiar uchwytu, więc łatwo kupić je na prezent. Najważniejsza jest waga: dla początkujących 135–160 g, dla regularnie grających 120–140 g.',
  },
};

export const faqPrezent = (s, p) => [
  { q: `Co kupić ${p.gracz} na święta do 100 zł?`, a: `Piłki, owijki, ${s.id === 'padel' ? 'osłonę ramy' : s.id === 'squash' ? 'okulary ochronne' : 'usługę naciągu'} albo bon na godzinę gry na korcie. To rzeczy, które zużywają się najszybciej i zawsze się przydadzą.` },
  { q: `Czy kupować rakietę na prezent, nie znając parametrów?`, a: `Można, jeśli wybierzesz bezpieczny, uniwersalny model i sklep z wygodnym zwrotem. Przy zakupie przez internet masz 14 dni na odstąpienie od umowy, a wiele sklepów wydłuża ten termin w okresie świątecznym: sprawdź regulamin przed zakupem.` },
  { q: 'Do kiedy zamówić prezent, żeby zdążył przed świętami?', a: 'Sklepy podają własne terminy gwarantowanej dostawy przed Wigilią, zwykle ok. 18–21 grudnia przy dostawie kurierem. Sprawdź termin w sklepie i zostaw sobie zapas, a w ostatniej chwili wybierz sklep z odbiorem osobistym w Twoim mieście (zakładka Dystrybutorzy).' },
  { q: 'Czy bon podarunkowy to dobry pomysł?', a: 'Tak, zwłaszcza na buty i ubrania, gdzie liczy się rozmiar. Rakietę warto wybrać samemu albo razem z osobą obdarowywaną.' },
];

// ---------------- PORADNIKI SPECJALNE (kategoria poziom, nieprzypięte) ----------------
export const specjalne = {
  'tenis/rakieta-tenisowa-dla-dziecka': {
    sport: 'tenis', kategoria: 'poziom',
    tytul: 'Rakieta tenisowa dla dziecka: jaki rozmiar do wieku i wzrostu?',
    seo: 'Rakieta tenisowa dla dziecka – rozmiar do wieku i wzrostu (tabela)',
    opis: 'Jak dobrać rakietę tenisową dla dziecka: tabela długości (19–26 cali) do wieku i wzrostu, na co uważać i rakiety juniorskie z aktualnymi cenami w polskich sklepach.',
    wstep: [
      'Rakieta dla dziecka to nie zmniejszona wersja rakiety dla dorosłych „na wyrost”. Za długa i za ciężka rakieta psuje technikę i męczy rękę. Za krótka nie pozwala grać z pełnym zamachem. Najważniejszy parametr to długość, podawana w calach (19, 21, 23, 25, 26), a o wyborze decyduje bardziej wzrost niż wiek.',
      'Poniżej znajdziesz tabelę rozmiarów, prosty test „przy nodze” i rakiety juniorskie podzielone na długości, z aktualnymi cenami w polskich sklepach.',
    ],
    tabela: {
      naglowki: ['Długość rakiety', 'Wiek (orientacyjnie)', 'Wzrost dziecka'],
      wiersze: [['19 cali (48 cm)', '2–4 lata', 'do ok. 100 cm'], ['21 cali (53 cm)', '4–6 lat', '100–115 cm'], ['23 cale (58 cm)', '6–8 lat', '115–130 cm'], ['25 cali (63 cm)', '8–10 lat', '130–145 cm'], ['26 cali (66 cm)', '10–12 lat', '145–155 cm'], ['27 cali (68,5 cm, dorosła)', 'od ok. 12 lat', 'od ok. 155 cm']],
      zrodlo: 'Tabela orientacyjna według zaleceń producentów. Granice między rozmiarami są płynne.',
    },
    sekcje: [
      { h: 'Test „przy nodze”', p: ['Dziecko stoi prosto, z ręką swobodnie opuszczoną, i trzyma rakietę za koniec rączki, główką w dół. Główka powinna kończyć się tuż nad ziemią (1–3 cm). Jeśli dotyka podłoża, rakieta jest za długa.'] },
      { h: 'Aluminium czy grafit?', p: ['Rakiety 19–23 cale są zwykle aluminiowe i to w zupełności wystarcza. Przy 25 i 26 calach, gdy dziecko trenuje regularnie, warto wybrać grafit lub kompozyt: jest lżejszy, lepiej tłumi drgania i przypomina rakietę dorosłą.'] },
      { h: 'Piłki do wieku', p: ['Dzieci grają piłkami o obniżonym ciśnieniu: czerwonymi (najmłodsi, mały kort), pomarańczowymi i zielonymi (starsze dzieci). Wolniejsza piłka ułatwia naukę prawidłowego zamachu.'] },
      { h: 'Na wyrost? Raczej nie', p: ['Rakieta „na dwa lata” jest przez pierwszy rok za długa i za ciężka. Dzieci rosną szybko, ale rakiety juniorskie kosztują niewiele: lepiej wymienić ją po sezonie.'] },
    ],
    faq: [
      { q: 'Jaka rakieta tenisowa dla 6-latka?', a: 'Najczęściej 21 lub 23 cale, zależnie od wzrostu (100–115 cm: 21 cali, 115–130 cm: 23 cale).' },
      { q: 'Jaka rakieta tenisowa dla 10-latka?', a: 'Zwykle 25 cali, a przy wzroście powyżej ok. 145 cm 26 cali.' },
      { q: 'Od kiedy dziecko może grać rakietą dla dorosłych?', a: 'Zwykle od ok. 11–13 lat i 150–155 cm wzrostu. Na początek lekka rama (255–270 g).' },
      { q: 'Ile kosztuje rakieta tenisowa dla dziecka?', a: 'Rakiety 19–23 cale kosztują zwykle 100–200 zł, juniorskie 25–26 cali z grafitu 200–450 zł.' },
    ],
  },
  'tenis/rakieta-tenisowa-na-lokiec-tenisisty': {
    sport: 'tenis', kategoria: 'poziom',
    tytul: 'Rakieta przy łokciu tenisisty: jak wybrać rakietę przyjazną dla ręki',
    seo: 'Rakieta tenisowa na łokieć tenisisty – jaką wybrać? (lista z cenami)',
    opis: 'Jaka rakieta tenisowa przy łokciu tenisisty: sztywność (RA), waga, główka i naciąg. Lista rakiet przyjaznych dla ręki z aktualnymi cenami w polskich sklepach.',
    wstep: [
      'Łokieć tenisisty (zapalenie nadkłykcia bocznego) ma wiele przyczyn: technikę, przeciążenie, wiek. Sprzęt jej nie wyleczy, ale źle dobrana rakieta i naciąg potrafią ją pogłębić. Jeśli boli Cię łokieć, najpierw skonsultuj się z lekarzem lub fizjoterapeutą. Ten poradnik dotyczy tylko sprzętu.',
      'Poniżej wyjaśniamy, które parametry rakiety mają znaczenie dla ręki, i pokazujemy rakiety o niższej sztywności z cenami w polskich sklepach.',
    ],
    sekcje: [
      { h: 'Sztywność ramy (RA): im niżej, tym łagodniej', p: ['Sztywna rama (68–72 RA) przenosi więcej drgań na rękę. Rakiety poniżej ok. 65 RA są elastyczniejsze i łagodniejsze dla stawów. W zestawieniu poniżej są wyłącznie ramy o sztywności do 64 RA.'] },
      { h: 'Waga: nie za lekka', p: ['Intuicja podpowiada lekką rakietę, ale zbyt lekka rama (poniżej ok. 280 g) słabiej pochłania energię piłki i więcej drgań trafia do ręki. Rakieta 290–305 g jest zwykle stabilniejsza i bezpieczniejsza dla łokcia, o ile nie męczy Cię w zamachu.'] },
      { h: 'Naciąg jest równie ważny', p: ['Twardy poliester w wysokim napięciu to częsty winowajca. Przy problemach z łokciem warto wybrać multifilament albo naciąg naturalny i zmniejszyć napięcie o 1–2 kg. Tłumik drgań zmienia dźwięk i odczucie, ale nie zastąpi miękkiego naciągu.'] },
      { h: 'Uchwyt', p: ['Za mały uchwyt wymusza mocniejsze ściskanie rakiety, co obciąża przedramię. Jeśli wahasz się między rozmiarami, przy problemach z łokciem wybierz większy.'] },
    ],
    faq: [
      { q: 'Jaka sztywność rakiety przy łokciu tenisisty?', a: 'Zwykle poleca się ramy poniżej ok. 65 RA. Rakiety z naszego zestawienia mają sztywność do 64 RA.' },
      { q: 'Czy tłumik drgań pomaga na łokieć tenisisty?', a: 'Tłumik zmniejsza drgania naciągu i zmienia dźwięk, ale ma niewielki wpływ na drgania ramy. Większe znaczenie ma elastyczna rama, miękki naciąg i niższe napięcie.' },
      { q: 'Czy lżejsza rakieta jest lepsza na łokieć?', a: 'Niekoniecznie. Zbyt lekka rama słabiej tłumi uderzenie. Bezpieczniejsza jest rakieta średniej wagi (290–305 g) o niskiej sztywności.' },
    ],
  },
  'padel/rakieta-do-padla-na-lokiec': {
    sport: 'padel', kategoria: 'poziom',
    tytul: 'Rakieta do padla przy bolącym łokciu: miękka pianka i niski balans',
    seo: 'Rakieta do padla na łokieć tenisisty – jaką wybrać? (z cenami)',
    opis: 'Jaka rakieta do padla przy łokciu tenisisty: miękka pianka, okrągły kształt, waga i balans. Rakiety przyjazne dla ręki z aktualnymi cenami w polskich sklepach.',
    wstep: [
      'Padel jest uznawany za łagodny dla stawów, ale twarda rakieta z wysokim balansem i gra kilka razy w tygodniu potrafią przeciążyć łokieć. Jeśli boli Cię ręka, najpierw skonsultuj się z fizjoterapeutą. Ten poradnik dotyczy tylko wyboru sprzętu.',
      'Poniżej znajdziesz parametry, które mają znaczenie, i rakiety z miękkim rdzeniem w kształcie okrągłym lub łzy, z cenami w polskich sklepach.',
    ],
    sekcje: [
      { h: 'Miękka pianka (soft EVA, FOAM)', p: ['Miękki rdzeń pochłania więcej energii uderzenia i mniej drgań trafia do ręki. To najważniejszy parametr przy problemach z łokciem.'] },
      { h: 'Kształt i balans', p: ['Okrągła rakieta lub łza z niskim lub średnim balansem jest łatwiejsza w prowadzeniu i nie „ciągnie” ręki przy smeczu. Diament z wysokim balansem obciąża przedramię najbardziej.'] },
      { h: 'Waga 350–365 g', p: ['Lżejsza rakieta mniej męczy, ale zbyt lekka słabiej tłumi uderzenie. Dla większości osób z problemami z łokciem dobry jest przedział 350–365 g.'] },
      { h: 'Technika i rozgrzewka', p: ['Najczęstsza przyczyna bólu to zbyt mocne ściskanie rakiety i uderzanie samym nadgarstkiem. Kilka lekcji z trenerem często pomaga bardziej niż zmiana sprzętu.'] },
    ],
    faq: [
      { q: 'Jaka rakieta do padla na łokieć tenisisty?', a: 'Okrągła lub łza z miękką pianką (soft EVA lub FOAM), z niskim lub średnim balansem, o wadze ok. 350–365 g.' },
      { q: 'Czy twarda rakieta do padla szkodzi na łokieć?', a: 'Twarda pianka przenosi więcej drgań. Przy problemach z ręką lepiej wybrać miękki rdzeń.' },
      { q: 'Czy włókno szklane jest lepsze dla łokcia niż karbon?', a: 'Włókno szklane jest bardziej elastyczne i zwykle łagodniejsze dla ręki. Karbon 3K z miękką pianką też jest dobrym wyborem.' },
    ],
  },
  'padel/rakieta-do-padla-dla-kobiety': {
    sport: 'padel', kategoria: 'poziom',
    tytul: 'Rakieta do padla dla kobiety: lżejsza, ale nie zawsze „damska”',
    seo: 'Rakieta do padla dla kobiety – jaką wybrać? (ranking z cenami)',
    opis: 'Jaka rakieta do padla dla kobiety: waga, kształt i pianka. Lekkie rakiety i modele z serii kobiecych z aktualnymi cenami w polskich sklepach.',
    wstep: [
      'Rakieta „damska” to zwykle lżejsza wersja popularnego modelu (Woman, W, Light, CTRL), czasem w innych kolorach. Nie trzeba się jednak ograniczać do serii kobiecych: liczą się waga, kształt i twardość pianki, a nie napis na ramie.',
      'Poniżej podpowiadamy, czym się kierować, i pokazujemy lżejsze rakiety oraz modele z serii kobiecych z cenami w polskich sklepach.',
    ],
    sekcje: [
      { h: 'Waga 340–360 g', p: ['Większość kobiet gra rakietami 340–360 g. Lżejsza rakieta jest szybsza przy siatce i mniej męczy przedramię. Zawodniczki z czołówki grają często rakietami 355–365 g, ale mają mocną, wytrenowaną rękę.'] },
      { h: 'Kształt: okrągły lub łza', p: ['Na początek okrągła, gdy grasz regularnie: łza. Diament daje moc, ale wymaga siły i techniki.'] },
      { h: 'Pianka: miękka lub średnia', p: ['Miękka pianka daje moc przy wolniejszych uderzeniach i chroni łokieć. Średnia to dobry wybór dla graczek średnio zaawansowanych.'] },
      { h: 'Modele zawodniczek', p: ['Rakiety sygnowane przez zawodniczki Premier Padel (np. serie Bullpadel Vertex W czy Pearl) to często te same konstrukcje co męskie, w lżejszej wersji.'] },
    ],
    faq: [
      { q: 'Jaka waga rakiety do padla dla kobiety?', a: 'Najczęściej 340–360 g. Zaawansowane zawodniczki grają czasem rakietami do ok. 365 g.' },
      { q: 'Czy kobieta może grać rakietą „męską”?', a: 'Tak. Rakiety nie mają płci: ważne są waga, kształt i twardość. Wiele kobiet gra standardowymi modelami.' },
      { q: 'Jaka rakieta do padla dla kobiety na start?', a: 'Okrągła, z miękką pianką, o wadze ok. 340–355 g.' },
    ],
  },

  'padel/rakieta-do-padla-dla-dziecka': {
    sport: 'padel', kategoria: 'poziom',
    tytul: 'Rakieta do padla dla dziecka i juniora: waga, rozmiar, ceny',
    seo: 'Rakieta do padla dla dziecka – jaką wybrać? (juniorskie modele z cenami)',
    opis: 'Jak dobrać rakietę do padla dla dziecka: od kiedy rakieta juniorska, jaka waga i kiedy przejść na rakietę dorosłą. Juniorskie modele z aktualnymi cenami w polskich sklepach.',
    wstep: [
      'Rakieta do padla dla dorosłych waży zwykle 350–375 g. Dla dziecka to za dużo: ręka szybko się męczy, a uderzenia robią się „z nadgarstka”. Dlatego producenci robią rakiety juniorskie: krótsze lub tej samej długości, ale lżejsze, zwykle 300–320 g, z miękką pianką.',
      'Poniżej znajdziesz, kiedy wybrać rakietę juniorską, a kiedy lżejszą rakietę dorosłą, i listę modeli z aktualnymi cenami w polskich sklepach.',
    ],
    sekcje: [
      { h: 'Do ok. 12 lat: rakieta juniorska', p: ['Rakiety juniorskie (Junior, Jr, Girl) ważą 300–320 g i mają miękką piankę. Często to młodsze wersje rakiet zawodników, np. Coello Junior czy Vertex Jr, co dla dziecka bywa dodatkową motywacją.'] },
      { h: 'Od ok. 12–13 lat: lekka rakieta dorosła', p: ['Gdy dziecko ma ok. 150 cm wzrostu i gra regularnie, może przejść na lekką rakietę dorosłą (340–355 g), najlepiej okrągłą z miękką pianką. Dobre są wersje Light, CTRL i kobiece popularnych modeli.'] },
      { h: 'Bezpieczeństwo', p: ['Rakieta do padla ma pasek na nadgarstek: dziecko zawsze powinno go zakładać. Osłona ramy (protektor) chroni rakietę przed uderzeniami o szybę i podłoże.'] },
    ],
    faq: [
      { q: 'Od ilu lat dziecko może grać w padla?', a: 'Kluby prowadzą zajęcia już od ok. 5–6 lat. Na start wystarczy rakieta juniorska 300–320 g.' },
      { q: 'Ile kosztuje rakieta do padla dla dziecka?', a: 'Rakiety juniorskie renomowanych marek kosztują w Polsce zwykle 200–350 zł.' },
      { q: 'Czy dziecko może grać rakietą dorosłą?', a: 'Od ok. 12–13 lat tak, jeśli to lekka rakieta (340–355 g) z miękką pianką. Młodszym dzieciom lepiej służy rakieta juniorska.' },
    ],
  },
  'squash/rakieta-do-squasha-dla-dziecka': {
    sport: 'squash', kategoria: 'poziom',
    tytul: 'Rakieta do squasha dla dziecka: krótsza, lżejsza, z dużą główką',
    seo: 'Rakieta do squasha dla dziecka – jaką wybrać? (z cenami)',
    opis: 'Jak dobrać rakietę do squasha dla dziecka: rakiety juniorskie, kiedy przejść na dorosłą, piłka i okulary ochronne. Modele z aktualnymi cenami w polskich sklepach.',
    wstep: [
      'Standardowa rakieta do squasha ma 68,5 cm długości. Młodszym dzieciom trudno nią manewrować w ciasnym korcie, dlatego producenci robią krótsze rakiety juniorskie. Starsze dzieci i nastolatki zwykle grają już lekką rakietą dorosłą z dużą główką.',
      'Poniżej znajdziesz zasady wyboru i rakiety juniorskie oraz lekkie rakiety na start, z aktualnymi cenami w polskich sklepach.',
    ],
    sekcje: [
      { h: 'Do ok. 10–11 lat: rakieta juniorska', p: ['Rakiety Junior są krótsze (ok. 58–63 cm) i lżejsze. Łatwiej nimi trafić i nie uderzają o ściany przy zamachu.'] },
      { h: 'Starsze dzieci: lekka rakieta dorosła', p: ['Od ok. 11–12 lat dzieci zwykle grają pełnowymiarową rakietą. Dobra jest rakieta z dużą główką i wagą ok. 130–150 g, z grafitu lub kompozytu.'] },
      { h: 'Okulary ochronne to podstawa', p: ['W squashu piłka i rakieta poruszają się bardzo blisko twarzy. Dzieci powinny grać w okularach z certyfikatem (np. ASTM F803). W wielu krajach są obowiązkowe w turniejach juniorskich.'] },
      { h: 'Piłka do nauki', p: ['Na początek piłka z jedną niebieską lub czerwoną kropką albo większa piłka treningowa. Odbija się wyżej i daje dziecku więcej czasu.'] },
    ],
    faq: [
      { q: 'Od ilu lat można grać w squasha?', a: 'Zajęcia dla dzieci prowadzi się zwykle od ok. 6–7 lat, na krótszych rakietach i wolniejszych piłkach.' },
      { q: 'Ile kosztuje rakieta do squasha dla dziecka?', a: 'Rakiety juniorskie kosztują zwykle 100–300 zł.' },
      { q: 'Czy dziecko musi grać w okularach?', a: 'Zdecydowanie warto. To tani element, który chroni oczy przed piłką i rakietą.' },
    ],
  },
  'tenis/rakieta-igi-swiatek': {
    sport: 'tenis', kategoria: 'recenzja',
    tytul: 'Rakieta Igi Świątek: Tecnifibre Tempo – wszystkie wersje i ceny',
    seo: 'Rakieta Igi Świątek – Tecnifibre Tempo: wersje, parametry, ceny',
    opis: 'Jaką rakietą gra Iga Świątek? Tecnifibre Tempo: wersje dla dorosłych i dzieci (Tempo Iga 19–26), czym się różnią i ile kosztują w polskich sklepach.',
    wstep: [
      'Iga Świątek gra rakietą Tecnifibre z serii Tempo, a Tecnifibre sprzedaje całą rodzinę rakiet z jej nazwiskiem: od wersji turniejowych po rakiety dla dzieci (Tempo Iga 19, 21, 23, 25, 26). To jedna z najczęściej wyszukiwanych rakiet w Polsce.',
      'Zawodowcy grają zwykle ramami dopasowanymi do siebie (waga, balans, naciąg), więc sklepowa wersja nie jest identyczna. Poniżej zebraliśmy wszystkie wersje Tempo dostępne w polskich sklepach z aktualnymi cenami i podpowiadamy, którą wybrać.',
    ],
    sekcje: [
      { h: 'Która wersja Tempo dla kogo?', p: ['Najcięższe wersje (Tempo 298 Iga, Tour) są dla zaawansowanych graczy z pełnym zamachem. Wersje 255–285 g oraz Team i L dla graczy klubowych i rekreacyjnych. Tempo OS ma większą główkę i jest bardziej wybaczająca. Tempo Iga 19–26 to rakiety juniorskie: długość dobierasz do wzrostu dziecka.'] },
      { h: 'Jak gra Tempo?', p: ['Seria Tempo jest projektowana pod rotację i kontrolę przy szybkiej grze z linii końcowej. Ramy są średnio sztywne i dość komfortowe. Dokładne parametry każdej wersji znajdziesz na kartach rakiet.'] },
      { h: 'Rakieta Igi dla dziecka', p: ['Rakiety Tempo Iga w rozmiarach juniorskich to popularny prezent. Dobierz długość do wzrostu (tabela w poradniku o rakiecie tenisowej dla dziecka). Za długa rakieta utrudnia naukę.'] },
    ],
    faq: [
      { q: 'Jaką rakietą gra Iga Świątek?', a: 'Rakietą Tecnifibre z serii Tempo, w wersji dopasowanej do siebie. W sklepach dostępne są wersje Tempo z jej nazwą.' },
      { q: 'Ile kosztuje rakieta Igi Świątek?', a: 'Wersje dla dorosłych kosztują w Polsce zwykle 300–850 zł, juniorskie Tempo Iga 150–480 zł. Aktualne ceny są w zestawieniu powyżej.' },
      { q: 'Czy rakieta Igi Świątek jest dobra dla początkującego?', a: 'Tak, jeśli wybierzesz lżejszą wersję (L, Team, OS lub 270–285 g). Ciężkie wersje turniejowe są dla zaawansowanych.' },
    ],
  },
  'tenis/rakieta-huberta-hurkacza': {
    sport: 'tenis', kategoria: 'recenzja',
    tytul: 'Rakieta Huberta Hurkacza: Wilson Blade 98 – wersje i ceny',
    seo: 'Rakieta Hurkacza – czym gra Hubert Hurkacz? Wilson Blade 98 (ceny)',
    opis: 'Jaką rakietą gra Hubert Hurkacz? Od 2025 r. Wilson (Blade 98 16x19). Wersje Blade v10, dla kogo są i ile kosztują w polskich sklepach.',
    wstep: [
      'Hubert Hurkacz przez lata grał rakietami Yonex, a od 2025 roku jest zawodnikiem Wilsona. Według serwisów sprzętowych gra rakietą Wilson Blade 98 16x19, mocno dociążoną: jego rama waży blisko 360 g bez naciągu, czyli znacznie więcej niż wersja sklepowa (305 g).',
      'Poniżej zebraliśmy wersje Blade v10 dostępne w polskich sklepach z aktualnymi cenami i podpowiadamy, która pasuje do Twojej gry.',
    ],
    sekcje: [
      { h: 'Blade 98, 100 czy 104?', p: ['Blade 98 (16x19 lub 18x20) to rama dla zaawansowanych graczy szukających czucia i kontroli. Blade 100 ma większą główkę i więcej wybacza: to wersja dla graczy klubowych. Blade 104 jest najdłuższa i najbardziej „mocowa” z serii. Wersje L i UL są lżejsze.'] },
      { h: 'Czy Blade jest dla mnie?', p: ['Blade to rakieta elastyczna i precyzyjna, ale moc musisz wygenerować sam. Jeśli grasz rekreacyjnie i brakuje Ci mocy, lepiej sprawdzą się Wilson Clash lub Ultra.'] },
    ],
    faq: [
      { q: 'Jaką rakietą gra Hubert Hurkacz?', a: 'Od 2025 roku rakietą Wilson, według serwisów sprzętowych Blade 98 16x19, mocno dociążoną. Wcześniej grał rakietami Yonex.' },
      { q: 'Ile kosztuje rakieta Hurkacza?', a: 'Wilson Blade 98 v10 kosztuje w polskich sklepach zwykle ok. 750–1000 zł. Aktualne ceny są w zestawieniu powyżej.' },
      { q: 'Czy rakieta Hurkacza jest taka sama jak w sklepie?', a: 'Nie do końca. Zawodnicy grają ramami spersonalizowanymi, wersja Hurkacza jest znacznie cięższa od sklepowej.' },
    ],
  },
  'tenis/rakiety-sinnera-alcaraza-djokovicia': {
    sport: 'tenis', kategoria: 'recenzja',
    tytul: 'Rakiety Sinnera, Alcaraza i Djokovicia: czym grają i ile kosztują w Polsce',
    seo: 'Rakieta Sinnera, Alcaraza i Djokovicia – modele i ceny w Polsce',
    opis: 'Jaką rakietą grają Jannik Sinner, Carlos Alcaraz i Novak Djoković? Head Speed i Babolat Pure Aero: wersje, dla kogo są i aktualne ceny w polskich sklepach.',
    wstep: [
      'Jannik Sinner i Novak Djoković grają rakietami Head z serii Speed, a Carlos Alcaraz rakietą Babolat Pure Aero. Te dwie serie należą do najczęściej kupowanych rakiet na świecie, także w Polsce.',
      'Zawodowcy grają ramami spersonalizowanymi (często starszymi formami pomalowanymi na nowe modele), więc sklepowa wersja to punkt wyjścia, a nie kopia. Poniżej porównujemy wersje dostępne w polskich sklepach z aktualnymi cenami.',
    ],
    sekcje: [
      { h: 'Head Speed (Sinner, Djoković)', p: ['Speed to rakieta uniwersalna: łączy kontrolę, czucie i sporo mocy. Speed MP (300 g) to wersja dla większości graczy klubowych, Speed Pro (310 g, 18x20) dla zaawansowanych, MP L i Team dla lżejszej ręki. Head wprowadził też model Speed Sinner, wzorowany na kształcie ramy, którą gra Sinner.'] },
      { h: 'Babolat Pure Aero (Alcaraz)', p: ['Pure Aero to rakieta pod topspin: aerodynamiczna rama i otwarty naciąg ułatwiają nadawanie rotacji. Alcaraz gra wersją 98 (mniejsza główka, więcej kontroli). Standardowa Pure Aero 100 jest łatwiejsza dla graczy klubowych.'] },
      { h: 'Speed czy Pure Aero?', p: ['Jeśli grasz wszechstronnie i lubisz czucie piłki: Speed. Jeśli grasz z linii końcowej z dużą rotacją: Pure Aero. Szczegółowe porównanie znajdziesz na stronie Pure Aero vs Speed MP.'] },
    ],
    faq: [
      { q: 'Jaką rakietą gra Jannik Sinner?', a: 'Rakietą Head z serii Speed, w wersji spersonalizowanej. W sklepach dostępne są Speed MP, Pro i model Speed Sinner.' },
      { q: 'Jaką rakietą gra Carlos Alcaraz?', a: 'Rakietą Babolat Pure Aero 98, w wersji spersonalizowanej.' },
      { q: 'Jaką rakietą gra Novak Djoković?', a: 'Rakietą Head z serii Speed, mocno spersonalizowaną.' },
      { q: 'Ile kosztuje rakieta Sinnera albo Alcaraza?', a: 'Topowe wersje kosztują w Polsce zwykle 800–1100 zł, lżejsze wersje tych serii mniej. Aktualne ceny są w zestawieniu powyżej.' },
    ],
  },
  'padel/rakiety-tapii-coello-galana': {
    sport: 'padel', kategoria: 'recenzja',
    tytul: 'Rakiety Tapii, Coello i Galána: czym grają najlepsi padliści i ile to kosztuje',
    seo: 'Rakieta Tapii, Coello i Galána – modele i ceny w Polsce',
    opis: 'Jakimi rakietami grają Agustín Tapia, Arturo Coello, Alejandro Galán i inni z czołówki Premier Padel? Modele, dla kogo są i aktualne ceny w polskich sklepach.',
    wstep: [
      'Agustín Tapia gra rakietą Nox z serii AT10, Arturo Coello rakietą Head sygnowaną swoim nazwiskiem, a Alejandro Galán rakietą Adidas z serii Metalbone. Rakiety zawodników z czołówki to najczęściej wyszukiwane modele w padlu.',
      'To rakiety projektowane dla zaawansowanych graczy: twardsze, z wyższym balansem. Większość serii ma jednak tańsze i bardziej komfortowe wersje. Poniżej zebraliśmy rakiety zawodników i ich wersje z aktualnymi cenami w polskich sklepach.',
    ],
    sekcje: [
      { h: 'Nox AT10 (Tapia)', p: ['AT10 Genius to łza z dużym czuciem piłki, uniwersalna w ataku i obronie. Wersje 18K są twardsze i precyzyjniejsze, 12K bardziej komfortowe, Attack ma wyższy balans pod smecz.'] },
      { h: 'Head Coello (Coello)', p: ['Rakieta numeru 1 rankingu: ofensywna, z dużą mocą przy smeczu. Head robi też wersje dla mniej zaawansowanych i juniorską Coello Junior.'] },
      { h: 'Adidas Metalbone (Galán)', p: ['Metalbone to diament z systemem regulacji wagi. Wersja HRD+ jest twarda i najbardziej mocowa, CTRL i Team są łatwiejsze dla graczy klubowych.'] },
      { h: 'Inni z czołówki', p: ['Juan Lebrón gra Babolat Viper, Federico Chingotto Bullpadel Neuron, Franco Stupaczuk Siux Electra. Wśród kobiet: Gemma Triay (Bullpadel Elite), Delfina Brea (Bullpadel Vertex W), Ariana Sánchez (Adidas Arrow Hit). Pełna lista jest na stronie „Czym grają zawodowcy”.'] },
    ],
    faq: [
      { q: 'Jaką rakietą gra Agustín Tapia?', a: 'Rakietą Nox z serii AT10 Genius.' },
      { q: 'Jaką rakietą gra Arturo Coello?', a: 'Rakietą Head sygnowaną swoim nazwiskiem (Head Coello).' },
      { q: 'Jaką rakietą gra Alejandro Galán?', a: 'Rakietą Adidas z serii Metalbone.' },
      { q: 'Czy rakieta zawodnika jest dobra dla amatora?', a: 'Topowe wersje są twarde i wymagające. Amatorom lepiej służą wersje komfortowe tych serii (np. 12K, CTRL, Team) albo modele z miękką pianką.' },
    ],
  },

  'tenis/jak-wybrac-rakiete-tenisowa': {
    sport: 'tenis', kategoria: 'poziom', filar: true,
    tytul: 'Jak wybrać rakietę tenisową? Kompletny przewodnik 2026',
    seo: 'Jak wybrać rakietę tenisową? Przewodnik krok po kroku (2026)',
    opis: 'Jak wybrać rakietę tenisową krok po kroku: poziom gry, waga, główka, balans, sztywność, naciąg i rozmiar uchwytu. Z poleceniami dla każdego poziomu i aktualnymi cenami w polskich sklepach.',
    wstep: [
      'Rakieta tenisowa to nie tylko marka i kolor. O tym, jak gra, decyduje kilka liczb: waga, wielkość główki, balans, sztywność i wzór naciągu. Dobrze dobrana rakieta wybacza błędy i chroni rękę, źle dobrana męczy i utrudnia naukę, nawet jeśli kosztowała tysiąc złotych.',
      'Ten przewodnik prowadzi przez wybór w siedmiu krokach. Na końcu znajdziesz polecane rakiety dla każdego poziomu z aktualnymi cenami w polskich sklepach oraz linki do szczegółowych poradników.',
    ],
    sekcje: [
      { h: 'Krok 1: określ swój poziom', p: ['Początkujący (pierwsze miesiące gry, rekreacja) potrzebuje rakiety lekkiej, z dużą główką. Średnio zaawansowany (regularna gra, powtarzalny zamach) wybiera między mocą a kontrolą. Zaawansowany (liga, turnieje) dobiera rakietę pod styl i personalizuje ją. Jeśli nie wiesz, na jakim jesteś poziomie, wybierz rakietę o pół kroku łatwiejszą: to bezpieczniejszy błąd.'] },
      { h: 'Krok 2: waga', p: ['Rakiety dla dorosłych ważą zwykle 255–320 g bez naciągu. Lekkie (255–285 g) są łatwe w prowadzeniu, ciężkie (300–320 g) stabilne przy szybkiej piłce i lepiej tłumią drgania. Większość graczy klubowych gra 285–305 g. Zasada: wybierz najcięższą rakietę, którą swobodnie prowadzisz przez cały mecz.'] },
      { h: 'Krok 3: wielkość główki', p: ['Główka 95–98 in² daje precyzję, ale ma mniejszy sweet spot. 100 in² to standard i najlepszy kompromis. 102–110 in² wybacza najwięcej i daje moc: dobre dla początkujących i graczy rekreacyjnych.'] },
      { h: 'Krok 4: balans', p: ['Balans podaje się w milimetrach od końca rączki (rakieta ma 685 mm). Balans w główce (powyżej ok. 330 mm) dodaje mocy lekkim rakietom. Balans w rączce (poniżej ok. 320 mm) daje zwrotność, typowy dla cięższych ram. Lekka rakieta z balansem w główce i ciężka z balansem w rączce mogą „grać” podobnie.'] },
      { h: 'Krok 5: sztywność (RA)', p: ['Sztywność ramy mierzy się w jednostkach RA. Sztywne ramy (68–72 RA) dają darmową moc, ale przenoszą więcej drgań. Elastyczne (58–64 RA) dają czucie i komfort. Jeśli masz problemy z łokciem lub barkiem, wybieraj niższe RA i miękki naciąg.'] },
      { h: 'Krok 6: wzór i rodzaj naciągu', p: ['Wzór 16x19 ułatwia rotację i daje moc, 18x20 daje kontrolę i trwałość naciągu. Rodzaj naciągu ma ogromne znaczenie: poliester daje kontrolę i rotację, ale jest twardy, multifilament i naturalny jelito dają komfort. Dla rekreacyjnych graczy lepszy jest miękki naciąg w średnim napięciu.'] },
      { h: 'Krok 7: rozmiar uchwytu', p: ['Rozmiar uchwytu (L0–L5) dobierz do dłoni: zwykle kobiety 1–2, mężczyźni 2–3. Za mały uchwyt wymusza mocne ściskanie i obciąża przedramię. Jeśli jesteś pomiędzy rozmiarami, wybierz mniejszy i pogrub go owijką.'] },
      { h: 'Ile wydać?', p: ['Na start wystarczy 300–500 zł. Najwięcej za swoją cenę dają rakiety za 600–900 zł, często poprzednie roczniki topowych serii. Topowe ramy kosztują 900–1300 zł. Ten sam model różni się ceną między sklepami nawet o kilkaset złotych, dlatego zawsze porównaj ceny.'] },
    ],
    faq: [
      { q: 'Jaka rakieta tenisowa na początek?', a: 'Lekka (260–290 g), z dużą główką (100–110 in²) i średnią sztywnością, w cenie ok. 300–500 zł.' },
      { q: 'Jaka waga rakiety tenisowej jest najlepsza?', a: 'Dla większości graczy klubowych 285–305 g. Początkujący i juniorzy lżej, zaawansowani do 320 g.' },
      { q: 'Co oznacza 16x19 i 18x20?', a: 'To liczba strun pionowych i poziomych. 16x19 daje więcej rotacji i mocy, 18x20 więcej kontroli.' },
      { q: 'Jak sprawdzić rozmiar uchwytu?', a: 'Rozmiar jest zwykle nadrukowany na dole rączki. Możesz też zmierzyć odległość od środkowej linii dłoni do czubka palca serdecznego: 10,5–11 cm to zwykle L2, 11–11,5 cm L3.' },
      { q: 'Czy droższa rakieta jest lepsza?', a: 'Nie zawsze. Droższe rakiety są zwykle bardziej wymagające. Ważniejsze jest dopasowanie do poziomu i stylu gry.' },
    ],
  },
  'padel/jak-wybrac-rakiete-do-padla': {
    sport: 'padel', kategoria: 'poziom', filar: true,
    tytul: 'Jak wybrać rakietę do padla? Kompletny przewodnik 2026',
    seo: 'Jak wybrać rakietę do padla? Przewodnik krok po kroku (2026)',
    opis: 'Jak wybrać rakietę do padla krok po kroku: kształt, twardość pianki, karbon, waga, balans i powierzchnia. Z poleceniami dla każdego poziomu i aktualnymi cenami w polskich sklepach.',
    wstep: [
      'W padlu rakieta nie ma naciągu, więc o tym, jak gra, decydują kształt, rdzeń (pianka), materiał powierzchni, waga i balans. Różnice między modelami są duże: ta sama siła uderzenia daje zupełnie inny efekt rakietą okrągłą z miękką pianką i diamentem z twardym rdzeniem.',
      'Ten przewodnik prowadzi przez wybór w sześciu krokach. Na końcu znajdziesz polecane rakiety dla każdego poziomu z aktualnymi cenami i linki do szczegółowych poradników.',
    ],
    sekcje: [
      { h: 'Krok 1: określ swój poziom i pozycję', p: ['Początkujący potrzebuje rakiety, która wybacza błędy: okrągłej, miękkiej, niezbyt ciężkiej. Średnio zaawansowany wybiera pod pozycję: gracz z prawej strony (drive) częściej się broni i buduje akcję, gracz z lewej (revés) częściej kończy punkty smeczem. Zaawansowany dobiera rakietę pod konkretne uderzenia.'] },
      { h: 'Krok 2: kształt', p: ['Okrągła: sweet spot nisko i blisko środka, kontrola, łatwe trafienie. Dla początkujących i graczy defensywnych. Łza: sweet spot wyżej, balans mocy i kontroli. Najbardziej uniwersalna. Diament: sweet spot wysoko, maksimum mocy przy smeczu, ale mały obszar trafienia i większe obciążenie ręki.'] },
      { h: 'Krok 3: twardość pianki', p: ['Miękka pianka (soft EVA, FOAM) daje moc przy wolnych uderzeniach i komfort dla łokcia. Średnia to kompromis. Twarda daje kontrolę i precyzję przy mocnych uderzeniach, ale wolną piłkę trzeba „dobić” własną siłą. Zasada: im wolniej i bardziej rekreacyjnie grasz, tym miększa pianka.'] },
      { h: 'Krok 4: materiał powierzchni', p: ['Włókno szklane jest elastyczne, tańsze i wybacza błędy. Karbon (3K, 12K, 18K, 24K) jest sztywniejszy, trwalszy i precyzyjniejszy: im wyższa liczba, tym sztywniej. Szorstka powierzchnia (piaskowana, 3D) pomaga w rotacji przy bandejach i viborach.'] },
      { h: 'Krok 5: waga i balans', p: ['Większość rakiet waży 350–375 g. Lżejsze (340–355 g) są szybsze przy siatce i polecane kobietom, juniorom i osobom z wrażliwym łokciem. Balans niski daje zwrotność, wysoki dodaje mocy, ale męczy przedramię. Część rakiet pozwala regulować wagę.'] },
      { h: 'Krok 6: budżet', p: ['Na start wystarczy 250–500 zł. Rakiety z karbonu dla średnio zaawansowanych kosztują 600–1000 zł, topowe modele zawodników 900–1500 zł. Poprzedni rocznik bywa tańszy o kilkaset złotych przy niemal identycznych parametrach.'] },
    ],
    faq: [
      { q: 'Jaka rakieta do padla na początek?', a: 'Okrągła, z miękką pianką i włóknem szklanym lub karbonem 3K, o wadze 350–365 g, w cenie ok. 250–500 zł.' },
      { q: 'Czym różni się rakieta okrągła, łza i diament?', a: 'Okrągła daje kontrolę i łatwe trafienie, łza balans mocy i kontroli, diament maksimum mocy przy smeczu kosztem kontroli.' },
      { q: 'Co oznacza 12K i 18K w rakiecie do padla?', a: 'Liczbę tysięcy włókien w wiązce tkaniny karbonowej. Wyższa liczba to zwykle sztywniejsza, bardziej precyzyjna powierzchnia.' },
      { q: 'Jak często wymieniać rakietę do padla?', a: 'Przy regularnej grze (2–3 razy w tygodniu) pianka traci właściwości po ok. roku. Przy rekreacyjnej grze rakieta posłuży kilka sezonów.' },
      { q: 'Czy droższa rakieta do padla jest lepsza?', a: 'Nie zawsze. Topowe rakiety są twarde i wymagające. Dla rekreacyjnych graczy tańsza, miękka rakieta bywa lepsza.' },
    ],
  },
  'squash/jak-wybrac-rakiete-do-squasha': {
    sport: 'squash', kategoria: 'poziom', filar: true,
    tytul: 'Jak wybrać rakietę do squasha? Kompletny przewodnik 2026',
    seo: 'Jak wybrać rakietę do squasha? Przewodnik krok po kroku (2026)',
    opis: 'Jak wybrać rakietę do squasha krok po kroku: waga, balans, kształt główki, materiał i naciąg. Z poleceniami dla każdego poziomu i aktualnymi cenami w polskich sklepach.',
    wstep: [
      'Rakiety do squasha wyglądają podobnie, ale grają bardzo różnie. Najważniejsze parametry to waga, balans i kształt główki. Do tego materiał ramy i naciąg, który w squashu zużywa się szybciej niż w innych sportach rakietowych.',
      'Ten przewodnik prowadzi przez wybór w pięciu krokach. Na końcu znajdziesz polecane rakiety dla każdego poziomu z aktualnymi cenami i linki do szczegółowych poradników.',
    ],
    sekcje: [
      { h: 'Krok 1: określ swój poziom', p: ['Początkujący potrzebuje rakiety stabilnej i wybaczającej: cięższej (140–160 g), z dużą główką. Średnio zaawansowany przechodzi na lżejsze, szybsze rakiety (125–140 g). Zaawansowany wybiera między kontrolą a mocą i gra najlżejszymi ramami (115–130 g).'] },
      { h: 'Krok 2: waga', p: ['Rakiety ważą od ok. 110 do 170 g. Lżejsze są szybsze przy volleyach i w obronie przy ścianie, cięższe stabilniejsze i same „przebijają” piłkę. Lekka rakieta wymaga techniki: bez niej uderzenia są niestabilne.'] },
      { h: 'Krok 3: balans', p: ['Balans w główce dodaje mocy, w rączce daje zwrotność i precyzję przy krótkich piłkach. Popularny kompromis to lekka rakieta z balansem w główce.'] },
      { h: 'Krok 4: kształt główki', p: ['Otwarta główka (bez mostka, struny sięgają do rączki) ma większą powierzchnię naciągu: daje moc i rotację. Zamknięta (z mostkiem) jest stabilniejsza i daje kontrolę. Główka 470–500 cm² to standard, większa wybacza więcej.'] },
      { h: 'Krok 5: materiał i naciąg', p: ['Aluminium jest tanie i wytrzymałe, ale ciężkie. Grafit i kompozyty są lżejsze i dają lepsze czucie. Naciąg cieńszy (1,10–1,20 mm) daje czucie i rotację, grubszy trwałość. Niższe napięcie to więcej mocy, wyższe więcej kontroli.'] },
      { h: 'Ile wydać?', p: ['Na start wystarczy 150–350 zł. Rakiety dla średnio zaawansowanych kosztują 350–650 zł, topowe modele 500–900 zł. W squashu warto mieć dwie identyczne rakiety: rama potrafi pęknąć po uderzeniu o ścianę.'] },
    ],
    faq: [
      { q: 'Jaka rakieta do squasha na początek?', a: 'Rakieta 135–160 g z dużą, otwartą główką, z grafitu lub kompozytu, w cenie ok. 150–350 zł.' },
      { q: 'Lekka czy ciężka rakieta do squasha?', a: 'Lekka (115–135 g) dla graczy z dobrą techniką, cięższa (140–160 g) dla początkujących i osób szukających stabilności.' },
      { q: 'Otwarta czy zamknięta główka?', a: 'Otwarta daje moc i rotację, zamknięta kontrolę i stabilność.' },
      { q: 'Jak często zmieniać naciąg w rakiecie do squasha?', a: 'Przy regularnej grze co kilka miesięcy albo gdy naciąg traci napięcie i „sprężystość”. Wiele osób gra do zerwania, ale świeży naciąg wyraźnie poprawia kontrolę.' },
    ],
  },
};

// Adresy przewodników-filarów (linkowane z kart rakiet, zakładek sportów i strony głównej).
export const filary = { tenis: '/tenis/blog/jak-wybrac-rakiete-tenisowa/', padel: '/padel/blog/jak-wybrac-rakiete-do-padla/', squash: '/squash/blog/jak-wybrac-rakiete-do-squasha/' };
