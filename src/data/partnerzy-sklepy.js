// Wyróżnienie sklepów partnerskich (Michał 15.12.2026: „jak najwięcej proponować rakiety z Forehandu i Oxdoga”).
// To osobna, oznaczona sekcja „Sklepy partnerskie” – NIE zmienia kolejności ofert w porównaniu cen (zasady dla sklepów).
import { rakiety } from './rakiety.js';
import { oferty, kodSklepu, linkDoSklepu } from './ceny.js';
import { sklep } from './sklepy.js';

// Kolejność kart na stronie. sporty: w których zakładkach pokazywać sklep.
export const SKLEPY_PARTNERSKIE = [
  {
    id: 'labandeja',
    sporty: ['padel'],
    tytul: 'Labandeja.pl – rakiety Oxdog',
    opis: 'Pełna kolekcja Oxdog 2027: Ultimate, Hyper i Pure. Rakiety, którymi grają zawodnicy z czołówki Premier Padel.',
    przycisk: { tekst: 'Zobacz rakiety Oxdog', url: '/padel/rakiety/oxdog/' },
    marka: 'oxdog',
  },
  {
    // Sklepdopadla.com (Michał 16.12.2026: „umieścić mocniej, tak samo jak Labandeję”). Rozliczenie: UTM + comiesięczne zestawienie.
    id: 'sklepdopadla',
    sporty: ['padel'],
    tytul: 'Sklepdopadla.com – nowe rakiety 2027',
    opis: 'Sklep padlowy z Nox, Bullpadel, Head, Adidas i Babolat. Nowe modele 2027: AT10 Agustína Tapii, Ventus, Vertex 05 i Hack 05.',
    przycisk: { tekst: 'Rakiety w Sklepdopadla.com', url: '/sklep/sklepdopadla/' },
    // Prowizja jeszcze nie ustalona – bez zdania o prowizji na profilu sklepu.
    notka: 'Sklepdopadla.com współpracuje z Rakietomatem.',
  },
  {
    id: 'forehand',
    sporty: ['tenis', 'squash', 'padel'],
    tytul: 'Forehand.pl – 5% taniej z kodem RAKIETOMAT',
    opis: 'Rakiety Babolat, Head, Wilson, Yonex, Tecnifibre i Dunlop. Sklep w Częstochowie i sklep internetowy. Kod działa na cały sklep i łączy się z promocjami.',
    przycisk: { tekst: 'Rakiety w Forehand.pl', url: '/sklep/forehand/' },
  },
  {
    // Geo Shot: kod RAKIETOMAT −10%, prowizja 10% (Michał 15.12.2026: „promujmy te rakiety”).
    id: 'geoshot',
    sporty: ['padel'],
    tytul: 'Geo Shot – 10% taniej z kodem RAKIETOMAT',
    opis: 'Polska marka rakiet do padla: Aurora, Puera, Nyctanthus i Aestus. Od miękkich rakiet na start po diamenty z karbonem 18K, w cenach niższych niż topowe modele dużych marek.',
    przycisk: { tekst: 'Zobacz rakiety Geo Shot', url: '/padel/rakiety/geoshot/' },
    marka: 'geoshot',
  },
];

const zOferta = (r, id) => oferty(r).find((o) => o.sklep.id === id);

// Rakiety z ofertą danego sklepu (opcjonalnie w jednym sporcie).
export function rakietyWSklepie(id, sport) {
  return rakiety.filter((r) => (!sport || r.sport === sport) && zOferta(r, id));
}

// Kilka rakiet do pokazania przy sklepie: najpierw te, w których partner jest najtańszy, potem modele zawodowców i nowsze.
export function polecaneZeSklepu(id, sport, ile = 4) {
  const lista = rakietyWSklepie(id, sport).map((r) => {
    const o = oferty(r);
    return { r, najtaniej: o[0].sklep.id === id ? 1 : 0 };
  });
  lista.sort((a, b) => b.najtaniej - a.najtaniej || b.r.gracze.length - a.r.gracze.length || b.r.rok - a.r.rok);
  // różne marki/serie, żeby nie pokazać czterech juniorek jednej serii
  const wynik = [];
  const serie = new Set();
  for (const x of lista) {
    const k = `${x.r.marka}|${x.r.seria}`;
    if (serie.has(k)) continue;
    serie.add(k);
    wynik.push(x.r);
    if (wynik.length >= ile) break;
  }
  return wynik;
}

export function sklepyPartnerskieDlaSportu(sport) {
  return SKLEPY_PARTNERSKIE.filter((p) => !sport || p.sporty.includes(sport))
    .map((p) => ({ ...p, sklep: sklep(p.id), kod: kodSklepu(p.id, sport), link: linkDoSklepu(p.id, sklep(p.id).url) }))
    .filter((p) => p.sklep);
}
