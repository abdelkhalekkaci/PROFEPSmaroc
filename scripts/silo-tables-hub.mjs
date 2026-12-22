// Harmonise les couleurs des tableaux des 13 silos APS et refait le portail des APS
// (hub-aps-sports-eps-maroc.html) avec un seul style de carte, aux couleurs de la barre « 13 APS »
// (indigo #3347D6 → bleu canard #065E77, cartes blanches, bordure #e2e8f0).
// Idempotent : blocs <style> remplacés sur place, cartes reconstruites une seule fois.
import fs from 'node:fs';
import path from 'node:path';

const PUB = path.resolve('public');
const read = (f) => fs.readFileSync(path.join(PUB, f), 'utf8').replace(/\r\n/g, '\n');
const write = (f, s) => fs.writeFileSync(path.join(PUB, f), s);
const putStyle = (h, id, css) => {
  const block = `<style id="${id}">\n${css.trim()}\n</style>`;
  const re = new RegExp(`<style id="${id}">[\\s\\S]*?<\\/style>`);
  if (re.test(h)) return h.replace(re, () => block);
  const k = h.indexOf('</head>');
  return h.slice(0, k) + block + '\n' + h.slice(k);
};

/* ---------- 1. Tableaux des silos ---------- */
const T = 'main.silo-main table:not(.a4-sheet table)';
const TABLES_CSS = `
/* Tableaux des silos : mêmes couleurs que la barre 13 APS et les cartes (hors aperçu A4) */
${T}{width:100%;border-collapse:separate!important;border-spacing:0!important;border:1px solid #e2e8f0!important;border-radius:14px!important;overflow:hidden;background:#fff!important;box-shadow:0 4px 14px rgba(15,23,42,.05);font-size:.88rem;margin-top:.85rem}
${T} thead tr{background:linear-gradient(135deg,#3347D6 0%,#065E77 100%)!important;color:#fff!important}
${T} thead th{background:transparent!important;color:#fff!important;border:0!important;border-right:1px solid rgba(255,255,255,.14)!important;padding:.75rem .85rem!important;font-weight:800!important;font-size:.82rem;letter-spacing:.01em;vertical-align:middle}
${T} thead th:last-child{border-right:0!important}
${T} tbody td,${T} tbody th{background:#fff!important;color:#334155!important;border:0!important;border-bottom:1px solid #e2e8f0!important;padding:.65rem .85rem!important;vertical-align:top}
${T} tbody tr:nth-child(even) td,${T} tbody tr:nth-child(even) th{background:#f8fafc!important}
${T} tbody tr:hover td,${T} tbody tr:hover th{background:#eef2ff!important}
${T} tbody tr:last-child td,${T} tbody tr:last-child th{border-bottom:0!important}
${T} tbody td:first-child,${T} tbody th{color:#0f172a!important;font-weight:700}
${T} tbody td strong{color:#2434A8}
html[data-theme="dark"] ${T}{background:#0f172a!important;border-color:#1e293b!important}
html[data-theme="dark"] ${T} tbody td,html[data-theme="dark"] ${T} tbody th{background:#0f172a!important;color:#cbd5e1!important;border-bottom-color:#1e293b!important}
html[data-theme="dark"] ${T} tbody tr:nth-child(even) td,html[data-theme="dark"] ${T} tbody tr:nth-child(even) th{background:#111c33!important}
html[data-theme="dark"] ${T} tbody tr:hover td,html[data-theme="dark"] ${T} tbody tr:hover th{background:#1e293b!important}
html[data-theme="dark"] ${T} tbody td:first-child,html[data-theme="dark"] ${T} tbody th{color:#e2e8f0!important}
html[data-theme="dark"] ${T} tbody td strong{color:#a5b4fc}
`;

const apsPages = fs.readdirSync(PUB).filter((f) => /^aps-.*\.html$/.test(f));
for (const f of apsPages) {
  const before = read(f);
  const after = putStyle(before, 'silo-tables-css', TABLES_CSS);
  if (after !== before) write(f, after);
}

/* ---------- 2. Portail des APS ---------- */
const HUB = 'hub-aps-sports-eps-maroc.html';
let h = read(HUB);

