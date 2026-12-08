// Opinie graczy pod rakietami („Grałeś tą rakietą? Daj swoją opinię”).
// Zapis idzie do tego samego skryptu Apps Script co alert ceny (narzedzia/alert-cen/Kod.gs, arkusz „Opinie”).
// Każda opinia czeka na moderację: publikujemy tylko wiersze z „TAK” w kolumnie „Publikuj”.
// Zatwierdzone opinie pobiera przed buildem scripts/import-opinie.mjs → src/data/opinie.json.
import { ALERT_URL } from './alerty.js';
import zapisane from './opinie.json' with { type: 'json' };

// Włącznik całej funkcji (formularz + sekcje w regulaminie i polityce prywatności). Wymaga też ALERT_URL.
export const OPINIE_WLACZONE = false;
export const OPINIE_URL = OPINIE_WLACZONE ? ALERT_URL : '';
export const OPINIE_WIDOCZNE = !!OPINIE_URL || import.meta.env?.PUBLIC_PODGLAD_ALERTU === '1';

export const STAZ = { krotko: 'mniej niż miesiąc', srednio: '1–6 miesięcy', dlugo: 'ponad pół roku' };

// Opinie jednej rakiety, od najnowszej.
export function opinieRakiety(r) {
  return ((zapisane.opinie || {})[`${r.sport}/${r.slug}`] || []).slice().sort((a, b) => (b.d || '').localeCompare(a.d || ''));
}
export function sredniaOcena(lista) {
  if (!lista.length) return null;
  return Math.round(lista.reduce((s, o) => s + o.o, 0) / lista.length * 10) / 10;
}
