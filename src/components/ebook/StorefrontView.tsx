import React, { useState } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { EBOOK_CHAPTERS, TOTAL_SITUATIONS_COUNT } from '../../data/ebook';
import { A4SituationSheet } from './A4SituationSheet';
import { A4ArabicSituationSheet } from './A4ArabicSituationSheet';
import { A4ChapterGridAndSafetyPage } from './A4ChapterIntroPages';
import coverImg from '../../assets/images/cover_sports_editorial_1796295133062.jpg';
import deskImg from '../../assets/images/field_coaching_editorial_1796295132185.jpg';

interface StorefrontViewProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onUnlockSuccess: (code: string) => void;
  onOpenAdmin: () => void;
}

const WHATSAPP_NUMBER = '212600000000';

export const StorefrontView: React.FC<StorefrontViewProps> = ({
  isDark,
  onToggleTheme,
  onUnlockSuccess,
  onOpenAdmin,
}) => {
  const [coverFailed, setCoverFailed] = useState(false);
  const [deskFailed, setDeskFailed] = useState(false);

  // Interactive visual preview state (no PDF download sample)
  const [sampleChapId, setSampleChapId] = useState<'handball' | 'ppg' | 'jeux'>('handball');
  const [sampleTab, setSampleTab] = useState<'sheet' | 'arabic' | 'grid'>('sheet');

  // Order form state
  const [buyerName, setBuyerName] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [licenseType, setLicenseType] = useState<'individual' | 'school'>('individual');
  const [paymentMethod, setPaymentMethod] = useState<'virement' | 'cashplus'>('cashplus');
  const [notes, setNotes] = useState('');
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<{
    id: string;
    buyerName: string;
    city: string;
    phone: string;
    licenseType: 'individual' | 'school';
    paymentMethod: 'virement' | 'cashplus';
    amountMad: number;
  } | null>(null);

  // Access code unlock state
  const [accessCodeInput, setAccessCodeInput] = useState('');
  const [unlockLoading, setUnlockLoading] = useState(false);
  const [unlockError, setUnlockError] = useState<string | null>(null);

  const sampleChapter =
    EBOOK_CHAPTERS.find((c) => c.id === sampleChapId) || EBOOK_CHAPTERS[0];
  const sampleSituation = sampleChapter.situations[0];
  const activePriceMad = licenseType === 'school' ? 149 : 99;

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderError(null);

    const cleanName = buyerName.trim();
    const cleanCity = city.trim();
    const cleanPhone = phone.trim();
    const licenseTag =
      licenseType === 'school' ? '[Licence Établissement]' : '[Licence Individuelle]';
    const cleanNotes = `${licenseTag} ${notes.trim()}`.trim().slice(0, 240);

    if (cleanName.length < 2 || cleanName.length > 80) {
      setOrderError('Veuillez saisir votre nom complet (2 à 80 caractères).');
      return;
    }
    if (cleanCity.length < 2 || cleanCity.length > 60) {
      setOrderError('Veuillez indiquer votre ville (2 à 60 caractères).');
      return;
    }
    if (!/^[0-9+\-\s()]{8,24}$/.test(cleanPhone)) {
      setOrderError('Veuillez saisir un numéro WhatsApp / téléphone valide (8 à 24 caractères).');
      return;
    }

    const orderId = `order-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const payload = {
      buyerName: cleanName,
      city: cleanCity,
      phone: cleanPhone,
      paymentMethod,
      amountMad: activePriceMad,
      status: 'pending' as const,
      notes: cleanNotes,
      createdAtIso: new Date().toISOString(),
    };

    setOrderSubmitting(true);
    try {
      await setDoc(doc(db, 'ebook_orders', orderId), payload);
      setSubmittedOrder({
        id: orderId,
        buyerName: cleanName,
        city: cleanCity,
        phone: cleanPhone,
        licenseType,
        paymentMethod,
        amountMad: activePriceMad,
      });
    } catch (err) {
      console.error('Order creation failed:', err);
      setOrderError(
        'Impossible d’enregistrer la demande pour le moment. Vérifiez votre connexion ou contactez-nous directement sur WhatsApp.'
      );
    } finally {
      setOrderSubmitting(false);
    }
  };

  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUnlockError(null);
    const normalized = accessCodeInput.trim().toUpperCase();

    if (!/^[A-Z0-9\-]{6,32}$/.test(normalized)) {
      setUnlockError('Format de code invalide (ex. PEPS-2026-XXXX, 6 à 32 caractères).');
      return;
    }

    setUnlockLoading(true);
    try {
      const snap = await getDoc(doc(db, 'ebook_access_codes', normalized));
      if (!snap.exists()) {
        setUnlockError('Code introuvable ou inactif. Vérifiez la saisie ou contactez le support WhatsApp.');
        return;
      }
      const data = snap.data();
      if (data.status !== 'active') {
        setUnlockError('Ce code d’accès a été désactivé.');
        return;
      }
      onUnlockSuccess(normalized);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
        setUnlockError('Code introuvable ou révoqué. Vérifiez votre code d’accès.');
      } else {
        setUnlockError('Erreur de vérification réseau. Veuillez réessayer.');
      }
    } finally {
      setUnlockLoading(false);
    }
  };

  const buildWhatsappHref = () => {
    if (!submittedOrder) return `https://wa.me/${WHATSAPP_NUMBER}`;
    const methodLabel =
      submittedOrder.paymentMethod === 'cashplus' ? 'CashPlus' : 'Virement bancaire';
    const licenseLabel =
      submittedOrder.licenseType === 'school'
        ? 'Licence Établissement / Équipe EPS'
        : 'Licence Individuelle';
    const message = [
      `Bonjour ProfEPS.ma,`,
      `Je viens de commander "Le Grand Guide EPS : +300 Situations d'Apprentissages" (${licenseLabel} - ${submittedOrder.amountMad} DH).`,
      `Réf : ${submittedOrder.id}`,
      `Nom : ${submittedOrder.buyerName}`,
      `Ville : ${submittedOrder.city}`,
      `Tél : ${submittedOrder.phone}`,
      `Mode choisi : ${methodLabel}`,
      `Merci de m'envoyer les coordonnées de règlement pour recevoir mon code d'accès.`,
    ].join('\n');
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-[#E8ECFA] no-print">
      {/* Strict 3-Zone Header Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7]/95 dark:bg-[#0B1226]/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-2.5 shrink-0 whitespace-nowrap">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#3347D6] text-white font-display font-extrabold text-sm">
              PE
            </span>
            <div className="leading-tight">
              <div className="font-display font-extrabold text-sm text-[#0E1633] dark:text-white">
                ProfEPS.ma
              </div>
              <div className="text-[11px] text-[#475569] dark:text-[#9AA6C4]">
                Le Grand Guide EPS · +300 Situations
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#475569] dark:text-[#9AA6C4]">
            <a href="#programme" className="hover:text-[#3347D6] dark:hover:text-[#8FA0FF] whitespace-nowrap">
              Programme (15 APS)
            </a>
            <a href="#apercu" className="hover:text-[#3347D6] dark:hover:text-[#8FA0FF] whitespace-nowrap">
              Aperçu A4
            </a>
            <a href="#commander" className="hover:text-[#3347D6] dark:hover:text-[#8FA0FF] whitespace-nowrap">
              Commander (dès 99 DH)
            </a>
            <a href="#acces" className="hover:text-[#3347D6] dark:hover:text-[#8FA0FF] whitespace-nowrap">
              Accès membre
            </a>
          </nav>

          <a
            href="#acces"
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#3347D6] hover:bg-[#2434A8] text-white text-sm font-bold whitespace-nowrap transition-colors"
          >
            Débloquer l’ebook
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="flex justify-end mb-4">
          <button
            type="button"
            onClick={onToggleTheme}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] text-[#475569] dark:text-[#9AA6C4] hover:text-[#0E1633] dark:hover:text-white whitespace-nowrap"
          >
            {isDark ? 'Mode Clair' : 'Mode Sombre'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#3347D6] dark:text-[#8FA0FF] font-bold">
              Édition Bilingue FR / Arabe Fossha · 650 Pages A4 · OP Nov. 2007 &amp; Août 2009
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0E1633] dark:text-white">
              Le Grand Guide EPS :<br />
              +{TOTAL_SITUATIONS_COUNT} Situations d’Apprentissages
            </h1>
            <p className="text-lg sm:text-xl font-display font-bold text-[#B45309] dark:text-[#FFB300]">
              Sports Collectifs · Athlétisme · Gymnastique · PPG &amp; Jeux Ludiques
            </p>

            <p className="text-base sm:text-lg text-[#475569] dark:text-[#9AA6C4] leading-relaxed max-w-2xl">
              L’ouvrage bilingue complet par <strong>Abdelkhalek ELBOUDANI</strong> pour les
              enseignants d’EPS et candidats CRMEF :{' '}
              <strong className="text-[#0E1633] dark:text-white">
                15 disciplines (dont Préparation Physique Générale &amp; Jeux Ludiques) × 20 fiches
                en français suivies chacune de sa page explicative en arabe fossha
              </strong>
              , schémas Étape 1 → 2 → 3, cycles 12 séances et 15 grilles 40 élèves.
            </p>

            <div className="grid grid-cols-3 gap-4 border-y border-[#E4E2DA] dark:border-[#24304F] py-4 max-w-xl">
              <div>
                <div className="font-mono text-2xl font-bold text-[#0E1633] dark:text-white tabular-nums">
                  650 p.
                </div>
                <div className="text-xs text-[#475569] dark:text-[#9AA6C4]">
                  300 FR + 300 Arabe Fossha
                </div>
              </div>
              <div className="border-l border-[#E4E2DA] dark:border-[#24304F] pl-4">
                <div className="font-mono text-2xl font-bold text-[#0E1633] dark:text-white tabular-nums">
                  15 APS
                </div>
                <div className="text-xs text-[#475569] dark:text-[#9AA6C4]">
                  Incl. PPG, Jeux &amp; 15 Grilles
                </div>
              </div>
              <div className="border-l border-[#E4E2DA] dark:border-[#24304F] pl-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-bold text-[#3347D6] dark:text-[#8FA0FF] tabular-nums">
                    99 DH
                  </span>
                  <span className="font-mono text-xs text-[#64748B] tabular-nums">
                    / 149 DH École
                  </span>
                </div>
                <div className="text-xs text-[#475569] dark:text-[#9AA6C4]">
                  Licence Indiv. · Établissement
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#commander"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#3347D6] hover:bg-[#2434A8] text-white font-bold text-sm sm:text-base whitespace-nowrap transition-colors"
              >
                Commander maintenant · dès 99 DH
              </a>
              <a
                href="#apercu"
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] hover:border-[#3347D6] text-[#0E1633] dark:text-white font-bold text-sm sm:text-base whitespace-nowrap transition-colors"
              >
                Inspecter l’aperçu visuel FR / AR
              </a>
            </div>

            <p className="text-xs text-[#475569] dark:text-[#9AA6C4]">
              Paiement simple au Maroc par <strong>CashPlus</strong> ou <strong>Virement bancaire</strong> ·
              Code d’accès envoyé via WhatsApp · Ressource pédagogique indépendante (non officielle MENPS).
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
                  alt="Le Grand Guide EPS : +300 Situations d'Apprentissages"
                  referrerPolicy="no-referrer"
                  onError={() => setCoverFailed(true)}
                  className="w-full h-auto rounded-lg object-cover block"
                />
              )}
              <div className="mt-3 flex items-center justify-between text-xs text-[#475569] dark:text-[#9AA6C4] px-1">
                <span className="font-semibold text-[#0E1633] dark:text-white">
                  Édition Intégrale FR / Arabe Fossha
                </span>
                <span className="font-mono tabular-nums">650 pages A4</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside */}
      <section
        id="programme"
        className="border-t border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
            <div className="lg:col-span-7">
              <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
                Contenu Détaillé de l’Ouvrage (650 Pages Bilingues)
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1633] dark:text-white mt-1">
                15 Chapitres Complets × 20 Fiches FR + 20 Pages Arabe Fossha
              </h2>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#9AA6C4] mt-2 leading-relaxed">
                Sports collectifs, raquettes, gymnastique, athlétisme,{' '}
                <strong>Préparation Physique Générale (PPG) et Jeux Ludiques</strong> : chaque
                chapitre associe une matrice <strong>Cycle 12 Séances ↔ Fiches</strong>, les
                règles de sécurité, la <strong>grille 1 ligne avec critères explicites</strong>{' '}
                (Observation <code>generateur.html</code> + Évaluation{' '}
                <code>calculateur-note-eps-maroc.html</code>), 40 pages de situations bilingues et
                une <strong>annexe imprimable pour 40 élèves</strong>.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226]">
                {deskFailed ? (
                  <div className="aspect-[4/3] flex items-center justify-center p-6 text-center text-sm text-[#475569]">
                    Fiches terrain imprimables au format A4 Portrait
                  </div>
                ) : (
                  <img
                    src={deskImg}
                    alt="Fiches EPS imprimées sur le plateau sportif marocain"
                    referrerPolicy="no-referrer"
                    onError={() => setDeskFailed(true)}
                    className="w-full h-auto object-cover block"
                  />
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EBOOK_CHAPTERS.map((chap) => (
              <div
                key={chap.id}
                className="rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#3347D6] dark:text-[#8FA0FF] font-bold">
                    <span className="tabular-nums">
                      CHAPITRE {String(chap.order).padStart(2, '0')} · {chap.shortCode}
                    </span>
                    <span className="text-[#475569] dark:text-[#9AA6C4] tabular-nums">
                      20 Fiches + Annexe 40 Él.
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
                  Inclus : Matrice 12 séances + Grille 1 ligne + Annexe 40 élèves
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive A4 Visual Preview (No PDF Download) */}
      <section
        id="apercu"
        className="border-t border-[#E4E2DA] dark:border-[#24304F] py-14 max-w-7xl mx-auto px-4 sm:px-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
              Aperçu Visuel Interactif (Format A4 Portrait · Sans Téléchargement)
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1633] dark:text-white mt-1">
              Inspectez le Rendu Bilingue : Fiche FR, Page Arabe Fossha &amp; Grille
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'handball' as const, label: 'HB-01 Handball' },
                { id: 'ppg' as const, label: 'PP-01 PPG Tabata' },
                { id: 'jeux' as const, label: 'JL-01 Jeux Ludiques' },
              ].map((chapOpt) => (
                <button
                  key={chapOpt.id}
                  type="button"
                  onClick={() => setSampleChapId(chapOpt.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap border transition-colors ${
                    sampleChapId === chapOpt.id
                      ? 'bg-[#0E1633] text-white border-[#0E1633] dark:bg-[#FFB300] dark:text-[#0E1633] dark:border-[#FFB300]'
                      : 'bg-white dark:bg-[#131E3A] text-[#0E1633] dark:text-white border-[#E4E2DA] dark:border-[#24304F]'
                  }`}
                >
                  {chapOpt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSampleTab('sheet')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap border transition-colors ${
                  sampleTab === 'sheet'
                    ? 'bg-[#3347D6] text-white border-[#3347D6]'
                    : 'bg-white dark:bg-[#131E3A] text-[#0E1633] dark:text-white border-[#E4E2DA] dark:border-[#24304F]'
                }`}
              >
                Fiche FR N° 01/20
              </button>
              <button
                type="button"
                onClick={() => setSampleTab('arabic')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap border transition-colors ${
                  sampleTab === 'arabic'
                    ? 'bg-[#3347D6] text-white border-[#3347D6]'
                    : 'bg-white dark:bg-[#131E3A] text-[#0E1633] dark:text-white border-[#E4E2DA] dark:border-[#24304F]'
                }`}
              >
                الشرح بالعربية الفصحى (AR)
              </button>
              <button
                type="button"
                onClick={() => setSampleTab('grid')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap border transition-colors ${
                  sampleTab === 'grid'
                    ? 'bg-[#3347D6] text-white border-[#3347D6]'
                    : 'bg-white dark:bg-[#131E3A] text-[#0E1633] dark:text-white border-[#E4E2DA] dark:border-[#24304F]'
                }`}
              >
                Grille 1 Ligne &amp; Critères
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center overflow-x-auto pb-2 select-none">
          {sampleTab === 'sheet' && (
            <A4SituationSheet chapter={sampleChapter} situation={sampleSituation} />
          )}
          {sampleTab === 'arabic' && (
            <A4ArabicSituationSheet chapter={sampleChapter} situation={sampleSituation} />
          )}
          {sampleTab === 'grid' && <A4ChapterGridAndSafetyPage chapter={sampleChapter} />}
        </div>
      </section>

      {/* Order & Payment + Access Code Unlock Dual Panel */}
      <section
        id="commander"
        className="border-t border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Order via CashPlus / Virement + WhatsApp */}
          <div className="lg:col-span-7 rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E2DA] dark:border-[#24304F] pb-4 mb-5">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
                  Commande Directe Maroc
                </div>
                <h2 className="font-display text-2xl font-extrabold text-[#0E1633] dark:text-white mt-0.5">
                  Commander par Virement ou CashPlus
                </h2>
              </div>
              <div className="text-right">
                <div className="font-mono text-2xl font-extrabold text-[#3347D6] dark:text-[#8FA0FF] tabular-nums">
                  {activePriceMad} DH
                </div>
                <div className="text-xs text-[#64748B] font-mono">
                  {licenseType === 'school' ? 'Licence Établissement' : 'Licence Individuelle'}
                </div>
              </div>
            </div>

            {submittedOrder ? (
              <div className="space-y-4 rounded-xl border border-[#059669]/40 bg-[#F0FDF4] dark:bg-[#064E3B]/25 p-5 text-[#0E1633] dark:text-[#E8ECFA]">
                <h3 className="font-display text-lg font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                  Demande enregistrée ({submittedOrder.id})
                </h3>
                <p className="text-sm leading-relaxed">
                  Votre commande pour{' '}
                  <strong>
                    Le Grand Guide EPS : +300 Situations d’Apprentissages ({submittedOrder.amountMad} DH)
                  </strong>{' '}
                  a bien été enregistrée. Cliquez ci-dessous pour recevoir immédiatement les
                  coordonnées de paiement (
                  <strong>
                    {submittedOrder.paymentMethod === 'cashplus' ? 'CashPlus' : 'Virement bancaire'}
                  </strong>
                  ) et votre code d’accès personnel dès validation.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm whitespace-nowrap"
                  >
                    Finaliser sur WhatsApp maintenant
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedOrder(null)}
                    className="px-4 py-3 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] text-sm font-semibold"
                  >
                    Modifier ma demande
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="space-y-4">
                {/* License Selector */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-[#9AA6C4] mb-1.5">
                    Type de Licence *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setLicenseType('individual')}
                      className={`p-3 rounded-lg border text-left transition-colors ${
                        licenseType === 'individual'
                          ? 'bg-[#3347D6] text-white border-[#3347D6]'
                          : 'bg-white dark:bg-[#131E3A] border-[#CBD5E1] dark:border-[#24304F]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold text-sm">
                        <span>Licence Individuelle</span>
                        <span className="font-mono">99 DH</span>
                      </div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          licenseType === 'individual' ? 'text-[#E2E8F0]' : 'text-[#475569] dark:text-[#9AA6C4]'
                        }`}
                      >
                        Usage personnel pour un enseignant d’EPS.
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setLicenseType('school')}
                      className={`p-3 rounded-lg border text-left transition-colors ${
                        licenseType === 'school'
                          ? 'bg-[#3347D6] text-white border-[#3347D6]'
                          : 'bg-white dark:bg-[#131E3A] border-[#CBD5E1] dark:border-[#24304F]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold text-sm">
                        <span>Licence Établissement</span>
                        <span className="font-mono">149 DH</span>
                      </div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          licenseType === 'school' ? 'text-[#E2E8F0]' : 'text-[#475569] dark:text-[#9AA6C4]'
                        }`}
                      >
                        Partage autorisé pour toute l’équipe EPS du lycée/collège.
                      </div>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="order-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-[#9AA6C4] mb-1"
                    >
                      Nom &amp; Prénom *
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      required
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Ex. Youssef El Amrani"
                      className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3347D6]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="order-city"
                      className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-[#9AA6C4] mb-1"
                    >
                      Ville / Établissement *
                    </label>
                    <input
                      id="order-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Ex. Kénitra / Lycée..."
                      className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3347D6]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="order-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-[#9AA6C4] mb-1"
                    >
                      Numéro WhatsApp *
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ex. 06 12 34 56 78"
                      className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] px-3.5 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#3347D6]"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-[#9AA6C4] mb-1">
                      Mode de paiement *
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cashplus')}
                        className={`py-2.5 px-3 rounded-lg border text-sm font-bold transition-colors ${
                          paymentMethod === 'cashplus'
                            ? 'bg-[#3347D6] text-white border-[#3347D6]'
                            : 'bg-white dark:bg-[#131E3A] border-[#CBD5E1] dark:border-[#24304F]'
                        }`}
                      >
                        CashPlus
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('virement')}
                        className={`py-2.5 px-3 rounded-lg border text-sm font-bold transition-colors ${
                          paymentMethod === 'virement'
                            ? 'bg-[#3347D6] text-white border-[#3347D6]'
                            : 'bg-white dark:bg-[#131E3A] border-[#CBD5E1] dark:border-[#24304F]'
                        }`}
                      >
                        Virement
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-notes"
                    className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-[#9AA6C4] mb-1"
                  >
                    Remarque (facultatif)
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex. Nom du collège ou lycée..."
                    className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3347D6]"
                  />
                </div>

                {orderError && (
                  <p className="text-xs font-semibold text-[#DC2626] dark:text-[#FCA5A5]">
                    {orderError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={orderSubmitting}
                  className="w-full py-3.5 px-6 rounded-lg bg-[#3347D6] hover:bg-[#2434A8] disabled:opacity-60 text-white font-bold text-sm sm:text-base transition-colors"
                >
                  {orderSubmitting
                    ? 'Enregistrement en cours...'
                    : `Valider ma commande (${activePriceMad} DH) & Continuer sur WhatsApp`}
                </button>
              </form>
            )}
          </div>

          {/* Right: Access Code Unlock Box */}
          <div
            id="acces"
            className="lg:col-span-5 rounded-xl border-2 border-[#0E1633] dark:border-[#3347D6] bg-white dark:bg-[#0B1226] p-6 sm:p-8"
          >
            <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
              Espace Membre ProfEPS
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#0E1633] dark:text-white mt-1">
              Vous avez déjà un code d’accès ?
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#9AA6C4] mt-2 leading-relaxed">
              Saisissez votre code reçu sur WhatsApp pour ouvrir immédiatement le lecteur bilingue
              des +{TOTAL_SITUATIONS_COUNT} fiches FR + 300 pages Arabe Fossha (650 pages A4) et
              exporter vos chapitres ou le livre complet en PDF.
            </p>

            <form onSubmit={handleUnlockSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="access-code-input"
                  className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-[#9AA6C4] mb-1"
                >
                  Code d’accès personnel ou établissement
                </label>
                <input
                  id="access-code-input"
                  type="text"
                  required
                  value={accessCodeInput}
                  onChange={(e) => setAccessCodeInput(e.target.value.toUpperCase())}
                  placeholder="EX : PEPS-2026-ABCD"
                  className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#131E3A] px-4 py-3 font-mono text-base font-bold tracking-wider uppercase focus:outline-none focus:ring-2 focus:ring-[#3347D6]"
                />
              </div>

              {unlockError && (
                <p className="text-xs font-semibold text-[#DC2626] dark:text-[#FCA5A5]">
                  {unlockError}
                </p>
              )}

              <button
                type="submit"
                disabled={unlockLoading}
                className="w-full py-3.5 px-6 rounded-lg bg-[#0E1633] hover:bg-[#1E293B] dark:bg-[#3347D6] dark:hover:bg-[#2434A8] disabled:opacity-60 text-white font-bold text-sm sm:text-base transition-colors"
              >
                {unlockLoading ? 'Vérification du code...' : 'Débloquer les +300 Fiches FR / AR'}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-[#E4E2DA] dark:border-[#24304F] space-y-1.5 text-xs text-[#475569] dark:text-[#9AA6C4]">
              <p>• 15 APS (incl. PPG &amp; Jeux Ludiques), 300 fiches FR, 300 pages Arabe Fossha et 15 annexes</p>
              <p>• Export PDF cliquable avec signets par fiche, par chapitre (43 p.) ou complet (650 p.)</p>
              <p>• Auteur : Abdelkhalek ELBOUDANI · Contact : profepsma@gmail.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="border-t border-[#E4E2DA] dark:border-[#24304F] py-8 text-sm text-[#475569] dark:text-[#9AA6C4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <strong className="text-[#0E1633] dark:text-white">ProfEPS.ma</strong> · Le Grand Guide
            EPS : +300 Situations d’Apprentissages (Ressource indépendante non officielle MENPS)
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
            <a href="/generateur.html" className="hover:text-[#3347D6]">
              Générateur de Grilles
            </a>
            <a href="/calculateur-note-eps-maroc.html" className="hover:text-[#3347D6]">
              Calculateur de Note EPS
            </a>
            <a href="/" className="hover:text-[#3347D6]">
              Accueil ProfEPS.ma
            </a>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="hover:text-[#3347D6] cursor-pointer"
            >
              Administration
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
