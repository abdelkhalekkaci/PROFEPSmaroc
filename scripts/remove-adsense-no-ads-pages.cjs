/**
 * Removes the AdSense tag (and any ad unit) from the pages listed in adsense-no-ads-pages.cjs.
 * Idempotent. Run: node scripts/remove-adsense-no-ads-pages.cjs
 * Also covers new ebook-*.html / pack-*.html pages automatically.
 */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const LIST = require('./adsense-no-ads-pages.cjs');

const TAG_RX = /[ \t]*(?:<!--\s*Google AdSense\s*-->\s*)?<script\b[^>]*adsbygoogle\.js[^>]*>\s*<\/script>[ \t]*\r?\n?/gi;
const UNIT_RX = /[ \t]*<ins\b[^>]*class=["'][^"']*adsbygoogle[^>]*>[\s\S]*?<\/ins>\s*(?:<script>\s*\(adsbygoogle\s*=\s*window\.adsbygoogle\s*\|\|\s*\[\]\)\.push\(\{\}\);?\s*<\/script>)?[ \t]*\r?\n?/gi;

// manual blocks from adsense-manual-units.cjs (wrapper + label) and their CSS
const BLOCK_RX = /[ \t]*<!-- PEPS_AD:(\w+) -->[\s\S]*?<!-- \/PEPS_AD:\1 -->[ \t]*\r?\n?/g;
const CSS_RX = /[ \t]*<style id="peps-ad-css">[\s\S]*?<\/style>[ \t]*\r?\n?/g;

const pub = path.join(root, 'public');
const names = new Set(LIST);
for (const f of fs.readdirSync(pub)) if (/^(ebook|pack)[\w-]*\.html$/.test(f)) names.add(f);

const targets = [];
for (const n of names) for (const d of [root, pub]) {
  const fp = path.join(d, n);
  if (fs.existsSync(fp)) targets.push(fp);
}

let changed = 0;
for (const fp of targets) {
  const src = fs.readFileSync(fp, 'utf8');
  const out = src.replace(BLOCK_RX, '').replace(CSS_RX, '').replace(TAG_RX, '').replace(UNIT_RX, '');
  if (/adsbygoogle/i.test(out)) console.warn('WARN still mentions adsbygoogle:', path.relative(root, fp));
  if (out !== src) { fs.writeFileSync(fp, out); changed++; console.log('cleaned', path.relative(root, fp)); }
}
console.log(`done: ${changed} changed / ${targets.length} checked`);
