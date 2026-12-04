import 'dotenv/config';
import crypto from 'crypto';
import express, { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { buildEbookPdfBuffer, PdfScope } from './src/utils/ebookPdfGenerator';
import { CourtType } from './src/data/ebook/types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const require = createRequire(import.meta.url);

const FIREBASE_CONFIG = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'firebase-applet-config.json'), 'utf-8')
) as {
  projectId: string;
  apiKey: string;
  firestoreDatabaseId: string;
};

const ADMIN_EMAIL = 'kaci.abdelkhalek.95@gmail.com';
const VALID_PDF_SCOPES = new Set<PdfScope>(['sheet', 'chapter', 'book']);
const VALID_PDF_LANGS = new Set(['fr', 'ar', 'both']);
const VALID_COURTS = new Set<CourtType>([
  'handball',
  'basketball',
  'volleyball',
  'football',
  'rugby',
  'badminton',
  'gymnastique',
  'vitesse',
  'relais',
  'duree',
  'longueur',
  'hauteur',
  'poids',
  'ppg',
  'jeux',
]);
const VALID_FRONT_PAGES = new Set(['cover', 'method', 'biblio', 'toc', 'index']);
const VALID_CHAPTER_PAGES = new Set(['overview', 'grid', 'classgrid']);

async function verifyEbookPdfAccess(req: Request): Promise<boolean> {
  const configuredOwnerToken = (process.env.EBOOK_OWNER_DOWNLOAD_TOKEN || '').trim();
  const providedOwnerToken = (
    typeof req.query.token === 'string'
      ? req.query.token
      : Array.isArray(req.headers['x-ebook-owner-token'])
      ? req.headers['x-ebook-owner-token'][0]
      : req.headers['x-ebook-owner-token'] || ''
  )
    .toString()
    .trim();

  if (configuredOwnerToken.length >= 32 && providedOwnerToken.length === configuredOwnerToken.length) {
    try {
      if (
        crypto.timingSafeEqual(
          Buffer.from(configuredOwnerToken, 'utf8'),
          Buffer.from(providedOwnerToken, 'utf8')
        )
      ) {
        return true;
      }
    } catch {
      // continue to standard auth checks
    }
  }

  const authHeader = (req.headers.authorization || '').trim();
  if (authHeader.startsWith('Bearer ')) {
    const idToken = authHeader.slice(7).trim();
    if (idToken.length > 20 && idToken.length < 8192) {
      try {
        const lookupRes = await fetch(
          `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ idToken }),
          }
        );
        if (lookupRes.ok) {
          const lookupData = (await lookupRes.json()) as {
            users?: Array<{ localId?: string; email?: string; emailVerified?: boolean }>;
          };
          const user = lookupData.users?.[0];
          if (user?.email === ADMIN_EMAIL && user.emailVerified === true) {
            return true;
          }
          if (user?.localId) {
            const adminDocRes = await fetch(
              `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(FIREBASE_CONFIG.projectId)}/databases/${encodeURIComponent(FIREBASE_CONFIG.firestoreDatabaseId)}/documents/admins/${encodeURIComponent(user.localId)}`,
              {
                method: 'GET',
                headers: { Authorization: `Bearer ${idToken}` },
              }
            );
            if (adminDocRes.ok) return true;
          }
        }
      } catch {
        // continue to code check
      }
    }
  }

  const rawCodeHeader = req.headers['x-ebook-code'];
  const rawCodeQuery = typeof req.query.code === 'string' ? req.query.code : '';
  const rawCode = (Array.isArray(rawCodeHeader) ? rawCodeHeader[0] : rawCodeHeader) || rawCodeQuery;
  const code = String(rawCode || '').trim().toUpperCase();

  if (!code || code === 'ADMIN-PREVIEW' || !/^[A-Z0-9\-]{6,32}$/.test(code)) {
    return false;
  }

  try {
    const fsRes = await fetch(
      `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(FIREBASE_CONFIG.projectId)}/databases/${encodeURIComponent(FIREBASE_CONFIG.firestoreDatabaseId)}/documents/ebook_access_codes/${encodeURIComponent(code)}`
    );
    if (!fsRes.ok) return false;
    const fsData = (await fsRes.json()) as {
      fields?: { status?: { stringValue?: string } };
    };
    return fsData?.fields?.status?.stringValue === 'active';
  } catch {
    return false;
  }
}

const LEGACY_REDIRECT_FILES = new Set([
  'index.html',
  'article-arbitrage-volleyball.html',
  'article-gestes-arbitres-volleyball.html',
  'article-seance.html',
  'article-séance.html',
  'concours-eps-maroc.html'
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
  ['/concours-eps-maroc', '/article-concours.html'],
  ['/concours-eps-maroc.html', '/article-concours.html'],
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
    if (req.path === '/api/ebook-pdf') {
      const origin = req.headers.origin;
      const hostHeader = (req.headers['x-forwarded-host'] || req.headers.host || '')
        .toString()
        .split(',')[0]
        .trim()
        .toLowerCase();
      if (origin && hostHeader) {
        try {
          const originHost = new URL(origin).host.toLowerCase();
          if (originHost === hostHeader) {
            res.setHeader('Access-Control-Allow-Origin', origin);
            res.setHeader('Vary', 'Origin');
          } else if (req.method === 'OPTIONS') {
            res.sendStatus(403);
            return;
          }
        } catch {
          if (req.method === 'OPTIONS') {
            res.sendStatus(403);
            return;
          }
        }
      }
      res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Ebook-Code');
    } else {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    }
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

  // Génération & téléchargement PDF binaire A4 (extrait gratuit ou accès validé)
  app.get('/api/ebook-pdf', apiRateLimiter, async (req: Request, res: Response) => {
    try {
      const rawScope = (typeof req.query.scope === 'string' ? req.query.scope : 'book') as PdfScope;
      if (!VALID_PDF_SCOPES.has(rawScope)) {
        res.status(400).json({ success: false, error: 'Paramètre scope invalide.' });
        return;
      }

      const rawChapter = typeof req.query.chapterId === 'string' ? req.query.chapterId : undefined;
      if (rawChapter !== undefined && !VALID_COURTS.has(rawChapter as CourtType)) {
        res.status(400).json({ success: false, error: 'Paramètre chapterId invalide.' });
        return;
      }

      const rawFront = typeof req.query.frontPage === 'string' ? req.query.frontPage : undefined;
      if (rawFront !== undefined && !VALID_FRONT_PAGES.has(rawFront)) {
        res.status(400).json({ success: false, error: 'Paramètre frontPage invalide.' });
        return;
      }

      const rawChapPage = typeof req.query.chapterPage === 'string' ? req.query.chapterPage : undefined;
      if (rawChapPage !== undefined && !VALID_CHAPTER_PAGES.has(rawChapPage)) {
        res.status(400).json({ success: false, error: 'Paramètre chapterPage invalide.' });
        return;
      }

      const rawLang = typeof req.query.lang === 'string' ? req.query.lang : undefined;
      if (rawLang !== undefined && !VALID_PDF_LANGS.has(rawLang)) {
        res.status(400).json({ success: false, error: 'Paramètre lang invalide.' });
        return;
      }

      let sheetNum: number | undefined;
      if (typeof req.query.sheetNum === 'string') {
        const parsed = Number(req.query.sheetNum);
        if (!Number.isInteger(parsed) || parsed < 1 || parsed > 20) {
          res.status(400).json({ success: false, error: 'Paramètre sheetNum invalide (1 à 20).' });
          return;
        }
        sheetNum = parsed;
      }

      const authorized = await verifyEbookPdfAccess(req);
      if (!authorized) {
        res.status(401).json({
          success: false,
          error: 'Authentification administrateur ou code d’accès actif requis pour exporter ce PDF.',
        });
        return;
      }

      if (rawScope === 'book') {
        const exportDir = path.resolve(__dirname, 'exports');
        const staticBookPath = path.resolve(exportDir, 'Le_Grand_Guide_EPS_300_Situations.pdf');
        if (staticBookPath.startsWith(exportDir + path.sep) && fs.existsSync(staticBookPath)) {
          const fileBuf = await fs.promises.readFile(staticBookPath);
          res.setHeader('Content-Type', 'application/pdf');
          res.setHeader('Content-Disposition', 'attachment; filename="Le_Grand_Guide_EPS_300_Situations.pdf"');
          res.setHeader('Cache-Control', 'private, no-store');
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
          res.status(200).send(fileBuf);
          return;
        }
      }

      const { buffer, filename } = await buildEbookPdfBuffer({
        scope: rawScope,
        chapterId: rawChapter as CourtType | undefined,
        sheetNum,
        lang: rawLang as 'fr' | 'ar' | 'both' | undefined,
        frontPage: rawFront as 'cover' | 'method' | 'biblio' | 'toc' | 'index' | undefined,
        chapterPage: rawChapPage as 'overview' | 'grid' | 'classgrid' | undefined,
      });

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Cache-Control', 'private, no-store');
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      res.status(200).send(buffer);
    } catch (err) {
      console.error('PDF export error:', err);
      res.status(500).json({ success: false, error: 'Erreur lors de la génération du fichier PDF.' });
    }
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

  // Servir les fichiers statiques de public/ directement (HTML, CSS, JS, images, PDF avec X-Robots-Tag noindex)
  app.use(express.static(path.join(__dirname, 'public'), {
    setHeaders: (res, filePath) => {
      if (/\.(png|jpg|jpeg|gif|svg|webp|ico|woff2?)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
      } else if (/\.(html|css|js)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      } else if (/\.pdf$/i.test(filePath)) {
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

