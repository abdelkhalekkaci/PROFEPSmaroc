// Barre collante des 13 pages APS (silos) : suppression de la ligne d'onglets entre les parties de la page
// (toutes les parties sont désormais affichées les unes sous les autres), nouvelle barre « 13 APS » plus visuelle,
// et renvoi depuis le volet « grilles » vers le calculateur de notes (évaluation, toutes APS) et le générateur
// (grilles d'observation). Idempotent (marqueurs PROFEPS_APS_2LINE_STICKY, silo-nav-css, SILO_GRILLES_LIENS).
import fs from 'node:fs';

const APS = [
  ['aps-handball-eps-maroc.html', '🤾', 'Handball'],
  ['aps-basketball-eps-maroc.html', '🏀', 'Basket'],
  ['aps-volleyball-eps-maroc.html', '🏐', 'Volley'],
  ['aps-football-eps-maroc.html', '⚽', 'Foot'],
  ['aps-rugby-scolaire-tag-eps-maroc.html', '🏉', 'Rugby'],
  ['aps-badminton-tennis-table-eps-maroc.html', '🏸', 'Badminton · Ping'],
  ['aps-gymnastique-sol-eps-maroc.html', '🤸', 'Gym au sol'],
  ['aps-course-vitesse-relais-eps-maroc.html', '⚡', 'Vitesse · Relais'],
  ['aps-course-duree-demi-fond-eps-maroc.html', '🏃', 'Demi-fond · VMA'],
  ['aps-course-haies-eps-maroc.html', '🚧', 'Haies'],
  ['aps-lancer-poids-eps-maroc.html', '🏋️', 'Poids'],
  ['aps-saut-longueur-triple-saut-eps-maroc.html', '🦘', 'Longueur · Triple'],
  ['aps-saut-hauteur-fosbury-eps-maroc.html', '🆙', 'Hauteur'],
];

const CSS = `<style id="silo-nav-css">
/* Toutes les parties de la page sont visibles (plus d'onglets) */
.volet-panel{display:block!important;margin-bottom:2.25rem;scroll-margin-top:calc(var(--peps-navbar-h,61px) + 70px)}
/* Barre « 13 APS » */
.volet-nav-wrapper.silo-aps-sticky{padding:.5rem 1rem!important;background:linear-gradient(180deg,rgba(255,255,255,.97),rgba(248,250,252,.97))!important;border-bottom:1px solid #e2e8f0!important;box-shadow:0 8px 22px rgba(15,23,42,.06)!important}
.silo-aps-nav{max-width:1340px;margin:0 auto;display:flex;align-items:center;gap:.6rem}
.silo-aps-nav__label{flex:0 0 auto;display:inline-flex;align-items:center;gap:.4rem;font-size:.72rem;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:#065E77;background:#ecfeff;border:1px solid #a5f3fc;padding:.38rem .7rem;border-radius:999px}
.silo-aps-nav__track{flex:1 1 auto;display:flex;gap:.45rem;overflow-x:auto;scrollbar-width:none;padding:.15rem .1rem;-webkit-mask-image:linear-gradient(90deg,#000 92%,transparent);mask-image:linear-gradient(90deg,#000 92%,transparent)}
.silo-aps-nav__track::-webkit-scrollbar{display:none}
.silo-aps-chip{flex:0 0 auto;display:inline-flex;align-items:center;gap:.45rem;padding:.3rem .8rem .3rem .3rem;border-radius:999px;background:#fff;border:1px solid #e2e8f0;color:#0f172a!important;font-size:.82rem;font-weight:700;text-decoration:none!important;white-space:nowrap;transition:transform .15s ease,box-shadow .15s ease,border-color .15s ease}
.silo-aps-chip__ico{display:inline-grid;place-items:center;width:1.75rem;height:1.75rem;border-radius:50%;background:#f1f5f9;font-size:.95rem;line-height:1}
.silo-aps-chip:hover{transform:translateY(-1px);border-color:#94a3b8;box-shadow:0 6px 14px rgba(15,23,42,.08)}
.silo-aps-chip.is-active{background:linear-gradient(135deg,#3347D6,#065E77);border-color:transparent;color:#fff!important;box-shadow:0 6px 16px rgba(51,71,214,.28)}
.silo-aps-chip.is-active .silo-aps-chip__ico{background:rgba(255,255,255,.2)}
.silo-aps-nav__hub{flex:0 0 auto;font-size:.8rem;font-weight:800;color:#3347D6!important;text-decoration:none!important;padding:.38rem .75rem;border-radius:999px;border:1px dashed #a5b4fc;white-space:nowrap}
.silo-aps-nav__hub:hover{background:#eef2ff}
@media (max-width:640px){.silo-aps-nav__label,.silo-aps-nav__hub{display:none}}
html[data-theme="dark"] .volet-nav-wrapper.silo-aps-sticky{background:linear-gradient(180deg,rgba(15,23,42,.97),rgba(2,6,23,.97))!important;border-bottom-color:#1e293b!important}
html[data-theme="dark"] .silo-aps-nav__label{background:#083344;border-color:#155e75;color:#a5f3fc}
html[data-theme="dark"] .silo-aps-chip{background:#0f172a;border-color:#334155;color:#e2e8f0!important}
html[data-theme="dark"] .silo-aps-chip__ico{background:#1e293b}
html[data-theme="dark"] .silo-aps-chip.is-active{color:#fff!important}
html[data-theme="dark"] .silo-aps-nav__hub{color:#a5b4fc!important;border-color:#4338ca}
/* Renvois du volet grilles */
.silo-grilles-liens{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:.8rem;margin:0 0 1.4rem}
.silo-grilles-liens a{display:block;padding:1rem 1.1rem;border-radius:14px;background:#fff;border:1px solid #e2e8f0;border-left:5px solid #3347D6;text-decoration:none!important;color:#0f172a!important;box-shadow:0 4px 12px rgba(15,23,42,.05)}
.silo-grilles-liens a+a{border-left-color:#065E77}
.silo-grilles-liens strong{display:block;font-size:1rem;margin-bottom:.25rem}
.silo-grilles-liens span{font-size:.88rem;color:#475569}
.silo-grilles-liens em{display:inline-block;margin-top:.45rem;font-style:normal;font-weight:800;color:#3347D6}
html[data-theme="dark"] .silo-grilles-liens a{background:#0f172a;border-color:#334155;color:#e2e8f0!important}
html[data-theme="dark"] .silo-grilles-liens span{color:#cbd5e1}
</style>`;

