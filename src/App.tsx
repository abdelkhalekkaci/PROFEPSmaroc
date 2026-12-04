import React, { useEffect, useState } from 'react';
import { CourtType } from './data/ebook/types';
import { StorefrontView } from './components/ebook/StorefrontView';
import {
  EbookReaderWorkspace,
  PrintJobType,
  ReaderSection,
  renderPrintRootPages,
} from './components/ebook/EbookReaderWorkspace';
import { AdminCodesModal } from './components/ebook/AdminCodesModal';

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

  // Author/admin internal reader preview mode (only opened if ?admin=1 or #admin)
  const [adminPreviewActive, setAdminPreviewActive] = useState<boolean>(false);
  const [adminModalOpen, setAdminModalOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.location.search.includes('admin=1') || window.location.hash === '#admin';
  });

  const [currentSelection, setCurrentSelection] = useState<ReaderSection>({
    kind: 'front',
    page: 'cover',
  });

  const [printJob, setPrintJob] = useState<PrintJobType>(null);
  const [printChapterId, setPrintChapterId] = useState<CourtType>('handball');
  const [printLang, setPrintLang] = useState<'fr' | 'ar' | 'both'>('both');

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

  const handleTriggerPrint = (
    job: Exclude<PrintJobType, null>,
    chapterId: CourtType,
    _situationNumber?: number,
    lang: 'fr' | 'ar' | 'both' = 'both'
  ) => {
    setPrintChapterId(chapterId);
    setPrintLang(lang);
    setPrintJob(job);
  };

  return (
    <>
      {adminPreviewActive ? (
        <EbookReaderWorkspace
          unlockedCode="ADMIN-PREVIEW"
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onLockOut={() => setAdminPreviewActive(false)}
          onOpenAdmin={() => setAdminModalOpen(true)}
          onTriggerPrint={handleTriggerPrint}
          currentSelection={currentSelection}
          onSelectSection={setCurrentSelection}
        />
      ) : (
        <StorefrontView
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
        />
      )}

      {renderPrintRootPages(printJob, printChapterId, currentSelection, printLang)}

      <AdminCodesModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        onEnterAdminReader={() => {
          setAdminPreviewActive(true);
          setCurrentSelection({ kind: 'front', page: 'cover' });
        }}
      />
    </>
  );
}
