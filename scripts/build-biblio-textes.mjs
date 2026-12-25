#!/usr/bin/env node
/**
 * Insère (ou remplace) dans bibliotheque-numerique-eps.html une section de cartes
 * qui reprend TOUS les documents du hub textes-officiels-eps-sport-scolaire-maroc.html,
 * avec les mêmes catégories. Le bouton « Télécharger le PDF » mène à la page du
 * document, où se fait le téléchargement. Lancer après build-hub-all-docs.mjs.
 *
 *   node scripts/build-biblio-textes.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const PUB = path.join(ROOT, 'public');
const PAGE = path.join(PUB, 'bibliotheque-numerique-eps.html');
const START = '<!-- PROFEPS_TEXTES_OFFICIELS_CARDS_START -->';
const END = '<!-- PROFEPS_TEXTES_OFFICIELS_CARDS_END -->';
const ANCHOR = '    <!-- Grille des Dossiers Scientifiques par Famille d\'APS -->';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Source : les sections et les cartes du hub (déjà reliées à leur page).
const HUB = fs.readFileSync(path.join(PUB, 'textes-officiels-eps-sport-scolaire-maroc.html'), 'utf8');
const groups = [...HUB.matchAll(/<section class="tx-sec" id="([^"]+)">\s*<h2>([^<]+)<\/h2>([\s\S]*?)<\/section>/g)]
  .map(([, id, h2, body]) => {
    const [, icon, label] = h2.match(/^(\S+)\s+(.*)$/);
    const list = [...body.matchAll(/<article class="tx-card"[^>]*>([\s\S]*?)<\/article>/g)].map(([, c]) => {
      const t = c.match(/<h3 class="tx-(ar|fr)"[^>]*><a href="([^"]+)">([^<]*)<\/a><\/h3>/);
      const sub = (c.match(/<p class="tx-fr">([^<]*)<\/p>/) || [])[1] || '';
      const meta = [...c.matchAll(/<span>([^<]*)<\/span>/g)].map((m) => m[1]).join(' · ');
      if (!t) throw new Error('Carte du hub illisible : ' + c.slice(0, 120));
      return { ar: t[1] === 'ar', page: t[2], title: t[3], sub, meta };
    });
    return [id, icon, label, list];
  })
  .filter((g) => g[3].length);
const docs = groups.flatMap((g) => g[3]);

// Titres et sous-titres viennent du hub : déjà échappés en HTML.
const card = (d) => `          <article class="bto-card">
            <span class="bto-kicker">${d.meta}</span>
            <h4${d.ar ? ' dir="rtl" lang="ar"' : ''}><a href="${d.page}">${d.title}</a></h4>
            <p>${d.sub}</p>
            <div class="bto-acts"><a class="bto-ex" href="${d.page}">📥 Télécharger le PDF</a></div>
          </article>`;

const CSS = `
#textes-officiels-cartes h4[lang="ar"],#textes-officiels-cartes [dir="rtl"]{font-family:'Tajawal',system-ui,sans-serif}
#textes-officiels-cartes h4 a{color:inherit;text-decoration:none}
#textes-officiels-cartes h4 a:hover{text-decoration:underline}
#textes-officiels-cartes .bto-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:.75rem;margin-bottom:1rem}
#textes-officiels-cartes .bto-eyebrow{display:block;font-size:.75rem;font-weight:800;letter-spacing:.04em;color:#047857;margin-bottom:.25rem}
#textes-officiels-cartes h2{font-size:1.6rem;font-weight:900;color:#0f172a;margin:0;line-height:1.35}
#textes-officiels-cartes .bto-intro{color:#475569;font-size:.95rem;line-height:1.8;margin:.4rem 0 0}
#textes-officiels-cartes .bto-hub{font-weight:800;font-size:.85rem;color:#047857;text-decoration:none;white-space:nowrap}
#textes-officiels-cartes .bto-chips{display:flex;flex-wrap:wrap;gap:.45rem;margin:0 0 1.25rem}
#textes-officiels-cartes .bto-chips a{padding:.35rem .75rem;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#1e293b;font-size:.82rem;font-weight:700;text-decoration:none}
#textes-officiels-cartes h3{font-size:1.1rem;font-weight:900;color:#0f172a;margin:1.6rem 0 .75rem;display:flex;align-items:center;gap:.5rem}
#textes-officiels-cartes h3 small{font-size:.75rem;font-weight:700;color:#64748b}
#textes-officiels-cartes .bto-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:.85rem}
#textes-officiels-cartes .bto-card{display:flex;flex-direction:column;gap:.45rem;padding:1rem 1.05rem;background:#fff;border:1px solid #e2e8f0;border-top:3px solid #10b981;border-radius:14px;transition:box-shadow .15s,transform .15s}
#textes-officiels-cartes .bto-card:hover{box-shadow:0 8px 22px rgba(15,23,42,.08);transform:translateY(-2px)}
#textes-officiels-cartes .bto-kicker{font-size:.72rem;font-weight:700;color:#64748b}
#textes-officiels-cartes h4{font-size:.98rem;font-weight:900;color:#0f172a;margin:0;line-height:1.55}
#textes-officiels-cartes .bto-card p{font-size:.82rem;color:#475569;line-height:1.7;margin:0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
#textes-officiels-cartes .bto-acts{margin-top:auto;padding-top:.5rem;display:flex;flex-wrap:wrap;gap:.45rem}
#textes-officiels-cartes .bto-acts a{display:inline-flex;align-items:center;gap:.3rem;padding:.42rem .75rem;border-radius:9px;font-size:.8rem;font-weight:800;text-decoration:none}
#textes-officiels-cartes .bto-ex{background:#047857;color:#fff}
#textes-officiels-cartes .bto-ex:hover{background:#065f46}
#textes-officiels-cartes .bto-pdf{background:#f1f5f9;color:#0f172a;border:1px solid #e2e8f0}
html[data-theme="dark"] #textes-officiels-cartes h2,html[data-theme="dark"] #textes-officiels-cartes h3,html[data-theme="dark"] #textes-officiels-cartes h4{color:#f1f5f9}
html[data-theme="dark"] #textes-officiels-cartes .bto-card,html[data-theme="dark"] #textes-officiels-cartes .bto-chips a{background:#111827;border-color:#334155;color:#e2e8f0}
html[data-theme="dark"] #textes-officiels-cartes .bto-card p,html[data-theme="dark"] #textes-officiels-cartes .bto-intro{color:#cbd5e1}
html[data-theme="dark"] #textes-officiels-cartes .bto-pdf{background:#1f2937;color:#e2e8f0;border-color:#374151}
`;

const block = `${START}
    <style>${CSS}</style>
    <section id="textes-officiels-cartes" aria-labelledby="bto-title">
      <div class="bto-head">
        <div>
          <span class="bto-eyebrow">Documents PDF · ${docs.length} documents</span>
          <h2 id="bto-title">Tous les documents officiels et modèles EPS en PDF</h2>
          <p class="bto-intro">Notes et circulaires du sport scolaire, législation scolaire, orientations pédagogiques de toutes les matières, cahiers et modèles ProfEPS. Chaque document a sa page : résumé, points clés, FAQ et PDF à télécharger.</p>
        </div>
        <a class="bto-hub" href="textes-officiels-eps-sport-scolaire-maroc.html">Hub des documents officiels PDF →</a>
      </div>
      <nav class="bto-chips" aria-label="Catégories de documents">
${groups.map(([id, icon, label, list]) => `        <a href="#bto-${id}">${icon} ${esc(label)} (${list.length})</a>`).join('\n')}
      </nav>
${groups.map(([id, icon, label, list]) => `      <h3 id="bto-${id}">${icon} ${esc(label)} <small>${list.length} document${list.length > 1 ? 's' : ''}</small></h3>
      <div class="bto-grid">
${list.map(card).join('\n')}
      </div>`).join('\n')}
    </section>
    ${END}`;

let h = fs.readFileSync(PAGE, 'utf8');
const nl = h.includes('\r\n') ? '\r\n' : '\n';
const out = block.replace(/\r?\n/g, nl);
if (h.includes(START)) {
  h = h.slice(0, h.indexOf(START)) + out + h.slice(h.indexOf(END) + END.length);
} else {
  const anchor = ANCHOR.replace(/\n/g, nl);
  if (!h.includes(anchor)) throw new Error('Ancre absente dans bibliotheque-numerique-eps.html');
  h = h.replace(anchor, `    ${out}${nl}${nl}${anchor}`);
}
for (const d of docs) if (!fs.existsSync(path.join(PUB, d.page))) throw new Error(`Page absente : ${d.page}`);
fs.writeFileSync(PAGE, h);
console.log(`✔ ${docs.length} cartes de documents dans bibliotheque-numerique-eps.html (${groups.length} catégories)`);
