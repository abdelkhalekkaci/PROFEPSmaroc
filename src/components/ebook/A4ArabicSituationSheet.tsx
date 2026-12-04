import React from 'react';
import { EbookChapter, ResolvedSituationSheet, SituationSheet } from '../../data/ebook/types';
import { resolveSituationSheet } from '../../data/ebook/enrichHelpers';
import { TacticalDiagramSVG } from './TacticalDiagramSVG';

interface A4ArabicSituationSheetProps {
  chapter: EbookChapter;
  situation: ResolvedSituationSheet | SituationSheet;
}

const ARABIC_CHAPTER_NAMES: Record<string, string> = {
  handball: 'كرة اليد',
  basketball: 'كرة السلة',
  volleyball: 'الكرة الطائرة',
  football: 'كرة القدم',
  rugby: 'الركبي التربوي',
  badminton: 'الريشة الطائرة (البادمنتون)',
  gymnastique: 'الجمباز الأرضي',
  vitesse: 'جري السرعة',
  relais: 'سباق التناوب',
  duree: 'الجري طويل المدى (VMA)',
  longueur: 'الوثب الطويل',
  hauteur: 'الوثب العالي',
  poids: 'دفع الجلة',
  ppg: 'التحضير البدني العام (PPG)',
  jeux: 'الألعاب التربوية المرحة',
};

