import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

const distHtml = path.join(root, 'dist', 'espace-membre-ebook.html');
const distAssets = path.join(root, 'dist', 'assets', 'ebook');
const publicHtml = path.join(root, 'public', 'espace-membre-ebook.html');
const publicAssets = path.join(root, 'public', 'assets', 'ebook');
const legacyProtectedDir = path.join(root, 'public', '_protected');

if (!fs.existsSync(distHtml)) {
  throw new Error(`Missing built ebook member HTML at ${distHtml}`);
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

if (fs.existsSync(legacyProtectedDir)) {
  fs.rmSync(legacyProtectedDir, { recursive: true, force: true });
}

console.log('Synced dist/espace-membre-ebook.html and assets/ebook into public/ (SEO /ebook.html preserved).');
