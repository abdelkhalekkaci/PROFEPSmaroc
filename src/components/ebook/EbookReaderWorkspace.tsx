import React, { useMemo, useState } from 'react';
import {
  EBOOK_CHAPTERS,
  TOTAL_SITUATIONS_COUNT,
  searchSituations,
} from '../../data/ebook';
import { CourtType } from '../../data/ebook/types';
import { A4SituationSheet } from './A4SituationSheet';
import { A4ChapterOverviewPage, A4ChapterGridAndSafetyPage } from './A4ChapterIntroPages';
import {
  EbookCoverPage,
  EbookMethodologyAndLegendPage,
  EbookTableOfContentsPage,
} from './EbookFrontMatterPages';
import { downloadEbookPdf } from '../../utils/downloadEbookPdf';

export type PrintJobType = 'sheet' | 'chapter' | 'book' | null;

type ReaderSection =
  | { kind: 'front'; page: 'cover' | 'method' | 'toc' }
  | { kind: 'chapterIntro'; chapterId: CourtType; page: 'overview' | 'grid' }
  | { kind: 'situation'; chapterId: CourtType; situationNumber: number };

interface EbookReaderWorkspaceProps {
  unlockedCode: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onLockOut: () => void;
  onOpenAdmin: () => void;
  onTriggerPrint: (job: Exclude<PrintJobType, null>, chapterId: CourtType, situationNumber?: number) => void;
  currentSelection: ReaderSection;
  onSelectSection: (section: ReaderSection) => void;
}

export function renderPrintRootPages(
  job: PrintJobType,
  chapterId: CourtType,
  currentSelection: ReaderSection
): React.ReactNode {
  if (!job) return null;

  if (job === 'book') {
    return (
      <div className="print-only-root hidden">
        <EbookCoverPage />
        <EbookMethodologyAndLegendPage />
        <EbookTableOfContentsPage />
        {EBOOK_CHAPTERS.map((chap) => (
          <React.Fragment key={chap.id}>
            <A4ChapterOverviewPage chapter={chap} />
            <A4ChapterGridAndSafetyPage chapter={chap} />
            {chap.situations.map((sit) => (
              <A4SituationSheet key={sit.id} chapter={chap} situation={sit} />
            ))}
          </React.Fragment>
        ))}
      </div>
    );
  }

  if (job === 'chapter') {
    const chap = EBOOK_CHAPTERS.find((c) => c.id === chapterId) || EBOOK_CHAPTERS[0];
    return (
      <div className="print-only-root hidden">
        <A4ChapterOverviewPage chapter={chap} />
        <A4ChapterGridAndSafetyPage chapter={chap} />
        {chap.situations.map((sit) => (
          <A4SituationSheet key={sit.id} chapter={chap} situation={sit} />
        ))}
      </div>
    );
  }

  // job === 'sheet'
  if (currentSelection.kind === 'front') {
    return (
      <div className="print-only-root hidden">
        {currentSelection.page === 'cover' && <EbookCoverPage />}
        {currentSelection.page === 'method' && <EbookMethodologyAndLegendPage />}
        {currentSelection.page === 'toc' && <EbookTableOfContentsPage />}
      </div>
    );
  }

  const targetChapter =
    EBOOK_CHAPTERS.find((c) => c.id === currentSelection.chapterId) || EBOOK_CHAPTERS[0];

  if (currentSelection.kind === 'chapterIntro') {
    return (
      <div className="print-only-root hidden">
        {currentSelection.page === 'overview' ? (
          <A4ChapterOverviewPage chapter={targetChapter} />
        ) : (
          <A4ChapterGridAndSafetyPage chapter={targetChapter} />
        )}
      </div>
    );
  }

  const targetSit =
    targetChapter.situations.find((s) => s.number === currentSelection.situationNumber) ||
    targetChapter.situations[0];

  return (
    <div className="print-only-root hidden">
      <A4SituationSheet chapter={targetChapter} situation={targetSit} />
    </div>
  );
}