export const A4ArabicSituationSheet: React.FC<A4ArabicSituationSheetProps> = ({
  chapter,
  situation,
}) => {
  const resolved: ResolvedSituationSheet =
    'timing' in situation &&
    situation.timing &&
    'equipmentAdaptation' in situation &&
    situation.equipmentAdaptation &&
    situation.diagram.steps
      ? (situation as ResolvedSituationSheet)
      : resolveSituationSheet(situation, chapter);

  const ar = resolved.arabic;
  const numFormatted = String(resolved.number).padStart(2, '0');
  const arChapName = ARABIC_CHAPTER_NAMES[chapter.id] || chapter.name;

  if (!ar) {
    return (
      <article
        dir="rtl"
        lang="ar"
        className="a4-sheet text-[#0E1633] bg-white font-['Cairo','Noto_Sans_Arabic',sans-serif]"
        aria-label={`${chapter.shortCode}-${numFormatted} الشرح بالعربية`}
      >
        <div className="p-6 text-center my-auto text-sm text-[#475569]">
          الشرح بالعربية قيد التحضير لهذه البطاقة ({chapter.shortCode}-{numFormatted}).
        </div>
      </article>
    );
  }

  const steps = resolved.diagram.steps;

  return (
    <article
      dir="rtl"
      lang="ar"
      className="a4-sheet text-[#0E1633] bg-white font-['Cairo','Noto_Sans_Arabic',sans-serif]"
      aria-label={`${arChapName} - البطاقة ${numFormatted} : ${ar.titleAr}`}
    >
      <div className="flex flex-col justify-between gap-2 flex-1">
        {/* Top RTL Header */}
        <header className="border-b-2 border-[#0E1633] pb-2">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1 text-right">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold text-[#3347D6]">
                <span>
                  الفصل {String(chapter.order).padStart(2, '0')} · {arChapName}
                </span>
                <span className="text-[#94A3B8]">·</span>
                <span className="text-[#B45309]">{ar.themeAr}</span>
              </div>
              <h2 className="text-[17px] font-extrabold leading-snug text-[#0E1633] mt-0.5">
                {ar.titleAr}
              </h2>
              <div
                dir="ltr"
                className="text-right font-mono text-[8.8px] text-[#475569] mt-0.5 truncate"
              >
                {chapter.shortCode}-{numFormatted} — {resolved.title}
              </div>
            </div>

            <div className="shrink-0 text-left rounded border border-[#CBD5E1] bg-[#F4F7FF] px-3 py-1.5">
              <div className="font-mono text-[10.5px] font-extrabold text-[#0E1633] tabular-nums">
                {chapter.shortCode}-{numFormatted} · {numFormatted}/20
              </div>
              <div className="text-[9px] font-bold text-[#3347D6] mt-0.5">
                الدورة : {resolved.progression.cycleSession || 'S02–S11'}
              </div>
            </div>
          </div>
        </header>

        {/* Card 1: Objective + Goal */}
        <section className="rounded-md border border-[#CBD5E1] bg-[#FBFAF7] p-2.5 space-y-1.5">
          <div className="text-[9.5px] font-extrabold text-[#3347D6] border-b border-[#E4E2DA] pb-1">
            1. الهدف التربوي والغاية للمتعلم
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[9.5px] leading-relaxed">
            <div className="rounded border border-[#E4E2DA] bg-white px-2.5 py-1.5">
              <span className="font-extrabold text-[#3347D6]">الهدف التربوي : </span>
              <span className="text-[#0E1633]">{ar.objectiveAr}</span>
            </div>
            <div className="rounded border border-[#FDE68A] bg-[#FFFDF5] px-2.5 py-1.5">
              <span className="font-extrabold text-[#B45309]">الغاية للمتعلم : </span>
              <span className="font-semibold text-[#0E1633]">{ar.goalAr}</span>
            </div>
          </div>
        </section>

        {/* Card 2: Setup & Timing */}
        <section className="rounded-md border border-[#CBD5E1] bg-white p-2.5 space-y-1.5">
          <div className="text-[9.5px] font-extrabold text-[#0E1633] border-b border-[#E4E2DA] pb-1">
            2. التنظيم الفضائي والزمني وتدبير الوضعية
          </div>
          <p className="text-[9.4px] leading-relaxed text-[#1E293B]">{ar.setupAr}</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 rounded border border-[#DBEAFE] bg-[#F4F7FF] px-2.5 py-1.5 text-[8.6px]">
            <div>
              <span className="font-bold text-[#3347D6]">المدة الكلية : </span>
              <span dir="ltr" className="inline-block font-semibold text-[#0E1633]">
                {resolved.timing.totalDuration}
              </span>
            </div>
            <div>
              <span className="font-bold text-[#3347D6]">مدة التمرين : </span>
              <span dir="ltr" className="inline-block font-semibold text-[#0E1633]">
                {resolved.timing.workPerPass}
              </span>
            </div>
            <div>
              <span className="font-bold text-[#3347D6]">السلاسل : </span>
              <span dir="ltr" className="inline-block font-semibold text-[#0E1633]">
                {resolved.timing.repsOrSeries}
              </span>
            </div>
            <div>
              <span className="font-bold text-[#3347D6]">الاسترجاع : </span>
              <span dir="ltr" className="inline-block font-semibold text-[#0E1633]">
                {resolved.timing.recovery}
              </span>
            </div>
            <div>
              <span className="font-bold text-[#3347D6]">التناوب : </span>
              <span className="font-semibold text-[#0E1633]">{resolved.timing.rotations}</span>
            </div>
          </div>
        </section>

        {/* Card 3: Step-by-Step Narrative */}
        <section className="rounded-md border border-[#CBD5E1] bg-[#FBFAF7] p-2.5 space-y-1.5">
          <div className="text-[9.5px] font-extrabold text-[#B45309] border-b border-[#E4E2DA] pb-1">
            3. السير التطبيقي المفصل (المراحل 1 ← 2 ← 3)
          </div>
          <ol className="space-y-1.5 text-[9.3px] leading-relaxed text-[#0E1633]">
            {ar.stepsNarrativeAr.map((stepText, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 rounded border border-[#E4E2DA] bg-white px-2.5 py-1.5"
              >
                <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#0E1633] text-white font-mono text-[9px] font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{stepText}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Card 4 & 5: Instructions + Adaptation & Safety */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div className="rounded-md border border-[#CBD5E1] bg-white p-2.5 space-y-1">
            <div className="text-[9.2px] font-extrabold text-[#047857] border-b border-[#E4E2DA] pb-1">
              4. التوجيهات العملية للمتعلم
            </div>
            <ul className="space-y-1 text-[9.1px] leading-relaxed text-[#0E1633]">
              {ar.instructionsAr.map((inst, idx) => (
                <li key={idx} className="flex gap-1.5">
                  <span className="font-mono font-bold text-[#059669] shrink-0">✓</span>
                  <span>{inst}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-md border border-[#FECACA] bg-[#FFFDF9] p-2.5 space-y-1.5">
            <div className="text-[9.2px] font-extrabold text-[#991B1B] border-b border-[#FECACA] pb-1">
              5. التكييف حسب الوسائل والتوجيهات الأمنية
            </div>
            <p className="text-[9px] leading-relaxed text-[#1E293B]">
              <span className="font-extrabold text-[#3347D6]">بدائل الوسائل والاكتظاظ : </span>
              {ar.adaptationAr}
            </p>
            <p className="text-[9px] leading-relaxed text-[#991B1B] bg-[#FFF5F5] border border-[#FECACA] rounded px-2 py-1">
              <span className="font-extrabold">الأمن والسلامة : </span>
              {ar.safetyAr}
            </p>
          </div>
        </section>

        {/* Bottom 3-Card RTL Visual Recall */}
        <section className="rounded-md border border-[#CBD5E1] bg-white p-2 flex-1 flex flex-col justify-end">
          <div className="text-[9px] font-extrabold text-[#475569] mb-1.5">
            التذكير البصري لتسلسل الوضعية — المرحلة 1 ← المرحلة 2 ← المرحلة 3
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {steps.map((step, idx) => (
              <div
                key={step.stepNumber}
                className="rounded border border-[#E4E2DA] bg-[#FBFAF7] p-1.5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-1.5 mb-1">
                  <span className="text-[8.8px] font-extrabold text-[#0E1633] truncate">
                    {ar.stepLabelsAr?.[idx] || `المرحلة ${idx + 1}`}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-[#0E1633] text-white font-mono text-[8px] font-bold shrink-0">
                    {idx + 1}
                  </span>
                </div>
                <TacticalDiagramSVG
                  spec={{
                    court: resolved.diagram.court,
                    caption: ar.stepLabelsAr?.[idx] || step.title,
                    actors: step.actors,
                    arrows: step.arrows,
                    zones: step.zones ?? resolved.diagram.zones,
                  }}
                  thumbnail
                />
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* RTL Footer */}
      <footer className="mt-1.5 flex items-center justify-between border-t border-[#E4E2DA] pt-1 text-[8.2px] text-[#475569]">
        <span className="font-bold text-[#0E1633]">
          الدليل الشامل للتربية البدنية (+300 وضعية تعليمية) · ProfEPS.ma
        </span>
        <span className="font-mono tabular-nums">
          الشرح بالعربية الفصحى · {chapter.shortCode}-{numFormatted}
        </span>
      </footer>
    </article>
  );
};
