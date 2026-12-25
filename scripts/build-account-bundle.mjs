/**
 * build-account-bundle.mjs — bundles scripts/account/firebase-entry.mjs into public/assets/profeps-auth.js
 * (Firebase Auth + Firestore Lite, ES module, minified). Needs esbuild and firebase installed:
 *   npm i --no-save esbuild firebase@12 && node scripts/build-account-bundle.mjs
 * Or pass the folder that holds node_modules: node scripts/build-account-bundle.mjs <dir>
 */
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const modDir = process.argv[2] ? path.resolve(process.argv[2]) : ROOT;
const require = createRequire(path.join(modDir, 'package.json'));
const esbuild = require('esbuild');

const res = await esbuild.build({
  entryPoints: [path.join(ROOT, 'scripts/account/firebase-entry.mjs')],
  outfile: path.join(ROOT, 'public/assets/profeps-auth.js'),
  bundle: true, format: 'esm', minify: true, target: ['es2019'], legalComments: 'none',
  nodePaths: [path.join(modDir, 'node_modules')], metafile: true,
  banner: { js: '/* ProfEPS member space: Firebase Auth + Firestore Lite (built by scripts/build-account-bundle.mjs) */' },
});
const out = Object.entries(res.metafile.outputs)[0];
console.log(`${out[0]} ${(out[1].bytes / 1024).toFixed(1)} KB`);
