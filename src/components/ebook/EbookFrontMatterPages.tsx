import React from 'react';
import { EBOOK_CHAPTERS, TOTAL_SITUATIONS_COUNT } from '../../data/ebook';
import { getQrSvgDataUri } from '../../utils/qrSvg';
import coverArt from '../../assets/images/ebook_cover_atlas_1796230607378.jpg';

const PROFEPS_TOOLS_QR = [
  {
    title: 'Calculateur de Note & Grilles Complètes',
    desc: 'Générez et imprimez les grilles d’observation complètes pour toute la classe selon votre niveau scolaire.',
    url: 'https://profeps.ma/calculateur-note-eps-maroc.html',
  },
  {
    title: 'Calculateur VMA & Allures',
    desc: 'Calculez instantanément les temps de passage aux 100 m / 200 m et les groupes d’allure par % VMA.',
    url: 'https://profeps.ma/calculateur-vma.html',
  },
  {
    title: 'Générateur Intermittent HIIT & COD',
    desc: 'Planifiez vos séances 30"-30", 15"-15", Tabata et circuits PPG prêts pour le plateau sportif.',
    url: 'https://profeps.ma/generateur-intermittent-hiit-cod.html',
  },
  {
    title: 'Portail des APS & Cycles EPS',
    desc: 'Retrouvez les fiches ressources, vidéos et synthèses réglementaires des 15 disciplines.',
    url: 'https://profeps.ma/hub-aps-sports-eps-maroc.html',
  },
];

