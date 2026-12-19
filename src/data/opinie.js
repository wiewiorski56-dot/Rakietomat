// Opinie graczy pod rakietami („Grałeś tą rakietą? Daj swoją opinię”).
// Zapis idzie do skryptu ogłoszeń (SKRYPT_OGLOSZEN) z dopisanym plikiem narzedzia/ogloszenia/Opinie.gs (arkusz „Rakietomat - opinie”, 11.12).
// Każda opinia czeka na moderację: publikujemy tylko wiersze z „TAK” w kolumnie „Publikuj”.
// Zatwierdzone opinie pobiera przed buildem scripts/import-opinie.mjs → src/data/opinie.json.
import { SKRYPT_OGLOSZEN } from './ogloszenia.js';
import zapisane from './opinie.json' with { type: 'json' };

// Włącznik całej funkcji (formularz + sekcje w regulaminie i polityce prywatności). Wymaga też SKRYPT_OGLOSZEN.
export const OPINIE_WLACZONE = true; // Michał 11.12: plan RacketGuide, punkt 3
export const OPINIE_URL = OPINIE_WLACZONE ? SKRYPT_OGLOSZEN : '';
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
