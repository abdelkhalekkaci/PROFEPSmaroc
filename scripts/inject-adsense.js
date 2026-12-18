/**
 * inject-adsense.js
 * Injecte le code AdSense dans le <head> de toutes les pages HTML publiques.
 * Publisher ID : ca-pub-8253776880916865
 */
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'public');
const PUBLISHER_ID = 'ca-pub-8253776880916865';

// Code AdSense à injecter dans le <head> avec ancre mobile compacte en bas d'écran
const ADSENSE_SCRIPT = `    <!-- Google AdSense -->
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUBLISHER_ID}"
         data-overlays="collapsed-bottom" crossorigin="anonymous"></script>`;

// Fichiers à ignorer (pas de contenu éditorial ou pages de vente eBook)
const SKIP_FILES = [
    'google9e56188ccdfea7e9.html',
    '404.html',
    'ebook.html',
    'ebook-athletisme-performance.html',
    'ebook-basketball-performance.html',
    'ebook-football-performance.html',
    'ebook-handball-performance.html',
    'ebook-volleyball-performance.html',
    'espace-membre-ebook.html',
];

const files = fs.readdirSync(dir).filter(f =>
    f.endsWith('.html') && !SKIP_FILES.includes(f)
);

let updated = 0, upgraded = 0, skipped = 0, alreadyDone = 0;

const ADSENSE_TAG_RX = /<script\b([^>]*src=["']https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=[^"']+["'][^>]*)>/gi;

files.forEach(file => {
    const fp = path.join(dir, file);
    let content = fs.readFileSync(fp, 'utf8');

    // Si déjà présent : vérifier et ajouter data-overlays="collapsed-bottom" si absent
    if (content.includes('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js')) {
        let changed = false;
        const next = content.replace(ADSENSE_TAG_RX, (full, attrs) => {
            if (/data-overlays\s*=/.test(attrs)) return full;
            changed = true;
            if (/crossorigin=/i.test(attrs)) {
                return `<script${attrs.replace(/(\s+crossorigin=)/i, ' data-overlays="collapsed-bottom"$1')}>`;
            }
            return `<script${attrs} data-overlays="collapsed-bottom">`;
        });
        if (changed) {
            fs.writeFileSync(fp, next);
            upgraded++;
        } else {
            alreadyDone++;
        }
        return;
    }

    // Injecter juste avant </head>
    if (!content.includes('</head>')) {
        skipped++;
        console.log('SKIP (no </head>):', file);
        return;
    }

    content = content.replace('</head>', ADSENSE_SCRIPT + '\n</head>');
    fs.writeFileSync(fp, content);
    updated++;
});

console.log(`\nAdSense injecté : ${updated} | Mis à jour (collapsed-bottom) : ${upgraded} | Déjà conforme : ${alreadyDone} | Ignoré : ${skipped}`);
