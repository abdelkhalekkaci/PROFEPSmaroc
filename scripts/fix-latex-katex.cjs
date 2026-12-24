/**
 * fix-latex-katex.cjs — formulas written in LaTeX showed as raw code (2026-12-24).
 *  1. Repairs LaTeX damaged by string escaping in old generators
 *     (\t -> TAB: "\text" became TAB+"ext", "\times" TAB+"imes", "\theta" TAB+"heta";
 *      \f -> form feed: "\frac" became FF+"rac"; \b -> backspace: "\beta";
 *      unknown escapes dropped the backslash: "mathbf{", "cdot", "sqrt{", ...).
 *  2. Loads KaTeX + auto-render (CDN, deferred) on pages whose visible text has $...$ math,
 *     also re-rendering when quiz questions are shown (MutationObserver).
 * Only visible text is touched (never <script>, <style>, comments, tags or attributes).
 * Idempotent (marker KATEX_AUTO).
 *   node scripts/fix-latex-katex.cjs          apply
 *   node scripts/fix-latex-katex.cjs --list   print the math segments found, change nothing
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PUB = path.join(ROOT, 'public');
const LIST = process.argv.includes('--list');

const KATEX_VER = '0.16.11';
const KATEX_HEAD = `<!-- KATEX_AUTO: formulas (scripts/fix-latex-katex.cjs) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@${KATEX_VER}/dist/katex.min.css" crossorigin="anonymous">
<script defer src="https://cdn.jsdelivr.net/npm/katex@${KATEX_VER}/dist/katex.min.js" crossorigin="anonymous"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@${KATEX_VER}/dist/contrib/auto-render.min.js" crossorigin="anonymous"></script>
<script>
document.addEventListener('DOMContentLoaded',function(){
  if(typeof renderMathInElement!=='function')return;
  var opts={delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},{left:'\\\\(',right:'\\\\)',display:false}],
    throwOnError:false,ignoredTags:['script','noscript','style','textarea','pre','code','option','input','select'],ignoredClasses:['peps-ad','no-katex']};
  function fit(){var ks=document.querySelectorAll('.katex:not(.katex-display .katex)');for(var i=0;i<ks.length;i++){var k=ks[i],p=k.parentElement;while(p&&p!==document.body&&/^inline/.test(getComputedStyle(p).display))p=p.parentElement;if(!p)continue;var cs=getComputedStyle(p),avail=p.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);k.classList.remove('katex-wide');if(k.getBoundingClientRect().width>avail+1)k.classList.add('katex-wide');}}
  var busy=false;function run(){if(busy)return;busy=true;try{renderMathInElement(document.body,opts);fit();}catch(e){}busy=false;}
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(fit,150);},{passive:true});
  run();
  var t;new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){if(ms[i].target.closest&&ms[i].target.closest('.katex'))continue;clearTimeout(t);t=setTimeout(run,120);return;}})
    .observe(document.body,{childList:true,subtree:true,characterData:true});
});
</script>
<style>.katex{font-size:1.05em;position:relative}.katex-display{overflow-x:auto;overflow-y:hidden;padding:.25rem 0}.katex.katex-wide{display:block;max-width:100%;overflow-x:auto;overflow-y:hidden;padding:.2rem 0;-webkit-overflow-scrolling:touch}</style>
<!-- /KATEX_AUTO -->`;

// Commands whose backslash was dropped (unknown JS/Python escape) — restored inside math only.
const BARE = ['mathbf', 'mathrm', 'mathit', 'operatorname', 'sqrt', 'cdot', 'cdots', 'ldots', 'approx', 'Delta', 'delta', 'alpha',
  'lambda', 'sigma', 'omega', 'Omega', 'pi', 'mu', 'rho', 'phi', 'gamma', 'varepsilon', 'epsilon', 'leq', 'geq', 'neq', 'infty', 'pm', 'quad',
  'qquad', 'times', 'text', 'frac', 'dfrac', 'left', 'right', 'rightarrow', 'leftarrow', 'Rightarrow', 'Leftrightarrow', 'longrightarrow',
  'vec', 'overline', 'underline', 'sum', 'int', 'lim', 'log', 'ln', 'sin', 'cos', 'tan', 'exp', 'degree', 'circ', 'equiv', 'propto'];
const BARE_RX = new RegExp(`(?<![\\\\A-Za-z])(${BARE.join('|')})(?![A-Za-z])`, 'g');

function repairMath(m) {
  let s = m
    .replace(/\t(ext|imes|heta|au|o|riangle|ilde|frac)/g, '\\t$1')
    .replace(/\f(rac)/g, '\\f$1')
    .replace(/\x08(eta|ar|egin|oxed)/g, '\\b$1')
    .replace(/\v(ec|arepsilon|arphi)/g, '\\v$1')
    .replace(/\x07(lpha|pprox)/g, '\\a$1');
  // inside math only: bare command names (not already escaped)
  s = s.replace(BARE_RX, (w, name, off, str) => {
    // keep "text" inside \text{...} words like "context": guarded by lookbehind; skip when followed by letters (lookahead)
    return '\\' + name;
  });
  // French decimal comma: no extra space in KaTeX (20,55 -> 20{,}55)
  s = s.replace(/(\d),(?=\d)/g, '$1{,}');
  // KaTeX treats % as a comment: escape it
  s = s.replace(/(?<!\\)%/g, '\\%');
  return s;
}

// Formulas written in LaTeX without $ delimiters: rewritten as readable text.
const MANUAL = [
  ['D ≈ \\frac{v₀^2 \\sin(2\\theta)}{g}', 'D ≈ v₀² × sin(2θ) / g'],
  ['(\\frac{1}{2} m v₀^2 = F × L)', '(½ m v₀² = F × L)'],
  ['MAS (km/h) = frac{VO<sub>2</sub>max (ml/kg/min) × 60}{Running Economy C<sub>r</sub> (ml/kg/km)}',
    'MAS (km/h) = (VO<sub>2</sub>max (ml/kg/min) × 60) ÷ Running Economy C<sub>r</sub> (ml/kg/km)'],
];

// Outside math: damaged commands in plain sentences.
function repairPlain(t) {
  return t
    .replace(/(?:\t|\\t|(?<![A-Za-z\\]))ext\{([^{}]*)\}/g, (w, x) => x.trim())
    .replace(/\times\b/g, '×')
    .replace(/\x07pprox\b/g, '≈')
    .replace(/₀\^2/g, '₀²')
    .replace(/\theta\b/g, 'θ').replace(/\tau\b/g, 'τ').replace(/\x08eta\b/g, 'β').replace(/[\f\x07\x08\v]/g, '');
}

const MATH_RX = /\$\$([\s\S]{1,600}?)\$\$|\$([^$\n]{1,300}?)\$/g;

function looksLikeMath(inner) {
  return /[\\^_=+\-*/<>{}()]|&lt;|&gt;|\d|^[A-Za-z]{1,3}$|[A-Z][a-z]?_?\d/.test(inner) && !/^\s|\s$/.test(inner.replace(/\\,/g, ''));
}