export const EbookReaderWorkspace: React.FC<EbookReaderWorkspaceProps> = ({
  unlockedCode,
  isDark,
  onToggleTheme,
  onLockOut,
  onOpenAdmin,
  onTriggerPrint,
  currentSelection,
  onSelectSection,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedThemeFilter, setSelectedThemeFilter] = useState<string>('ALL');
  const [pdfJobLoading, setPdfJobLoading] = useState<'sheet' | 'chapter' | 'book' | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const activeChapterId: CourtType =
    currentSelection.kind === 'front' ? 'handball' : currentSelection.chapterId;

  const handleDownloadBinaryPdf = async (scope: 'sheet' | 'chapter' | 'book') => {
    setPdfError(null);
    setPdfJobLoading(scope);
    try {
      if (scope === 'book') {
        await downloadEbookPdf({ scope: 'book', accessCode: unlockedCode });
      } else if (scope === 'chapter') {
        await downloadEbookPdf({
          scope: 'chapter',
          chapterId: activeChapterId,
          accessCode: unlockedCode,
        });
      } else {
        if (currentSelection.kind === 'front') {
          await downloadEbookPdf({
            scope: 'sheet',
            frontPage: currentSelection.page,
            accessCode: unlockedCode,
          });
        } else if (currentSelection.kind === 'chapterIntro') {
          await downloadEbookPdf({
            scope: 'sheet',
            chapterId: currentSelection.chapterId,
            chapterPage: currentSelection.page,
            accessCode: unlockedCode,
          });
        } else {
          await downloadEbookPdf({
            scope: 'sheet',
            chapterId: currentSelection.chapterId,
            sheetNum: currentSelection.situationNumber,
            accessCode: unlockedCode,
          });
        }
      }
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : 'Erreur lors du téléchargement PDF.');
    } finally {
      setPdfJobLoading(null);
    }
  };

  const activeChapter = useMemo(
    () => EBOOK_CHAPTERS.find((c) => c.id === activeChapterId) || EBOOK_CHAPTERS[0],
    [activeChapterId]
  );

  const searchResults = useMemo(() => {
    if (searchQuery.trim().length < 2) return [];
    return searchSituations(searchQuery).slice(0, 30);
  }, [searchQuery]);

  const filteredSituations = useMemo(() => {
    if (selectedThemeFilter === 'ALL') return activeChapter.situations;
    return activeChapter.situations.filter((s) => s.theme === selectedThemeFilter);
  }, [activeChapter, selectedThemeFilter]);

  const handlePrevNext = (direction: -1 | 1) => {
    if (currentSelection.kind === 'front') {
      if (currentSelection.page === 'cover' && direction === 1) {
        onSelectSection({ kind: 'front', page: 'method' });
      } else if (currentSelection.page === 'method') {
        onSelectSection(
          direction === -1
            ? { kind: 'front', page: 'cover' }
            : { kind: 'front', page: 'toc' }
        );
      } else if (currentSelection.page === 'toc') {
        if (direction === -1) {
          onSelectSection({ kind: 'front', page: 'method' });
        } else {
          onSelectSection({ kind: 'chapterIntro', chapterId: 'handball', page: 'overview' });
        }
      }
      return;
    }

    const chapIdx = EBOOK_CHAPTERS.findIndex((c) => c.id === currentSelection.chapterId);

    if (currentSelection.kind === 'chapterIntro') {
      if (currentSelection.page === 'overview') {
        if (direction === -1) {
          if (chapIdx === 0) {
            onSelectSection({ kind: 'front', page: 'toc' });
          } else {
            const prevChap = EBOOK_CHAPTERS[chapIdx - 1];
            onSelectSection({ kind: 'situation', chapterId: prevChap.id, situationNumber: 20 });
          }
        } else {
          onSelectSection({ kind: 'chapterIntro', chapterId: activeChapter.id, page: 'grid' });
        }
      } else {
        if (direction === -1) {
          onSelectSection({ kind: 'chapterIntro', chapterId: activeChapter.id, page: 'overview' });
        } else {
          onSelectSection({ kind: 'situation', chapterId: activeChapter.id, situationNumber: 1 });
        }
      }
      return;
    }

    // situation
    const sitNum = currentSelection.situationNumber;
    if (direction === -1) {
      if (sitNum > 1) {
        onSelectSection({ kind: 'situation', chapterId: activeChapter.id, situationNumber: sitNum - 1 });
      } else {
        onSelectSection({ kind: 'chapterIntro', chapterId: activeChapter.id, page: 'grid' });
      }
    } else {
      if (sitNum < 20) {
        onSelectSection({ kind: 'situation', chapterId: activeChapter.id, situationNumber: sitNum + 1 });
      } else if (chapIdx < EBOOK_CHAPTERS.length - 1) {
        const nextChap = EBOOK_CHAPTERS[chapIdx + 1];
        onSelectSection({ kind: 'chapterIntro', chapterId: nextChap.id, page: 'overview' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-[#E8ECFA] no-print">
      {/* Sticky Top Reader Toolbar */}
      <header className="sticky top-0 z-30 border-b border-[#E4E2DA] dark:border-[#24304F] bg-white/95 dark:bg-[#131E3A]/95 backdrop-blur-sm">
        <div className="max-w-[1440px] mx-auto px-4 h-16 flex items-center justify-between gap-3">
          {/* Zone 1: Brand + Unlocked Code */}
          <div className="flex items-center gap-3 shrink-0">
            <a href="/" className="inline-flex items-center gap-2 font-display font-extrabold text-sm">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#3347D6] text-white text-xs">
                PE
              </span>
              <span className="hidden sm:inline">Le Grand Guide EPS</span>
            </a>
            <span className="hidden md:inline text-xs font-mono text-[#047857] dark:text-[#6EE7B7] font-bold">
              Accès : {unlockedCode}
            </span>
          </div>

          {/* Zone 2: Direct Binary PDF Downloads + Print */}
          <div className="flex items-center gap-2 overflow-x-auto">
            <button
              type="button"
              onClick={() => handleDownloadBinaryPdf('sheet')}
              disabled={pdfJobLoading !== null}
              className="px-3 py-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] hover:border-[#3347D6] disabled:opacity-60 text-xs font-bold whitespace-nowrap"
            >
              {pdfJobLoading === 'sheet' ? 'Génération...' : 'Télécharger PDF Page'}
            </button>
            <button
              type="button"
              onClick={() => handleDownloadBinaryPdf('chapter')}
              disabled={pdfJobLoading !== null}
              className="px-3 py-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] hover:border-[#3347D6] disabled:opacity-60 text-xs font-bold whitespace-nowrap"
            >
              {pdfJobLoading === 'chapter'
                ? 'Génération...'
                : `PDF Chapitre ${String(activeChapter.order).padStart(2, '0')} (22 p.)`}
            </button>
            <button
              type="button"
              onClick={() => handleDownloadBinaryPdf('book')}
              disabled={pdfJobLoading !== null}
              className="px-3.5 py-1.5 rounded-lg bg-[#3347D6] hover:bg-[#2434A8] disabled:opacity-60 text-white text-xs font-bold whitespace-nowrap"
            >
              {pdfJobLoading === 'book'
                ? 'Téléchargement...'
                : `Télécharger PDF Complet (333 p.)`}
            </button>
            <button
              type="button"
              onClick={() =>
                onTriggerPrint(
                  'sheet',
                  activeChapter.id,
                  currentSelection.kind === 'situation' ? currentSelection.situationNumber : undefined
                )
              }
              className="px-2.5 py-1.5 rounded-lg border border-[#E4E2DA] dark:border-[#24304F] text-xs font-semibold whitespace-nowrap hover:border-[#3347D6]"
              title="Imprimer la page affichée"
            >
              Imprimer
            </button>
          </div>

          {/* Zone 3: Theme & Logout */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              className="px-2.5 py-1.5 rounded-lg border border-[#E4E2DA] dark:border-[#24304F] text-xs font-semibold whitespace-nowrap"
            >
              {isDark ? 'Clair' : 'Sombre'}
            </button>
            <button
              type="button"
              onClick={onLockOut}
              className="px-2.5 py-1.5 rounded-lg border border-[#E4E2DA] dark:border-[#24304F] text-xs font-semibold text-[#475569] dark:text-[#9AA6C4] hover:text-[#DC2626] whitespace-nowrap"
            >
              Quitter
            </button>
          </div>
        </div>
        {pdfError && (
          <div className="max-w-[1440px] mx-auto px-4 pb-2 text-xs font-semibold text-[#DC2626] dark:text-[#FCA5A5]">
            {pdfError}
          </div>
        )}
      </header>

      <div className="max-w-[1440px] mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Navigation Sidebar */}
        <aside className="lg:col-span-4 xl:col-span-3 space-y-4 lg:sticky lg:top-20">
          {/* Global Search */}
          <div className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-3">
            <label
              htmlFor="ebook-search"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-[#9AA6C4] mb-1.5"
            >
              Rechercher parmi les 300 fiches
            </label>
            <input
              id="ebook-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ex : passe et va, Fosbury, 30-30..."
              className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3347D6]"
            />

            {searchQuery.trim().length >= 2 && (
              <div className="mt-2 max-h-60 overflow-y-auto divide-y divide-[#E4E2DA] dark:divide-[#24304F]">
                {searchResults.length === 0 ? (
                  <p className="py-2 text-xs text-[#64748B]">Aucune fiche trouvée.</p>
                ) : (
                  searchResults.map(({ chapter, situation }) => (
                    <button
                      key={situation.id}
                      type="button"
                      onClick={() => {
                        setSelectedThemeFilter('ALL');
                        onSelectSection({
                          kind: 'situation',
                          chapterId: chapter.id,
                          situationNumber: situation.number,
                        });
                        setSearchQuery('');
                      }}
                      className="w-full text-left py-2 px-1 hover:bg-[#FBFAF7] dark:hover:bg-[#0B1226] text-xs"
                    >
                      <div className="font-mono font-bold text-[#3347D6] dark:text-[#8FA0FF]">
                        {chapter.shortCode}-{String(situation.number).padStart(2, '0')} ·{' '}
                        {chapter.name}
                      </div>
                      <div className="font-semibold text-[#0E1633] dark:text-white line-clamp-1">
                        {situation.title}
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Front Matter Quick Links */}
          <div className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-[#9AA6C4] mb-2">
              Pages Liminaires
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => onSelectSection({ kind: 'front', page: 'cover' })}
                className={`py-1.5 px-2 rounded border ${
                  currentSelection.kind === 'front' && currentSelection.page === 'cover'
                    ? 'bg-[#3347D6] text-white border-[#3347D6]'
                    : 'border-[#E4E2DA] dark:border-[#24304F]'
                }`}
              >
                Couverture
              </button>
              <button
                type="button"
                onClick={() => onSelectSection({ kind: 'front', page: 'method' })}
                className={`py-1.5 px-2 rounded border ${
                  currentSelection.kind === 'front' && currentSelection.page === 'method'
                    ? 'bg-[#3347D6] text-white border-[#3347D6]'
                    : 'border-[#E4E2DA] dark:border-[#24304F]'
                }`}
              >
                Légende
              </button>
              <button
                type="button"
                onClick={() => onSelectSection({ kind: 'front', page: 'toc' })}
                className={`py-1.5 px-2 rounded border ${
                  currentSelection.kind === 'front' && currentSelection.page === 'toc'
                    ? 'bg-[#3347D6] text-white border-[#3347D6]'
                    : 'border-[#E4E2DA] dark:border-[#24304F]'
                }`}
              >
                Sommaire
              </button>
            </div>
          </div>

          {/* 15 APS Selector */}
          <div className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-3">
            <label
              htmlFor="chapter-select"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-[#9AA6C4] mb-1.5"
            >
              Discipline (15 APS)
            </label>
            <select
              id="chapter-select"
              value={activeChapter.id}
              onChange={(e) => {
                const nextId = e.target.value as CourtType;
                setSelectedThemeFilter('ALL');
                onSelectSection({ kind: 'chapterIntro', chapterId: nextId, page: 'overview' });
              }}
              className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] px-3 py-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#3347D6]"
            >
              {EBOOK_CHAPTERS.map((c) => (
                <option key={c.id} value={c.id}>
                  {String(c.order).padStart(2, '0')}. {c.name} ({c.situations.length} fiches)
                </option>
              ))}
            </select>

            {/* Chapter Intro Pages */}
            <div className="grid grid-cols-2 gap-1.5 mt-2.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() =>
                  onSelectSection({
                    kind: 'chapterIntro',
                    chapterId: activeChapter.id,
                    page: 'overview',
                  })
                }
                className={`py-2 px-2 rounded-lg border text-center ${
                  currentSelection.kind === 'chapterIntro' && currentSelection.page === 'overview'
                    ? 'bg-[#3347D6] text-white border-[#3347D6]'
                    : 'border-[#E4E2DA] dark:border-[#24304F] hover:border-[#3347D6]'
                }`}
              >
                Cycle 12 Séances
              </button>
              <button
                type="button"
                onClick={() =>
                  onSelectSection({
                    kind: 'chapterIntro',
                    chapterId: activeChapter.id,
                    page: 'grid',
                  })
                }
                className={`py-2 px-2 rounded-lg border text-center ${
                  currentSelection.kind === 'chapterIntro' && currentSelection.page === 'grid'
                    ? 'bg-[#3347D6] text-white border-[#3347D6]'
                    : 'border-[#E4E2DA] dark:border-[#24304F] hover:border-[#3347D6]'
                }`}
              >
                Grille 1 Ligne &amp; Sécurité
              </button>
            </div>

            {/* 4 Theme Filter Tabs */}
            <div className="mt-3 pt-3 border-t border-[#E4E2DA] dark:border-[#24304F]">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-[#9AA6C4] mb-1.5">
                Filtrer par thème
              </div>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => setSelectedThemeFilter('ALL')}
                  className={`w-full text-left px-2.5 py-1.5 rounded text-xs font-semibold ${
                    selectedThemeFilter === 'ALL'
                      ? 'bg-[#0E1633] text-white dark:bg-[#3347D6]'
                      : 'hover:bg-[#FBFAF7] dark:hover:bg-[#0B1226]'
                  }`}
                >
                  Tous les thèmes (20 fiches)
                </button>
                {activeChapter.themes.map((theme) => (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => setSelectedThemeFilter(theme)}
                    className={`w-full text-left px-2.5 py-1.5 rounded text-xs font-semibold ${
                      selectedThemeFilter === theme
                        ? 'bg-[#0E1633] text-white dark:bg-[#3347D6]'
                        : 'hover:bg-[#FBFAF7] dark:hover:bg-[#0B1226]'
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>

            {/* Situation List */}
            <div className="mt-3 pt-3 border-t border-[#E4E2DA] dark:border-[#24304F] max-h-[340px] overflow-y-auto space-y-1">
              {filteredSituations.map((sit) => {
                const isSelected =
                  currentSelection.kind === 'situation' &&
                  currentSelection.chapterId === activeChapter.id &&
                  currentSelection.situationNumber === sit.number;
                return (
                  <button
                    key={sit.id}
                    type="button"
                    onClick={() =>
                      onSelectSection({
                        kind: 'situation',
                        chapterId: activeChapter.id,
                        situationNumber: sit.number,
                      })
                    }
                    className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors ${
                      isSelected
                        ? 'bg-[#3347D6] text-white font-bold'
                        : 'hover:bg-[#FBFAF7] dark:hover:bg-[#0B1226] text-[#0E1633] dark:text-[#E8ECFA]'
                    }`}
                  >
                    <span className="font-mono mr-1.5 tabular-nums">
                      {String(sit.number).padStart(2, '0')}.
                    </span>
                    <span>{sit.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-xs text-[#64748B] hover:text-[#3347D6] font-semibold"
            >
              Console Administration Codes
            </button>
          </div>
        </aside>

        {/* Main A4 Page Canvas */}
        <main className="lg:col-span-8 xl:col-span-9 flex flex-col items-center">
          {/* Prev/Next Bar */}
          <div className="w-full max-w-[210mm] flex items-center justify-between gap-3 mb-4">
            <button
              type="button"
              onClick={() => handlePrevNext(-1)}
              className="px-4 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] text-xs sm:text-sm font-bold hover:border-[#3347D6] whitespace-nowrap"
            >
              ← Page précédente
            </button>
            <div className="text-xs font-mono text-[#475569] dark:text-[#9AA6C4] text-center">
              {currentSelection.kind === 'front' && 'Pages Liminaires'}
              {currentSelection.kind === 'chapterIntro' &&
                `${activeChapter.name} · Présentation & Grille`}
              {currentSelection.kind === 'situation' &&
                `${activeChapter.name} · Fiche ${String(currentSelection.situationNumber).padStart(2, '0')}/20`}
            </div>
            <button
              type="button"
              onClick={() => handlePrevNext(1)}
              className="px-4 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] text-xs sm:text-sm font-bold hover:border-[#3347D6] whitespace-nowrap"
            >
              Page suivante →
            </button>
          </div>

          {/* Active A4 Render */}
          <div className="w-full flex justify-center overflow-x-auto pb-8">
            {currentSelection.kind === 'front' && (
              <>
                {currentSelection.page === 'cover' && <EbookCoverPage />}
                {currentSelection.page === 'method' && <EbookMethodologyAndLegendPage />}
                {currentSelection.page === 'toc' && <EbookTableOfContentsPage />}
              </>
            )}

            {currentSelection.kind === 'chapterIntro' &&
              (currentSelection.page === 'overview' ? (
                <A4ChapterOverviewPage chapter={activeChapter} />
              ) : (
                <A4ChapterGridAndSafetyPage chapter={activeChapter} />
              ))}

            {currentSelection.kind === 'situation' && (
              <A4SituationSheet
                chapter={activeChapter}
                situation={
                  activeChapter.situations.find(
                    (s) => s.number === currentSelection.situationNumber
                  ) || activeChapter.situations[0]
                }
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
