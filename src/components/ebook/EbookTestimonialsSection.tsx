import React, { useCallback, useEffect, useRef, useState } from 'react';

export interface EbookTestimonialItem {
  id: string;
  name: string;
  rating: number;
  comment: string;
  profession?: string;
  city?: string;
  source?: string;
  createdAtIso?: string;
}

const NAME_MIN_LEN = 2;
const NAME_MAX_LEN = 60;
const PROF_MAX_LEN = 80;
const CITY_MAX_LEN = 80;
const COMMENT_MIN_LEN = 10;
const COMMENT_MAX_LEN = 800;

const STAR_LABELS: Record<number, string> = {
  1: '1/5 ★ — Insuffisant',
  2: '2/5 ★ — Moyen',
  3: '3/5 ★ — Bien',
  4: '4/5 ★ — Très bien',
  5: '5/5 ★ — Excellent',
};

function formatDateHuman(isoStr?: string): string {
  if (!isoStr) return '';
  try {
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

const StarRowSvg: React.FC<{ rating: number; size?: number }> = ({
  rating,
  size = 15,
}) => {
  const safeRating = Math.max(1, Math.min(5, Math.round(rating || 5)));
  return (
    <span
      className="inline-flex items-center gap-0.5 shrink-0"
      aria-label={`Note ${safeRating} sur 5`}
    >
      {[1, 2, 3, 4, 5].map((idx) => {
        const filled = idx <= safeRating;
        return (
          <svg
            key={idx}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill={filled ? '#FFB300' : 'none'}
            stroke={filled ? '#FFB300' : '#94A3B8'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        );
      })}
    </span>
  );
};

export const EbookTestimonialsSection: React.FC = () => {
  const [items, setItems] = useState<EbookTestimonialItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Carousel state
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState<number>(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  });

  // Form visibility: open by default when 0 reviews exist, toggleable when >= 1 review exists
  const [formOpen, setFormOpen] = useState(false);

  // Form fields (0/5 default — never pre-selected)
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [profession, setProfession] = useState('');
  const [city, setCity] = useState('');
  const [comment, setComment] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reportedIds, setReportedIds] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<{
    type: 'error' | 'success' | 'info';
    text: string;
  } | null>(null);

  const formOpenedAtRef = useRef<number>(Date.now());
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 768) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const fetchTestimonials = useCallback(async (signal?: AbortSignal) => {
    try {
      const resp = await fetch('/api/feedback?type=testimonials&source=ebook', {
        signal,
      });
      if (!resp.ok) {
        setItems([]);
        setLoaded(true);
        return;
      }
      const data = (await resp.json()) as {
        success?: boolean;
        items?: EbookTestimonialItem[];
      };
      const rawItems = Array.isArray(data?.items) ? data.items : [];
      const nextItems = rawItems.filter((item) => item.source === 'ebook');
      setItems(nextItems);
      setCarouselIndex((prev) =>
        nextItems.length > 0 ? prev % nextItems.length : 0
      );
      setLoaded(true);
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setItems([]);
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchTestimonials(controller.signal);
    return () => controller.abort();
  }, [fetchTestimonials]);

  const hasReviews = items.length > 0;
  const shouldShowForm = !hasReviews || formOpen;

  const averageRating =
    items.length >= 3
      ? (
          items.reduce((acc, item) => acc + (Number(item.rating) || 5), 0) /
          items.length
        ).toFixed(1)
      : null;

  const displayedCount = Math.min(visibleCount, items.length);
  const visibleCards =
    items.length > 0
      ? Array.from(
          { length: displayedCount },
          (_, offset) => items[(carouselIndex + offset) % items.length]
        )
      : [];

  const handlePrev = () => {
    if (items.length <= 1) return;
    setCarouselIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (items.length <= 1) return;
    setCarouselIndex((prev) => (prev + 1) % items.length);
  };

  const handleToggleForm = () => {
    if (!formOpenedAtRef.current) {
      formOpenedAtRef.current = Date.now();
    }
    setFormOpen((prev) => {
      const next = !prev;
      if (next) {
        formOpenedAtRef.current = Date.now();
        setTimeout(() => nameInputRef.current?.focus(), 30);
      }
      return next;
    });
  };

  const handleReport = async (id: string) => {
    setReportedIds((prev) => ({ ...prev, [id]: true }));
    try {
      const resp = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'report',
          targetType: 'testimonial',
          id,
        }),
      });
      const data = (await resp.json()) as { hidden?: boolean };
      if (data?.hidden) {
        await fetchTestimonials();
      }
    } catch {
      // ignore transient report errors
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim().slice(0, NAME_MAX_LEN);
    const cleanProf = profession.trim().slice(0, PROF_MAX_LEN);
    const cleanCity = city.trim().slice(0, CITY_MAX_LEN);
    const cleanComment = comment.trim().slice(0, COMMENT_MAX_LEN);

    if (rating < 1 || rating > 5) {
      setStatus({
        type: 'error',
        text: 'Veuillez cliquer sur une étoile (de 1 à 5 ★) pour noter le guide.',
      });
      return;
    }
    if (cleanName.length < NAME_MIN_LEN) {
      setStatus({
        type: 'error',
        text: `Veuillez indiquer votre nom ou prénom (minimum ${NAME_MIN_LEN} caractères).`,
      });
      return;
    }
    if (cleanComment.length < COMMENT_MIN_LEN) {
      setStatus({
        type: 'error',
        text: `Veuillez écrire un avis d'au moins ${COMMENT_MIN_LEN} caractères.`,
      });
      return;
    }

    setSubmitting(true);
    setStatus({
      type: 'info',
      text: 'Vérification anti-spam et enregistrement...',
    });

    const openedAt = formOpenedAtRef.current || Date.now();
    const elapsed = Date.now() - openedAt;
    const waitMs = elapsed < 3100 ? 3100 - elapsed : 0;

    window.setTimeout(async () => {
      try {
        const resp = await fetch('/api/feedback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'create_testimonial',
            rating,
            name: cleanName,
            profession: cleanProf,
            city: cleanCity,
            comment: cleanComment,
            source: 'ebook',
            website_url: honeypot.trim(),
            formOpenedAt: openedAt || Date.now() - 4000,
            dwellMs: Math.max(3500, elapsed + waitMs),
          }),
        });
        const data = (await resp.json()) as {
          success?: boolean;
          error?: string;
        };

        setSubmitting(false);

        if (!resp.ok || !data?.success) {
          setStatus({
            type: 'error',
            text: data?.error || 'Erreur lors de la publication.',
          });
          return;
        }

        setName('');
        setProfession('');
        setCity('');
        setComment('');
        setHoneypot('');
        setRating(0);
        setHoverRating(0);
        setCarouselIndex(0);
        setStatus({
          type: 'success',
          text: 'Merci ! Votre avis a été publié avec succès.',
        });

        await fetchTestimonials();
        window.setTimeout(() => {
          setFormOpen(false);
          setStatus(null);
        }, 1800);
      } catch {
        setSubmitting(false);
        setStatus({
          type: 'error',
          text: 'Impossible de contacter le serveur. Veuillez réessayer.',
        });
      }
    }, waitMs);
  };

  const activeStarVisual = hoverRating > 0 ? hoverRating : rating;
  const starHintText =
    activeStarVisual > 0
      ? STAR_LABELS[activeStarVisual] || ''
      : 'Sélectionnez une note (1 à 5 ★)';

  return (
    <section
      id="temoignages"
      className="border-t border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] py-14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header matching Homepage #peps-home-testimonials */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
              Retours d&apos;expérience de la communauté EPS
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E1633] dark:text-white mt-1">
              Témoignages des enseignants &amp; candidats CRMEF
            </h2>
            {/* Average rating rendered ONLY when >= 3 real reviews exist (Homepage Rule #4) */}
            {averageRating && (
              <div className="inline-flex items-center gap-2 mt-2 text-sm text-[#475569] dark:text-[#9AA6C4] tabular-nums">
                <StarRowSvg rating={Math.round(Number(averageRating))} />
                <span className="font-extrabold text-[#0E1633] dark:text-white">
                  {averageRating} / 5
                </span>
                <span aria-hidden="true">·</span>
                <span>Basé sur {items.length} avis d&apos;enseignants</span>
              </div>
            )}
          </div>

          {/* Toggle button shown ONLY when >= 1 real review exists */}
          {loaded && hasReviews && (
            <div>
              <button
                type="button"
                onClick={handleToggleForm}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#3347D6] hover:bg-[#2434A8] text-white font-bold text-sm whitespace-nowrap transition-colors cursor-pointer"
              >
                {formOpen ? 'Fermer le formulaire' : 'Rédiger un avis'}
              </button>
            </div>
          )}
        </div>

        {/* Real Testimonials Carousel — rendered ONLY when >= 1 real review exists; NOTHING shown when 0 */}
        {loaded && hasReviews && (
          <div
            aria-roledescription="carousel"
            aria-label="Carrousel des témoignages vérifiés sur le guide"
            className="mb-6 space-y-4"
          >
            {items.length > 1 && (
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  {items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCarouselIndex(idx)}
                      aria-label={`Afficher l'avis ${idx + 1} sur ${items.length}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === carouselIndex
                          ? 'w-6 bg-[#3347D6] dark:bg-[#8FA0FF]'
                          : 'w-2 bg-[#CBD5E1] dark:bg-[#24304F]'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Avis précédent"
                    className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] text-[#0E1633] dark:text-white text-xs font-bold hover:border-[#3347D6] whitespace-nowrap transition-colors cursor-pointer"
                  >
                    ← Précédent
                  </button>
                  <span className="font-mono text-xs font-bold text-[#475569] dark:text-[#9AA6C4] tabular-nums px-1.5">
                    {carouselIndex + 1} / {items.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Avis suivant"
                    className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] text-[#0E1633] dark:text-white text-xs font-bold hover:border-[#3347D6] whitespace-nowrap transition-colors cursor-pointer"
                  >
                    Suivant →
                  </button>
                </div>
              </div>
            )}

            <div
              className={`grid gap-4 ${
                visibleCards.length === 1
                  ? 'grid-cols-1 max-w-xl'
                  : visibleCards.length === 2
                  ? 'grid-cols-1 md:grid-cols-2'
                  : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {visibleCards.map((item) => {
                const dateStr = formatDateHuman(item.createdAtIso);
                const metaParts = [item.profession, item.city, dateStr].filter(
                  (part): part is string => Boolean(part && part.trim())
                );
                const isReported = Boolean(reportedIds[item.id]);

                return (
                  <article
                    key={item.id}
                    className="rounded-[14px] border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <strong className="block text-[0.96rem] font-extrabold text-[#0E1633] dark:text-white">
                            {item.name}
                          </strong>
                          {metaParts.length > 0 && (
                            <div className="text-xs text-[#475569] dark:text-[#9AA6C4] mt-0.5">
                              {metaParts.join(' · ')}
                            </div>
                          )}
                        </div>
                        <StarRowSvg rating={item.rating} />
                      </div>
                      <p className="m-0 text-sm leading-relaxed text-[#0E1633] dark:text-[#E8ECFA]">
                        {item.comment}
                      </p>
                    </div>

                    <div className="flex items-center justify-end gap-3 border-t border-[#E4E2DA] dark:border-[#24304F] pt-2.5">
                      <button
                        type="button"
                        disabled={isReported}
                        onClick={() => handleReport(item.id)}
                        className="text-xs font-semibold text-[#475569] dark:text-[#9AA6C4] hover:text-[#3347D6] dark:hover:text-[#8FA0FF] underline disabled:opacity-60 disabled:cursor-default cursor-pointer"
                      >
                        {isReported ? 'Signalé' : 'Signaler'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Review Submission Form (identical structure to Homepage #pepsHomeReviewFormWrap) */}
        {shouldShowForm && (
          <div className="rounded-[18px] border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] p-6 sm:p-7 shadow-sm">
            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-4">
                <h3 className="font-display text-lg font-extrabold text-[#0E1633] dark:text-white m-0 mb-1">
                  Partager votre avis sur Le Grand Guide EPS
                </h3>
                <p className="text-sm text-[#475569] dark:text-[#9AA6C4] m-0">
                  Les champs marqués d&apos;une astérisque (*) sont obligatoires. Aucun compte requis.
                </p>
              </div>

              {/* Honeypot field hidden from human visitors */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="pepsEbookHpUrl">Ne pas remplir ce champ</label>
                <input
                  type="text"
                  id="pepsEbookHpUrl"
                  name="website_url"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Star Rating Picker (0/5 by default) */}
              <div className="mb-4">
                <label className="block text-sm font-bold text-[#0E1633] dark:text-white mb-1.5">
                  Votre note globale <span className="text-[#DC2626] font-extrabold">*</span>
                </label>
                <div
                  className="flex flex-wrap items-center gap-1.5"
                  role="radiogroup"
                  aria-label="Choisir une note de 1 à 5 étoiles"
                >
                  {[1, 2, 3, 4, 5].map((starVal) => {
                    const active = starVal <= activeStarVisual;
                    return (
                      <button
                        key={starVal}
                        type="button"
                        onMouseEnter={() => setHoverRating(starVal)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => {
                          if (!formOpenedAtRef.current) {
                            formOpenedAtRef.current = Date.now();
                          }
                          setRating(starVal);
                        }}
                        aria-label={`${starVal} étoile${starVal > 1 ? 's' : ''}`}
                        aria-checked={rating === starVal}
                        role="radio"
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-[10px] border bg-[#FBFAF7] dark:bg-[#0B1226] transition-transform cursor-pointer hover:-translate-y-0.5 ${
                          active
                            ? 'border-[#FFB300]'
                            : 'border-[#E4E2DA] dark:border-[#24304F]'
                        }`}
                      >
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill={active ? '#FFB300' : 'none'}
                          stroke={active ? '#FFB300' : 'currentColor'}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="text-[#475569] dark:text-[#9AA6C4]"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      </button>
                    );
                  })}
                  <span className="ml-2 text-xs font-semibold text-[#475569] dark:text-[#9AA6C4]">
                    {starHintText}
                  </span>
                </div>
              </div>

              {/* 3-Column Identity Fields matching Homepage */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-4">
                <div>
                  <label
                    htmlFor="pepsEbookName"
                    className="block text-sm font-bold text-[#0E1633] dark:text-white mb-1.5"
                  >
                    Nom ou Prénom <span className="text-[#DC2626] font-extrabold">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    type="text"
                    id="pepsEbookName"
                    required
                    minLength={NAME_MIN_LEN}
                    maxLength={NAME_MAX_LEN}
                    placeholder="Ex : Youssef B."
                    value={name}
                    onChange={(e) => {
                      if (!formOpenedAtRef.current) {
                        formOpenedAtRef.current = Date.now();
                      }
                      setName(e.target.value);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] text-sm text-[#0E1633] dark:text-white focus:outline-none focus:border-[#3347D6]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pepsEbookProf"
                    className="block text-sm font-bold text-[#0E1633] dark:text-white mb-1.5"
                  >
                    Profession / Statut{' '}
                    <span className="font-medium text-xs text-[#475569] dark:text-[#9AA6C4]">
                      (facultatif)
                    </span>
                  </label>
                  <input
                    type="text"
                    id="pepsEbookProf"
                    maxLength={PROF_MAX_LEN}
                    placeholder="Ex : Professeur EPS Collège, Candidat CRMEF"
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] text-sm text-[#0E1633] dark:text-white focus:outline-none focus:border-[#3347D6]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pepsEbookCity"
                    className="block text-sm font-bold text-[#0E1633] dark:text-white mb-1.5"
                  >
                    Ville ou AREF{' '}
                    <span className="font-medium text-xs text-[#475569] dark:text-[#9AA6C4]">
                      (facultatif)
                    </span>
                  </label>
                  <input
                    type="text"
                    id="pepsEbookCity"
                    maxLength={CITY_MAX_LEN}
                    placeholder="Ex : AREF Casablanca-Settat"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] text-sm text-[#0E1633] dark:text-white focus:outline-none focus:border-[#3347D6]"
                  />
                </div>
              </div>

              {/* Comment Field with live counter */}
              <div className="mb-4">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="pepsEbookComment"
                    className="text-sm font-bold text-[#0E1633] dark:text-white"
                  >
                    Votre commentaire <span className="text-[#DC2626] font-extrabold">*</span>
                  </label>
                  <span className="text-xs font-mono tabular-nums text-[#475569] dark:text-[#9AA6C4]">
                    {comment.length} / {COMMENT_MAX_LEN}
                  </span>
                </div>
                <textarea
                  id="pepsEbookComment"
                  rows={3}
                  required
                  minLength={COMMENT_MIN_LEN}
                  maxLength={COMMENT_MAX_LEN}
                  placeholder="Comment ces fiches situations vous aident-elles sur le terrain ou pour le CRMEF ?"
                  value={comment}
                  onChange={(e) => {
                    if (!formOpenedAtRef.current) {
                      formOpenedAtRef.current = Date.now();
                    }
                    setComment(e.target.value);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] text-sm text-[#0E1633] dark:text-white focus:outline-none focus:border-[#3347D6]"
                />
              </div>

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`px-3.5 py-2.5 rounded-[10px] text-sm font-semibold mb-3 border ${
                    status.type === 'error'
                      ? 'bg-red-500/10 border-red-500/35 text-red-700 dark:text-red-300'
                      : status.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
                      : 'bg-[#EAF0FF] dark:bg-[#121C3A] border-[#E4E2DA] dark:border-[#24304F] text-[#0E1633] dark:text-[#E8ECFA]'
                  }`}
                >
                  {status.text}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2.5">
                {hasReviews && (
                  <button
                    type="button"
                    onClick={() => {
                      setFormOpen(false);
                      setStatus(null);
                    }}
                    className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] text-[#0E1633] dark:text-white font-bold text-sm whitespace-nowrap cursor-pointer"
                  >
                    Annuler
                  </button>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 rounded-xl bg-[#3347D6] hover:bg-[#2434A8] disabled:opacity-60 text-white font-bold text-sm whitespace-nowrap transition-colors cursor-pointer"
                >
                  {submitting ? 'Publication en cours...' : 'Publier mon avis'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};
