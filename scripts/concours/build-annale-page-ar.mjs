/**
 * build-annale-page-ar.mjs — Arabic (RTL) version of build-annale-page.mjs, for annales whose JSON has lang: "ar"
 * (examen professionnel / امتحان الكفاءة المهنية: the subjects are written and answered in Arabic).
 * Same template (article-competition-scolaire.html), same PDF, same QCM widget; every visible string is Arabic.
 * Called by build-annale-page.mjs when A.lang === "ar" (or directly: node build-annale-page-ar.mjs <id>).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const PUB = path.join(ROOT, 'public');
const TEMPLATE = path.join(PUB, 'article-competition-scolaire.html');

const ID = process.argv[2];
if (!ID) throw new Error('usage: node scripts/concours/build-annale-page-ar.mjs <annale-id>');
const A = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'annales', `${ID}.json`), 'utf8'));
for (const k of ['slug', 'pageTitle', 'h1', 'description', 'datePublished', 'questions']) if (!A[k]) throw new Error(`annale: missing ${k}`);

const SLUG = A.slug;
const URL = `https://profeps.ma/${SLUG}.html`;
const PDF = `/pdf/annales/${ID}.pdf`;
if (!fs.existsSync(path.join(PUB, PDF))) throw new Error(`PDF missing: run build-annale-pdf.mjs ${ID} first`);
const PDF_KB = Math.round(fs.statSync(path.join(PUB, PDF)).size / 1024);
const Q = A.questions;
const NQ = Q.length;
const BLANK = A.sansCorrige === true; // subject published without an answer key
const ESSAY = NQ === 0;
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'ماي', 'يونيو', 'يوليوز', 'غشت', 'شتنبر', 'أكتوبر', 'نونبر', 'دجنبر'];
const [yy, mm, dd] = A.datePublished.split('-').map(Number);
const DATE_AR = `${dd} ${MONTHS[mm - 1]} ${yy}`;
const CONF = {
  sure: ['إجابة مؤكدة', 'an-c-sure'],
  probable: ['إجابة مرجحة', 'an-c-prob'],
  discutee: ['إجابة خلافية', 'an-c-disc'],
  officielle: ['إجابة رسمية', 'an-c-sure'],
};
const counts = Object.fromEntries(Object.keys(CONF).map((k) => [k, Q.filter((q) => q.confidence === k).length]));
const partial = /غير متوفر|pas disponibles/.test(A.transcription.note || '');
// Per-career links (serie): hub anchor, label, "continue" sentence, read-also and related-mesh links.
const META = {
  'examen-pro': {
    hub: 'sujets-corriges-examen-professionnel-eps.html', label: 'امتحان الكفاءة المهنية',
    cont: 'اطلع على <a href="ar-manhajiyat-wadia-mihaniya-oloum-tarbiya-2026.html">منهجية معالجة الوضعية المهنية</a>، وتدرب بـ<a href="pack-examen-professionnel-2026.html">الحزمة الكاملة لامتحان الكفاءة المهنية</a>، وراجع <a href="sujets-corriges-examen-professionnel-eps.html">باقي المواضيع المصححة</a>.',
    read: ['article-examen-pro.html', 'Examen professionnel EPS : sujets et préparation', 'fr'],
    mesh: [['sujets-corriges-examen-professionnel-eps.html', 'مواضيع امتحان الكفاءة المهنية المصححة'], ['pack-examen-professionnel-2026.html', 'الحزمة الكاملة لامتحان الكفاءة المهنية'], ['ar-manhajiyat-wadia-mihaniya-oloum-tarbiya-2026.html', 'منهجية معالجة الوضعية المهنية'], ['textes-officiels-eps-sport-scolaire-maroc.html', 'النصوص الرسمية للتربية البدنية']],
  },
  'administration': {
    hub: 'sujets-corriges-concours-administration-educative.html', label: 'مباراة أطر الإدارة التربوية',
    cont: 'اقرأ <a href="article-concours-administration-educative.html">دليل مباراة الإدارة التربوية</a>، وتدرب بـ<a href="concours-inspection-orientation-administration-maroc.html">أسئلة التفتيش والتوجيه والإدارة</a>، وراجع <a href="sujets-corriges-concours-administration-educative.html">باقي المواضيع المصححة</a>.',
    read: ['article-concours-administration-educative.html', 'Concours de l’administration éducative : épreuves et préparation', 'fr'],
    mesh: [['sujets-corriges-concours-administration-educative.html', 'مواضيع الإدارة التربوية المصححة'], ['article-concours-administration-educative.html', 'دليل مباراة الإدارة التربوية'], ['concours-inspection-orientation-administration-maroc.html', 'أسئلة التفتيش والتوجيه والإدارة'], ['ar-manhajiyat-wadia-mihaniya-oloum-tarbiya-2026.html', 'منهجية معالجة الوضعية المهنية']],
  },
  'inspection': {
    hub: 'sujets-corriges-concours-inspection.html', label: 'مباراة مركز تكوين مفتشي التعليم',
    cont: 'اقرأ <a href="article-concours-inspection-primaire.html">دليل مباراة التفتيش</a>، وتدرب بـ<a href="concours-inspection-orientation-administration-maroc.html">أسئلة التفتيش والتوجيه والإدارة</a>، وراجع <a href="sujets-corriges-concours-inspection.html">باقي المواضيع المصححة</a>.',
    read: ['article-concours-inspection-primaire.html', 'Concours de l’inspection : épreuves et préparation', 'fr'],
    mesh: [['sujets-corriges-concours-inspection.html', 'مواضيع مباراة التفتيش المصححة'], ['article-concours-inspection-primaire.html', 'دليل مباراة التفتيش'], ['concours-inspection-orientation-administration-maroc.html', 'أسئلة التفتيش والتوجيه والإدارة'], ['ar-manhajiyat-wadia-mihaniya-oloum-tarbiya-2026.html', 'منهجية معالجة الوضعية المهنية']],
  },
  'sortie': {
    hub: 'sujets-corriges-examen-sortie-crmef.html', label: 'امتحانات التصديق والتخرج لسلك أطر الإدارة التربوية',
    cont: 'راجع <a href="sujets-corriges-examen-sortie-crmef.html">باقي امتحانات التصديق والتخرج المصححة</a>، واقرأ <a href="article-concours-administration-educative.html">دليل الإدارة التربوية</a>، وتدرب بـ<a href="concours-inspection-orientation-administration-maroc.html">أسئلة التفتيش والتوجيه والإدارة</a>.',
    read: ['article-concours-administration-educative.html', 'Concours de l’administration éducative : épreuves et préparation', 'fr'],
    mesh: [['sujets-corriges-examen-sortie-crmef.html', 'امتحانات التصديق والتخرج المصححة'], ['sujets-corriges-concours-administration-educative.html', 'مواضيع مباراة الإدارة التربوية المصححة'], ['article-concours-administration-educative.html', 'دليل مباراة الإدارة التربوية'], ['ar-manhajiyat-wadia-mihaniya-oloum-tarbiya-2026.html', 'منهجية معالجة الوضعية المهنية']],
  },
  'agregation': {
    hub: 'sujets-corriges-concours-agregation.html', label: 'مباراة ولوج سلك تحضير التبريز',
    cont: 'راجع <a href="sujets-corriges-concours-agregation.html">باقي مواضيع مباراة التبريز المصححة</a>، وتصفح <a href="concours-crmef-hub.html">كل مواضيع المباريات المصححة</a>.',
    read: ['sujets-corriges-concours-agregation.html', 'Concours de l’agrégation : tous les sujets corrigés', 'fr'],
    mesh: [['sujets-corriges-concours-agregation.html', 'مواضيع مباراة التبريز المصححة'], ['concours-crmef-hub.html', 'كل مواضيع المباريات المصححة']],
  },
  'orientation': {
    hub: 'sujets-corriges-concours-orientation-planification.html', label: 'مباراة مركز التوجيه والتخطيط التربوي',
    cont: 'اقرأ <a href="article-concours-orientation-planification.html">دليل مباراة التوجيه والتخطيط</a>، وتدرب بـ<a href="concours-inspection-orientation-administration-maroc.html">أسئلة التفتيش والتوجيه والإدارة</a>، وراجع <a href="sujets-corriges-concours-orientation-planification.html">باقي المواضيع المصححة</a>.',
    read: ['article-concours-orientation-planification.html', 'Concours orientation et planification : épreuves et préparation', 'fr'],
    mesh: [['sujets-corriges-concours-orientation-planification.html', 'مواضيع التوجيه والتخطيط المصححة'], ['article-concours-orientation-planification.html', 'دليل مباراة التوجيه والتخطيط'], ['concours-inspection-orientation-administration-maroc.html', 'أسئلة التفتيش والتوجيه والإدارة'], ['ar-manhajiyat-wadia-mihaniya-oloum-tarbiya-2026.html', 'منهجية معالجة الوضعية المهنية']],
  },
};
const LIENS = A.liens; // CRMEF paper of another subject than EPS: its own links
const M = META[A.serie] || (LIENS ? {
  hub: 'concours-crmef-hub.html', label: 'مباراة ولوج المراكز الجهوية',
  cont: LIENS.map(([u, t]) => `<a href="${u}">${t}</a>`).join('، '),
  read: ['bibliotheque-sciences-education-crmef-pdf-maroc.html', 'Bibliothèque PDF des sciences de l’éducation', 'fr'],
  mesh: [['concours-crmef-hub.html', 'مباراة التعليم'], ...LIENS],
} : META['examen-pro']);
const SER = A.serieLabel || M.label;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const typo = esc;

const FAQ = BLANK ? [
  [`أين أجد موضوع ${A.epreuve} (${A.sessionLabel}) بصيغة PDF؟`, 'في هذه الصفحة: أعدنا رقن الموضوع في ملف PDF مجاني جاهز للطباعة. الملف حر التداول ولا يجوز بيعه.'],
  ['هل يتوفر تصحيح لهذا الموضوع؟', A.corrige.note],
  ['كيف يجرى هذا الاختبار؟', `${A.epreuve}: ${A.duree}${A.coefficient ? `، المعامل ${A.coefficient}` : ''}. ${A.format}`],
  ['كيف أتدرب بهذا الموضوع؟', `اطبع الملف وأجب في الوقت المحدد (${A.duree})، ثم راجع إجاباتك اعتمادا على دروسك وعلى المواضيع المصححة للمادة نفسها.`],
] : [
  [`أين أجد موضوع ${A.epreuve} (${A.sessionLabel}) بصيغة PDF؟`,
    `في هذه الصفحة: أعدنا رقن الموضوع في ملف PDF مجاني متبوع بتصحيح ProfEPS ${ESSAY ? '(التصميم وسلم التنقيط والنماذج)' : 'سؤالا بسؤال'}. الملف حر التداول ولا يجوز بيعه.`],
  A.corrige.officiel && ESSAY ? ['هل هذا التصحيح رسمي؟',
    'جزئيا: توزيع النقط والأفكار الكبرى المنتظرة مأخوذة من عناصر الإجابة الرسمية. أما التصميم المفصل والأمثلة ونماذج التحرير فمن إعداد ProfEPS.']
    : A.corrige.officiel ? ['هل هذا التصحيح رسمي؟', 'نعم بالنسبة للإجابات: فهي مأخوذة من عناصر الإجابة الرسمية لهذه الدورة، أما الشروح فمن إعداد ProfEPS.']
    : ['هل هذا التصحيح رسمي؟', ESSAY
      ? 'لا. لم تنشر عناصر إجابة رسمية لهذا الموضوع. التصحيح المقترح من إعداد ProfEPS، مبني على الإطار المرجعي والتوجيهات التربوية الرسمية ' + (/eps/i.test(A.id) ? 'لمادة التربية البدنية والرياضية.' : A.serie === 'sortie' ? 'للمجزوءة.' : 'للمادة.')
      : `لا. لم تنشر عناصر إجابة رسمية لهذا الاختبار. الإجابات من اقتراح ProfEPS مع درجة يقين لكل سؤال: ${counts.sure} مؤكدة و${counts.probable} مرجحة و${counts.discutee} خلافية.`],
  ['كيف يجرى هذا الاختبار؟', `${A.epreuve}: ${A.duree}${A.coefficient ? `، المعامل ${A.coefficient}` : ''}. ${A.format}`],
  ...(partial ? [['لماذا الموضوع غير كامل؟', A.transcription.note]] : []),
  ['كيف أتدرب بهذا الموضوع؟', ESSAY
    ? `عالج الموضوع في ظروف حقيقية (${A.duree}) دون النظر إلى التصحيح، ثم قارن ورقتك بسلم التنقيط: لكل جزء نقطه، والمقدمة بلا تحديد للمفاهيم ولا إشكالية تكلف كثيرا. استثمر بعد ذلك أمثلة هذه الصفحة لإغناء حججك.`
    : 'أجب عن الأسئلة في هذه الصفحة في ظروف حقيقية، سجل نتيجتك، ثم اقرأ شرح كل إجابة.'],
];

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
                        <summary>عرض الإجابة والشرح</summary>
                        <p><strong>الإجابة ${q.answer}</strong> <span class="an-conf ${cc}">${cl}</span></p>
                        <p>${typo(q.explanation)}</p>
                    </details>`}
                </div>`;
}).join('');
const keyGrid = Q.map((q) => `<a href="#q${q.n}"><span>${q.n}</span><b>${q.answer}</b></a>`).join('');
const bilan = (A.bilan || []).map(([t, d]) => `<tr><td><strong>${typo(t)}</strong></td><td>${typo(d)}</td></tr>`).join('');
const R = A.redaction;

const CONTENT = `
        <a href="${M.hub}" class="back-link">→ مركز التحضير: مواضيع ${M.label}${BLANK ? '' : ' المصححة'}</a>

        <div class="article-content">
            <p>إليكم <strong>موضوع ${typo(A.epreuve)}</strong> في <strong>${typo(A.specialite)}</strong> ضمن <strong>${typo(A.concours)}</strong> (${typo(A.sessionLabel)}). ${BLANK ? 'أعدنا رقنه: يمكنكم قراءته في هذه الصفحة أو <strong>تحميله بصيغة PDF</strong>. هذا <strong>موضوع بدون تصحيح</strong>.' : ESSAY ? 'أعدنا رقنه ونقترح له تصحيحا كاملا: <strong>سلم التنقيط</strong> و<strong>تصميما مفصلا</strong> و<strong>نماذج للتحرير</strong>، مع ملف <strong>PDF</strong> مجاني.' : 'أعدنا رقنه وصححناه سؤالا بسؤال: يمكنكم <strong>تحميله بصيغة PDF</strong> أو الإجابة عنه <strong>مباشرة</strong> مع النتيجة وشرح كل إجابة.'}</p>

            <div class="an-dlbox" id="telecharger">
                <div>
                    <p class="an-dl-k">📄 PDF مجاني · ${PDF_KB} ك.ب</p>
                    <p class="an-dl-t">${BLANK ? 'الموضوع بدون تصحيح' : 'الموضوع + تصحيح ProfEPS'} (${ESSAY ? 'تحرير' : NQ + ' سؤالا'})</p>
                    ${A.concoursFr ? `<p class="an-dl-s" lang="fr" dir="ltr">${esc(A.concoursFr)}</p>` : ''}
                </div>
                <a class="an-dl" href="${PDF}" download>📥 تحميل PDF</a>
            </div>

            <h2 id="fiche">بطاقة الاختبار</h2>
            <div class="table-container">
                <table>
                    <tbody>
                        <tr><th scope="row">الامتحان</th><td>${typo(A.concours)}</td></tr>
                        <tr><th scope="row">الدورة</th><td>${typo(A.sessionLabel)}</td></tr>
                        <tr><th scope="row">الاختبار</th><td>${typo(A.epreuve)}</td></tr>
                        <tr><th scope="row">المادة</th><td>${typo(A.specialite)}</td></tr>
                        <tr><th scope="row">المدة والمعامل</th><td>${typo(A.duree)}${A.coefficient ? `، المعامل ${A.coefficient}` : ''}</td></tr>
                        <tr><th scope="row">طبيعة الاختبار</th><td>${typo(A.format)}</td></tr>
                        <tr><th scope="row">الجهة المنظمة</th><td>${typo(A.organisme)}</td></tr>
                    </tbody>
                </table>
            </div>

            <div class="info-box">
                <h4>🔎 شفافية حول هذه الوثيقة</h4>
                <p>${typo(A.transcription.note)}</p>
                <p>${typo(A.corrige.note)}</p>
            </div>

            ${BLANK ? `<h2 id="sujet">الموضوع (${NQ} سؤالا)</h2>
            <div class="an-quiz">${qHtml}
            </div>` : ESSAY ? '' : `<h2 id="qcm">أجب عن الأسئلة مباشرة (${NQ} سؤالا)</h2>
            <p>انقر على اقتراح: تظهر الإجابة الصحيحة باللون الأخضر، ثم افتح «عرض الإجابة» لقراءة الشرح.</p>
            ${A.support ? `<div class="info-box"><h4>📄 نص الانطلاق</h4>${A.support.split(/\n+/).map((p, i) => i ? `<p>${typo(p)}</p>` : `<p><strong>${typo(p)}</strong></p>`).join('')}</div>` : ''}
            <div class="an-score" id="an-score" aria-live="polite">النتيجة: <b>0</b> / 0 من ${NQ}</div>
            <div class="an-quiz">${qHtml}
            </div>
            <p><button type="button" class="an-reset" id="an-reset">↺ إعادة الأسئلة</button></p>`}

            ${R ? `<h2 id="redaction">${typo(R.titre)}</h2>
            <div class="info-box"><h4>📝 الموضوع</h4>${R.sujet.split(/\n+/).map((p, i) => i ? `<p>${typo(p)}</p>` : `<p><strong>${typo(p)}</strong></p>`).join('')}</div>
            <p>${typo(R.note)}</p>
            <div class="an-plan">${R.plan.map(([t, p, items]) => `<div class="an-pl"><p class="an-pl-h"><strong>${typo(t)}</strong> <span class="an-conf an-c-sure">${typo(p)}</span></p><ul>${items.map((i) => `<li>${typo(i)}</li>`).join('')}</ul></div>`).join('')}</div>
            ${(R.extraits || []).map(([t, txt]) => `<h3>${typo(t)}</h3>
            <div class="an-ex">${txt.split(/\n+/).map((p) => `<p>${typo(p)}</p>`).join('')}</div>`).join('\n            ')}
            ${R.conseils ? `<div class="success-box"><h4>💡 نصائح ProfEPS للتحرير</h4><p>${typo(R.conseils)}</p></div>` : ''}` : ''}

            ${ESSAY || BLANK ? '' : `<h2 id="grille">شبكة الإجابات</h2>
            <p>الشبكة الكاملة لتصحيح ورقة أنجزت على الورق. انقر على رقم للعودة إلى السؤال.</p>
            <div class="an-key">${keyGrid}</div>`}

            ${bilan ? `<h2 id="retenir">ما ينبغي تذكره من هذا الموضوع</h2>
            <p>يعبئ هذا الموضوع مفاهيم مفتاحية ينبغي مراجعتها بالأولوية للدورات المقبلة:</p>
            <div class="table-container">
                <table>
                    <thead><tr><th>المحور</th><th>المفاهيم والانتظارات</th></tr></thead>
                    <tbody>${bilan}</tbody>
                </table>
            </div>` : ''}

            <div class="success-box">
                <h4>✅ واصل التحضير</h4>
                <p>${M.cont}</p>
            </div>

            <h2 id="faq">أسئلة شائعة</h2>
            <div class="faq-section">${FAQ.map(([q, a]) => `
                <div class="faq-item">
                    <h4>${esc(q)}</h4>
                    <p>${esc(a)}</p>
                </div>`).join('')}
            </div>

            <div class="read-also">
                <h4>📌 اقرأ أيضا</h4>
                <p>👈 <a href="concours-crmef-hub.html">مباراة التعليم: مواضيع مصححة وتحضير</a></p>
                <p>👈 <a href="${M.read[0]}" lang="fr" dir="ltr">${M.read[1]}</a></p>
${LIENS ? '' : '                <p>👈 <a href="textes-officiels-eps-sport-scolaire-maroc.html">النصوص الرسمية للتربية البدنية والرياضة المدرسية</a></p>\n'}            </div>
        </div>
        <div class="share-section">
            <p><strong>شارك هذا الموضوع${BLANK ? '' : ' المصحح'}</strong></p>
            <div class="share-buttons">
                <a href="#" class="share-btn facebook">📘 Facebook</a>
                <a href="#" class="share-btn whatsapp">💬 WhatsApp</a>
            </div>
        </div>
    </article>`;

const HERO = `<section class="article-hero">
        <span class="section-badge">📝 موضوع ${BLANK ? 'بدون تصحيح' : 'مصحح'} · ${typo(SER)}</span>
        <h1 class="article-title">${typo(A.h1)}</h1>
        <div class="article-meta">
            <span>📅 ${DATE_AR}</span>
            <span>${ESSAY ? '✍️ تحرير مصحح (تصميم + سلم تنقيط)' : `❓ ${NQ} سؤالا${BLANK ? '' : ' مصححا'}`}</span>
            <span>📥 PDF مجاني</span>
        </div>
    </section>`;

// Same widget CSS as the French builder, with RTL-safe (logical) properties and an Arabic font stack.
const CSS = `<style id="annale-css">
html[dir=rtl] body,html[dir=rtl] .article-content,html[dir=rtl] .article-hero{font-family:'Cairo','Tajawal','Segoe UI',Tahoma,system-ui,sans-serif}
html[dir=rtl] .article-content{line-height:1.9}
html[dir=rtl] .article-content ul,html[dir=rtl] .article-content ol{padding-left:0;padding-right:1.3rem}
html[dir=rtl] .info-box,html[dir=rtl] .success-box,html[dir=rtl] .read-also{border-left:none!important;border-right-width:4px;border-right-style:solid}
.an-dlbox{scroll-margin-top:90px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;margin:1.5rem 0;padding:1.1rem 1.25rem;border-radius:16px;background:linear-gradient(135deg,#eef2ff,#ecfeff);border:1px solid #c7d2fe}
.an-dlbox>div{flex:1 1 240px;min-width:0}
.article-content .an-dlbox p{margin:0}
.an-dl-k{font-size:.85rem;font-weight:800;color:#3347D6}
.an-dl-t{font-weight:800;font-size:1.05rem;color:#0f172a}
.an-dl-s{font-size:.82rem;color:#475569;margin-top:.25rem!important;text-align:left}
.an-dl{flex:0 1 auto;max-width:100%;box-sizing:border-box;text-align:center;display:inline-block;background:linear-gradient(135deg,#3347D6,#065E77);color:#fff!important;font-weight:800;padding:.8rem 1.3rem;border-radius:12px;text-decoration:none!important}
.an-score{position:sticky;top:70px;z-index:5;margin:1rem 0;padding:.6rem 1rem;border-radius:12px;background:#0f172a;color:#fff;font-weight:700;font-size:.95rem;text-align:center}
.an-score b{color:#86efac}
.an-quiz{display:flex;flex-direction:column;gap:1rem}
.an-q{border:1px solid #e2e8f0;border-radius:14px;padding:1rem 1.1rem;background:#fff;scroll-margin-top:130px}
.article-content .an-q-t{margin:0 0 .6rem;font-weight:700;color:#0f172a}
.an-q-n{display:inline-flex;align-items:center;justify-content:center;min-width:1.9rem;height:1.9rem;margin-inline-end:.35rem;border-radius:999px;background:#3347D6;color:#fff;font-size:.85rem}
.article-content ol.an-opts{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:.4rem}
.article-content ol.an-opts li{margin:0}
.an-opt{box-sizing:border-box;width:100%;text-align:start;font:inherit;font-size:.95rem;line-height:1.6;color:#1e293b;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:.55rem .75rem;cursor:pointer}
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
.an-sol summary{cursor:pointer;font-weight:700;color:#065E77;font-size:.92rem}
.article-content .an-sol p{margin:.45rem 0 0;font-size:.94rem}
.an-conf{display:inline-block;margin-inline-start:.4rem;padding:.1rem .55rem;border-radius:999px;font-size:.78rem;font-weight:800;white-space:nowrap}
.an-c-sure{background:#dcfce7;color:#166534}.an-c-prob{background:#fef9c3;color:#854d0e}.an-c-disc{background:#ffedd5;color:#9a3412}
.an-plan{display:flex;flex-direction:column;gap:.7rem;margin:1rem 0}
.an-pl{border:1px solid #e2e8f0;border-inline-start:4px solid #3347D6;border-radius:12px;padding:.8rem 1rem;background:#fff}
.article-content .an-pl-h{margin:0 0 .35rem}
.article-content .an-pl ul{margin:0;padding:0;padding-inline-start:1.1rem}
.article-content .an-pl li{font-size:.95rem;margin:.15rem 0}
html[data-theme=dark] .an-pl{background:#0f172a;border-color:#1e293b}
.an-ex{border:1px dashed #94a3b8;border-radius:12px;padding:.8rem 1rem;background:#f8fafc;margin:.6rem 0 1rem}
.article-content .an-ex p{margin:.4rem 0;font-size:.97rem}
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
    box.innerHTML='النتيجة: <b>'+g+'</b> / '+a+' من '+total+(a===total?' · '+Math.round(g*100/total)+' %':'');}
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
  '@context': 'https://schema.org', '@type': 'Article', headline: A.h1, description: A.description, inLanguage: 'ar-MA',
  datePublished: A.datePublished, dateModified: A.dateModified || A.datePublished, mainEntityOfPage: URL,
  image: 'https://profeps.ma/images/prof_eps.png',
  author: { '@type': 'Person', name: 'Abdelkhalek ELBOUDANI', url: 'https://profeps.ma/a-propos.html' },
  publisher: { '@type': 'Organization', name: 'ProfEPS Maroc', logo: { '@type': 'ImageObject', url: 'https://profeps.ma/images/prof_eps.png' } },
  about: { '@type': 'Thing', name: `${A.concours}: ${A.epreuve} (${A.specialite})` },
  hasPart: [{ '@type': 'DigitalDocument', name: `${A.h1} (PDF)`, encodingFormat: 'application/pdf', inLanguage: 'ar', url: `https://profeps.ma${PDF}`, isAccessibleForFree: true }],
};
const ldFaq = { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'ar', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
const ldCrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'الرئيسية ProfEPS', item: 'https://profeps.ma/' },
  { '@type': 'ListItem', position: 2, name: META[A.serie] ? M.label : 'مباراة التعليم', item: `https://profeps.ma/${M.hub}` },
  { '@type': 'ListItem', position: 3, name: A.h1, item: URL },
] };
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

let h = fs.readFileSync(TEMPLATE, 'utf8');
const must = (re, label) => { if (!re.test(h)) throw new Error(`template: ${label} not found`); };
const sub = (re, val, label) => { must(re, label); h = h.replace(re, () => val); };

h = h.replace(/<!-- PEPS_AD:(intro|mid|end) -->[\s\S]*?<!-- \/PEPS_AD:\1 -->\r?\n?/g, '')
  .replace(/\s*<style id="peps-ad-css">[\s\S]*?<\/style>/, '')
  .replace(/<!-- KATEX_AUTO:[\s\S]*?<!-- \/KATEX_AUTO -->\r?\n?/g, '');

const TITLE = A.pageTitle, DESC = A.description;
sub(/<html lang="fr" dir="ltr">/, '<html lang="ar" dir="rtl">', 'html tag');
sub(/<meta property="og:locale" content="[^"]*">/, '<meta property="og:locale" content="ar_MA">', 'og:locale');
sub(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(DESC)}">`, 'description');
sub(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(TITLE)}">`, 'og:title');
sub(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(DESC)}">`, 'og:description');
sub(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${URL}">`, 'og:url');
sub(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(TITLE)}">`, 'twitter:title');
sub(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(DESC)}">`, 'twitter:description');
sub(/<title>[^<]*<\/title>/, `<title>${esc(TITLE)}</title>`, 'title');
sub(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${URL}">`, 'canonical');
sub(/<link rel="alternate" hreflang="fr-MA" href="[^"]*">/, `<link rel="alternate" hreflang="ar-MA" href="${URL}">`, 'hreflang ar');
sub(/<link rel="alternate" hreflang="x-default" href="[^"]*">/, `<link rel="alternate" hreflang="x-default" href="${URL}">`, 'hreflang x');
sub(/<script type="application\/ld\+json">\{"@context": ?"https:\/\/schema.org", ?"@type": ?"Article"[\s\S]*?<\/script>/, ld(ldArticle), 'ld Article');
sub(/<script type="application\/ld\+json">\{"@context": ?"https:\/\/schema.org", ?"@type": ?"FAQPage"[\s\S]*?<\/script>/, ld(ldFaq), 'ld FAQ');
sub(/<script type="application\/ld\+json">\{"@context": ?"https:\/\/schema.org", ?"@type": ?"BreadcrumbList"[\s\S]*?<\/script>/, ld(ldCrumb), 'ld Breadcrumb');
const leftovers = (h.match(/application\/ld\+json/g) || []).length;
if (leftovers !== 3) throw new Error(`unexpected JSON-LD count: ${leftovers}`);

sub(/<section class="article-hero">[\s\S]*?<\/section>/, HERO, 'hero');
sub(/<article class="article-container">[\s\S]*?<\/article>/, `<article class="article-container">${CONTENT}`, 'article body');
h = h.replace(/\s*<section class="peps-deep-enrichment"[\s\S]*?<\/section>/, '');
h = h.replace(/(<aside class="peps-related-mesh")([\s\S]*?)(<div style="display:grid[^>]*>)[\s\S]*?(<\/div>\s*<\/aside>)/, (m, a, mid, g, b) => {
  const st = 'display:block;padding:0.75rem 1rem;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;color:#0f172a;font-weight:700;font-size:0.85rem;text-decoration:none;';
  const links = M.mesh;
  return `${a} dir="rtl"${mid}${g}\n` + links.map(([u, t]) => `        <a href="${u}" style="${st}">${t}</a>`).join('\n') + '\n    ' + b;
});
h = h.replace(/data-current-file="article-competition-scolaire\.html"/g, `data-current-file="${SLUG}.html"`);
h = h.replace(/<\/head>/i, () => `${CSS}\n</head>`);
if (!ESSAY && !BLANK) h = h.replace(/<\/body>/i, () => `${JS}\n</body>`);

fs.writeFileSync(path.join(PUB, `${SLUG}.html`), h);
const text = h.slice(h.indexOf('<div class="article-content">'), h.indexOf('<div class="share-section">')).replace(/<[^>]+>/g, ' ');
console.log(`written ${SLUG}.html (ar) — ${NQ} questions, article words: ${text.split(/\s+/).filter(Boolean).length}`);
