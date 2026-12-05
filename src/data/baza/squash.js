// Rakiety do squasha. Kolumny:
// [marka, seria, model, rok, cena (zł, orientacyjnie), [poziom od, do], parametry, gracze, opis?]
// parametry: w = waga bez naciągu (g), h = główka (cm²), b = balans, n = wzór naciągu, k = kształt główki
// gracze: czołówka PSA (źródło: squashsource.com, 12.2026).

const p = (w, h, b, n, k) => ({ w, h, b, n, k });

export default [
  // TECNIFIBRE
  ['tecnifibre', 'Slash', 'Slash 120', 2025, 749, [4, 5], p(120, 460, 'Niski', '14x18', 'Zamknięty'), ['Mostafa Asal'], 'Rakieta numeru 1 na świecie, Mostafy Asala. Mała główka, bardzo szybka i precyzyjna.'],
  ['tecnifibre', 'Slash', 'Slash 130', 2025, 729, [3, 5], p(130, 460, 'Średni', '14x18', 'Zamknięty'), []],
  ['tecnifibre', 'Carboflex', 'Carboflex 120 X-Top V2', 2025, 749, [4, 5], p(120, 500, 'Niski', '14x18', 'Otwarty'), ['Nouran Gohar'], 'Rakieta Nouran Gohar, liderki rankingu kobiet. Lekka i dynamiczna.'],
  ['tecnifibre', 'Carboflex', 'Carboflex 125 X-Top', 2024, 699, [3, 5], p(125, 500, 'Niski', '14x18', 'Otwarty'), [], 'Jedna z najpopularniejszych rakiet klubowych i zawodowych. Szybka i precyzyjna.'],
  ['tecnifibre', 'Carboflex', 'Carboflex 130 X-Top', 2024, 679, [3, 4], p(130, 500, 'Średni', '14x18', 'Otwarty'), []],
  ['tecnifibre', 'Suprem', 'Suprem 125', 2024, 649, [3, 5], p(125, 500, 'Średni', '14x18', 'Zamknięty'), [], 'Rakieta mocy i stabilności dla graczy klubowych i turniejowych.'],
  ['tecnifibre', 'Suprem', 'Suprem 130 SB', 2024, 629, [2, 4], p(130, 500, 'Średni', '14x18', 'Zamknięty'), []],

  // DUNLOP
  ['dunlop', 'CX', 'CX 132', 2025, 699, [4, 5], p(132, 500, 'Średni', '16x19', 'Otwarty'), ['Diego Elías'], 'Rakieta Diego Elíasa. Gęsty naciąg 16x19 daje kontrolę przy mocnych uderzeniach.'],
  ['dunlop', 'CX', 'CX 120', 2025, 699, [4, 5], p(120, 490, 'Niski', '14x18', 'Otwarty'), ['Amina Orfi']],
  ['dunlop', 'Sonic Core', 'Sonic Core Pro 130', 2024, 649, [3, 5], p(130, 470, 'Niski', '14x18', 'Zamknięty'), [], 'Precyzyjna rakieta z technologią tłumienia drgań.'],
  ['dunlop', 'Sonic Core', 'Sonic Core Revelation Pro', 2024, 649, [3, 5], p(125, 500, 'Niski', '14x18', 'Otwarty'), []],
  ['dunlop', 'Blackstorm', 'Blackstorm Titanium', 2024, 299, [1, 2], p(135, 500, 'Średni', '14x18', 'Otwarty'), [], 'Tania, wytrzymała rakieta na start.'],

  // HEAD
  ['head', 'Radical', 'Radical 135 SB', 2024, 599, [3, 5], p(135, 500, 'Niski', '14x18', 'Zamknięty'), ['Paul Coll'], 'Rakieta Paula Colla. Zwrotna i precyzyjna, z balansem w rączce.'],
  ['head', 'Radical', 'Radical 135 X', 2025, 599, [3, 5], p(135, 500, 'Niski', '14x18', 'Zamknięty'), []],
  ['head', 'Speed', 'Speed 135', 2025, 549, [2, 5], p(135, 500, 'Średni', '14x18', 'Zamknięty'), ['Hania El Hammamy'], 'Rakieta Hanii El Hammamy. Uniwersalna, z dobrą stabilnością.'],
  ['head', 'Speed', 'Speed 120', 2025, 599, [4, 5], p(120, 500, 'Niski', '14x18', 'Zamknięty'), []],
  ['head', 'Extreme', 'Extreme 135', 2025, 549, [3, 5], p(135, 500, 'Wysoki', '14x18', 'Otwarty'), []],
  ['head', 'Cyber', 'Cyber Pro', 2024, 229, [1, 1], p(150, 500, 'Wysoki', '14x18', 'Otwarty'), [], 'Najprostsza rakieta na pierwsze wyjścia na kort.'],

  // HARROW, EYE, SALMING
  ['harrow', 'Vapor', 'Vapor 125', 2024, 799, [4, 5], p(125, 490, 'Niski', '14x18', 'Zamknięty'), [], 'Lekka i bardzo precyzyjna rakieta dla zaawansowanych.'],
  ['eye', 'X.Lite', 'X.Lite 120 Control', 2024, 699, [4, 5], p(120, 500, 'Wysoki', '14x18', 'Otwarty'), []],
  ['salming', 'Fusione', 'Fusione', 2024, 549, [3, 4], p(122, 500, 'Wysoki', '14x18', 'Otwarty'), []],
  // ---- dodane 5.12.2026 wg katalogu Sportano ----
  ['harrow', 'Vibe', 'Vibe 115 Karim Abdel Gawad', 2026, 749, [4, 5], p(115, 500, 'Wysoki', '14x18', 'Otwarty'), ['Karim Abdel Gawad'], 'Sygnowana rakieta byłego mistrza świata Karima Abdel Gawada.'],
  ['harrow', 'Vibe', 'Vibe', 2026, 599, [3, 4], p(125, 500, 'Wysoki', '14x18', 'Otwarty'), []],
  ['harrow', 'Vapor', 'Vapor 115', 2026, 779, [4, 5], p(115, 490, 'Niski', '14x18', 'Zamknięty'), []],
  ['harrow', 'Response', 'Response 115', 2026, 619, [3, 5], p(115, 500, 'Średni', '14x18', 'Otwarty'), []],
  ['dunlop', 'Tristorm', 'Tristorm Graphite', 2025, 279, [1, 2], p(145, 500, 'Wysoki', '14x18', 'Otwarty'), []],
  ['head', 'Cyber', 'Cyber Edge', 2024, 149, [1, 1], p(170, 500, 'Wysoki', '14x18', 'Otwarty'), []],
  ['wilson', 'Pro Staff', 'Pro Staff Team', 2025, 339, [1, 2], p(150, 500, 'Wysoki', '14x18', 'Otwarty'), []],
  ['wilson', 'Hyper Hammer', 'Hyper Hammer 145', 2025, 339, [1, 2], p(145, 500, 'Wysoki', '14x18', 'Otwarty'), []],
  ['wilson', 'Ultra', 'Ultra Team', 2025, 269, [1, 1], p(160, 500, 'Wysoki', '14x18', 'Otwarty'), []],
  ['karakal', 'Raw', 'Raw 130', 2025, 399, [2, 4], p(130, 500, 'Średni', '14x18', 'Otwarty'), []],
  ['victor', 'MP', 'MP 120', 2025, 279, [2, 3], p(120, 500, 'Wysoki', '14x18', 'Otwarty'), []],
];
