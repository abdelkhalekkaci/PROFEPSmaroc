/**
 * build-annale-pdf.mjs — turns data/annales/<id>.json into public/pdf/annales/<id>.pdf
 * Part 1 = the subject retyped (questions + choices), part 2 = the ProfEPS answer key with explanations.
 * Every page carries the ProfEPS logo and name in the header and profeps.ma in the footer (branding that
 * never covers the content: it sits in the page margins).
 *
 * Needs puppeteer-core and a Chromium browser (Edge):
 *   NODE_PATH=<dir with puppeteer-core> node scripts/concours/build-annale-pdf.mjs <id> [browserPath]
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer-core');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const id = process.argv[2];
const browserPath = process.argv[3] || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
if (!id) throw new Error('usage: build-annale-pdf.mjs <id>');
const A = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/annales', `${id}.json`), 'utf8'));
const logo = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, 'public/favicon.svg')).toString('base64');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const AR = A.lang === 'ar'; // Arabic (RTL) annale: examen professionnel
const BLANK = A.sansCorrige === true; // subject only: no key, no explanations
const T = AR ? { sure: 'إجابة مؤكدة', probable: 'إجابة مرجحة', discutee: 'إجابة خلافية', officielle: 'إجابة رسمية', rep: 'الإجابة', corrEl: ': عناصر التصحيح', tips: 'نصائح ProfEPS:', duree: 'المدة', coef: 'المعامل', qr: 'الأسئلة', suj: 'الموضوع', org: 'الجهة', cons: 'التعليمات:', sujet: 'الموضوع',
  cOffQ: 'التصحيح: إجابات رسمية وشروح ProfEPS', cQ: 'تصحيح ProfEPS', cOffE: 'التصحيح: عناصر الإجابة الرسمية وتصميم ونماذج ProfEPS', cE: 'تصحيح ProfEPS: التصميم وسلم التنقيط والنماذج',
  head: '· مواضيع امتحانات التربية والتكوين مصححة', foot: 'رقن الموضوع وتصحيحه:', free: '· مجاني، لا يجوز بيعه', page: 'صفحة' }
  : { sure: 'Réponse sûre', probable: 'Réponse probable', discutee: 'Réponse discutée', officielle: 'Réponse officielle (CNEE)', rep: 'Réponse', corrEl: ' : éléments de correction', tips: 'Conseils ProfEPS :', duree: 'Durée', coef: 'Coefficient', qr: 'Questions retranscrites', suj: 'Sujet', org: 'Organisme', cons: 'Consignes :', sujet: 'Sujet',
  cOffQ: 'Corrigé : réponses officielles, explications ProfEPS', cQ: 'Corrigé ProfEPS', cOffE: 'Corrigé : éléments de réponse officiels, plan et exemples ProfEPS', cE: 'Corrigé ProfEPS',
  head: A.serie === 'examen-pro' ? "· Annales des examens professionnels de l'éducation, corrigées" : "· Annales des concours de l'éducation, corrigées", foot: 'Retranscription et corrigé :', free: '· Gratuit, ne peut pas être vendu', page: 'Page' };
if (BLANK) Object.assign(T, AR ? { head: '· مواضيع امتحانات التربية والتكوين', foot: 'رقن الموضوع:' } : { head: "· Annales des concours de l'éducation, sujet sans corrigé", foot: 'Retranscription :' });
const CONF = { sure: [T.sure, '#065f46', '#d1fae5'], probable: [T.probable, '#1e3a8a', '#dbeafe'], discutee: [T.discutee, '#92400e', '#fef3c7'], officielle: [T.officielle, '#065f46', '#d1fae5'] };

const img = i => `<img class="fig" alt="" src="data:image/webp;base64,${fs.readFileSync(path.join(ROOT, 'public', i.src)).toString('base64')}">`;
const qHtml = A.questions.map(q => `${(q.passage || []).length ? `<div class="ctx">${q.passage.map(p => `<p>${esc(p)}</p>`).join('')}</div>` : ''}${(q.images || []).map(img).join('')}
  <div class="q"><div class="qh"><span class="qn">Q${q.n}</span><span class="qt">${esc(q.text)}</span></div>${q.code ? `<pre>${esc(q.code)}</pre>` : ''}
  ${Object.entries(q.options).map(([k, v]) => `<div class="o"><span class="ok">${k}</span><span>${esc(v)}</span></div>`).join('')}</div>`).join('');

const keyGrid = A.questions.map(q => `<div class="kc"><b>Q${q.n}</b><span>${q.answer}</span></div>`).join('');
const cHtml = BLANK ? '' : A.questions.map(q => {
  const [lab, fg, bg] = CONF[q.confidence];
  return `<div class="c"><div class="ch"><span class="qn">Q${q.n}</span><span class="ans">${T.rep} ${q.answer}</span><span class="cf" style="color:${fg};background:${bg}">${lab}</span></div>
  <div class="ct">${esc(q.text)} <em>${esc(q.options[q.answer])}</em></div><p>${esc(q.explanation)}</p></div>`;
}).join('');
const R = A.redaction;
const RTL = R?.lang === 'ar' && !AR ? h => `<div class="rtl" lang="ar" dir="rtl">${h}</div>` : h => h; // Arabic written part inside a French paper
if (R?.lang === 'ar') T.corrEl = ': عناصر التصحيح';
const rSujet = R ? RTL(`<h2>${esc(R.titre)}</h2><div class="rs">${R.sujet.split(/\n+/).map((p, i) => i ? `<p style="font-weight:400;margin:5px 0 0">${esc(p)}</p>` : esc(p)).join('')}</div>`) : '';
const rCorr = R ? RTL(`<h2>${esc(R.titre)}${T.corrEl}</h2><p class="note">${esc(R.note)}</p>${R.plan.map(([t, pts, items]) => `<div class="c"><div class="ch"><span class="ans">${esc(t)}</span><span class="cf" style="color:#065f46;background:#d1fae5">${esc(pts)}</span></div><ul>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}${(R.extraits || []).map(([t, txt]) => `<div class="ex"><b>${esc(t)}</b>${txt.split(/\n+/).map(p => `<p>${esc(p)}</p>`).join('')}</div>`).join('')}${R.conseils ? `<p class="note"><b>${T.tips}</b> ${esc(R.conseils)}</p>` : ''}`) : '';

const html = `<!DOCTYPE html><html lang="${AR ? 'ar' : 'fr'}" dir="${AR ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>
@page{size:A4;margin:22mm 14mm 18mm}
*{box-sizing:border-box}body{font:10.5pt/1.45 "Segoe UI",Arial,sans-serif;color:#0f172a;margin:0}
.cover{border:1.5px solid #3347D6;border-radius:10px;padding:14px 16px;margin-bottom:12px}
.cover h1{font-size:15pt;margin:0 0 2px;color:#0f172a}.cover .ar{direction:rtl;text-align:right;color:#065E77;font-weight:700;margin:4px 0}
.meta{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}.meta div{background:#f5f8ff;border:1px solid #dbe3ef;border-radius:6px;padding:5px 7px;font-size:8.5pt}.meta b{display:block;font-size:10pt}
.note{font-size:8.5pt;color:#475569;margin:6px 0 0}
h2{font-size:12.5pt;color:#3347D6;border-bottom:2px solid #3347D6;padding-bottom:3px;margin:14px 0 8px}
.q{border:1px solid #cbd5e1;border-radius:6px;margin:0 0 7px;page-break-inside:avoid;overflow:hidden}
.qh{display:flex;gap:8px;background:#eef2ff;padding:5px 8px;font-weight:700}.qn{background:#0f172a;color:#fff;border-radius:4px;padding:0 6px;font-size:9pt;align-self:flex-start;white-space:nowrap}
.o{display:flex;gap:8px;padding:3px 8px;border-top:1px solid #e2e8f0;font-size:9.8pt}.ok{font-weight:800;width:14px;flex:none}
.keys{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;margin-bottom:10px}.kc{border:1px solid #cbd5e1;border-radius:5px;text-align:center;font-size:9pt;padding:2px}.kc span{display:block;font-weight:800;color:#3347D6;font-size:11pt}
.c{border-left:3px solid #3347D6;padding:4px 0 4px 9px;margin:0 0 8px;page-break-inside:avoid}.ch{display:flex;gap:8px;align-items:center}.ans{font-weight:800;color:#3347D6}
.cf{white-space:nowrap;flex:none;font-size:7.8pt;font-weight:700;border-radius:20px;padding:1px 7px}.ct{font-size:9.5pt;color:#334155;margin:3px 0}.ct em{font-style:normal;font-weight:700;color:#0f172a}.c p{margin:2px 0 0;font-size:9.6pt}
.ex{border:1px dashed #94a3b8;border-radius:6px;padding:6px 10px;margin:0 0 8px;background:#f8fafc;page-break-inside:avoid}.ex b{color:#065E77}.ex p{margin:3px 0 0;font-size:9.6pt}
.brk{page-break-before:always}
.ctx{border:1px solid #c7d2fe;border-radius:6px;background:#f5f8ff;padding:6px 10px;margin:0 0 7px;font-size:9.8pt}.ctx p{margin:3px 0}.fig{display:block;max-width:100%;max-height:95mm;margin:0 auto 7px;page-break-inside:avoid}pre{direction:ltr;text-align:left;margin:0;padding:6px 10px;background:#f1f5f9;font:9pt/1.4 Consolas,monospace;white-space:pre-wrap}
.rs{border:1px solid #cbd5e1;border-left:4px solid #3347D6;border-radius:6px;padding:8px 10px;font-weight:700;background:#f8fafc}.c ul{margin:3px 0 0;padding-left:18px;font-size:9.6pt}
.rtl{line-height:1.7}.rtl .c{border-left:0;border-right:3px solid #3347D6;padding:4px 9px 4px 0}.rtl .rs{border-left:1px solid #cbd5e1;border-right:4px solid #3347D6}.rtl .c ul{padding-left:0;padding-right:18px}
${AR ? `html[dir=rtl] .c{border-left:0;border-right:3px solid #3347D6;padding:4px 9px 4px 0}html[dir=rtl] .rs{border-left:1px solid #cbd5e1;border-right:4px solid #3347D6}html[dir=rtl] .c ul{padding-left:0;padding-right:18px}body{font-size:11pt;line-height:1.7}.cover .ar{direction:ltr;text-align:left;font-weight:600}` : ''}</style></head><body>
<div class="cover"><h1>${esc(A.concours)}</h1>
<div class="ar">${esc(AR ? (A.concoursFr || '') : A.concoursAr)}</div>
<div><b>${esc(A.epreuve)}</b> · ${esc(A.specialite)} · ${esc(A.sessionLabel)}</div>
<div class="meta"><div>${T.duree}<b>${esc(A.duree)}</b></div><div>${T.coef}<b>${A.coefficient || '—'}</b></div><div>${A.questions.length ? T.qr : T.suj}<b>${esc(A.transcription.questions)}</b></div><div>${T.org}<b>${AR ? esc(A.organismeCourt || 'وزارة التربية الوطنية') : A.organismeCourt ? esc(A.organismeCourt) : /CNEEO|orientation/i.test(A.organisme) ? 'CNEEO' : /CNEE|évaluation/i.test(A.organisme) ? 'CNEE' : 'Ministère'}</b></div></div>
<p class="note"><b>${T.cons}</b> ${esc(A.format)}</p>
<p class="note">${esc(A.transcription.note)}</p></div>
${A.questions.length ? `<h2>${T.sujet}</h2>${A.support ? `<div class="rs">${A.support.split(/\n+/).map((p, i) => i ? `<p style="font-weight:400;margin:5px 0 0">${esc(p)}</p>` : esc(p)).join('')}</div>` : ''}${qHtml}` : ''}${rSujet}
${BLANK ? `<p class="note">${esc(A.corrige.note)}</p>` : `<div class="brk"></div><h2>${A.questions.length ? (A.corrige.officiel ? T.cOffQ : T.cQ) : (A.corrige.officiel ? T.cOffE : T.cE)}</h2>
<p class="note">${esc(A.corrige.note)}</p>
${A.questions.length ? `<div class="keys">${keyGrid}</div>` : ''}${cHtml}${rCorr}`}
</body></html>`;

const DIR = AR ? 'direction:rtl;' : '';
const head = `<div style="width:100%;font:8pt 'Segoe UI',Arial,sans-serif;padding:0 14mm;display:flex;align-items:center;gap:6px;color:#0f172a;${DIR}">
<img src="${logo}" style="width:16px;height:16px"><b style="color:#3347D6">ProfEPS.ma</b><span style="color:#64748b">${T.head}</span>
<span style="margin-inline-start:auto;color:#64748b">${esc(A.specialite)} · ${esc(A.sessionLabel)}</span></div>`;
const foot = `<div style="width:100%;font:7.5pt 'Segoe UI',Arial,sans-serif;padding:0 14mm;display:flex;color:#64748b;${DIR}">
<span>${T.foot} <b style="color:#3347D6">profeps.ma</b> ${T.free}</span><span style="margin-inline-start:auto">${T.page} <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;

const out = path.join(ROOT, 'public/pdf/annales', `${id}.pdf`);
fs.mkdirSync(path.dirname(out), { recursive: true });
const b = await puppeteer.launch({ executablePath: browserPath, headless: true });
const pg = await b.newPage();
await pg.setContent(html, { waitUntil: 'load' });
await pg.pdf({ path: out, format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: head, footerTemplate: foot, margin: { top: '22mm', bottom: '18mm', left: '14mm', right: '14mm' } });
await b.close();
console.log('pdf:', out, (fs.statSync(out).size / 1024).toFixed(0) + ' KB');
