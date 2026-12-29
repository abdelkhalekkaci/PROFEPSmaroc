/**
 * build-annale-page.mjs — page "sujet corrigé" for one annale of data/annales/<id>.json.
 * Built from the article template (article-competition-scolaire.html), like build-feuilles-match-frmss.mjs.
 * The page offers the PDF made by build-annale-pdf.mjs (public/pdf/annales/<id>.pdf) and an online QCM
 * with the ProfEPS answer key (one <details> per question, so it still works without JavaScript).
 * Re-runnable: overwrites public/<slug>.html.
 *   node scripts/concours/build-annale-page.mjs <id>
 * After running: node scripts/adsense-manual-units.cjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const PUB = path.join(ROOT, 'public');
const TEMPLATE = path.join(PUB, 'article-competition-scolaire.html');

const ID = process.argv[2];
if (!ID) throw new Error('usage: node scripts/concours/build-annale-page.mjs <annale-id>');
const A = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'annales', `${ID}.json`), 'utf8'));
if (A.lang === 'ar') { await import('./build-annale-page-ar.mjs'); process.exit(0); } // Arabic (RTL) annales
for (const k of ['slug', 'pageTitle', 'h1', 'description', 'datePublished', 'questions']) if (!A[k]) throw new Error(`annale: missing ${k}`);

const SLUG = A.slug;
const URL = `https://profeps.ma/${SLUG}.html`;
const PDF = `/pdf/annales/${ID}.pdf`;
if (!fs.existsSync(path.join(PUB, PDF))) throw new Error(`PDF missing: run build-annale-pdf.mjs ${ID} first`);
const PDF_KB = Math.round(fs.statSync(path.join(PUB, PDF)).size / 1024);
const PDF_URL = PDF + (A.pdfV ? `?v=${A.pdfV}` : ""); // pdfV : nouvelle adresse si Cloudflare garde un 404 en cache
const Q = A.questions;
const NQ = Q.length;
const BLANK = A.sansCorrige === true; // subject published without an answer key
const ESSAY = NQ === 0; // sujet de rédaction seul (pas de QCM)
const MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
const [yy, mm, dd] = A.datePublished.split('-').map(Number);
const DATE_FR = `${dd} ${MONTHS[mm - 1]} ${yy}`;
const CONF = {
  sure: ['Réponse sûre', 'an-c-sure'],
  probable: ['Réponse probable', 'an-c-prob'],
  discutee: ['Réponse discutée', 'an-c-disc'],
  officielle: ['Réponse officielle (CNEE)', 'an-c-sure'],
};
const counts = Object.fromEntries(Object.keys(CONF).map((k) => [k, Q.filter((q) => q.confidence === k).length]));
const EP = A.epreuve.replace(/^épreuve\s+/i, '').replace(/^matière/i, 'la matière').replace(/^./, (c) => c.toLowerCase());
const EP_PHRASE = /^(de |d’|d')/.test(EP) ? `sujet ${EP}` : `sujet de ${EP}`;
const PRO = A.serie === 'examen-pro'; // examen professionnel (promotion), not recruitment
const SHORT = A.concoursCourt || (PRO ? 'examen professionnel' : 'concours CRMEF');
// Other Ministry careers (serie administration / inspection / orientation): own hub section, guide and links.
const CAREERS = {
  administration: { hub: 'sujets-corriges-concours-administration-educative.html', badge: 'Administration éducative', crumb: 'Concours de l’administration éducative', guide: ['article-concours-administration-educative.html', 'Concours de l’administration éducative : épreuves et préparation'], what: 'du concours de l’administration éducative' },
  inspection: { hub: 'sujets-corriges-concours-inspection.html', badge: 'Inspection', crumb: 'Concours de l’inspection', guide: ['article-concours-inspection-primaire.html', 'Concours de l’inspection : épreuves et préparation'], what: 'du concours de l’inspection' },
  sortie: { hub: 'sujets-corriges-examen-sortie-crmef.html', badge: 'Examen de sortie CRMEF', crumb: 'Examens de sortie du cycle de l’administration éducative', guide: ['article-concours-administration-educative.html', 'Concours de l’administration éducative : épreuves et préparation'], what: 'des examens de sortie du cycle de l’administration éducative' },
  agregation: { hub: 'sujets-corriges-concours-agregation.html', badge: 'Agrégation', crumb: 'Concours de l’agrégation', guide: ['sujets-corriges-concours-agregation.html', 'Concours de l’agrégation : tous les sujets corrigés'], what: 'du concours de l’agrégation' },
  orientation: { hub: 'sujets-corriges-concours-orientation-planification.html', badge: 'Orientation et planification', crumb: 'Concours orientation et planification', guide: ['article-concours-orientation-planification.html', 'Concours orientation et planification : épreuves et préparation'], what: 'du concours orientation et planification' },
};
const CAR = CAREERS[A.serie];
const AGR = A.serie === 'agregation';
const HUB = CAR ? CAR.hub : PRO ? 'sujets-corriges-examen-professionnel-eps.html' : 'concours-crmef-hub.html';
// CRMEF paper of another subject than EPS: its own links (A.liens) replace the EPS ones.
const LIENS = A.liens;
const SPE = A.specialite.replace(/^[A-ZÉ](?=[a-zé])/, (c) => c.toLowerCase());
const DE_SPE = /^Toutes/.test(A.specialite) ? 'de sciences de l’éducation ' : `${/^[aeiouéh]/.test(SPE) ? 'd’' : 'de '}${SPE} `;
const MIN = A.min || (LIENS ? parseInt(A.duree) * 60 / NQ : 2); // minutes per question (A.min when the paper also has written parts)
const NOFF = Q.filter((q) => q.confidence !== 'officielle').length; // questions missing from a partial official key
const partial = /pas disponibles/.test(A.transcription.note || '');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const typo = (s) => A.subject === 'informatique' ? esc(s) : esc(s).replace(/'/g, '’').replace(/ ([:;?!])/g, '\u00a0$1');

const ORG = /CNEEO|orientation/i.test(A.organisme) ? 'CNEEO' : 'CNEE';
const DUREE = A.duree.replace(/^Non/, 'durée non') + (A.coefficient ? `, coefficient ${A.coefficient}` : '');
const FAQ = BLANK ? [
  [`Où télécharger ce sujet ${LIENS ? DE_SPE : "EPS "}du ${SHORT} (${A.sessionLabel.toLowerCase()}) en PDF ?`,
    'Sur cette page : le sujet est retapé dans un PDF gratuit, prêt à imprimer. Le fichier est libre de diffusion mais ne peut pas être vendu.'],
  ['Ce sujet a-t-il un corrigé ?', A.corrige.note],
  ['Comment se déroule cette épreuve ?', `${A.epreuve} : ${DUREE}. ${A.format}`],
  ['Comment s’entraîner avec ce sujet ?',
    `Imprimez le PDF et répondez en temps limité (${A.duree}). Vérifiez ensuite vos réponses avec vos cours et les sujets corrigés de la même matière, proposés plus bas.`],
] : [
  [`Où télécharger ce sujet ${CAR ? "" : LIENS ? DE_SPE : "EPS "}${/^[aeéiou]/i.test(SHORT) ? "de l’" : "du "}${SHORT} (${A.sessionLabel.toLowerCase()}) en PDF ?`,
    `Sur cette page : le sujet est retapé dans un PDF gratuit, suivi du corrigé ProfEPS question par question. Le fichier est libre de diffusion mais ne peut pas être vendu.`.replace("question par question", ESSAY ? (AGR ? "partie par partie" : "(plan, barème et exemples)") : "question par question")],
  A.corrige.officiel && ESSAY ? ['Ce corrigé est-il officiel ?',
    `En partie : le barème (la répartition des points) et les grandes idées attendues viennent des éléments de réponse officiels publiés par le ${ORG}. Le plan détaillé, les exemples et les extraits de rédaction sont écrits par ProfEPS.`] : A.corrige.officiel ? ['Ce corrigé est-il officiel ?',
    `Oui pour les réponses : elles reprennent les éléments de réponse officiels publiés par le ${ORG} pour cette session. Les explications de chaque réponse sont rédigées par ProfEPS.${counts.officielle && NOFF ? ` Exception : la copie du corrigé officiel qui circule est incomplète, et ProfEPS propose sa propre réponse pour ${NOFF} questions, signalées une par une.` : ''}`] : ESSAY && AGR ? ['Ce corrigé est-il officiel ?',
    'Non. Nous n’avons trouvé aucun corrigé officiel de ce sujet. Celui-ci est rédigé par ProfEPS et peut contenir des erreurs. Une étiquette indique le niveau de certitude de chaque partie.'] : ESSAY ? ['Ce corrigé est-il officiel ?',
    'Non. Aucun élément de réponse officiel n’a été publié pour ce sujet. Le plan, la répartition des points (quand le sujet ne la donne pas) et les exemples de rédaction sont proposés par ProfEPS, à partir des orientations pédagogiques et de la didactique ' + (/eps/i.test(A.id) ? 'de l’EPS.' : 'de la discipline.')] : ['Ce corrigé est-il officiel ?',
    `Non. Le ministère et le ${ORG} n’ont pas publié de corrigé pour cette épreuve. Les réponses sont proposées par ProfEPS, avec un niveau de certitude pour chaque question : ${counts.sure} réponses sûres, ${counts.probable} probables et ${counts.discutee} discutées.`],
  ['Comment se déroule cette épreuve ?',
    `${A.epreuve} : ${DUREE}. ${A.format}`],
  ...(partial ? [['Pourquoi le sujet n’a-t-il que ' + NQ + ' questions ?', A.transcription.note.replace(/'/g, '’')]] : []),
  ESSAY && AGR ? ['Comment s’entraîner avec ce sujet ?',
    'Traitez le sujet en temps limité, sans regarder le corrigé. Comparez ensuite votre copie au corrigé, partie par partie, et refaites les questions manquées une semaine plus tard.'] : ESSAY ? ['Comment s’entraîner avec ce sujet ?',
    `Traitez le sujet en conditions réelles (${A.duree}), sans regarder le corrigé. Comparez ensuite votre copie au barème : chaque partie a ses points, et une introduction sans définitions ni problématique coûte cher. Reprenez enfin les exemples de cette page pour enrichir vos propres arguments.`] : ['Comment s’entraîner avec ce sujet ?',
    `Faites le QCM en ligne de cette page en conditions réelles (${MIN} minutes par question), notez votre score, puis lisez l’explication de chaque réponse. ` + (AGR ? 'Complétez avec les autres sujets corrigés de l’agrégation.' : CAR ? 'Complétez avec les QCM inspection, orientation et administration du site.' : LIENS ? 'Complétez avec les QCM du site dans votre matière et en sciences de l’éducation.' : 'Complétez avec les QCM de didactique de l’EPS du site, classés par thème.')],
];

// ---------------------------------------------------------------------------
const qHtml = Q.map((q) => {
  const [cl, cc] = CONF[q.confidence] || CONF.probable;
  return `${(q.passage || []).length ? `
                <div class="an-ctx">${q.passage.map((p) => `<p>${typo(p)}</p>`).join('')}</div>` : ''}${(q.images || []).map((i) => `
                <figure class="an-fig"><img src="${i.src}" alt="${esc(i.alt)}" width="${i.w}" height="${i.h}" loading="lazy"></figure>`).join('')}
                <div class="an-q" id="q${q.n}"${BLANK ? '' : ` data-answer="${q.answer}"`}>
                    <p class="an-q-t"><span class="an-q-n">${q.n}</span> ${typo(q.text)}</p>${q.code ? `
                    <pre class="an-code"><code>${esc(q.code)}</code></pre>` : ''}
                    <ol class="an-opts">${Object.entries(q.options).map(([k, v]) => `
                        <li>${BLANK ? `<div class="an-opt an-ro"><b>${k}</b> ${typo(v)}</div>` : `<button type="button" class="an-opt" data-k="${k}"><b>${k}</b> ${typo(v)}</button>`}</li>`).join('')}
                    </ol>${BLANK ? '' : `
                    <details class="an-sol">
                        <summary>Voir la réponse et l’explication</summary>
                        <p><strong>Réponse ${q.answer}</strong> <span class="an-conf ${cc}">${cl}</span></p>
                        <p>${typo(q.explanation)}</p>
                    </details>`}
                </div>`;
}).join('');

const keyGrid = Q.map((q) => `<a href="#q${q.n}"><span>${q.n}</span><b>${q.answer}</b></a>`).join('');

const bilan = (A.bilan || []).map(([t, d]) => `<tr><td><strong>${typo(t)}</strong></td><td>${typo(d)}</td></tr>`).join('');

const CONTENT = `
        <a href="${HUB}" class="back-link">← Concours Taalim${PRO ? ' et examens professionnels' : ''}</a>

        <div class="article-content">
            <p>Voici le <strong>${typo(EP_PHRASE)}</strong> ${LIENS && /^Toutes/.test(A.specialite) ? 'pour' : 'en'} <strong>${typo(LIENS ? SPE : A.specialite)}</strong> ${/^[aeéiouÉ]/i.test(A.concours) ? "de l’" : "du "}<strong>${typo(A.concours.replace(/^./, (c) => /^[aeéiouÉ]/i.test(A.concours) ? c.toLowerCase() : c))}</strong> (${typo(A.sessionLabel.toLowerCase())}). ${BLANK ? 'Nous l’avons retapé proprement : vous pouvez le lire sur cette page ou le <strong>télécharger en PDF</strong>. C’est un <strong>sujet sans corrigé</strong>.' : ESSAY && AGR ? `Nous l’avons retapé et nous proposons un <strong>corrigé détaillé</strong>, partie par partie. Le tout est aussi disponible en <strong>PDF</strong>.` : ESSAY ? `C’est un <strong>sujet de rédaction</strong> : nous l’avons retapé et nous proposons un corrigé complet, avec le <strong>barème</strong>, un <strong>plan détaillé</strong> et des <strong>exemples de rédaction</strong>. Le tout est aussi disponible en <strong>PDF</strong>.` : `Nous l’avons retapé proprement et nous l’avons corrigé question par question. Vous pouvez le <strong>télécharger en PDF</strong> ou le faire <strong>en ligne</strong>, avec votre score et l’explication de chaque réponse.${LIENS && A.redaction ? ' La partie rédigée a aussi son <strong>barème</strong> et des <strong>exemples de réponse</strong>.' : ''}`}</p>

            <div class="an-dlbox" id="telecharger">
                <div>
                    <p class="an-dl-k">📄 PDF gratuit · ${PDF_KB} Ko</p>
                    <p class="an-dl-t">${BLANK ? 'Sujet sans corrigé' : 'Sujet + corrigé ProfEPS'} (${ESSAY ? (AGR ? 'épreuve complète' : 'rédaction') : NQ + ' questions'})</p>
                    <p class="an-dl-s" lang="ar" dir="rtl">${esc(A.concoursAr)}</p>
                </div>
                <a class="an-dl" href="${PDF_URL}" download>📥 Télécharger le PDF</a>
            </div>

            <h2 id="fiche">Fiche de l’épreuve</h2>
            <div class="table-container">
                <table>
                    <tbody>
                        <tr><th scope="row">${PRO ? 'Examen' : 'Concours'}</th><td>${typo(A.concours)}</td></tr>
                        <tr><th scope="row">Session</th><td>${typo(A.sessionLabel)}</td></tr>
                        <tr><th scope="row">Épreuve</th><td>${typo(A.epreuve)} <span lang="ar" dir="rtl">(${esc(A.epreuveAr)})</span></td></tr>
                        <tr><th scope="row">Spécialité</th><td>${typo(A.specialite)}</td></tr>
                        <tr><th scope="row">${A.coefficient ? 'Durée et coefficient' : 'Durée'}</th><td>${typo(DUREE)}</td></tr>
                        <tr><th scope="row">Format</th><td>${typo(A.format)}</td></tr>
                        <tr><th scope="row">Organisme</th><td>${typo(A.organisme)}</td></tr>
                    </tbody>
                </table>
            </div>

            <div class="info-box">
                <h4>🔎 Transparence sur ce document</h4>
                <p>${typo(A.transcription.note)}</p>
                <p>${typo(A.corrige.note)}</p>
            </div>

            ${BLANK ? `<h2 id="sujet" data-peps-dl-target="Lire le sujet">Le sujet (${NQ} questions)</h2>
            <div class="an-quiz"${A.qlang ? ` lang="${A.qlang}"` : ''}>${qHtml}
            </div>` : ESSAY ? '' : `<h2 id="qcm" data-peps-dl-target="Faire le QCM">Faire le sujet en ligne (${NQ} questions)</h2>
            <p>Cliquez sur une proposition : la bonne réponse s’affiche en vert. Ouvrez ensuite « Voir la réponse » pour lire l’explication. Comptez <strong>${MIN} minutes par question</strong>, comme le jour de l’épreuve.</p>
            ${A.support ? `<div class="info-box"><h4>📄 Texte d’appui</h4>${A.support.split(/\n+/).map((p, i) => i ? `<p>${typo(p)}</p>` : `<p><strong>${typo(p)}</strong></p>`).join("")}</div>` : ""}
            <div class="an-score" id="an-score" aria-live="polite">Score : <b>0</b> / <span>0</span> question répondue sur ${NQ}</div>
            <div class="an-quiz"${A.qlang ? ` lang="${A.qlang}"` : ''}>${qHtml}
            </div>
            <p><button type="button" class="an-reset" id="an-reset">↺ Recommencer le QCM</button></p>`}

            ${A.redaction ? `${A.redaction.lang === 'ar' ? '<div class="an-ar" lang="ar" dir="rtl">' : ''}<h2 id="redaction">${typo(A.redaction.titre)}</h2>
            <div class="info-box"><h4>📝 ${A.redaction.lang === 'ar' ? 'الموضوع' : 'Sujet'}</h4>${A.redaction.sujet.split(/\n+/).map((p, i) => i ? `<p>${typo(p)}</p>` : `<p><strong>${typo(p)}</strong></p>`).join('')}</div>
            <p>${typo(A.redaction.note)}</p>
            <div class="an-plan">${A.redaction.plan.map(([t, p, items]) => `<div class="an-pl"><p class="an-pl-h"><strong>${typo(t)}</strong> <span class="an-conf an-c-sure">${typo(p)}</span></p><ul>${items.map((i) => `<li>${typo(i)}</li>`).join('')}</ul></div>`).join('')}</div>
            ${(A.redaction.extraits || []).map(([t, txt]) => `<h3>${typo(t)}</h3>
            <div class="an-ex">${txt.split(/\n+/).map((p) => `<p>${typo(p)}</p>`).join('')}</div>`).join('\n            ')}
            ${A.redaction.conseils ? `<div class="success-box"><h4>💡 Conseils ProfEPS pour rédiger</h4><p>${typo(A.redaction.conseils)}</p></div>` : ''}${A.redaction.lang === 'ar' ? '</div>' : ''}` : ''}

            ${ESSAY || BLANK ? '' : `<h2 id="grille">Grille des réponses</h2>
            <p>La grille complète, pour corriger une copie faite sur papier. Cliquez sur un numéro pour revoir la question.</p>
            <div class="an-key">${keyGrid}</div>`}

            ${bilan ? `<h2 id="retenir">Ce qu’il faut retenir de ce sujet</h2>
            <p>${ESSAY ? 'Ce sujet mobilise quelques notions clés.' : 'Les questions se regroupent en quelques grands thèmes.'} Ce sont ceux qu’il faut réviser en priorité pour les prochaines sessions :</p>
            <div class="table-container">
                <table>
                    <thead><tr><th>Thème</th><th>${ESSAY ? 'Notions et attentes' : 'Questions et notions'}</th></tr></thead>
                    <tbody>${bilan}</tbody>
                </table>
            </div>` : ''}

            <div class="success-box">
                <h4>✅ Continuer la préparation</h4>
                ${AGR ? `<p>Traitez les <a href="${CAR.hub}">autres sujets corrigés ${CAR.what}</a> et parcourez <a href="concours-crmef-hub.html">tous les sujets corrigés des concours de l’éducation</a>.</p>` : CAR ? `<p>Traitez les <a href="${CAR.hub}">autres sujets corrigés ${CAR.what}</a>, entraînez-vous avec les <a href="concours-inspection-orientation-administration-maroc.html">QCM inspection, orientation et administration</a> et lisez notre <a href="${CAR.guide[0]}">guide du concours</a>.</p>` : PRO ? `<p>Traitez les <a href="sujets-corriges-examen-professionnel-eps.html">autres sujets corrigés de l’examen professionnel</a>, révisez avec les <a href="qcm-didactique-eps-maroc.html">QCM de didactique de l’EPS</a>, lisez notre <a href="article-examen-pro.html">guide de l’examen professionnel EPS</a> et préparez la partie sciences de l’éducation avec la <a href="pack-examen-professionnel-2026.html">préparation complète à l’examen professionnel</a>.</p>` : LIENS ? `<ul>${LIENS.map(([u, t]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul>` : `<p>Entraînez-vous avec les <a href="qcm-didactique-eps-maroc.html">QCM de didactique de l’EPS</a> et les <a href="qcm-specialite-eps-maroc.html">QCM de spécialité EPS</a>, consultez les <a href="concours-crmef-hub.html#sujets-corriges">documents officiels du concours</a> et préparez l’oral avec le <a href="ar-concours-crmef-eps-maroc.html">guide du concours CRMEF EPS</a>.</p>`}
            </div>

            <h2 id="faq">Questions fréquentes</h2>
            <div class="faq-section">${FAQ.map(([q, a]) => `
                <div class="faq-item">
                    <h4>${esc(q)}</h4>
                    <p>${esc(a)}</p>
                </div>`).join('')}
            </div>

            <div class="read-also">
                <h4>📌 À lire aussi</h4>
                <p>👉 <a href="concours-crmef-hub.html">Concours Taalim : sujets corrigés et préparation</a></p>
                ${CAR ? `<p>👉 <a href="${CAR.guide[0]}">${CAR.guide[1]}</a></p>` : PRO ? '<p>👉 <a href="article-examen-pro.html">Examen professionnel EPS : sujets et préparation</a></p>' : LIENS ? '' : '<p>👉 <a href="concours.html">Concours EPS au Maroc : épreuves et conseils</a></p>'}
                ${AGR ? '<p>👉 <a href="concours-crmef-hub.html">Tous les sujets corrigés des concours de l’éducation</a></p>' : CAR ? '<p>👉 <a href="concours-inspection-orientation-administration-maroc.html">300 QCM corrigés : inspection, orientation et administration</a></p>' : LIENS ? '<p>👉 <a href="bibliotheque-sciences-education-crmef-pdf-maroc.html">Bibliothèque PDF des sciences de l’éducation</a></p>' : '<p>👉 <a href="textes-officiels-eps-sport-scolaire-maroc.html">Textes officiels de l’EPS et du sport scolaire</a></p>'}
            </div>
        </div>
        <div class="share-section">
            <p><strong>Partagez ce sujet${BLANK ? '' : ' corrigé'}</strong></p>
            <div class="share-buttons">
                <a href="#" class="share-btn facebook">📘 Facebook</a>
                <a href="#" class="share-btn whatsapp">💬 WhatsApp</a>
            </div>
        </div>
    </article>`;

const HERO = `<section class="article-hero">
        <span class="section-badge">📝 Sujet ${BLANK ? 'sans corrigé' : 'corrigé'} · ${CAR ? CAR.badge : PRO ? 'Examen professionnel' : /crmef/i.test(SHORT) ? 'Concours CRMEF' : 'Concours de l’enseignement'}</span>
        <h1 class="article-title">${typo(A.h1)}</h1>
        <div class="article-meta">
            <span>📅 ${DATE_FR}</span>
            <span>${ESSAY ? AGR ? '✍️ Sujet et corrigé détaillé' : '✍️ Rédaction corrigée (plan + barème)' : `❓ ${NQ} questions${BLANK ? '' : ' corrigées'}`}</span>
            <span>📥 PDF gratuit</span>
        </div>
    </section>`;

const CSS = `<style id="annale-css">
.an-dlbox{scroll-margin-top:90px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;margin:1.5rem 0;padding:1.1rem 1.25rem;border-radius:16px;background:linear-gradient(135deg,#eef2ff,#ecfeff);border:1px solid #c7d2fe}
.an-dlbox>div{flex:1 1 240px;min-width:0}
.article-content .an-dlbox p{margin:0}
.an-dl-k{font-size:.8rem;font-weight:800;color:#3347D6;text-transform:uppercase;letter-spacing:.03em}
.an-dl-t{font-weight:800;font-size:1.05rem;color:#0f172a}
.an-dl-s{font-size:.85rem;color:#475569;margin-top:.25rem!important}
.an-dl{flex:0 1 auto;max-width:100%;box-sizing:border-box;text-align:center;display:inline-block;background:linear-gradient(135deg,#3347D6,#065E77);color:#fff!important;font-weight:800;padding:.8rem 1.3rem;border-radius:12px;text-decoration:none!important}
.an-dl:hover{filter:brightness(1.08)}
.an-score{position:sticky;top:70px;z-index:5;margin:1rem 0;padding:.6rem 1rem;border-radius:12px;background:#0f172a;color:#fff;font-weight:700;font-size:.95rem;text-align:center}
.an-score b{color:#86efac}
.an-quiz{display:flex;flex-direction:column;gap:1rem}
.an-q{border:1px solid #e2e8f0;border-radius:14px;padding:1rem 1.1rem;background:#fff;scroll-margin-top:130px}
.article-content .an-q-t{margin:0 0 .6rem;font-weight:700;color:#0f172a}
.an-q-n{display:inline-flex;align-items:center;justify-content:center;min-width:1.9rem;height:1.9rem;margin-right:.35rem;border-radius:999px;background:#3347D6;color:#fff;font-size:.85rem}
.article-content ol.an-opts{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:.4rem}
.article-content ol.an-opts li{margin:0}
.an-opt{box-sizing:border-box;width:100%;text-align:left;font:inherit;font-size:.93rem;line-height:1.45;color:#1e293b;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:.55rem .75rem;cursor:pointer}
.an-opt b{display:inline-block;min-width:1.3rem;color:#3347D6}
.an-opt:hover:not([disabled]){border-color:#3347D6;background:#eef2ff}
.an-opt[disabled],.an-ro{cursor:default}
.an-opt.ok{background:#dcfce7;border-color:#16a34a;color:#14532d}
.an-opt.ko{background:#fee2e2;border-color:#dc2626;color:#7f1d1d}
.article-content .an-ctx{border:1px solid #c7d2fe;border-radius:12px;padding:.8rem 1rem;background:#f5f8ff;color:#1e293b}
.article-content .an-ctx p{margin:.35rem 0;font-size:.95rem}
.an-opt,.an-q-t,.an-sol,.an-ctx{overflow-wrap:anywhere}
.an-fig{margin:0;text-align:center}
.an-fig img{max-width:100%;height:auto;background:#fff;border:1px solid #e2e8f0;border-radius:10px}
.an-code{direction:ltr;text-align:left;overflow-x:auto;margin:0 0 .7rem;padding:.7rem .9rem;border-radius:10px;background:#0f172a;color:#e2e8f0;font:.85rem/1.5 Consolas,Menlo,monospace;white-space:pre}
html[data-theme=dark] .article-content .an-ctx{background:#0f172a;border-color:#334155;color:#e2e8f0}
.an-sol{margin-top:.6rem}
.an-sol summary{cursor:pointer;font-weight:700;color:#065E77;font-size:.9rem}
.article-content .an-sol p{margin:.45rem 0 0;font-size:.92rem}
.an-conf{display:inline-block;margin-left:.4rem;padding:.1rem .55rem;border-radius:999px;font-size:.75rem;font-weight:800}
.an-c-sure{background:#dcfce7;color:#166534}.an-c-prob{background:#fef9c3;color:#854d0e}.an-c-disc{background:#ffedd5;color:#9a3412}
.an-plan{display:flex;flex-direction:column;gap:.7rem;margin:1rem 0}
.an-pl{border:1px solid #e2e8f0;border-left:4px solid #3347D6;border-radius:12px;padding:.8rem 1rem;background:#fff}
.article-content .an-pl-h{margin:0 0 .35rem}
.article-content .an-pl ul{margin:0;padding-left:1.1rem}
.article-content .an-pl li{font-size:.92rem;margin:.15rem 0}
html[data-theme=dark] .an-pl{background:#0f172a;border-color:#1e293b}
.an-ar{text-align:right}
.article-content .an-ar .info-box{border-left:0;border-right:5px solid #3347D6}
.an-ar .an-pl{border-left:1px solid #e2e8f0;border-right:4px solid #3347D6}
.article-content .an-ar .an-pl ul{padding-left:0;padding-right:1.1rem}
.an-ex{border:1px dashed #94a3b8;border-radius:12px;padding:.8rem 1rem;background:#f8fafc;margin:.6rem 0 1rem}
.article-content .an-ex p{margin:.4rem 0;font-size:.95rem}
html[data-theme=dark] .an-ex{background:#0f172a;border-color:#334155}
.an-reset{font:inherit;font-weight:700;background:#fff;border:1px solid #cbd5e1;border-radius:10px;padding:.5rem 1rem;cursor:pointer;color:#0f172a}
.an-key{display:grid;grid-template-columns:repeat(auto-fill,minmax(3.4rem,1fr));gap:.4rem;margin:1rem 0 2rem}
.an-key a{display:flex;flex-direction:column;align-items:center;padding:.35rem 0;border:1px solid #e2e8f0;border-radius:8px;text-decoration:none!important;color:#0f172a;background:#fff}
.an-key span{font-size:.72rem;color:#64748b}.an-key b{font-size:1rem;color:#3347D6}
html[data-theme=dark] .an-dlbox{background:linear-gradient(135deg,#1e1b4b,#083344);border-color:#312e81}
html[data-theme=dark] .an-dl-t,html[data-theme=dark] .article-content .an-q-t,html[data-theme=dark] .an-reset,html[data-theme=dark] .an-key a{color:#f1f5f9}
html[data-theme=dark] .an-dl-s{color:#cbd5e1}
html[data-theme=dark] .an-q,html[data-theme=dark] .an-key a,html[data-theme=dark] .an-reset{background:#0f172a;border-color:#1e293b}
html[data-theme=dark] .an-opt{background:#1e293b;border-color:#334155;color:#e2e8f0}
html[data-theme=dark] .an-opt:hover:not([disabled]){background:#1e1b4b}
html[data-theme=dark] .an-opt.ok{background:#14532d;border-color:#22c55e;color:#dcfce7}
html[data-theme=dark] .an-opt.ko{background:#7f1d1d;border-color:#ef4444;color:#fee2e2}
html[data-theme=dark] .an-sol summary{color:#67e8f9}
html[data-theme=dark] .an-score{background:#1e293b}
</style>`;

const JS = `<script id="annale-js">
(function(){
  var qs=document.querySelectorAll('.an-q'),box=document.getElementById('an-score');if(!qs.length||!box)return;
  var total=qs.length;
  function score(){var a=0,g=0;qs.forEach(function(q){if(q.dataset.done){a++;if(q.dataset.done==='ok')g++;}});
    box.innerHTML='Score : <b>'+g+'</b> / '+a+' question'+(a>1?'s':'')+' répondue'+(a>1?'s':'')+' sur '+total+(a===total?' · '+Math.round(g*100/total)+' %':'');}
  qs.forEach(function(q){
    q.querySelectorAll('.an-opt').forEach(function(b){b.addEventListener('click',function(){
      if(q.dataset.done)return;var ans=q.dataset.answer;
      q.querySelectorAll('.an-opt').forEach(function(o){o.disabled=true;if(o.dataset.k===ans)o.classList.add('ok');});
      if(b.dataset.k!==ans)b.classList.add('ko');
      q.dataset.done=b.dataset.k===ans?'ok':'ko';q.querySelector('.an-sol').open=true;score();
    });});
  });
  var r=document.getElementById('an-reset');if(r)r.addEventListener('click',function(){
    qs.forEach(function(q){delete q.dataset.done;q.querySelector('.an-sol').open=false;
      q.querySelectorAll('.an-opt').forEach(function(o){o.disabled=false;o.classList.remove('ok','ko');});});
    score();document.getElementById('qcm').scrollIntoView({behavior:'instant',block:'start'});
  });
  score();
})();
</script>`;

const ldArticle = {
  '@context': 'https://schema.org', '@type': 'Article', headline: A.h1, description: A.description, inLanguage: 'fr-MA',
  datePublished: A.datePublished, dateModified: A.dateModified || A.datePublished, mainEntityOfPage: URL,
  image: 'https://profeps.ma/images/prof_eps.png',
  author: { '@type': 'Person', name: 'Abdelkhalek ELBOUDANI', url: 'https://profeps.ma/a-propos.html' },
  publisher: { '@type': 'Organization', name: 'ProfEPS Maroc', logo: { '@type': 'ImageObject', url: 'https://profeps.ma/images/prof_eps.png' } },
  about: { '@type': 'Thing', name: `${A.concours} : ${A.epreuve} (${A.specialite})` },
  hasPart: [{ '@type': 'DigitalDocument', name: `${A.h1} (PDF)`, encodingFormat: 'application/pdf', inLanguage: 'fr', url: `https://profeps.ma${PDF_URL}`, isAccessibleForFree: true }],
};
const ldFaq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
const ldCrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'Accueil ProfEPS Maroc', item: 'https://profeps.ma/' },
  { '@type': 'ListItem', position: 2, name: CAR ? CAR.crumb : PRO ? 'Examens professionnels' : 'Concours Taalim', item: `https://profeps.ma/${HUB}` },
  { '@type': 'ListItem', position: 3, name: A.h1, item: URL },
] };
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

// ---------------------------------------------------------------------------
let h = fs.readFileSync(TEMPLATE, 'utf8');
const must = (re, label) => { if (!re.test(h)) throw new Error(`template: ${label} not found`); };
const sub = (re, val, label) => { must(re, label); h = h.replace(re, () => val); };

h = h.replace(/<!-- PEPS_AD:(intro|mid|end) -->[\s\S]*?<!-- \/PEPS_AD:\1 -->\r?\n?/g, '')
  .replace(/\s*<style id="peps-ad-css">[\s\S]*?<\/style>/, '')
  .replace(/<!-- KATEX_AUTO:[\s\S]*?<!-- \/KATEX_AUTO -->\r?\n?/g, '');

const TITLE = A.pageTitle, DESC = A.description;
sub(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(DESC)}">`, 'description');
sub(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(TITLE)}">`, 'og:title');
sub(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(DESC)}">`, 'og:description');
sub(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${URL}">`, 'og:url');
sub(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(TITLE)}">`, 'twitter:title');
sub(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(DESC)}">`, 'twitter:description');
sub(/<title>[^<]*<\/title>/, `<title>${esc(TITLE)}</title>`, 'title');
sub(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${URL}">`, 'canonical');
sub(/<link rel="alternate" hreflang="fr-MA" href="[^"]*">/, `<link rel="alternate" hreflang="fr-MA" href="${URL}">`, 'hreflang fr');
sub(/<link rel="alternate" hreflang="x-default" href="[^"]*">/, `<link rel="alternate" hreflang="x-default" href="${URL}">`, 'hreflang x');
sub(/<script type="application\/ld\+json">\{"@context": ?"https:\/\/schema.org", ?"@type": ?"Article"[\s\S]*?<\/script>/, ld(ldArticle), 'ld Article');
sub(/<script type="application\/ld\+json">\{"@context": ?"https:\/\/schema.org", ?"@type": ?"FAQPage"[\s\S]*?<\/script>/, ld(ldFaq), 'ld FAQ');
sub(/<script type="application\/ld\+json">\{"@context": ?"https:\/\/schema.org", ?"@type": ?"BreadcrumbList"[\s\S]*?<\/script>/, ld(ldCrumb), 'ld Breadcrumb');
const leftovers = (h.match(/application\/ld\+json/g) || []).length;
if (leftovers !== 3) throw new Error(`unexpected JSON-LD count: ${leftovers}`);

sub(/<section class="article-hero">[\s\S]*?<\/section>/, HERO, 'hero');
sub(/<article class="article-container">[\s\S]*?<\/article>/, `<article class="article-container">${CONTENT}`, 'article body');
h = h.replace(/\s*<section class="peps-deep-enrichment"[\s\S]*?<\/section>/, '');
h = h.replace(/(<aside class="peps-related-mesh"[\s\S]*?<div style="display:grid[^>]*>)[\s\S]*?(<\/div>\s*<\/aside>)/, (m, a, b) => {
  const st = 'display:block;padding:0.75rem 1rem;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;color:#0f172a;font-weight:700;font-size:0.85rem;text-decoration:none;';
  const links = [
    ...(CAR ? [
    [CAR.hub, 'Sujets corrigés : ' + CAR.badge.toLowerCase()],
    ...(AGR ? [] : [[CAR.guide[0], CAR.guide[1].split(' : ')[0]],
    ['concours-inspection-orientation-administration-maroc.html', 'QCM inspection, orientation, administration']]),
    ['concours-crmef-hub.html', 'Concours Taalim'],
    ] : PRO ? [
    ['sujets-corriges-examen-professionnel-eps.html', 'Sujets corrigés de l’examen professionnel'],
    ['article-examen-pro.html', 'Guide de l’examen professionnel EPS'],
    ['qcm-didactique-eps-maroc.html', 'QCM didactique de l’EPS'],
    ['pack-examen-professionnel-2026.html', 'Préparation complète à l’examen professionnel'],
    ] : LIENS ? [['concours-crmef-hub.html', 'Concours Taalim'], ...LIENS] : [
    ['concours-crmef-hub.html', 'Concours Taalim'],
    ['qcm-didactique-eps-maroc.html', 'QCM didactique de l’EPS'],
    ['qcm-specialite-eps-maroc.html', 'QCM spécialité EPS'],
    ['ar-concours-crmef-eps-maroc.html', 'Guide du concours CRMEF EPS'],
    ]),
  ];
  return a + '\n' + links.map(([u, t]) => `        <a href="${u}" style="${st}">${t}</a>`).join('\n') + '\n    ' + b;
});
h = h.replace(/data-current-file="article-competition-scolaire\.html"/g, `data-current-file="${SLUG}.html"`);
h = h.replace(/<\/head>/i, () => `${CSS}\n</head>`);
if (!ESSAY && !BLANK) h = h.replace(/<\/body>/i, () => `${JS}\n</body>`);

fs.writeFileSync(path.join(PUB, `${SLUG}.html`), h);
const text = h.slice(h.indexOf('<div class="article-content">'), h.indexOf('<div class="share-section">')).replace(/<[^>]+>/g, ' ');
console.log(`written ${SLUG}.html — ${NQ} questions, article words: ${text.split(/\s+/).filter(Boolean).length}`);
