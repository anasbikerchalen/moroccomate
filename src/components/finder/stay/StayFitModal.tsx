import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Compass } from 'lucide-react';
import type { StayFitAlternative, StayFitEvaluation } from '../../../types/stayFit';
import {
  chunkQuestionsIntoScreens,
  getQuestionsForSelection,
} from '../../../data/stayFitQuestions';
import { getStayFitUiCopy } from '../../../data/stayFitI18n';
import { useStayFitStore } from '../../../state/stayFitStore';
import { LANG_META, type AppLanguage } from '../../../utils/localeRouting';
import { StayFitBubbleStep } from './StayFitBubbleStep';
import { StayFitQuizStep } from './StayFitQuizStep';
import { StayFitResultStep } from './StayFitResultStep';
import { trackEvent } from '../../../utils/analytics';

export type StayFitModalStep = 1 | 2 | 3;

interface StayFitModalProps {
  isOpen: boolean;
  initialStep?: StayFitModalStep;
  onClose: () => void;
  lang: AppLanguage;
  stayName: string;
  cityLabel: string;
  contactWhatsapp?: string;
  evaluation: StayFitEvaluation | null;
  onNavigateAlternative: (alt: StayFitAlternative) => void;
}

export const StayFitModal: React.FC<StayFitModalProps> = ({
  isOpen,
  initialStep = 1,
  onClose,
  lang,
  stayName,
  cityLabel,
  contactWhatsapp,
  evaluation,
  onNavigateAlternative,
}) => {
  const copy = useMemo(() => getStayFitUiCopy(lang), [lang]);
  const dir = LANG_META[lang]?.dir || 'ltr';

  const {
    selectedBubbles,
    quickCheckMode,
    answers,
    toggleBubble,
    setQuickCheckMode,
    setAnswerOption,
    toggleSkipQuestion,
    toggleMustHave,
    markCompleted,
    resetQuiz,
  } = useStayFitStore();

  const [step, setStep] = useState<StayFitModalStep>(initialStep);
  const [screenIndex, setScreenIndex] = useState(0);

  // Sync step when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep(initialStep);
      setScreenIndex(0);
      trackEvent('stay_fit_open', {
        city: cityLabel,
        stay_name: stayName,
        initial_step: initialStep,
      });
    }
  }, [isOpen, initialStep, cityLabel, stayName]);

  // Body scroll lock & Escape handler
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const activeQuestions = useMemo(
    () => getQuestionsForSelection(selectedBubbles, quickCheckMode),
    [selectedBubbles, quickCheckMode]
  );

  const screens = useMemo(
    () => chunkQuestionsIntoScreens(activeQuestions, quickCheckMode ? 5 : 4),
    [activeQuestions, quickCheckMode]
  );

  const handleStartQuickCheck = () => {
    setQuickCheckMode(true);
    setScreenIndex(0);
    setStep(2);
  };

  const handleContinueFromBubbles = () => {
    setQuickCheckMode(false);
    setScreenIndex(0);
    setStep(2);
  };

  const handleFinishQuiz = () => {
    markCompleted();
    setStep(3);
    trackEvent('stay_fit_complete', {
      city: cityLabel,
      stay_name: stayName,
      quick_mode: quickCheckMode,
      bubbles_count: selectedBubbles.length,
      answered_count: Object.keys(answers).length,
    });
  };

  const handleStartOver = () => {
    resetQuiz();
    setScreenIndex(0);
    setStep(1);
  };

  const handleEditAnswers = () => {
    if (!quickCheckMode && selectedBubbles.length === 0) {
      setQuickCheckMode(true);
    }
    setScreenIndex(0);
    setStep(2);
  };

  const canJumpToStep2 = quickCheckMode || selectedBubbles.length > 0;
  const canJumpToStep3 = Boolean(evaluation && evaluation.answeredCount > 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          dir={dir}
          className="fixed inset-0 z-50 flex items-center justify-center sm:p-5 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={copy.modal.headerTitle}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#142333]/70 backdrop-blur-sm"
          />

          {/* Full-screen on mobile / 88% centered theater window on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full flex-col overflow-hidden bg-[#FAF7F2] text-[#1C1510] shadow-2xl sm:h-[88vh] sm:max-h-[860px] sm:w-[88vw] sm:max-w-[1140px] sm:rounded-3xl sm:border sm:border-[#C9A84C]/40"
          >
            {/* Rich Atlas-Navy Persistent Header + Step Switcher */}
            <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[#C9A84C]/30 bg-gradient-to-r from-[#142333] via-[#173042] to-[#1D3B50] px-5 sm:px-7 py-4 text-white">
              <div className="min-w-0 flex items-center gap-3.5">
                <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C9A84C]/15 border border-[#C9A84C]/40 text-[#F5D782]">
                  <Compass className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#D6C8B0]">
                    <span className="text-[#F5D782]">{copy.modal.stepLabel(step, 3)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate text-white/85">{stayName}</span>
                  </div>
                  <h2 className="truncate font-display text-lg sm:text-xl font-bold text-white">
                    {copy.modal.headerTitle}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {/* Interactive 3-Step Track on md+ */}
                <div className="hidden md:flex items-center gap-1.5 rounded-xl bg-white/10 p-1 border border-white/10">
                  {([1, 2, 3] as StayFitModalStep[]).map((s) => {
                    const enabled =
                      s === 1 || (s === 2 && canJumpToStep2) || (s === 3 && canJumpToStep3);
                    const active = step === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        disabled={!enabled}
                        onClick={() => {
                          if (!enabled) return;
                          if (s === 2) setScreenIndex(0);
                          setStep(s);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold tabular-nums transition-colors ${
                          active
                            ? 'bg-[#C85A32] text-white shadow-xs'
                            : enabled
                              ? 'text-white/85 hover:bg-white/10 cursor-pointer'
                              : 'text-white/35 cursor-not-allowed'
                        }`}
                      >
                        {s}/3
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={copy.modal.closeLabel}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </header>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-7 pt-6 pb-0">
              {step === 1 && (
                <StayFitBubbleStep
                  lang={lang}
                  copy={copy}
                  selectedBubbles={selectedBubbles}
                  onToggleBubble={toggleBubble}
                  onStartQuickCheck={handleStartQuickCheck}
                  onContinue={handleContinueFromBubbles}
                />
              )}

              {step === 2 && (
                <StayFitQuizStep
                  lang={lang}
                  copy={copy}
                  screens={screens}
                  screenIndex={Math.min(screenIndex, Math.max(0, screens.length - 1))}
                  answers={answers}
                  onSelectOption={setAnswerOption}
                  onToggleSkip={toggleSkipQuestion}
                  onToggleMustHave={toggleMustHave}
                  onBackToTopics={() => setStep(1)}
                  onPrevScreen={() => setScreenIndex((i) => Math.max(0, i - 1))}
                  onNextScreen={() =>
                    setScreenIndex((i) => Math.min(screens.length - 1, i + 1))
                  }
                  onFinish={handleFinishQuiz}
                />
              )}

              {step === 3 && evaluation && (
                <StayFitResultStep
                  lang={lang}
                  copy={copy}
                  evaluation={evaluation}
                  cityLabel={cityLabel}
                  contactWhatsapp={contactWhatsapp}
                  onEditAnswers={handleEditAnswers}
                  onStartOver={handleStartOver}
                  onNavigateAlternative={(alt) => {
                    onClose();
                    onNavigateAlternative(alt);
                  }}
                />
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
