import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  SlidersHorizontal,
  Zap,
  Compass,
  Minimize2,
} from 'lucide-react';
import type { StayFitBubbleId, StayFitEvaluation } from '../../../types/stayFit';
import { STAY_FIT_BUBBLES } from '../../../data/stayFitQuestions';
import {
  getVerdictCopy,
  localizeStayFitBubble,
  type StayFitUiCopy,
} from '../../../data/stayFitI18n';
import type { AppLanguage } from '../../../utils/localeRouting';
import { STAY_FIT_BUBBLE_IMAGES } from './stayFitImages';
import { KidCamelGuide } from './KidCamelGuide';

interface StayFitTriggerCardProps {
  stayName: string;
  lang: AppLanguage;
  copy: StayFitUiCopy;
  hasProfile: boolean;
  evaluation: StayFitEvaluation | null;
  onStartQuiz: () => void;
  onStartQuickCheck: () => void;
  onQuickTopicClick: (bubbleId: StayFitBubbleId) => void;
  onOpenResults: () => void;
  onEditPriorities: () => void;
}

const HERO_PREVIEW_BUBBLE_IDS: StayFitBubbleId[] = [
  'budget',
  'location',
  'rooms',
  'facilities',
  'morocco_locals',
];

function getScoreTone(evaluation: StayFitEvaluation): {
  ringStroke: string;
  badgeText: string;
} {
  if (evaluation.verdictTier === 'excellent') {
    return { ringStroke: '#4ADE80', badgeText: 'text-emerald-300' };
  }
  if (evaluation.verdictTier === 'good') {
    return { ringStroke: '#86EFAC', badgeText: 'text-emerald-200' };
  }
  if (evaluation.verdictTier === 'mixed') {
    return { ringStroke: '#FBBF24', badgeText: 'text-amber-300' };
  }
  if (evaluation.verdictTier === 'mismatch') {
    return { ringStroke: '#FB7185', badgeText: 'text-rose-300' };
  }
  return { ringStroke: '#CBD5E1', badgeText: 'text-stone-300' };
}

