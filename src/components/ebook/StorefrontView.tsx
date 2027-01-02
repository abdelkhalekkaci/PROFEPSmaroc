import React, { useEffect, useState } from 'react';
import { EBOOK_CHAPTERS, TOTAL_SITUATIONS_COUNT } from '../../data/ebook';
import { CourtType } from '../../data/ebook/types';
import {
  StickyWhatsappButton,
  UnifiedProfepsFooter,
  UnifiedProfepsNavbar,
} from './UnifiedSiteChrome';
import { EbookTestimonialsSection } from './EbookTestimonialsSection';

interface StorefrontViewProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const WHATSAPP_NUMBER = '212708247714';
const COVER_IMAGE_URL = '/assets/ebook-previews/cover-hd.webp';

interface PreviewSlide {
  badgeLabel: string;
  disciplineLabel: string;
  chapterPageFr: number;
  chapterPageAr: number;
  titleFr: string;
  titleAr: string;
  objectiveFr: string;
  studentGoalFr: string;
  fieldTakeaway: string;
  variablesSimplify: string;
  variablesComplexify: string;
  safetyFr: string;
  frImage: string;
  arImage: string;
}

const CAROUSEL_SLIDES: PreviewSlide[] = [
  {
    badgeLabel: 'HB-01',
    disciplineLabel: 'Handball · Passes & Réception',
    chapterPageFr: 7,
    chapterPageAr: 8,
    titleFr: 'Passe et va en étoile à 5 postes',
    titleAr: 'التمرير والمتابعة على شكل نجمة خماسية المراكز',
    objectiveFr: 'Enchaîner réception à deux mains et passe tendue en mouvement.',
    studentGoalFr: 'Faire 12 passes de suite sans faire tomber le ballon ni marcher.',
    fieldTakeaway:
      'Idéale dès S01–S02 : schéma unifié avec postes A1–A6, déroulement en 4 étapes numérotées, consignes orales prêtes à dire et critères de réalisation/réussite immédiatement utilisables.',
    variablesSimplify: 'Étoile plus petite (5 m), un seul ballon.',
    variablesComplexify: 'Deux ballons en même temps.',
    safetyFr: 'Regard sur le ballon ; les 2 ballons partent de postes opposés.',
    frImage: '/assets/ebook-previews/hb-01-fr.webp',
    arImage: '/assets/ebook-previews/hb-01-ar.webp',
  },
  {
    badgeLabel: 'BB-01',
    disciplineLabel: 'Basketball · Dribble & Protection',
    chapterPageFr: 49,
    chapterPageAr: 50,
    titleFr: 'Dribble tête levée avec lecture de signaux',
    titleAr: 'التنطيط برأس مرفوع مع قراءة الإشارات البصرية',
    objectiveFr: 'Dribbler sans regarder le ballon pour garder les yeux sur le jeu.',
    studentGoalFr: 'Dribbler 45 s sans arrêt en annonçant les signaux montrés par le coach.',
    fieldTakeaway:
      'Corrige le dribble tête baissée dès la première séance : critères de réalisation vérifiables (« poignet souple, appuis bas »), consignes directes et régulation simple.',
    variablesSimplify: 'Dribble sur place, puis en marchant, main forte seulement.',
    variablesComplexify: 'Changement de main entre les jambes à chaque sifflet.',
    safetyFr: 'Bien s’espacer ; on s’arrête dès qu’un ballon roule.',
    frImage: '/assets/ebook-previews/bb-01-fr.webp',
    arImage: '/assets/ebook-previews/bb-01-ar.webp',
  },
  {
    badgeLabel: 'VB-16',
    disciplineLabel: 'Volleyball · Attaque, Smash & Contre',
    chapterPageFr: 121,
    chapterPageAr: 122,
    titleFr: 'Élan d’attaque en 3 pas (Gauche-Droite-Gauche) sans ballon',
    titleAr: 'خطوات الاقتراب الهجومي الثلاث (يسار-يمين-يسار) دون كرة',
    objectiveFr: 'Transformer la course d’élan en saut vertical près du filet.',
    studentGoalFr: 'Sauter haut sans toucher le filet et frapper le ballon tenu en hauteur.',
    fieldTakeaway:
      'Décompose l’approche en 3 pas avec repères G-D-G au sol (zone des 3 m), rythme verbal (« pa… pa-pam »), critères de réussite chiffrés (4 élans sur 5) et sécurité filet.',
    variablesSimplify: 'Saut simple pour toucher le ballon tenu immobile.',
    variablesComplexify: 'Frapper une balle passée en cloche depuis la zone 3.',
    safetyFr: 'Réception souple sur deux pieds, loin du filet.',
    frImage: '/assets/ebook-previews/vb-16-fr.webp',
    arImage: '/assets/ebook-previews/vb-16-ar.webp',
  },
  {
    badgeLabel: 'GY-01',
    disciplineLabel: 'Gymnastique au Sol · Roulades & Rotations',
    chapterPageFr: 259,
    chapterPageAr: 260,
    titleFr: 'Roulade avant groupée en plan incliné puis au sol',
    titleAr: 'الدحرجة الأمامية المكوّرة على مستوى مائل ثم على البساط',
    objectiveFr: 'Enrouler le dos en protégeant la nuque et se relever dans l’axe.',
    studentGoalFr: 'Réaliser 5 roulades fluides et arriver debout sans les mains.',
    fieldTakeaway:
      'Schéma visuel complet avec placement précis du pareur, image mentale immédiate (« tiens une balle de tennis sous le menton ») et règles de sécurité non négociables.',
    variablesSimplify: 'Plan incliné plus pentu, parade aux épaules.',
    variablesComplexify: 'Au sol plat, enchaîner 2 roulades.',
    safetyFr: 'Pareur à genoux sur le côté ; jamais de pose sur le sommet du crâne.',
    frImage: '/assets/ebook-previews/gy-01-fr.webp',
    arImage: '/assets/ebook-previews/gy-01-ar.webp',
  },
  {
    badgeLabel: 'PP-01',
    disciplineLabel: 'PPG · Circuits HIIT & Cardio',
    chapterPageFr: 553,
    chapterPageAr: 554,
    titleFr: 'Circuit intermittent 20"/10" à 6 ateliers (format Tabata)',
    titleAr: 'الدارة المتقطعة "20/"10 بـ 6 ورشات (مستوحاة من نظام تاباتا)',
    objectiveFr: 'Enchaîner des efforts courts et intenses en gardant une posture propre.',
    studentGoalFr: 'Faire 2 tours complets des 6 ateliers, technique propre du début à la fin.',
    fieldTakeaway:
      'Rotation à 6 ateliers prêts à afficher ou dicter sur le terrain (Jumping jacks, genoux hauts, squats, climbers, pas chassés, planche) avec critères de réussite 12/12 séquences.',
    variablesSimplify: '20"/20", sauts remplacés par des pas.',
    variablesComplexify: '3 tours, ou 8 × 20"/10" sur 2 ateliers cardio.',
    safetyFr: 'Tapis bien espacés ; hydratation et retour au calme après le circuit.',
    frImage: '/assets/ebook-previews/pp-01-fr.webp',
    arImage: '/assets/ebook-previews/pp-01-ar.webp',
  },
  {
    badgeLabel: 'JL-01',
    disciplineLabel: 'Jeux Ludiques · Poursuite & Esquive',
    chapterPageFr: 595,
    chapterPageAr: 596,
    titleFr: 'Les voleurs de foulards (esquive et prise d’information à 360°)',
    titleAr: 'سارقو المناديل (المراوغة والالتقاط البصري بزاوية 360°)',
    objectiveFr: 'Esquiver en prenant l’information tout autour de soi.',
    studentGoalFr: 'Garder son foulard 90 s et en prendre un maximum aux autres.',
    fieldTakeaway:
      'Idéal avec une classe entière dès l’échauffement ou en fin de séance : carré 18 × 18 m, zone de réentrée claire (5 jumping jacks) et consignes claires pour zéro contact.',
    variablesSimplify: 'Foulard porté devant.',
    variablesComplexify: 'Deux foulards par joueur.',
    safetyFr: 'Foulard glissé, jamais noué ; aucun tirage de maillot.',
    frImage: '/assets/ebook-previews/jl-01-fr.webp',
    arImage: '/assets/ebook-previews/jl-01-ar.webp',
  },
];

