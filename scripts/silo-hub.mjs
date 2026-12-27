// Page silo d'un sport = porte d'entrée : l'essentiel, le barème, puis un renvoi vers chaque page spécialisée
// (cycles, séance type, ATD, règlement, table de marque, feuille de match) sans répéter leur contenu.
// Les pages spécialisées reçoivent un encadré « Dossier <sport> » qui renvoie à la porte d'entrée et aux autres pages.
// Idempotent (marqueurs SILO_ENTREE / SILO_MATCH / SILO_DOSSIER). Usage : node scripts/silo-hub.mjs [sport ...]
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const PUB = path.join(ROOT, 'public');
const DIR = path.join(ROOT, 'scripts', 'silos');
const ONLY = process.argv.slice(2);

// Barème confirmé par l'auteur du site (performance / processus / comportemental / conceptuel).
const BAREME = [['1AC', 6, 8, 3, 3], ['2AC', 6, 7, 4, 3], ['3AC', 6, 6, 5, 3], ['TC', 6, 6, 5, 3], ['1re Bac', 6, 7, 4, 3], ['2e Bac', 7, 7, 3, 3]];
// Athlétisme (sports individuels) : en 1re Bac, performance 7 + processus 6 (décision de l'auteur, 2026-12-27).
const BAREME_ATHLE_ROWS = BAREME.map((r) => (r[0] === '1re Bac' ? ['1re Bac', 7, 6, 4, 3] : r));

