import React, { useEffect, useRef, useState } from 'react';

interface UnifiedProfepsNavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const UnifiedProfepsNavbar: React.FC<UnifiedProfepsNavbarProps> = ({
  isDark,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setToolsOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 920) {
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <div
      className="peps-navbar atlas-header no-print"
      id="pepsNavbar"
      role="navigation"
      aria-label="Navigation principale"
    >
      <div className="peps-nav-container">
        {/* Zone 1: Brand Crest & Wordmark (Identical to ProfEPS.ma) */}
        <a
          href="/"
          className="peps-nav-logo"
          aria-label="ProfEPS.ma - Éducation Physique et Sportive au Maroc"
        >
          <span className="peps-nav-logo-mark" aria-hidden="true">
            <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" className="peps-logo-svg">
              <defs>
                <linearGradient id="hdrShieldGrad" x1="12" y1="8" x2="116" y2="120" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3347D6" />
                  <stop offset="55%" stopColor="#4A49EA" />
                  <stop offset="100%" stopColor="#6D4AFF" />
                </linearGradient>
                <linearGradient id="hdrAmberGrad" x1="22" y1="36" x2="104" y2="82" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFB300" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
              </defs>
              <rect x="6" y="6" width="116" height="116" rx="30" fill="url(#hdrShieldGrad)" />
              <rect x="9" y="9" width="110" height="110" rx="27" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2" />
              <path d="M 22 78 C 36 46, 68 32, 104 38 C 80 46, 56 60, 42 82 Z" fill="url(#hdrAmberGrad)" />
              <circle cx="74" cy="27" r="9.2" fill="#FFB300" stroke="#FFFFFF" strokeWidth="2.4" />
              <line x1="69" y1="41" x2="58" y2="63" stroke="#FFFFFF" strokeWidth="10.4" strokeLinecap="round" />
              <path d="M 45 52 L 53 44 L 68 42 L 83 45 L 94 37" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 44 78 L 59 62 L 78 66 L 73 79" stroke="#FFFFFF" strokeWidth="6.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 22 86 C 36 81, 52 84, 64 92 C 76 84, 92 81, 106 86 L 106 102 C 92 97, 76 100, 64 108 C 52 100, 36 97, 22 102 Z" fill="#C7D7FE" />
              <path d="M 26 80 C 39 75, 53 78, 64 86 C 75 78, 89 75, 102 80 L 102 95 C 89 90, 75 93, 64 101 C 53 93, 39 90, 26 95 Z" fill="#FFFFFF" />
              <line x1="64" y1="84" x2="64" y2="102" stroke="#3347D6" strokeWidth="3" strokeLinecap="round" />
              <polygon points="61,98 64,108.5 67,98" fill="#FFB300" />
            </svg>
          </span>
          <span className="peps-nav-logo-lockup">
            <span className="peps-nav-logo-text">
              Prof<span>EPS</span>
              <em className="peps-logo-tld">.ma</em>
            </span>
            <span className="peps-nav-logo-sub">Éducation &amp; Sport</span>
          </span>
        </a>

        {/* Zone 2: Ultra-Short Primary Navigation */}
        <div className={`peps-nav-menu ${mobileOpen ? 'active' : ''}`} id="pepsNavMenu">
          <a href="/generateur.html" className="peps-nav-link">
            Générateur
          </a>
          <a href="/ebooks.html" className="peps-nav-link active">
            Ebooks
          </a>
          <a href="/concours-crmef-hub.html" className="peps-nav-link">
            Prépa CRMEF &amp; Examens
          </a>
          <a href="/calculateur-note-eps-maroc.html" className="peps-nav-link">
            Notation EPS (/20)
          </a>

          <div
            ref={dropdownRef}
            className={`peps-dropdown ${toolsOpen ? 'open' : ''}`}
            id="pepsCalcDropdown"
          >
            <a
              href="/hub-outils-sport-performance.html"
              className="peps-nav-link"
              id="pepsDropdownTrigger"
              aria-expanded={toolsOpen}
              aria-haspopup="true"
              onClick={(e) => {
                if (window.innerWidth <= 920) {
                  e.preventDefault();
                  setToolsOpen((o) => !o);
                }
              }}
            >
              <span>Outils &amp; Portail</span>
              <span className="peps-dropdown-caret" aria-hidden="true">▾</span>
            </a>
            <div className="peps-dropdown-menu" id="pepsDropdownMenu">
              <div className="peps-dropdown-section peps-dropdown-section--tools">
                <div className="peps-dropdown-group-label peps-dropdown-group-label--tools">
                  Outils &amp; Calculateurs
                </div>
                <a href="/calculateur-vma.html" className="peps-dropdown-item peps-dropdown-featured">
                  Calculateur VMA
                </a>
                <a href="/tables-de-marque-eps.html" className="peps-dropdown-item">
                  Tables de Marque (6 Sports) →
                </a>
                <a href="/calculateur-vdot-asr-endurance.html" className="peps-dropdown-item">
                  Calculateur VDOT &amp; Allures
                </a>
                <a href="/calculateur-asr-reserve-vitesse.html" className="peps-dropdown-item">
                  Réserve Anaérobie (ASR)
                </a>
                <a href="/calculateur-frequence-cardiaque-karvonen.html" className="peps-dropdown-item">
                  FC Max &amp; Zones Karvonen
                </a>
                <a href="/calculateur-charge-rpe-foster-acwr.html" className="peps-dropdown-item">
                  Charge RPE Foster &amp; ACWR
                </a>
                <a href="/hub-outils-sport-performance.html" className="peps-dropdown-item peps-dropdown-hub peps-dropdown-hub--tools">
                  Tous les Calculateurs &amp; Outils (17) →
                </a>
              </div>
              <div className="peps-dropdown-section peps-dropdown-section--portals">
                <div className="peps-dropdown-group-label peps-dropdown-group-label--portals">
                  Portails &amp; Ressources
                </div>
                <a href="/orientations-pedagogiques-toutes-matieres.html" className="peps-dropdown-item">
                  Orientations Pédagogiques (34 PDF)
                </a>
                <a href="/hub-aps-sports-eps-maroc.html" className="peps-dropdown-item">
                  Portail des Sports &amp; APS (13 Sports)
                </a>
                <a href="/bibliotheque-numerique-eps.html" className="peps-dropdown-item">
                  Grande Bibliothèque EPS
                </a>
                <a href="/blog.html" className="peps-dropdown-item">
                  Blog &amp; Guides de Terrain
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Zone 3: Theme Toggle & Mobile Hamburger */}
        <div className="peps-nav-right">
          <button
            type="button"
            className="atlas-theme-toggle"
            id="atlasThemeToggle"
            onClick={onToggleTheme}
            aria-label="Basculer le mode sombre ou clair"
            title="Mode sombre / Mode clair"
          >
            {isDark ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
            <span className="atlas-theme-label" id="atlasThemeLabel">
              {isDark ? 'Mode clair' : 'Mode nuit'}
            </span>
          </button>

          <button
            type="button"
            className={`peps-nav-toggle ${mobileOpen ? 'active' : ''}`}
            id="pepsNavToggle"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Ouvrir le menu de navigation"
            aria-expanded={mobileOpen}
            aria-controls="pepsNavMenu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        className={`peps-nav-backdrop ${mobileOpen ? 'active' : ''}`}
        id="pepsNavBackdrop"
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
      />
    </div>
  );
};

