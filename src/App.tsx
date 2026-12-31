import {useCallback, useMemo, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {
  ChevronDown,
  Heart,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {ConfettiBurst} from './components/ConfettiBurst';
import {LoveGallery} from './components/LoveGallery';
import {LoveQA} from './components/LoveQA';
import {ParticleField} from './components/ParticleField';
import {IMAGES} from './data/loveContent';
import {playCelebrationChime, playSoftDodgeTone} from './utils/chime';

const BACKDROP_IMAGE = IMAGES.backdrop;
const BOUQUET_IMAGE = IMAGES.bouquet;

const DODGE_HINTS = [
  'The No button is a little shy…',
  'Nice try, my love.',
  'Are you really sure about that?',
  'My heart only knows one answer.',
  'You cannot catch that one.',
  'Maybe try the other button?',
];

interface EscapePosition {
  x: number;
  y: number;
}

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [noPos, setNoPos] = useState<EscapePosition | null>(null);
  const [burstCount, setBurstCount] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showPromiseLetter, setShowPromiseLetter] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);
  const [bouquetFailed, setBouquetFailed] = useState(false);

  const noButtonRef = useRef<HTMLButtonElement | null>(null);
  const yesButtonRef = useRef<HTMLButtonElement | null>(null);

  const formattedDate = useMemo(() => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date());
  }, []);

  const yesScale = Math.min(1 + dodgeCount * 0.045, 1.22);
  const dodgeHint =
    dodgeCount > 0 ? DODGE_HINTS[(dodgeCount - 1) % DODGE_HINTS.length] : null;

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const escapeNoButton = useCallback(() => {
    const btn = noButtonRef.current;
    const yesBtn = yesButtonRef.current;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const btnWidth = btn?.offsetWidth || 128;
    const btnHeight = btn?.offsetHeight || 52;
    const padding = 20;

    const minX = padding;
    const maxX = Math.max(minX, vw - btnWidth - padding);
    const minY = 80; // keep clear of top bar
    const maxY = Math.max(minY, vh - btnHeight - padding);

    const yesRect = yesBtn?.getBoundingClientRect();

    let nextX = minX + Math.random() * (maxX - minX);
    let nextY = minY + Math.random() * (maxY - minY);

    // Avoid overlapping the YES button or landing on the same spot
    for (let attempt = 0; attempt < 18; attempt++) {
      const candidateX = minX + Math.random() * (maxX - minX);
      const candidateY = minY + Math.random() * (maxY - minY);

      const overlapsYes =
        yesRect &&
        candidateX < yesRect.right + 28 &&
        candidateX + btnWidth > yesRect.left - 28 &&
        candidateY < yesRect.bottom + 28 &&
        candidateY + btnHeight > yesRect.top - 28;

      const tooCloseToCurrent =
        noPos &&
        Math.hypot(candidateX - noPos.x, candidateY - noPos.y) < 110;

      if (!overlapsYes && !tooCloseToCurrent) {
        nextX = candidateX;
        nextY = candidateY;
        break;
      }
    }

    setNoPos({x: nextX, y: nextY});
    setDodgeCount((count) => count + 1);
    playSoftDodgeTone(soundEnabled);
  }, [noPos, soundEnabled]);

  const handleAccept = useCallback(() => {
    setAccepted(true);
    setBurstCount((count) => count + 1);
    playCelebrationChime(soundEnabled);
  }, [soundEnabled]);

  const handleMoreHearts = useCallback(() => {
    setBurstCount((count) => count + 1);
    playCelebrationChime(soundEnabled);
  }, [soundEnabled]);

  const handleReplay = useCallback(() => {
    setAccepted(false);
    setShowPromiseLetter(false);
    setDodgeCount(0);
    setNoPos(null);
    scrollToSection('proposal');
  }, [scrollToSection]);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#240914] text-[#fff6f7]">
      {/* Atmospheric rose garden backdrop */}
      {!backdropFailed && (
        <img
          src={BACKDROP_IMAGE}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBackdropFailed(true)}
          className="fixed inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-out"
          style={{
            transform: accepted ? 'scale(1.06)' : 'scale(1.01)',
          }}
        />
      )}

      {/* Rich romantic scrim guaranteeing crisp legibility */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 transition-opacity duration-700 ${
          accepted
            ? 'bg-gradient-to-br from-[#6a0d32]/84 via-[#8f1d45]/78 to-[#35103d]/88'
            : 'bg-gradient-to-br from-[#300818]/86 via-[#4b0e28]/78 to-[#1f0822]/90'
        }`}
      />

      {/* Ambient floating hearts or joyful celebration rainfall */}
      <ParticleField mode={accepted ? 'celebration' : 'float'} />

      {/* Canvas heart and petal burst */}
      <ConfettiBurst trigger={burstCount} />

      {/* Clean 3-zone top navigation bar */}
      <header className="fixed inset-x-0 top-0 z-40 h-14 border-b border-white/10 bg-[#240815]/65 backdrop-blur-md sm:h-16">
        <div className="mx-auto flex h-full max-w-[1140px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-10">
          <a
            href="#proposal"
            className="font-[family-name:var(--font-display)] text-base font-semibold whitespace-nowrap shrink-0 text-white sm:text-lg"
          >
            Shahzadi Jan
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-4 text-[13.5px] font-medium text-rose-100/85 sm:gap-7 sm:text-sm"
          >
            <a
              href="#proposal"
              className="hidden whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:inline-block"
            >
              Proposal
            </a>
            <a
              href="#questions"
              className="whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <span className="sm:hidden">Q&amp;A</span>
              <span className="hidden sm:inline">Questions</span>
            </a>
            <a
              href="#gallery"
              className="whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Gallery
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundEnabled ? 'Mute sound' : 'Enable sound'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/90 transition-colors duration-200 hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:outline-none"
          >
            {soundEnabled ? (
              <Volume2 className="h-[18px] w-[18px]" strokeWidth={1.8} />
            ) : (
              <VolumeX className="h-[18px] w-[18px]" strokeWidth={1.8} />
            )}
          </button>
        </div>
      </header>

      {/* Main viewport proposal stage */}
      <main>
        <section
          id="proposal"
          className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center px-4 pt-24 pb-14 sm:px-6 lg:px-12"
        >
          {!accepted ? (
            <div className="animate-card-reveal grid w-full max-w-[440px] grid-cols-1 overflow-hidden rounded-[28px] border border-white/20 bg-[#2c0c1c]/70 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)] backdrop-blur-xl lg:max-w-[960px] lg:grid-cols-[1.02fr_1fr]">
              {/* Editorial still life rose bouquet frame */}
              <div className="relative h-56 w-full overflow-hidden sm:h-64 lg:h-full lg:min-h-[540px]">
                {!bouquetFailed ? (
                  <img
                    src={BOUQUET_IMAGE}
                    alt="Deep crimson and blush velvet garden roses beside an antique gold ring box by candlelight"
                    referrerPolicy="no-referrer"
                    onError={() => setBouquetFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#6b1133] via-[#4a0b24] to-[#230715]">
                    <Heart
                      className="h-16 w-16 text-rose-200/70"
                      strokeWidth={1.2}
                    />
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#240816]/85 via-[#240816]/20 to-transparent lg:bg-gradient-to-t lg:from-[#240816]/80 lg:via-transparent lg:to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 lg:p-9">
                  <p className="font-[family-name:var(--font-display)] text-lg italic tracking-wide text-rose-100/95 sm:text-xl">
                    Forever begins with one word.
                  </p>
                </div>
              </div>

              {/* Proposal letter content */}
              <div className="flex flex-col justify-center px-7 py-9 text-center sm:px-10 sm:py-11 lg:px-12 lg:py-14 lg:text-left">
                <div className="mb-4 flex items-center justify-center gap-2 text-[13px] font-medium tracking-[0.04em] text-rose-200/85 lg:justify-start">
                  <span>For My Shahzadi Jan</span>
                  <span aria-hidden="true">·</span>
                  <span>{formattedDate}</span>
                </div>

                <h1 className="text-balance font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,3.15rem)] leading-[1.15] font-semibold tracking-tight text-white">
                  Will You Become My Shahzadi Jan?
                </h1>

                <div className="mt-6 space-y-3 text-[15.5px] leading-relaxed text-rose-100/90 sm:text-base">
                  <p>I want you for my whole life. 🥹💍</p>
                  <p>You are my happiness, my love, and my forever. ❤️</p>
                </div>

                {/* Action buttons */}
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                  <button
                    ref={yesButtonRef}
                    type="button"
                    onClick={handleAccept}
                    style={{transform: `scale(${yesScale})`}}
                    className="inline-flex min-h-[50px] min-w-[144px] items-center justify-center gap-2 rounded-full bg-[#fff6f7] px-8 py-3 text-[15.5px] font-semibold whitespace-nowrap text-[#8e1439] shadow-[0_12px_32px_-8px_rgba(255,190,210,0.65)] transition-[transform,box-shadow,background-color] duration-200 hover:bg-white hover:shadow-[0_14px_36px_-6px_rgba(255,220,232,0.85)] active:scale-95 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2c0c1c] focus-visible:outline-none"
                  >
                    <span>YES 💖</span>
                  </button>

                  {/* Render NO button inline initially, then in a body portal once escaping */}
                  {!noPos ? (
                    <button
                      ref={noButtonRef}
                      type="button"
                      onPointerEnter={(e) => {
                        if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
                          escapeNoButton();
                        }
                      }}
                      onTouchStart={(e) => {
                        e.preventDefault();
                        escapeNoButton();
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        escapeNoButton();
                      }}
                      className="inline-flex min-h-[50px] min-w-[124px] items-center justify-center rounded-full border border-white/25 bg-[#be1847]/95 px-7 py-3 text-[15.5px] font-semibold whitespace-nowrap text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#d11d50] focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:outline-none"
                    >
                      <span>NO 🙈</span>
                    </button>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="h-[50px] w-[124px] shrink-0"
                    />
                  )}
                </div>

                {/* Quiet playful response after a dodge */}
                <div className="mt-6 min-h-[24px]">
                  {dodgeHint && (
                    <p
                      role="status"
                      aria-live="polite"
                      className="font-[family-name:var(--font-display)] text-[15px] italic text-rose-200/95 transition-opacity duration-200"
                    >
                      {dodgeHint}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div
              aria-label="Celebration for Shahzadi Jan"
              className="animate-celebration-pop flex w-full max-w-[680px] flex-col items-center rounded-[32px] border border-white/25 bg-[#360b20]/65 px-7 py-12 text-center shadow-[0_32px_90px_-24px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:px-12 sm:py-16"
            >
              <div className="animate-soft-heartbeat mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-rose-200/40 bg-white/10 text-rose-100 shadow-[0_0_40px_rgba(255,140,175,0.45)]">
                <Heart className="h-8 w-8 fill-rose-200 text-rose-100" />
              </div>

              <p className="mb-3 text-[13px] font-medium tracking-[0.04em] text-rose-200/90">
                Forever starts today · {formattedDate}
              </p>

              <h1 className="text-balance font-[family-name:var(--font-display)] text-[clamp(2.4rem,6vw,4rem)] leading-[1.08] font-semibold tracking-tight text-white">
                YAYYYYY!!! 🥹❤️
              </h1>

              <p className="mt-5 font-[family-name:var(--font-display)] text-xl leading-snug text-rose-50 sm:text-2xl">
                My Shahzadi Jan said YES!!! 💍
              </p>

              <p className="mt-3 max-w-md text-[16px] leading-relaxed text-rose-100/90 sm:text-lg">
                You are mine forever, my love! ❤️
              </p>

              <div className="my-8 h-px w-24 bg-white/25" aria-hidden="true" />

              <p className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,4vw,2.6rem)] font-semibold tracking-tight text-white">
                💕 I LOVE YOU! 💕
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={handleMoreHearts}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#fff6f7] px-6 py-2.5 text-sm font-semibold whitespace-nowrap text-[#8e1439] shadow-[0_10px_28px_-8px_rgba(255,190,210,0.65)] transition-transform duration-150 hover:scale-[1.03] active:scale-95 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>More Hearts</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowPromiseLetter(true)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-sm font-medium whitespace-nowrap text-white backdrop-blur-md transition-colors duration-200 hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  <span>Read My Promise</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('questions')}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium whitespace-nowrap text-rose-50 transition-colors duration-200 hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  <span>Love Q&amp;A</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('gallery')}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium whitespace-nowrap text-rose-50 transition-colors duration-200 hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  <span>Love Photos</span>
                </button>

                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap text-rose-100/85 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Replay</span>
                </button>
              </div>
            </div>
          )}

          {/* Quiet scroll invitation to the Q&A and Love Gallery */}
          <button
            type="button"
            onClick={() => scrollToSection('questions')}
            className="mt-10 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-rose-100/75 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <span>Explore Love Questions &amp; Photos</span>
            <ChevronDown className="h-4 w-4" />
          </button>
        </section>

        {/* Love Questions & Answers */}
        <div className="relative z-20 border-t border-white/10 bg-[#1e0612]/42">
          <LoveQA soundEnabled={soundEnabled} />
        </div>

        {/* Pictures About Love Gallery */}
        <div className="relative z-20 border-t border-white/10 bg-[#17050e]/52">
          <LoveGallery />
        </div>
      </main>

      {/* Quiet minimal footer */}
      <footer className="relative z-20 border-t border-white/10 bg-[#16040d]/70">
        <div className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-3 px-4 py-8 text-[13px] text-rose-200/75 sm:flex-row sm:px-6 lg:px-10">
          <p>
            Made for My Shahzadi Jan
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            {formattedDate}
          </p>
          <a
            href="#proposal"
            className="whitespace-nowrap text-rose-100/85 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            Back to top
          </a>
        </div>
      </footer>

      {/* Keepsake Promise Letter modal */}
      {showPromiseLetter && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="promise-letter-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          onClick={() => setShowPromiseLetter(false)}
        >
          <div
            className="animate-card-reveal relative w-full max-w-md rounded-[26px] border border-white/20 bg-[#2f0c1d]/95 p-8 text-center shadow-[0_32px_80px_-20px_rgba(0,0,0,0.8)] sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowPromiseLetter(false)}
              aria-label="Close promise letter"
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full text-rose-100/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="mb-2 text-[13px] font-medium tracking-[0.04em] text-rose-200/85">
              A Promise to You
            </p>
            <h2
              id="promise-letter-title"
              className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white sm:text-[26px]"
            >
              My Shahzadi Jan
            </h2>

            <div className="mx-auto my-5 h-px w-16 bg-white/20" />

            <p className="font-[family-name:var(--font-display)] text-[17px] leading-relaxed italic text-rose-50/95">
              “I promise to stand beside you through every season, to protect
              your smile, to listen with patience, and to love you more deeply
              with every passing day. You are my peace, my favorite story, and
              my home forever.”
            </p>

            <p className="mt-6 text-sm font-medium text-rose-200/90">
              Yours always · {formattedDate}
            </p>

            <button
              type="button"
              onClick={() => setShowPromiseLetter(false)}
              className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#fff6f7] px-7 py-2 text-sm font-semibold text-[#8e1439] transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {/* Escaped NO button rendered in body portal so viewport coordinates never clip */}
      {!accepted &&
        noPos &&
        createPortal(
          <button
            ref={noButtonRef}
            type="button"
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
                escapeNoButton();
              }
            }}
            onTouchStart={(e) => {
              e.preventDefault();
              escapeNoButton();
            }}
            onClick={(e) => {
              e.preventDefault();
              escapeNoButton();
            }}
            style={{
              position: 'fixed',
              left: 0,
              top: 0,
              transform: `translate3d(${noPos.x}px, ${noPos.y}px, 0)`,
              zIndex: 45,
            }}
            className="inline-flex min-h-[50px] min-w-[124px] items-center justify-center rounded-full border border-white/25 bg-[#be1847]/95 px-7 py-3 text-[15.5px] font-semibold whitespace-nowrap text-white shadow-[0_12px_28px_-8px_rgba(0,0,0,0.55)] backdrop-blur-md transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#d11d50] focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:outline-none"
          >
            <span>NO 🙈</span>
          </button>,
          document.body,
        )}
    </div>
  );
}
