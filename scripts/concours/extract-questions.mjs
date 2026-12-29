/**
 * extract-questions.mjs — builds the question database data/qcm/questions.json from the QCM pages.
 * The pages keep their inline banks (BANK / QUESTIONS_DATA / QUESTIONS_BANK, 3 shapes); this script
 * normalises them into one schema so later steps can tag each question with the official axis (التوصيف),
 * add real past-exam questions (source.type = "annale") and generate pages from one place.
 *
 * Schema of one question:
 *   { id, bank, page, module, subject, lang, theme, reference, text, textAr, options:[{id,text,textAr}],
 *     answers:[optionId], explanation, explanationAr, difficulty, axis, source:{ type:"entrainement"|"annale", session, number } }
 * Re-runnable.  node scripts/concours/extract-questions.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const PUB = path.join(ROOT, 'public');
const OUT = path.join(ROOT, 'data/qcm/questions.json');

function grabArray(src, name) {
  const i = src.search(new RegExp(`const ${name}\\s*=\\s*\\[`));
  if (i < 0) return null;
  const j = src.indexOf('[', i);
  let d = 0, q = null, k = j;
  for (; k < src.length; k++) {
    const c = src[k];
    if (q) { if (c === '\\') { k++; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '[') d++;
    else if (c === ']') { d--; if (!d) break; }
  }
  // Our own page code: evaluate the literal (some banks are JS object literals, not strict JSON).
  return new Function(`return ${src.slice(j, k + 1)}`)();
}

function meta(file) {
  let m;
  if ((m = file.match(/^qcm-(specialite|didactique)-(.+)-maroc\.html$/))) return { module: m[1], subject: m[2] };
  if (file === 'qcm-sciences-education-crmef.html') return { module: 'sciences_education', subject: 'tronc-commun' };
  if (file === 'qcm-concours-crmef.html') return { module: 'tronc_commun', subject: 'tronc-commun' };
  if (file === 'qcm-150-questions-crmef-eps.html') return { module: 'specialite', subject: 'eps' };
  return null;
}
const isAr = s => /[\u0600-\u06FF]/.test(s || '') && !/[A-Za-zÀ-ÿ]{4,}/.test((s || '').replace(/\([^)]*\)/g, ''));
const clean = s => (s == null ? '' : String(s).trim());

const all = [];
const report = [];
for (const file of fs.readdirSync(PUB).filter(f => /^qcm-.*\.html$/.test(f)).sort()) {
  const mt = meta(file);
  if (!mt) continue;
  const src = fs.readFileSync(path.join(PUB, file), 'utf8');
  const bankBase = file.replace(/^qcm-|\.html$/g, '').replace(/-maroc$/, '');
  for (const name of ['BANK', 'QUESTIONS_DATA', 'QUESTIONS_BANK']) {
    const arr = grabArray(src, name);
    if (!arr || !arr.length) continue;
    const bank = name === 'BANK' || name === 'QUESTIONS_DATA' ? bankBase : `${bankBase}-mini`;
    arr.forEach((x, n) => {
      const text = clean(x.question ?? x.qFr);
      const textAr = clean(x.questionAr ?? x.qAr);
      const opts = (x.options || x.opts || []).map(o => ({ id: String(o.id), text: clean(o.text), ...(o.textAr ? { textAr: clean(o.textAr) } : {}) }));
      let answers = [];
      if (x.correctOptionId) answers = [x.correctOptionId, ...(x.additionalCorrectOptionIds || [])].map(String);
      else if (x.correct != null && typeof x.correct !== 'boolean') answers = [].concat(x.correct).map(String);
      else answers = (x.options || []).filter(o => o.correct).map(o => String(o.id));
      const q = {
        id: `${bank}-${String(n + 1).padStart(3, '0')}`,
        bank, page: file, module: x.module || mt.module, subject: x.subject || mt.subject,
        lang: textAr && text ? 'fr+ar' : isAr(text) ? 'ar' : 'fr',
        theme: clean(x.theme || x.domain), reference: clean(x.reference || x.officialReference),
        text, ...(textAr ? { textAr } : {}), options: opts, answers,
        explanation: clean(x.explanation ?? x.exp), ...(x.explanationAr || x.expAr ? { explanationAr: clean(x.explanationAr ?? x.expAr) } : {}),
        difficulty: x.difficulty || null, axis: null, source: { type: 'entrainement' }
      };
      all.push(q);
    });
    report.push(`${file} ${name}: ${arr.length}`);
  }
}

// real exam questions retyped in data/annales/*.json (source of truth: the annale file)
const ANN = path.join(ROOT, 'data/annales');
for (const f of fs.readdirSync(ANN).filter(f => f.endsWith('.json')).sort()) {
  const a = JSON.parse(fs.readFileSync(path.join(ANN, f), 'utf8'));
  if (a.sansCorrige) continue; // no answers to extract
  const subject = /physique et sportive/i.test(a.specialite) ? 'eps' : a.subject || a.serie || a.specialite;
  const module = a.module || (/didactique/i.test(a.epreuve) ? 'didactique' : /spécialité/i.test(a.epreuve) ? 'specialite' : 'tronc_commun');
  for (const x of a.questions) all.push({
    id: `annale-${a.id}-${String(x.n).padStart(2, '0')}`,
    bank: `annale-${a.id}`, page: `${a.slug}.html`, module, subject, lang: a.lang || 'fr', metier: a.metier || 'enseignement', theme: '', reference: '',
    text: x.text, options: Object.entries(x.options).map(([id, text]) => ({ id, text })), answers: [x.answer],
    explanation: x.explanation, difficulty: null, axis: null,
    source: { type: 'annale', session: a.session, annale: a.id, number: x.n, sessionLabel: a.sessionLabel, confidence: x.confidence }
  });
  report.push(`data/annales/${f}: ${a.questions.length}`);
}

// checks
const problems = all.filter(q => !q.text || q.options.length < 2 || !q.answers.length || q.answers.some(a => !q.options.find(o => o.id === a)));
const seen = new Map(); let dups = 0;
for (const q of all) { const k = q.text.toLowerCase().replace(/\s+/g, ' '); if (seen.has(k)) dups++; else seen.set(k, q.id); }
const byModule = {};
for (const q of all) byModule[q.module] = (byModule[q.module] || 0) + 1;

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({ _doc: 'Generated by scripts/concours/extract-questions.mjs from the qcm-*.html pages. Do not edit by hand yet: the pages are still the source.', count: all.length, questions: all }, null, 1));
console.log(report.join('\n'));
console.log(`total ${all.length} | by module ${JSON.stringify(byModule)} | duplicates ${dups} | problems ${problems.length}`);
if (problems.length) console.log('first problems:', problems.slice(0, 5).map(q => q.id).join(', '));
