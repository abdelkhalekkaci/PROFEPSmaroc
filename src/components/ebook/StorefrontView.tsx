import React, { useState } from 'react';
import { EBOOK_CHAPTERS, TOTAL_SITUATIONS_COUNT } from '../../data/ebook';
import { CourtType } from '../../data/ebook/types';
import { A4SituationSheet } from './A4SituationSheet';
import { A4ArabicSituationSheet } from './A4ArabicSituationSheet';
import {
  StickyWhatsappButton,
  UnifiedProfepsFooter,
  UnifiedProfepsNavbar,
} from './UnifiedSiteChrome';
import { EbookTestimonialsSection } from './EbookTestimonialsSection';
import coverImg from '../../assets/images/cover_sports_editorial_1796295133062.jpg';
import deskImg from '../../assets/images/field_coaching_editorial_1796295132185.jpg';

interface StorefrontViewProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const WHATSAPP_NUMBER = '212708247714';

interface CarouselSlideConfig {
  chapterId: CourtType;
  sheetIndex: number;
  badgeLabel: string;
  disciplineLabel: string;
  fieldTakeaway: string;
}

const CAROUSEL_SLIDES: CarouselSlideConfig[] = [
  {
    chapterId: 'handball',
    sheetIndex: 0,
    badgeLabel: 'HB-01',
    disciplineLabel: 'Handball · Sports Collectifs',
    fieldTakeaway:
      'Idéale en début de cycle (S01–S02) : 20×20 m sans gardien complexe, 6 à 8 passes en étoile et lecture immédiate du porteur.',
  },
  {
    chapterId: 'basketball',
    sheetIndex: 0,
    badgeLabel: 'BB-01',
    disciplineLabel: 'Basket-Ball · Sports Collectifs',
    fieldTakeaway:
      'Supprime le dribble excessif dès la 1re séance : oblige les élèves à lever la tête, se démarquer et enchaîner passe + course.',
  },
  {
    chapterId: 'volleyball',
    sheetIndex: 0,
    badgeLabel: 'VB-01',
    disciplineLabel: 'Volley-Ball · Renvoi & Coopération',
    fieldTakeaway:
      'Transforme le renvoi direct aléatoire en jeu à 3 touches structuré (Réception – Passe – Renvoi) avec 1 filet pour 12 à 16 élèves.',
  },
  {
    chapterId: 'gymnastique',
    sheetIndex: 0,
    badgeLabel: 'GY-01',
    disciplineLabel: 'Gymnastique au Sol · Sécurité & Parade',
    fieldTakeaway:
      'Installation simple sur 2 tapis + plan incliné : critères de réalisation vérifiables à l’œil nu et rôle clair du pareur.',
  },
  {
    chapterId: 'ppg',
    sheetIndex: 0,
    badgeLabel: 'PP-01',
    disciplineLabel: 'PPG · Préparation Physique Générale',
    fieldTakeaway:
      'Bloc Tabata / HIIT réalisable sur toute cour d’école sans matériel lourd : chronométrage précis 20s/10s et gainage sécurisé.',
  },
  {
    chapterId: 'jeux',
    sheetIndex: 0,
    badgeLabel: 'JL-01',
    disciplineLabel: 'Jeux Ludiques · Motivation & Cohésion',
    fieldTakeaway:
      'Parfait en mise en train active ou fin de cycle : forte densité motrice avec 40 élèves et arbitrage géré en autonomie.',
  },
];

const CYCLE_BRIDGE_OPTIONS: { id: CourtType; label: string }[] = [
  { id: 'handball', label: 'Handball (HB)' },
  { id: 'basketball', label: 'Basket-Ball (BB)' },
  { id: 'gymnastique', label: 'Gymnastique (GY)' },
  { id: 'duree', label: 'Course Durée (CD)' },
  { id: 'ppg', label: 'PPG (PP)' },
];