export const EbookCoverPage: React.FC = () => {
  return (
    <article
      className="a4-sheet bg-[#0E1633] text-white border-none"
      aria-label="Couverture - Le Grand Guide EPS : 300 Situations d'Apprentissage"
    >
      <div className="flex flex-col justify-between flex-1 p-4 border border-[#24304F] rounded-lg">
        <div className="flex items-center justify-between text-[10.5px] font-mono uppercase tracking-widest text-[#FFB300]">
          <span>ProfEPS.ma · Édition Numérique Intégrale</span>
          <span>Fondé sur les OP 2007/2009</span>
        </div>

        <div className="my-auto grid grid-cols-1 gap-6 items-center text-center py-4">
          <div className="mx-auto w-[115mm] max-w-full rounded-xl overflow-hidden border-2 border-[#3347D6] shadow-2xl bg-[#131E3A]">
            <img
              src={coverArt}
              alt="Couverture officielle Le Grand Guide EPS"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover block"
            />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <div className="text-xs font-mono uppercase tracking-[0.22em] text-[#8FA0FF]">
              15 Disciplines Sportives · {TOTAL_SITUATIONS_COUNT} Fiches A4 Prêtes à Imprimer
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Le Grand Guide EPS :<br />
              {TOTAL_SITUATIONS_COUNT} Situations d’Apprentissage
            </h1>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Situations pédagogiques expliquées, différentiées et schématisées en vue de dessus,
              accompagnées de plans de cycles en 12 séances et de grilles d’observation universelles.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 border-t border-[#24304F] pt-3 text-center">
          <div>
            <div className="font-mono text-lg font-bold text-[#FFB300] tabular-nums">15</div>
            <div className="text-[10px] uppercase tracking-wider text-[#94A3B8]">Disciplines APS</div>
          </div>
          <div>
            <div className="font-mono text-lg font-bold text-[#FFB300] tabular-nums">300</div>
            <div className="text-[10px] uppercase tracking-wider text-[#94A3B8]">Fiches Schématisées</div>
          </div>
          <div>
            <div className="font-mono text-lg font-bold text-[#FFB300] tabular-nums">15</div>
            <div className="text-[10px] uppercase tracking-wider text-[#94A3B8]">Grilles Universelles</div>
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
      aria-label="Mode d'emploi, Licence établissement et Légende des schémas"
    >
      <div className="flex flex-col gap-3 flex-1">
        <header className="border-b-2 border-[#0E1633] pb-2">
          <div className="text-[10px] font-bold uppercase tracking-widest text-[#3347D6]">
            Préambule Méthodologique &amp; Droits d’Usage
          </div>
          <h2 className="font-display text-2xl font-extrabold text-[#0E1633] mt-0.5">
            Mode d’Emploi &amp; Légende Unifiée des Schémas
          </h2>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#3347D6] mb-1">
              Cadre Pédagogique (OP 2007 / 2009)
            </div>
            <p className="text-[10px] leading-relaxed text-[#1E293B]">
              Cet ouvrage est conçu pour accompagner l’enseignant d’EPS, le stagiaire CRMEF et l’équipe
              pédagogique tout au long de l’année. Chaque APS est structurée en{' '}
              <strong>4 thèmes techniques progressifs × 5 situations</strong> afin de laisser
              l’enseignant libre d’adapter chaque fiche à n’importe quel niveau scolaire.
            </p>
          </div>

          <div className="rounded border border-[#E4E2DA] bg-[#FBFAF7] p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#047857] mb-1">
              Licence d’Utilisation Établissement &amp; Équipe
            </div>
            <p className="text-[10px] leading-relaxed text-[#1E293B]">
              Votre accès autorise l’impression sur papier A4, la plastification pour le terrain et le
              partage pédagogique au sein de votre établissement scolaire ou équipe d’EPS. La revente
              commerciale ou redistribution publique hors établissement demeure interdite.
            </p>
          </div>
        </section>

        <section className="rounded border border-[#CBD5E1] bg-white p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#0E1633] mb-1.5">
            Architecture d’une Fiche Situation (1 Fiche = 1 Page A4)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[9.8px] leading-snug text-[#1E293B]">
            <p>
              <strong>1. Objectif &amp; But :</strong> Intention pédagogique du professeur et défi
              concret formulé pour l’élève.
            </p>
            <p>
              <strong>2. Déroulement &amp; Conditions :</strong> Espace exact, dimensions, matériel,
              aménagement et composition des groupes intégrés.
            </p>
            <p>
              <strong>3. Consignes &amp; Variables :</strong> Repères d’action côte à côte avec les
              leviers pour simplifier ou complexifier.
            </p>
            <p>
              <strong>4. Critères &amp; Différenciation :</strong> Comment réussir, preuves
              observables et 3 niveaux de maîtrise + remédiations.
            </p>
          </div>
        </section>

        <section className="rounded-lg border-2 border-[#0E1633] bg-[#F8FAFF] p-3.5">
          <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#0E1633] mb-2">
            Légende Unifiée des Schémas Tactiques (Vue de Dessus)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-[10px]">
            <div className="flex items-center gap-2 bg-white border border-[#E4E2DA] rounded p-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#3347D6] text-white font-bold text-[10px]">A</span>
              <span><strong>Attaquant / Coureur</strong></span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-[#E4E2DA] rounded p-2">
              <span className="inline-flex items-center justify-center w-6 h-6 bg-[#DC2626] text-white font-bold text-[10px]" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}>D</span>
              <span><strong>Défenseur / Chasseur</strong></span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-[#E4E2DA] rounded p-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-[#FFB300] border border-[#0E1633] text-[#0E1633] font-bold text-[10px]">P</span>
              <span><strong>Passeur / Joker / Appui</strong></span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-[#E4E2DA] rounded p-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#0E1633] border-2 border-[#FFB300] text-[#FFB300] font-bold text-[9px]">G</span>
              <span><strong>Gardien de but</strong></span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-[#E4E2DA] rounded p-2">
              <span className="inline-flex items-center justify-center w-6 h-6 bg-[#059669] text-white font-bold text-[10px] rotate-45"><span className="-rotate-45">C</span></span>
              <span><strong>Coach / Juge / Parade</strong></span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-[#E4E2DA] rounded p-2">
              <span className="font-mono font-bold text-[#0E1633]">──▶ / - -▶ / ~~~▶</span>
              <span>Course · Passe/Tir · Dribble</span>
            </div>
          </div>
        </section>

        <section className="rounded border border-[#E4E2DA] bg-white p-3 mt-auto">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#3347D6] mb-2">
            Écosystème Numérique ProfEPS.ma (QR Codes Directs)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PROFEPS_TOOLS_QR.map((tool) => (
              <div key={tool.url} className="flex items-center gap-2.5 border border-[#E4E2DA] rounded p-2 bg-[#FBFAF7]">
                <img
                  src={getQrSvgDataUri(tool.url)}
                  alt={`QR ${tool.title}`}
                  className="w-11 h-11 border border-[#CBD5E1] rounded p-0.5 bg-white shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-[10px] font-bold text-[#0E1633] leading-tight">{tool.title}</div>
                  <p className="text-[8.8px] text-[#475569] leading-snug mt-0.5">{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="mt-2 flex items-center justify-between border-t border-[#E4E2DA] pt-1.5 text-[8.5px] text-[#475569]">
        <span className="font-semibold text-[#0E1633]">
          Le Grand Guide EPS · Fondé sur les OP 2007/2009 · ProfEPS.ma
        </span>
        <span className="font-mono">Mode d’Emploi &amp; Légende</span>
      </footer>
    </article>
  );
};

export const EbookTableOfContentsPage: React.FC = () => {
  return (
    <article
      className="a4-sheet text-[#0E1633] bg-white"
      aria-label="Sommaire Général - 15 Chapitres et 300 Situations"
    >
      <div className="flex flex-col gap-2.5 flex-1">
        <header className="flex items-end justify-between border-b-2 border-[#0E1633] pb-2">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#3347D6]">
              Index Intégral de l’Ouvrage
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#0E1633] mt-0.5">
              Sommaire des 15 Chapitres ({TOTAL_SITUATIONS_COUNT} Fiches)
            </h2>
          </div>
          <span className="font-mono text-[10px] font-bold text-[#475569]">
            20 Situations par APS
          </span>
        </header>

        <div className="border border-[#CBD5E1] rounded overflow-hidden flex-1">
          <table className="w-full text-left border-collapse text-[9.5px]">
            <thead>
              <tr className="bg-[#0E1633] text-white">
                <th className="py-1.5 px-2 font-mono w-10">N°</th>
                <th className="py-1.5 px-2">Discipline (APS)</th>
                <th className="py-1.5 px-2">4 Thèmes Techniques (5 Fiches / Thème)</th>
                <th className="py-1.5 px-2 text-right font-mono w-20">Fiches</th>
              </tr>
            </thead>
            <tbody>
              {EBOOK_CHAPTERS.map((chap, idx) => (
                <tr key={chap.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FBFAF7]'}>
                  <td className="py-1.5 px-2 font-mono font-bold text-[#3347D6] border-t border-[#E4E2DA] tabular-nums">
                    {String(chap.order).padStart(2, '0')}
                  </td>
                  <td className="py-1.5 px-2 border-t border-[#E4E2DA]">
                    <div className="font-bold text-[#0E1633]">{chap.name}</div>
                    <div className="text-[8.5px] text-[#475569]">{chap.category}</div>
                  </td>
                  <td className="py-1.5 px-2 text-[8.8px] text-[#1E293B] border-t border-[#E4E2DA]">
                    {chap.themes.join(' · ')}
                  </td>
                  <td className="py-1.5 px-2 text-right font-mono font-semibold text-[#0E1633] border-t border-[#E4E2DA] tabular-nums">
                    {chap.shortCode}-01 → 20
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <footer className="mt-2 flex items-center justify-between border-t border-[#E4E2DA] pt-1.5 text-[8.5px] text-[#475569]">
        <span className="font-semibold text-[#0E1633]">
          Le Grand Guide EPS · Fondé sur les OP 2007/2009 · ProfEPS.ma
        </span>
        <span className="font-mono tabular-nums">Sommaire · 15 APS / 300 Fiches</span>
      </footer>
    </article>
  );
};
