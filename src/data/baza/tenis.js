// Rakiety tenisowe. Kolumny:
// [marka, seria, model, rok, cena (zł, orientacyjnie), [poziom od, do], parametry, gracze, opis?]
// parametry: w = waga bez naciągu (g), h = główka (in²), b = balans (mm), n = wzór naciągu, ra = sztywność
// gracze: czołówka ATP/WTA (źródła: tennisnerd.net „ATP Top 100 2026”, tennisproguru.com, tennis365.com).
// Zawodowcy często grają przerobionymi lub starszymi formami rakiet, sprzedawany model jest najbliższym odpowiednikiem.

const p = (w, h, b, n, ra) => ({ w, h, b, n, ra });

export default [
  // BABOLAT
  ['babolat', 'Pure Aero', 'Pure Aero 98', 2026, 1149, [4, 5], p(305, 98, 320, '16x20', 67), ['Carlos Alcaraz', 'Arthur Fils'], 'Wersja Pure Aero z mniejszą główką, którą gra Carlos Alcaraz. Topspin z większą precyzją.'],
  ['babolat', 'Pure Aero', 'Pure Aero', 2026, 1099, [3, 5], p(300, 100, 320, '16x19', 67), ['Félix Auger-Aliassime', 'Alex Michelsen', 'Adrian Mannarino', 'Jacob Fearnley', 'Jordan Thompson'], 'Najpopularniejsza rakieta do gry z rotacją. Agresywny topspin z linii końcowej.'],
  ['babolat', 'Pure Aero', 'Pure Aero Lite', 2026, 899, [2, 3], p(270, 100, 330, '16x19', 66), []],
  ['babolat', 'Pure Drive', 'Pure Drive', 2025, 999, [3, 5], p(300, 100, 320, '16x19', 71), ['James Duckworth', 'Giovanni Mpetshi Perricard'], 'Jedna z najlepiej sprzedających się rakiet w historii. Dużo darmowej mocy.'],
  ['babolat', 'Pure Drive', 'Pure Drive 98', 2025, 1299, [4, 5], p(305, 98, 315, '16x19', 68), []],
  ['babolat', 'Pure Drive', 'Pure Drive Lite', 2025, 849, [2, 3], p(270, 100, 330, '16x19', 70), []],
  ['babolat', 'Pure Strike', 'Pure Strike 98 16x19', 2024, 1049, [4, 5], p(305, 98, 320, '16x19', 66), ['Cameron Norrie', 'Hamad Medjedovic']],
  ['babolat', 'Pure Strike', 'Pure Strike 100', 2024, 999, [3, 5], p(300, 100, 320, '16x19', 67), []],
  ['babolat', 'Boost', 'Boost Drive', 2024, 429, [1, 2], p(260, 105, 330, '16x19', 69), [], 'Lekka, naciągnięta fabrycznie rakieta na start.'],

  // WILSON
  ['wilson', 'Blade', 'Blade 98 16x19 v9', 2024, 1049, [4, 5], p(305, 98, 320, '16x19', 62), [], 'Poprzedni rocznik Blade 98. Często wyraźnie tańszy od V10.'],
  ['wilson', 'Blade', 'Blade 98 16x19 v10', 2026, 1149, [4, 5], p(305, 98, 320, '16x19', 62), ['Aryna Sabalenka', 'Stefanos Tsitsipas', 'Jakub Menšík', 'Ugo Humbert', 'Lorenzo Sonego', 'Hubert Hurkacz', 'Pablo Carreño Busta', 'Martín Landaluce'], 'Najczęściej używana rama w czołówce ATP (Blade). Kontrola i czucie elastycznej ramy.'],
  ['wilson', 'Blade', 'Blade 98 18x20 v9', 2024, 1049, [5, 5], p(305, 98, 320, '18x20', 62), []],
  ['wilson', 'Blade', 'Blade 100 v9', 2024, 999, [3, 5], p(300, 100, 320, '16x19', 64), []],
  ['wilson', 'Blade', 'Blade 104 v9', 2024, 999, [3, 4], p(290, 104, 330, '16x19', 64), []],
  ['wilson', 'Pro Staff', 'Pro Staff 97 v14', 2023, 1099, [4, 5], p(315, 97, 310, '16x19', 66), ['Zheng Qinwen', 'Jiří Lehečka', 'Grigor Dimitrov', 'Roberto Bautista Agut'], 'Klasyczna rakieta dla graczy z pełnym zamachem. Precyzja i czucie.'],
  ['wilson', 'Pro Staff', 'Pro Staff 97L v14', 2023, 999, [3, 5], p(290, 97, 325, '16x19', 66), []],
  ['wilson', 'Defyer', 'Defyer 98 Pro', 2026, 1149, [4, 5], p(305, 98, 324, '16x20', 64), ['Karen Khachanov', 'Holger Rune', 'Sebastian Korda', 'Arthur Fery'], 'Nowa linia Wilsona zaprojektowana z graczami touru. Stabilna rama do mocnej gry z rotacją.'],
  ['wilson', 'Defyer', 'Defyer 100', 2026, 1049, [3, 5], p(300, 100, 320, '16x19', 66), []],
  ['wilson', 'Ultra', 'Ultra 100 v5', 2025, 849, [2, 4], p(300, 100, 320, '16x19', 70), ['Learner Tien', 'Alex de Minaur (Ultra Pro)'], 'Rakieta mocy dla graczy, którzy chcą łatwo dostać głęboką piłkę.'],
  ['wilson', 'Clash', 'Clash 100 v3', 2025, 999, [2, 4], p(295, 100, 320, '16x19', 55), [], 'Bardzo elastyczna rama. Dobra dla graczy z problemami z łokciem.'],
  ['wilson', 'Clash', 'Clash 100L v3', 2025, 949, [2, 3], p(280, 100, 330, '16x19', 55), []],
  ['wilson', 'Shift', 'Shift 99 v1', 2023, 999, [3, 5], p(300, 99, 320, '16x20', 61), []],

  // HEAD
  ['head', 'Speed', 'Speed Pro', 2026, 1149, [4, 5], p(310, 100, 315, '18x20', 62), ['Jannik Sinner', 'Novak Djokovic', 'Rafael Jódar'], 'Linia, którą gra Jannik Sinner. Wersja Pro z gęstszym naciągiem dla kontroli.'],
  ['head', 'Speed', 'Speed Pro', 2024, 999, [4, 5], p(310, 100, 315, '18x20', 62), [], 'Poprzedni rocznik Speed Pro, zwykle tańszy.'],
  ['head', 'Speed', 'Speed MP', 2026, 1099, [3, 5], p(300, 100, 320, '16x19', 62), []],
  ['head', 'Speed', 'Speed MP', 2024, 1049, [3, 5], p(300, 100, 320, '16x19', 62), [], 'Szybka, uniwersalna rakieta: balans mocy i kontroli.'],
  ['head', 'Speed', 'Speed MP L', 2024, 949, [2, 4], p(280, 100, 330, '16x19', 62), []],
  ['head', 'Radical', 'Radical Pro', 2025, 1099, [4, 5], p(315, 98, 315, '16x19', 64), ['Taylor Fritz', 'Flavio Cobolli', 'Matteo Arnaldi', 'Nuno Borges']],
  ['head', 'Radical', 'Radical MP', 2025, 999, [3, 5], p(300, 98, 320, '16x19', 64), [], 'Uniwersalna rakieta dla graczy all-round.'],
  ['head', 'Extreme', 'Extreme Tour', 2024, 1049, [4, 5], p(305, 98, 320, '16x19', 64), ['Alejandro Davidovich Fokina', 'Matteo Berrettini', 'Lorenzo Musetti', 'Jan-Lennard Struff', 'Juan Manuel Cerúndolo']],
  ['head', 'Extreme', 'Extreme MP', 2024, 999, [3, 5], p(300, 100, 320, '16x19', 66), ['Barbora Krejčíková']],
  ['head', 'Prestige', 'Prestige Pro', 2025, 1099, [5, 5], p(320, 98, 310, '16x19', 62), ['Francisco Cerúndolo', 'Marin Čilić', 'Yannick Hanfmann']],
  ['head', 'Prestige', 'Prestige MP', 2025, 1049, [4, 5], p(320, 99, 310, '18x19', 61), []],
  ['head', 'Boom', 'Boom MP', 2024, 999, [3, 5], p(295, 100, 325, '16x19', 64), ['Coco Gauff', 'Mariano Navone'], 'Rakieta Coco Gauff. Dużo mocy i komfortu.'],
  ['head', 'Boom', 'Boom Pro', 2024, 1049, [4, 5], p(310, 98, 315, '16x19', 64), []],
  ['head', 'Gravity', 'Gravity Pro', 2025, 1099, [4, 5], p(315, 100, 315, '18x20', 59), ['Alexander Zverev', 'Andrey Rublev'], 'Rakieta Zvereva i Rubleva. Duża, elastyczna główka i świetne czucie.'],
  ['head', 'Gravity', 'Gravity MP', 2025, 999, [3, 5], p(295, 100, 325, '16x20', 60), []],
  ['head', 'Ti', 'Ti S6', 2024, 299, [1, 1], p(225, 115, 360, '16x19', 71), [], 'Bardzo lekka rakieta z dużą główką dla rekreacyjnych graczy.'],

  // YONEX
  ['yonex', 'VCORE', 'VCORE 98', 2025, 1049, [4, 5], p(305, 98, 315, '16x19', 63), ['Tommy Paul', 'Tomáš Macháč', 'Denis Shapovalov', 'Emma Navarro', 'Brandon Nakashima', 'João Fonseca', 'Valentin Vacherot', 'Kamil Majchrzak'], 'Rakieta do agresywnej gry z rotacją, bardzo popularna w czołówce ATP.'],
  ['yonex', 'VCORE', 'VCORE 100', 2025, 999, [3, 5], p(300, 100, 320, '16x19', 65), ['Elena Rybakina', 'Jasmine Paolini']],
  ['yonex', 'VCORE', 'VCORE 100L', 2025, 899, [2, 4], p(280, 100, 330, '16x19', 64), []],
  ['yonex', 'EZONE', 'EZONE 98', 2025, 1199, [4, 5], p(305, 98, 315, '16x19', 64), ['Ben Shelton', 'Casper Ruud', 'Jessica Pegula', 'Jaume Munar', 'Naomi Osaka']],
  ['yonex', 'EZONE', 'EZONE 100', 2025, 999, [3, 5], p(300, 100, 320, '16x19', 65), [], 'Komfortowa rakieta mocy z charakterystyczną izometryczną główką.'],
  ['yonex', 'EZONE', 'EZONE 100L', 2025, 899, [2, 4], p(285, 100, 330, '16x19', 65), []],
  ['yonex', 'PERCEPT', 'PERCEPT 97', 2023, 999, [4, 5], p(310, 97, 310, '16x19', 61), ['Frances Tiafoe', 'Luciano Darderi', 'Tomás Martín Etcheverry'], 'Rakieta kontrolna dla zaawansowanych graczy.'],
  ['yonex', 'PERCEPT', 'PERCEPT 100', 2023, 949, [3, 5], p(300, 100, 320, '16x19', 62), []],

  // TECNIFIBRE
  ['tecnifibre', 'T-Fight', 'T-Fight 305 Isoflex', 2025, 999, [4, 5], p(305, 98, 320, '18x19', 64), ['Daniil Medvedev', 'Tallon Griekspoor', 'Alexander Blockx'], 'Rakieta Daniiła Miedwiediewa. Kontrola i stabilność przy płaskich uderzeniach.'],
  ['tecnifibre', 'T-Fight', 'T-Fight 300 Isoflex', 2025, 869, [3, 5], p(300, 98, 325, '16x19', 64), []],
  ['tecnifibre', 'Tempo', 'Tempo 298 Iga', 2025, 999, [3, 5], p(298, 98, 320, '16x19', 62), ['Iga Świątek'], 'Rakieta Igi Świątek. Lekka jak na profesjonalną ramę, szybka i precyzyjna.'],
  ['tecnifibre', 'TF40', 'TF40 305', 2024, 999, [5, 5], p(305, 98, 315, '16x19', 61), ['Arthur Rinderknecht']],

  // DUNLOP
  ['dunlop', 'CX', 'CX 200', 2024, 949, [4, 5], p(305, 98, 320, '16x19', 63), ['Jenson Brooksby']],
  ['dunlop', 'SX', 'SX 300', 2025, 949, [3, 5], p(300, 100, 320, '16x19', 66), ['Miomir Kecmanović']],
  ['dunlop', 'FX', 'FX 500', 2025, 899, [3, 5], p(300, 100, 320, '16x19', 69), []],

  // DIADEM
  ['diadem', 'Elevate', 'Elevate 98', 2024, 1049, [4, 5], p(305, 98, 315, '16x19', 63), ['Alexander Bublik']],

  // ARTENGO (Decathlon)
  ['artengo', 'TR', 'TR500 Graphite', 2025, 299, [1, 2], p(275, 105, 330, '16x19', 68), [], 'Tania rakieta grafitowa na pierwsze sezony.'],
  ['artengo', 'TR', 'TR960 Control Tour', 2025, 699, [3, 5], p(305, 98, 315, '18x20', 63), ['Gaël Monfils'], 'Kontrolna rakieta Decathlonu, którą grał Gaël Monfils.'],
  ['artengo', 'TR', 'TR990 Power Pro', 2025, 749, [3, 5], p(300, 100, 320, '16x19', 66), ['Daria Kasatkina']],
  // ---- dodane 5.12.2026 wg katalogu i bloga Sportano ----
  ['head', 'Extreme', 'Extreme MP', 2026, 1049, [3, 5], p(300, 100, 320, '16x19', 66), []],
  ['head', 'Extreme', 'Extreme Team', 2026, 889, [2, 4], p(275, 102, 335, '16x19', 65), []],
  ['head', 'Extreme', 'Extreme MP UL', 2026, 979, [2, 3], p(265, 100, 335, '16x19', 65), []],
  ['head', 'Geo', 'Geo Speed', 2025, 349, [1, 2], p(295, 105, 330, '16x19', 68), []],
  ['head', 'MX', 'MX Attitude Comp', 2025, 279, [1, 1], p(270, 100, 340, '16x19', 68), []],
  ['head', 'Ti', 'Ti. Instinct Comp', 2024, 179, [1, 1], p(255, 105, 345, '16x19', 70), []],
  ['wilson', 'Blade', 'Blade 101 Team v10', 2026, 659, [2, 3], p(275, 101, 335, '16x19', 63), []],
  ['wilson', 'Blade', 'Blade Feel 100', 2025, 519, [1, 2], p(284, 100, 330, '16x19', 66), []],
  ['wilson', 'Burn', 'Burn 105S v6', 2025, 729, [2, 3], p(270, 105, 335, '18x16', 69), []],
  ['wilson', 'Fusion', 'Fusion XL', 2025, 149, [1, 1], p(274, 112, 360, '16x19', 70), []],
  ['wilson', 'Allure', 'Allure 105', 2025, 289, [1, 1], p(260, 105, 345, '16x19', 68), []],
  ['babolat', 'Pure Aero', 'Pure Aero Team', 2026, 989, [2, 4], p(285, 100, 325, '16x19', 66), []],
  ['babolat', 'Boost', 'Boost Aero', 2025, 449, [1, 2], p(260, 102, 330, '16x19', 68), []],
  ['babolat', 'Evo', 'Evo Aero Lite', 2025, 549, [2, 3], p(260, 102, 340, '16x19', 65), []],
  ['babolat', 'Pulsion', 'Pulsion Tour', 2025, 299, [1, 1], p(285, 102, 330, '16x19', 68), []],
  ['tecnifibre', 'Tempo', 'Tempo 275 V2', 2025, 599, [1, 3], p(275, 105, 330, '16x19', 64), []],
  ['yonex', 'VCORE', 'VCORE Ace', 2025, 299, [1, 1], p(260, 100, 340, '16x19', 66), []],
  ['dunlop', 'FX', 'FX Team 285', 2025, 469, [1, 3], p(285, 100, 330, '16x19', 68), []],
];