const inner = (s, re) => { const m = s.match(re); return m ? m[1].trim() : ''; };
const anchors = (s) => [...s.matchAll(/<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => ({ href: m[1], html: m[2].trim() }));
const splitIcon = (t) => { const m = t.match(/^([^\p{L}\p{N}&]+?)\s+([\s\S]*)$/u); return m ? [m[1].trim(), m[2]] : ['🏅', t]; };

function sportCard(sec) {
  const family = inner(sec, /data-aps-family="([^"]+)"/);
  const label = inner(sec, /aria-label="([^"]+)"/);
  const kicker = inner(sec, /<div class="featured-kicker"[^>]*>([\s\S]*?)<\/div>/);
  const [icon, title] = splitIcon(inner(sec, /<h2 class="featured-title">([\s\S]*?)<\/h2>/));
  const desc = inner(sec, /<p class="featured-desc">([\s\S]*?)<\/p>/);
  const feats = [...inner(sec, /<div class="featured-features">([\s\S]*?)<\/div>/).matchAll(/<span>([\s\S]*?)<\/span>/g)]
    .map((m) => m[1].replace(/^✓\s*/, '').trim());
  const acts = anchors(inner(sec, /<div class="featured-actions">([\s\S]*?)<\/div>\s*<\/div>/));
  const levels = [...inner(sec, /<div class="level-matrix">([\s\S]*?)<\/div>/).matchAll(/<a href="([^"]+)" class="level-item">([\s\S]*?)<br><span[^>]*>([\s\S]*?)<\/span><\/a>/g)]
    .map((m) => ({ href: m[1], lab: m[2].trim(), sub: m[3].trim() }));
  const foot = anchors(inner(sec, /<div style="margin-top:0\.85rem[^"]*">([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>$/));
  if (!title || !acts.length || levels.length !== 6) throw new Error('Carte APS illisible : ' + label);
  const [main, ...rest] = acts;
  const seen = new Set([main.href]);
  const chips = [...rest, ...foot].filter((a) => !seen.has(a.href) && seen.add(a.href));
  return `<section class="hub-aps-card" data-aps-family="${family}" aria-label="${label}">
          <div class="hub-aps-card__head">
            <span class="hub-aps-card__ico" aria-hidden="true">${icon}</span>
            <div>
              <div class="hub-aps-card__kicker">${kicker}</div>
              <h2 class="hub-aps-card__title">${title}</h2>
            </div>
          </div>
          <p class="hub-aps-card__desc">${desc}</p>
          <ul class="hub-aps-card__feat">
${feats.map((x) => `            <li>${x}</li>`).join('\n')}
          </ul>
          <div class="hub-aps-card__levels" aria-label="Accès direct par niveau scolaire">
${levels.map((l) => `            <a href="${l.href}"><strong>${l.lab}</strong><small>${l.sub}</small></a>`).join('\n')}
          </div>
          <div class="hub-aps-card__chips">
${chips.map((c) => `            <a href="${c.href}">${c.html}</a>`).join('\n')}
          </div>
          <a href="${main.href}" class="hub-aps-card__cta">${main.html}</a>
        </section>`;
}

function toolsBlock(sec) {
  const badge = inner(sec, /<span style="font-size:0\.74rem[^"]*">([\s\S]*?)<\/span>/);
  const title = inner(sec, /<h2[^>]*>([\s\S]*?)<\/h2>/);
  const cards = [...sec.matchAll(/<a href="([^"]+)"[^>]*>\s*<div[^>]*>([\s\S]*?)<\/div>\s*<p[^>]*>([\s\S]*?)<\/p>\s*<span[^>]*>([\s\S]*?)<\/span>\s*<\/a>/g)]
    .map((m) => { const [ico, t] = splitIcon(m[2].trim()); return { href: m[1], ico, t: t.replace(/^\d+\.\s*/, ''), p: m[3].trim(), cta: m[4].trim() }; });
  if (cards.length !== 6) throw new Error('Bloc des tables de marque illisible');
  return `<!-- HUB_TOOLS_START -->
        <section class="hub-block" aria-label="Les 6 Tables de Marque et Simulateurs d'Arbitrage Officiels en EPS">
          <div class="hub-block__head">
            <span class="hub-block__badge">${badge}</span>
            <h2 class="hub-block__title">${title}</h2>
          </div>
          <div class="hub-tools-grid">
${cards.map((c) => `            <a href="${c.href}" class="hub-tool-card">
              <span class="hub-tool-card__ico" aria-hidden="true">${c.ico}</span>
              <strong>${c.t}</strong>
              <span class="hub-tool-card__txt">${c.p}</span>
              <span class="hub-tool-card__cta">${c.cta}</span>
            </a>`).join('\n')}
          </div>
        </section>
        <!-- HUB_TOOLS_END -->`;
}

