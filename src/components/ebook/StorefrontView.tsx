import React, { useState } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { EBOOK_CHAPTERS, TOTAL_SITUATIONS_COUNT } from '../../data/ebook';
import { A4SituationSheet } from './A4SituationSheet';
import { A4ChapterGridAndSafetyPage } from './A4ChapterIntroPages';
import { downloadEbookPdf } from '../../utils/downloadEbookPdf';
import coverImg from '../../assets/images/ebook_cover_atlas_1796230607378.jpg';
import deskImg from '../../assets/images/ebook_desk_preview_1796230606925.jpg';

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

  // Sample viewer toggle: 'sheet' = hb-01, 'grid' = Handball 1-row grid
  const [sampleTab, setSampleTab] = useState<'sheet' | 'grid'>('sheet');

  // Order form state
  const [buyerName, setBuyerName] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'virement' | 'cashplus'>('cashplus');
  const [notes, setNotes] = useState('');
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<{
    id: string;
    buyerName: string;
    city: string;
    phone: string;
    paymentMethod: 'virement' | 'cashplus';
    amountMad: number;
  } | null>(null);

  // Access code unlock state
  const [accessCodeInput, setAccessCodeInput] = useState('');
  const [unlockLoading, setUnlockLoading] = useState(false);
  const [unlockError, setUnlockError] = useState<string | null>(null);
  const [samplePdfLoading, setSamplePdfLoading] = useState(false);
  const [samplePdfError, setSamplePdfError] = useState<string | null>(null);

  const sampleChapter = EBOOK_CHAPTERS[0]; // Handball
  const sampleSituation = sampleChapter.situations[0]; // hb-01

  const handleDownloadSamplePdf = async () => {
    setSamplePdfError(null);
    setSamplePdfLoading(true);
    try {
      await downloadEbookPdf({ scope: 'sample' });
    } catch (err) {
      setSamplePdfError(err instanceof Error ? err.message : 'Erreur lors du téléchargement PDF.');
    } finally {
      setSamplePdfLoading(false);
    }
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderError(null);

    const cleanName = buyerName.trim();
    const cleanCity = city.trim();
    const cleanPhone = phone.trim();
    const cleanNotes = notes.trim().slice(0, 240);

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
      amountMad: 99,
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
        paymentMethod,
        amountMad: 99,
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
    const message = [
      `Bonjour ProfEPS.ma,`,
      `Je viens de commander "Le Grand Guide EPS : 300 Situations d'Apprentissage" (${submittedOrder.amountMad} DH - Offre Lancement).`,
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
          {/* Zone 1: Brand */}
          <a href="/" className="flex items-center gap-2.5 shrink-0 whitespace-nowrap">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#3347D6] text-white font-display font-extrabold text-sm">
              PE
            </span>
            <div className="leading-tight">
              <div className="font-display font-extrabold text-sm text-[#0E1633] dark:text-white">
                ProfEPS.ma
              </div>
              <div className="text-[11px] text-[#475569] dark:text-[#9AA6C4]">
                Le Grand Guide EPS
              </div>
            </div>
          </a>

          {/* Zone 2: Max 4 single-line links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#475569] dark:text-[#9AA6C4]">
            <a href="#programme" className="hover:text-[#3347D6] dark:hover:text-[#8FA0FF] whitespace-nowrap">
              Programme (15 APS)
            </a>
            <a href="#apercu" className="hover:text-[#3347D6] dark:hover:text-[#8FA0FF] whitespace-nowrap">
              Aperçu A4
            </a>
            <a href="#commander" className="hover:text-[#3347D6] dark:hover:text-[#8FA0FF] whitespace-nowrap">
              Commander (99 DH)
            </a>
            <a href="#acces" className="hover:text-[#3347D6] dark:hover:text-[#8FA0FF] whitespace-nowrap">
              Accès membre
            </a>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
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
              Fondé sur les OP 2007/2009 · Tous Niveaux Scolaires · Export PDF A4
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0E1633] dark:text-white">
              Le Grand Guide EPS :<br />
              {TOTAL_SITUATIONS_COUNT} Situations d’Apprentissage
            </h1>

            <p className="text-base sm:text-lg text-[#475569] dark:text-[#9AA6C4] leading-relaxed max-w-2xl">
              L’ouvrage opérationnel complet pour les professeurs d’EPS et candidats CRMEF :{' '}
              <strong className="text-[#0E1633] dark:text-white">
                15 disciplines sportives × 20 fiches A4 prêtes pour le terrain
              </strong>
              , schémas tactiques en vue de dessus, plans de cycles en 12 séances et grilles
              d’observation universelles sans barème figé.
            </p>

            {/* Key Facts Row (zero-pill clean dividers) */}
            <div className="grid grid-cols-3 gap-4 border-y border-[#E4E2DA] dark:border-[#24304F] py-4 max-w-xl">
              <div>
                <div className="font-mono text-2xl font-bold text-[#0E1633] dark:text-white tabular-nums">
                  300
                </div>
                <div className="text-xs text-[#475569] dark:text-[#9AA6C4]">
                  Fiches A4 schématisées
                </div>
              </div>
              <div className="border-l border-[#E4E2DA] dark:border-[#24304F] pl-4">
                <div className="font-mono text-2xl font-bold text-[#0E1633] dark:text-white tabular-nums">
                  15 APS
                </div>
                <div className="text-xs text-[#475569] dark:text-[#9AA6C4]">
                  4 thèmes / discipline
                </div>
              </div>
              <div className="border-l border-[#E4E2DA] dark:border-[#24304F] pl-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-bold text-[#3347D6] dark:text-[#8FA0FF] tabular-nums">
                    99 DH
                  </span>
                  <span className="font-mono text-sm line-through text-[#64748B] tabular-nums">
                    149 DH
                  </span>
                </div>
                <div className="text-xs text-[#475569] dark:text-[#9AA6C4]">
                  Offre de lancement · Licence école
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#commander"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#3347D6] hover:bg-[#2434A8] text-white font-bold text-sm sm:text-base whitespace-nowrap transition-colors"
              >
                Commander maintenant · 99 DH
              </a>
              <a
                href="#apercu"
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] hover:border-[#3347D6] text-[#0E1633] dark:text-white font-bold text-sm sm:text-base whitespace-nowrap transition-colors"
              >
                Voir un extrait A4 réel
              </a>
            </div>

            <p className="text-xs text-[#475569] dark:text-[#9AA6C4]">
              Paiement simple au Maroc par <strong>CashPlus</strong> ou <strong>Virement bancaire</strong> ·
              Code d’accès envoyé via WhatsApp · Utilisation autorisée au sein de tout l’établissement.
            </p>
          </div>

          {/* Right Cover Visual */}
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
                    300 Situations d’Apprentissage
                  </div>
                </div>
              ) : (
                <img
                  src={coverImg}
                  alt="Le Grand Guide EPS : 300 Situations d'Apprentissage"
                  referrerPolicy="no-referrer"
                  onError={() => setCoverFailed(true)}
                  className="w-full h-auto rounded-lg object-cover block"
                />
              )}
              <div className="mt-3 flex items-center justify-between text-xs text-[#475569] dark:text-[#9AA6C4] px-1">
                <span className="font-semibold text-[#0E1633] dark:text-white">
                  Édition Intégrale PDF + Lecteur Interactif
                </span>
                <span className="font-mono tabular-nums">~333 pages A4</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside / Pedagogical Architecture */}
      <section
        id="programme"
        className="border-t border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
            <div className="lg:col-span-7">
              <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
                Contenu Détaillé de l’Ouvrage
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1633] dark:text-white mt-1">
                15 Chapitres Complets × 20 Situations Schématisées
              </h2>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#9AA6C4] mt-2 leading-relaxed">
                Chaque chapitre démarre par les règles essentielles, les dimensions officielles, un
                plan de cycle en 12 séances, les consignes de sécurité et la{' '}
                <strong>grille d’observation universelle à 1 ligne</strong> conforme à tous les
                niveaux scolaires (sans notes chiffrées figées, avec lien direct vers le calculateur
                ProfEPS.ma).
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
                    alt="Fiches EPS imprimées sur le terrain"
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
                      20 Fiches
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
                  Inclus : Plan 12 séances + Grille 1 ligne + Sécurité
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive A4 Sample Preview */}
      <section
        id="apercu"
        className="border-t border-[#E4E2DA] dark:border-[#24304F] py-14 max-w-7xl mx-auto px-4 sm:px-6"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
              Extrait Réel du Manuel (Format A4 Portrait)
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1633] dark:text-white mt-1">
              Inspectez une Fiche Situation et sa Grille Universelle
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSampleTab('sheet')}
              className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap border transition-colors ${
                sampleTab === 'sheet'
                  ? 'bg-[#3347D6] text-white border-[#3347D6]'
                  : 'bg-white dark:bg-[#131E3A] text-[#0E1633] dark:text-white border-[#E4E2DA] dark:border-[#24304F]'
              }`}
            >
              Fiche Handball N° 01/20
            </button>
            <button
              type="button"
              onClick={() => setSampleTab('grid')}
              className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap border transition-colors ${
                sampleTab === 'grid'
                  ? 'bg-[#3347D6] text-white border-[#3347D6]'
                  : 'bg-white dark:bg-[#131E3A] text-[#0E1633] dark:text-white border-[#E4E2DA] dark:border-[#24304F]'
              }`}
            >
              Grille 1 Ligne &amp; Sécurité
            </button>
            <button
              type="button"
              onClick={handleDownloadSamplePdf}
              disabled={samplePdfLoading}
              className="px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap bg-[#059669] hover:bg-[#047857] disabled:opacity-60 text-white transition-colors"
            >
              {samplePdfLoading ? 'Génération PDF...' : 'Télécharger l’Extrait PDF (3 pages A4)'}
            </button>
          </div>
        </div>
        {samplePdfError && (
          <p className="mb-3 text-xs font-semibold text-[#DC2626] dark:text-[#FCA5A5]">
            {samplePdfError}
          </p>
        )}

        <div className="flex justify-center overflow-x-auto pb-2">
          {sampleTab === 'sheet' ? (
            <A4SituationSheet chapter={sampleChapter} situation={sampleSituation} />
          ) : (
            <A4ChapterGridAndSafetyPage chapter={sampleChapter} />
          )}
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
                  99 DH
                </div>
                <div className="text-xs text-[#64748B] line-through font-mono tabular-nums">
                  Tarif normal 149 DH
                </div>
              </div>
            </div>

            {submittedOrder ? (
              <div className="space-y-4 rounded-xl border border-[#059669]/40 bg-[#F0FDF4] dark:bg-[#064E3B]/25 p-5 text-[#0E1633] dark:text-[#E8ECFA]">
                <h3 className="font-display text-lg font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                  Demande enregistrée ({submittedOrder.id})
                </h3>
                <p className="text-sm leading-relaxed">
                  Votre commande pour <strong>Le Grand Guide EPS (99 DH)</strong> a bien été
                  enregistrée. Cliquez sur le bouton ci-dessous pour recevoir immédiatement les
                  coordonnées de paiement (
                  <strong>
                    {submittedOrder.paymentMethod === 'cashplus' ? 'CashPlus' : 'Virement bancaire'}
                  </strong>
                  ) et recevoir votre code d’accès personnel dès validation du reçu.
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
                    placeholder="Ex. Besoin d'accès pour toute l'équipe EPS"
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
                    : 'Valider ma commande (99 DH) & Continuer sur WhatsApp'}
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
              Saisissez votre code reçu sur WhatsApp pour ouvrir immédiatement le lecteur intégral
              des 300 fiches A4 et exporter vos chapitres ou le livre complet en PDF.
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
                {unlockLoading ? 'Vérification du code...' : 'Débloquer les 300 Fiches'}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-[#E4E2DA] dark:border-[#24304F] space-y-1.5 text-xs text-[#475569] dark:text-[#9AA6C4]">
              <p>• Accès immédiat aux 15 disciplines et 300 fiches schématisées</p>
              <p>• Export PDF propre par fiche, par chapitre ou livre complet</p>
              <p>• Licence établissement : partageable avec vos collègues d’EPS</p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="border-t border-[#E4E2DA] dark:border-[#24304F] py-8 text-sm text-[#475569] dark:text-[#9AA6C4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <strong className="text-[#0E1633] dark:text-white">ProfEPS.ma</strong> · Le Grand Guide
            EPS (Fondé sur les OP 2007/2009)
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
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
