import { CHAPTERS_META } from './chaptersMeta';
import { resolveSituationSheet } from './enrichHelpers';
import { HANDBALL_SITUATIONS, BASKETBALL_SITUATIONS, VOLLEYBALL_SITUATIONS } from './chaptersSportsCo1';
import { FOOTBALL_SITUATIONS, RUGBY_SITUATIONS, BADMINTON_SITUATIONS } from './chaptersSportsCo2';
import { GYMNASTIQUE_SITUATIONS, VITESSE_SITUATIONS, RELAIS_SITUATIONS } from './chaptersGymVitesseRelais';
import { DUREE_SITUATIONS, LONGUEUR_SITUATIONS, HAUTEUR_SITUATIONS } from './chaptersAthleDureeConcours';
import { POIDS_SITUATIONS, PPG_SITUATIONS, JEUX_SITUATIONS } from './chaptersPoidsPpgJeux';
import { CourtType, EbookChapter, ResolvedSituationSheet, SituationSheet } from './types';

const SITUATIONS_MAP: Record<CourtType, SituationSheet[]> = {
  handball: HANDBALL_SITUATIONS,
  basketball: BASKETBALL_SITUATIONS,
  volleyball: VOLLEYBALL_SITUATIONS,
  football: FOOTBALL_SITUATIONS,
  rugby: RUGBY_SITUATIONS,
  badminton: BADMINTON_SITUATIONS,
  gymnastique: GYMNASTIQUE_SITUATIONS,
  vitesse: VITESSE_SITUATIONS,
  relais: RELAIS_SITUATIONS,
  duree: DUREE_SITUATIONS,
  longueur: LONGUEUR_SITUATIONS,
  hauteur: HAUTEUR_SITUATIONS,
  poids: POIDS_SITUATIONS,
  ppg: PPG_SITUATIONS,
  jeux: JEUX_SITUATIONS,
};

export const EBOOK_CHAPTERS: EbookChapter[] = CHAPTERS_META.map((meta) => ({
  ...meta,
  situations: (SITUATIONS_MAP[meta.id] || []).map((sit) => resolveSituationSheet(sit, meta)),
}));

export const TOTAL_SITUATIONS_COUNT = EBOOK_CHAPTERS.reduce(
  (sum, chapter) => sum + chapter.situations.length,
  0
);

export function getChapterById(id: CourtType): EbookChapter | undefined {
  return EBOOK_CHAPTERS.find((c) => c.id === id);
}

export function getAllSituations(): ResolvedSituationSheet[] {
  return EBOOK_CHAPTERS.flatMap((c) => c.situations);
}

export function searchSituations(
  query: string
): { chapter: EbookChapter; situation: ResolvedSituationSheet }[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const results: { chapter: EbookChapter; situation: ResolvedSituationSheet }[] = [];
  for (const chapter of EBOOK_CHAPTERS) {
    for (const situation of chapter.situations) {
      const haystack = `${chapter.shortCode}-${String(situation.number).padStart(2, '0')} ${chapter.name} ${situation.theme} ${situation.title} ${situation.objective} ${situation.goal} ${situation.executionAndConditions}`.toLowerCase();
      if (haystack.includes(q)) {
        results.push({ chapter, situation });
      }
    }
  }
  return results;
}

export * from './types';
export { CHAPTERS_META };
