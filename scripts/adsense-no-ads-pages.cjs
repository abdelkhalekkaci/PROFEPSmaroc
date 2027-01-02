/**
 * Pages that must NEVER show AdSense (user decision 2026-12-24):
 * the 3 tools (generator, VMA calculator, note calculator) and every ebook / pack sales page.
 * Shared by scripts/inject-adsense.js (skip list) and scripts/remove-adsense-no-ads-pages.cjs.
 */
module.exports = [
  'generateur.html',
  'calculateur-vma.html',
  'calculateur-note-eps-maroc.html',
  'connexion.html',
  'mon-espace.html',
  'ebook.html',
  'ebooks.html',
  'ebook-allure-juste.html',
  'ebook-athletisme-performance.html',
  'ebook-basketball-performance.html',
  'ebook-football-performance.html',
  'ebook-futsal-performance.html',
  'ebook-handball-performance.html',
  'ebook-volleyball-performance.html',
  'ebook-preparation-physique-prevention-blessures.html',
  'pack-examen-professionnel-2026.html',
  'espace-membre-ebook.html',
  'ebook-echauffement.html',
  'collection-tout-pour-enseigner-eps.html',
];
