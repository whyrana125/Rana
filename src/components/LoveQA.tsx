import {useEffect, useMemo, useState} from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Heart,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  IMAGES,
  INITIAL_LOVE_QUESTIONS,
  type LoveQuestionItem,
} from '../data/loveContent';
import {playSoftSelectTone} from '../utils/chime';

interface LoveQAProps {
  soundEnabled: boolean;
}

const STORAGE_KEYS = {
  selectedChoices: 'shahzadi_selected_choices_v1',
  customQuestions: 'shahzadi_custom_qa_v1',
};

type ViewMode = 'interactive' | 'all-qa';

export function LoveQA({soundEnabled}: LoveQAProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('interactive');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>(
    () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.selectedChoices);
        return raw ? (JSON.parse(raw) as Record<string, string>) : {};
      } catch {
        return {};
      }
    },
  );
  const [customQuestions, setCustomQuestions] = useState<LoveQuestionItem[]>(
    () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.customQuestions);
        return raw ? (JSON.parse(raw) as LoveQuestionItem[]) : [];
      } catch {
        return [];
      }
    },
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [draftQuestion, setDraftQuestion] = useState('');
  const [draftAnswer, setDraftAnswer] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.selectedChoices,
        JSON.stringify(selectedChoices),
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [selectedChoices]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.customQuestions,
        JSON.stringify(customQuestions),
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [customQuestions]);

  const allQuestions = useMemo(
    () => [...INITIAL_LOVE_QUESTIONS, ...customQuestions],
    [customQuestions],
  );

  const answeredCount = useMemo(
    () =>
      allQuestions.filter(
        (item) => Boolean(selectedChoices[item.id]) || Boolean(revealedIds[item.id]),
      ).length,
    [allQuestions, selectedChoices, revealedIds],
  );

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const nextValue = !prev[id];
      if (nextValue) {
        playSoftSelectTone(soundEnabled);
      }
      return {...prev, [id]: nextValue};
    });
  };

  const handleSelectChoice = (id: string, choice: string) => {
    setSelectedChoices((prev) => ({...prev, [id]: choice}));
    setRevealedIds((prev) => ({...prev, [id]: true}));
    playSoftSelectTone(soundEnabled);
  };

  const handleRevealAll = () => {
    const allOpen: Record<string, boolean> = {};
    allQuestions.forEach((item) => {
      allOpen[item.id] = true;
    });
    setRevealedIds(allOpen);
    playSoftSelectTone(soundEnabled);
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const q = draftQuestion.trim();
    const a = draftAnswer.trim();

    if (!q || !a) {
      setFormError('Please enter both a question and an answer.');
      return;
    }

    const indexNumber = String(allQuestions.length + 1).padStart(2, '0');
    const pool = [
      IMAGES.letter,
      IMAGES.candlelight,
      IMAGES.hands,
      IMAGES.lanterns,
      IMAGES.bouquet,
    ];
    const image = pool[customQuestions.length % pool.length];

    const entry: LoveQuestionItem = {
      id: `custom-${Date.now()}`,
      label: `${indexNumber} · Ours`,
      question: q,
      answer: a,
      choices: ['Forever yes', 'Always with you', 'Saved in my heart'],
      image,
      imageAlt: 'Romantic candlelight rose keepsake representing a personal love question',
      isCustom: true,
    };

    setCustomQuestions((prev) => [...prev, entry]);
    setRevealedIds((prev) => ({...prev, [entry.id]: true}));
    setDraftQuestion('');
    setDraftAnswer('');
    setFormError('');
    setShowAddForm(false);
    playSoftSelectTone(soundEnabled);
  };

  const handleDeleteCustom = (id: string) => {
    setCustomQuestions((prev) => prev.filter((item) => item.id !== id));
    setSelectedChoices((prev) => {
      const next = {...prev};
      delete next[id];
      return next;
    });
  };

  return (
    <section
      id="questions"
      aria-labelledby="qa-heading"
      className="relative z-20 mx-auto w-full max-w-[1140px] scroll-mt-20 px-4 py-20 sm:px-6 lg:px-10 lg:py-24"
    >
      {/* Editorial section header */}
      <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left">
        <div className="max-w-xl">
          <p className="mb-3 text-[13px] font-medium tracking-[0.04em] text-rose-200/85">
            Love Questions &amp; Answers
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums">
              {answeredCount} of {allQuestions.length} opened
            </span>
          </p>
          <h2
            id="qa-heading"
            className="text-balance font-[family-name:var(--font-display)] text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold tracking-tight text-white"
          >
            Questions From My Heart, With Every Answer
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-rose-100/85">
            Pick your own answer to each question below, then open the matching
            answer I wrote for you—or read every question and answer side by
            side.
          </p>
        </div>

        {/* Functional segmented mode toggle + add button */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:justify-end">
          <div
            role="tablist"
            aria-label="Question view mode"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#240915]/75 p-1 backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'interactive'}
              onClick={() => setViewMode('interactive')}
              className={`min-h-[38px] rounded-full px-4 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
                viewMode === 'interactive'
                  ? 'bg-[#fff6f7] text-[#7c1233]'
                  : 'text-rose-100/80 hover:text-white'
              }`}
            >
              Ask &amp; Answer
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'all-qa'}
              onClick={() => setViewMode('all-qa')}
              className={`min-h-[38px] rounded-full px-4 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
                viewMode === 'all-qa'
                  ? 'bg-[#fff6f7] text-[#7c1233]'
                  : 'text-rose-100/80 hover:text-white'
              }`}
            >
              All Q&amp;A Pairs
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowAddForm((prev) => !prev);
              setFormError('');
            }}
            className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-[13px] font-medium whitespace-nowrap text-white backdrop-blur-md transition-colors duration-200 hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            {showAddForm ? (
              <>
                <X className="h-4 w-4" />
                <span>Close Form</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                <span>Add Question</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Collapsible custom question & answer composer */}
      {showAddForm && (
        <form
          onSubmit={handleAddCustom}
          className="animate-card-reveal mt-8 rounded-[24px] border border-white/20 bg-[#2b0c1b]/82 p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-8"
        >
          <div className="mb-5">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
              Add a Question &amp; Answer
            </h3>
            <p className="mt-1 text-sm text-rose-100/80">
              Saved right in this browser so you can return to it anytime.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-[13px] font-medium text-rose-100/90">
                Your question
              </span>
              <input
                type="text"
                value={draftQuestion}
                onChange={(e) => {
                  setDraftQuestion(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="Where should we travel together first?"
                className="w-full rounded-xl border border-white/20 bg-[#1e0712]/70 px-4 py-3 text-[15px] text-white placeholder:text-rose-200/45 focus:border-rose-200/70 focus:ring-2 focus:ring-rose-200/30 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-[13px] font-medium text-rose-100/90">
                Your answer
              </span>
              <input
                type="text"
                value={draftAnswer}
                onChange={(e) => {
                  setDraftAnswer(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="Anywhere the sky is quiet and your hand is in mine."
                className="w-full rounded-xl border border-white/20 bg-[#1e0712]/70 px-4 py-3 text-[15px] text-white placeholder:text-rose-200/45 focus:border-rose-200/70 focus:ring-2 focus:ring-rose-200/30 focus:outline-none"
              />
            </label>
          </div>

          {formError && (
            <p role="alert" className="mt-3 text-sm text-rose-200">
              {formError}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setFormError('');
              }}
              className="min-h-[42px] rounded-full px-5 py-2 text-sm font-medium text-rose-100/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[42px] rounded-full bg-[#fff6f7] px-6 py-2 text-sm font-semibold text-[#8e1439] transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Save Question
            </button>
          </div>
        </form>
      )}

      {/* Mode 1: Interactive Question Cards with photos & selectable answers */}
      {viewMode === 'interactive' ? (
        <>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
            {allQuestions.map((item) => {
              const isRevealed = Boolean(revealedIds[item.id]);
              const chosen = selectedChoices[item.id];
              const imgFailed = Boolean(failedImages[item.id]);

              return (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-[24px] border border-white/15 bg-[#2c0c1c]/70 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-colors duration-200 hover:border-white/25"
                >
                  {/* Romantic photo frame paired to the question */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {!imgFailed ? (
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#641232] via-[#3c0b20] to-[#1e0612]">
                        <Heart
                          className="h-10 w-10 text-rose-200/60"
                          strokeWidth={1.3}
                        />
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#2c0c1c] via-[#2c0c1c]/25 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 pb-3">
                      <span className="text-[12.5px] font-medium tracking-[0.04em] text-rose-100/90">
                        {item.label}
                      </span>
                      {item.isCustom && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustom(item.id)}
                          aria-label={`Delete question: ${item.question}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1f0713]/70 text-rose-100/80 transition-colors hover:bg-[#be1847] hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Question body */}
                  <div className="flex flex-1 flex-col p-6 pt-4 sm:p-7 sm:pt-4">
                    <h3 className="text-balance font-[family-name:var(--font-display)] text-[22px] leading-[1.28] font-semibold text-white">
                      {item.question}
                    </h3>

                    {/* Selectable answer options for her */}
                    <div className="mt-5 space-y-2.5">
                      {item.choices.map((choice) => {
                        const isSelected = chosen === choice;
                        return (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => handleSelectChoice(item.id, choice)}
                            aria-pressed={isSelected}
                            className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-[14.5px] transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
                              isSelected
                                ? 'border-rose-200/70 bg-[#fff6f7]/14 font-medium text-white'
                                : 'border-white/12 bg-white/[0.03] text-rose-100/85 hover:border-white/30 hover:bg-white/[0.08] hover:text-white'
                            }`}
                          >
                            <span>{choice}</span>
                            {isSelected && (
                              <Check
                                className="h-4 w-4 shrink-0 text-rose-200"
                                strokeWidth={2.2}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Matching heartfelt answer toggle & reveal */}
                    <div className="mt-auto pt-5">
                      <button
                        type="button"
                        onClick={() => toggleReveal(item.id)}
                        aria-expanded={isRevealed}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-[13.5px] font-medium whitespace-nowrap text-rose-200 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                      >
                        <span>
                          {isRevealed ? 'Hide My Answer' : 'See My Answer'}
                        </span>
                        {isRevealed ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>

                      {isRevealed && (
                        <div className="animate-card-reveal mt-3 border-t border-white/12 pt-4">
                          {chosen && (
                            <p className="mb-2 text-[12.5px] text-rose-200/75">
                              Your choice: {chosen}
                            </p>
                          )}
                          <p className="font-[family-name:var(--font-display)] text-[16.5px] leading-relaxed italic text-rose-50/95">
                            “{item.answer}”
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={handleRevealAll}
              className="min-h-[44px] rounded-full border border-white/20 bg-white/5 px-6 py-2 text-sm font-medium whitespace-nowrap text-rose-100/90 backdrop-blur-md transition-colors hover:bg-white/15 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Reveal All Answers
            </button>
          </div>
        </>
      ) : (
        /* Mode 2: Clean editorial list showing every Question paired with its Answer */
        <div className="mt-10 overflow-hidden rounded-[24px] border border-white/15 bg-[#2c0c1c]/70 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.6)] backdrop-blur-xl">
          <ul className="divide-y divide-white/12">
            {allQuestions.map((item) => {
              const chosen = selectedChoices[item.id];
              const imgFailed = Boolean(failedImages[item.id]);

              return (
                <li
                  key={item.id}
                  className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 md:grid-cols-[180px_1fr]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                    {!imgFailed ? (
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#641232] to-[#1e0612]">
                        <Heart className="h-7 w-7 text-rose-200/60" />
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-[12.5px] font-medium tracking-[0.04em] text-rose-200/80">
                        {item.label}
                        {chosen && (
                          <>
                            <span className="mx-2" aria-hidden="true">
                              ·
                            </span>
                            <span>You picked: {chosen}</span>
                          </>
                        )}
                      </p>
                      {item.isCustom && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustom(item.id)}
                          aria-label={`Delete question: ${item.question}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-rose-200/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-[22px] leading-snug font-semibold text-white">
                      {item.question}
                    </h3>
                    <p className="mt-3 max-w-[65ch] text-[15.5px] leading-relaxed text-rose-100/90">
                      <span className="font-medium text-rose-200">Answer: </span>
                      {item.answer}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
