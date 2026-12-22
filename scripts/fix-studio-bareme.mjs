// Corrige le champ « bareme » des studios de fiches (pages aps-*) avec le barème confirmé par l'auteur du site.
import fs from 'node:fs';
const B = { '1AC': [6, 8, 3, 3], '2AC': [6, 7, 4, 3], '3AC': [6, 6, 5, 3], 'TC': [6, 6, 5, 3], '1BAC': [6, 7, 4, 3], '2BAC': [7, 7, 3, 3] };
const txt = ([p, r, c, k]) => `Habiletés motrices : ${p + r} pts (Performance ${p} pts + Processus ${r} pts) · Comportement & rôles sociaux : ${c} pts · Connaissances conceptuelles : ${k} pts`;
let tot = 0;
for (const f of fs.readdirSync('public').filter((x) => /^aps-.*\.html$/.test(x))) {
  let s = fs.readFileSync('public/' + f, 'utf8'); let n = 0; const miss = [];
  s = s.replace(/"([0-9A-Za-z]+)"\s*:\s*\{([^{}]*?)bareme:\s*"[^"]*"/g, (m, key, mid) => {
    const k = key.toUpperCase().replace('BAC', 'BAC');
    if (!B[k]) { miss.push(key); return m; }
    n++; return `"${key}": {${mid}bareme: "${txt(B[k])}"`;
  });
  if (n) { fs.writeFileSync('public/' + f, s); tot += n; }
  console.log(f, n, miss.length ? 'clés ignorées : ' + miss.join(',') : '');
}
console.log('total', tot);
