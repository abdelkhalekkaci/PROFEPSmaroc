import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const require = createRequire(import.meta.url);

const LEGACY_REDIRECT_FILES = new Set([
  'index.html',
  'alternative-gratuite-generateur-eps-maroc.html',
  'article-arbitrage-volleyball.html',
  'article-concours.html',
  'article-gestes-arbitres-volleyball.html',
  'article-oral-crmef-eps.html',
  'article-seance.html',
  'article-séance.html',
  'concours-eps-maroc.html',
  'qa-fiche-seance-eps.html',
  'qa-situation-apprentissage-eps.html'
]);

const VALID_HTML_SLUGS = new Set(
  fs.readdirSync(path.join(__dirname, 'public'))
    .filter((f) => f.endsWith('.html') && !f.startsWith('google') && !LEGACY_REDIRECT_FILES.has(f))
    .map((f) => f.slice(0, -5))
);

const LEGACY_REDIRECTS = new Map<string, string>([
  ['/index', '/'],
  ['/index.html', '/'],
  ['/article-bareme-eps-bac-maroc', '/qa-coefficient-eps-bac-maroc.html'],
  ['/article-bareme-eps-bac-maroc.html', '/qa-coefficient-eps-bac-maroc.html'],
  ['/concours', '/concours.html'],
  ['/concours-eps-maroc', '/concours.html'],
  ['/concours-eps-maroc.html', '/concours.html'],
  ['/article-concours', '/concours.html'],
  ['/article-concours.html', '/concours.html'],
  ['/article-oral-crmef-eps', '/concours.html'],
  ['/article-oral-crmef-eps.html', '/concours.html'],
  ['/alternative-gratuite-generateur-eps-maroc', '/comparatif-generateur-eps-gratuit-maroc.html'],
  ['/alternative-gratuite-generateur-eps-maroc.html', '/comparatif-generateur-eps-gratuit-maroc.html'],
  ['/qa-fiche-seance-eps', '/article-structure-seance.html'],
  ['/qa-fiche-seance-eps.html', '/article-structure-seance.html'],
  ['/qa-situation-apprentissage-eps', '/article-structure-seance.html'],
  ['/qa-situation-apprentissage-eps.html', '/article-structure-seance.html'],
  ['/article-séance', '/article-structure-seance.html'],
  ['/article-séance.html', '/article-structure-seance.html'],
  ['/article-seance', '/article-structure-seance.html'],
  ['/article-seance.html', '/article-structure-seance.html'],
  ['/article-structure-seance', '/article-structure-seance.html'],
  ['/orientations-pédagogiques-eps-2007-2009', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/orientations-pédagogiques-eps-2007-2009.html', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/orientations-pedagogiques-2007-2009', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/orientations-pedagogiques-2007-2009.html', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/orientations-pedagogiques-eps-2009', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/orientations-pedagogiques-eps-2009.html', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/orientations-pedagogiques-septembre-2007-et-2009', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/orientations-pedagogiques-septembre-2007-et-2009.html', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/bibliothèque-numérique-eps', '/bibliotheque-numerique-eps.html'],
  ['/bibliothèque-numérique-eps.html', '/bibliotheque-numerique-eps.html'],
  ['/article-cours', '/bibliotheque-numerique-eps.html'],
  ['/article-cours.html', '/bibliotheque-numerique-eps.html'],
  ['/article-arbitrage-volleyball', '/reglement-volleyball-fivb-gestes-arbitrage-eps.html'],
  ['/article-arbitrage-volleyball.html', '/reglement-volleyball-fivb-gestes-arbitrage-eps.html'],
  ['/article-gestes-arbitres-volleyball', '/reglement-volleyball-fivb-gestes-arbitrage-eps.html'],
  ['/article-gestes-arbitres-volleyball.html', '/reglement-volleyball-fivb-gestes-arbitrage-eps.html'],
  ['/volleyball-eps-reglement-cycles-2bac', '/reglement-volleyball-fivb-gestes-arbitrage-eps.html'],
  ['/volleyball-eps-reglement-cycles-2bac.html', '/reglement-volleyball-fivb-gestes-arbitrage-eps.html']
]);

const TOOL_QUERY_PARAMS = new Set(['aps', 'tab', 'niveau', 'level', 'vma', 'type', 'sexe', 'mode']);
const TRACKING_QUERY_PARAMS = new Set([
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id',
  'fbclid', 'gclid', 'srsltid', 'mc_cid', 'mc_eid', '_gl'
]);

// Rate-limiter léger en mémoire pour protéger les endpoints /api/generer-* (30 req / min / IP)
const rateLimitMap = new Map<string, { count: number; start: number }>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 30;

