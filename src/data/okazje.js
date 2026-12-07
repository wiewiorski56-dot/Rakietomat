// Strona /promocje/: gdzie dziś najbardziej opłaca się porównać ceny.
// Liczymy WYŁĄCZNIE z prawdziwych cen tego samego modelu w różnych sklepach (ceny-sklepy.js).
// To NIE jest „obniżka” w rozumieniu Omnibusa: nie podajemy przekreślonej „ceny przed obniżką”,
// tylko różnicę między najtańszym a najdroższym sprawdzonym sklepem.
import { rakiety } from './rakiety.js';
import { oferty } from './ceny.js';

const MIN_PROC = 8;   // mniejsze różnice to szum
const MAX_PROC = 50;  // większe zwykle oznaczają złe dopasowanie wariantu – pomijamy

export function okazje(sport, limit = 30) {
  const lista = [];
  for (const r of rakiety) {
    if (r.sport !== sport) continue;
    const o = oferty(r);
    if (o.length < 2) continue;
    const min = o[0].cena, max = o[o.length - 1].cena;
    const proc = Math.round(((max - min) / max) * 100);
    if (proc < MIN_PROC || proc > MAX_PROC) continue;
    lista.push({ r, o, min, max, oszczednosc: Math.round(max - min), proc });
  }
  return lista.sort((a, b) => b.oszczednosc - a.oszczednosc).slice(0, limit);
}
