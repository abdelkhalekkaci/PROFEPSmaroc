import { PDFDocument } from 'pdf-lib';
import { isAllowedOrigin } from '../../cloudflare/adapter.js';
import firebaseConfig from '../../firebase-applet-config.json';

const ADMIN_EMAIL = 'kaci.abdelkhalek.95@gmail.com';
const VALID_PDF_SCOPES = new Set(['sample', 'sheet', 'chapter', 'book']);
const VALID_FRONT_PAGES = new Set(['cover', 'method', 'biblio', 'toc', 'index']);
const VALID_CHAPTER_PAGES = new Set(['overview', 'grid', 'classgrid']);

const CHAPTER_LIST = [
  { id: 'handball', shortCode: 'HB' },
  { id: 'basketball', shortCode: 'BB' },
  { id: 'volleyball', shortCode: 'VB' },
  { id: 'football', shortCode: 'FB' },
  { id: 'rugby', shortCode: 'RG' },
  { id: 'badminton', shortCode: 'BD' },
  { id: 'gymnastique', shortCode: 'GY' },
  { id: 'vitesse', shortCode: 'VT' },
  { id: 'relais', shortCode: 'RL' },
  { id: 'duree', shortCode: 'CD' },
  { id: 'longueur', shortCode: 'SL' },
  { id: 'hauteur', shortCode: 'SH' },
  { id: 'poids', shortCode: 'LP' },
  { id: 'ppg', shortCode: 'PP' },
  { id: 'jeux', shortCode: 'JL' },
];

const CHAPTER_INDEX_MAP = new Map(CHAPTER_LIST.map((c, idx) => [c.id, { ...c, index: idx }]));

