import { promocjeTygodniaJSON } from '../data/promocje-tygodnia.js';
// Dane „Promocji tygodnia” dla generatora posta na Instagram (środa). Liczone przy każdej publikacji strony.
export function GET() {
  return new Response(JSON.stringify(promocjeTygodniaJSON()), { headers: { 'Content-Type': 'application/json' } });
}
