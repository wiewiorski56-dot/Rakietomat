// Rakiety do padla. Kolumny:
// [marka, seria, model, rok, cena katalogowa (zł, orientacyjnie), [poziom od, do], parametry, gracze, opis?, ekspert?]
// parametry: w = waga, k = kształt, b = balans, r = rdzeń, f = powierzchnia
// gracze: kto z czołówki Premier Padel gra tą rakietą (źródła: rankingpalas.com, actu-padel.com, 12.2026).

const D = 'Diament', L = 'Łza', O = 'Okrągła';
const p = (w, k, b, r, f) => ({ w, k, b, r, f });

export default [
  // NOX
  ['nox', 'AT10', 'AT10 Genius 12K Alum Xtrem', 2026, 1149, [3, 5], p('360–375 g', L, 'Średni', 'EVA średnia (Mld Black)', 'Karbon 12K + aluminium'), ['Agustín Tapia'], 'Rakieta numeru 1 na świecie, Agustína Tapii. Uniwersalna: tyle samo kontroli, co mocy, z dużym czuciem piłki.', true],
  ['nox', 'AT10', 'AT10 Genius 18K', 2026, 1199, [4, 5], p('360–375 g', L, 'Średni/wysoki', 'EVA średnio twarda', 'Karbon 18K'), [], 'Twardsza wersja AT10 z karbonem 18K. Więcej precyzji przy mocnych uderzeniach.', true],
  ['nox', 'AT10', 'AT10 Genius 18K', 2025, 1049, [4, 5], p('360–375 g', L, 'Średni/wysoki', 'EVA średnio twarda', 'Karbon 18K'), [], 'Poprzedni rocznik AT10. Często dużo tańszy od nowej wersji przy bardzo podobnych parametrach.'],
  ['nox', 'Ventus', 'EA10 Ventus Hybrid 12K Xtrem', 2026, 1049, [4, 5], p('360–375 g', L, 'Średni/wysoki', 'EVA średnia', 'Karbon 12K'), ['Edu Alonso']],
  ['nox', 'Ventus', 'Ventus Attack 12K Xtrem', 2026, 1099, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon 12K'), ['Aimar Goñi']],
  ['nox', 'Ventus', 'Ventus Hybrid Lite 12K', 2026, 899, [3, 5], p('345–360 g', L, 'Średni', 'EVA miękka', 'Karbon 12K'), ['Marina Guinart', 'Victoria Iglesias'], 'Lżejsza wersja Ventus Hybrid, wybierana przez zawodniczki z czołówki.'],
  ['nox', 'Ventus', 'VK10 Ventus Control 12K', 2026, 949, [3, 5], p('355–370 g', O, 'Niski', 'EVA średnia', 'Karbon 12K'), ['Aranzazu Osoro']],
  ['nox', 'ML10', 'ML10 Pro Cup Luxury', 2025, 749, [2, 4], p('360–375 g', O, 'Niski', 'EVA miękka', 'Włókno szklane + karbon'), [], 'Legendarna rakieta kontrolna. Okrągła główka, duży sweet spot, bardzo łatwa w prowadzeniu.', true],
  ['nox', 'X-One', 'X-One Evo', 2025, 349, [1, 2], p('350–365 g', O, 'Niski', 'EVA miękka', 'Włókno szklane'), [], 'Jedna z najpopularniejszych rakiet na start. Lekka, miękka i wybaczająca błędy.'],

  // HEAD
  ['head', 'Coello', 'Coello Pro', 2026, 1199, [4, 5], p('360–375 g', D, 'Wysoki (ok. 272 mm)', 'EVA twarda', 'Karbon (Auxetic 2.0)'), ['Arturo Coello'], 'Rakieta Arturo Coello, numeru 1 na świecie. Diament z dużą mocą przy smeczu.'],
  ['head', 'Speed', 'Speed Pro', 2025, 1049, [4, 5], p('360–375 g', L, 'Średni (ok. 270 mm)', 'EVA średnia', 'Karbon (Auxetic 2.0)'), ['Fran Guerrero']],
  ['head', 'Speed', 'Speed Motion', 2025, 749, [2, 4], p('350–365 g', L, 'Średni', 'EVA miękka', 'Włókno szklane + karbon'), ['Carmen Goenaga']],
  ['head', 'Extreme', 'Extreme Pro', 2025, 1099, [4, 5], p('360–375 g', L, 'Wysoki', 'EVA twarda', 'Karbon (Auxetic 2.0)'), ['Iñigo Jofre'], 'Ofensywna rakieta z technologią Auxetic, dająca bardzo dobre czucie piłki.'],
  ['head', 'Extreme', 'Extreme Motion', 2026, 799, [3, 4], p('350–365 g', L, 'Średni/wysoki', 'EVA średnia', 'Włókno szklane + karbon'), ['Paula Josemaría']],
  ['head', 'Gravity', 'Gravity Motion', 2025, 749, [3, 4], p('350–365 g', O, 'Niski', 'EVA miękka', 'Włókno szklane + karbon'), ['Andrea Ustero']],
  ['head', 'Delta', 'Delta Motion', 2025, 599, [2, 3], p('350–365 g', L, 'Średni', 'EVA miękka', 'Włókno szklane'), [], 'Rakieta dla graczy, którzy wyrośli z pierwszej rakiety i chcą więcej mocy.'],

  // ADIDAS
  ['adidas', 'Metalbone', 'Metalbone HRD+ 3.5', 2026, 1299, [5, 5], p('345–360 g (+ odważniki)', D, 'Wysoki', 'EVA bardzo twarda', 'Karbon 18K'), ['Alejandro Galán'], 'Rakieta Ale Galána z regulacją wagi. Dla bardzo mocno uderzających graczy.'],
  ['adidas', 'Metalbone', 'Metalbone 3.4', 2025, 1099, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon 12K'), [], 'Ofensywna, z regulacją wagi. Dla graczy, którzy kończą punkty smeczem.'],
  ['adidas', 'Cross It', 'Cross It Carbon 3.5', 2026, 999, [3, 5], p('360–375 g', L, 'Średni', 'EVA średnia', 'Karbon 3K'), ['Maxi Arce']],
  ['adidas', 'Cross It', 'Cross It Light 3.5', 2026, 899, [3, 5], p('345–360 g', L, 'Średni', 'EVA miękka', 'Karbon 3K'), ['Marta Ortega']],
  ['adidas', 'Arrow Hit', 'Arrow Hit Pro EDT', 2026, 1049, [4, 5], p('355–370 g', L, 'Średni/wysoki', 'EVA średnia', 'Karbon 12K'), ['Ariana Sánchez']],
  ['adidas', 'Drive', 'Drive 3.3', 2025, 399, [1, 2], p('355–370 g', O, 'Niski', 'EVA miękka', 'Włókno szklane'), [], 'Prosta, miękka rakieta dla osób, które dopiero poznają padla.'],

  // BULLPADEL
  ['bullpadel', 'Neuron', 'Neuron 02 Edge', 2026, 1149, [4, 5], p('360–375 g', L, 'Średni', 'EVA średnia', 'Karbon 18K'), ['Federico Chingotto'], 'Rakieta Fede Chingotto. Bardzo zwrotna, nastawiona na kontrolę i szybkie wymiany przy siatce.'],
  ['bullpadel', 'Hack', 'Hack 04 Hybrid', 2026, 1099, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon 18K'), ['Paquito Navarro'], 'Rakieta Paquito Navarro. Bardzo ofensywna, dla graczy z mocnym smeczem.'],
  ['bullpadel', 'Vertex', 'Vertex 05', 2026, 1149, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA średnio twarda', 'Karbon 12K'), ['Juan Tello', 'Pablo Cardona']],
  ['bullpadel', 'Vertex', 'Vertex 05 Woman', 2026, 1099, [4, 5], p('345–360 g', D, 'Wysoki', 'EVA średnia', 'Karbon 12K'), ['Delfina Brea']],
  ['bullpadel', 'Vertex', 'Vertex 04', 2025, 999, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA średnio twarda', 'Karbon 12K'), [], 'Klasyczna rakieta ofensywna. Dużo mocy przy smeczu, wymaga szybkiej ręki.'],
  ['bullpadel', 'XPLO', 'XPLO', 2026, 1049, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon'), ['Martín Di Nenno']],
  ['bullpadel', 'Elite', 'Elite Woman', 2026, 999, [3, 5], p('345–360 g', L, 'Średni', 'EVA średnia', 'Karbon'), ['Gemma Triay']],
  ['bullpadel', 'Pearl', 'Pearl', 2026, 1049, [4, 5], p('345–360 g', D, 'Wysoki', 'EVA średnia', 'Karbon'), ['Bea González']],
  ['bullpadel', 'Wonder', 'Wonder', 2026, 899, [3, 5], p('345–360 g', L, 'Średni', 'EVA miękka', 'Karbon'), ['Claudia Fernández']],
  ['bullpadel', 'Ionic', 'Ionic Power', 2026, 899, [3, 5], p('360–375 g', D, 'Wysoki', 'EVA średnia', 'Karbon'), ['Javi Leal']],
  ['bullpadel', 'Ionic', 'Ionic Light', 2026, 849, [3, 4], p('345–360 g', L, 'Średni', 'EVA miękka', 'Karbon'), ['Claudia Jensen']],
  ['bullpadel', 'Flow', 'Flow Legend', 2026, 849, [3, 4], p('345–360 g', O, 'Niski', 'EVA miękka', 'Karbon'), ['Alejandra Salazar']],
  ['bullpadel', 'Indiga', 'Indiga W', 2025, 449, [1, 3], p('345–360 g', O, 'Niski', 'EVA miękka', 'Włókno szklane'), [], 'Lekka rakieta dla początkujących, często wybierana przez kobiety i juniorów.'],

  // BABOLAT
  ['babolat', 'Viper', 'Viper 3.0 Juan Lebrón', 2026, 1199, [4, 5], p('360–380 g', D, 'Wysoki', 'EVA twarda', 'Karbon 3K'), ['Juan Lebrón'], 'Rakieta Juana Lebróna. Diament z wysokim balansem: moc i precyzja dla ofensywnych graczy.', true],
  ['babolat', 'Viper', 'Technical Viper Soft 3.0', 2026, 1099, [4, 5], p('355–370 g', D, 'Wysoki', 'EVA miękka', 'Karbon 3K'), ['Alejandra Alonso']],
  ['babolat', 'Viper', 'Technical Viper', 2025, 1049, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon 3K'), [], 'Mocna i precyzyjna, dla zaawansowanych graczy ofensywnych.', true],
  ['babolat', 'Viper', 'Air Viper', 2025, 949, [3, 5], p('355–370 g', D, 'Średni/wysoki', 'EVA średnia', 'Karbon 3K'), ['Martina Calvo'], 'Lżejsza wersja Vipera. Łatwiejsza w prowadzeniu, ale wciąż ofensywna.'],
  ['babolat', 'Counter', 'Counter Veron', 2025, 849, [3, 4], p('355–370 g', O, 'Niski', 'EVA miękka', 'Karbon'), [], 'Rakieta kontrolna dla graczy, którzy budują punkty cierpliwie z tyłu kortu.'],
  ['babolat', 'Contact', 'Contact', 2025, 329, [1, 2], p('340–360 g', O, 'Niski', 'EVA miękka', 'Włókno szklane'), [], 'Tania, lekka rakieta na pierwsze gry.'],

  // SIUX
  ['siux', 'Fenix', 'Fenix Pro', 2026, 1099, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon 24K'), ['Leandro Augsburger'], 'Rakieta Leo Augsburgera, jednego z najmocniej uderzających graczy w tourze.'],
  ['siux', 'Electra', 'Electra ST5 Pro', 2026, 1099, [4, 5], p('360–375 g', L, 'Średni/wysoki', 'EVA średnio twarda', 'Karbon 24K'), ['Franco Stupaczuk'], 'Rakieta Stupy. Balans między mocą a kontrolą.'],
  ['siux', 'Electra', 'Electra ST3 Pro', 2025, 949, [4, 5], p('360–375 g', L, 'Średni/wysoki', 'EVA twarda', 'Karbon 24K'), []],
  ['siux', 'Diablo', 'Diablo Pro SE', 2026, 1049, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon'), ['Tino Libaak']],
  ['siux', 'Valkiria', 'Valkiria Pro', 2026, 999, [4, 5], p('345–360 g', D, 'Wysoki', 'EVA średnia', 'Karbon'), ['Sofía Araújo']],
  ['siux', 'Fenix', 'Fenix 4', 2025, 649, [2, 4], p('355–370 g', L, 'Średni', 'EVA średnia', 'Karbon 3K'), [], 'Uniwersalna rakieta z karbonem w rozsądnej cenie.'],

  // DROP SHOT
  ['dropshot', 'Axion', 'Axion Attack 2.0', 2026, 1049, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon 24K'), ['Jon Sanz']],
  ['dropshot', 'Explorer', 'Explorer Pro Attack 2.0', 2026, 999, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA Pro High Density', 'Karbon 24K Twill'), ['Lucas Campagnolo']],

  // LOK
  ['lok', 'Maxx', 'Maxx Hype Gen 2', 2026, 1049, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon'), ['Mike Yanguas']],
  ['lok', 'Maxx', 'Maxx Flow Gen 2', 2026, 949, [3, 5], p('350–365 g', L, 'Średni', 'EVA średnia', 'Karbon'), ['Bea Caldera']],

  // WILSON
  ['wilson', 'Endure', 'Endure Pro V1', 2026, 949, [4, 5], p('360–375 g', L, 'Średni', 'EVA średnia', 'Karbon'), ['Momo González']],
  ['wilson', 'Defy', 'Defy Pro V1', 2026, 949, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon'), ['Javi Garrido']],
  ['wilson', 'Bela', 'Bela Pro V3', 2025, 999, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon'), [], 'Rakieta sygnowana przez legendę padla, Fernando Belasteguína.'],

  // JOMA, STARVIE, OXDOG, TACTICAL
  ['joma', 'Blast', 'Blast Pro HRD', 2026, 899, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon'), ['Juanlu Esbrí']],
  ['joma', 'Hyper', 'Hyper Vero Virseda', 2026, 849, [3, 5], p('345–360 g', L, 'Średni', 'EVA średnia', 'Karbon'), ['Verónica Virseda']],
  ['starvie', 'Triton', 'Triton Power+', 2026, 999, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon'), ['Tamara Icardo']],
  ['oxdog', 'Hyper', 'Hyper Pro 2.0', 2026, 999, [4, 5], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon'), ['Álex Ruiz']],
  ['tactical', 'El Jefe', 'El Jefe Master Edition', 2026, 1099, [4, 5], p('360–375 g', L, 'Średni/wysoki', 'EVA średnia', 'Karbon'), ['Lucas Bergamini']],

  // KUIKMA (Decathlon)
  ['kuikma', 'Hybrid', 'Hybrid Pro Coki Nieto', 2026, 799, [4, 5], p('360–375 g', L, 'Średni', 'EVA średnia', 'Karbon'), ['Coki Nieto'], 'Rakieta Coki Nieto z Decathlonu. Topowy poziom za wyraźnie niższą cenę niż u konkurencji.'],
  ['kuikma', 'PR', 'PR 990 Power', 2025, 599, [3, 4], p('360–375 g', D, 'Wysoki', 'EVA twarda', 'Karbon'), [], 'Ofensywna rakieta Decathlonu z karbonem w cenie średniej półki.'],
  ['kuikma', 'PR', 'PR 190', 2025, 199, [1, 1], p('340–360 g', O, 'Niski', 'EVA miękka', 'Włókno szklane'), [], 'Najtańszy sensowny sposób, żeby spróbować padla.'],
];