function jsonError(status, message, origin) {
  const headers = { 'Content-Type': 'application/json; charset=utf-8' };
  if (origin && isAllowedOrigin(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Vary'] = 'Origin';
  }
  return new Response(JSON.stringify({ success: false, error: message }), { status, headers });
}

async function verifyEbookPdfAccess(request, url) {
  const authHeader = (request.headers.get('authorization') || '').trim();
  if (authHeader.startsWith('Bearer ')) {
    const idToken = authHeader.slice(7).trim();
    if (idToken.length > 20 && idToken.length < 8192) {
      try {
        const lookupRes = await fetch(
          `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseConfig.apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ idToken }),
          }
        );
        if (lookupRes.ok) {
          const lookupData = await lookupRes.json();
          const user = lookupData?.users?.[0];
          if (user?.email === ADMIN_EMAIL && user.emailVerified === true) {
            return true;
          }
          if (user?.localId) {
            const adminDocRes = await fetch(
              `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebaseConfig.projectId)}/databases/${encodeURIComponent(firebaseConfig.firestoreDatabaseId)}/documents/admins/${encodeURIComponent(user.localId)}`,
              {
                method: 'GET',
                headers: { Authorization: `Bearer ${idToken}` },
              }
            );
            if (adminDocRes.ok) return true;
          }
        }
      } catch {
        // continue to access code check
      }
    }
  }

  const rawCode =
    request.headers.get('x-ebook-code') || url.searchParams.get('code') || '';
  const code = String(rawCode).trim().toUpperCase();

  if (!code || code === 'ADMIN-PREVIEW' || !/^[A-Z0-9\-]{6,32}$/.test(code)) {
    return false;
  }

  try {
    const fsRes = await fetch(
      `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebaseConfig.projectId)}/databases/${encodeURIComponent(firebaseConfig.firestoreDatabaseId)}/documents/ebook_access_codes/${encodeURIComponent(code)}`
    );
    if (!fsRes.ok) return false;
    const fsData = await fsRes.json();
    return fsData?.fields?.status?.stringValue === 'active';
  } catch {
    return false;
  }
}

export async function onRequestOptions(context) {
  const origin = context.request.headers.get('origin');
  if (origin && !isAllowedOrigin(origin)) {
    return new Response(null, { status: 403 });
  }
  const headers = new Headers();
  if (origin) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Vary', 'Origin');
  }
  headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Ebook-Code');
  return new Response(null, { status: 204, headers });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const origin = request.headers.get('origin');

  if (origin && !isAllowedOrigin(origin)) {
    return jsonError(403, 'Origine non autorisée par la politique CORS.', null);
  }

  const scope = url.searchParams.get('scope') || 'sample';
  if (!VALID_PDF_SCOPES.has(scope)) {
    return jsonError(400, 'Paramètre scope invalide.', origin);
  }

  const chapterId = url.searchParams.get('chapterId') || undefined;
  if (chapterId !== undefined && !CHAPTER_INDEX_MAP.has(chapterId)) {
    return jsonError(400, 'Paramètre chapterId invalide.', origin);
  }

  const frontPage = url.searchParams.get('frontPage') || undefined;
  if (frontPage !== undefined && !VALID_FRONT_PAGES.has(frontPage)) {
    return jsonError(400, 'Paramètre frontPage invalide.', origin);
  }

  const chapterPage = url.searchParams.get('chapterPage') || undefined;
  if (chapterPage !== undefined && !VALID_CHAPTER_PAGES.has(chapterPage)) {
    return jsonError(400, 'Paramètre chapterPage invalide.', origin);
  }

  let sheetNum;
  const rawSheetNum = url.searchParams.get('sheetNum');
  if (rawSheetNum !== null) {
    const parsed = Number(rawSheetNum);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 20) {
      return jsonError(400, 'Paramètre sheetNum invalide (1 à 20).', origin);
    }
    sheetNum = parsed;
  }

  if (scope !== 'sample') {
    const authorized = await verifyEbookPdfAccess(request, url);
    if (!authorized) {
      return jsonError(
        401,
        'Authentification administrateur ou code d’accès actif requis pour exporter ce PDF.',
        origin
      );
    }
  }

  if (!env?.ASSETS) {
    return jsonError(500, 'Stockage ASSETS indisponible.', origin);
  }

  const masterUrl = new URL('/_protected/Le_Grand_Guide_EPS_300_Situations.pdf', url.origin);
  const masterRes = await env.ASSETS.fetch(new Request(masterUrl.toString(), { method: 'GET' }));
  if (!masterRes.ok) {
    return jsonError(500, 'Fichier PDF maître introuvable.', origin);
  }

  const masterBytes = await masterRes.arrayBuffer();

  const headers = new Headers();
  headers.set('Content-Type', 'application/pdf');
  headers.set('Cache-Control', scope === 'sample' ? 'public, max-age=3600' : 'private, no-store');
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  if (origin && isAllowedOrigin(origin)) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Vary', 'Origin');
  }

  if (scope === 'book') {
    headers.set('Content-Disposition', 'attachment; filename="Le_Grand_Guide_EPS_300_Situations.pdf"');
    return new Response(masterBytes, { status: 200, headers });
  }

  // Deterministic 0-based page indices in master 350-page PDF:
  // 0: Cover, 1: Methodology, 2: Biblio, 3: TOC,
  // 4..333: 15 * 22 pages (0: Overview, 1: Grid, 2..21: Fiches 1..20),
  // 334: Thematic Index,
  // 335..349: 15 * 1 Printable 40-Student Annex Grids
  const chapMeta = CHAPTER_INDEX_MAP.get(chapterId || 'handball');
  const chapBase = 4 + chapMeta.index * 22;
  const classGridIdx = 335 + chapMeta.index;

  let indices = [4, 5, 6];
  let filename = 'Extrait_Le_Grand_Guide_EPS_Handball.pdf';

  if (scope === 'sample') {
    indices = [4, 5, 6];
    filename = 'Extrait_Le_Grand_Guide_EPS_Handball.pdf';
  } else if (scope === 'chapter') {
    indices = [...Array.from({ length: 22 }, (_, i) => chapBase + i), classGridIdx];
    const chapOrder = String(chapMeta.index + 1).padStart(2, '0');
    filename = `Le_Grand_Guide_EPS_Chapitre_${chapOrder}_${chapMeta.shortCode}.pdf`;
  } else if (frontPage === 'cover') {
    indices = [0];
    filename = 'Le_Grand_Guide_EPS_Couverture.pdf';
  } else if (frontPage === 'method') {
    indices = [1];
    filename = 'Le_Grand_Guide_EPS_Legende.pdf';
  } else if (frontPage === 'biblio') {
    indices = [2];
    filename = 'Le_Grand_Guide_EPS_Bibliographie.pdf';
  } else if (frontPage === 'toc') {
    indices = [3];
    filename = 'Le_Grand_Guide_EPS_Sommaire.pdf';
  } else if (frontPage === 'index') {
    indices = [334];
    filename = 'Le_Grand_Guide_EPS_Index.pdf';
  } else if (chapterPage === 'overview') {
    indices = [chapBase];
    filename = `Le_Grand_Guide_EPS_${chapMeta.shortCode}_Cycle.pdf`;
  } else if (chapterPage === 'grid') {
    indices = [chapBase + 1];
    filename = `Le_Grand_Guide_EPS_${chapMeta.shortCode}_Grille.pdf`;
  } else if (chapterPage === 'classgrid') {
    indices = [classGridIdx];
    filename = `Le_Grand_Guide_EPS_${chapMeta.shortCode}_Grille_40_Eleves.pdf`;
  } else {
    const num = sheetNum || 1;
    indices = [chapBase + 1 + num];
    filename = `Le_Grand_Guide_EPS_${chapMeta.shortCode}-${String(num).padStart(2, '0')}.pdf`;
  }

  const srcDoc = await PDFDocument.load(masterBytes);
  const outDoc = await PDFDocument.create();
  const copiedPages = await outDoc.copyPages(srcDoc, indices);
  for (const p of copiedPages) {
    outDoc.addPage(p);
  }
  const slicedBytes = await outDoc.save();

  headers.set('Content-Disposition', `attachment; filename="${filename}"`);
  return new Response(slicedBytes, { status: 200, headers });
}
