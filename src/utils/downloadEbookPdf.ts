import { auth } from '../firebase';
import { CourtType } from '../data/ebook/types';

export interface DownloadPdfParams {
  scope: 'sheet' | 'chapter' | 'book';
  chapterId?: CourtType;
  sheetNum?: number;
  lang?: 'fr' | 'ar' | 'both';
  frontPage?: 'cover' | 'method' | 'biblio' | 'toc' | 'index';
  chapterPage?: 'overview' | 'grid' | 'classgrid';
  accessCode?: string | null;
}

export async function downloadEbookPdf(params: DownloadPdfParams): Promise<void> {
  const sp = new URLSearchParams();
  sp.set('scope', params.scope);
  if (params.chapterId) sp.set('chapterId', params.chapterId);
  if (typeof params.sheetNum === 'number') sp.set('sheetNum', String(params.sheetNum));
  if (params.lang) sp.set('lang', params.lang);
  if (params.frontPage) sp.set('frontPage', params.frontPage);
  if (params.chapterPage) sp.set('chapterPage', params.chapterPage);

  const headers: Record<string, string> = {};

  if (auth.currentUser) {
    try {
      const token = await auth.currentUser.getIdToken();
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    } catch {
      // Fallback to access code if token refresh fails
    }
  }

  const code = params.accessCode?.trim().toUpperCase();
  if (code && code !== 'ADMIN-PREVIEW' && /^[A-Z0-9\-]{6,32}$/.test(code)) {
    headers['X-Ebook-Code'] = code;
  }

  const res = await fetch(`/api/ebook-pdf?${sp.toString()}`, {
    method: 'GET',
    headers,
  });

  if (!res.ok) {
    let errMsg = 'Impossible de télécharger le PDF.';
    try {
      const json = await res.json();
      if (json?.error) errMsg = String(json.error);
    } catch {
      // ignore json parse failure
    }
    throw new Error(errMsg);
  }

  const blob = await res.blob();
  const disposition = res.headers.get('Content-Disposition') || '';
  const match = disposition.match(/filename="?([^"]+)"?/i);
  const filename = match?.[1] || 'Le_Grand_Guide_EPS.pdf';

  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 15000);
}