const CYCLE_BRIDGE_OPTIONS: { id: CourtType; label: string }[] = [
  { id: 'handball', label: 'Handball (HB)' },
  { id: 'basketball', label: 'Basketball (BB)' },
  { id: 'gymnastique', label: 'Gymnastique (GY)' },
  { id: 'duree', label: 'Course Durée (CD)' },
  { id: 'ppg', label: 'PPG (PP)' },
];

const READY_TO_PASTE_BLOCKS = [
  { label: 'Schéma légendé', desc: 'Terrain unifié, symboles & étapes numérotées' },
  { label: 'But de l’élève', desc: 'Tâche concrète formulée pour la classe' },
  { label: 'Déroulement', desc: '4 étapes reliées aux numéros du schéma' },
  { label: 'Consignes', desc: 'Phrases exactes « Ce que je dis aux élèves »' },
  { label: 'Critères de réalisation', desc: 'Repères techniques « Comment faire ? »' },
  { label: 'Critères de réussite', desc: 'Seuils chiffrés « J’ai réussi si… »' },
  { label: 'Variables +/-', desc: 'Régulation immédiate Simplifier / Complexifier' },
  { label: 'Sécurité', desc: 'Consigne préventive dédiée à l’atelier' },
];

const FAQ_ITEMS = [
  {
    question: 'Que contient exactement Le Grand Guide EPS : +300 Situations ?',
    answer:
      'L’ouvrage totalise 650 pages au format A4 Portrait prêtes à imprimer ou consulter sur téléphone/tablette : 15 disciplines EPS complètes (sports collectifs, raquettes, gymnastique, athlétisme, PPG et Jeux Ludiques), soit 300 fiches visuelles en français suivies chacune de sa page miroir en arabe, avec matrices de cycles de 12 séances, pages Sécurité/Inclusion/Évaluation et 15 grilles de classe pour 40 élèves.',
  },
  {
    question: 'Les situations sont-elles prêtes à copier-coller dans mes fiches et à employer sur le terrain ?',
    answer:
      'Oui. Chaque fiche regroupe déjà tous les éléments pédagogiques rédigés et prêts à coller dans vos fiches de préparation ou à appliquer directement sur le terrain : objectif, grand schéma légendé, but de l’élève, déroulement en 4 étapes, consignes orales, critères de réalisation, critères de réussite chiffrés, variables (Simplifier / Complexifier) et sécurité.',
  },
  {
    question: 'Pourquoi chaque fiche en français est-elle suivie d’une page en arabe ?',
    answer:
      'Pour accompagner aussi bien les enseignants francophones que les candidats au concours CRMEF et les professeurs qui souhaitent disposer des consignes, critères de réalisation, critères de réussite, variables et règles de sécurité formulés avec précision dans les deux langues (Français et Arabe).',
  },
  {
    question: 'L’ouvrage est-il adapté aux Orientations Pédagogiques (OP 2007 & OP 2009) et aux classes de 40 élèves ?',
    answer:
      'Oui. Chaque chapitre débute par le règlement essentiel, des routines d’échauffement, une matrice complète de 12 séances (S01 à S12), une page « Sécurité, inclusion & évaluation » (mixité, rôles actifs des élèves dispensés, organisation en classes chargées de 40 élèves et pondération OP 2009 Collège / OP 2007 Lycée) et se clôt par 15 grilles d’observation 40 élèves.',
  },
  {
    question: 'Comment commander à 99 DH et recevoir le PDF ?',
    answer:
      'Le tarif est unique : 99 DH. Il suffit de cliquer sur le bouton « Commander », d’effectuer le virement selon les coordonnées communiquées sur WhatsApp, puis vous recevez directement le fichier PDF complet (650 pages Français & Arabe) sur WhatsApp.',
  },
];

