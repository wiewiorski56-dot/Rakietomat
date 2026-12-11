// Odznaka „Ocena Rakietomatu” do wstawienia na stronach sklepów i klubów (link zwrotny do karty rakiety).
import { rakiety } from '../../../data/rakiety.js';
import { ocena } from '../../../data/ocena.js';

export function getStaticPaths() {
  return rakiety.map((r) => ({ params: { sport: r.sport, slug: r.slug }, props: { r } }));
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET({ props: { r } }) {
  const { ogolna } = ocena(r);
  const nazwa = `${r.markaNazwa} ${r.model}`;
  const krotka = nazwa.length > 30 ? nazwa.slice(0, 29) + '…' : nazwa;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="64" viewBox="0 0 220 64" role="img" aria-label="Ocena Rakietomatu ${esc(nazwa)}: ${ogolna}/100">
<rect x="0.5" y="0.5" width="219" height="63" rx="10" fill="#fff" stroke="#e3dde3"/>
<circle cx="32" cy="32" r="23" fill="#d0192f"/>
<text x="32" y="38" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="18" font-weight="700" fill="#fff">${ogolna}</text>
<text x="64" y="22" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#d0192f">OCENA RAKIETOMATU</text>
<text x="64" y="38" font-family="Arial,Helvetica,sans-serif" font-size="11" fill="#16121a">${esc(krotka)}</text>
<text x="64" y="53" font-family="Arial,Helvetica,sans-serif" font-size="10" fill="#6b6470">${ogolna}/100 · rakietomat.pl</text>
</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
