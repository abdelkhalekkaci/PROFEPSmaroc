import React from 'react';
import { EbookChapter } from '../../data/ebook/types';
import { getQrSvgDataUri } from '../../utils/qrSvg';

interface A4ChapterIntroPagesProps {
  chapter: EbookChapter;
}

const CALCULATOR_URL = 'https://profeps.ma/calculateur-note-eps-maroc.html';

export const A4ChapterOverviewPage: React.FC<A4ChapterIntroPagesProps> = ({ chapter }) => {
  const chapterFormatted = String(chapter.order).padStart(2, '0');
  const qrUri = getQrSvgDataUri(chapter.qrUrl);

  return (
    <article
      className="a4-sheet text-[#0E1633] bg-white"
      aria-label={`Chapitre ${chapterFormatted} - Présentation ${chapter.name}`}
    >
      <div className="flex flex-col gap-2.5 flex-1">
        {/* Header */}
        <header className="flex items-start justify-between gap-4 border-b-2 border-[#0E1633] pb-2.5">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#3347D6]">
              Chapitre {chapterFormatted} · {chapter.category}
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#0E1633] mt-0.5">
              {chapter.name}
            </h2>
            <p className="text-[11px] text-[#475569] mt-0.5">
              20 Situations d’apprentissage expliquées &amp; schématisées · 4 Thèmes techniques
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="text-right">
              <div className="font-mono text-[10px] font-bold text-[#0E1633]">
                Code {chapter.shortCode}
              </div>
              <div className="text-[9px] text-[#475569] max-w-[125px] leading-tight">
                {chapter.qrLabel}
              </div>
            </div>
            <img
              src={qrUri}
              alt={`QR ${chapter.name}`}
              className="w-12 h-12 border border-[#E4E2DA] rounded p-0.5 bg-white"
            />
          </div>
        </header>

        {/* 4 Themes Summary */}
        <section>
          <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#3347D6] mb-1.5">
            Structure des 20 Fiches par Thèmes Techniques
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {chapter.themes.map((theme, idx) => (
              <div
                key={theme}
                className="rounded border border-[#E4E2DA] bg-[#FBFAF7] px-2.5 py-2"
              >
                <div className="font-mono text-[9.5px] font-bold text-[#3347D6] tabular-nums">
                  Fiches {String(idx * 5 + 1).padStart(2, '0')}–{String((idx + 1) * 5).padStart(2, '0')}
                </div>
                <div className="text-[10.5px] font-bold text-[#0E1633] leading-snug mt-0.5">
                  {theme}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Rules & Dimensions + Warmups */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="rounded border border-[#E4E2DA] bg-white p-2.5">
            <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#0E1633] mb-1">
              Règlement Essentiel &amp; Dimensions
            </div>
            <p className="text-[9.8px] font-semibold text-[#3347D6] bg-[#F8FAFF] border border-[#E2E8F0] rounded px-2 py-1 mb-1.5">
              {chapter.overview.dimensions}
            </p>
            <ul className="space-y-1 text-[9.8px] leading-snug text-[#1E293B]">
              {chapter.overview.rules.map((r, i) => (
                <li key={i} className="flex gap-1.5">
                  <span className="font-mono font-bold text-[#3347D6]">•</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded border border-[#E4E2DA] bg-[#FFFDF5] p-2.5">
            <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#B45309] mb-1">
              Routines d’Échauffement Spécifique
            </div>
            <ul className="space-y-1.5 text-[9.8px] leading-snug text-[#0E1633]">
              {chapter.overview.warmups.map((w, i) => (
                <li key={i} className="flex gap-1.5">
                  <span className="font-mono font-bold text-[#B45309] shrink-0">0{i + 1}.</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 12-Session Cycle Plan */}
        <section className="flex-1 flex flex-col">
          <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#0E1633] mb-1.5">
            Proposition de Cycle d’Apprentissage (12 Séances)
          </div>
          <div className="border border-[#CBD5E1] rounded overflow-hidden">
            <table className="w-full text-left border-collapse text-[9.6px]">
              <thead>
                <tr className="bg-[#0E1633] text-white">
                  <th className="py-1.5 px-2.5 font-mono w-20">Séance</th>
                  <th className="py-1.5 px-2.5">Objectif &amp; Dominante Pédagogique</th>
                </tr>
              </thead>
              <tbody>
                {chapter.overview.cyclePlan.map((row, idx) => (
                  <tr
                    key={row.session}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FBFAF7]'}
                  >
                    <td className="py-1 px-2.5 font-mono font-bold text-[#3347D6] border-t border-[#E4E2DA] tabular-nums">
                      S{String(row.session).padStart(2, '0')}
                    </td>
                    <td className="py-1 px-2.5 text-[#0E1633] border-t border-[#E4E2DA]">
                      {row.focus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <footer className="mt-2 flex items-center justify-between border-t border-[#E4E2DA] pt-1.5 text-[8.5px] text-[#475569]">
        <span className="font-semibold text-[#0E1633]">
          Le Grand Guide EPS · Fondé sur les OP 2007/2009 · ProfEPS.ma
        </span>
        <span className="font-mono tabular-nums">
          Chapitre {chapterFormatted} · Référentiel &amp; Cycle
        </span>
      </footer>
    </article>
  );
};

export const A4ChapterGridAndSafetyPage: React.FC<A4ChapterIntroPagesProps> = ({ chapter }) => {
  const chapterFormatted = String(chapter.order).padStart(2, '0');
  const calcQrUri = getQrSvgDataUri(CALCULATOR_URL);

  return (
    <article
      className="a4-sheet text-[#0E1633] bg-white"
      aria-label={`Chapitre ${chapterFormatted} - Grille Universelle et Sécurité ${chapter.name}`}
    >
      <div className="flex flex-col gap-3 flex-1">
        {/* Header */}
        <header className="flex items-center justify-between gap-4 border-b-2 border-[#0E1633] pb-2">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#3347D6]">
              Chapitre {chapterFormatted} · {chapter.name}
            </div>
            <h2 className="font-display text-xl font-extrabold text-[#0E1633] mt-0.5">
              Sécurité, Inclusion &amp; Grille d’Évaluation Universelle
            </h2>
          </div>
          <span className="font-mono text-[11px] font-bold text-[#0E1633] border border-[#E4E2DA] rounded px-2 py-1 bg-[#FBFAF7]">
            {chapter.shortCode} · Tous Niveaux
          </span>
        </header>

        {/* Sécurité & Prévention */}
        <section className="rounded border border-[#FECACA] bg-[#FFF5F5] p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#991B1B] mb-1.5">
            Règles Impératives de Sécurité &amp; Prévention
          </div>
          <ul className="space-y-1 text-[10px] leading-snug text-[#0E1633]">
            {chapter.securityAndInclusion.safetyRules.map((rule, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="font-mono font-bold text-[#B91C1C]">!</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Inclusion & Différenciation de classe */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] p-2.5">
            <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#3347D6] mb-1">
              Mixité &amp; Engagement
            </div>
            <p className="text-[9.8px] leading-snug text-[#1E293B]">
              {chapter.securityAndInclusion.inclusionGirls}
            </p>
          </div>
          <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] p-2.5">
            <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#3347D6] mb-1">
              Élèves Dispensés (Rôles)
            </div>
            <p className="text-[9.8px] leading-snug text-[#1E293B]">
              {chapter.securityAndInclusion.exemptedStudents}
            </p>
          </div>
          <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] p-2.5">
            <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#3347D6] mb-1">
              Classes Chargées
            </div>
            <p className="text-[9.8px] leading-snug text-[#1E293B]">
              {chapter.securityAndInclusion.largeClasses}
            </p>
          </div>
        </section>

        {/* GRILLE D'OBSERVATION ET D'ÉVALUATION UNIVERSELLE (1 SEULE LIGNE MODÈLE, SANS BARÈME NUMÉRIQUE FIXE) */}
        <section className="rounded-lg border-2 border-[#0E1633] bg-white p-3">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div>
              <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#0E1633]">
                Grille d’Observation et d’Évaluation — {chapter.name} (Modèle 1 Ligne Universel)
              </div>
              <p className="text-[9.5px] text-[#475569] mt-0.5">
                Conforme à tous les niveaux scolaires (sans barème chiffré imposé — pondération adaptable selon votre niveau).
              </p>
            </div>
          </div>

          <div className="overflow-x-auto border border-[#CBD5E1] rounded">
            <table className="w-full border-collapse text-left text-[9.5px]">
              <thead>
                <tr className="bg-[#0E1633] text-white">
                  <th className="py-2 px-2 border-r border-[#334155] text-center w-8">N°</th>
                  <th className="py-2 px-2 border-r border-[#334155] min-w-[115px]">Nom &amp; Prénom</th>
                  <th className="py-2 px-2 border-r border-[#334155] text-center">
                    {chapter.evaluationGrid.perfLabel}
                    <div className="font-mono text-[8px] font-normal text-[#CBD5E1]">(___ pt)</div>
                  </th>
                  {chapter.evaluationGrid.criteria.map((crit) => (
                    <th key={crit.name} className="py-2 px-1.5 border-r border-[#334155] text-center">
                      {crit.name}
                    </th>
                  ))}
                  <th className="py-2 px-2 border-r border-[#334155] text-center">
                    {chapter.evaluationGrid.procLabel}
                    <div className="font-mono text-[8px] font-normal text-[#CBD5E1]">(___ pt)</div>
                  </th>
                  <th className="py-2 px-2 border-r border-[#334155] text-center">
                    Comport.
                    <div className="font-mono text-[8px] font-normal text-[#CBD5E1]">(___ pt)</div>
                  </th>
                  <th className="py-2 px-2 text-center w-14">Total /20</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="py-3 px-2 border-t border-r border-[#CBD5E1] text-center font-mono font-bold tabular-nums">
                    1
                  </td>
                  <td className="py-3 px-2 border-t border-r border-[#CBD5E1] text-[#64748B]">
                    ........................................
                  </td>
                  <td className="py-3 px-2 border-t border-r border-[#CBD5E1] text-center font-mono text-[#64748B]">
                    ____
                  </td>
                  {chapter.evaluationGrid.criteria.map((crit) => (
                    <td key={crit.name} className="py-2 px-1.5 border-t border-r border-[#CBD5E1] text-[8.5px]">
                      <div className="flex items-center gap-1 whitespace-nowrap">
                        <span className="inline-block w-2.5 h-2.5 border border-[#0E1633] rounded-[1px]" />
                        <span className="text-[#047857] font-semibold">✓ {crit.positive}</span>
                      </div>
                      <div className="flex items-center gap-1 whitespace-nowrap mt-1">
                        <span className="inline-block w-2.5 h-2.5 border border-[#0E1633] rounded-[1px]" />
                        <span className="text-[#B91C1C]">✗ {crit.negative}</span>
                      </div>
                    </td>
                  ))}
                  <td className="py-3 px-2 border-t border-r border-[#CBD5E1] text-center font-mono text-[#64748B]">
                    ____
                  </td>
                  <td className="py-3 px-2 border-t border-r border-[#CBD5E1] text-center font-mono text-[#64748B]">
                    ____
                  </td>
                  <td className="py-3 px-2 border-t border-[#CBD5E1] text-center font-mono font-bold text-[#0E1633]">
                    ___/20
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Direct link + QR code to Calculateur de Note EPS Maroc */}
          <div className="mt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded border border-[#CBD5E1] bg-[#F8FAFF] p-2.5">
            <div className="space-y-1">
              <div className="text-[10px] font-bold text-[#0E1633]">
                Consulter ou imprimer la grille complète pour toute votre classe :
              </div>
              <p className="text-[9.5px] text-[#475569] leading-snug">
                Accédez au calculateur officiel sur ProfEPS.ma pour générer automatiquement la grille à 40 élèves adaptée au barème exact de votre niveau scolaire.
              </p>
              <a
                href="/calculateur-note-eps-maroc.html"
                className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#3347D6] underline underline-offset-2 hover:text-[#2434A8] print:no-underline"
              >
                Ouvrir le Calculateur de Note &amp; Grilles Complètes (profeps.ma/calculateur-note-eps-maroc.html)
              </a>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="text-right">
                <div className="font-mono text-[8.5px] font-bold text-[#0E1633]">SCANNER</div>
                <div className="text-[8px] text-[#475569]">Grille complète</div>
              </div>
              <img
                src={calcQrUri}
                alt="QR Code Calculateur de Note EPS Maroc"
                className="w-12 h-12 border border-[#CBD5E1] rounded p-0.5 bg-white"
              />
            </div>
          </div>
        </section>
      </div>

      <footer className="mt-2 flex items-center justify-between border-t border-[#E4E2DA] pt-1.5 text-[8.5px] text-[#475569]">
        <span className="font-semibold text-[#0E1633]">
          Le Grand Guide EPS · Fondé sur les OP 2007/2009 · ProfEPS.ma
        </span>
        <span className="font-mono tabular-nums">
          Chapitre {chapterFormatted} · Sécurité &amp; Grille Universelle
        </span>
      </footer>
    </article>
  );
};
