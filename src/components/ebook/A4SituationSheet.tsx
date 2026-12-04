import React from 'react';
import { EbookChapter, ResolvedSituationSheet, SituationSheet } from '../../data/ebook/types';
import { resolveSituationSheet } from '../../data/ebook/enrichHelpers';
import { getQrSvgDataUri } from '../../utils/qrSvg';
import { TacticalDiagramSVG } from './TacticalDiagramSVG';

interface A4SituationSheetProps {
  chapter: EbookChapter;
  situation: ResolvedSituationSheet | SituationSheet;
  compactDiagram?: boolean;
}

export const A4SituationSheet: React.FC<A4SituationSheetProps> = ({
  chapter,
  situation,
  compactDiagram = false,
}) => {
  const resolved: ResolvedSituationSheet =
    'timing' in situation &&
    situation.timing &&
    'equipmentAdaptation' in situation &&
    situation.equipmentAdaptation &&
    situation.diagram.steps
      ? (situation as ResolvedSituationSheet)
      : resolveSituationSheet(situation, chapter);

  const numFormatted = String(resolved.number).padStart(2, '0');
  const chapterFormatted = String(chapter.order).padStart(2, '0');
  const qrUri = getQrSvgDataUri(chapter.qrUrl);
  const shortLinkText = chapter.shortUrl || chapter.qrUrl.replace(/^https?:\/\//, '');

  return (
    <article
      className="a4-sheet text-[#0E1633] bg-white"
      aria-label={`${chapter.name} - Fiche ${numFormatted} : ${resolved.title}`}
    >
      <div className="flex flex-col justify-between gap-1.5 flex-1">
        {/* TOP HEADER + VISUAL MARKERS STRIP */}
        <header className="border-b-2 border-[#0E1633] pb-1.5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[9.5px] font-bold uppercase tracking-wider text-[#3347D6]">
                <span>
                  {chapterFormatted}. {chapter.name}
                </span>
                <span className="text-[#94A3B8]">·</span>
                <span className="text-[#0E1633]">{resolved.theme}</span>
              </div>
              <h2 className="font-display text-[15.5px] font-extrabold leading-tight text-[#0E1633] mt-0.5">
                {resolved.title}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="text-right">
                <div className="font-mono text-[10.5px] font-bold text-[#0E1633] tabular-nums">
                  Fiche N° {numFormatted}/20
                </div>
                <div className="text-[8px] text-[#475569] leading-tight">
                  {chapter.qrLabel}
                </div>
                <a
                  href={chapter.qrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-mono text-[7.8px] font-bold text-[#3347D6] underline underline-offset-2 print:no-underline"
                >
                  {shortLinkText}
                </a>
              </div>
              <a
                href={chapter.qrUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Ouvrir ${shortLinkText}`}
                className="shrink-0"
              >
                <img
                  src={qrUri}
                  alt={`QR ${chapter.qrLabel}`}
                  className="w-10 h-10 border border-[#E4E2DA] rounded p-0.5 bg-white"
                />
              </a>
            </div>
          </div>

          {/* 4 Visual Repères (Durée, Matériel, Niveau, Sécurité) */}
          <div className="mt-1.5 grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[8.5px]">
            <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] px-2 py-0.5 truncate">
              <span className="font-bold uppercase text-[#3347D6]">Durée : </span>
              <span className="font-mono font-semibold text-[#0E1633]">{resolved.quickMarkers.duration}</span>
            </div>
            <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] px-2 py-0.5 truncate">
              <span className="font-bold uppercase text-[#0E1633]">Matériel : </span>
              <span className="text-[#1E293B]">{resolved.quickMarkers.equipment}</span>
            </div>
            <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] px-2 py-0.5 truncate">
              <span className="font-bold uppercase text-[#B45309]">Niveau : </span>
              <span className="text-[#0E1633] font-semibold">{resolved.quickMarkers.level}</span>
            </div>
            <div className="rounded border border-[#FECACA] bg-[#FFF5F5] px-2 py-0.5 truncate">
              <span className="font-bold uppercase text-[#B91C1C]">Sécurité : </span>
              <span className="text-[#0E1633]">{resolved.quickMarkers.safetyCue}</span>
            </div>
          </div>
        </header>

        {/* BLOC 1 : INTENTION, ORGANISATION TEMPORELLE & DISPOSITIF */}
        <section className="rounded-md border border-[#CBD5E1] bg-white p-2 space-y-1.5">
          <div className="flex items-center justify-between border-b border-[#E4E2DA] pb-1">
            <span className="text-[8.8px] font-extrabold uppercase tracking-wider text-[#3347D6]">
              Bloc 1 · Intention, Organisation Temporelle &amp; Dispositif
            </span>
            <span className="font-mono text-[8px] font-semibold text-[#475569]">
              Cycle : {resolved.progression.cycleSession || 'S02–S11'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] px-2 py-1">
              <span className="text-[8px] font-bold uppercase tracking-wider text-[#3347D6]">
                Objectif pédagogique :{' '}
              </span>
              <span className="text-[9px] leading-snug text-[#0E1633]">{resolved.objective}</span>
            </div>
            <div className="rounded border border-[#E4E2DA] bg-[#FFFDF5] px-2 py-1">
              <span className="text-[8px] font-bold uppercase tracking-wider text-[#B45309]">
                But pour l’élève :{' '}
              </span>
              <span className="text-[9px] leading-snug font-medium text-[#0E1633]">{resolved.goal}</span>
            </div>
          </div>

          {/* Organisation Temporelle Précise */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-0.5 rounded border border-[#DBEAFE] bg-[#F4F7FF] px-2 py-1 text-[8.5px] leading-tight">
            <div>
              <span className="font-bold text-[#3347D6]">Durée totale :</span>{' '}
              <span className="font-semibold text-[#0E1633]">{resolved.timing.totalDuration}</span>
            </div>
            <div>
              <span className="font-bold text-[#3347D6]">Passage / Travail :</span>{' '}
              <span className="text-[#0E1633]">{resolved.timing.workPerPass}</span>
            </div>
            <div>
              <span className="font-bold text-[#3347D6]">Séries / Rép. :</span>{' '}
              <span className="text-[#0E1633]">{resolved.timing.repsOrSeries}</span>
            </div>
            <div>
              <span className="font-bold text-[#3347D6]">Récupération :</span>{' '}
              <span className="text-[#0E1633]">{resolved.timing.recovery}</span>
            </div>
            <div>
              <span className="font-bold text-[#3347D6]">Rotations :</span>{' '}
              <span className="text-[#0E1633]">{resolved.timing.rotations}</span>
            </div>
            <div>
              <span className="font-bold text-[#3347D6]">Consignes &amp; Obs. :</span>{' '}
              <span className="text-[#0E1633]">{resolved.timing.explanationTime}</span>
            </div>
          </div>

          <div className="text-[9px] leading-snug text-[#1E293B]">
            <span className="font-bold text-[#0E1633]">Dispositif &amp; Déroulement : </span>
            {resolved.executionAndConditions}
          </div>
        </section>

        {/* BLOC 2 : CONSIGNES ÉLÈVE, VARIABLES D'ADAPTATION & MOYENS DISPONIBLES */}
        <section className="rounded-md border border-[#CBD5E1] bg-[#FBFAF7] p-2 space-y-1.5">
          <div className="text-[8.8px] font-extrabold uppercase tracking-wider text-[#B45309] border-b border-[#E4E2DA] pb-1">
            Bloc 2 · Consignes Élève, Variables d’Adaptation &amp; Moyens Disponibles
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            <div className="rounded border border-[#E4E2DA] bg-white px-2 py-1">
              <div className="text-[8px] font-bold uppercase tracking-wider text-[#3347D6] mb-0.5">
                Consignes données à l’élève
              </div>
              <ul className="space-y-0.5 text-[8.8px] leading-snug text-[#0E1633]">
                {resolved.instructions.map((item, idx) => (
                  <li key={idx} className="flex gap-1.5">
                    <span className="font-mono font-bold text-[#3347D6] shrink-0">{idx + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded border border-[#E4E2DA] bg-[#FFFBEB] px-2 py-1">
              <div className="text-[8px] font-bold uppercase tracking-wider text-[#B45309] mb-0.5">
                Variables d’adaptation
              </div>
              <div className="space-y-0.5 text-[8.8px] leading-snug text-[#0E1633]">
                <p>
                  <span className="font-bold text-[#047857]">Simplifier :</span>{' '}
                  {resolved.variables.simplify}
                </p>
                <p>
                  <span className="font-bold text-[#B91C1C]">Complexifier :</span>{' '}
                  {resolved.variables.complexify}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded border border-[#E4E2DA] bg-white px-2 py-1 text-[8.5px] leading-snug text-[#1E293B]">
            <span className="font-bold uppercase text-[#0E1633]">Adaptation aux moyens disponibles : </span>
            {resolved.equipmentAdaptation}
          </div>
        </section>

        {/* BLOC 3 : CRITÈRES RÉALISATION & RÉUSSITE, DIFFÉRENCIATION, REMÉDIATIONS & SÉCURITÉ */}
        <section className="rounded-md border border-[#CBD5E1] bg-white p-2 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E2DA] pb-1">
            <span className="text-[8.8px] font-extrabold uppercase tracking-wider text-[#047857]">
              Bloc 3 · Critères de Réalisation &amp; Réussite, Différenciation &amp; Remédiations
            </span>
            <span className="font-mono text-[8px] text-[#475569]">
              {resolved.progression.prevCode ? `◀ ${resolved.progression.prevCode}` : 'Début APS'}
              {' · '}
              {resolved.progression.nextCode ? `${resolved.progression.nextCode} ▶` : 'Éval. finale'}
            </span>
          </div>

          {/* Critères de Réalisation + Critères de Réussite réunis dans ce bloc */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            <div className="rounded border border-[#E4E2DA] bg-[#F8FAFF] px-2 py-1">
              <div className="text-[8px] font-bold uppercase tracking-wider text-[#0E1633] mb-0.5">
                Critères de réalisation (Comment faire)
              </div>
              <ul className="space-y-0.5 text-[8.8px] leading-snug text-[#1E293B]">
                {resolved.realizationCriteria.map((c, idx) => (
                  <li key={idx} className="flex gap-1.5">
                    <span className="text-[#3347D6] font-bold shrink-0">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded border border-[#BBF7D0] bg-[#F0FDF4] px-2 py-1">
              <div className="text-[8px] font-bold uppercase tracking-wider text-[#047857] mb-0.5">
                Critères de réussite (Preuves observables)
              </div>
              <ul className="space-y-0.5 text-[8.8px] leading-snug text-[#0E1633]">
                {resolved.successCriteria.map((c, idx) => (
                  <li key={idx} className="flex gap-1.5">
                    <span className="text-[#059669] font-bold shrink-0">✓</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Différenciation + Erreurs fréquentes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] px-2 py-1 text-[8.5px] leading-snug text-[#1E293B] space-y-0.5">
              <div className="text-[8px] font-bold uppercase tracking-wider text-[#3347D6]">
                Différenciation par niveaux
              </div>
              <p>
                <span className="font-bold text-[#0E1633]">Débutant :</span> {resolved.differentiation.beginner}
              </p>
              <p>
                <span className="font-bold text-[#0E1633]">Intermédiaire :</span>{' '}
                {resolved.differentiation.intermediate}
              </p>
              <p>
                <span className="font-bold text-[#0E1633]">Avancé :</span> {resolved.differentiation.advanced}
              </p>
            </div>

            <div className="rounded border border-[#FECACA] bg-[#FFF5F5] px-2 py-1 text-[8.5px] leading-snug text-[#0E1633] space-y-0.5">
              <div className="text-[8px] font-bold uppercase tracking-wider text-[#B91C1C]">
                Erreurs fréquentes &amp; Remédiations
              </div>
              {resolved.commonErrors.map((err, idx) => (
                <p key={idx}>
                  <span className="font-bold text-[#991B1B]">Erreur :</span> {err.error}{' '}
                  <span className="font-bold text-[#047857]">→ Remède :</span> {err.remediation}
                </p>
              ))}
            </div>
          </div>

          <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] px-2 py-1 text-[8.5px] leading-snug text-[#1E293B]">
            <span className="font-bold uppercase text-[#0E1633]">Points de vigilance, Évaluation &amp; Sécurité : </span>
            {resolved.evaluationAndSafety} ·{' '}
            <span className="font-semibold text-[#3347D6]">Obs. : {resolved.timing.observationFocus}.</span>
          </div>
        </section>

        {/* GRAND SCHÉMA SÉQUENTIEL EN 3 ÉTAPES */}
        <section className="flex-1 flex flex-col justify-end pt-0.5">
          <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#475569] mb-1">
            Schéma séquentiel des étapes élève (vue de dessus — Étape 1 → Étape 2 → Étape 3)
          </div>
          <TacticalDiagramSVG spec={resolved.diagram} compact={compactDiagram} className="flex-1" />
        </section>
      </div>

      {/* Footer */}
      <footer className="mt-1.5 flex items-center justify-between border-t border-[#E4E2DA] pt-1 text-[8px] text-[#475569]">
        <span className="font-semibold text-[#0E1633]">
          Le Grand Guide EPS : +300 Situations d’Apprentissages · OP 2007/2009 · ProfEPS.ma
        </span>
        <span className="font-mono tabular-nums">
          {chapter.shortCode}-{numFormatted} · Fiche {numFormatted}/20
        </span>
      </footer>
    </article>
  );
};