const segments = [];
function processText(text, file) {
  let changed = false;
  let mathCount = 0;
  const out = text.replace(MATH_RX, (full, disp, inl) => {
    const inner = disp !== undefined ? disp : inl;
    const fixed = repairMath(inner);
    if (!looksLikeMath(fixed)) return full;
    mathCount++;
    const rebuilt = disp !== undefined ? `$$${fixed}$$` : `$${fixed}$`;
    if (LIST) segments.push(`${file}\t${rebuilt.replace(/\s+/g, ' ').slice(0, 160)}`);
    if (rebuilt !== full) changed = true;
    return rebuilt;
  });
  // plain text outside math segments
  let res = '';
  let last = 0;
  let mm;
  MATH_RX.lastIndex = 0;
  while ((mm = MATH_RX.exec(out))) {
    res += repairPlain(out.slice(last, mm.index)) + mm[0];
    last = MATH_RX.lastIndex;
  }
  res += repairPlain(out.slice(last));
  if (res !== out) changed = true;
  return { text: res, changed, mathCount };
}

function processFile(fp) {
  const src = fs.readFileSync(fp, 'utf8');
  let html = src.replace(/<!-- KATEX_AUTO:[\s\S]*?<!-- \/KATEX_AUTO -->\r?\n?/g, '');
  for (const [from, to] of MANUAL) html = html.split(from).join(to);
  const file = path.basename(fp);
  // split into tokens: raw blocks (script/style/textarea/comments), tags, text
  const TOKEN = /<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<textarea\b[\s\S]*?<\/textarea>|<!--[\s\S]*?-->|<[^>]+>/gi;
  let out = '';
  let last = 0;
  let m;
  let math = 0;
  let inBody = false;
  while ((m = TOKEN.exec(html))) {
    const text = html.slice(last, m.index);
    if (inBody && text) {
      const r = processText(text, file);
      out += r.text;
      math += r.mathCount;
    } else out += text;
    out += m[0];
    if (/^<body\b/i.test(m[0])) inBody = true;
    last = TOKEN.lastIndex;
  }
  out += html.slice(last);
  if (math > 0) out = out.replace(/<\/head>/i, () => `${KATEX_HEAD}\n</head>`);
  if (!LIST && out !== src) fs.writeFileSync(fp, out);
  return { file, math, changed: out !== src };
}

const files = fs.readdirSync(PUB).filter((f) => f.endsWith('.html')).map((f) => path.join(PUB, f));
const res = files.map(processFile);
if (LIST) console.log(segments.join('\n'));
const withMath = res.filter((r) => r.math > 0);
console.error(`${LIST ? '[list] ' : ''}pages with math: ${withMath.length} | changed: ${res.filter((r) => r.changed).length} | segments: ${withMath.reduce((a, r) => a + r.math, 0)}`);