function buildDirectWhatsappUrl(customNote?: string): string {
  const lines = [
    'Bonjour ProfEPS.ma,',
    'Je souhaite commander "Le Grand Guide EPS : +300 Situations d\'Apprentissages" (650 pages Français & Arabe) au tarif unique de 99 DH.',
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

  // Situations-only interactive carousel state (NO grids, NO annex, NO index inside carousel)
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [slideLang, setSlideLang] = useState<'fr' | 'ar'>('fr');

  // Zoom lightbox modal (either active carousel sheet or chapter cycle sheet)
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    caption: string;
    isCarouselSheet: boolean;
  } | null>(null);

  // Cycle 12-session bridge interactive tabs
  const [cycleChapId, setCycleChapId] = useState<CourtType>('handball');
  const [cycleVisualTab, setCycleVisualTab] = useState<'cycle' | 'secu'>('cycle');

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeSlide = CAROUSEL_SLIDES[carouselIndex] || CAROUSEL_SLIDES[0];
  const activeSheetImage = slideLang === 'fr' ? activeSlide.frImage : activeSlide.arImage;
  const activeSheetPage = slideLang === 'fr' ? activeSlide.chapterPageFr : activeSlide.chapterPageAr;

  const cycleChapter =
    EBOOK_CHAPTERS.find((c) => c.id === cycleChapId) || EBOOK_CHAPTERS[0];

  const handlePrevSlide = () => {
    setCarouselIndex((prev) => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length);
  };

  const handleNextSlide = () => {
    setCarouselIndex((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
  };

  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImage(null);
      } else if (lightboxImage.isCarouselSheet && e.key === 'ArrowLeft') {
        setCarouselIndex((prev) => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length);
      } else if (lightboxImage.isCarouselSheet && e.key === 'ArrowRight') {
        setCarouselIndex((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

  const openCarouselLightbox = () => {
    setLightboxImage({
      src: activeSheetImage,
      alt: `${activeSlide.badgeLabel} — ${slideLang === 'fr' ? activeSlide.titleFr : activeSlide.titleAr}`,
      caption: `${activeSlide.badgeLabel} · Page ${activeSheetPage} / 650 · ${slideLang === 'fr' ? 'Version Française' : 'Version Arabe'}`,
      isCarouselSheet: true,
    });
  };

  const mainWhatsappHref = buildDirectWhatsappUrl();
  const slideWhatsappHref = buildDirectWhatsappUrl(
    `Fiche consultée dans l'aperçu : ${activeSlide.badgeLabel} (${activeSlide.titleFr}).`
  );

  const effectiveLightboxSrc = lightboxImage?.isCarouselSheet
    ? activeSheetImage
    : lightboxImage?.src || '';
  const effectiveLightboxAlt = lightboxImage?.isCarouselSheet
    ? `${activeSlide.badgeLabel} — ${slideLang === 'fr' ? activeSlide.titleFr : activeSlide.titleAr}`
    : lightboxImage?.alt || '';
  const effectiveLightboxCaption = lightboxImage?.isCarouselSheet
    ? `${activeSlide.badgeLabel} · Page ${activeSheetPage} / 650 · ${slideLang === 'fr' ? 'Fiche Française' : 'الصفحة بالعربية (Arabe)'}`
    : lightboxImage?.caption || '';

  return (
    <div className="min-h-screen w-full bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-[#E8ECFA] no-print">
      {/* Unified ProfEPS.ma Portal Navbar */}
      <UnifiedProfepsNavbar isDark={isDark} onToggleTheme={onToggleTheme} />

      {/* 1. HERO SECTION — MATCHING THE NAVY BLUEPRINT COVER DESIGN */}
      <section
        className="w-full relative overflow-hidden bg-[#0E1633] text-white pt-10 pb-14 lg:pt-14 lg:pb-16 border-b border-[#1E2A4F]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 78% 22%, rgba(51, 71, 214, 0.24), transparent 52%), linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 42px 42px, 42px 42px',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono uppercase tracking-[0.16em] text-[#FFB300] font-bold">
                <span>OP 2007 · OP 2009</span>
                <span className="text-[#4E5E8C]" aria-hidden="true">·</span>
                <span className="text-[#CBD5E1]">Édition Bilingue Français / Arabe · 650 Pages A4</span>
              </div>

              <div className="space-y-2">
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white">
                  Le Grand Guide EPS :<br />
                  <span className="text-[#FFB300]">+{TOTAL_SITUATIONS_COUNT} Situations d’Apprentissages</span>
                </h1>
                <div
                  dir="rtl"
                  lang="ar"
                  className="text-lg sm:text-2xl font-bold text-[#E2E8F0] text-left"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  الدليل الشامل للتربية البدنية والرياضية
                </div>
              </div>

              <p className="text-sm sm:text-base font-mono font-semibold text-[#9AA6C4] tracking-wide">
                Sports collectifs · Athlétisme · Gymnastique · PPG &amp; jeux ludiques
              </p>

              <p className="text-base sm:text-[17px] text-[#DCE3F5] leading-relaxed max-w-2xl">
                Conçu par <strong className="text-white">Abdelkhalek Elboudani</strong> pour les
                enseignants d’EPS et candidats CRMEF : chaque situation contient{' '}
                <strong className="text-[#FFB300]">
                  le grand schéma légendé, le but de l’élève, le déroulement numéroté, les consignes,
                  les critères de réalisation, les critères de réussite, les variables et la sécurité
                </strong>{' '}
                — <strong className="text-white">tous prêts à copier-coller dans vos fiches de préparation et à employer directement sur le terrain</strong>, avec chaque page en français suivie de sa page miroir en arabe.
              </p>

              <div className="grid grid-cols-3 gap-4 border-y border-white/15 py-4 max-w-xl">
                <div>
                  <div className="font-mono text-2xl font-bold text-white tabular-nums">
                    650 p.
                  </div>
                  <div className="text-xs text-[#9AA6C4]">
                    300 FR + 300 Arabe
                  </div>
                </div>
                <div className="border-l border-white/15 pl-4">
                  <div className="font-mono text-2xl font-bold text-white tabular-nums">
                    15 APS
                  </div>
                  <div className="text-xs text-[#9AA6C4]">
                    Cycles 12 s. &amp; Grilles 40 él.
                  </div>
                </div>
                <div className="border-l border-white/15 pl-4">
                  <div className="font-mono text-2xl font-bold text-[#FFB300] tabular-nums">
                    99 DH
                  </div>
                  <div className="text-xs text-[#9AA6C4]">
                    Tarif unique · PDF WhatsApp
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={mainWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white font-extrabold text-sm sm:text-base whitespace-nowrap transition-colors shadow-lg shadow-black/25"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.03 2C6.51 2 2.04 6.46 2.04 11.97c0 1.94.56 3.76 1.52 5.3L2 22l4.86-1.52A9.93 9.93 0 0 0 12.03 22C17.54 22 22 17.54 22 12.03 22 6.51 17.54 2 12.03 2zm5.81 14.12c-.25.7-1.45 1.33-2 1.41-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.08.17-.2.74-.86.94-1.15.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.08.12.08.7-.17 1.4z" />
                  </svg>
                  Commander
                </a>
                <a
                  href="#carrousel"
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg border border-white/25 bg-[#152047] hover:border-[#FFB300] hover:text-[#FFB300] text-white font-bold text-sm sm:text-base whitespace-nowrap transition-colors"
                >
                  Feuilleter les vraies fiches PDF ↓
                </a>
              </div>

              <p className="text-xs text-[#9AA6C4]">
                « Toutes testées avec mes élèves, sur le terrain. » · Envoi direct du PDF intégral sur
                WhatsApp après virement (99 DH) · Ressource pédagogique indépendante (non officielle MENPS).
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[395px] rounded-xl overflow-hidden border border-white/20 bg-[#131E3A] shadow-2xl shadow-black/50 p-2.5">
                {coverFailed ? (
                  <div className="aspect-[595/842] rounded-lg bg-[#0E1633] text-white flex flex-col items-center justify-center p-6 text-center border border-white/10">
                    <span className="font-mono text-xs text-[#FFB300] uppercase tracking-widest">
                      ProfEPS.ma · OP 2007 · OP 2009
                    </span>
                    <div className="font-display text-2xl font-extrabold mt-2">
                      Le Grand Guide EPS
                    </div>
                    <div className="text-sm text-[#FFB300] font-bold mt-1">
                      +300 Situations d’Apprentissages
                    </div>
                    <div className="text-xs text-[#9AA6C4] mt-3">15 APS · 650 PAGES</div>
                  </div>
                ) : (
                  <img
                    src={COVER_IMAGE_URL}
                    alt="Page de garde officielle — Le Grand Guide EPS : +300 Situations d'Apprentissages (650 pages Français et Arabe)"
                    onError={() => setCoverFailed(true)}
                    className="w-full aspect-[595/842] rounded-lg object-cover block"
                  />
                )}
                <div className="mt-2.5 flex items-center justify-between text-xs text-[#CBD5E1] px-1">
                  <span className="font-semibold text-white">
                    Page de garde · Édition FR / Arabe
                  </span>
                  <span className="font-mono text-[#FFB300] font-bold tabular-nums">
                    650 pages A4 · 99 DH
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. ANATOMY STRIP: EVERYTHING READY TO PASTE & USE ON THE FIELD */}
      <section className="w-full border-b border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-5">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
                Contenu de chaque fiche situation (FR &amp; Arabe)
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0E1633] dark:text-white mt-0.5">
                Tout est déjà rédigé : prêt à coller dans vos fiches et à employer sur le terrain
              </h2>
            </div>
            <div className="text-xs font-mono font-bold text-[#15803D] dark:text-[#4ADE80] shrink-0">
              8 blocs standardisés sur chaque fiche
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {READY_TO_PASTE_BLOCKS.map((item, idx) => (
              <div
                key={item.label}
                className="rounded-lg border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-3.5"
              >
                <div className="font-mono text-[11px] font-bold text-[#3347D6] dark:text-[#8FA0FF] tabular-nums">
                  0{idx + 1}.
                </div>
                <div className="font-display font-bold text-sm text-[#0E1633] dark:text-white mt-0.5">
                  {item.label}
                </div>
                <p className="text-xs text-[#475569] dark:text-[#9AA6C4] mt-1 leading-snug">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE SITUATIONS-ONLY CAROUSEL (REAL EXTRACTED HD PAGES FROM THE NEW PDF) */}
      <section
        id="carrousel"
        aria-roledescription="carousel"
        aria-label="Carrousel d'exemples réels de fiches situations tirées du PDF"
        className="w-full bg-white dark:bg-[#131E3A] py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
                Pages Réelles du PDF (650 Pages · Français &amp; Arabe)
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1633] dark:text-white mt-1">
                Feuilletez 6 Véritables Fiches Situations Tirées du Guide
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#9AA6C4] mt-1 max-w-2xl">
                Chaque diapositive affiche la page exacte tirée du nouveau PDF (grand schéma
                unifié, but de l’élève, déroulement, consignes, critères de réalisation, critères de
                réussite, variables et sécurité) ainsi que sa page miroir en arabe.
              </p>
            </div>

            {/* Prev / Next + Counter */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Fiche précédente"
                className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-white text-sm font-bold hover:border-[#3347D6] whitespace-nowrap transition-colors cursor-pointer"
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
                className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-white text-sm font-bold hover:border-[#3347D6] whitespace-nowrap transition-colors cursor-pointer"
              >
                Suivante →
              </button>
            </div>
          </div>

          {/* Carousel Selector Tabs + FR/AR Toggle */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E4E2DA] dark:border-[#24304F]">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Choisir une fiche situation"
            >
              {CAROUSEL_SLIDES.map((slide, idx) => (
                <button
                  key={slide.badgeLabel}
                  type="button"
                  role="tab"
                  aria-selected={carouselIndex === idx}
                  onClick={() => setCarouselIndex(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap border transition-colors cursor-pointer ${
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
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap border transition-colors cursor-pointer ${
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
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap border transition-colors cursor-pointer ${
                  slideLang === 'ar'
                    ? 'bg-[#3347D6] text-white border-[#3347D6]'
                    : 'bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-white border-[#E4E2DA] dark:border-[#24304F]'
                }`}
              >
                الصفحة بالعربية (Arabe)
              </button>
            </div>
          </div>

          {/* 12-Col Carousel Stage: Real High-Res A4 PDF Sheet (8 cols) + Field Summary & CTA (4 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] p-3 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
                <span className="font-mono font-bold text-[#0E1633] dark:text-white tabular-nums">
                  {activeSlide.badgeLabel} · Page {activeSheetPage} / 650 (
                  {slideLang === 'fr' ? 'Version Française' : 'Version Arabe'})
                </span>
                <button
                  type="button"
                  onClick={openCarouselLightbox}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] hover:border-[#3347D6] text-xs font-bold text-[#0E1633] dark:text-white transition-colors cursor-pointer"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                    <path d="M11 8v6" />
                    <path d="M8 11h6" />
                  </svg>
                  Agrandir en plein écran
                </button>
              </div>

              <button
                type="button"
                onClick={openCarouselLightbox}
                aria-label={`Agrandir la fiche ${activeSlide.badgeLabel} en plein écran`}
                className="w-full block rounded-lg overflow-hidden border border-[#CBD5E1] dark:border-[#24304F] bg-white shadow-md hover:shadow-lg transition-shadow cursor-zoom-in"
              >
                <img
                  key={`${activeSlide.badgeLabel}-${slideLang}`}
                  src={activeSheetImage}
                  alt={`Page réelle du PDF — ${activeSlide.badgeLabel} : ${
                    slideLang === 'fr' ? activeSlide.titleFr : activeSlide.titleAr
                  }`}
                  className="w-full h-auto block bg-white"
                />
              </button>
            </div>

            <aside className="lg:col-span-4 rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] p-5 space-y-4 lg:sticky lg:top-20">
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#3347D6] dark:text-[#8FA0FF]">
                  {activeSlide.badgeLabel} · {activeSlide.disciplineLabel}
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#0E1633] dark:text-white mt-1 leading-snug">
                  {activeSlide.titleFr}
                </h3>
                <div
                  dir="rtl"
                  lang="ar"
                  className="text-sm font-bold text-[#B45309] dark:text-[#FFB300] mt-1 text-right"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  {activeSlide.titleAr}
                </div>
                <p className="text-sm text-[#475569] dark:text-[#9AA6C4] mt-2 leading-relaxed">
                  {activeSlide.fieldTakeaway}
                </p>
              </div>

              <div className="border-t border-[#E4E2DA] dark:border-[#24304F] pt-3 space-y-2.5 text-xs">
                <div>
                  <span className="font-bold text-[#0E1633] dark:text-white">Objectif : </span>
                  <span className="text-[#475569] dark:text-[#9AA6C4]">
                    {activeSlide.objectiveFr}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-[#0E1633] dark:text-white">But de l’élève : </span>
                  <span className="text-[#475569] dark:text-[#9AA6C4]">
                    {activeSlide.studentGoalFr}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-[#059669] dark:text-[#4ADE80]">- Simplifier : </span>
                  <span className="text-[#475569] dark:text-[#9AA6C4]">
                    {activeSlide.variablesSimplify}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-[#DC2626] dark:text-[#FCA5A5]">+ Complexifier : </span>
                  <span className="text-[#475569] dark:text-[#9AA6C4]">
                    {activeSlide.variablesComplexify}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-[#0E1633] dark:text-white">Sécurité : </span>
                  <span className="text-[#475569] dark:text-[#9AA6C4]">
                    {activeSlide.safetyFr}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-3 text-xs text-[#475569] dark:text-[#9AA6C4] leading-relaxed">
                <strong className="text-[#0E1633] dark:text-white">Prêt à l’emploi :</strong>{' '}
                Critères de réalisation, critères de réussite, consignes orales, déroulement et
                variables prêts à coller dans vos fiches et à employer sur le terrain (FR &amp; Arabe).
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

      {/* 3. CYCLE 12 SEANCES BRIDGE + SECURITY/INCLUSION + 15 CHAPTERS */}
      <section
        id="programme"
        className="w-full border-t border-[#E4E2DA] dark:border-[#24304F] py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
                Ouverture de Chaque Chapitre · Cycle 12 Séances, Sécurité &amp; Évaluation
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1633] dark:text-white">
                Ne Cherchez Plus Quoi Faire à Chaque Séance du Cycle
              </h2>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#9AA6C4] leading-relaxed">
                Dans la nouvelle édition de 650 pages, chaque chapitre s’ouvre par deux pages
                structurantes avant les 20 fiches situations bilingues FR / Arabe :
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-4">
                  <div className="font-mono text-xs font-bold text-[#3347D6] dark:text-[#8FA0FF]">
                    PAGE 1 DU CHAPITRE
                  </div>
                  <div className="font-display font-bold text-base text-[#0E1633] dark:text-white mt-1">
                    Matrice Cycle 12 Séances &amp; Règlement
                  </div>
                  <p className="text-xs text-[#475569] dark:text-[#9AA6C4] mt-1 leading-relaxed">
                    4 thèmes techniques, dimensions officielles &amp; règlement essentiel, 3 routines
                    d’échauffement spécifiques et tableau S01 → S12 indiquant les fiches à mobiliser.
                  </p>
                </div>
                <div className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-4">
                  <div className="font-mono text-xs font-bold text-[#B45309] dark:text-[#FFB300]">
                    PAGE 2 DU CHAPITRE
                  </div>
                  <div className="font-display font-bold text-base text-[#0E1633] dark:text-white mt-1">
                    Sécurité, Inclusion &amp; Évaluation
                  </div>
                  <p className="text-xs text-[#475569] dark:text-[#9AA6C4] mt-1 leading-relaxed">
                    Mixité &amp; engagement, rôles actifs des élèves dispensés, gestion des classes
                    chargées (40 élèves), 4 critères observables et repères Collège OP 2009 / Lycée OP 2007.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-3">
                <div className="flex items-center gap-1.5 mb-2.5">
                  <button
                    type="button"
                    onClick={() => setCycleVisualTab('cycle')}
                    className={`flex-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      cycleVisualTab === 'cycle'
                        ? 'bg-[#0E1633] text-white border-[#0E1633] dark:bg-[#FFB300] dark:text-[#0E1633] dark:border-[#FFB300]'
                        : 'bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-white border-[#E4E2DA] dark:border-[#24304F]'
                    }`}
                  >
                    Cycle 12 Séances (p. 5)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCycleVisualTab('secu')}
                    className={`flex-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      cycleVisualTab === 'secu'
                        ? 'bg-[#0E1633] text-white border-[#0E1633] dark:bg-[#FFB300] dark:text-[#0E1633] dark:border-[#FFB300]'
                        : 'bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-white border-[#E4E2DA] dark:border-[#24304F]'
                    }`}
                  >
                    Sécurité &amp; Évaluation (p. 6)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src:
                        cycleVisualTab === 'cycle'
                          ? '/assets/ebook-previews/cycle-hb-s12.webp'
                          : '/assets/ebook-previews/cycle-hb-secu.webp',
                      alt:
                        cycleVisualTab === 'cycle'
                          ? 'Matrice Cycle 12 séances Handball (Page 5)'
                          : 'Page Sécurité, inclusion & évaluation Handball (Page 6)',
                      caption:
                        cycleVisualTab === 'cycle'
                          ? 'Exemple réel · Chapitre 01 Handball · Cycle 12 Séances (Page 5 / 650)'
                          : 'Exemple réel · Chapitre 01 Handball · Sécurité, inclusion & évaluation (Page 6 / 650)',
                      isCarouselSheet: false,
                    })
                  }
                  className="w-full block rounded-lg overflow-hidden border border-[#CBD5E1] dark:border-[#24304F] bg-white cursor-zoom-in"
                >
                  <img
                    src={
                      cycleVisualTab === 'cycle'
                        ? '/assets/ebook-previews/cycle-hb-s12.webp'
                        : '/assets/ebook-previews/cycle-hb-secu.webp'
                    }
                    alt={
                      cycleVisualTab === 'cycle'
                        ? 'Aperçu réel de la matrice Cycle 12 séances tirée du nouveau PDF'
                        : 'Aperçu réel de la page Sécurité, inclusion et évaluation tirée du nouveau PDF'
                    }
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive 12-session Cycle Preview */}
          <div className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-5 sm:p-6 mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E4E2DA] dark:border-[#24304F]">
              <div>
                <div className="font-mono text-xs font-bold text-[#3347D6] dark:text-[#8FA0FF] uppercase">
                  Aperçu interactif du pont Cycle 12 Séances ↔ Fiches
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
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap border transition-colors cursor-pointer ${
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
                  Inclus : Cycle 12 séances + Sécurité/Inclusion + Grille 40 élèves
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BEFORE vs AFTER COMPARISON */}
      <section className="w-full border-t border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] py-14">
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
                  <li>• Rédiger à la main consignes, critères de réalisation, critères de réussite et variables de différenciation pour chaque fiche.</li>
                  <li>• Schémas brouillons peu lisibles sans légende standardisée ni étapes numérotées pour guider les élèves.</li>
                  <li>• Aucune version bilingue prête quand un candidat CRMEF ou collègue cherche les formulations exactes en arabe.</li>
                </ul>
              </div>

              <div className="rounded-xl border-2 border-[#3347D6] bg-[#FBFAF7] dark:bg-[#0B1226] p-6 space-y-3">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#15803D] dark:text-[#4ADE80]">
                  Avec Le Grand Guide EPS (650 pages FR &amp; Arabe)
                </div>
                <ul className="space-y-2.5 text-sm text-[#0E1633] dark:text-[#E8ECFA] font-medium">
                  <li>• Grand schéma unifié avec légende claire et étapes numérotées reliées directement au déroulement sur le terrain.</li>
                  <li>• Toutes les rubriques déjà prêtes à coller dans vos fiches : but de l’élève, consignes orales, critères de réalisation, critères de réussite, variables (-/+) et sécurité.</li>
                  <li>• Chaque fiche en français immédiatement suivie de sa page miroir complète en arabe.</li>
                  <li>• Cycles 12 séances, inclusion (mixité, élèves dispensés), classes chargées de 40 élèves, PPG et Jeux Ludiques inclus.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4B. REAL COMMUNITY TESTIMONIALS CAROUSEL & FORM */}
      <EbookTestimonialsSection />

      {/* 5. DIRECT WHATSAPP ORDERING BLOCK (99 DH UNIQUE PRICE - NO ACCESS CODE / NO VISIBLE PHONE NUMBER) */}
      <section
        id="commander"
        className="w-full border-t border-[#E4E2DA] dark:border-[#24304F] py-14"
      >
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
                  15 disciplines (incl. PPG &amp; Jeux Ludiques) · +300 Situations prêtes à coller et à
                  employer sur le terrain · 15 grilles 40 élèves.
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
              <div className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] p-4">
                <div className="font-mono text-xs font-bold text-[#3347D6] dark:text-[#8FA0FF]">
                  ÉTAPE 01
                </div>
                <div className="font-display font-bold text-base text-[#0E1633] dark:text-white mt-1">
                  Écrivez sur WhatsApp
                </div>
                <p className="text-xs text-[#475569] dark:text-[#9AA6C4] mt-1 leading-relaxed">
                  Cliquez sur le bouton « Commander » ci-dessous pour ouvrir directement la
                  discussion sur WhatsApp.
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
                Auteur : <strong className="text-[#0E1633] dark:text-white">Abdelkhalek Elboudani</strong>
                <br />
                profepsma@gmail.com · Envoi PDF via WhatsApp
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section className="w-full border-t border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] py-14">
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

      {/* 6B. CROSS-LINKS TO COACHING COLLECTION (HANDBALL, BASKET-BALL, FOOTBALL, VOLLEY-BALL) */}
      <section className="w-full border-t border-[#E4E2DA] dark:border-[#24304F] py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-6 flex flex-col sm:flex-row items-center gap-5 shadow-sm">
            <a
              href="/ebook-handball-performance.html"
              className="w-28 shrink-0 rounded-xl overflow-hidden border border-[#E4E2DA] dark:border-[#24304F] shadow-md hover:opacity-95 transition-opacity"
            >
              <img
                src="/assets/ebook-handball-previews/cover-handball-performance.webp"
                alt="Couverture de l'ebook Handball Performance (218 pages)"
                className="w-full h-auto block"
                loading="lazy"
              />
            </a>
            <div className="flex-1 text-center sm:text-left">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0369A1] dark:text-[#38BDF8] font-bold">
                Nouveau · 218 Pages A4 · 79 DH
              </div>
              <h2 className="font-display text-lg font-extrabold text-[#0E1633] dark:text-white mt-1">
                Handball Performance : 104 Fiches &amp; Guide du Coach
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#9AA6C4] mt-1.5 leading-relaxed">
                104 situations dont 12 gardien, défenses 0-6/1-5/3-2-1, règles IHF 2025, 25 fiches PPS 12 semaines et 34 remédiations du coach.
              </p>
              <div className="mt-3">
                <a
                  href="/ebook-handball-performance.html"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white font-bold text-xs sm:text-sm whitespace-nowrap transition-colors shadow-sm"
                >
                  Découvrir l&apos;ebook Handball →
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-6 flex flex-col sm:flex-row items-center gap-5 shadow-sm">
            <a
              href="/ebook-basketball-performance.html"
              className="w-28 shrink-0 rounded-xl overflow-hidden border border-[#E4E2DA] dark:border-[#24304F] shadow-md hover:opacity-95 transition-opacity"
            >
              <img
                src="/assets/ebook-basketball-previews/cover-basketball-performance-v2.webp"
                alt="Couverture de l'ebook Basket-ball Performance (254 pages)"
                className="w-full h-auto block"
                loading="lazy"
              />
            </a>
            <div className="flex-1 text-center sm:text-left">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C2410C] dark:text-[#FB923C] font-bold">
                Nouveau · 225 Pages A4 · 79 DH
              </div>
              <h2 className="font-display text-lg font-extrabold text-[#0E1633] dark:text-white mt-1">
                Basket-ball Performance : 138 Fiches &amp; Guide du Coach
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#9AA6C4] mt-1.5 leading-relaxed">
                138 situations (Pick &amp; Roll, Horns, zones), règles FIBA 2026, 29 fiches PPS 12 semaines, 31 remédiations et 12 séances types.
              </p>
              <div className="mt-3">
                <a
                  href="/ebook-basketball-performance.html"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold text-xs sm:text-sm whitespace-nowrap transition-colors shadow-sm"
                >
                  Découvrir l&apos;ebook Basket-ball →
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-6 flex flex-col sm:flex-row items-center gap-5 shadow-sm">
            <a
              href="/ebook-football-performance.html"
              className="w-28 shrink-0 rounded-xl overflow-hidden border border-[#E4E2DA] dark:border-[#24304F] shadow-md hover:opacity-95 transition-opacity"
            >
              <img
                src="/assets/ebook-football-previews/cover-football-performance.webp"
                alt="Couverture de l'ebook Football Performance (222 pages)"
                className="w-full h-auto block"
                loading="lazy"
              />
            </a>
            <div className="flex-1 text-center sm:text-left">
              <div className="text-xs font-mono uppercase tracking-widest text-[#15803D] dark:text-[#4ADE80] font-bold">
                Édition Coach · 222 Pages A4 · 79 DH
              </div>
              <h2 className="font-display text-lg font-extrabold text-[#0E1633] dark:text-white mt-1">
                Football Performance : 100 Fiches &amp; Guide du Coach
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#9AA6C4] mt-1.5 leading-relaxed">
                100 situations en 25 parties, systèmes (4-3-3, 4-2-3-1, 3-5-2), PPS 12 semaines, 36 remédiations et 12 séances types.
              </p>
              <div className="mt-3">
                <a
                  href="/ebook-football-performance.html"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-xs sm:text-sm whitespace-nowrap transition-colors shadow-sm"
                >
                  Découvrir l&apos;ebook Football →
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-6 flex flex-col sm:flex-row items-center gap-5 shadow-sm">
            <a
              href="/ebook-volleyball-performance.html"
              className="w-28 shrink-0 rounded-xl overflow-hidden border border-[#E4E2DA] dark:border-[#24304F] shadow-md hover:opacity-95 transition-opacity"
            >
              <img
                src="/assets/ebook-volleyball-previews/cover.jpg"
                alt="Couverture de l'ebook Volley-ball Performance (202 pages)"
                className="w-full h-auto block"
                loading="lazy"
              />
            </a>
            <div className="flex-1 text-center sm:text-left">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C81E2B] dark:text-[#F87171] font-bold">
                Édition Coach · 202 Pages A4 · 79 DH
              </div>
              <h2 className="font-display text-lg font-extrabold text-[#0E1633] dark:text-white mt-1">
                Volley-ball Performance : Guide du Coach · Niveau Avancé
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#9AA6C4] mt-1.5 leading-relaxed">
                100 situations 18×9 m, systèmes 4-2 / 6-2 / 5-1, PPS d&apos;intersaison 12 semaines, 30 remédiations du coach et 12 séances types.
              </p>
              <div className="mt-3">
                <a
                  href="/ebook-volleyball-performance.html"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C81E2B] hover:bg-[#A61722] text-white font-bold text-xs sm:text-sm whitespace-nowrap transition-colors shadow-sm"
                >
                  Découvrir l&apos;ebook Volley-ball →
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-6 flex flex-col sm:flex-row items-center gap-5 shadow-sm md:col-span-2">
            <a
              href="/ebook-athletisme-performance.html"
              className="w-28 shrink-0 rounded-xl overflow-hidden border border-[#E4E2DA] dark:border-[#24304F] shadow-md hover:opacity-95 transition-opacity"
            >
              <img
                src="/assets/ebook-athletisme-previews/cover-athletisme-performance.webp"
                alt="Couverture de l'ebook Athlétisme Performance (238 pages)"
                className="w-full h-auto block"
                loading="lazy"
              />
            </a>
            <div className="flex-1 text-center sm:text-left">
              <div className="text-xs font-mono uppercase tracking-widest text-[#065F46] dark:text-[#34D399] font-bold">
                Nouveau · 238 Pages A4 · 79 DH
              </div>
              <h2 className="font-display text-lg font-extrabold text-[#0E1633] dark:text-white mt-1">
                Athlétisme Performance : 96 Situations, 12 Épreuves &amp; 13 Cycles
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#9AA6C4] mt-1.5 leading-relaxed">
                Vitesse, haies, relais, demi-fond, sauts (longueur, triple, hauteur, perche), lancers (poids, disque, javelot), 37 remédiations, 16 fiches PPS et 10 outils jury.
              </p>
              <div className="mt-3">
                <a
                  href="/ebook-athletisme-performance.html"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#064E3B] text-white font-bold text-xs sm:text-sm whitespace-nowrap transition-colors shadow-sm"
                >
                  Découvrir l&apos;ebook Athlétisme →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Zoom Lightbox Modal for Real PDF Pages */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={effectiveLightboxCaption}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-[1200] bg-[#070B18]/92 backdrop-blur-sm flex flex-col items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-xl border border-white/20 bg-[#0E1633] overflow-hidden shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/15 bg-[#0B1226] text-white">
              <div className="font-mono text-xs font-bold text-[#FFB300] truncate">
                {effectiveLightboxCaption}
              </div>

              <div className="flex items-center gap-1.5">
                {lightboxImage.isCarouselSheet && (
                  <>
                    <button
                      type="button"
                      onClick={() => setSlideLang('fr')}
                      className={`px-2.5 py-1 rounded text-xs font-bold border cursor-pointer ${
                        slideLang === 'fr'
                          ? 'bg-[#3347D6] text-white border-[#3347D6]'
                          : 'bg-[#131E3A] text-white border-white/20'
                      }`}
                    >
                      FR
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideLang('ar')}
                      className={`px-2.5 py-1 rounded text-xs font-bold border cursor-pointer ${
                        slideLang === 'ar'
                          ? 'bg-[#3347D6] text-white border-[#3347D6]'
                          : 'bg-[#131E3A] text-white border-white/20'
                      }`}
                    >
                      Arabe
                    </button>
                    <button
                      type="button"
                      onClick={handlePrevSlide}
                      aria-label="Fiche précédente"
                      className="px-2.5 py-1 rounded text-xs font-bold border border-white/20 bg-[#131E3A] hover:border-[#FFB300] cursor-pointer"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={handleNextSlide}
                      aria-label="Fiche suivante"
                      className="px-2.5 py-1 rounded text-xs font-bold border border-white/20 bg-[#131E3A] hover:border-[#FFB300] cursor-pointer"
                    >
                      →
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxImage(null)}
                  aria-label="Fermer l'aperçu agrandi"
                  className="px-3 py-1 rounded text-xs font-bold bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                >
                  Fermer ✕
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-3 sm:p-5 flex justify-center bg-[#131E3A]">
              <img
                src={effectiveLightboxSrc}
                alt={effectiveLightboxAlt}
                className="w-full max-w-[760px] h-auto rounded shadow-xl bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* Unified ProfEPS.ma 5-Column Portal Footer */}
      <UnifiedProfepsFooter />

      {/* Sticky Floating WhatsApp Icon at Bottom Right */}
      <StickyWhatsappButton href={mainWhatsappHref} />
    </div>
  );
};