export const UnifiedProfepsFooter: React.FC = () => {
  return (
    <footer className="footer no-print" id="profeps-unified-footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Col 1: Brand & Qui est derrière ProfEPS */}
          <div className="footer-brand flex flex-col items-start gap-3">
            <a href="/" className="peps-nav-logo text-white">
              <span className="peps-nav-logo-mark" aria-hidden="true">
                <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" className="peps-logo-svg">
                  <defs>
                    <linearGradient id="ftrShieldGrad" x1="12" y1="8" x2="116" y2="120" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#3347D6" />
                      <stop offset="55%" stopColor="#4A49EA" />
                      <stop offset="100%" stopColor="#6D4AFF" />
                    </linearGradient>
                    <linearGradient id="ftrAmberGrad" x1="22" y1="36" x2="104" y2="82" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFB300" />
                      <stop offset="100%" stopColor="#F59E0B" />
                    </linearGradient>
                  </defs>
                  <rect x="6" y="6" width="116" height="116" rx="30" fill="url(#ftrShieldGrad)" />
                  <rect x="9" y="9" width="110" height="110" rx="27" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2" />
                  <path d="M 22 78 C 36 46, 68 32, 104 38 C 80 46, 56 60, 42 82 Z" fill="url(#ftrAmberGrad)" />
                  <circle cx="74" cy="27" r="9.2" fill="#FFB300" stroke="#FFFFFF" strokeWidth="2.4" />
                  <line x1="69" y1="41" x2="58" y2="63" stroke="#FFFFFF" strokeWidth="10.4" strokeLinecap="round" />
                  <path d="M 45 52 L 53 44 L 68 42 L 83 45 L 94 37" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M 44 78 L 59 62 L 78 66 L 73 79" stroke="#FFFFFF" strokeWidth="6.2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M 22 86 C 36 81, 52 84, 64 92 C 76 84, 92 81, 106 86 L 106 102 C 92 97, 76 100, 64 108 C 52 100, 36 97, 22 102 Z" fill="#C7D7FE" />
                  <path d="M 26 80 C 39 75, 53 78, 64 86 C 75 78, 89 75, 102 80 L 102 95 C 89 90, 75 93, 64 101 C 53 93, 39 90, 26 95 Z" fill="#FFFFFF" />
                  <line x1="64" y1="84" x2="64" y2="102" stroke="#3347D6" strokeWidth="3" strokeLinecap="round" />
                  <polygon points="61,98 64,108.5 67,98" fill="#FFB300" />
                </svg>
              </span>
              <span className="peps-nav-logo-lockup">
                <span className="peps-nav-logo-text text-white">
                  Prof<span className="text-[#FFB300]">EPS</span>
                  <em className="peps-logo-tld bg-[#FFB300]/20 text-[#FFB300]">.ma</em>
                </span>
                <span className="peps-nav-logo-sub text-[#9AA6C4]">Éducation &amp; Sport</span>
              </span>
            </a>

            <p className="text-[0.88rem] text-[#9AA6C4] leading-relaxed m-0">
              Créé par <strong className="text-[#E8ECFA]">Abdelkhalek ELBOUDANI</strong>, professeur d&apos;EPS au Maroc. Tout pour préparer ta séance, télécharger les Orientations Pédagogiques (OP 2007, 2009 et 2021) et réussir le concours CRMEF.
            </p>

            <div>
              <a
                href="/a-propos.html"
                className="text-[0.84rem] font-bold text-[#FFB300] hover:underline no-underline"
              >
                Qui est derrière ProfEPS ? →
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://www.instagram.com/profeps.ma"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram ProfEPS.ma"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[10px] bg-white/10 border border-white/15 text-white text-xs font-bold hover:bg-white/15 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <defs>
                    <linearGradient id="pepsIgGrad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#f09433" />
                      <stop offset="25%" stopColor="#e6683c" />
                      <stop offset="50%" stopColor="#dc2743" />
                      <stop offset="75%" stopColor="#cc2366" />
                      <stop offset="100%" stopColor="#bc1888" />
                    </linearGradient>
                  </defs>
                  <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#pepsIgGrad)" />
                  <rect x="4.5" y="4.5" width="15" height="15" rx="4" stroke="#FFFFFF" strokeWidth="1.6" />
                  <circle cx="12" cy="12" r="3.6" stroke="#FFFFFF" strokeWidth="1.6" />
                  <circle cx="16.8" cy="7.2" r="1.1" fill="#FFFFFF" />
                </svg>
                <span>Instagram</span>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61559954402311"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook ProfEPS.ma"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[10px] bg-white/10 border border-white/15 text-white text-xs font-bold hover:bg-white/15 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5.5" fill="#1877F2" />
                  <path d="M15.12 13.06L15.56 10.18H12.8V8.31C12.8 7.52 13.19 6.75 14.43 6.75H15.69V4.3C15.69 4.3 14.55 4.1 13.46 4.1C11.18 4.1 9.69 5.48 9.69 7.98V10.18H7.16V13.06H9.69V20H12.8V13.06H15.12Z" fill="#FFFFFF" />
                </svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="footer-col" id="footer-col-navigation">
            <p className="footer-col-title">Navigation</p>
            <ul>
              <li><a href="/">Accueil ProfEPS.ma</a></li>
              <li><a href="/orientations-pedagogiques-toutes-matieres.html">Toutes les OP (34 PDF)</a></li>
              <li><a href="/hub-aps-sports-eps-maroc.html">Hub des 13 Sports &amp; APS</a></li>
              <li><a href="/cycles-eps-maroc.html">Projets de Cycles EPS</a></li>
              <li><a href="/generateur.html">Générateur Cycles, Fiches &amp; Grilles</a></li>
              <li><a href="/concours-crmef-hub.html">Prépa CRMEF &amp; Examens</a></li>
              <li><a href="/hub-outils-sport-performance.html">Hub Calculateurs Sport</a></li>
              <li><a href="/tables-de-marque-eps.html">Tables de Marque (6 Sports)</a></li>
              <li><a href="/ebooks.html">Catalogue Ebooks ProfEPS (6)</a></li>
              <li><a href="/ebook.html">Le Grand Guide EPS (650 p.)</a></li>
              <li><a href="/ebook-athletisme-performance.html">Ebook Athlétisme Performance (238 p.)</a></li>
              <li><a href="/ebook-handball-performance.html">Ebook Handball Performance (218 p.)</a></li>
              <li><a href="/ebook-basketball-performance.html">Ebook Basket-ball Performance (225 p.)</a></li>
              <li><a href="/ebook-football-performance.html">Ebook Football Performance (222 p.)</a></li>
              <li><a href="/ebook-volleyball-performance.html">Ebook Volley-ball Performance (202 p.)</a></li>
              <li><a href="/blog.html">Blog &amp; Articles de terrain</a></li>
            </ul>
          </div>

          {/* Col 3: Sports & Outils EPS */}
          <div className="footer-col" id="footer-col-sports">
            <p className="footer-col-title">Sports &amp; Outils EPS</p>
            <ul>
              <li><a href="/orientations-pedagogiques-eps-2007-2009.html">OP EPS 2009 (Collège) &amp; 2007 (Lycée)</a></li>
              <li><a href="/calculateur-vma.html">Calculateur VMA &amp; Groupes</a></li>
              <li><a href="/calculateur-note-eps-maroc.html">Notation EPS (/20)</a></li>
              <li><a href="/tables-de-marque-eps.html">Tables de Marque EPS (6 Sports)</a></li>
              <li><a href="/evaluation-eps.html">Cadre Théorique Évaluation EPS</a></li>
              <li><a href="/aps-course-duree-demi-fond-eps-maroc.html">Silo Course en Durée (1000m/600m)</a></li>
              <li><a href="/aps-gymnastique-sol-eps-maroc.html">Silo Gymnastique au Sol (A–E)</a></li>
              <li><a href="/aps-handball-eps-maroc.html">Silo Sports Collectifs EPS</a></li>
              <li><a href="/hub-outils-sport-performance.html">Tous les Calculateurs Sport (11)</a></li>
            </ul>
          </div>

          {/* Col 4: OP & Concours Taalim */}
          <div className="footer-col" id="footer-col-crmef">
            <p className="footer-col-title">OP &amp; Concours Taalim</p>
            <ul>
              <li><a href="/qcm-sciences-education-crmef.html">QCM Sciences de l&apos;Éducation (340 Q)</a></li>
              <li><a href="/qcm-didactique-eps-maroc.html">QCM Didactique &amp; Spécialité EPS</a></li>
              <li><a href="/concours-inspection-orientation-administration-maroc.html">Inspection (CFIE), COPE &amp; Admin.</a></li>
              <li><a href="/qcm-150-questions-crmef-eps.html">Banque 150 QCM Concours EPS</a></li>
              <li><a href="/orientations-pedagogiques-primaire-2021.html">Curriculum Primaire 2021 &amp; QCM</a></li>
              <li><a href="/qcm-didactique-maths-maroc.html">QCM Mathématiques, PC &amp; SVT</a></li>
              <li><a href="/qcm-didactique-francais-maroc.html">QCM Français, Arabe &amp; Anglais</a></li>
              <li><a href="/qcm-concours-crmef.html">Simulateur QCM Général CRMEF</a></li>
            </ul>
          </div>

          {/* Col 5: Projet & Contact */}
          <div className="footer-col" id="footer-col-legal">
            <p className="footer-col-title">Projet &amp; Contact</p>
            <ul>
              <li><a href="/a-propos.html">À propos (Abdelkhalek ELBOUDANI)</a></li>
              <li><a href="/faq.html">Foire Aux Questions (FAQ)</a></li>
              <li><a href="/securite-eps.html">Sécurité &amp; Responsabilité EPS</a></li>
              <li><a href="/contact.html">Nous écrire / Signaler une erreur</a></li>
              <li><a href="mailto:profepsma@gmail.com">profepsma@gmail.com</a></li>
              <li><a href="/mentions-legales.html">Mentions légales</a></li>
              <li><a href="/politique-confidentialite.html">Politique de confidentialité</a></li>
              <li><a href="/cgu.html">Conditions d&apos;utilisation</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 ProfEPS.ma — Fondé sur les OP 2007 (Lycée), OP 2009 (Collège) et le Curriculum 2021.
          </span>
          <span>
            Initiative pédagogique indépendante créée par un enseignant d&apos;EPS au Maroc — Non affiliée au ministère.
          </span>
        </div>
      </div>
    </footer>
  );
};

