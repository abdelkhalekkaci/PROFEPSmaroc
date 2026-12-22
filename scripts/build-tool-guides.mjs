// Ajoute un guide rédigé (≥ 800 mots par page) et des questions fréquentes aux pages outils du kit.
// Usage : node scripts/build-tool-guides.mjs [slug ...]   (sans argument : toutes les pages de scripts/tool-guides/)
// Idempotent : le bloc est remplacé entre les marqueurs TOOL_GUIDE_START/END et TOOL_FAQ_START/END.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const PUB = path.join(ROOT, 'public');
const DIR = path.join(ROOT, 'scripts', 'tool-guides');
const ONLY = process.argv.slice(2);

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

const CSS = '<style>.kt .tg{line-height:1.65}.kt .tg h2{font-size:1.4rem;font-weight:800;margin:30px 0 8px}.kt .tg h3{font-size:1.08rem;font-weight:700;margin:18px 0 6px}.kt .tg p{margin:.5em 0}.kt .tg ul{list-style:disc;padding-left:1.35rem;margin:.5em 0}.kt .tg ol{list-style:decimal;padding-left:1.35rem;margin:.5em 0}.kt .tg li{margin:.25em 0}.kt .tg td,.kt .tg th{text-align:left}.kt .tg a{color:var(--accent);font-weight:600;text-decoration:underline}.kt .tg .tg-box{background:var(--card);border-left:4px solid var(--accent);border-radius:10px;padding:12px 14px;margin:14px 0}</style>';

function block(d) {
  const secs = d.sections.map((s) => `<h2 id="${s.id}">${esc(s.h2)}</h2>\n${s.html}`).join('\n');
  return `<!-- TOOL_GUIDE_START -->${CSS}<section class="tg" aria-label="Guide d'utilisation">\n${secs}\n<p class="note">Mis à jour le <time datetime="${d.updated}">${d.updatedLabel}</time> · ProfEPS.ma</p>\n</section><!-- TOOL_GUIDE_END -->`;
}
function faqBlock(d) {
  return `<!-- TOOL_FAQ_START --><div class="tg-faq">${d.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${a}</p>`).join('')}</div><!-- TOOL_FAQ_END -->`;
}
const words = (h) => {
  const m = h.match(/<main[\s\S]*<\/main>/);
  return (m ? m[0] : h).replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
};

const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.mjs'));
let done = 0;
for (const f of files) {
  const d = (await import(pathToFileURL(path.join(DIR, f)).href)).default;
  if (ONLY.length && !ONLY.includes(d.slug)) continue;
  const p = path.join(PUB, d.slug + '.html');
  let h = fs.readFileSync(p, 'utf8');

  // 1. Guide avant « Questions fréquentes »
  h = h.replace(/<!-- TOOL_GUIDE_START -->[\s\S]*?<!-- TOOL_GUIDE_END -->/, '');
  const qf = '<h2>Questions fréquentes</h2>';
  if (h.split(qf).length !== 2) throw new Error(`${d.slug} : titre « Questions fréquentes » absent ou multiple`);
  h = h.replace(qf, block(d) + qf);

  // 2. Questions supplémentaires juste après la dernière réponse de la FAQ visible
  h = h.replace(/<!-- TOOL_FAQ_START -->[\s\S]*?<!-- TOOL_FAQ_END -->/, '');
  const iMain = h.indexOf('</main>');
  const iP = h.lastIndexOf('</p>', iMain);
  const iEnd = iP < 0 ? -1 : iP + 4;
  if (iMain < 0 || iEnd < 0 || iEnd < h.indexOf(qf)) throw new Error(`${d.slug} : fin du bloc outil introuvable`);
  h = h.slice(0, iEnd) + faqBlock(d) + h.slice(iEnd);

  // 3. FAQPage JSON-LD
  let ok = false;
  h = h.replace(/<script type="application\/ld\+json">([^<]*"@type":"FAQPage"[^<]*)<\/script>/, (m, j) => {
    const o = JSON.parse(j);
    const fq = [].concat(o['@graph'] || o).find((x) => x['@type'] === 'FAQPage');
    if (!fq || !Array.isArray(fq.mainEntity)) return m;
    const names = new Set(fq.mainEntity.map((q) => q.name));
    for (const [q, a] of d.faq) if (!names.has(q)) fq.mainEntity.push({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } });
    ok = true;
    return `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
  });
  if (!ok) throw new Error(`${d.slug} : FAQPage absent`);

  // 4. Liens internes : ils doivent exister
  for (const m of (block(d) + faqBlock(d)).matchAll(/href="\/([^"#?]+)"/g)) {
    if (!fs.existsSync(path.join(PUB, m[1]))) throw new Error(`${d.slug} : lien cassé /${m[1]}`);
  }

  fs.writeFileSync(p, h);
  const w = words(h);
  console.log(`${w >= 800 ? '✔' : '✘'} ${d.slug}.html : ${w} mots`);
  done++;
}
console.log(`${done} page(s) mise(s) à jour.`);
