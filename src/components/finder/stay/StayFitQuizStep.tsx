import React from 'react';
import { ArrowLeft, ArrowRight, Check, ShieldAlert, SkipForward } from 'lucide-react';
import type { StayFitAnswerMap, StayFitQuestion } from '../../../types/stayFit';
import {
  BUBBLE_BY_ID,
} from '../../../data/stayFitQuestions';
import {
  localizeStayFitBubble,
  localizeStayFitQuestion,
  type StayFitUiCopy,
} from '../../../data/stayFitI18n';
import type { AppLanguage } from '../../../utils/localeRouting';

interface StayFitQuizStepProps {
  lang: AppLanguage;
  copy: StayFitUiCopy;
  screens: StayFitQuestion[][];
  screenIndex: number;
  answers: StayFitAnswerMap;
  onSelectOption: (
    questionId: string,
    optionId: string,
    opts?: { multiSelect?: boolean; exclusive?: boolean }
  ) => void;
  onToggleSkip: (questionId: string) => void;
  onToggleMustHave: (questionId: string) => void;
  onBackToTopics: () => void;
  onPrevScreen: () => void;
  onNextScreen: () => void;
  onFinish: () => void;
}

export const StayFitQuizStep: React.FC<StayFitQuizStepProps> = ({
  lang,
  copy,
  screens,
  screenIndex,
  answers,
  onSelectOption,
  onToggleSkip,
  onToggleMustHave,
  onBackToTopics,
  onPrevScreen,
  onNextScreen,
  onFinish,
}) => {
  const totalScreens = screens.length;
  const currentQuestions = screens[screenIndex] || [];
  const allQuestions = screens.flat();
  const answeredCount = allQuestions.filter((q) => {
    const a = answers[q.id];
    return a && (a.skipped || a.selectedOptionIds.length > 0);
  }).length;

  const progressPct = totalScreens > 0 ? ((screenIndex + 1) / totalScreens) * 100 : 100;
  const isLastScreen = screenIndex >= totalScreens - 1;

  return (
    <div className="flex flex-col gap-6">
      {/* Progress Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs font-semibold text-[#736453]">
          <span>{copy.step2.screenProgress(screenIndex + 1, Math.max(1, totalScreens))}</span>
          <span className="tabular-nums">
            {copy.step2.answeredCounter(answeredCount, allQuestions.length)}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#EAE1D3]">
          <div
            className="h-full rounded-full bg-[#C85A32] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* 3 to 5 Questions On Same Screen */}
      <div className="space-y-5">
        {currentQuestions.map((rawQ, idx) => {
          const q = localizeStayFitQuestion(rawQ, lang);
          const rawBubble = BUBBLE_BY_ID[q.bubbleId];
          const bubbleLabel = rawBubble
            ? localizeStayFitBubble(rawBubble, lang).shortLabel
            : '';
          const ans = answers[q.id];
          const isSkipped = Boolean(ans?.skipped);
          const isMustHave = Boolean(ans?.mustHave);
          const selectedIds = ans?.selectedOptionIds || [];

          const globalIndex =
            screens.slice(0, screenIndex).reduce((acc, s) => acc + s.length, 0) +
            idx +
            1;

          return (
            <section
              key={q.id}
              className={`rounded-2xl border p-4 sm:p-5 transition-colors ${
                isSkipped
                  ? 'border-[#e8dfcf] bg-[#FAF7F2]/60 opacity-80'
                  : 'border-[#e2d7c3] bg-white shadow-xs'
              }`}
            >
              {/* Question Header + Quick Controls */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#736453]">
                    <span className="tabular-nums font-bold text-[#C85A32]">
                      {String(globalIndex).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{bubbleLabel}</span>
                    {q.multiSelect && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{copy.step2.multiSelectHint}</span>
                      </>
                    )}
                  </div>

                  <h4 className="mt-1 text-base sm:text-lg font-bold leading-snug text-[#1C1510]">
                    {q.question}
                  </h4>

                  {q.helperText && (
                    <p className="mt-1 text-xs text-[#736453]">{q.helperText}</p>
                  )}
                </div>

                {/* Must-Have & Skip Controls */}
                <div className="flex items-center gap-2 shrink-0">
                  {q.allowMustHave && !isSkipped && (
                    <button
                      type="button"
                      onClick={() => onToggleMustHave(q.id)}
                      aria-pressed={isMustHave}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        isMustHave
                          ? 'border-[#9F1239] bg-rose-50 text-[#9F1239]'
                          : 'border-[#dfd3be] bg-[#FDFBF7] text-[#524639] hover:border-[#b9a788]'
                      }`}
                    >
                      <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                      {isMustHave ? copy.step2.mustHaveActive : copy.step2.mustHaveLabel}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleSkip(q.id)}
                    aria-pressed={isSkipped}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      isSkipped
                        ? 'border-[#1C1510] bg-[#1C1510] text-white'
                        : 'border-[#dfd3be] bg-[#FDFBF7] text-[#524639] hover:border-[#b9a788]'
                    }`}
                  >
                    <SkipForward className="h-3.5 w-3.5 shrink-0" />
                    {isSkipped ? copy.step2.skippedLabel : copy.step2.skipLabel}
                  </button>
                </div>
              </div>

              {/* Options Grid */}
              <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {q.options.map((opt) => {
                  const isSelected = !isSkipped && selectedIds.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onSelectOption(q.id, opt.id, {
                          multiSelect: q.multiSelect,
                          exclusive: opt.exclusive,
                        })
                      }
                      aria-pressed={isSelected}
                      className={`flex min-h-[46px] items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-start transition-all ${
                        isSelected
                          ? 'border-[#C85A32] bg-[#C85A32]/[0.07] text-[#1C1510] ring-1 ring-[#C85A32]/30'
                          : 'border-[#e6dccb] bg-[#FDFBF7] text-[#2d251d] hover:border-[#C9A84C] hover:bg-white'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block text-sm font-semibold leading-snug">
                          {opt.label}
                        </span>
                        {opt.sub && (
                          <span className="mt-0.5 block text-xs leading-snug text-[#736453]">
                            {opt.sub}
                          </span>
                        )}
                      </div>

                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isSelected
                            ? 'border-[#C85A32] bg-[#C85A32] text-white'
                            : 'border-[#cbbba0] bg-white'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="h-3 w-3 stroke-[2.5]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Sticky Footer Nav */}
      <div className="sticky bottom-0 -mx-5 sm:-mx-7 mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#e6dccb] bg-[#FAF7F2]/95 px-5 sm:px-7 py-4 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={screenIndex === 0 ? onBackToTopics : onPrevScreen}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#d8cbb4] bg-white px-4 py-2 text-sm font-semibold text-[#1C1510] transition-colors hover:bg-[#FAF7F2] whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            {screenIndex === 0 ? copy.step2.backToTopics : copy.step2.prevScreen}
          </button>

          {screenIndex > 0 && (
            <button
              type="button"
              onClick={onBackToTopics}
              className="hidden sm:inline-flex min-h-[44px] items-center px-3 py-2 text-xs font-semibold text-[#736453] underline-offset-4 hover:text-[#1C1510] hover:underline whitespace-nowrap"
            >
              {copy.step2.backToTopics}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={isLastScreen ? onFinish : onNextScreen}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#C85A32] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#b04b26] whitespace-nowrap"
        >
          {isLastScreen ? copy.step2.seeResults : copy.step2.nextScreen}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
};
