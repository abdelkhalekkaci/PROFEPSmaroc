/**
 * adsense-manual-units.cjs — places the 3 manual AdSense units on reading pages.
 * User request 2026-12-24: maximise revenue without disturbing navigation (mobile first).
 *
 *  - ProfEPS_Article_Intro_Display (7384172436): after the introduction (>= 220 words after the H1,
 *    so never on the first phone screen).
 *  - ProfEPS_Article_Milieu_InArticle (8513100470): middle of long pages only (>= 1200 words).
 *  - ProfEPS_Fin_Multiplex (1237245689): before the site footer.
 *
 * Safe spots only: just before an <h2> or a <section> whose previous sibling is a closed block,
 * never inside a card, grid/flex row, list, table, form, link, button, <details>, nav, aside, FAQ,
 * hero, CTA or template. Space is reserved (no layout jump); an unfilled unit is hidden.
 *
 * Idempotent: previous blocks (PEPS_AD markers) are removed first, then re-placed.
 * Pages in adsense-no-ads-pages.cjs, pages without the AdSense tag and tool pages are skipped
 * (and cleaned if they had blocks).
 *   node scripts/adsense-manual-units.cjs            -> apply
 *   node scripts/adsense-manual-units.cjs --dry      -> report only
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PUB = path.join(ROOT, 'public');
const DRY = process.argv.includes('--dry');
const CLIENT = 'ca-pub-8253776880916865';
const NO_ADS = new Set(require('./adsense-no-ads-pages.cjs'));

// Interactive tools / hubs / quizzes: Auto ads only, no manual block in the middle of the UI.
const TOOL_RX = /^(index|404|contact|cgu|mentions-legales|politique-confidentialite|a-propos|chronometre|convertisseur|bande-son|minuteur|recherche|qcm|calculateur|widget|tables?-|feuille(?!s-de-match-frmss)|tirage|test-|hub|bibliotheque|ressources|textes-officiels|generateur|ebook|pack|espace-membre|google)/i;

const UNITS = {
  intro: { slot: '7384172436', name: 'ProfEPS_Article_Intro_Display', attrs: 'data-ad-format="auto" data-full-width-responsive="true"', style: 'display:block' },
  mid: { slot: '8513100470', name: 'ProfEPS_Article_Milieu_InArticle', attrs: 'data-ad-layout="in-article" data-ad-format="fluid"', style: 'display:block;text-align:center' },
  end: { slot: '1237245689', name: 'ProfEPS_Fin_Multiplex', attrs: 'data-ad-format="autorelaxed"', style: 'display:block' },
};

const CSS_ID = 'peps-ad-css';
const CSS = `<style id="${CSS_ID}">
/* PEPS_AD: manual AdSense blocks (scripts/adsense-manual-units.cjs) */
.peps-ad{display:block;clear:both;width:100%;max-width:820px;margin:2.25rem auto;padding:0;box-sizing:border-box;overflow:hidden;text-align:center;grid-column:1/-1;contain:layout}
.peps-ad--end{max-width:1140px;padding:0 1.25rem;margin:2.5rem auto 2rem}
.peps-ad__label{display:block;margin:0 0 .4rem;font:600 .6875rem/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#94a3b8}
.peps-ad ins.adsbygoogle{display:block;width:100%;min-height:280px}
.peps-ad--mid ins.adsbygoogle{min-height:250px}
.peps-ad--end ins.adsbygoogle{min-height:320px}
@media (min-width:768px){.peps-ad--intro ins.adsbygoogle{min-height:200px}.peps-ad--mid ins.adsbygoogle{min-height:200px}}
.peps-ad:has(ins[data-ad-status="unfilled"]){display:none}
</style>`;

const LABEL = { fr: 'Publicité', ar: 'إعلان', en: 'Advertisement' };

function block(kind, lang) {
  const u = UNITS[kind];
  return `<!-- PEPS_AD:${kind} --><div class="peps-ad peps-ad--${kind}" role="complementary" aria-label="${LABEL[lang]}">` +
    `<span class="peps-ad__label">${LABEL[lang]}</span>` +
    `<ins class="adsbygoogle" style="${u.style}" ${u.attrs} data-ad-client="${CLIENT}" data-ad-slot="${u.slot}"></ins>` +
    `<script>(adsbygoogle=window.adsbygoogle||[]).push({});</script></div><!-- /PEPS_AD:${kind} -->\n`;
}

function stripOld(html) {
  return html
    .replace(/<!-- PEPS_AD:(intro|mid|end) -->[\s\S]*?<!-- \/PEPS_AD:\1 -->\r?\n?/g, '')
    .replace(new RegExp(`\\s*<style id="${CSS_ID}">[\\s\\S]*?</style>`), '');
}

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse', 'stop', 'use']);
const RAW = new Set(['script', 'style', 'template', 'textarea', 'svg', 'noscript']);
const BAD_TAG = new Set(['details', 'summary', 'form', 'button', 'a', 'li', 'ul', 'ol', 'table', 'thead', 'tbody', 'tr', 'td', 'th', 'nav', 'aside', 'header', 'footer', 'figure', 'label', 'select', 'dialog', 'blockquote', 'p', 'span', 'h1', 'h2', 'h3', 'h4']);
const BAD_ATTR = /(grid|flex|card|hero|cta|faq|toc|sommaire|carousel|slider|swiper|tab-?panel|tabs|accordion|modal|banner|promo|ebook|sticky|fixed|chip|pill|btn|badge|a4-sheet|print|mesh|urgency|related|rel-)/i;
const BLOCK_CLOSE = /<\/(p|ul|ol|table|blockquote|figure|div|section|article|dl|pre|h3|h4)>$/i;

/** Walks the HTML; returns candidate offsets with ancestors check, and word counts. */
function analyse(html, start, endOff, h1) {
  const tagRx = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b([^>]*)>/g;
  tagRx.lastIndex = start;
  const stack = [];
  const cands = [];
  let words = 0;
  let last = start;
  let m;
  const countWords = (s) => {
    const t = s.replace(/&[a-z#0-9]+;/gi, ' ').trim();
    return t ? t.split(/\s+/).length : 0;
  };
  while ((m = tagRx.exec(html)) && m.index < endOff) {
    if (m[0].startsWith('<!--')) { last = tagRx.lastIndex; continue; }
    if (m.index > h1) words += countWords(html.slice(Math.max(last, h1), m.index));
    const closing = m[1] === '/';
    const tag = m[2].toLowerCase();
    const attrs = m[3] || '';
    if (!closing && RAW.has(tag) && !/\/\s*$/.test(attrs)) {
      const endRx = new RegExp(`</${tag}\\s*>`, 'gi');
      endRx.lastIndex = tagRx.lastIndex;
      const e = endRx.exec(html);
      if (!e) break;
      tagRx.lastIndex = endRx.lastIndex;
      last = tagRx.lastIndex;
      continue;
    }
    if (closing) {
      const i = stack.map((s) => s.tag).lastIndexOf(tag);
      if (i >= 0) stack.length = i;
    } else {
      if ((tag === 'h2' || tag === 'section') && stack.length && m.index > h1) {
        const parent = stack[stack.length - 1];
        const okChain = stack.every((s) => !BAD_TAG.has(s.tag) && !BAD_ATTR.test(s.attrs));
        const parentOk = ['main', 'article', 'section', 'div', 'body'].includes(parent.tag) &&
          !/display\s*:\s*(grid|flex|inline)|column/i.test(parent.attrs);
        const before = html.slice(Math.max(start, m.index - 400), m.index).replace(/<!--[\s\S]*?-->/g, '').trimEnd();
        const selfOk = !BAD_ATTR.test(attrs) && !/position\s*:\s*(fixed|sticky)/i.test(attrs);
        const headText = tag === 'h2' ? html.slice(tagRx.lastIndex, tagRx.lastIndex + 200) : html.slice(tagRx.lastIndex, tagRx.lastIndex + 600);
        const isFaq = /faq|questions?\s+fr[ée]quentes|الأسئلة|أسئلة|frequently/i.test(attrs + headText);
        if (okChain && parentOk && selfOk && !isFaq && BLOCK_CLOSE.test(before)) {
          cands.push({ off: m.index, words, tag });
        }
      }
      if (!VOID.has(tag) && !/\/\s*$/.test(attrs)) stack.push({ tag, attrs });
    }
    last = tagRx.lastIndex;
  }
  words += countWords(html.slice(last, endOff).replace(/<[^>]+>/g, ' '));
  return { cands, words };
}

function processFile(file) {
  const fp = path.join(PUB, file);
  const src = fs.readFileSync(fp, 'utf8');
  let html = stripOld(src);
  const report = { file, status: '', words: 0, placed: [] };
  const hasTag = /adsbygoogle\.js\?client=/.test(html);
  if (!hasTag || NO_ADS.has(file) || TOOL_RX.test(file)) {
    report.status = 'skip';
    if (html !== src && !DRY) fs.writeFileSync(fp, html);
    return report;
  }
  const lang = /<html[^>]*\blang=["']ar/i.test(html) ? 'ar' : /<html[^>]*\blang=["']en/i.test(html) ? 'en' : 'fr';
  const h1 = html.search(/<h1\b/i);
  const footer = html.search(/<footer\b[^>]*id=["']profeps-unified-footer/i);
  if (h1 < 0 || footer < 0 || footer < h1) { report.status = 'no-h1-or-footer'; return report; }

  const body = html.search(/<body\b/i);
  const { cands, words } = analyse(html, body < 0 ? 0 : body, footer, h1);
  report.words = words;
  const inserts = [];
  const intro = cands.find((c) => c.words >= 220 && words - c.words >= 250);
  if (intro) inserts.push({ off: intro.off, kind: 'intro' });
  if (intro && words >= 1200) {
    const target = intro.words + (words - intro.words) / 2;
    const pool = cands.filter((c) => c.words - intro.words >= 450 && words - c.words >= 350);
    pool.sort((a, b) => Math.abs(a.words - target) - Math.abs(b.words - target));
    if (pool[0]) inserts.push({ off: pool[0].off, kind: 'mid' });
  }
  if (words >= 300) inserts.push({ off: footer, kind: 'end' });

  if (!inserts.length) { report.status = 'none'; return report; }
  inserts.sort((a, b) => b.off - a.off);
  for (const ins of inserts) {
    html = html.slice(0, ins.off) + block(ins.kind, lang) + html.slice(ins.off);
    report.placed.push(ins.kind);
  }
  // CSS once, at the FIRST </head> (some pages hold "</head>" inside JS strings later on).
  html = html.replace(/<\/head>/i, `${CSS}\n</head>`);
  report.status = 'ok';
  if (html !== src && !DRY) fs.writeFileSync(fp, html);
  return report;
}

const files = fs.readdirSync(PUB).filter((f) => f.endsWith('.html'));
const rows = files.map(processFile);
const ok = rows.filter((r) => r.status === 'ok');
const tally = (k) => ok.filter((r) => r.placed.includes(k)).length;
for (const r of rows.filter((r) => r.status !== 'skip')) {
  console.log(`${r.status.padEnd(16)} ${String(r.words).padStart(6)}w  ${r.placed.reverse().join('+').padEnd(15)} ${r.file}`);
}
console.log(`\n${DRY ? '[dry] ' : ''}pages with blocks: ${ok.length} | intro ${tally('intro')} | mid ${tally('mid')} | end ${tally('end')} | skipped ${rows.filter((r) => r.status === 'skip').length}`);