if (h.includes('class="featured-silo-card"')) {
  // Bloc des 6 tables de marque : retiré du haut, remis après la grille des APS
  const toolsRe = /\s*<!-- LES 6 TABLES DE MARQUE[^>]*-->\s*<section style="[^"]*" aria-label="Les 6 Tables de Marque[\s\S]*?<\/section>/;
  const toolsSec = h.match(toolsRe);
  if (!toolsSec) throw new Error('Bloc des tables de marque introuvable');
  h = h.replace(toolsRe, '');

  const secRe = /(?:[ \t]*<!-- SILO VEDETTE[^>]*-->\s*)?<section class="featured-silo-card"[\s\S]*?<\/section>/g;
  const secs = h.match(secRe);
  if (!secs || secs.length !== 13) throw new Error('13 cartes APS attendues, trouvées : ' + (secs || []).length);
  const first = h.indexOf(secs[0]);
  const last = h.indexOf(secs[12]) + secs[12].length;
  const grid = `<!-- HUB_APS_GRID_START -->
        <div class="hub-aps-grid">
        ${secs.map(sportCard).join('\n        ')}
        </div>
        <!-- HUB_APS_GRID_END -->

        ${toolsBlock(toolsSec[0])}`;
  h = h.slice(0, first) + grid + h.slice(last);
}

