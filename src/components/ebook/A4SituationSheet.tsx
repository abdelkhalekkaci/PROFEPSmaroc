import React from 'react';
import { EbookChapter, SituationSheet } from '../../data/ebook/types';
import { getQrSvgDataUri } from '../../utils/qrSvg';
import { TacticalDiagramSVG } from './TacticalDiagramSVG';

interface A4SituationSheetProps {
  chapter: EbookChapter;
  situation: SituationSheet;
  compactDiagram?: boolean;
}

export const A4SituationSheet: React.FC<A4SituationSheetProps> = ({
  chapter,
  situation,
  compactDiagram = false,
}) => {
  const numFormatted = String(situation.number).padStart(2, '0');
  const chapterFormatted = String(chapter.order).padStart(2, '0');
  const qrUri = getQrSvgDataUri(chapter.qrUrl);

  return (
    <article
      className="a4-sheet text-[#0E1633] bg-white"
      aria-label={`${chapter.name} - Fiche ${numFormatted} : ${situation.title}`}
    >
      <div className="flex flex-col gap-1.5 flex-1">
        {/* Top Metadata Header */}
        <header className="flex items-center justify-between gap-3 border-b-2 border-[#0E1633] pb-1.5">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#3347D6]">
              <span>
                {chapterFormatted}. {chapter.name}
              </span>
              <span className="text-[#94A3B8]">·</span>
              <span className="text-[#0E1633]">{situation.theme}</span>
            </div>
            <h2 className="font-display text-[15.5px] font-extrabold leading-tight text-[#0E1633] mt-0.5">
              {situation.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="text-right">
              <div className="font-mono text-[11px] font-bold text-[#0E1633] tabular-nums">
                Fiche N° {numFormatted}/20
              </div>
              <div className="text-[8.5px] text-[#475569] leading-tight max-w-[110px]">
                {chapter.qrLabel}
              </div>
            </div>
            <img
              src={qrUri}
              alt={`QR ${chapter.qrLabel}`}
              className="w-10 h-10 border border-[#E4E2DA] rounded p-0.5 bg-white shrink-0"
            />
          </div>
        </header>

        {/* Objectif & But */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] px-2.5 py-1.5">
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#3347D6]">
              Objectif &amp; Compétence visée
            </div>
            <p className="text-[9.5px] leading-snug text-[#0E1633] mt-0.5">
              {situation.objective}
            </p>
          </div>
          <div className="rounded border border-[#E4E2DA] bg-[#FFFDF5] px-2.5 py-1.5">
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#B45309]">
              But pour l’élève
            </div>
            <p className="text-[9.5px] leading-snug font-medium text-[#0E1633] mt-0.5">
              {situation.goal}
            </p>
          </div>
        </section>

        {/* Déroulement & Conditions de réalisation (full width, integrates space, equipment, setup, group composition) */}
        <section className="rounded border border-[#CBD5E1] bg-white px-2.5 py-1.5">
          <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#0E1633]">
            Déroulement &amp; Conditions de réalisation (espace, matériel, aménagement, groupes)
          </div>
          <p className="text-[9.5px] leading-snug text-[#1E293B] mt-0.5">
            {situation.executionAndConditions}
          </p>
        </section>

        {/* Consignes côte à côte avec Variables */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          <div className="rounded border border-[#E4E2DA] bg-[#F8FAFF] px-2.5 py-1.5">
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#3347D6]">
              Consignes données à l’élève
            </div>
            <ul className="mt-0.5 space-y-0.5 text-[9.2px] leading-snug text-[#0E1633]">
              {situation.instructions.map((item, idx) => (
                <li key={idx} className="flex gap-1.5">
                  <span className="font-mono font-bold text-[#3347D6] shrink-0">{idx + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded border border-[#E4E2DA] bg-[#FFFBEB] px-2.5 py-1.5">
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#B45309]">
              Variables d’adaptation
            </div>
            <div className="mt-0.5 space-y-1 text-[9.2px] leading-snug text-[#0E1633]">
              <p>
                <span className="font-bold text-[#047857]">Simplifier :</span>{' '}
                {situation.variables.simplify}
              </p>
              <p>
                <span className="font-bold text-[#B91C1C]">Complexifier :</span>{' '}
                {situation.variables.complexify}
              </p>
            </div>
          </div>
        </section>

        {/* Critères de réalisation & Critères de réussite */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          <div className="rounded border border-[#E4E2DA] bg-white px-2.5 py-1.5">
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#0E1633]">
              Critères de réalisation (Comment faire)
            </div>
            <ul className="mt-0.5 space-y-0.5 text-[9.2px] leading-snug text-[#1E293B]">
              {situation.realizationCriteria.map((c, idx) => (
                <li key={idx} className="flex gap-1.5">
                  <span className="text-[#3347D6] font-bold shrink-0">•</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded border border-[#E4E2DA] bg-[#F0FDF4] px-2.5 py-1.5">
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#047857]">
              Critères de réussite (Preuves observables)
            </div>
            <ul className="mt-0.5 space-y-0.5 text-[9.2px] leading-snug text-[#0E1633]">
              {situation.successCriteria.map((c, idx) => (
                <li key={idx} className="flex gap-1.5">
                  <span className="text-[#059669] font-bold shrink-0">✓</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Différenciation & Erreurs fréquentes */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          <div className="rounded border border-[#E4E2DA] bg-white px-2.5 py-1.5">
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#3347D6]">
              Différenciation par niveaux de maîtrise
            </div>
            <div className="mt-0.5 space-y-0.5 text-[9px] leading-snug text-[#1E293B]">
              <p>
                <span className="font-bold text-[#0E1633]">Débutant :</span>{' '}
                {situation.differentiation.beginner}
              </p>
              <p>
                <span className="font-bold text-[#0E1633]">Intermédiaire :</span>{' '}
                {situation.differentiation.intermediate}
              </p>
              <p>
                <span className="font-bold text-[#0E1633]">Avancé :</span>{' '}
                {situation.differentiation.advanced}
              </p>
            </div>
          </div>

          <div className="rounded border border-[#E4E2DA] bg-[#FFF5F5] px-2.5 py-1.5">
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#B91C1C]">
              Erreurs fréquentes &amp; Remédiations
            </div>
            <div className="mt-0.5 space-y-1 text-[9px] leading-snug text-[#0E1633]">
              {situation.commonErrors.map((err, idx) => (
                <p key={idx}>
                  <span className="font-bold text-[#991B1B]">Erreur :</span> {err.error}{' '}
                  <span className="font-bold text-[#047857]">→ Remède :</span> {err.remediation}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Évaluation & Sécurité */}
        <section className="rounded border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1">
          <span className="text-[8.5px] font-bold uppercase tracking-wider text-[#0E1633] mr-1.5">
            Évaluation &amp; Sécurité :
          </span>
          <span className="text-[9.2px] leading-snug text-[#1E293B]">
            {situation.evaluationAndSafety}
          </span>
        </section>

        {/* Schéma tactique en vue de dessus AU-DESSOUS */}
        <section className="mt-auto pt-0.5">
          <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#475569] mb-1">
            Schéma tactique &amp; dispositif (vue de dessus)
          </div>
          <TacticalDiagramSVG spec={situation.diagram} compact={compactDiagram} />
        </section>
      </div>

      {/* Clean Footer (No "Licencié à ..." line) */}
      <footer className="mt-1.5 flex items-center justify-between border-t border-[#E4E2DA] pt-1 text-[8.5px] text-[#475569]">
        <span className="font-semibold text-[#0E1633]">
          Le Grand Guide EPS · Fondé sur les OP 2007/2009 · ProfEPS.ma
        </span>
        <span className="font-mono tabular-nums">
          {chapter.shortCode}-{numFormatted} · Fiche {numFormatted}/20
        </span>
      </footer>
    </article>
  );
};
