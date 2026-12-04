import React from 'react';
import { EBOOK_CHAPTERS, TOTAL_SITUATIONS_COUNT } from '../../data/ebook';
import { CourtType } from '../../data/ebook/types';
import { getQrSvgDataUri } from '../../utils/qrSvg';
import { TacticalDiagramSVG } from './TacticalDiagramSVG';
import coverArt from '../../assets/images/cover_sports_editorial_1796295133062.jpg';

const PROFEPS_TOOLS_QR = [
  {
    title: 'Générateur de Grilles d’Observation',
    desc: 'Créez des fiches d’observation formative par critères prêtes à imprimer.',
    url: 'https://profeps.ma/generateur.html',
    shortUrl: 'profeps.ma/generateur.html',
  },
  {
    title: 'Calculateur de Note & Évaluation',
    desc: 'Calculez les notes /20 selon les barèmes officiels par niveau scolaire.',
    url: 'https://profeps.ma/calculateur-note-eps-maroc.html',
    shortUrl: 'profeps.ma/calculateur-note-eps-maroc.html',
  },
  {
    title: 'Calculateur VMA & Allures',
    desc: 'Temps de passage aux 100 m / 200 m et groupes d’allure par % VMA.',
    url: 'https://profeps.ma/calculateur-vma.html',
    shortUrl: 'profeps.ma/calculateur-vma.html',
  },
  {
    title: 'Générateur Intermittent HIIT & COD',
    desc: 'Planifiez vos circuits 20"-10", 30"-30" et séances PPG pour le plateau.',
    url: 'https://profeps.ma/generateur-intermittent-hiit-cod.html',
    shortUrl: 'profeps.ma/generateur-intermittent-hiit-cod.html',
  },
];

export const EbookCoverPage: React.FC = () => {
  const hbThumb = EBOOK_CHAPTERS[0]?.situations[0]?.diagram;
  const bbThumb = EBOOK_CHAPTERS[1]?.situations[0]?.diagram;
  const vbThumb = EBOOK_CHAPTERS[2]?.situations[0]?.diagram;

  return (
    <article
      className="a4-sheet bg-[#0E1633] text-white border-none"
      aria-label="Couverture - Le Grand Guide EPS : +300 Situations d'Apprentissages"
    >
      <div className="flex flex-col justify-between flex-1 p-4 border border-[#24304F] rounded-lg">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#FFB300]">
          <span>ProfEPS.ma · Édition v2.0 — Décembre 2026</span>
          <span>OP Nov. 2007 (Lycée) · OP Août 2009 (Collège)</span>
        </div>

        <div className="my-auto space-y-4 py-2">
          {/* Editorial Collage: Central Sport Illustration + 3 Tactical Vector Diagram Previews */}
          <div className="grid grid-cols-12 gap-3 items-stretch">
            <div className="col-span-8 rounded-xl overflow-hidden border-2 border-[#3347D6] shadow-2xl bg-[#131E3A] flex flex-col">
              <img
                src={coverArt}
                alt="Illustrations sportives Le Grand Guide EPS"
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[125mm] object-cover block"
              />
            </div>
            <div className="col-span-4 flex flex-col justify-between gap-2">
              {[
                { label: 'HB-01 · Étoile 5 postes', spec: hbThumb },
                { label: 'BB-01 · Dribble & Appuis', spec: bbThumb },
                { label: 'VB-01 · Triangle Passe', spec: vbThumb },
              ].map(
                (item) =>
                  item.spec && (
                    <div
                      key={item.label}
                      className="rounded-lg border border-[#3347D6]/70 bg-[#131E3A] p-1.5 flex-1 flex flex-col justify-between"
                    >
                      <div className="font-mono text-[8px] font-bold text-[#FFB300] mb-1 truncate">
                        {item.label}
                      </div>
                      <TacticalDiagramSVG spec={item.spec} thumbnail />
                    </div>
                  )
              )}
            </div>
          </div>

          <div className="space-y-2 text-center max-w-2xl mx-auto">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8FA0FF] font-bold">
              15 Disciplines (incl. PPG &amp; Jeux Ludiques) · +{TOTAL_SITUATIONS_COUNT} Fiches FR + 300 Pages Arabe Fossha
            </div>
            <h1 className="font-display text-3xl sm:text-[34px] font-extrabold tracking-tight text-white leading-[1.08]">
              Le Grand Guide EPS :<br />
              +{TOTAL_SITUATIONS_COUNT} Situations d’Apprentissages
            </h1>
            <div className="text-base font-display font-bold text-[#FFB300]">
              Sports Collectifs · Athlétisme · Gymnastique · PPG &amp; Jeux Ludiques (FR / Arabe Fossha)
            </div>
            <p className="text-xs sm:text-[13px] text-[#CBD5E1] leading-relaxed">
              Édition bilingue de 650 pages A4 : chaque fiche pédagogique en français (3 grands blocs
              aérés, minutage et schéma séquentiel Étape 1 → 2 → 3) est immédiatement suivie de sa
              page explicative complète en arabe fossha, avec cycles 12 séances et 15 grilles 40 élèves.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 border-t border-[#24304F] pt-3 text-center">
          <div>
            <div className="font-mono text-lg font-bold text-[#FFB300] tabular-nums">15</div>
            <div className="text-[9px] uppercase tracking-wider text-[#94A3B8]">APS (incl. PPG &amp; Jeux)</div>
          </div>
          <div>
            <div className="font-mono text-lg font-bold text-[#FFB300] tabular-nums">300+300</div>
            <div className="text-[9px] uppercase tracking-wider text-[#94A3B8]">Fiches FR + Pages AR</div>
          </div>
          <div>
            <div className="font-mono text-lg font-bold text-[#FFB300] tabular-nums">650</div>
            <div className="text-[9px] uppercase tracking-wider text-[#94A3B8]">Pages A4 Bilingues</div>
          </div>
          <div>
            <div className="font-mono text-lg font-bold text-[#FFB300] tabular-nums">15</div>
            <div className="text-[9px] uppercase tracking-wider text-[#94A3B8]">Grilles 40 Élèves</div>
          </div>
        </div>
      </div>
    </article>
  );
};

