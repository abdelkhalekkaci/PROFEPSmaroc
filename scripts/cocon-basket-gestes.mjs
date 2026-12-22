// Basket-ball : fin de la concurrence « gestes d'arbitrage » entre le règlement et la planche des gestes.
// - reglement-basketball-fiba-gestes-arbitrage-eps.html : recentré sur le règlement (H1, og:title, headline, description),
//   la partie III renvoie vers la planche des 72 gestes.
// - article-gestes-arbitres-basketball.html : page de référence des gestes et signes (titre, og, description).
// Idempotent.
import fs from 'node:fs';
const R = (s, a, b, f) => { if (s.includes(b)) return s; if (!s.includes(a)) throw new Error(f + ' : absent ' + a.slice(0, 70)); return s.split(a).join(b); };

let f = 'public/reglement-basketball-fiba-gestes-arbitrage-eps.html', s = fs.readFileSync(f, 'utf8');
s = R(s, "Règlement Basketball (Règles FIBA 2026) & Gestes d'Arbitrage : Terrain Coté, Règles Officielles, Gestes Illustrés &amp; PDF Fédéral", 'Règlement du basket-ball (règles FIBA 2026) : terrain coté, règles officielles, adaptations EPS et PDF fédéral', f);
s = s.split("Règlement Officiel du Basketball (Règles FIBA 2026), Terrain 28×15m, Gestes d'Arbitrage Illustrés & PDF").join('Règlement Officiel du Basketball (Règles FIBA 2026), Terrain 28×15m, Adaptations EPS & PDF');
s = s.replace(/(<meta name="description" content=")[^"]*/, '$1Règlement complet du basket-ball 5x5 (code FIBA 2026) : terrain 28×15 m, pas zéro, 3, 5, 8 et 24 secondes, fautes et règlement aménagé pour l’EPS au Maroc.');
s = s.replace(/(<meta property="og:description" content=")[^"]*/, '$1Règlement complet du basket-ball 5x5 (code FIBA 2026) : terrain 28×15 m, pas zéro, 3, 5, 8 et 24 secondes, fautes et règlement aménagé pour l’EPS au Maroc.');
if (!s.includes('GESTES_RENVOI')) {
  const m = s.match(/<h2[^>]*>III\. Guide Illustré des Signes et Gestes Officiels d'Arbitrage<\/h2>/);
  if (!m) throw new Error(f + ' : partie III introuvable');
  s = s.replace(m[0], m[0] + '\n<!-- GESTES_RENVOI --><p style="margin:.6rem 0 1rem;padding:.8rem 1rem;border-left:4px solid #3347D6;background:#eef2ff;border-radius:10px;color:#1e293b">Les principaux signaux sont résumés ci-dessous. La <a href="article-gestes-arbitres-basketball.html" style="color:#3347D6;font-weight:800">planche complète des 72 gestes et signes de l’arbitre de basket</a>, illustrée et accompagnée d’un livret PDF, est sur une page dédiée.</p>');
}
fs.writeFileSync(f, s);

f = 'public/article-gestes-arbitres-basketball.html'; s = fs.readFileSync(f, 'utf8');
const T = 'Gestes et signes de l’arbitre de basket FIBA (72 signaux + PDF)';
const D = 'Les 72 gestes et signes officiels de l’arbitre de basket FIBA illustrés : chronomètre, points, marcher, reprise de dribble, fautes et livret PDF à imprimer.';
s = s.replace(/<title>[^<]*<\/title>/, `<title>${T}</title>`);
s = s.replace(/(<meta property="og:title" content=")[^"]*/, '$1' + T).replace(/(<meta name="twitter:title" content=")[^"]*/, '$1' + T);
s = s.replace(/(<meta name="description" content=")[^"]*/, '$1' + D).replace(/(<meta property="og:description" content=")[^"]*/, '$1' + D).replace(/(<meta name="twitter:description" content=")[^"]*/, '$1' + D);
fs.writeFileSync(f, s);
console.log('✔ titre', T.length, 'car. · description', D.length, 'car.');