export const StayFitTriggerCard: React.FC<StayFitTriggerCardProps> = ({
  stayName,
  lang,
  copy,
  hasProfile,
  evaluation,
  onStartQuiz,
  onStartQuickCheck,
  onQuickTopicClick,
  onOpenResults,
  onEditPriorities,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const isCompleted = Boolean(hasProfile && evaluation && evaluation.answeredCount > 0);

  if (isCompleted && evaluation) {
    const tone = getScoreTone(evaluation);
    const verdict = getVerdictCopy(evaluation.verdictTier, lang);
    const radius = 25;
    const circumference = 2 * Math.PI * radius;
    const strokeOffset =
      circumference - (Math.max(0, Math.min(100, evaluation.matchPercent)) / 100) * circumference;

    return (
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
        <KidCamelGuide
          message={
            evaluation.confirmedCount > 0
              ? copy.trigger.camelBubbleDone(evaluation.matchPercent)
              : copy.trigger.camelBubbleDefault
          }
          onClick={onOpenResults}
          ariaLabel={copy.trigger.ctaViewBreakdown}
        />

        <section
          aria-label={copy.trigger.eyebrow}
          className="relative flex-1 min-w-0 overflow-hidden rounded-2xl border border-[#C9A84C]/55 bg-gradient-to-br from-[#142333] via-[#173042] to-[#1D3E54] p-4 sm:p-5 text-white shadow-[0_14px_34px_-12px_rgba(20,35,51,0.55)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-[#C9A84C]/15"
          />

          <div className="relative z-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
                  <circle
                    cx="32"
                    cy="32"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="5"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r={radius}
                    fill="none"
                    stroke={tone.ringStroke}
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeOffset}
                  />
                </svg>
                <span className={`absolute text-sm font-extrabold tabular-nums ${tone.badgeText}`}>
                  {evaluation.confirmedCount > 0 ? `${evaluation.matchPercent}%` : '—'}
                </span>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-bold uppercase tracking-wider text-[#F5D782]">
                  <span>{copy.trigger.eyebrow}</span>
                  <span aria-hidden="true">·</span>
                  <span className={tone.badgeText}>{verdict.label}</span>
                </div>

                <h2 className="mt-0.5 font-display text-lg sm:text-xl font-bold text-white leading-snug">
                  {evaluation.confirmedCount > 0
                    ? copy.trigger.badgeMatch(evaluation.matchPercent)
                    : verdict.label}
                </h2>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/85">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
                    {evaluation.greenLights.length} {copy.step3.greenLightsTitle}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-300 shrink-0" />
                    {evaluation.watchOuts.length} {copy.step3.watchOutsTitle}
                  </span>
                  {evaluation.betterAlternatives.some((a) => a.deltaPercent > 0) && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#F5D782]">
                        {copy.trigger.previewBetterFound(
                          evaluation.betterAlternatives.filter((a) => a.deltaPercent > 0).length
                        )}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onEditPriorities}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs sm:text-sm font-bold text-white transition-colors hover:bg-white/20 cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                {copy.trigger.ctaEditAnswers}
              </button>

              <button
                type="button"
                onClick={onOpenResults}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#C85A32] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#b54e28] cursor-pointer whitespace-nowrap"
              >
                {copy.trigger.ctaViewBreakdown}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
      <KidCamelGuide
        message={copy.trigger.camelBubbleDefault}
        onClick={onStartQuiz}
        ariaLabel={copy.trigger.ctaStart}
      />

      <section
        aria-label={copy.trigger.eyebrow}
        className="relative flex-1 min-w-0 overflow-hidden rounded-2xl border border-[#C9A84C]/55 bg-gradient-to-br from-[#142333] via-[#173042] to-[#1D3E54] p-4 sm:p-5 lg:px-6 lg:py-5 text-white shadow-[0_16px_38px_-14px_rgba(20,35,51,0.58)]"
      >
        {/* Subtle Compass Arc Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-[#C9A84C]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 rounded-full border border-[#C9A84C]/20"
        />

        <div className="relative z-10 space-y-4">
          {/* Top Row: Headline + Copy on Left, Clean Dual Launch Buttons on Right */}
          <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#F5D782]">
                <Compass className="h-3.5 w-3.5 shrink-0" />
                <span>{copy.trigger.eyebrow}</span>
              </div>
              <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-white text-balance">
                {copy.trigger.title}
              </h2>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#E3DACB] max-w-2xl">
                {copy.trigger.subtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#C85A32] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#b54e28] cursor-pointer active:scale-98 whitespace-nowrap"
              >
                <span>{copy.trigger.ctaStart}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>

              <button
                type="button"
                onClick={onStartQuickCheck}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#C9A84C]/55 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition-all hover:bg-white/20 cursor-pointer active:scale-98 whitespace-nowrap"
              >
                <Zap className="h-4 w-4 text-[#F5D782]" />
                <span>{copy.trigger.ctaQuick}</span>
              </button>
            </div>
          </div>

          {/* Bottom Row: Interactive Priority Launchpad Circles on One Clean Bar */}
          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-white/10">
            {HERO_PREVIEW_BUBBLE_IDS.map((id) => {
              const raw = STAY_FIT_BUBBLES.find((b) => b.id === id);
              if (!raw) return null;
              const bubble = localizeStayFitBubble(raw, lang);
              const imgSrc = STAY_FIT_BUBBLE_IMAGES[bubble.imageKey];
              const broken = failedImages[id];

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onQuickTopicClick(id)}
                  title={bubble.title}
                  className="group inline-flex min-h-[38px] items-center gap-2 rounded-full border border-white/20 bg-white/10 pe-3 ps-1.5 py-1 text-xs font-semibold text-white transition-all hover:border-[#F5D782] hover:bg-white/20 cursor-pointer active:scale-97"
                >
                  {!broken && imgSrc ? (
                    <img
                      src={imgSrc}
                      alt={bubble.shortLabel}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [id]: true }))
                      }
                      className="h-7 w-7 rounded-full object-cover ring-1 ring-[#C9A84C]/60 group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C9A84C]/25 text-[10px] font-bold text-[#F5D782]">
                      {bubble.shortLabel.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <span className="whitespace-nowrap">{bubble.shortLabel}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={onStartQuiz}
              className="inline-flex min-h-[38px] items-center px-3 py-1 rounded-full border border-dashed border-[#C9A84C]/55 text-xs font-bold text-[#F5D782] hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              +5
            </button>

            <span className="sr-only">{stayName}</span>
          </div>
        </div>
      </section>
    </div>
  );
};

interface StayFitFloatingDockProps {
  visible: boolean;
  stayName: string;
  lang: AppLanguage;
  copy: StayFitUiCopy;
  hasProfile: boolean;
  evaluation: StayFitEvaluation | null;
  onStartQuiz: () => void;
  onOpenResults: () => void;
  onEditPriorities: () => void;
}

export const StayFitFloatingDock: React.FC<StayFitFloatingDockProps> = ({
  visible,
  stayName,
  lang,
  copy,
  hasProfile,
  evaluation,
  onStartQuiz,
  onOpenResults,
  onEditPriorities,
}) => {
  const [minimized, setMinimized] = useState(false);
  const isCompleted = Boolean(hasProfile && evaluation && evaluation.answeredCount > 0);
  const tone = evaluation ? getScoreTone(evaluation) : null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={minimized ? 'mini-pill' : 'full-dock'}
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className={
            minimized
              ? 'fixed bottom-4 end-4 z-30'
              : 'fixed bottom-3.5 sm:bottom-5 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-24px)] max-w-xl pointer-events-none'
          }
        >
          {minimized ? (
            <button
              type="button"
              onClick={() => setMinimized(false)}
              className="pointer-events-auto inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C9A84C]/65 bg-[#173042] px-4 py-2 text-xs font-bold text-white shadow-xl hover:bg-[#1e3d54] transition-colors cursor-pointer"
            >
              <Compass className="h-4 w-4 text-[#F5D782]" />
              <span className="tabular-nums">
                {isCompleted && evaluation && evaluation.confirmedCount > 0
                  ? `${evaluation.matchPercent}%`
                  : copy.trigger.title}
              </span>
            </button>
          ) : (
            <div className="pointer-events-auto flex items-center justify-between gap-2.5 rounded-2xl border border-[#C9A84C]/60 bg-[#142333]/95 px-3.5 py-2.5 sm:px-4 sm:py-3 text-white shadow-[0_18px_40px_-10px_rgba(14,25,36,0.65)] backdrop-blur-md">
              <button
                type="button"
                onClick={isCompleted ? onOpenResults : onStartQuiz}
                className="flex min-w-0 flex-1 items-center gap-3 text-start cursor-pointer"
              >
                {isCompleted && evaluation && tone ? (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#C9A84C]/70 bg-white/10 text-xs font-extrabold tabular-nums">
                    <span className={tone.badgeText}>
                      {evaluation.confirmedCount > 0 ? `${evaluation.matchPercent}%` : '—'}
                    </span>
                  </div>
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C85A32] text-white shadow-xs">
                    <Compass className="h-5 w-5" />
                  </div>
                )}

                <div className="min-w-0">
                  <div className="truncate text-xs sm:text-sm font-bold text-white">
                    {isCompleted && evaluation && evaluation.confirmedCount > 0
                      ? copy.trigger.badgeMatch(evaluation.matchPercent)
                      : copy.trigger.title}
                  </div>
                  <div className="truncate text-[11px] text-[#D8CEBE]">
                    {isCompleted && evaluation
                      ? `${evaluation.greenLights.length} ${copy.step3.greenLightsTitle} · ${evaluation.watchOuts.length} ${copy.step3.watchOutsTitle}`
                      : stayName}
                  </div>
                </div>
              </button>

              <div className="flex items-center gap-1.5 shrink-0">
                {isCompleted && (
                  <button
                    type="button"
                    onClick={onEditPriorities}
                    aria-label={copy.trigger.ctaEditAnswers}
                    title={copy.trigger.ctaEditAnswers}
                    className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="h-4 w-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={isCompleted ? onOpenResults : onStartQuiz}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#C85A32] px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#b54e28] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {isCompleted ? copy.trigger.ctaViewBreakdown : copy.trigger.ctaStart}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </button>

                <button
                  type="button"
                  onClick={() => setMinimized(true)}
                  aria-label="Minimize"
                  className="inline-flex h-10 w-8 items-center justify-center rounded-lg text-white/60 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <Minimize2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