function apiRateLimiter(req: Request, res: Response, next: NextFunction) {
  const now = Date.now();
  const forwarded = req.headers['x-forwarded-for'];
  const clientIp = (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : req.socket?.remoteAddress) || 'unknown';

  if (rateLimitMap.size > 2000) {
    for (const [ip, entry] of rateLimitMap.entries()) {
      if (now - entry.start > RATE_LIMIT_WINDOW_MS) rateLimitMap.delete(ip);
    }
  }

  const entry = rateLimitMap.get(clientIp);
  if (!entry || now - entry.start > RATE_LIMIT_WINDOW_MS) {
    rateLimitMap.set(clientIp, { count: 1, start: now });
    next();
    return;
  }

  entry.count += 1;
  if (entry.count > RATE_LIMIT_MAX) {
    res.setHeader('Retry-After', '60');
    res.status(429).json({
      success: false,
      error: 'Trop de requêtes simultanées. Veuillez patienter quelques secondes avant de relancer la génération.'
    });
    return;
  }
  next();
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware - CORS & Security Headers
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
      return;
    }
    next();
  });

  // Body parser sécurisé (limite 64kb)
  app.use(express.json({ limit: '64kb' }));
  app.use(express.urlencoded({ extended: true, limit: '64kb' }));

  // Redirection automatique des domaines VMA, URLs sans .html, URLs dupliquées et paramètres outils (301)
  app.use((req: Request, res: Response, next: NextFunction) => {
    const host = (req.headers.host || '').toLowerCase();
    if (host.includes('vmacalculateur.com') || host.includes('mascalculator.com')) {
      res.redirect(301, 'https://profeps.ma/calculateur-vma.html');
      return;
    }

    const rawPath = req.path;
    if (rawPath.startsWith('/api/')) {
      next();
      return;
    }

    let decodedPath = rawPath;
    try {
      decodedPath = decodeURIComponent(rawPath);
    } catch (_e) {}

    const normalizedRaw = rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;
    const normalizedDecoded = decodedPath.length > 1 && decodedPath.endsWith('/') ? decodedPath.slice(0, -1) : decodedPath;

    let canonicalPath = LEGACY_REDIRECTS.get(normalizedRaw) || LEGACY_REDIRECTS.get(normalizedDecoded) || normalizedRaw;
    if (canonicalPath === normalizedRaw && !canonicalPath.includes('.') && canonicalPath.length > 1 && !canonicalPath.slice(1).includes('/')) {
      const slug = canonicalPath.slice(1);
      if (VALID_HTML_SLUGS.has(slug)) {
        canonicalPath = `/${slug}.html`;
      }
    }

    const qIdx = req.originalUrl.indexOf('?');
    const origSearch = qIdx >= 0 ? req.originalUrl.slice(qIdx) : '';
    let nextSearch = origSearch;
    let hashFragment = '';

    if ((canonicalPath === '/' || canonicalPath.endsWith('.html')) && origSearch) {
      const sp = new URLSearchParams(origSearch.slice(1));
      const rem = new URLSearchParams();
      const hashParts: string[] = [];
      let modifiedQuery = false;

      for (const [k, v] of sp.entries()) {
        const lk = k.toLowerCase();
        if (TOOL_QUERY_PARAMS.has(lk)) {
          hashParts.push(`${encodeURIComponent(lk)}=${encodeURIComponent(v)}`);
          modifiedQuery = true;
        } else if (TRACKING_QUERY_PARAMS.has(lk)) {
          modifiedQuery = true;
        } else {
          rem.append(k, v);
        }
      }

      if (modifiedQuery) {
        const remStr = rem.toString();
        nextSearch = remStr ? `?${remStr}` : '';
        if (hashParts.length > 0) {
          hashFragment = `#${hashParts.join('&')}`;
        }
      }
    }

    if (canonicalPath !== rawPath || nextSearch !== origSearch || hashFragment !== '') {
      res.redirect(301, `${canonicalPath}${nextSearch}${hashFragment}`);
      return;
    }
    next();
  });

  // Servir explicitement les images avec Cache-Control
  app.use('/images', express.static(path.join(__dirname, 'public', 'images'), {
    maxAge: '7d',
    setHeaders: (res) => {
      res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
    }
  }));

  // Endpoint de santé
  app.get('/api/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok', service: 'ProfEPS.ma', version: '2.0.0' });
  });

  // Routes API
  try {
    const genererFiche = require('./api/generer-fiche.js');
    const genererGrille = require('./api/generer-grille.js');
    const genererProjet = require('./api/generer-projet.js');
    const genererProjetComplet = require('./api/generer-projet-complet.js');
    const feedbackHandler = require('./api/feedback.js');

    app.post('/api/generer-fiche', apiRateLimiter, genererFiche);
    app.post('/api/generer-grille', apiRateLimiter, genererGrille);
    app.post('/api/generer-projet', apiRateLimiter, genererProjet);
    app.post('/api/generer-projet-complet', apiRateLimiter, genererProjetComplet);

    app.get('/api/feedback', apiRateLimiter, feedbackHandler);
    app.post('/api/feedback', apiRateLimiter, feedbackHandler);
    app.get('/api/testimonials', apiRateLimiter, feedbackHandler);
    app.post('/api/testimonials', apiRateLimiter, feedbackHandler);
    app.get('/api/comments', apiRateLimiter, feedbackHandler);
    app.post('/api/comments', apiRateLimiter, feedbackHandler);
  } catch (err) {
    console.warn('Note: API routes could not be loaded via CJS bridge:', err);
  }

  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ success: false, error: 'Point de terminaison API introuvable' });
  });

  // Bloquer l'accès direct public aux fichiers protégés (uniquement servis via /api/ebook-pdf)
  app.use('/_protected', (_req: Request, res: Response) => {
    res.status(403).json({ success: false, error: 'Accès interdit.' });
  });

  // Servir les fichiers statiques de public/ directement (HTML, CSS, JS, images, PDF avec protection des ebooks payants et indexation de l'extrait gratuit)
  app.use(express.static(path.join(__dirname, 'public'), {
    setHeaders: (res, filePath) => {
      const normalizedFilePath = filePath.replace(/\\/g, '/');
      if (/\/assets\/aistudio\//i.test(normalizedFilePath)) {
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        res.setHeader('Cache-Control', 'private, no-store');
      } else if (/\/extraits\/football-performance-ebook-entrainement-extrait\.pdf$/i.test(normalizedFilePath)) {
        res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
        res.setHeader('Link', '<https://profeps.ma/ebook-football-performance.html>; rel="canonical"');
      } else if (/\/extraits\/handball-performance-ebook-entrainement-extrait\.pdf$/i.test(normalizedFilePath)) {
        res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
        res.setHeader('Link', '<https://profeps.ma/ebook-handball-performance.html>; rel="canonical"');
      } else if (/\/extraits\/basketball-performance-ebook-entrainement-extrait\.pdf$/i.test(normalizedFilePath)) {
        res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
        res.setHeader('Link', '<https://profeps.ma/ebook-basketball-performance.html>; rel="canonical"');
      } else if (/\.(png|jpg|jpeg|gif|svg|webp|ico|woff2?)$/i.test(normalizedFilePath)) {
        res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
      } else if (/\.(html|css|js)$/i.test(normalizedFilePath)) {
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      } else if (/\.pdf$/i.test(normalizedFilePath)) {
        res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
        res.setHeader('X-Robots-Tag', 'noindex, follow');
      }
    }
  }));

  app.get('/', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  });

  // Démarrer l'écoute immédiatement sur le port 3000 pour répondre instantanément au contrôle de santé
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Serveur ProfEPS démarré sur http://0.0.0.0:${PORT}`);
  });

  // En développement, monter les middlewares Vite en arrière-plan sans bloquer le port 3000
  let viteServer: Awaited<ReturnType<typeof import('vite')['createServer']>> | null = null;
  if (process.env.NODE_ENV !== 'production') {
    try {
      const { createServer: createViteServer } = await import('vite');
      viteServer = await createViteServer({
        configFile: path.resolve(__dirname, 'vite.config.ts'),
        server: { middlewareMode: true, hmr: false, watch: null },
        appType: 'custom',
      });
      app.use(viteServer.middlewares);
    } catch (viteErr) {
      console.warn('Vite middleware skipped:', viteErr);
    }
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
  }

  app.get(['/ebook', '/ebook.html', '/ebook/*'], async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.setHeader('Cache-Control', 'no-store');
      if (process.env.NODE_ENV !== 'production' && viteServer) {
        const templatePath = path.join(__dirname, 'ebook.html');
        const template = fs.readFileSync(templatePath, 'utf-8');
        const html = await viteServer.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
        return;
      }
      const distEbookPath = path.join(__dirname, 'dist', 'ebook.html');
      if (fs.existsSync(distEbookPath)) {
        res.sendFile(distEbookPath);
        return;
      }
      res.sendFile(path.join(__dirname, 'ebook.html'));
    } catch (err) {
      next(err);
    }
  });

  app.get('*', (_req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});

