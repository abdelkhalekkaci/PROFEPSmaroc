import React from 'react';
import { EbookChapter } from '../../data/ebook/types';
import { getQrSvgDataUri } from '../../utils/qrSvg';

interface A4ChapterIntroPagesProps {
  chapter: EbookChapter;
}

const OBSERVATION_GENERATOR_URL = 'https://profeps.ma/generateur.html';
const EVALUATION_CALCULATOR_URL = 'https://profeps.ma/calculateur-note-eps-maroc.html';

export const A4ChapterOverviewPage: React.FC<A4ChapterIntroPagesProps> = ({ chapter }) => {
  const chapterFormatted = String(chapter.order).padStart(2, '0');
  const qrUri = getQrSvgDataUri(chapter.qrUrl);
  const shortLinkText = chapter.shortUrl || chapter.qrUrl.replace(/^https?:\/\//, '');

  return (
    <article
      className="a4-sheet text-[#0E1633] bg-white"
      aria-label={`Chapitre ${chapterFormatted} - Présentation ${chapter.name}`}
    >
      <div className="flex flex-col gap-2.5 flex-1">
        {/* Header */}
        <header className="flex items-start justify-between gap-4 border-b-2 border-[#0E1633] pb-2">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#3347D6]">
              Chapitre {chapterFormatted} · {chapter.category}
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#0E1633] mt-0.5">
              {chapter.name}
            </h2>
            <p className="text-[10.5px] text-[#475569] mt-0.5">
              20 Situations séquentielles expliquées &amp; schématisées · Passerelle Cycle 12 Séances
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="text-right">
              <div className="font-mono text-[10px] font-bold text-[#0E1633]">
                Code {chapter.shortCode}
              </div>
              <div className="text-[8.8px] text-[#475569] max-w-[140px] leading-tight">
                {chapter.qrLabel}
              </div>
              <a
                href={chapter.qrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block font-mono text-[8px] font-bold text-[#3347D6] underline underline-offset-2 print:no-underline"
              >
                {shortLinkText}
              </a>
            </div>
            <a href={chapter.qrUrl} target="_blank" rel="noopener noreferrer" className="shrink-0">
              <img
                src={qrUri}
                alt={`QR ${chapter.name}`}
                className="w-12 h-12 border border-[#E4E2DA] rounded p-0.5 bg-white"
              />
            </a>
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
                className="rounded border border-[#E4E2DA] bg-[#FBFAF7] px-2.5 py-1.5"
              >
                <div className="font-mono text-[9px] font-bold text-[#3347D6] tabular-nums">
                  Fiches {chapter.shortCode}-{String(idx * 5 + 1).padStart(2, '0')} →{' '}
                  {String((idx + 1) * 5).padStart(2, '0')}
                </div>
                <div className="text-[10px] font-bold text-[#0E1633] leading-snug mt-0.5">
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
            <p className="text-[9.5px] font-semibold text-[#3347D6] bg-[#F8FAFF] border border-[#E2E8F0] rounded px-2 py-1 mb-1.5">
              {chapter.overview.dimensions}
            </p>
            <ul className="space-y-1 text-[9.5px] leading-snug text-[#1E293B]">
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
            <ul className="space-y-1.5 text-[9.5px] leading-snug text-[#0E1633]">
              {chapter.overview.warmups.map((w, i) => (
                <li key={i} className="flex gap-1.5">
                  <span className="font-mono font-bold text-[#B45309] shrink-0">0{i + 1}.</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 12-Session Cycle Plan with explicit Sheet Cross-Reference Matrix */}
        <section className="flex-1 flex flex-col">
          <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#0E1633] mb-1.5">
            Matrice Cycle d’Apprentissage (12 Séances) &amp; Fiches à Mobiliser
          </div>
          <div className="border border-[#CBD5E1] rounded overflow-hidden">
            <table className="w-full text-left border-collapse text-[9.2px]">
              <thead>
                <tr className="bg-[#0E1633] text-white">
                  <th className="py-1.5 px-2 font-mono w-14">Séance</th>
                  <th className="py-1.5 px-2 w-24">Phase</th>
                  <th className="py-1.5 px-2">Objectif &amp; Dominante Pédagogique</th>
                  <th className="py-1.5 px-2 font-mono text-right w-32">Fiches à mobiliser</th>
                </tr>
              </thead>
              <tbody>
                {chapter.overview.cyclePlan.map((row, idx) => (
                  <tr
                    key={row.session}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FBFAF7]'}
                  >
                    <td className="py-1 px-2 font-mono font-bold text-[#3347D6] border-t border-[#E4E2DA] tabular-nums">
                      S{String(row.session).padStart(2, '0')}
                    </td>
                    <td className="py-1 px-2 font-semibold text-[#475569] border-t border-[#E4E2DA]">
                      {row.phase || (row.session === 1 ? 'Diagnostic' : row.session >= 12 ? 'Évaluation' : 'Apprentissage')}
                    </td>
                    <td className="py-1 px-2 text-[#0E1633] border-t border-[#E4E2DA]">
                      {row.focus}
                    </td>
                    <td className="py-1 px-2 text-right font-mono font-bold text-[#0E1633] border-t border-[#E4E2DA] whitespace-nowrap">
                      {row.sheets?.join(' / ') || `${chapter.shortCode}-01`}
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
          Le Grand Guide EPS : +300 Situations d’Apprentissages · OP 2007/2009 · ProfEPS.ma
        </span>
        <span className="font-mono tabular-nums">
          Chapitre {chapterFormatted} · Référentiel &amp; Cycle 12 Séances
        </span>
      </footer>
    </article>
  );
};

export const A4ChapterGridAndSafetyPage: React.FC<A4ChapterIntroPagesProps> = ({ chapter }) => {
  const chapterFormatted = String(chapter.order).padStart(2, '0');
  const obsQrUri = getQrSvgDataUri(OBSERVATION_GENERATOR_URL);
  const evalQrUri = getQrSvgDataUri(EVALUATION_CALCULATOR_URL);
  const criteriaLine = (
    chapter.evaluationGrid.criteriaSummary ||
    `${chapter.evaluationGrid.criteria.map((c, i) => `${i + 1}) ${c.name}`).join(' · ')} · Pondération OP 2007/2009.`
  ).replace(/^Critères utilisés\s*:\s*/i, '');

  return (
    <article
      className="a4-sheet text-[#0E1633] bg-white"
      aria-label={`Chapitre ${chapterFormatted} - Grille Universelle et Sécurité ${chapter.name}`}
    >
      <div className="flex flex-col gap-2.5 flex-1">
        {/* Header */}
        <header className="flex items-center justify-between gap-4 border-b-2 border-[#0E1633] pb-2">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#3347D6]">
              Chapitre {chapterFormatted} · {chapter.name}
            </div>
            <h2 className="font-display text-xl font-extrabold text-[#0E1633] mt-0.5">
              Sécurité, Inclusion &amp; Grille d’Observation / Évaluation
            </h2>
          </div>
          <span className="font-mono text-[11px] font-bold text-[#0E1633] border border-[#E4E2DA] rounded px-2 py-1 bg-[#FBFAF7]">
            {chapter.shortCode} · Modèle Universel
          </span>
        </header>

        {/* Sécurité & Prévention */}
        <section className="rounded border border-[#FECACA] bg-[#FFF5F5] p-2.5">
          <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#991B1B] mb-1">
            Règles Impératives de Sécurité &amp; Prévention
          </div>
          <ul className="space-y-1 text-[9.5px] leading-snug text-[#0E1633]">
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
          <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] p-2">
            <div className="text-[9px] font-bold uppercase tracking-wider text-[#3347D6] mb-1">
              Mixité &amp; Engagement
            </div>
            <p className="text-[9.3px] leading-snug text-[#1E293B]">
              {chapter.securityAndInclusion.inclusionGirls}
            </p>
          </div>
          <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] p-2">
            <div className="text-[9px] font-bold uppercase tracking-wider text-[#3347D6] mb-1">
              Élèves Dispensés (Rôles)
            </div>
            <p className="text-[9.3px] leading-snug text-[#1E293B]">
              {chapter.securityAndInclusion.exemptedStudents}
            </p>
          </div>
          <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] p-2">
            <div className="text-[9px] font-bold uppercase tracking-wider text-[#3347D6] mb-1">
              Classes Chargées
            </div>
            <p className="text-[9.3px] leading-snug text-[#1E293B]">
              {chapter.securityAndInclusion.largeClasses}
            </p>
          </div>
        </section>

        {/* GRILLE D'OBSERVATION ET D'ÉVALUATION UNIVERSELLE + LIGNE CRITÈRES UTILISÉS */}
        <section className="rounded-lg border-2 border-[#0E1633] bg-white p-2.5 flex-1 flex flex-col justify-between">
          <div>
            <div className="mb-2">
              <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#0E1633]">
                Grille d’Observation et d’Évaluation — {chapter.name} (Modèle 1 Ligne Universel)
              </div>
              <p className="text-[9px] text-[#475569] mt-0.5">
                Adaptable selon le niveau scolaire · Annexe imprimable à 40 élèves disponible en fin d’ouvrage (p. {635 + chapter.order}).
              </p>
            </div>

            {/* Ligne explicite des critères utilisés */}
            <div className="mb-2 rounded border border-[#DBEAFE] bg-[#F4F7FF] px-2.5 py-1.5 text-[9px] leading-snug text-[#0E1633]">
              <span className="font-bold uppercase tracking-wider text-[#3347D6] mr-1">
                Ligne des critères utilisés :
              </span>
              <span className="font-medium">{criteriaLine}</span>
            </div>

            <div className="overflow-x-auto border border-[#CBD5E1] rounded">
              <table className="w-full border-collapse text-left text-[9.2px]">
                <thead>
                  <tr className="bg-[#0E1633] text-white">
                    <th className="py-1.5 px-2 border-r border-[#334155] text-center w-8">N°</th>
                    <th className="py-1.5 px-2 border-r border-[#334155] min-w-[105px]">Nom &amp; Prénom</th>
                    <th className="py-1.5 px-2 border-r border-[#334155] text-center">
                      {chapter.evaluationGrid.perfLabel}
                      <div className="font-mono text-[7.5px] font-normal text-[#CBD5E1]">(___ pt)</div>
                    </th>
                    {chapter.evaluationGrid.criteria.map((crit) => (
                      <th key={crit.name} className="py-1.5 px-1.5 border-r border-[#334155] text-center">
                        {crit.name}
                      </th>
                    ))}
                    <th className="py-1.5 px-2 border-r border-[#334155] text-center">
                      {chapter.evaluationGrid.procLabel}
                      <div className="font-mono text-[7.5px] font-normal text-[#CBD5E1]">(___ pt)</div>
                    </th>
                    <th className="py-1.5 px-2 border-r border-[#334155] text-center">
                      Comport.
                      <div className="font-mono text-[7.5px] font-normal text-[#CBD5E1]">(___ pt)</div>
                    </th>
                    <th className="py-1.5 px-2 text-center w-14">Total /20</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white">
                    <td className="py-2.5 px-2 border-t border-r border-[#CBD5E1] text-center font-mono font-bold tabular-nums">
                      1
                    </td>
                    <td className="py-2.5 px-2 border-t border-r border-[#CBD5E1] text-[#64748B]">
                      ...................................
                    </td>
                    <td className="py-2.5 px-2 border-t border-r border-[#CBD5E1] text-center font-mono text-[#64748B]">
                      ____
                    </td>
                    {chapter.evaluationGrid.criteria.map((crit) => (
                      <td key={crit.name} className="py-1.5 px-1.5 border-t border-r border-[#CBD5E1] text-[8.2px]">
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
                    <td className="py-2.5 px-2 border-t border-r border-[#CBD5E1] text-center font-mono text-[#64748B]">
                      ____
                    </td>
                    <td className="py-2.5 px-2 border-t border-r border-[#CBD5E1] text-center font-mono text-[#64748B]">
                      ____
                    </td>
                    <td className="py-2.5 px-2 border-t border-[#CBD5E1] text-center font-mono font-bold text-[#0E1633]">
                      ___/20
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Dual QR + Links: Observation Generator vs Evaluation Calculator */}
          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="flex items-center justify-between gap-2 rounded border border-[#CBD5E1] bg-[#F8FAFF] p-2">
              <div className="min-w-0">
                <div className="text-[9.2px] font-extrabold text-[#3347D6] uppercase">
                  Grille d’Observation (Formatif)
                </div>
                <p className="text-[8.5px] text-[#475569] leading-snug mt-0.5">
                  Personnalisez et imprimez vos grilles d’observation par critères sur ProfEPS.ma.
                </p>
                <a
                  href={OBSERVATION_GENERATOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-0.5 font-mono text-[8.5px] font-bold text-[#3347D6] underline underline-offset-2 print:no-underline truncate"
                >
                  profeps.ma/generateur.html
                </a>
              </div>
              <a href={OBSERVATION_GENERATOR_URL} target="_blank" rel="noopener noreferrer" className="shrink-0">
                <img
                  src={obsQrUri}
                  alt="QR Code Générateur de Grille d'Observation"
                  className="w-11 h-11 border border-[#CBD5E1] rounded p-0.5 bg-white"
                />
              </a>
            </div>

            <div className="flex items-center justify-between gap-2 rounded border border-[#CBD5E1] bg-[#FFFDF5] p-2">
              <div className="min-w-0">
                <div className="text-[9.2px] font-extrabold text-[#B45309] uppercase">
                  Grille d’Évaluation (Calcul Note)
                </div>
                <p className="text-[8.5px] text-[#475569] leading-snug mt-0.5">
                  Calculez automatiquement la note /20 selon le barème exact de votre niveau scolaire.
                </p>
                <a
                  href={EVALUATION_CALCULATOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-0.5 font-mono text-[8.5px] font-bold text-[#B45309] underline underline-offset-2 print:no-underline truncate"
                >
                  profeps.ma/calculateur-note-eps-maroc.html
                </a>
              </div>
              <a href={EVALUATION_CALCULATOR_URL} target="_blank" rel="noopener noreferrer" className="shrink-0">
                <img
                  src={evalQrUri}
                  alt="QR Code Calculateur de Note EPS Maroc"
                  className="w-11 h-11 border border-[#CBD5E1] rounded p-0.5 bg-white"
                />
              </a>
            </div>
          </div>
        </section>
      </div>

      <footer className="mt-2 flex items-center justify-between border-t border-[#E4E2DA] pt-1.5 text-[8.5px] text-[#475569]">
        <span className="font-semibold text-[#0E1633]">
          Le Grand Guide EPS : +300 Situations d’Apprentissages · OP 2007/2009 · ProfEPS.ma
        </span>
        <span className="font-mono tabular-nums">
          Chapitre {chapterFormatted} · Sécurité &amp; Grille Universelle
        </span>
      </footer>
    </article>
  );
};

export const A4ClassObservationGridPage: React.FC<A4ChapterIntroPagesProps> = ({ chapter }) => {
  const chapterFormatted = String(chapter.order).padStart(2, '0');
  const obsQrUri = getQrSvgDataUri(OBSERVATION_GENERATOR_URL);
  const evalQrUri = getQrSvgDataUri(EVALUATION_CALCULATOR_URL);
  const criteriaLine = (
    chapter.evaluationGrid.criteriaSummary ||
    `${chapter.evaluationGrid.criteria.map((c, i) => `${i + 1}) ${c.name}`).join(' · ')}.`
  ).replace(/^Critères utilisés\s*:\s*/i, '');
  const rows = Array.from({ length: 40 }, (_, i) => i + 1);

  return (
    <article
      className="a4-sheet text-[#0E1633] bg-white"
      aria-label={`Annexe 40 élèves - Grille ${chapter.name}`}
    >
      <div className="flex flex-col gap-1.5 flex-1">
        <header className="flex items-start justify-between gap-3 border-b-2 border-[#0E1633] pb-1.5">
          <div>
            <div className="text-[9px] font-bold uppercase tracking-widest text-[#3347D6]">
              Annexe Imprimable (40 Élèves) · Chapitre {chapterFormatted} ({chapter.shortCode})
            </div>
            <h2 className="font-display text-lg font-extrabold text-[#0E1633] leading-tight">
              Grille de Classe — {chapter.name}
            </h2>
          </div>
          <div className="text-right font-mono text-[8.5px] text-[#475569] space-y-0.5">
            <div>Classe : ____________ · Date : ___/___/202_</div>
            <div>Cycle : ________ · Séance N° : ____</div>
          </div>
        </header>

        {/* Explicit Criteria Line */}
        <div className="rounded border border-[#DBEAFE] bg-[#F4F7FF] px-2 py-1 text-[8.2px] leading-tight text-[#0E1633]">
          <span className="font-bold uppercase text-[#3347D6]">Critères utilisés : </span>
          <span>{criteriaLine}</span>
        </div>

        {/* 40-Student Printable Table */}
        <div className="border border-[#0E1633] rounded overflow-hidden flex-1">
          <table className="w-full border-collapse text-left text-[7.5px]">
            <thead>
              <tr className="bg-[#0E1633] text-white">
                <th className="py-1 px-1 border-r border-[#334155] text-center w-6">N°</th>
                <th className="py-1 px-1.5 border-r border-[#334155] w-32">Nom &amp; Prénom</th>
                <th className="py-1 px-1 border-r border-[#334155] text-center">{chapter.evaluationGrid.perfLabel}</th>
                {chapter.evaluationGrid.criteria.map((c) => (
                  <th key={c.name} className="py-1 px-1 border-r border-[#334155] text-center">
                    {c.name}
                    <div className="font-normal text-[6.5px] text-[#CBD5E1]">✓ / ✗</div>
                  </th>
                ))}
                <th className="py-1 px-1 border-r border-[#334155] text-center">{chapter.evaluationGrid.procLabel}</th>
                <th className="py-1 px-1 border-r border-[#334155] text-center">Comp.</th>
                <th className="py-1 px-1 text-center w-10">/20</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((n, idx) => (
                <tr key={n} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FBFAF7]'}>
                  <td className="py-[2.2px] px-1 border-t border-r border-[#CBD5E1] text-center font-mono font-bold tabular-nums">
                    {n}
                  </td>
                  <td className="py-[2.2px] px-1.5 border-t border-r border-[#CBD5E1]" />
                  <td className="py-[2.2px] px-1 border-t border-r border-[#CBD5E1]" />
                  {chapter.evaluationGrid.criteria.map((c) => (
                    <td key={c.name} className="py-[2.2px] px-1 border-t border-r border-[#CBD5E1] text-center text-[#94A3B8]">
                      □ □
                    </td>
                  ))}
                  <td className="py-[2.2px] px-1 border-t border-r border-[#CBD5E1]" />
                  <td className="py-[2.2px] px-1 border-t border-r border-[#CBD5E1]" />
                  <td className="py-[2.2px] px-1 border-t border-[#CBD5E1]" />
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Dual QR Footer Bar */}
        <div className="grid grid-cols-2 gap-2 pt-0.5">
          <div className="flex items-center justify-between gap-2 rounded border border-[#CBD5E1] bg-[#F8FAFF] px-2 py-1">
            <div className="min-w-0">
              <div className="text-[8px] font-extrabold text-[#3347D6]">
                Observation (Générateur de Grilles)
              </div>
              <a
                href={OBSERVATION_GENERATOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[7.8px] font-bold text-[#3347D6] underline print:no-underline"
              >
                profeps.ma/generateur.html
              </a>
            </div>
            <img src={obsQrUri} alt="QR Observation" className="w-8 h-8 border border-[#CBD5E1] rounded bg-white shrink-0" />
          </div>

          <div className="flex items-center justify-between gap-2 rounded border border-[#CBD5E1] bg-[#FFFDF5] px-2 py-1">
            <div className="min-w-0">
              <div className="text-[8px] font-extrabold text-[#B45309]">
                Évaluation (Calculateur de Note)
              </div>
              <a
                href={EVALUATION_CALCULATOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[7.8px] font-bold text-[#B45309] underline print:no-underline"
              >
                profeps.ma/calculateur-note-eps-maroc.html
              </a>
            </div>
            <img src={evalQrUri} alt="QR Calculateur" className="w-8 h-8 border border-[#CBD5E1] rounded bg-white shrink-0" />
          </div>
        </div>
      </div>

      <footer className="mt-1 flex items-center justify-between border-t border-[#E4E2DA] pt-1 text-[8px] text-[#475569]">
        <span className="font-semibold text-[#0E1633]">
          Le Grand Guide EPS · Annexe {chapter.name} (40 Élèves) · ProfEPS.ma
        </span>
        <span className="font-mono tabular-nums">Page {635 + chapter.order} / 650</span>
      </footer>
    </article>
  );
};
