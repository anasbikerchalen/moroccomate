import { Button, Separator } from 'react-aria-components';
import {
  ArrowsCounterClockwise,
  ArrowRight,
  SlidersHorizontal,
  X,
} from '@phosphor-icons/react';

interface QuizPromptBlockProps {
  variant: 'authority' | 'compact';
  title: string;
  body: string;
  ctaLabel: string;
  onStartQuiz: () => void;
  /** Optional secondary action (e.g., reset filters/profile) */
  secondaryLabel?: string;
  onSecondaryAction?: () => void;
  /** Optional dismiss handler for compact top variant */
  dismissLabel?: string;
  onDismiss?: () => void;
  /** Optional city/context kicker shown as quiet unboxed text */
  contextLabel?: string;
}

/**
 * Editorial quiz callout built with React Aria Components and Phosphor Icons.
 * Gives the results page a clear, high-contrast way to launch or retake the quiz
 * without generic rounded card styling.
 */
export function QuizPromptBlock({
  variant,
  title,
  body,
  ctaLabel,
  onStartQuiz,
  secondaryLabel,
  onSecondaryAction,
  dismissLabel,
  onDismiss,
  contextLabel,
}: QuizPromptBlockProps) {
  if (variant === 'compact') {
    return (
      <section
        aria-label={title}
        className="relative bg-[#FAF7F2] border border-[#1F241D]/20 border-t-2 border-t-[#1F241D] rounded-sm px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-5"
      >
        <div className="flex items-start gap-3 min-w-0 pe-8 sm:pe-0">
          <div
            aria-hidden="true"
            className="w-9 h-9 rounded-sm bg-[#1F241D] text-[#F5EFE6] flex items-center justify-center shrink-0 mt-0.5"
          >
            <SlidersHorizontal className="w-4.5 h-4.5" weight="duotone" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-[15px] sm:text-base font-semibold text-[#1F241D] leading-snug tracking-tight">
              {title}
            </h2>
            <p className="font-sans text-xs text-[#4C453C] leading-relaxed mt-0.5 max-w-[54ch]">
              {body}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 sm:ms-auto">
          <Button
            onPress={onStartQuiz}
            className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-sm bg-[#1F241D] text-[#FAF7F2] data-[hovered]:bg-[#323A2E] data-[pressed]:scale-[0.98] data-[focus-visible]:outline-none data-[focus-visible]:ring-2 data-[focus-visible]:ring-[#C9A84C] data-[focus-visible]:ring-offset-2 font-sans text-xs font-semibold tracking-wide transition-[background-color,transform] duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0 rtl:rotate-180" weight="bold" />
          </Button>

          {onDismiss && (
            <Button
              onPress={onDismiss}
              aria-label={dismissLabel || 'Close'}
              className="absolute top-2.5 end-2.5 sm:static min-h-[36px] min-w-[36px] sm:min-h-[40px] sm:min-w-[36px] rounded-sm text-[#615B52] data-[hovered]:text-[#1F241D] data-[hovered]:bg-[#EAE1D3] data-[pressed]:scale-95 data-[focus-visible]:outline-none data-[focus-visible]:ring-2 data-[focus-visible]:ring-[#1F241D] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" weight="bold" />
            </Button>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label={title}
      className="mt-10 bg-[#1F241D] text-[#FAF7F2] border-t-2 border-t-[#C9A84C] rounded-sm px-6 py-7 sm:px-8 sm:py-8 shadow-[0_14px_30px_-14px_rgba(31,36,29,0.45)]"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4 min-w-0">
          <div
            aria-hidden="true"
            className="hidden sm:flex w-11 h-11 rounded-sm bg-[#2D342A] border border-[#C9A84C]/35 text-[#E8CF87] items-center justify-center shrink-0 mt-0.5"
          >
            <ArrowsCounterClockwise className="w-5 h-5" weight="bold" />
          </div>
          <div className="min-w-0 space-y-1.5">
            {contextLabel && (
              <p className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E8CF87]">
                {contextLabel}
              </p>
            )}
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#FAF7F2] leading-tight tracking-tight">
              {title}
            </h2>
            <p className="font-sans text-sm text-[#D6CEC2] leading-relaxed max-w-[52ch]">
              {body}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-stretch sm:items-center md:items-stretch lg:items-center gap-3 shrink-0">
          <Button
            onPress={onStartQuiz}
            className="min-h-[46px] px-6 py-2.5 rounded-sm bg-[#F5EFE6] text-[#1F241D] data-[hovered]:bg-white data-[pressed]:scale-[0.98] data-[focus-visible]:outline-none data-[focus-visible]:ring-2 data-[focus-visible]:ring-[#E8CF87] data-[focus-visible]:ring-offset-2 data-[focus-visible]:ring-offset-[#1F241D] font-sans text-sm font-bold tracking-tight transition-[background-color,transform] duration-150 inline-flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer"
          >
            <ArrowsCounterClockwise className="w-4 h-4 shrink-0" weight="bold" />
            <span>{ctaLabel}</span>
            <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" weight="bold" />
          </Button>

          {secondaryLabel && onSecondaryAction && (
            <>
              <Separator
                orientation="vertical"
                className="hidden lg:block w-px h-6 bg-[#FAF7F2]/20"
              />
              <Button
                onPress={onSecondaryAction}
                className="min-h-[44px] px-4 py-2 rounded-sm border border-[#FAF7F2]/25 text-[#EFE7DA] data-[hovered]:border-[#FAF7F2]/60 data-[hovered]:text-white data-[hovered]:bg-[#FAF7F2]/5 data-[pressed]:scale-[0.98] data-[focus-visible]:outline-none data-[focus-visible]:ring-2 data-[focus-visible]:ring-[#E8CF87] font-sans text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer inline-flex items-center justify-center"
              >
                {secondaryLabel}
              </Button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