interface StickyWhatsappButtonProps {
  href: string;
}

export const StickyWhatsappButton: React.FC<StickyWhatsappButtonProps> = ({ href }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Commander Le Grand Guide EPS sur WhatsApp"
      className="fixed bottom-5 right-5 z-[950] no-print inline-flex items-center gap-2.5 rounded-full sm:rounded-xl bg-[#15803D] hover:bg-[#166534] text-white px-4 py-3 shadow-[0_12px_28px_-6px_rgba(21,128,61,0.55)] border border-white/20 transition-colors focus-visible:outline-3 focus-visible:outline-[#FFB300]"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M12.03 2C6.51 2 2.04 6.46 2.04 11.97c0 1.94.56 3.76 1.52 5.3L2 22l4.86-1.52A9.93 9.93 0 0 0 12.03 22C17.54 22 22 17.54 22 12.03 22 6.51 17.54 2 12.03 2zm5.81 14.12c-.25.7-1.45 1.33-2 1.41-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.08.17-.2.74-.86.94-1.15.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.08.12.08.7-.17 1.4z" />
      </svg>
      <span className="flex flex-col leading-tight text-left">
        <span className="text-xs sm:text-sm font-extrabold whitespace-nowrap">
          Commander
        </span>
        <span className="hidden sm:block text-[10px] font-semibold text-white/90 whitespace-nowrap">
          PDF via WhatsApp · 99 DH
        </span>
      </span>
    </a>
  );
};