export const EbookMethodologyAndLegendPage: React.FC = () => {
  return (
    <article
      className="a4-sheet text-[#0E1633] bg-white"
      aria-label="Mode d'emploi, Auteur, Licences et Légende des schémas"
    >
      <div className="flex flex-col gap-2.5 flex-1">
        <header className="border-b-2 border-[#0E1633] pb-1.5">
          <div className="text-[9.5px] font-bold uppercase tracking-widest text-[#3347D6]">
            Préambule Méthodologique, Auteur &amp; Droits d’Usage
          </div>
          <h2 className="font-display text-2xl font-extrabold text-[#0E1633] mt-0.5">
            Mode d’Emploi &amp; Légende Unifiée des Schémas
          </h2>
        </header>

        {/* Author + Licenses */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] p-2.5">
            <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#3347D6] mb-1">
              À propos de l’auteur &amp; Édition ProfEPS.ma
            </div>
            <p className="text-[9.5px] leading-snug text-[#1E293B]">
              <strong>Abdelkhalek ELBOUDANI</strong> — Professeur d’Éducation Physique et Sportive au
              Maroc et fondateur de <strong>ProfEPS.ma</strong>. Contact :{' '}
              <span className="font-mono text-[#3347D6]">profepsma@gmail.com</span>.
            </p>
            <p className="text-[9px] leading-snug text-[#475569] mt-1">
              Ressource pédagogique indépendante (document non officiel MENPS), conçue en appui
              pratique des OP Nov. 2007 (Lycée) et OP Août 2009 (Collège) pour enseignants et
              candidats CRMEF.
            </p>
          </div>

          <div className="rounded border border-[#E4E2DA] bg-[#FFFDF5] p-2.5">
            <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#047857] mb-1">
              Licences d’Utilisation (Individuelle vs Établissement)
            </div>
            <p className="text-[9.3px] leading-snug text-[#1E293B]">
              <strong>• Licence Individuelle :</strong> Usage personnel sur ordinateur,
              tablette et impression papier pour la préparation et l’animation de vos propres classes.
            </p>
            <p className="text-[9.3px] leading-snug text-[#1E293B] mt-1">
              <strong>• Licence Établissement / Équipe :</strong> Partage autorisé entre
              tous les professeurs d’EPS d’un même collège ou lycée. Revente commerciale interdite.
            </p>
          </div>
        </section>

        {/* 3-Bloc + 3-Step Architecture + Arabic Page */}
        <section className="rounded border border-[#CBD5E1] bg-white p-2.5">
          <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#0E1633] mb-1">
            Architecture Bilingue FR / AR d’une Situation (3 Blocs + Schéma + Page Arabe Fossha)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[9.2px] leading-snug text-[#1E293B]">
            <p>
              <strong>Bloc 1 · Intention, Timing &amp; Dispositif :</strong> Objectif, but élève,
              durée totale, séries, récupérations, rotations et organisation spatiale.
            </p>
            <p>
              <strong>Bloc 2 · Consignes, Variables &amp; Moyens :</strong> Consignes d’action,
              variables (simplifier / complexifier) et adaptation sans matériel spécifique.
            </p>
            <p>
              <strong>Bloc 3 &amp; Grand Schéma (3 Vignettes) :</strong> Critères réunis, 3 niveaux,
              remédiations et bande horizontale Étape 1 → Étape 2 → Étape 3.
            </p>
            <p>
              <strong>Page suivante (Arabe Fossha) :</strong> Déroulement détaillé étape par étape,
              consignes clés, sécurité et rappel visuel 3 étapes en arabe.
            </p>
          </div>
        </section>

        {/* Unified Legend */}
        <section className="rounded-lg border-2 border-[#0E1633] bg-[#F8FAFF] p-2.5">
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0E1633] mb-1.5">
            Légende Unifiée des Schémas Tactiques (Vue de Dessus)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[9.3px]">
            <div className="flex items-center gap-2 bg-white border border-[#E4E2DA] rounded p-1.5">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#3347D6] text-white font-bold text-[9px]">A</span>
              <span><strong>Attaquant / Coureur</strong></span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-[#E4E2DA] rounded p-1.5">
              <span className="inline-flex items-center justify-center w-5 h-5 bg-[#DC2626] text-white font-bold text-[9px]" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}>D</span>
              <span><strong>Défenseur / Chasseur</strong></span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-[#E4E2DA] rounded p-1.5">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#FFB300] border border-[#0E1633] text-[#0E1633] font-bold text-[9px]">P</span>
              <span><strong>Passeur / Joker / Appui</strong></span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-[#E4E2DA] rounded p-1.5">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#0E1633] border-2 border-[#FFB300] text-[#FFB300] font-bold text-[8.5px]">G</span>
              <span><strong>Gardien / Juge</strong></span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-[#E4E2DA] rounded p-1.5">
              <span className="inline-flex items-center justify-center w-5 h-5 bg-[#059669] text-white font-bold text-[9px] rotate-45"><span className="-rotate-45">C</span></span>
              <span><strong>Coach / Parade</strong></span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-[#E4E2DA] rounded p-1.5">
              <span className="font-mono font-bold text-[#0E1633] text-[8.5px]">──▶ - -▶ ~~~▶</span>
              <span>Course · Passe/Tir · Dribble</span>
            </div>
          </div>
        </section>

        {/* ProfEPS Tools QRs + Clickable Short Links */}
        <section className="rounded border border-[#E4E2DA] bg-white p-2.5 mt-auto">
          <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#3347D6] mb-1.5">
            Écosystème Numérique ProfEPS.ma (QR Codes &amp; Liens Cliquables)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {PROFEPS_TOOLS_QR.map((tool) => (
              <div key={tool.url} className="flex items-center gap-2 border border-[#E4E2DA] rounded p-1.5 bg-[#FBFAF7]">
                <a href={tool.url} target="_blank" rel="noopener noreferrer" className="shrink-0">
                  <img
                    src={getQrSvgDataUri(tool.url)}
                    alt={`QR ${tool.title}`}
                    className="w-10 h-10 border border-[#CBD5E1] rounded p-0.5 bg-white"
                  />
                </a>
                <div className="min-w-0">
                  <div className="text-[9.2px] font-bold text-[#0E1633] leading-tight">{tool.title}</div>
                  <p className="text-[8.2px] text-[#475569] leading-snug mt-0.5">{tool.desc}</p>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[8px] font-bold text-[#3347D6] underline print:no-underline"
                  >
                    {tool.shortUrl}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="mt-2 flex items-center justify-between border-t border-[#E4E2DA] pt-1 text-[8.5px] text-[#475569]">
        <span className="font-semibold text-[#0E1633]">
          Le Grand Guide EPS : +300 Situations d’Apprentissages · ProfEPS.ma
        </span>
        <span className="font-mono">Page 2 / 650 · Préambule &amp; Légende</span>
      </footer>
    </article>
  );
};

export const EbookBibliographyPage: React.FC = () => {
  return (
    <article
      className="a4-sheet text-[#0E1633] bg-white"
      aria-label="Bibliographie et Référentiels Officiels ProfEPS.ma"
    >
      <div className="flex flex-col gap-3 flex-1">
        <header className="border-b-2 border-[#0E1633] pb-2">
          <div className="text-[10px] font-bold uppercase tracking-widest text-[#3347D6]">
            Ancrage Institutionnel, Scientifique &amp; Réglementaire
          </div>
          <h2 className="font-display text-2xl font-extrabold text-[#0E1633] mt-0.5">
            Bibliographie &amp; Référentiels Officiels ProfEPS.ma
          </h2>
        </header>

        <section className="rounded border border-[#CBD5E1] bg-[#FBFAF7] p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#3347D6] mb-1.5">
            1. Textes Officiels &amp; Cadre Institutionnel Marocain (EPS &amp; Sport Scolaire)
          </div>
          <ul className="space-y-1.5 text-[9.5px] leading-snug text-[#1E293B]">
            <li>
              • <strong>Orientations Pédagogiques et Programmes de l’EPS — Enseignement Secondaire Qualifiant</strong>{' '}
              (MENPS, Novembre 2007 — Modules d’acquisition et d’adaptation motrice).
            </li>
            <li>
              • <strong>Orientations Pédagogiques et Programmes de l’EPS — Enseignement Secondaire Collégial</strong>{' '}
              (MENPS, Août 2009 — Compétences méthodologiques, tactiques et motrices).
            </li>
            <li>
              • <strong>Loi-Cadre n° 51.17</strong> relative au système d’éducation, de formation et de
              recherche scientifique (équité, qualité, inclusion et autonomie des apprentissages).
            </li>
            <li>
              • <strong>Notes d’orientation et règlements du sport scolaire marocain</strong> (MENPS / FRMSS —
              encadrement, sécurité et organisation des cycles et compétitions scolaires).
            </li>
          </ul>
        </section>

        <section className="rounded border border-[#CBD5E1] bg-white p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#047857] mb-1.5">
            2. Didactique des APS, Apprentissage Moteur &amp; Physiologie de l’Effort
          </div>
          <ul className="space-y-1.5 text-[9.5px] leading-snug text-[#1E293B]">
            <li>
              • <strong>Pierre Parlebas</strong> — <em>Jeux, sports et sociétés : Lexique de praxiologie motrice</em>{' '}
              (Éditions INSEP, Paris, 1999).
            </li>
            <li>
              • <strong>Claude Bayer</strong> — <em>L’enseignement des jeux sportifs collectifs</em>{' '}
              (Éditions Vigot, Paris, 1995 — Principes opérationnels d’attaque et de défense).
            </li>
            <li>
              • <strong>Jean-Pierre Famose</strong> — <em>Apprentissage moteur et difficulté de la tâche</em>{' '}
              (Éditions INSEP, Paris, 1990 — Aménagement du milieu et variables didactiques).
            </li>
            <li>
              • <strong>D. Bunker &amp; R. Thorpe</strong> — <em>A Model for the Teaching of Games in Secondary Schools</em>{' '}
              (Bulletin of Physical Education, 1982 — Approche TGfU).
            </li>
            <li>
              • <strong>L. Léger &amp; R. Boucher</strong> — <em>An indirect continuous running multistage field test</em>{' '}
              (CJASS, 1980) &amp; <strong>G. Cazorla</strong> — <em>Protocole VAMEVAL</em> (AREAPS, 1990).
            </li>
            <li>
              • <strong>J. Daniels</strong> — <em>Daniels’ Running Formula</em> (Human Kinetics, 2014) ·{' '}
              <strong>M. Buchheit &amp; P. Laursen</strong> — <em>HIIT &amp; ASR</em> (Sports Medicine, 2013) ·{' '}
              <strong>C. Foster et al.</strong> (JSCR, 2001) · <strong>M. Karvonen et al.</strong> (1957).
            </li>
          </ul>
        </section>

        <section className="rounded border border-[#CBD5E1] bg-[#FFFDF5] p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#B45309] mb-1.5">
            3. Fédérations Internationales &amp; Règlements Sportifs de Référence
          </div>
          <p className="text-[9.5px] leading-relaxed text-[#1E293B]">
            Règlements techniques adaptés au contexte scolaire d’après les publications officielles :{' '}
            <strong>IHF</strong> (Handball), <strong>FIBA</strong> (Basketball), <strong>FIVB</strong>{' '}
            (Volleyball), <strong>IFAB / FIFA</strong> (Football), <strong>World Rugby</strong> (Rugby Tag
            scolaire sans plaquage), <strong>BWF</strong> (Badminton — hauteur de service 1,15 m, couloirs
            5,18 m / 6,10 m), <strong>FIG</strong> (Gymnastique au sol) et <strong>World Athletics</strong>{' '}
            (Courses, Relais, Sauts et Lancers).
          </p>
        </section>

        <section className="rounded border border-[#DBEAFE] bg-[#F4F7FF] p-3 mt-auto flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[9.5px] font-extrabold text-[#0E1633]">
              Bibliothèque Numérique &amp; Référentiels en Ligne ProfEPS.ma
            </div>
            <p className="text-[8.8px] text-[#475569] mt-0.5">
              Retrouvez les textes intégraux, articles didactiques et fiches de préparation CRMEF :
            </p>
            <div className="mt-1 flex flex-wrap gap-3 font-mono text-[8.5px] font-bold text-[#3347D6]">
              <a href="https://profeps.ma/a-propos.html" target="_blank" rel="noopener noreferrer" className="underline print:no-underline">
                profeps.ma/a-propos.html
              </a>
              <a href="https://profeps.ma/bibliotheque-numerique-eps.html" target="_blank" rel="noopener noreferrer" className="underline print:no-underline">
                profeps.ma/bibliotheque-numerique-eps.html
              </a>
            </div>
          </div>
          <img
            src={getQrSvgDataUri('https://profeps.ma/bibliotheque-numerique-eps.html')}
            alt="QR Bibliothèque ProfEPS"
            className="w-11 h-11 border border-[#CBD5E1] rounded p-0.5 bg-white shrink-0"
          />
        </section>
      </div>

      <footer className="mt-2 flex items-center justify-between border-t border-[#E4E2DA] pt-1 text-[8.5px] text-[#475569]">
        <span className="font-semibold text-[#0E1633]">
          Le Grand Guide EPS : +300 Situations d’Apprentissages · ProfEPS.ma
        </span>
        <span className="font-mono">Page 3 / 650 · Bibliographie</span>
      </footer>
    </article>
  );
};

interface TableOfContentsProps {
  onSelectChapter?: (chapterId: CourtType) => void;
  onSelectClassGrid?: (chapterId: CourtType) => void;
  onSelectIndex?: () => void;
}

export const EbookTableOfContentsPage: React.FC<TableOfContentsProps> = ({
  onSelectChapter,
  onSelectIndex,
}) => {
  return (
    <article
      className="a4-sheet text-[#0E1633] bg-white"
      aria-label="Sommaire Général - 15 Chapitres et +300 Situations"
    >
      <div className="flex flex-col gap-2 flex-1">
        <header className="flex items-end justify-between border-b-2 border-[#0E1633] pb-1.5">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#3347D6]">
              Index Intégral de l’Ouvrage (650 Pages A4 · Bilingue FR / Arabe Fossha)
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#0E1633] mt-0.5">
              Sommaire Général (+{TOTAL_SITUATIONS_COUNT} Situations FR + AR)
            </h2>
          </div>
          <span className="font-mono text-[9.5px] font-bold text-[#475569]">
            Pages liminaires : p. 1–4
          </span>
        </header>

        <div className="border border-[#CBD5E1] rounded overflow-hidden flex-1">
          <table className="w-full text-left border-collapse text-[8.9px]">
            <thead>
              <tr className="bg-[#0E1633] text-white">
                <th className="py-1.5 px-2 font-mono w-9">N°</th>
                <th className="py-1.5 px-2 w-40">Discipline (APS)</th>
                <th className="py-1.5 px-2">4 Thèmes Techniques (20 FR + 20 Pages AR)</th>
                <th className="py-1.5 px-2 text-right font-mono w-20">Fiches</th>
                <th className="py-1.5 px-2 text-right font-mono w-20">Pages</th>
              </tr>
            </thead>
            <tbody>
              {EBOOK_CHAPTERS.map((chap, idx) => {
                const startPage = 5 + idx * 42;
                const endPage = startPage + 41;
                return (
                  <tr key={chap.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FBFAF7]'}>
                    <td className="py-1.5 px-2 font-mono font-bold text-[#3347D6] border-t border-[#E4E2DA] tabular-nums align-top">
                      {String(chap.order).padStart(2, '0')}
                    </td>
                    <td className="py-1.5 px-2 border-t border-[#E4E2DA] align-top">
                      {onSelectChapter ? (
                        <button
                          type="button"
                          onClick={() => onSelectChapter(chap.id)}
                          className="text-left font-bold text-[#0E1633] hover:text-[#3347D6] hover:underline"
                        >
                          {chap.name}
                        </button>
                      ) : (
                        <div className="font-bold text-[#0E1633]">{chap.name}</div>
                      )}
                      <div className="text-[7.8px] text-[#475569] leading-tight">{chap.category}</div>
                    </td>
                    <td className="py-1.5 px-2 text-[8.3px] text-[#1E293B] border-t border-[#E4E2DA] leading-snug align-top">
                      {chap.themes.join(' · ')}
                    </td>
                    <td className="py-1.5 px-2 text-right font-mono font-semibold text-[#0E1633] border-t border-[#E4E2DA] tabular-nums whitespace-nowrap align-top">
                      {chap.shortCode}-01→20
                    </td>
                    <td className="py-1.5 px-2 text-right font-mono font-bold text-[#3347D6] border-t border-[#E4E2DA] tabular-nums whitespace-nowrap align-top">
                      p. {startPage}–{endPage}
                    </td>
                  </tr>
                );
              })}

              {/* Annexes rows clearly separated */}
              <tr className="bg-[#F4F7FF] border-t-2 border-[#0E1633]">
                <td className="py-1.5 px-2 font-mono font-bold text-[#3347D6]">IDX</td>
                <td className="py-1.5 px-2 font-bold text-[#0E1633]" colSpan={2}>
                  {onSelectIndex ? (
                    <button
                      type="button"
                      onClick={onSelectIndex}
                      className="font-bold text-[#0E1633] hover:text-[#3347D6] hover:underline"
                    >
                      Index Thématique Transversal (Accès rapide par compétence motrice)
                    </button>
                  ) : (
                    'Index Thématique Transversal (Accès rapide par compétence motrice)'
                  )}
                </td>
                <td className="py-1.5 px-2 text-right font-mono text-[#475569]">15 APS</td>
                <td className="py-1.5 px-2 text-right font-mono font-bold text-[#3347D6]">p. 635</td>
              </tr>
              <tr className="bg-[#FFFDF5] border-t border-[#E4E2DA]">
                <td className="py-1.5 px-2 font-mono font-bold text-[#B45309]">ANX</td>
                <td className="py-1.5 px-2 font-bold text-[#0E1633]" colSpan={2}>
                  Annexes Imprimables : 15 Grilles de Classe Prêtes à Remplir (40 Élèves / APS)
                </td>
                <td className="py-1.5 px-2 text-right font-mono text-[#475569]">40 lignes</td>
                <td className="py-1.5 px-2 text-right font-mono font-bold text-[#B45309] whitespace-nowrap">
                  p. 636–650
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <footer className="mt-2 flex items-center justify-between border-t border-[#E4E2DA] pt-1 text-[8.5px] text-[#475569]">
        <span className="font-semibold text-[#0E1633]">
          Le Grand Guide EPS : +300 Situations d’Apprentissages · ProfEPS.ma
        </span>
        <span className="font-mono tabular-nums">Page 4 / 650 · Sommaire Paginé</span>
      </footer>
    </article>
  );
};

const THEMATIC_INDEX_GROUPS = [
  {
    axis: 'Passes, Réceptions & Continuité de Balle',
    desc: 'Prise d’information, passe tendue, passe-et-va, conservation en supériorité numérique.',
    refs: 'HB-01 à 05 · BB-06 à 10 · VB-01 à 10 · FB-06 à 10 · RG-01 à 05',
  },
  {
    axis: 'Tir, Finition, Smash & Zone de Marque',
    desc: 'Appuis de tir, tir en suspension, lay-up, finition sous pression, smash et amorti.',
    refs: 'HB-06 à 10 · BB-11 à 15 · VB-16 à 20 · FB-11 à 15 · BD-16 à 20',
  },
  {
    axis: 'Démarquage, Jeu sans Ballon & Exploitation d’Espaces',
    desc: 'Création de couloirs, appel/contre-appel, fixation-renversement, jeu en largeur.',
    refs: 'HB-11 à 15 · BB-01 à 05 · FB-01 à 05 · RG-06 à 15 · BD-06 à 15',
  },
  {
    axis: 'Défense, Repli, Interception & Gardien',
    desc: 'Cadrage du porteur, défense alignée, contre, rebond défensif et relance rapide.',
    refs: 'HB-16 à 20 · BB-16 à 20 · FB-16 à 20 · RG-16 à 20 · BD-01 à 05',
  },
  {
    axis: 'Vitesse, Réaction, Relais & Explosivité',
    desc: 'Mise en action, fréquence/amplitude, transmission de témoin dans la zone des 20 m.',
    refs: 'CV-01 à 20 · CR-01 à 20 · PP-16 à 20',
  },
  {
    axis: 'Endurance VMA, Gestion d’Allure & Circuit PPG',
    desc: 'Tests VMA, paliers d’allure, intermittent 20"-10" / 30"-30" et gainage fonctionnel.',
    refs: 'CD-01 à 20 · PP-01 à 15',
  },
  {
    axis: 'Gymnastique Sécurisée & Enchaînement au Sol',
    desc: 'Roulades sécurisées, équilibres, sauts gymniques, parade active et enchaînements codifiés.',
    refs: 'GY-01 à 20',
  },
  {
    axis: 'Sauts Athlétiques & Lancers Techniques',
    desc: 'Étalonnage d’élan, impulsion vers le haut, ciseau/Fosbury, poussée globale du poids.',
    refs: 'SL-01 à 20 · SH-01 à 20 · LP-01 à 20',
  },
  {
    axis: 'Jeux Ludiques, Coopération & Opposition Adaptée',
    desc: 'Situations collectives motivantes, arbitrage élève et gestion des grands groupes.',
    refs: 'JL-01 à 20',
  },
];

export const EbookThematicIndexPage: React.FC = () => {
  return (
    <article
      className="a4-sheet text-[#0E1633] bg-white"
      aria-label="Index Thématique Transversal"
    >
      <div className="flex flex-col gap-2.5 flex-1">
        <header className="border-b-2 border-[#0E1633] pb-2">
          <div className="text-[10px] font-bold uppercase tracking-widest text-[#3347D6]">
            Repérage Rapide par Dominante Motrice &amp; Tactique
          </div>
          <h2 className="font-display text-2xl font-extrabold text-[#0E1633] mt-0.5">
            Index Thématique Transversal (+300 Fiches)
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-2 flex-1">
          {THEMATIC_INDEX_GROUPS.map((grp, idx) => (
            <div
              key={grp.axis}
              className="rounded border border-[#CBD5E1] bg-[#FBFAF7] px-3 py-2 flex flex-col justify-between"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="font-display text-sm font-extrabold text-[#0E1633]">
                  {idx + 1}. {grp.axis}
                </div>
                <span className="font-mono text-[8.8px] font-bold text-[#3347D6]">
                  {grp.refs}
                </span>
              </div>
              <p className="text-[9.3px] text-[#475569] mt-0.5">{grp.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <footer className="mt-2 flex items-center justify-between border-t border-[#E4E2DA] pt-1 text-[8.5px] text-[#475569]">
        <span className="font-semibold text-[#0E1633]">
          Le Grand Guide EPS : +300 Situations d’Apprentissages · ProfEPS.ma
        </span>
        <span className="font-mono tabular-nums">Page 635 / 650 · Index Thématique</span>
      </footer>
    </article>
  );
};
