// Volley-ball : titre et description de la page règlement + gestes (CTR GSC 1,2 % pour 660 impressions ;
// requêtes « geste arbitrage volley », « carton rouge volley signification », « règlement volley 2026 »).
// Idempotent. Usage : node scripts/cocon-volley-reglement.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const F = path.join(ROOT, 'public', 'reglement-volleyball-fivb-gestes-arbitrage-eps.html');
const TITLE = 'Gestes de l’arbitre de volley-ball et règlement FIVB 2026 | ProfEPS';
const DESC = 'Les gestes de l’arbitre de volley-ball illustrés (service, IN/OUT, touches, rotation), le carton rouge expliqué et le règlement FIVB 2026 adapté à l’EPS, avec PDF A4.';

let h = fs.readFileSync(F, 'utf8');
const set = (re, v, who) => { if (!re.test(h)) throw new Error('absent : ' + who); h = h.replace(re, (m, a) => a + v); };
set(/(<title>)[^<]*/, TITLE, 'title');
for (const k of ['og:title', 'twitter:title']) if (new RegExp(`<meta (?:property|name)="${k}"`).test(h)) set(new RegExp(`(<meta (?:property|name)="${k}" content=")[^"]*`), TITLE, k);
for (const k of ['description', 'og:description', 'twitter:description']) if (new RegExp(`<meta (?:property|name)="${k}"`).test(h)) set(new RegExp(`(<meta (?:property|name)="${k}" content=")[^"]*`), DESC, k);
fs.writeFileSync(F, h);
console.log(`✔ titre ${TITLE.length} car., description ${DESC.length} car.`);
