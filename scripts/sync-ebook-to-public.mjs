import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

const distHtml = path.join(root, 'dist', 'ebook.html');
const distAssets = path.join(root, 'dist', 'assets', 'ebook');
const publicHtml = path.join(root, 'public', 'ebook.html');
const publicAssets = path.join(root, 'public', 'assets', 'ebook');
const exportPdf = path.join(root, 'exports', 'Le_Grand_Guide_EPS_300_Situations.pdf');
const protectedPdf = path.join(root, 'public', '_protected', 'Le_Grand_Guide_EPS_300_Situations.pdf');

if (!fs.existsSync(distHtml)) {
  throw new Error(`Missing built ebook HTML at ${distHtml}`);
}

fs.copyFileSync(distHtml, publicHtml);

if (fs.existsSync(publicAssets)) {
  fs.rmSync(publicAssets, { recursive: true, force: true });
}
fs.mkdirSync(publicAssets, { recursive: true });

if (fs.existsSync(distAssets)) {
  for (const entry of fs.readdirSync(distAssets)) {
    fs.copyFileSync(path.join(distAssets, entry), path.join(publicAssets, entry));
  }
}

if (fs.existsSync(exportPdf)) {
  fs.mkdirSync(path.dirname(protectedPdf), { recursive: true });
  fs.copyFileSync(exportPdf, protectedPdf);
}

console.log('Synced dist/ebook.html, assets/ebook, and _protected master PDF into public/.');