const FAQ_ITEMS = [
  {
    question: 'Que contient exactement Le Grand Guide EPS : +300 Situations ?',
    answer:
      'L’ouvrage totalise 650 pages au format A4 Portrait prêtes à imprimer ou consulter sur tablette : 15 disciplines EPS complètes (sports collectifs, raquettes, gymnastique, athlétisme, PPG et Jeux Ludiques), soit 300 fiches détaillées en français suivies chacune d’une page explicative complète en arabe, accompagnées de matrices de cycles de 12 séances et de 15 grilles d’observation pour 40 élèves.',
  },
  {
    question: 'Pourquoi chaque fiche en français est-elle suivie d’une page en arabe ?',
    answer:
      'Pour accompagner aussi bien les enseignants francophones que les candidats au concours CRMEF et les professeurs qui souhaitent formuler les consignes, les critères de sécurité et les rappels visuels étape 1 → 2 → 3 avec précision dans les deux langues (Français et Arabe).',
  },
  {
    question: 'L’ouvrage est-il adapté aux Orientations Pédagogiques (OP 2007 & OP 2009) ?',
    answer:
      'Oui. Chaque chapitre relie directement les situations d’apprentissage aux séquences d’un cycle complet de 12 séances (diagnostic, structuration, régulation et évaluation), dans le respect pratique des OP Collège 2009 et Lycée 2007. Il reste toutefois une ressource pédagogique indépendante (non officielle MENPS).',
  },
  {
    question: 'Comment gérer si mon établissement manque de matériel ou a des classes de 40 élèves ?',
    answer:
      'Chaque fiche intègre explicitement le nombre de rotations, l’organisation spatiale pour grands effectifs et une rubrique « Sans matériel spécifique » (plots remplacés par repères au sol, ballons partagés, ateliers tournants) ainsi que les 15 annexes imprimables calibrées pour 40 élèves.',
  },
  {
    question: 'Comment commander à 99 DH et recevoir le PDF ?',
    answer:
      'Le tarif est unique pour tous : 99 DH. Il suffit de cliquer sur le bouton « Commander », d’effectuer le virement selon les coordonnées communiquées sur WhatsApp, puis vous recevez immédiatement le fichier PDF complet (650 pages FR & Arabe) directement sur WhatsApp.',
  },
];

