import React, { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from './firebase';
import { CourtType } from './data/ebook/types';
import { StorefrontView } from './components/ebook/StorefrontView';
import {
  EbookReaderWorkspace,
  PrintJobType,
  renderPrintRootPages,
} from './components/ebook/EbookReaderWorkspace';
import { AdminCodesModal } from './components/ebook/AdminCodesModal';

type ReaderSection =
  | { kind: 'front'; page: 'cover' | 'method' | 'toc' }
  | { kind: 'chapterIntro'; chapterId: CourtType; page: 'overview' | 'grid' }
  | { kind: 'situation'; chapterId: CourtType; situationNumber: number };

const STORAGE_CODE_KEY = 'profeps_ebook_code';
const STORAGE_THEME_KEY = 'profeps_theme';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved) return saved === 'dark';
      return (
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      );
    } catch {
      return false;
    }
  });

  const [unlockedCode, setUnlockedCode] = useState<string | null>(null);
  const [checkingSavedCode, setCheckingSavedCode] = useState<boolean>(true);
  const [adminModalOpen, setAdminModalOpen] = useState<boolean>(false);

  const [currentSelection, setCurrentSelection] = useState<ReaderSection>({
    kind: 'front',
    page: 'cover',
  });

  const [printJob, setPrintJob] = useState<PrintJobType>(null);
  const [printChapterId, setPrintChapterId] = useState<CourtType>('handball');

  // Sync dark mode class on <html>
  useEffect(() => {
    const theme = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Verify saved access code silently on startup
  useEffect(() => {
    let cancelled = false;
    async function verifySaved() {
      try {
        const saved = localStorage.getItem(STORAGE_CODE_KEY);
        if (!saved) {
          if (!cancelled) setCheckingSavedCode(false);
          return;
        }
        const normalized = saved.trim().toUpperCase();
        if (!/^[A-Z0-9\-]{6,32}$/.test(normalized)) {
          localStorage.removeItem(STORAGE_CODE_KEY);
          if (!cancelled) setCheckingSavedCode(false);
          return;
        }
        const snap = await getDoc(doc(db, 'ebook_access_codes', normalized));
        if (!cancelled && snap.exists() && snap.data().status === 'active') {
          setUnlockedCode(normalized);
        } else {
          localStorage.removeItem(STORAGE_CODE_KEY);
        }
      } catch {
        // Keep storefront visible if code revoked or offline
      } finally {
        if (!cancelled) setCheckingSavedCode(false);
      }
    }
    verifySaved();
    return () => {
      cancelled = true;
    };
  }, []);

  // Trigger print once printJob pages are mounted
  useEffect(() => {
    if (!printJob) return;
    let cleaned = false;

    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      setPrintJob(null);
    };

    window.addEventListener('afterprint', cleanup);
    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.print();
      });
    });

    const fallbackTimer = window.setTimeout(cleanup, 12000);

    return () => {
      cancelAnimationFrame(raf1);
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('afterprint', cleanup);
    };
  }, [printJob]);

  const handleUnlockSuccess = (code: string) => {
    const normalized = code.trim().toUpperCase();
    try {
      localStorage.setItem(STORAGE_CODE_KEY, normalized);
    } catch {
      // ignore
    }
    setUnlockedCode(normalized);
    setCurrentSelection({ kind: 'chapterIntro', chapterId: 'handball', page: 'overview' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLockOut = () => {
    try {
      localStorage.removeItem(STORAGE_CODE_KEY);
    } catch {
      // ignore
    }
    setUnlockedCode(null);
  };

  const handleTriggerPrint = (
    job: Exclude<PrintJobType, null>,
    chapterId: CourtType
  ) => {
    setPrintChapterId(chapterId);
    setPrintJob(job);
  };

  return (
    <>
      {checkingSavedCode ? (
        <div className="min-h-screen bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-[#E8ECFA] flex items-center justify-center p-6 no-print">
          <div className="text-center space-y-2">
            <div className="font-display text-lg font-extrabold">Le Grand Guide EPS</div>
            <p className="text-xs font-mono text-[#475569] dark:text-[#9AA6C4]">
              Chargement de l’espace...
            </p>
          </div>
        </div>
      ) : unlockedCode ? (
        <EbookReaderWorkspace
          unlockedCode={unlockedCode}
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onLockOut={handleLockOut}
          onOpenAdmin={() => setAdminModalOpen(true)}
          onTriggerPrint={handleTriggerPrint}
          currentSelection={currentSelection}
          onSelectSection={setCurrentSelection}
        />
      ) : (
        <StorefrontView
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onUnlockSuccess={handleUnlockSuccess}
          onOpenAdmin={() => setAdminModalOpen(true)}
        />
      )}

      {/* Print-only A4 root rendered dynamically only during active PDF export */}
      {renderPrintRootPages(printJob, printChapterId, currentSelection)}

      <AdminCodesModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        onEnterAdminReader={() => {
          setUnlockedCode('ADMIN-PREVIEW');
          setCurrentSelection({ kind: 'front', page: 'cover' });
        }}
      />
    </>
  );
}
