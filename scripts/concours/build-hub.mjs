/**
 * build-hub.mjs — rebuilds the top of concours-crmef-hub.html (the "préparation" pillar)
 * from data/concours/sessions.json and data/concours/metiers.json:
 *   1. hero (title, official portal, quick links) — keeps the #specialty-search box used by filterSpecialties()
 *   2. session timeline with live status (done / today / upcoming), key figures and sources
 *   3. "Préparer par métier" grid (all Ministry of Education careers)
 * Also refreshes <title>, meta/OG/Twitter descriptions and swaps the old tawdif portal for wolouj.
 * Idempotent (markers HUB_CONCOURS_HERO / HUB_CONCOURS_TOP).  node scripts/concours/build-hub.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const FILE = path.join(ROOT, 'public/concours-crmef-hub.html');
const { sessions, next: NEXT } = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/concours/sessions.json'), 'utf8'));
const { metiers } = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/concours/metiers.json'), 'utf8'));
const S = sessions.find(s => s.id === 'crmef-2026-11');
const ANNALES = fs.readdirSync(path.join(ROOT, 'data/annales')).filter(f => f.endsWith('.json'))
  .map(f => JSON.parse(fs.readFileSync(path.join(ROOT, 'data/annales', f), 'utf8')))
  .sort((a, b) => b.session.replace(/^\D+/, '').localeCompare(a.session.replace(/^\D+/, '')));

// Evergreen page: no year in the content; only the title targets the upcoming session (data/concours/sessions.json "next").
const TITLE = `Concours Taalim ${NEXT.year} : sujets corrigés, calendrier et préparation`;
const DESC = 'Préparer le concours Taalim (CRMEF) et les concours du ministère : sujets corrigés en PDF, calendrier officiel, fiches de description des épreuves et 3 000 QCM corrigés.';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const fd = iso => { const [y, m, d] = iso.split('-').map(Number); return `${d === 1 ? '1er' : d} ${MONTHS[m - 1]} ${y}`; };
const range = st => st.start === st.end ? (st.from ? `à partir du ${fd(st.start)}` : fd(st.start)) : `${fd(st.start)} → ${fd(st.end)}`;
const fmtN = n => n.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ');

const CSS = `<style id="chub-css">
.chub{--c1:#3347D6;--c2:#065E77;--ink:#0f172a;--mut:#475569;--line:#dbe3ef;--card:#fff;--soft:#f5f8ff}
html[data-theme="dark"] .chub{--ink:#e2e8f0;--mut:#94a3b8;--line:#334155;--card:#0f172a;--soft:#111c33}
.chub-hero{background:linear-gradient(135deg,rgba(51,71,214,.07),rgba(6,94,119,.07));border-bottom:1px solid var(--line);padding:1.6rem 0 1.2rem}
.chub-wrap{max-width:80rem;margin:0 auto;padding:0 1rem}
.chub-hero-row{display:flex;flex-wrap:wrap;gap:1rem;align-items:flex-end;justify-content:space-between}
.chub-kicker{font:700 .78rem/1.3 system-ui,sans-serif;color:var(--c2);margin:0 0 .35rem}
.chub-h1{font-weight:900;font-size:clamp(1.45rem,4.2vw,2.1rem);line-height:1.15;color:var(--ink);margin:0;letter-spacing:-.01em}
.chub-lead{color:var(--mut);font-size:.92rem;margin:.45rem 0 0;max-width:46rem}
.chub-search{position:relative;width:min(100%,20rem)}
.chub-search input{width:100%;box-sizing:border-box;padding:.62rem .9rem .62rem 2.2rem;border-radius:.8rem;border:1px solid var(--line);background:var(--card);color:var(--ink);font:600 .82rem system-ui,sans-serif}
.chub-search span{position:absolute;left:.75rem;top:.55rem;opacity:.55}
.chub-actions{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1rem}
.chub-btn{display:inline-flex;align-items:center;gap:.35rem;padding:.48rem .8rem;border-radius:.7rem;border:1px solid var(--line);background:var(--card);color:var(--ink);font:700 .8rem system-ui,sans-serif;text-decoration:none}
.chub-btn:hover{border-color:var(--c1)}
.chub-btn--main{background:linear-gradient(135deg,var(--c1),var(--c2));color:#fff;border:0}
.chub-card{background:var(--card);border:1px solid var(--line);border-radius:1.1rem;padding:1.2rem;box-shadow:0 4px 18px -8px rgba(15,23,42,.12)}
.chub-h2{font-weight:900;font-size:1.15rem;color:var(--ink);margin:0}
.chub-sub{color:var(--mut);font-size:.85rem;margin:.3rem 0 0}
.chub-figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:.6rem;margin:1rem 0}
.chub-fig{background:var(--soft);border:1px solid var(--line);border-radius:.8rem;padding:.7rem .8rem}
.chub-fig b{display:block;font-size:1.2rem;color:var(--c1)}
html[data-theme="dark"] .chub-fig b{color:#8ea0ff}
.chub-fig span{font-size:.76rem;color:var(--mut)}
.chub-tl{list-style:none;margin:0;padding:0;display:grid;gap:.45rem}
.chub-tl li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.2rem .8rem;align-items:center;padding:.6rem .75rem;border:1px solid var(--line);border-radius:.75rem;background:var(--card)}
.chub-tl .t{font-weight:800;font-size:.86rem;color:var(--ink)}
.chub-tl .d{font-size:.78rem;color:var(--mut);grid-column:1}
.chub-tl .s{grid-row:1/span 2;grid-column:2;font:800 .7rem system-ui,sans-serif;padding:.22rem .55rem;border-radius:999px;white-space:nowrap}
.chub-tl li[data-st="done"]{opacity:.72}
.chub-tl li[data-st="done"] .s{background:#e2e8f0;color:#334155}
.chub-tl li[data-st="now"]{border-color:var(--c1);box-shadow:0 0 0 2px rgba(51,71,214,.15)}
.chub-tl li[data-st="now"] .s{background:var(--c1);color:#fff}
.chub-tl li[data-st="next"] .s{background:#ecfdf5;color:#065f46}
.chub-next{margin:.9rem 0 .2rem;padding:.8rem .9rem;border-radius:.85rem;background:linear-gradient(135deg,rgba(51,71,214,.08),rgba(6,94,119,.08));border:1px solid var(--line)}
.chub-next b{color:var(--ink);font-size:.92rem}.chub-next p{margin:.3rem 0 0;font-size:.82rem;color:var(--mut);line-height:1.5}
.chub-h3{font-size:.98rem;font-weight:900;color:var(--ink);margin:1rem 0 0}
.chub-note{font-size:.76rem;color:var(--mut);margin:.9rem 0 0}
.chub-note a{color:inherit}
.chub-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:.75rem;margin-top:1rem}
.chub-m{display:flex;flex-direction:column;gap:.45rem;padding:1rem;border:1px solid var(--line);border-radius:1rem;background:var(--card)}
.chub-m h3{margin:0;font-size:.98rem;font-weight:900;color:var(--ink)}
.chub-m .ar{font-size:.8rem;color:var(--c2);font-weight:700}
.chub-m p{margin:0;font-size:.82rem;color:var(--mut);line-height:1.5}
.chub-m .lk{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:auto;padding-top:.3rem}
.chub-m .lk a{font:700 .76rem system-ui,sans-serif;color:var(--c1);text-decoration:none;border:1px solid var(--line);border-radius:.55rem;padding:.25rem .5rem}
html[data-theme="dark"] .chub-m .lk a{color:#8ea0ff}
.chub-an{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:.75rem;margin-top:1rem}
.chub-a{display:flex;flex-direction:column;gap:.4rem;padding:1rem;border:1px solid var(--line);border-left:4px solid var(--c1);border-radius:1rem;background:var(--card)}
.chub-a .k{font:800 .72rem system-ui,sans-serif;color:var(--c2);text-transform:uppercase;letter-spacing:.03em}
.chub-a h3{margin:0;font-size:.98rem;font-weight:900;color:var(--ink);line-height:1.35}
.chub-a h3 a{color:inherit;text-decoration:none}
.chub-a p{margin:0;font-size:.82rem;color:var(--mut);line-height:1.5}
.chub-a .lk{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:auto;padding-top:.35rem}
.chub-a .lk a{font:700 .78rem system-ui,sans-serif;text-decoration:none;border-radius:.6rem;padding:.38rem .65rem;border:1px solid var(--line);color:var(--c1)}
.chub-a .lk a.dl{background:linear-gradient(135deg,var(--c1),var(--c2));color:#fff;border:0}
html[data-theme="dark"] .chub-a .lk a:not(.dl){color:#8ea0ff}
.chub-m--planned{border-style:dashed}
.chub-m--planned .soon{font:800 .7rem system-ui,sans-serif;color:#92400e;background:#fef3c7;border-radius:999px;padding:.18rem .55rem;align-self:flex-start}
</style>`;

function heroHtml() {
  return `<!-- HUB_CONCOURS_HERO -->
${CSS}
<section class="chub chub-hero">
  <div class="chub-wrap">
    <div class="chub-hero-row">
      <div>
        <p class="chub-kicker"><span lang="ar" dir="rtl">مباراة التعليم</span> · CRMEF · Inspection · Examen pro · Administration</p>
        <h1 class="chub-h1">Concours Taalim et CRMEF : sujets corrigés, calendrier et préparation</h1>
        <p class="chub-lead">Tout pour préparer les concours du ministère de l'Éducation, d'une session à l'autre : guides par métier, sujets des sessions passées avec nos corrigés, fiches de description des épreuves, 3 000 QCM corrigés et le calendrier officiel.</p>
      </div>
      <div class="chub-search">
        <input type="text" id="specialty-search" placeholder="Rechercher une spécialité (EPS, Maths, SVT...)" oninput="filterSpecialties()" aria-label="Rechercher une spécialité">
        <span aria-hidden="true">🔍</span>
      </div>
    </div>
    <div class="chub-actions">
      <a class="chub-btn chub-btn--main" href="${esc(S.portal)}" target="_blank" rel="noopener noreferrer">🌐 Portail officiel wolouj.men.gov.ma ↗</a>
      <a class="chub-btn" href="#sujets-corriges">📝 Sujets corrigés</a><a class="chub-btn" href="#examen-professionnel">🎓 Examen professionnel</a>${ANNALES.some(a => a.serie === 'administration') ? '<a class="chub-btn" href="#administration-educative">🏫 Administration</a>' : ''}${ANNALES.some(a => a.serie === 'inspection') ? '<a class="chub-btn" href="#inspection">🔎 Inspection</a>' : ''}${ANNALES.some(a => a.serie === 'orientation') ? '<a class="chub-btn" href="#orientation-planification">🧭 Orientation</a>' : ''}${ANNALES.some(a => a.serie === 'agregation') ? '<a class="chub-btn" href="#agregation">🎓 Agrégation</a>' : ''}${ANNALES.some(a => a.serie === 'sortie') ? '<a class="chub-btn" href="#sortie-administration">🎓 Sortie CRMEF</a>' : ''}
      <a class="chub-btn" href="#calendrier">📅 Calendrier</a>
      <a class="chub-btn" href="#preparer-par-metier">🧭 Préparer par métier</a>
      <a class="chub-btn" href="#specialites-section">🎯 QCM par spécialité</a>
      <a class="chub-btn" href="/ar-crmef-2026-dalil-murashah-shafawi.html" lang="ar" dir="rtl">🎤 دليل الاختبارات الشفوية</a>
      <a class="chub-btn" href="/pack-examen-professionnel-2026.html" lang="ar" dir="rtl">📘 حزمة الكفاءة المهنية 2026</a>
    </div>
  </div>
</section>
<!-- /HUB_CONCOURS_HERO -->`;
}

function topHtml() {
  const today = new Date().toISOString().slice(0, 10);
  const st = x => (x.end < today ? 'done' : x.start <= today ? 'now' : 'next');
  const lab = { done: 'Terminé', now: 'En cours', next: 'À venir' };
  const steps = S.steps.map(x => `      <li data-start="${x.start}" data-end="${x.end}" data-st="${st(x)}"><span class="t">${esc(x.label)}</span><span class="d">${esc(range(x))}</span><span class="s">${lab[st(x)]}</span></li>`).join('\n');
  const src = S.sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(' · ');
  const cards = metiers.map(m => {
    const links = m.links.map(l => `<a href="${esc(l.href)}">${esc(l.label)} →</a>`).join('');
    return `    <article class="chub-m${m.status === 'planned' ? ' chub-m--planned' : ''}" id="metier-${m.id}">
      <h3>${m.icon} ${esc(m.title)}</h3><span class="ar" lang="ar" dir="rtl">${esc(m.titleAr)}</span>
      <p>${esc(m.desc)}</p>
      ${m.status === 'planned' ? '<span class="soon">Guide en préparation</span>' : `<div class="lk">${links}</div>`}
    </article>`;
  }).join('\n');
  const AR = a => a.lang === 'ar';
  const cardAr = a => `    <article class="chub-a" lang="ar" dir="rtl">
      <span class="k">${esc(a.sessionLabel)} · ${esc(a.specialite)}</span>
      <h3><a href="/${a.slug}.html">${esc(a.h1)}</a></h3>
      <p>${esc(a.epreuve)} (${esc(a.duree)}) : ${a.questions.length ? `${a.questions.length} سؤالا معاد رقنها مع تصحيح مشروح واختبار تفاعلي.` : 'موضوع تحرير مع تصميم مصحح وسلم تنقيط ونماذج.'}</p>
      <div class="lk"><a class="dl" href="/${a.slug}.html#telecharger">📥 PDF</a><a href="/${a.slug}.html">${a.questions.length ? 'الاختبار التفاعلي' : 'التصحيح'} ←</a></div>
    </article>`;
  const card = a => AR(a) ? cardAr(a) : `    <article class="chub-a">
      <span class="k">${esc(a.sessionLabel)} · ${esc(a.specialite)}</span>
      <h3><a href="/${a.slug}.html">${esc(a.h1)}</a></h3>
      <p>${esc(a.epreuve)} (${esc(a.duree)}${a.coefficient ? `, coefficient ${a.coefficient}` : ''}) : ${a.questions.length ? `${a.questions.length} questions retapées, corrigé expliqué et QCM en ligne.` : "sujet de rédaction, plan corrigé, barème et exemples."}</p>
      <div class="lk"><a class="dl" href="/${a.slug}.html#telecharger">📥 PDF</a><a href="/${a.slug}.html">${a.questions.length ? "Faire le QCM en ligne" : "Voir le corrigé"} →</a></div>
    </article>`;
  const yr = a => (a.session.match(/\d{4}(?:-\d{2})?/) || ['0'])[0];
  const byDate = (x, y) => yr(y).localeCompare(yr(x));
  const SERIES = {
    'administration': ['administration-educative', '🏫 Administration éducative : sujets corrigés', 'Les sujets du concours d’accès au cycle de formation des cadres de l’administration éducative (CRMEF) : sciences de l’éducation, étude de cas liée au milieu scolaire, nouveautés du système éducatif.', 'مواضيع مباراة ولوج مسلك تكوين أطر الإدارة التربوية مصححة'],
    'inspection': ['inspection', '🔎 Inspection pédagogique : sujets corrigés', 'Les sujets du concours d’accès au Centre de formation des inspecteurs de l’enseignement (CFIE) : sujet général sur les questions d’éducation et de formation, commun à toutes les filières, et épreuves de spécialité.', 'مواضيع مباراة الدخول إلى مركز تكوين مفتشي التعليم مصححة'],
    'sortie': ['sortie-administration', '🎓 Sortie du cycle de l’administration éducative : examens corrigés', 'Les examens de validation des modules et de fin de formation du cycle des cadres de l’administration éducative (CRMEF) : législation, gestion de l’établissement, pilotage, évaluation institutionnelle.', 'امتحانات التصديق على المجزوءات والتخرج لسلك تكوين أطر الإدارة التربوية مصححة'],
    'agregation': ['agregation', '🎓 Agrégation : sujets corrigés', 'Les sujets du concours d’accès au cycle de préparation à l’agrégation (CRMEF) : mathématiques, sciences physiques, économie et gestion.', 'مواضيع مباراة ولوج سلك تحضير التبريز مصححة'],
    'orientation': ['orientation-planification', '🧭 Orientation et planification : sujets corrigés', 'Les sujets du concours d’accès au Centre d’orientation et de planification de l’éducation (COPE) : politiques publiques éducatives, champ socio-économique, psychologie, tests psychotechniques.', 'مواضيع مباراة الولوج إلى مركز التوجيه والتخطيط التربوي مصححة'],
  };
  const KNOWN = ['examen-pro', ...Object.keys(SERIES)];
  const annales = ANNALES.filter(a => !KNOWN.includes(a.serie)).map(card).join('\n');
  const seriesHtml = Object.entries(SERIES).map(([k, [id, h2, sub, subAr]]) => {
    const list = ANNALES.filter(a => a.serie === k).sort(byDate).map(card).join('\n');
    return list ? `
    <section id="${id}" class="chub chub-card" aria-label="${esc(h2.replace(/^\S+ /, ''))}">
      <h2 class="chub-h2">${h2}</h2>
      <p class="chub-sub">${sub}</p>
      <p class="chub-sub" lang="ar" dir="rtl">${subAr}</p>
      <div class="chub-an">
${list}
      </div>
    </section>
` : '';
  }).join('');
  const pro = ANNALES.filter(a => a.serie === 'examen-pro').sort(byDate).map(card).join('\n');
  return `<!-- HUB_CONCOURS_TOP -->
    <section id="sujets-corriges" class="chub chub-card" aria-label="Sujets des concours corrigés">
      <h2 class="chub-h2">📝 Sujets des sessions passées, corrigés par ProfEPS</h2>
      <p class="chub-sub">Les sujets réels des concours, retapés proprement en PDF gratuit, avec notre corrigé expliqué question par question. Nouveaux sujets ajoutés régulièrement : CRMEF par spécialité, examen professionnel, inspection.</p>
      <div class="chub-an">
${annales}
      </div>
    </section>
${pro ? `
    <section id="examen-professionnel" class="chub chub-card" aria-label="Sujets corrigés de l’examen professionnel EPS">
      <h2 class="chub-h2">🎓 Examen professionnel EPS : sujets corrigés</h2>
      <p class="chub-sub">Les sujets de l’examen d’aptitude professionnelle (accès au 1er grade, collège et lycée qualifiant), avec les éléments de réponse officiels quand ils existent, un plan corrigé et des exemples de rédaction.</p>
      <p class="chub-sub" lang="ar" dir="rtl">مواضيع امتحان الكفاءة المهنية لأساتذة التربية البدنية والرياضية مصححة</p>
      <div class="chub-an">
${pro}
      </div>
    </section>
` : ''}${seriesHtml}
    <section id="calendrier" class="chub chub-card" aria-label="Calendrier officiel du concours Taalim">
      <span id="calendrier-taalim-2026" aria-hidden="true"></span>
      <h2 class="chub-h2">📅 Calendrier officiel du concours</h2>
      <div class="chub-next"><b>Prochaine session (${NEXT.year}) : annonce attendue</b><p>${esc(NEXT.pattern)}</p></div>
      <h3 class="chub-h3">Dernière session : novembre 2026</h3>
      <p class="chub-sub" lang="ar" dir="rtl">${esc(S.labelAr)}</p>
      <div class="chub-figs">
        <div class="chub-fig"><b>${fmtN(S.places)}</b><span>places ouvertes</span></div>
        <div class="chub-fig"><b>40 ans</b><span>âge maximum (au lieu de 35)</span></div>
        <div class="chub-fig"><b>28 nov.</b><span>épreuves écrites</span></div>
        <div class="chub-fig"><b>29 déc.</b><span>résultats définitifs (à partir de)</span></div>
      </div>
      <ol class="chub-tl">
${steps}
      </ol>
      <p class="chub-note">Répartition des places : ${esc(S.placesDetail)}. Les listes (présélection, convoqués à l'oral, admis) sont publiées par chaque académie régionale (AREF) et sur <a href="${esc(S.portal)}" target="_blank" rel="noopener">wolouj.men.gov.ma</a>.<br>Sources : ${src}.</p>
      <script>(function(){var t=new Date(),p=function(n){return n<10?'0'+n:n},d=t.getFullYear()+'-'+p(t.getMonth()+1)+'-'+p(t.getDate()),L={done:'Terminé',now:'En cours',next:'À venir'};document.querySelectorAll('#calendrier li[data-start]').forEach(function(li){var s=li.dataset.end<d?'done':li.dataset.start<=d?'now':'next';li.dataset.st=s;li.querySelector('.s').textContent=L[s];});})();</script>
    </section>

    <section id="preparer-par-metier" class="chub chub-card" aria-label="Préparer les concours du ministère par métier">
      <h2 class="chub-h2">🧭 Préparer par métier : tous les concours du ministère de l'Éducation</h2>
      <p class="chub-sub">Chaque métier a son guide : format des épreuves, axes officiels (التوصيف), conseils et entraînement. Les sujets des sessions passées, avec nos corrigés, arrivent métier par métier.</p>
      <div class="chub-grid">
${cards}
      </div>
    </section>
<!-- /HUB_CONCOURS_TOP -->`;
}

let h = fs.readFileSync(FILE, 'utf8').replace(/\r\n/g, '\n');

// 1. hero
if (h.includes('<!-- HUB_CONCOURS_HERO -->')) {
  h = h.replace(/<!-- HUB_CONCOURS_HERO -->[\s\S]*?<!-- \/HUB_CONCOURS_HERO -->/, () => heroHtml());
} else {
  const a = h.indexOf('<section class="peps-hero-gradient');
  const b = h.indexOf('</section>', a);
  if (a < 0 || b < 0) throw new Error('hero not found');
  h = h.slice(0, a) + heroHtml() + h.slice(b + '</section>'.length);
}

// 2. calendar + careers
if (h.includes('<!-- HUB_CONCOURS_TOP -->')) {
  h = h.replace(/<!-- HUB_CONCOURS_TOP -->[\s\S]*?<!-- \/HUB_CONCOURS_TOP -->/, () => topHtml());
} else {
  const a = h.indexOf('<section id="calendrier-taalim-2026"');
  const b = h.indexOf('</section>', a);
  if (a < 0 || b < 0) throw new Error('calendar not found');
  h = h.slice(0, a) + topHtml() + h.slice(b + '</section>'.length);
}

// 3. head
h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(TITLE)}</title>`);
for (const k of ['og:title', 'twitter:title']) h = h.replace(new RegExp(`(<meta (?:property|name)="${k}" content=")[^"]*"`), `$1${esc(TITLE)}"`);
for (const k of ['description', 'og:description', 'twitter:description']) h = h.replace(new RegExp(`(<meta (?:property|name)="${k}" content=")[^"]*"`), `$1${esc(DESC)}"`);

// 4. FAQ structured data: real dates and the current portal
h = h.replace(/(<script type="application\/ld\+json">)(\{"@context":"https:\/\/schema.org","@type":"FAQPage"[\s\S]*?)(<\/script>)/, (m, a, json, c) => {
  const j = JSON.parse(json);
  const step = id => S.steps.find(x => x.id === id);
  for (const q of j.mainEntity) {
    q.name = q.name.replace(/\s*20\d\d(?:\s*\/\s*20\d\d)?/g, ''); // evergreen FAQ names
    if (/s'inscrire/.test(q.name)) q.acceptedAnswer.text = `L'inscription se fait uniquement en ligne sur wolouj.men.gov.ma. Pour la session de novembre 2026 (${fmtN(S.places)} places, âge maximum 40 ans), elle était ouverte du ${fd(step('inscription').start)} au ${fd(step('inscription').end)} ; l'écrit a eu lieu le ${fd(step('ecrit').start)}, les épreuves pratiques d'EPS du ${fd(step('pratique-eps').start)} au ${fd(step('pratique-eps').end)} et les oraux du ${fd(step('oral').start)} au ${fd(step('oral').end)}.`;
    if (/résultats/.test(q.name)) q.acceptedAnswer.text = `Chaque académie régionale (AREF) publie ses listes, aussi relayées sur wolouj.men.gov.ma. Session novembre 2026 : résultats de l'écrit le ${fd(step('resultats-ecrit').start)}, résultats définitifs à partir du ${fd(step('resultats').start)}, inscription au CRMEF du ${fd(step('inscription-crmef').start)} au ${fd(step('inscription-crmef').end)} et début de la formation le ${fd(step('formation').start)}.`;
  }
  return a + JSON.stringify(j) + c;
});

// 5. old portal
h = h.replace(/https:\/\/tawdif\.men\.gov\.ma/g, S.portal).replace(/tawdif\.men\.gov\.ma/g, 'wolouj.men.gov.ma');

fs.writeFileSync(FILE, h);
console.log('hub rebuilt:', FILE);