const HUB_CSS = `
/* Portail des APS : cartes homogènes aux couleurs de la barre 13 APS */
.hub-container{max-width:1220px}
.filter-bar{background:linear-gradient(180deg,#ffffff,#f8fafc);border:1px solid #e2e8f0;border-radius:18px;box-shadow:0 8px 22px rgba(15,23,42,.06);padding:.7rem .9rem}
.filter-tabs{background:transparent;padding:0;gap:.45rem}
.filter-btn{background:#fff;border:1px solid #e2e8f0;border-radius:999px;padding:.5rem 1rem;color:#0f172a;font-weight:700;transition:transform .15s ease,box-shadow .15s ease,border-color .15s ease}
.filter-btn:hover{transform:translateY(-1px);border-color:#94a3b8;box-shadow:0 6px 14px rgba(15,23,42,.08);color:#0f172a}
.filter-btn.active{background:linear-gradient(135deg,#3347D6,#065E77);border-color:transparent;color:#fff;box-shadow:0 6px 16px rgba(51,71,214,.28)}
.filter-bar .btn-primary-action{background:linear-gradient(135deg,#3347D6,#065E77);border-radius:999px}
.filter-bar .btn-secondary-action{background:#fff;border:1px dashed #a5b4fc;color:#3347D6;border-radius:999px}
.hub-aps-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.25rem;margin-bottom:2.5rem}
.hub-aps-card,.hub-tool-card{position:relative;background:#fff;border:1px solid #e2e8f0;border-radius:20px;box-shadow:0 6px 20px rgba(15,23,42,.06);overflow:hidden;transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}
.hub-aps-card::before,.hub-tool-card::before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,#3347D6,#065E77)}
.hub-aps-card:hover,.hub-tool-card:hover{transform:translateY(-3px);box-shadow:0 16px 36px rgba(15,23,42,.12);border-color:#c7d2fe}
.hub-aps-card{display:flex;flex-direction:column;gap:.9rem;padding:1.5rem 1.4rem 1.35rem}
.hub-aps-card__head{display:flex;gap:.9rem;align-items:flex-start}
.hub-aps-card__ico,.hub-tool-card__ico{flex:0 0 auto;display:grid;place-items:center;width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,#eef2ff,#ecfeff);border:1px solid #e0e7ff;font-size:1.65rem;line-height:1}
.hub-aps-card__kicker{font-size:.68rem;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:#065E77;margin-bottom:.3rem;line-height:1.45}
.hub-aps-card__title{font-family:var(--font-display);font-size:1.12rem;font-weight:900;line-height:1.32;color:#0f172a;margin:0}
.hub-aps-card__desc{font-size:.9rem;line-height:1.6;color:#475569;margin:0}
.hub-aps-card__feat{list-style:none;margin:0;padding:0;display:grid;gap:.4rem}
.hub-aps-card__feat li{position:relative;padding-left:1.6rem;font-size:.84rem;font-weight:600;color:#0f172a;line-height:1.45}
.hub-aps-card__feat li::before{content:"✓";position:absolute;left:0;top:.05rem;display:grid;place-items:center;width:1.1rem;height:1.1rem;border-radius:50%;background:#ecfeff;border:1px solid #a5f3fc;color:#065E77;font-size:.66rem;font-weight:900}
.hub-aps-card__levels{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.45rem;padding:.75rem;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px}
.hub-aps-card__levels a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.1rem;min-height:3.1rem;padding:.4rem .35rem;text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:10px;color:#0f172a;transition:all .15s ease}
.hub-aps-card__levels strong{font-size:.8rem;font-weight:800}
.hub-aps-card__levels small{font-size:.66rem;font-weight:600;color:#64748b;line-height:1.3}
.hub-aps-card__levels a:hover{background:linear-gradient(135deg,#3347D6,#065E77);border-color:transparent;color:#fff}
.hub-aps-card__levels a:hover small{color:#e0e7ff}
.hub-aps-card__chips{display:flex;flex-wrap:wrap;gap:.4rem}
.hub-aps-card__chips a{display:inline-flex;align-items:center;gap:.3rem;padding:.32rem .7rem;border-radius:999px;background:#fff;border:1px solid #e2e8f0;color:#334155;font-size:.76rem;font-weight:700;transition:all .15s ease}
.hub-aps-card__chips a:hover{border-color:#a5b4fc;color:#3347D6;background:#eef2ff}
.hub-aps-card__cta{margin-top:auto;display:flex;align-items:center;justify-content:center;text-align:center;padding:.8rem 1rem;border-radius:12px;background:linear-gradient(135deg,#3347D6,#065E77);color:#fff;font-size:.88rem;font-weight:800;line-height:1.35;box-shadow:0 6px 16px rgba(51,71,214,.25);transition:box-shadow .2s ease,transform .2s ease}
.hub-aps-card__cta:hover{box-shadow:0 10px 24px rgba(51,71,214,.35);transform:translateY(-1px)}
.hub-block{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:1.5rem;margin-bottom:2.5rem;box-shadow:0 6px 20px rgba(15,23,42,.05)}
.hub-block__head{margin-bottom:1.1rem}
.hub-block__badge{display:inline-flex;align-items:center;gap:.35rem;font-size:.7rem;font-weight:900;letter-spacing:.07em;text-transform:uppercase;color:#065E77;background:#ecfeff;border:1px solid #a5f3fc;padding:.32rem .7rem;border-radius:999px}
.hub-block__title{font-family:var(--font-display);font-size:1.3rem;font-weight:900;color:#0f172a;line-height:1.3;margin:.55rem 0 0}
.hub-tools-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem}
.hub-tool-card{display:flex;flex-direction:column;gap:.5rem;padding:1.3rem 1.2rem 1.15rem;color:#0f172a}
.hub-tool-card strong{font-size:.98rem;font-weight:900;line-height:1.35;margin-top:.25rem}
.hub-tool-card__txt{font-size:.84rem;line-height:1.55;color:#475569}
.hub-tool-card__cta{margin-top:auto;padding-top:.3rem;font-size:.84rem;font-weight:800;color:#3347D6}
.section-heading{border-bottom:0;padding-bottom:0}
.table-wrap{border:1px solid #e2e8f0;border-radius:16px;box-shadow:0 4px 14px rgba(15,23,42,.05)}
.table-wrap table{border-collapse:separate;border-spacing:0}
.table-wrap thead tr{background:linear-gradient(135deg,#3347D6 0%,#065E77 100%)}
.table-wrap th{background:transparent;color:#fff;border-bottom:0;border-right:1px solid rgba(255,255,255,.14)}
.table-wrap th:last-child{border-right:0}
.table-wrap td{border-bottom:1px solid #e2e8f0}
.table-wrap td:first-child{color:#0f172a}
.table-wrap tbody tr:nth-child(even) td{background:#f8fafc}
.table-wrap tbody tr:hover td{background:#eef2ff}
.table-wrap tbody tr:last-child td{border-bottom:0}
.table-wrap td strong{color:#2434A8}
#peps-rules-qa-mesh,#peps-statut2024-aps-mesh{max-width:1172px!important;border:1px solid #e2e8f0!important;border-top:1px solid #e2e8f0!important;border-radius:20px!important;box-shadow:0 6px 20px rgba(15,23,42,.05)!important}
#peps-rules-qa-mesh>div>div,#peps-statut2024-aps-mesh>div>div{background:#f8fafc!important;border:1px solid #e2e8f0!important;border-radius:14px!important}
#peps-rules-qa-mesh a,#peps-statut2024-aps-mesh a{background:#fff!important;border:1px solid #e2e8f0!important;border-radius:999px!important;color:#334155!important;font-weight:700!important;padding:.28rem .65rem!important;transition:all .15s ease}
#peps-rules-qa-mesh a:hover,#peps-statut2024-aps-mesh a:hover{border-color:#a5b4fc!important;color:#3347D6!important;background:#eef2ff!important}
#peps-rules-qa-mesh>div:first-child>span{color:#065E77!important;background:#ecfeff!important;border:1px solid #a5f3fc!important;border-radius:999px!important}
html[data-theme="dark"] .filter-bar,html[data-theme="dark"] .hub-block{background:#0f172a;border-color:#1e293b}
html[data-theme="dark"] .filter-btn,html[data-theme="dark"] .hub-aps-card__chips a,html[data-theme="dark"] .hub-aps-card__levels a{background:#0f172a;border-color:#334155;color:#e2e8f0}
html[data-theme="dark"] .filter-btn.active{color:#fff}
html[data-theme="dark"] .hub-aps-card,html[data-theme="dark"] .hub-tool-card{background:#0f172a;border-color:#1e293b}
html[data-theme="dark"] .hub-aps-card__title,html[data-theme="dark"] .hub-tool-card,html[data-theme="dark"] .hub-aps-card__feat li,html[data-theme="dark"] .hub-block__title{color:#e2e8f0}
html[data-theme="dark"] .hub-aps-card__desc,html[data-theme="dark"] .hub-tool-card__txt{color:#cbd5e1}
html[data-theme="dark"] .hub-aps-card__kicker{color:#67e8f9}
html[data-theme="dark"] .hub-aps-card__levels{background:#111c33;border-color:#1e293b}
html[data-theme="dark"] .hub-aps-card__ico,html[data-theme="dark"] .hub-tool-card__ico{background:#1e293b;border-color:#334155}
html[data-theme="dark"] .hub-tool-card__cta{color:#a5b4fc}
html[data-theme="dark"] .table-wrap td{background:#0f172a;color:#cbd5e1;border-bottom-color:#1e293b}
html[data-theme="dark"] .table-wrap tbody tr:nth-child(even) td{background:#111c33}
html[data-theme="dark"] .table-wrap td:first-child{color:#e2e8f0}
html[data-theme="dark"] .table-wrap td strong{color:#a5b4fc}
@media (max-width:980px){.hub-aps-grid{grid-template-columns:1fr}.hub-tools-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.hub-tools-grid{grid-template-columns:1fr}.hub-aps-card{padding:1.3rem 1.1rem 1.15rem}.filter-bar{border-radius:14px}}
`;
h = putStyle(h, 'hub-aps-cards-css', HUB_CSS);
write(HUB, h);
console.log('OK', apsPages.length, 'pages APS +', HUB);