const JS = `<script id="silo-nav-js">
/* Plus d'onglets : les fonctions switch…Volet() et les liens #volet-… font défiler jusqu'à la partie visée */
(function(){
  function go(id){ var el = document.getElementById(id) || document.getElementById('volet-' + id); if (el) setTimeout(function(){ el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); }
  function wrap(){ Object.keys(window).forEach(function(k){ if (/^switch\\w*Volet$/.test(k) && typeof window[k] === 'function' && !window[k].__silo) { var f = window[k]; var w = function(id){ var r = f.apply(this, arguments); go(String(id)); return r; }; w.__silo = true; window[k] = w; } }); }
  document.addEventListener('DOMContentLoaded', function(){ wrap(); var t = document.querySelector('.silo-aps-nav__track'), c = t && t.querySelector('.is-active'); if (c) t.scrollLeft = c.offsetLeft - t.offsetLeft - 12; if (/^#volet-/.test(location.hash)) go(location.hash.slice(1)); });
  window.addEventListener('load', wrap);
  document.addEventListener('click', function(e){ var a = e.target.closest && e.target.closest('a[href^="#volet-"]'); if (a) go(a.getAttribute('href').slice(1)); });
})();
</script>`;

const LIENS = () => `<!-- SILO_GRILLES_LIENS_START -->
            <div class="silo-grilles-liens" style="max-width:1180px;margin-left:auto;margin-right:auto">
              <a href="/calculateur-note-eps-maroc.html"><strong>📊 Calculateur de notes et grille de classe (/20)</strong><span>Grilles d’évaluation de toutes les APS, du 1AC à la 2e Bac : saisie des élèves, calcul automatique de la note et export de la grille de classe.</span><em>Ouvrir le calculateur →</em></a>
              <a href="/generateur.html"><strong>🔍 Grilles d’observation (générateur)</strong><span>Grilles d’observation de toutes les APS, prêtes à imprimer en Word ou en PDF, avec les fiches de séance.</span><em>Ouvrir le générateur →</em></a>
            </div>
            <!-- SILO_GRILLES_LIENS_END -->`;

for (const [file] of APS) {
  const p = 'public/' + file;
  let s = fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
  const a = s.indexOf('<!-- PROFEPS_APS_2LINE_STICKY_START -->'), b = s.indexOf('<!-- PROFEPS_APS_2LINE_STICKY_END -->');
  if (a < 0 || b < 0) throw new Error(file + ' : barre collante introuvable');
  const chips = APS.map(([f, ico, label]) => f === file
    ? `<a href="${f}" class="silo-aps-chip is-active" aria-current="page"><span class="silo-aps-chip__ico">${ico}</span>${label}</a>`
    : `<a href="${f}" class="silo-aps-chip"><span class="silo-aps-chip__ico">${ico}</span>${label}</a>`).join('\n          ');
  const bar = `<!-- PROFEPS_APS_2LINE_STICKY_START -->
    <div class="volet-nav-wrapper silo-aps-sticky" id="profepsStickySubnav" role="navigation" aria-label="Les 13 APS">
      <nav class="silo-aps-nav" aria-label="Changer d’APS">
        <span class="silo-aps-nav__label">🏟️ 13 APS</span>
        <div class="silo-aps-nav__track">
          ${chips}
        </div>
        <a href="hub-aps-sports-eps-maroc.html" class="silo-aps-nav__hub">Portail des sports →</a>
      </nav>
    </div>
    `;
  s = s.slice(0, a) + bar + s.slice(b);
  // CSS
  if (s.includes('<style id="silo-nav-css">')) s = s.replace(/<style id="silo-nav-css">[\s\S]*?<\/style>/, () => CSS);
  else s = s.replace('</head>', CSS + '\n</head>');
  s = s.replace(/<script id="silo-nav-js">[\s\S]*?<\/script>\s*/, '');
  { const i = s.lastIndexOf('</body>'); s = s.slice(0, i) + JS + '\n' + s.slice(i); }
  // renvois dans le volet grilles
  s = s.replace(/<!-- SILO_GRILLES_LIENS_START -->[\s\S]*?<!-- SILO_GRILLES_LIENS_END -->\s*/, '');
  // les cartes de scripts/silo-evaluation-ebook.mjs remplacent ces renvois
  if (!s.includes('<!-- SILO_EVAL_START -->')) {
  const m = s.match(/<section id="volet-grilles"[^>]*>\s*/);
  if (!m) throw new Error(file + ' : volet grilles introuvable');
  s = s.replace(m[0], m[0] + LIENS() + '\n            ');
  }
  fs.writeFileSync(p, s);
  console.log('✔', file);
}
