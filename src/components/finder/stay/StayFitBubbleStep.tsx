import React, { useState } from 'react';
import { Check, Zap, ArrowRight } from 'lucide-react';
import type { StayFitBubbleId } from '../../../types/stayFit';
import {
  STAY_FIT_BUBBLES,
  getQuestionsForSelection,
} from '../../../data/stayFitQuestions';
import {
  localizeStayFitBubble,
  type StayFitUiCopy,
} from '../../../data/stayFitI18n';
import type { AppLanguage } from '../../../utils/localeRouting';
import { STAY_FIT_BUBBLE_IMAGES } from './stayFitImages';

interface StayFitBubbleStepProps {
  lang: AppLanguage;
  copy: StayFitUiCopy;
  selectedBubbles: StayFitBubbleId[];
  onToggleBubble: (id: StayFitBubbleId) => void;
  onStartQuickCheck: () => void;
  onContinue: () => void;
}

export const StayFitBubbleStep: React.FC<StayFitBubbleStepProps> = ({
  lang,
  copy,
  selectedBubbles,
  onToggleBubble,
  onStartQuickCheck,
  onContinue,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const plannedQuestions = getQuestionsForSelection(selectedBubbles, false);
  const canContinue = selectedBubbles.length > 0 && plannedQuestions.length > 0;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1510] text-balance">
          {copy.step1.title}
        </h3>
        <p className="mt-1.5 text-sm text-[#524639]">
          {copy.step1.subtitle}
        </p>
      </div>

      {/* 1-Tap Quick Full Check Preset */}
      <button
        type="button"
        onClick={onStartQuickCheck}
        className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-[#C9A84C]/60 bg-white p-4 sm:p-5 text-start shadow-xs transition-all hover:border-[#C85A32] hover:bg-[#FDFBF7]"
      >
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C85A32]/10 text-[#C85A32]">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-bold text-[#1C1510]">
                {copy.step1.quickCheckTitle}
              </span>
              <span className="text-xs font-semibold text-[#C85A32]">
                · {copy.step1.quickCheckBadge}
              </span>
            </div>
            <p className="mt-0.5 text-xs sm:text-sm text-[#524639]">
              {copy.step1.quickCheckSubtitle}
            </p>
          </div>
        </div>
        <ArrowRight className="h-5 w-5 shrink-0 text-[#736453] transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
      </button>

      {/* Section divider */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-[#e6dccb]" />
        <span className="text-xs font-semibold uppercase tracking-wider text-[#736453]">
          {copy.step1.orPickTopics}
        </span>
        <div className="h-px flex-1 bg-[#e6dccb]" />
      </div>

      {/* Circle-Image + Label Bubble Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {STAY_FIT_BUBBLES.map((rawBubble) => {
          const bubble = localizeStayFitBubble(rawBubble, lang);
          const selected = selectedBubbles.includes(bubble.id);
          const imgSrc = STAY_FIT_BUBBLE_IMAGES[bubble.imageKey];
          const imgBroken = failedImages[bubble.id];

          return (
            <button
              key={bubble.id}
              type="button"
              onClick={() => onToggleBubble(bubble.id)}
              aria-pressed={selected}
              className={`group flex min-h-[140px] flex-col items-center rounded-2xl border p-3.5 text-center transition-all ${
                selected
                  ? 'border-[#C85A32] bg-white shadow-sm ring-1 ring-[#C85A32]/30'
                  : 'border-[#e6dccb] bg-[#FDFBF7] hover:border-[#C9A84C] hover:bg-white'
              }`}
            >
              <div className="relative mb-2.5">
                {!imgBroken && imgSrc ? (
                  <img
                    src={imgSrc}
                    alt={bubble.shortLabel}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [bubble.id]: true }))
                    }
                    className={`h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-full object-cover transition-transform duration-200 ${
                      selected
                        ? 'ring-2 ring-[#C85A32] ring-offset-2 scale-[1.03]'
                        : 'ring-1 ring-[#dfd3be] group-hover:scale-[1.03]'
                    }`}
                  />
                ) : (
                  <div
                    className="flex h-16 w-16 sm:h-[72px] sm:w-[72px] items-center justify-center rounded-full border border-[#dfd3be] bg-[#FAF7F2] text-sm font-bold text-[#1C1510]"
                  >
                    {bubble.shortLabel.slice(0, 2).toUpperCase()}
                  </div>
                )}

                {selected && (
                  <span
                    className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#C85A32] text-white shadow-xs"
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                )}
              </div>

              <span className="text-xs sm:text-sm font-bold leading-snug text-[#1C1510]">
                {bubble.title}
              </span>
              <span className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#736453]">
                {bubble.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom Sticky Action Footer */}
      <div className="sticky bottom-0 -mx-5 sm:-mx-7 mt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-[#e6dccb] bg-[#FAF7F2]/95 px-5 sm:px-7 py-4 backdrop-blur-md">
        <span className="text-xs sm:text-sm font-medium text-[#524639]">
          {copy.step1.selectedCount(selectedBubbles.length)}
        </span>

        <button
          type="button"
          disabled={!canContinue}
          onClick={onContinue}
          className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
            canContinue
              ? 'bg-[#C85A32] text-white shadow-xs hover:bg-[#b04b26]'
              : 'cursor-not-allowed bg-[#e5ddd0] text-[#8c7e6d]'
          }`}
        >
          {canContinue
            ? copy.step1.continueBtn(plannedQuestions.length)
            : copy.step1.selectAtLeastOne}
          {canContinue && <ArrowRight className="h-4 w-4 rtl:rotate-180" />}
        </button>
      </div>
    </div>
  );
};
