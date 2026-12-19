// Dopasowanie nazwy produktu ze sklepu do rakiety z bazy (sport|marka|model|rok).
// Zasady: wszystkie słowa modelu muszą wystąpić w nazwie sklepu, rok (jeśli jest w nazwie) musi się zgadzać,
// a słowo-wariant (L, UL, Team, Lite, Junior…) w nazwie sklepu, którego nie ma w modelu, odrzuca dopasowanie.
const WARIANTY = new Set(['l','ul','lite','light','team','jr','junior','s','ls','uls','pro','tour','mp','plus','x','xl','elite','power','control','attack','hybrid','comfort','soft','hard','woman','w','girl','lady','ss','ns','sl','hrd','edt','mini','game','ace','alpha','legend','classic','sb','misfit','concept','reverse','rg','ultralight','superlight','cloud','premier','super','os','noir','finals','se','buenos','limited','ltd','98l','100l','97l','100ul','100s','100ls','100uls','98s','16x19','18x20','pwr','fdb','kids','26','25','23','21','19','geo','luxury','cup','evo','one','motion','vibe','x-top','neo','sls','carbon','titanium','graphite','pack','set','zestaw','testowe','testowa','dl','v2','d','100d','97d']);

// Dodatki w nazwach sklepów nie są częścią modelu: „+ PIŁKI DUNLOP” (zestaw) i „LIGHT” w nazwie koloru („LIGHT BLUE”),
// bo „light” to też wariant rakiety. Same kolory niczego nie odrzucają (nie są wariantami).
export const oczysc = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l')
  .replace(/\s*\+\s*(pilk|naciag|pokrowiec|torba)[\s\S]*$/, '').replace(/\b(light|dark) (?=(blue|pink|grey|gray|green)\b)/g, ' ');
export const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l')
  .replace(/(\d\d)\/(\d\d)/g, '$1x$2').replace(/\bv(\d+)\.0\b/g, 'v$1').replace(/\btfight\b/g, 't fight').replace(/\bjunior\b/g, 'jr').replace(/\bjr(\d\d)\b/g, 'jr $1').replace(/\bti\./g, 'ti ').replace(/\bdunlop (2\d) /g, 'dunlop 20$1 ').replace(/\broger federer\b/g, 'rf 01').replace(/\+/g, ' plus ').replace(/\b(\d{1,2})[- ]?gen\b\.?/g, ' gen$1 ').replace(/\bgen ?(\d{1,2})\b/g, ' gen$1 ').replace(/\b(\d{3})g\b/g, ' ').replace(/\b(sx|fx|cx)(\d{3})\b/g, '$1 $2')
  .replace(/[’`]/g, "'").replace(/'(\d\d)\b/g, ' 20$1 ').replace(/[()\/,+]/g, ' ')
  .replace(/\bxtreme\b/g, 'xtrem').replace(/\bctrl\b/g, 'control').replace(/\bcmf\b/g, 'comfort').replace(/\bedition\b/g, 'edt')
  .replace(/\bvenus\b/g, 'ventus').replace(/\bmpl\b/g, 'mp l').replace(/\bhyb\b/g, 'hybrid').replace(/\bctr\b/g, 'control')
  .replace(/\s+/g, ' ').trim();
const tok = (s) => norm(s).split(' ').filter(Boolean);

// cena (opcjonalnie) rozstrzyga, który rocznik tego samego modelu sprzedaje sklep, gdy nazwa nie podaje roku.
export function dopasuj(rakiety, sport, nazwa, cena) {
  nazwa = oczysc(nazwa);
  // W padlu nie ma rozmiarów: samotne „26”, „27” to rocznik (np. „Bullpadel Icon 27”).
  const t = tok(nazwa).map((x) => (sport === 'padel' && /^2[4-8]$/.test(x) ? '20' + x : x));
  const lata = t.filter((x) => /^20\d\d$/.test(x)).map(Number);
  const maWersje = t.some((x) => /^\d\.\d$/.test(x));
  let best = null, bestN = 0, amb = false, roczniki = [];
  for (const r of rakiety) {
    if (sport && r.sport !== sport) continue;
    if (!(t.includes(norm(r.markaNazwa).split(' ')[0]) || t.includes(r.marka))) continue;
    const rt = tok(r.model).filter((x) => !/^20\d\d$/.test(x) && (maWersje || !/^3\.\d$/.test(x)));
    if (!rt.every((x) => t.includes(x))) continue;
    const marka = tok(r.markaNazwa);
    // „jr” w nazwie sklepu nie odrzuca rakiet dziecięcych opisanych samym rozmiarem (np. Paw 19, B Fly 17)
    const rozmiarJr = rt.some((x) => /^(17|19|21|23|25|26)$/.test(x));
    if (t.some((x) => WARIANTY.has(x) && !rt.includes(x) && !marka.includes(x) && !(x === 'jr' && rozmiarJr))) continue;
    // liczby spoza modelu (np. 107, 98) → inna rakieta
    if (t.some((x) => /^\d{2,3}[a-z]*$/.test(x) && !rt.includes(x) && !tok(r.model).includes(x))) continue;
    if (lata.length && !lata.includes(r.rok)) continue;
    if (rt.length > bestN) { best = r; bestN = rt.length; amb = false; roczniki = [r]; }
    else if (rt.length === bestN && best && best.model === r.model) { amb = true; roczniki.push(r); }
  }
  if (best && amb && cena > 0 && roczniki.length > 1) {
    // Ten sam model w kilku rocznikach: bierzemy rocznik z ceną katalogową najbliższą cenie sklepu (max ±35%).
    const z = roczniki.filter((r) => r.cena > 0).sort((a, b) => Math.abs(a.cena - cena) - Math.abs(b.cena - cena));
    if (z.length && Math.abs(z[0].cena - cena) / z[0].cena <= 0.35 && (z.length < 2 || Math.abs(z[0].cena - cena) < Math.abs(z[1].cena - cena))) return z[0];
    return null;
  }
  return best && !amb ? best : null;
}

// Dopasowanie nazwy piłek ze sklepu do piłek z pilki-dane.js (ten sam sport).
// Wszystkie słowa nazwy piłki (bez „szt.”) muszą wystąpić w nazwie sklepu; liczby spoza nazwy (np. 72 zamiast 4) odrzucają.
// Przy kilku pasujących wygrywa najdłuższa nazwa (np. „Tour XT 4B” przed „Tour 4B”).
const tokP = (s) => norm(oczysc(s)).replace(/\bszt\b\.?/g, ' ').replace(/\./g, ' ').split(' ').filter(Boolean);
export function dopasujPilke(pilki, sport, nazwa) {
  const t = tokP(nazwa);
  let best = null, bestN = 0, amb = false;
  for (const p of pilki) {
    if (p.sport !== sport) continue;
    const pt = tokP(p.nazwa);
    // liczba sztuk bywa w nazwie sklepu pominięta – nie jest wymagana, ale inna liczba odrzuca
    if (!pt.every((x) => t.includes(x) || x === String(p.szt))) continue;
    if (t.some((x) => /^\d+[a-z]?$/.test(x) && !pt.includes(x))) continue;
    if (pt.length > bestN) { best = p; bestN = pt.length; amb = false; }
    else if (pt.length === bestN) amb = true;
  }
  return best && !amb ? best : null;
}