const esc = (t) => String(t).replace(/&(?![a-z]+;|#\d+;)/g, '&amp;');
const once = (h, k, who) => { if (h.split(k).length !== 2) throw new Error(`${who} : ancre absente ou multiple : ${k.slice(0, 70)}`); };
const exists = (f) => fs.existsSync(path.join(PUB, f));

function card([href, icon, title, text, cta]) {
  if (!href.startsWith('#') && !exists(href)) throw new Error('lien cassé ' + href);
  return `<a href="${href.startsWith('#') ? href : '/' + href}" class="silo-card" style="display:block;text-decoration:none;background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:1rem 1.1rem;box-shadow:0 1px 2px rgba(15,23,42,.04)"><span style="font-size:1.35rem">${icon}</span><strong style="display:block;color:#0f172a;margin:.3rem 0 .25rem;font-size:1rem">${esc(title)}</strong><span style="display:block;color:#475569;font-size:.88rem;line-height:1.45">${esc(text)}</span><span style="display:inline-block;margin-top:.5rem;color:#065E77;font-weight:800;font-size:.85rem">${esc(cta)} →</span></a>`;
}

function entree(d) {
  const td = (v, i) => `<td style="padding:.45rem .6rem;border-bottom:1px solid #e2e8f0${i ? ';text-align:center' : ''}">${i ? v : '<strong>' + v + '</strong>'}</td>`;
  const custom = d.baremeTable; // { head: [...], rows: [[...]] } pour une APS au barème particulier (gymnastique)
  const rowsC = custom ? custom.rows.map((r) => `<tr>${r.map(td).join('')}</tr>`).join('') : '';
  const rows = (d.athle ? BAREME_ATHLE_ROWS : BAREME).map(([n, a, b, c, e]) => `<tr><td style="padding:.45rem .6rem;border-bottom:1px solid #e2e8f0"><strong>${n}</strong></td><td style="padding:.45rem .6rem;border-bottom:1px solid #e2e8f0;text-align:center">${a}</td><td style="padding:.45rem .6rem;border-bottom:1px solid #e2e8f0;text-align:center">${b}</td><td style="padding:.45rem .6rem;border-bottom:1px solid #e2e8f0;text-align:center">${c}</td><td style="padding:.45rem .6rem;border-bottom:1px solid #e2e8f0;text-align:center">${e}</td></tr>`).join('');
  return `<!-- SILO_ENTREE_START -->
        <section id="volet-entree" class="volet-panel" aria-label="${esc(d.sport)} en EPS : l'essentiel" style="max-width:1180px;margin:0 auto 2.25rem;padding:0 1.25rem">
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:18px;padding:1.5rem 1.6rem">
            <h2 style="margin:0 0 .6rem;font-size:1.45rem;font-weight:900;color:#0f172a">${esc(d.h2Entree)}</h2>
            ${d.definition.map((p) => `<p style="margin:.5rem 0;color:#334155;line-height:1.65">${p}</p>`).join('\n            ')}
            <h3 style="margin:1.2rem 0 .5rem;font-size:1.05rem;font-weight:800;color:#0f172a">Par où commencer ?</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:.75rem">
              ${d.cards.map(card).join('\n              ')}
            </div>
            <h3 style="margin:1.4rem 0 .5rem;font-size:1.05rem;font-weight:800;color:#0f172a">Le barème d’un cycle de ${esc(d.sportLower)} (sur 20)</h3>
            <p style="margin:.3rem 0 .6rem;color:#334155;line-height:1.6">${d.bareme}</p>
            <div style="overflow-x:auto;border:1px solid #e2e8f0;border-radius:12px;background:#fff"><table style="width:100%;border-collapse:collapse;font-size:.9rem"><thead><tr style="background:#0f172a;color:#fff">${custom ? custom.head.map((t, i) => `<th style="padding:.55rem .6rem${i ? '' : ';text-align:left'}">${t}</th>`).join('') : `<th style="padding:.55rem .6rem;text-align:left">Niveau</th><th style="padding:.55rem .6rem">Performance${d.collectif ? ' (individuel)' : ''}</th><th style="padding:.55rem .6rem">Processus${d.collectif ? ' (collectif)' : ''}</th><th style="padding:.55rem .6rem">Comportemental</th><th style="padding:.55rem .6rem">Conceptuel</th>`}</tr></thead><tbody>${custom ? rowsC : rows}</tbody></table></div>
            <p style="margin:.6rem 0 0;font-size:.85rem;color:#64748b">${d.baremeNote || (d.athle ? 'Le conceptuel vaut toujours 3 points ; en 1re Bac, la performance compte 7 points et le processus 6.' : 'Le conceptuel vaut toujours 3 points ; le processus reçoit la plus grande part de la note procédurale.')} Détails : <a href="/cycles-eps-maroc.html#bareme" style="color:#065E77;font-weight:700">le barème des cycles d’EPS</a>.</p>
          </div>
        </section>
<!-- SILO_ENTREE_END -->
`;
}

function match(d) {
  return `<!-- SILO_MATCH_START -->
            <div style="max-width:1180px;margin:0 auto;padding:0 1.25rem">
              <div style="background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:1.4rem 1.5rem">
                <h2 style="margin:0 0 .5rem;font-size:1.3rem;font-weight:900;color:#0f172a">${esc(d.h2Match)}</h2>
                <p style="margin:.3rem 0 .9rem;color:#334155;line-height:1.6">${d.matchText}</p>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:.75rem">
                  ${d.matchCards.map(card).join('\n                  ')}
                </div>
              </div>
            </div>
<!-- SILO_MATCH_END -->`;
}

function dossier(d, self) {
  const items = d.dossier.filter(([f]) => f !== self).map(([f, t, s]) => `<li style="margin:.3rem 0"><a href="/${f}" style="font-weight:700;color:#065E77;text-decoration:underline">${esc(t)}</a>${f === d.hub ? ' <span style="font-size:.72rem;font-weight:800;color:#f97316">PORTE D’ENTRÉE</span>' : ''} <span style="font-size:.86rem;color:#64748b">· ${esc(s)}</span></li>`).join('');
  return `<!-- SILO_DOSSIER_START --><nav aria-label="Dossier ${esc(d.sportLower)}" style="margin:1.25rem 0 1.5rem;padding:1rem 1.15rem;border:1px solid #cbd5e1;border-left:5px solid #065E77;border-radius:12px;background:rgba(148,163,184,.08);text-align:left"><p style="margin:0 0 .4rem;font-weight:800">${d.icon} Dossier ${esc(d.sportLower)} sur ProfEPS</p><ul style="list-style:none;margin:0;padding:0">${items}</ul></nav><!-- SILO_DOSSIER_END -->\n`;
}

for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.mjs'))) {
  const d = (await import(pathToFileURL(path.join(DIR, f)).href)).default;
  if (ONLY.length && !ONLY.includes(d.key)) continue;

  // 1. Porte d'entrée
  const P = path.join(PUB, d.hub);
  let h = fs.readFileSync(P, 'utf8').replace(/\r\n/g, '\n');
  h = h.replace(/\n?<!-- SILO_ENTREE_START -->[\s\S]*?<!-- SILO_ENTREE_END -->\n/, '').replace(/(<main class="silo-main">)\n{2,}/, '$1\n');
  once(h, '<main class="silo-main">', d.hub);
  h = h.replace('<main class="silo-main">', '<main class="silo-main">\n' + entree(d));

  // Module embarqué remplacé par des renvois (la page dédiée garde l'outil)
  if (d.replacePanel) {
    const re = new RegExp(`(<section id="${d.replacePanel}"[^>]*>)[\\s\\S]*?(\\n\\s*</section>)`);
    if (!re.test(h)) throw new Error(d.hub + ' : panneau ' + d.replacePanel + ' introuvable');
    h = h.replace(re, (m, a, b) => a + '\n' + match(d) + b);
  }
  // Outils de match ajoutés après un volet conservé (ex. rugby : le calculateur IGT reste)
  if (d.matchAfterPanel) {
    h = h.replace(/\n?<!-- SILO_MATCH_PANEL_START -->[\s\S]*?<!-- SILO_MATCH_PANEL_END -->/, '');
    const i = h.indexOf(`<section id="${d.matchAfterPanel}"`);
    if (i < 0) throw new Error(d.hub + ' : volet ' + d.matchAfterPanel + ' introuvable');
    const re = /<section\b|<\/section>/g; re.lastIndex = i; let depth = 0, m, end = -1;
    while ((m = re.exec(h))) { depth += m[0][1] === '/' ? -1 : 1; if (depth === 0) { end = m.index + m[0].length; break; } }
    h = h.slice(0, end) + '\n<!-- SILO_MATCH_PANEL_START -->\n        <section id="volet-match" class="volet-panel" aria-label="Outils de match">\n' + match(d) + '\n        </section>\n<!-- SILO_MATCH_PANEL_END -->' + h.slice(end);
  }
  for (const [from, to] of d.textFixes || []) { if (h.includes(from)) h = h.split(from).join(to); else if (!h.includes(to)) throw new Error(d.hub + ' : texte absent ' + from.slice(0, 60)); }

  // Titre, description, H1
  const set = (re, v) => { h = h.replace(re, (m, a) => a + esc(v)); };
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(d.title)}</title>`);
  for (const k of ['og:title', 'twitter:title']) set(new RegExp(`(<meta (?:property|name)="${k}" content=")[^"]*`), d.title);
  for (const k of ['description', 'og:description', 'twitter:description']) set(new RegExp(`(<meta (?:property|name)="${k}" content=")[^"]*`), d.desc);
  h = h.replace(/(<h1 class="silo-title">)[\s\S]*?(<\/h1>)/, (m, a, b) => a + esc(d.h1) + b);
  fs.writeFileSync(P, h);
  console.log(`✔ ${d.hub} (titre ${d.title.length} car., description ${d.desc.length} car.)`);

  // 2. Encadré « Dossier » sur les pages spécialisées
  for (const [sf] of d.dossier) {
    if (sf === d.hub) continue;
    if (d.dossierOnly && !d.dossierOnly.includes(sf)) continue; // pages déjà dans un autre encadré (cocon)
    const sp = path.join(PUB, sf);
    let s = fs.readFileSync(sp, 'utf8').replace(/\r\n/g, '\n').replace(/<!-- SILO_DOSSIER_START -->[\s\S]*?<!-- SILO_DOSSIER_END -->\n?/, '');
    const i1 = s.indexOf('<h1');
    const i2 = s.indexOf('<h2', i1);
    if (i1 < 0 || i2 < 0) throw new Error(sf + ' : pas de h1/h2');
    const ls = s.lastIndexOf('\n', i2) + 1;
    s = s.slice(0, ls) + dossier(d, sf) + s.slice(ls);
    fs.writeFileSync(sp, s);
    console.log('  · dossier →', sf);
  }
}
