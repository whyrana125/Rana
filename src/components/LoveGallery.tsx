import {useCallback, useEffect, useState} from 'react';
import {createPortal} from 'react-dom';
import {ChevronLeft, ChevronRight, Heart, X} from 'lucide-react';
import {LOVE_GALLERY, type LovePhotoItem} from '../data/loveContent';

export function LoveGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activePhoto: LovePhotoItem | null =
    activeIndex !== null ? LOVE_GALLERY[activeIndex] : null;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + LOVE_GALLERY.length) % LOVE_GALLERY.length,
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % LOVE_GALLERY.length,
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const getSpanClasses = (aspect: LovePhotoItem['aspect']) => {
    if (aspect === 'wide') {
      return 'md:col-span-1 lg:col-span-2 aspect-[4/3] lg:aspect-auto lg:h-[320px]';
    }
    return 'md:col-span-1 lg:col-span-1 aspect-[4/3] lg:aspect-auto lg:h-[320px]';
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative z-20 mx-auto w-full max-w-[1140px] scroll-mt-20 px-4 py-16 pb-24 sm:px-6 lg:px-10 lg:py-20 lg:pb-28"
    >
      {/* Editorial section header */}
      <div className="mb-10 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:items-end md:text-left">
        <div className="max-w-xl">
          <p className="mb-3 text-[13px] font-medium tracking-[0.04em] text-rose-200/85">
            Pictures About Love
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums">{LOVE_GALLERY.length} photographs</span>
          </p>
          <h2
            id="gallery-heading"
            className="text-balance font-[family-name:var(--font-display)] text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold tracking-tight text-white"
          >
            Moments Kept in Roses &amp; Candlelight
          </h2>
        </div>
        <p className="max-w-sm text-[15px] leading-relaxed text-rose-100/80 md:text-right">
          Select any photograph to open it fullscreen with its paired question
          and answer.
        </p>
      </div>

      {/* Balanced asymmetric editorial photo bento grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {LOVE_GALLERY.map((photo, index) => {
          const isFailed = Boolean(failedImages[photo.id]);
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open photo: ${photo.title}`}
              className={`group relative overflow-hidden rounded-[22px] border border-white/15 bg-[#2c0c1c] text-left shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)] transition-colors duration-200 hover:border-white/35 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${getSpanClasses(photo.aspect)}`}
            >
              {!isFailed ? (
                <img
                  src={photo.image}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({...prev, [photo.id]: true}))
                  }
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              ) : (
                <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#641232] via-[#3c0b20] to-[#1e0612] p-6 text-center">
                  <Heart
                    className="h-10 w-10 text-rose-200/65"
                    strokeWidth={1.3}
                  />
                  <span className="font-[family-name:var(--font-display)] text-lg text-rose-100/90">
                    {photo.title}
                  </span>
                </div>
              )}

              {/* Legibility scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1f0612]/90 via-[#1f0612]/28 to-transparent transition-opacity duration-300"
              />

              {/* Clean unboxed caption overlay */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-[12px] font-medium tracking-[0.04em] text-rose-200/90">
                  {photo.kicker}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg leading-snug font-semibold text-white sm:text-xl">
                  {photo.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-rose-100/80">
                  {photo.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activePhoto &&
        activeIndex !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#14040c]/88 p-4 backdrop-blur-md sm:p-6"
            onClick={closeLightbox}
          >
            <div
              className="animate-card-reveal relative grid w-full max-w-[1020px] grid-cols-1 overflow-hidden rounded-[26px] border border-white/20 bg-[#2a0b1a]/95 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)] lg:grid-cols-[1.35fr_1fr]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery view"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#1c0611]/75 text-white transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                <X className="h-5 w-5" />
              </button>

              {/* High-resolution media frame */}
              <div className="relative aspect-[4/3] w-full bg-[#1a050f] lg:aspect-auto lg:min-h-[480px]">
                {!failedImages[activePhoto.id] ? (
                  <img
                    src={activePhoto.image}
                    alt={activePhoto.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [activePhoto.id]: true,
                      }))
                    }
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#641232] to-[#1e0612]">
                    <Heart className="h-14 w-14 text-rose-200/60" />
                  </div>
                )}

                {/* Prev / Next arrows */}
                <div className="absolute inset-x-0 bottom-4 flex items-center justify-between px-4">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photograph"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#1a050f]/75 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#1a050f]/75 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Paired editorial text & Q&A */}
              <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-10">
                <p className="text-[12.5px] font-medium tracking-[0.04em] text-rose-200/85 tabular-nums">
                  {activePhoto.kicker}
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  {activeIndex + 1} / {LOVE_GALLERY.length}
                </p>

                <h3
                  id="lightbox-title"
                  className="mt-2.5 text-balance font-[family-name:var(--font-display)] text-2xl leading-tight font-semibold text-white sm:text-[28px]"
                >
                  {activePhoto.title}
                </h3>

                <p className="mt-4 text-[15px] leading-relaxed text-rose-100/85">
                  {activePhoto.caption}
                </p>

                <div className="my-6 h-px w-full bg-white/15" />

                <div>
                  <p className="text-[12.5px] font-medium tracking-[0.04em] text-rose-200/80">
                    Question &amp; Answer
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-[18px] leading-snug text-white">
                    {activePhoto.questionRef}
                  </p>
                  <p className="mt-2.5 font-[family-name:var(--font-display)] text-[16px] leading-relaxed italic text-rose-100/90">
                    “{activePhoto.answerRef}”
                  </p>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
