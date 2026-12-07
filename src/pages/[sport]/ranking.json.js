import { listaSportow } from '../../data/sporty.js';
import { daneRankingu } from '../../data/ranking.js';
export function getStaticPaths() { return listaSportow.map((s) => ({ params: { sport: s.id } })); }
export function GET({ params }) {
  return new Response(JSON.stringify(daneRankingu(params.sport)), { headers: { 'Content-Type': 'application/json' } });
}