function buildDirectWhatsappUrl(customNote?: string): string {
  const lines = [
    'Bonjour ProfEPS.ma,',
    'Je souhaite commander "Le Grand Guide EPS : +300 Situations d\'Apprentissages" (650 pages FR & Arabe) au tarif unique de 99 DH.',
    ...(customNote ? [customNote] : []),
    'Merci de m’envoyer les coordonnées de virement afin de recevoir le PDF sur WhatsApp.',
  ];
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const StorefrontView: React.FC<StorefrontViewProps> = ({
  isDark,
  onToggleTheme,
}) => {
  const [coverFailed, setCoverFailed] = useState(false);
  const [deskFailed, setDeskFailed] = useState(false);

  // Situations-only interactive carousel state (NO grids, NO index inside carousel)
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [slideLang, setSlideLang] = useState<'fr' | 'ar'>('fr');

  // Cycle 12-session bridge interactive chapter tab
  const [cycleChapId, setCycleChapId] = useState<CourtType>('handball');

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeSlide = CAROUSEL_SLIDES[carouselIndex] || CAROUSEL_SLIDES[0];
  const activeChapter =
    EBOOK_CHAPTERS.find((c) => c.id === activeSlide.chapterId) || EBOOK_CHAPTERS[0];
  const activeSituation =
    activeChapter.situations[activeSlide.sheetIndex] || activeChapter.situations[0];

  const cycleChapter =
    EBOOK_CHAPTERS.find((c) => c.id === cycleChapId) || EBOOK_CHAPTERS[0];

  const handlePrevSlide = () => {
    setCarouselIndex((prev) => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length);
  };

  const handleNextSlide = () => {
    setCarouselIndex((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
  };

  const mainWhatsappHref = buildDirectWhatsappUrl();
  const slideWhatsappHref = buildDirectWhatsappUrl(
    `Fiche consultée dans l'aperçu : ${activeSlide.badgeLabel} (${activeChapter.name}).`
  );

  return (
    <div className="min-h-screen bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-[#E8ECFA] no-print">
      {/* Unified ProfEPS.ma Portal Navbar */}
      <UnifiedProfepsNavbar isDark={isDark} onToggleTheme={onToggleTheme} />

      {/* 1. HERO SECTION */}
      <section className="pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#3347D6] dark:text-[#8FA0FF] font-bold">
              Édition Bilingue FR &amp; Arabe · 650 Pages A4 · OP Nov. 2007 &amp; Août 2009
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0E1633] dark:text-white">
              Le Grand Guide EPS :<br />
              +{TOTAL_SITUATIONS_COUNT} Situations d’Apprentissages
            </h1>

            <p className="text-lg sm:text-xl font-display font-bold text-[#B45309] dark:text-[#FFB300]">
              Sports Collectifs · Athlétisme · Gymnastique · PPG &amp; Jeux Ludiques
            </p>

            <p className="text-base sm:text-lg text-[#475569] dark:text-[#9AA6C4] leading-relaxed max-w-2xl">
              Conçu par <strong>Abdelkhalek ELBOUDANI</strong> pour les enseignants d’EPS et
              candidats CRMEF :{' '}
              <strong className="text-[#0E1633] dark:text-white">
                15 disciplines (dont Préparation Physique Générale &amp; Jeux Ludiques) × 20 fiches
                en français suivies chacune de sa page explicative en arabe
              </strong>
              , schémas Étape 1 → 2 → 3, cycles 12 séances et 15 grilles 40 élèves.
            </p>

            <div className="grid grid-cols-3 gap-4 border-y border-[#E4E2DA] dark:border-[#24304F] py-4 max-w-xl">
              <div>
                <div className="font-mono text-2xl font-bold text-[#0E1633] dark:text-white tabular-nums">
                  650 p.
                </div>
                <div className="text-xs text-[#475569] dark:text-[#9AA6C4]">
                  300 FR + 300 Arabe
                </div>
              </div>
              <div className="border-l border-[#E4E2DA] dark:border-[#24304F] pl-4">
                <div className="font-mono text-2xl font-bold text-[#0E1633] dark:text-white tabular-nums">
                  15 APS
                </div>
                <div className="text-xs text-[#475569] dark:text-[#9AA6C4]">
                  Incl. PPG, Jeux &amp; Grilles
                </div>
              </div>
              <div className="border-l border-[#E4E2DA] dark:border-[#24304F] pl-4">
                <div className="font-mono text-2xl font-bold text-[#15803D] dark:text-[#4ADE80] tabular-nums">
                  99 DH
                </div>
                <div className="text-xs text-[#475569] dark:text-[#9AA6C4]">
                  Tarif unique · PDF WhatsApp
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={mainWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm sm:text-base whitespace-nowrap transition-colors shadow-sm"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.03 2C6.51 2 2.04 6.46 2.04 11.97c0 1.94.56 3.76 1.52 5.3L2 22l4.86-1.52A9.93 9.93 0 0 0 12.03 22C17.54 22 22 17.54 22 12.03 22 6.51 17.54 2 12.03 2zm5.81 14.12c-.25.7-1.45 1.33-2 1.41-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.08.17-.2.74-.86.94-1.15.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.08.12.08.7-.17 1.4z" />
                </svg>
                Commander (99 DH)
              </a>
              <a
                href="#carrousel"
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] hover:border-[#3347D6] text-[#0E1633] dark:text-white font-bold text-sm sm:text-base whitespace-nowrap transition-colors"
              >
                Feuilleter les fiches situations ↓
              </a>
            </div>

            <p className="text-xs text-[#475569] dark:text-[#9AA6C4]">
              Envoi direct du PDF intégral sur votre WhatsApp après virement (<strong>99 DH</strong>) ·
              Ressource pédagogique indépendante (non officielle MENPS).
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md rounded-xl overflow-hidden border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] shadow-xl p-3">
              {coverFailed ? (
                <div className="aspect-[3/4] rounded-lg bg-[#0E1633] text-white flex flex-col items-center justify-center p-6 text-center">
                  <span className="font-mono text-xs text-[#FFB300] uppercase tracking-widest">
                    ProfEPS.ma
                  </span>
                  <div className="font-display text-2xl font-extrabold mt-2">
                    Le Grand Guide EPS
                  </div>
                  <div className="text-sm text-[#CBD5E1] mt-1">
                    +300 Situations d’Apprentissages
                  </div>
                </div>
              ) : (
                <img
                  src={coverImg}
                  alt="Couverture Le Grand Guide EPS : +300 Situations d'Apprentissages"
                  referrerPolicy="no-referrer"
                  onError={() => setCoverFailed(true)}
                  className="w-full h-auto rounded-lg object-cover block"
                />
              )}
              <div className="mt-3 flex items-center justify-between text-xs text-[#475569] dark:text-[#9AA6C4] px-1">
                <span className="font-semibold text-[#0E1633] dark:text-white">
                  Édition Intégrale FR / Arabe
                </span>
                <span className="font-mono tabular-nums">650 pages A4 · 99 DH</span>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* 2. INTERACTIVE SITUATIONS-ONLY CAROUSEL (NO GRIDS, NO ANNEX, NO INDEX) */}
      <section
        id="carrousel"
        aria-roledescription="carousel"
        aria-label="Carrousel d'exemples de fiches situations de l'ebook"
        className="border-t border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
                Exemples Réels de Fiches Situations (FR &amp; Arabe)
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1633] dark:text-white mt-1">
                Parcourez 6 Fiches Tirées Directement du Guide
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#9AA6C4] mt-1 max-w-2xl">
                Chaque diapositive présente une véritable fiche de situation (jamais de modèle
                générique) : vérifiez les durées, critères mesurables, variantes sans matériel et
                son explication complète en arabe.
              </p>
            </div>

            {/* Prev / Next + Counter */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Fiche précédente"
                className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-white text-sm font-bold hover:border-[#3347D6] whitespace-nowrap transition-colors"
              >
                ← Précédente
              </button>
              <span className="font-mono text-xs font-bold px-2.5 py-2 text-[#475569] dark:text-[#9AA6C4] tabular-nums whitespace-nowrap">
                Fiche {carouselIndex + 1} / {CAROUSEL_SLIDES.length}
              </span>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Fiche suivante"
                className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-white text-sm font-bold hover:border-[#3347D6] whitespace-nowrap transition-colors"
              >
                Suivante →
              </button>
            </div>
          </div>

          {/* Carousel Selector Tabs + FR/AR Toggle */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E4E2DA] dark:border-[#24304F]">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Choisir une fiche situation">
              {CAROUSEL_SLIDES.map((slide, idx) => (
                <button
                  key={slide.badgeLabel}
                  type="button"
                  role="tab"
                  aria-selected={carouselIndex === idx}
                  onClick={() => setCarouselIndex(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap border transition-colors ${
                    carouselIndex === idx
                      ? 'bg-[#0E1633] text-white border-[#0E1633] dark:bg-[#FFB300] dark:text-[#0E1633] dark:border-[#FFB300]'
                      : 'bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-white border-[#E4E2DA] dark:border-[#24304F] hover:border-[#3347D6]'
                  }`}
                >
                  {slide.badgeLabel} · {slide.disciplineLabel.split(' · ')[0]}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setSlideLang('fr')}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap border transition-colors ${
                  slideLang === 'fr'
                    ? 'bg-[#3347D6] text-white border-[#3347D6]'
                    : 'bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-white border-[#E4E2DA] dark:border-[#24304F]'
                }`}
              >
                Fiche FR
              </button>
              <button
                type="button"
                onClick={() => setSlideLang('ar')}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap border transition-colors ${
                  slideLang === 'ar'
                    ? 'bg-[#3347D6] text-white border-[#3347D6]'
                    : 'bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-white border-[#E4E2DA] dark:border-[#24304F]'
                }`}
              >
                الصفحة بالعربية (Arabe)
              </button>
            </div>
          </div>

          {/* 12-Col Carousel Stage: A4 Sheet Proof (8 cols) + Field Highlights & CTA (4 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] p-3 sm:p-4 overflow-x-auto select-none">
              <div className="flex justify-center">
                {slideLang === 'fr' ? (
                  <A4SituationSheet chapter={activeChapter} situation={activeSituation} />
                ) : (
                  <A4ArabicSituationSheet chapter={activeChapter} situation={activeSituation} />
                )}
              </div>
            </div>

            <aside className="lg:col-span-4 rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] p-5 space-y-4 lg:sticky lg:top-20">
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#3347D6] dark:text-[#8FA0FF]">
                  {activeSlide.badgeLabel} · {activeSlide.disciplineLabel}
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#0E1633] dark:text-white mt-1 leading-snug">
                  {activeSituation.title}
                </h3>
                <p className="text-sm text-[#475569] dark:text-[#9AA6C4] mt-2 leading-relaxed">
                  {activeSlide.fieldTakeaway}
                </p>
              </div>

              <div className="border-t border-[#E4E2DA] dark:border-[#24304F] pt-3 space-y-2.5 text-xs">
                <div>
                  <span className="font-bold text-[#0E1633] dark:text-white">Durée &amp; Format : </span>
                  <span className="text-[#475569] dark:text-[#9AA6C4]">
                    {activeSituation.timing.totalDuration} · {activeSituation.timing.repsOrSeries}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-[#0E1633] dark:text-white">Matériel terrain : </span>
                  <span className="text-[#475569] dark:text-[#9AA6C4]">
                    {activeSituation.quickMarkers.equipment}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-[#0E1633] dark:text-white">Critère mesurable : </span>
                  <span className="text-[#475569] dark:text-[#9AA6C4]">
                    {activeSituation.successCriteria[0]}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-[#0E1633] dark:text-white">Version Arabe : </span>
                  <span className="text-[#475569] dark:text-[#9AA6C4]">
                    Page en arabe située juste après cette fiche dans le PDF (Cliquez sur « الصفحة بالعربية » ci-contre pour l’inspecter).
                  </span>
                </div>
              </div>

              <div className="border-t border-[#E4E2DA] dark:border-[#24304F] pt-4 space-y-2">
                <a
                  href={slideWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm whitespace-nowrap transition-colors"
                >
                  Commander les +300 Fiches (99 DH)
                </a>
                <p className="text-[11px] text-center text-[#475569] dark:text-[#9AA6C4]">
                  Commande WhatsApp · Envoi du PDF après virement
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. CYCLE 12 SEANCES BRIDGE + 15 CHAPTERS */}
      <section id="programme" className="border-t border-[#E4E2DA] dark:border-[#24304F] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          <div className="lg:col-span-7">
            <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
              Passerelle Cycle 12 Séances ↔ Fiches Situations
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1633] dark:text-white mt-1">
              Ne Cherchez Plus Quoi Faire à Chaque Séance du Cycle
            </h2>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#9AA6C4] mt-2 leading-relaxed">
              Chaque chapitre (des Sports Collectifs jusqu’à la <strong>PPG</strong> et aux{' '}
              <strong>Jeux Ludiques</strong>) démarre par une matrice complète de{' '}
              <strong>12 séances</strong> vous indiquant exactement quelles fiches sortir de S01 à S12,
              suivie des règles de sécurité, de 40 pages de situations bilingues FR / Arabe et d’une
              grille d’évaluation prête pour 40 élèves.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A]">
              {deskFailed ? (
                <div className="aspect-[4/3] flex items-center justify-center p-6 text-center text-sm text-[#475569]">
                  Fiches terrain imprimables au format A4 Portrait
                </div>
              ) : (
                <img
                  src={deskImg}
                  alt="Fiches EPS imprimées pour les séances sur le terrain"
                  referrerPolicy="no-referrer"
                  onError={() => setDeskFailed(true)}
                  className="w-full h-auto object-cover block"
                />
              )}
            </div>
          </div>
        </div>

        {/* Interactive 12-session Cycle Preview */}
        <div className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-5 sm:p-6 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E4E2DA] dark:border-[#24304F]">
            <div>
              <div className="font-mono text-xs font-bold text-[#3347D6] dark:text-[#8FA0FF] uppercase">
                Aperçu réel du pont Cycle 12 Séances ↔ Fiches
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#0E1633] dark:text-white">
                {cycleChapter.name} : Programmation S01 → S12
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CYCLE_BRIDGE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCycleChapId(opt.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap border transition-colors ${
                    cycleChapId === opt.id
                      ? 'bg-[#3347D6] text-white border-[#3347D6]'
                      : 'bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-white border-[#E4E2DA] dark:border-[#24304F]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {cycleChapter.overview.cyclePlan.map((item) => (
              <div
                key={item.session}
                className="rounded-lg border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] p-3 text-xs"
              >
                <div className="flex items-center justify-between font-mono font-bold text-[#3347D6] dark:text-[#8FA0FF]">
                  <span className="tabular-nums">S{String(item.session).padStart(2, '0')}</span>
                  {item.sheets && item.sheets.length > 0 && (
                    <span className="text-[#B45309] dark:text-[#FFB300] tabular-nums">
                      {item.sheets.join(' · ')}
                    </span>
                  )}
                </div>
                <div className="font-semibold text-[#0E1633] dark:text-white mt-1 leading-snug">
                  {item.focus}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 15 Chapters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EBOOK_CHAPTERS.map((chap) => (
            <div
              key={chap.id}
              className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#3347D6] dark:text-[#8FA0FF] font-bold">
                  <span className="tabular-nums">
                    CHAPITRE {String(chap.order).padStart(2, '0')} · {chap.shortCode}
                  </span>
                  <span className="text-[#475569] dark:text-[#9AA6C4] tabular-nums">
                    20 FR + 20 Arabe
                  </span>
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#0E1633] dark:text-white mt-1">
                  {chap.name}
                </h3>
                <ul className="mt-2 space-y-1 text-xs text-[#475569] dark:text-[#9AA6C4]">
                  {chap.themes.map((t, i) => (
                    <li key={t} className="flex gap-1.5">
                      <span className="font-mono text-[#3347D6] dark:text-[#8FA0FF] font-semibold">
                        0{i + 1}.
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-3 pt-2.5 border-t border-[#E4E2DA] dark:border-[#24304F] text-[11px] text-[#475569] dark:text-[#9AA6C4]">
                Inclus : Cycle 12 séances + Grille 1 ligne + Annexe 40 élèves
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* 4. BEFORE vs AFTER COMPARISON + PE TEACHER TESTIMONIALS */}
      <section className="border-t border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
              Gain de Temps Quotidien
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1633] dark:text-white mt-1">
              Avant vs Avec Le Grand Guide EPS (+300 Situations)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] p-6 space-y-3">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#B91C1C] dark:text-[#FCA5A5]">
                  Préparation habituelle le soir
                </div>
                <ul className="space-y-2.5 text-sm text-[#475569] dark:text-[#9AA6C4]">
                  <li>• 2 à 3 heures chaque week-end à chercher des exercices dispersés sans lien avec les cycles de 12 séances.</li>
                  <li>• Schémas refaits à la main au brouillon sans progression Étape 1 → 2 → 3 lisible sur le terrain.</li>
                  <li>• Aucune explication bilingue prête quand un candidat CRMEF ou collègue cherche le vocabulaire précis en arabe.</li>
                  <li>• Difficile d’adapter à la volée avec 40 élèves ou un manque de ballons / tapis.</li>
                </ul>
              </div>

              <div className="rounded-xl border-2 border-[#3347D6] bg-[#FBFAF7] dark:bg-[#0B1226] p-6 space-y-3">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#15803D] dark:text-[#4ADE80]">
                  Avec Le Grand Guide EPS (650 pages FR &amp; Arabe)
                </div>
                <ul className="space-y-2.5 text-sm text-[#0E1633] dark:text-[#E8ECFA] font-medium">
                  <li>• Votre fiche du jour choisie en 30 secondes selon le numéro de séance (S01 à S12) sur téléphone ou papier A4.</li>
                  <li>• Schéma clair en 3 vignettes (Position → Action → Résultat) + critères de réussite mesurables.</li>
                  <li>• Chaque fiche en français immédiatement suivie de sa page explicative complète en arabe.</li>
                  <li>• Solutions incluses pour grands effectifs (40 élèves), matériel réduit, PPG et Jeux Ludiques.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4B. REAL COMMUNITY TESTIMONIALS CAROUSEL & FORM */}
      <EbookTestimonialsSection />

      {/* 5. DIRECT WHATSAPP ORDERING BLOCK (99 DH UNIQUE PRICE - NO ACCESS CODE / NO CASHPLUS FORM) */}
      <section id="commander" className="border-t border-[#E4E2DA] dark:border-[#24304F] py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl border-2 border-[#15803D] bg-white dark:bg-[#131E3A] p-6 sm:p-10 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#E4E2DA] dark:border-[#24304F] pb-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#15803D] dark:text-[#4ADE80] font-bold">
                Commande Directe par WhatsApp · Envoi Rapide du PDF
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1633] dark:text-white mt-1">
                Obtenez le Guide Complet (650 Pages FR &amp; Arabe)
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#9AA6C4] mt-1">
                15 disciplines (incl. PPG &amp; Jeux Ludiques) · +300 Situations FR + 300 pages Arabe · 15 grilles 40 élèves.
              </p>
            </div>
            <div className="shrink-0 md:text-right">
              <div className="font-mono text-4xl font-extrabold text-[#15803D] dark:text-[#4ADE80] tabular-nums">
                99 DH
              </div>
              <div className="text-xs font-semibold text-[#475569] dark:text-[#9AA6C4]">
                Tarif unique pour tous
              </div>
            </div>
          </div>

          {/* 3 clear steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
            <div className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] p-4">
              <div className="font-mono text-xs font-bold text-[#3347D6] dark:text-[#8FA0FF]">
                ÉTAPE 01
              </div>
              <div className="font-display font-bold text-base text-[#0E1633] dark:text-white mt-1">
                Écrivez sur WhatsApp
              </div>
              <p className="text-xs text-[#475569] dark:text-[#9AA6C4] mt-1 leading-relaxed">
                Cliquez sur le bouton « Commander » ci-dessous pour ouvrir directement la discussion sur WhatsApp.
              </p>
            </div>
            <div className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] p-4">
              <div className="font-mono text-xs font-bold text-[#3347D6] dark:text-[#8FA0FF]">
                ÉTAPE 02
              </div>
              <div className="font-display font-bold text-base text-[#0E1633] dark:text-white mt-1">
                Réglez 99 DH par virement
              </div>
              <p className="text-xs text-[#475569] dark:text-[#9AA6C4] mt-1 leading-relaxed">
                Recevez les coordonnées de virement sur WhatsApp et envoyez le reçu de paiement.
              </p>
            </div>
            <div className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] p-4">
              <div className="font-mono text-xs font-bold text-[#15803D] dark:text-[#4ADE80]">
                ÉTAPE 03
              </div>
              <div className="font-display font-bold text-base text-[#0E1633] dark:text-white mt-1">
                Recevez le PDF sur WhatsApp
              </div>
              <p className="text-xs text-[#475569] dark:text-[#9AA6C4] mt-1 leading-relaxed">
                Dès confirmation du virement, je vous envoie le fichier PDF complet (650 pages) sur
                WhatsApp.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <a
              href={mainWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-extrabold text-base whitespace-nowrap transition-colors shadow-md"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.03 2C6.51 2 2.04 6.46 2.04 11.97c0 1.94.56 3.76 1.52 5.3L2 22l4.86-1.52A9.93 9.93 0 0 0 12.03 22C17.54 22 22 17.54 22 12.03 22 6.51 17.54 2 12.03 2zm5.81 14.12c-.25.7-1.45 1.33-2 1.41-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.08.17-.2.74-.86.94-1.15.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.08.12.08.7-.17 1.4z" />
              </svg>
              Commander
            </a>

            <div className="text-xs text-[#475569] dark:text-[#9AA6C4] text-center sm:text-right">
              Auteur : <strong className="text-[#0E1633] dark:text-white">Abdelkhalek ELBOUDANI</strong>
              <br />
              profepsma@gmail.com · Envoi PDF via WhatsApp
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section className="border-t border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
            Questions Fréquentes
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1633] dark:text-white mt-1 mb-6">
            Tout Savoir Avant de Commander
          </h2>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-display font-bold text-sm sm:text-base text-[#0E1633] dark:text-white cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span className="font-mono text-lg text-[#3347D6] dark:text-[#8FA0FF] shrink-0">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[#475569] dark:text-[#9AA6C4] leading-relaxed border-t border-[#E4E2DA]/70 dark:border-[#24304F] pt-3">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Unified ProfEPS.ma 5-Column Portal Footer */}
      <UnifiedProfepsFooter />

      {/* Sticky Floating WhatsApp Icon at Bottom Right */}
      <StickyWhatsappButton href={mainWhatsappHref} />
    </div>
  );
};
