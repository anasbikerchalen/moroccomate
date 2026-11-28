import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  Copy,
  Check,
  ExternalLink,
  ArrowRight,
  RotateCcw,
  SlidersHorizontal,
  ShieldAlert,
  Star,
} from 'lucide-react';
import type {
  StayFitAlternative,
  StayFitEvaluation,
} from '../../../types/stayFit';
import {
  getVerdictCopy,
  localizeStayFitBubble,
  type StayFitUiCopy,
} from '../../../data/stayFitI18n';
import { BUBBLE_BY_ID } from '../../../data/stayFitQuestions';
import type { AppLanguage } from '../../../utils/localeRouting';
import { WhatsAppIcon } from '../ListingHeroHeader';
import { trackStayAffiliateClick } from '../../../utils/stayAffiliate';

interface StayFitResultStepProps {
  lang: AppLanguage;
  copy: StayFitUiCopy;
  evaluation: StayFitEvaluation;
  cityLabel: string;
  contactWhatsapp?: string;
  onEditAnswers: () => void;
  onStartOver: () => void;
  onNavigateAlternative: (alt: StayFitAlternative) => void;
}

function getGaugeColors(tier: StayFitEvaluation['verdictTier']) {
  switch (tier) {
    case 'excellent':
      return { stroke: '#1F5A3B', text: 'text-[#1F5A3B]', bg: 'bg-[#1F5A3B]' };
    case 'good':
      return { stroke: '#2E7D32', text: 'text-[#2E7D32]', bg: 'bg-[#2E7D32]' };
    case 'mixed':
      return { stroke: '#B45309', text: 'text-amber-800', bg: 'bg-amber-600' };
    case 'mismatch':
      return { stroke: '#B91C1C', text: 'text-rose-800', bg: 'bg-rose-700' };
    default:
      return { stroke: '#78716C', text: 'text-stone-700', bg: 'bg-stone-600' };
  }
}

export const StayFitResultStep: React.FC<StayFitResultStepProps> = ({
  lang,
  copy,
  evaluation,
  cityLabel,
  contactWhatsapp,
  onEditAnswers,
  onStartOver,
  onNavigateAlternative,
}) => {
  const [copiedWhatsapp, setCopiedWhatsapp] = useState(false);

  const verdict = getVerdictCopy(evaluation.verdictTier, lang);
  const colors = getGaugeColors(evaluation.verdictTier);

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const clampedPct = Math.max(0, Math.min(100, evaluation.matchPercent));
  const strokeOffset = circumference - (clampedPct / 100) * circumference;

  const cleanWa = contactWhatsapp ? contactWhatsapp.replace(/[^0-9]/g, '') : '';
  const whatsappUrl =
    cleanWa && evaluation.whatsappPrompt
      ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(evaluation.whatsappPrompt)}`
      : '';

  const handleCopyPrompt = () => {
    if (!evaluation.whatsappPrompt) return;
    navigator.clipboard?.writeText(evaluation.whatsappPrompt).catch(() => {});
    setCopiedWhatsapp(true);
    setTimeout(() => setCopiedWhatsapp(false), 2200);
  };

  const hasStrictlyBetter = evaluation.betterAlternatives.some(
    (a) => a.deltaPercent > 0
  );

  return (
    <div className="flex flex-col gap-6">
      {/* 1. HERO MATCH SCORE CARD */}
      <section className="rounded-2xl border border-[#dfd3be] bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          {/* Animated Ring Gauge */}
          <div className="relative flex h-28 w-28 shrink-0 items-center justify-center self-center sm:self-auto">
            <svg className="h-28 w-28 -rotate-90" viewBox="0 0 104 104" aria-hidden="true">
              <circle
                cx="52"
                cy="52"
                r={radius}
                fill="none"
                stroke="#EFE7D8"
                strokeWidth="8"
              />
              <circle
                cx="52"
                cy="52"
                r={radius}
                fill="none"
                stroke={colors.stroke}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                className="transition-all duration-700 ease-out"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className={`text-2xl font-extrabold tabular-nums ${colors.text}`}>
                {evaluation.confirmedCount > 0 ? `${evaluation.matchPercent}%` : '—'}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#736453]">
                {copy.step3.matchSuffix}
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1 text-center sm:text-start">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#736453]">
              {verdict.label}
              <span aria-hidden="true"> · </span>
              <span>{evaluation.stayName}</span>
            </div>

            <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1C1510] text-balance">
              {verdict.headline}
            </h3>

            <p className="mt-1.5 text-sm leading-relaxed text-[#524639]">
              {verdict.summary}
            </p>

            <p className="mt-2 text-xs text-[#736453] tabular-nums">
              {copy.step3.basedOn(evaluation.confirmedCount, evaluation.skippedCount)}
            </p>
          </div>
        </div>

        {evaluation.hasDealbreakerMismatch && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-medium text-rose-900">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
            <span>{copy.step3.dealbreakerBanner}</span>
          </div>
        )}
      </section>

      {/* 2. SCORE BY PRIORITY DIMENSION */}
      {evaluation.dimensionScores.length > 0 && (
        <section className="rounded-2xl border border-[#e6dccb] bg-[#FDFBF7] p-4 sm:p-5">
          <h4 className="text-sm font-bold text-[#1C1510]">
            {copy.step3.dimensionsTitle}
          </h4>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {evaluation.dimensionScores.map((dim) => {
              const rawBubble = BUBBLE_BY_ID[dim.bubbleId];
              const label = rawBubble
                ? localizeStayFitBubble(rawBubble, lang).shortLabel
                : dim.label;
              const pct = dim.score ?? 0;
              const barColor =
                dim.score === null
                  ? 'bg-stone-300'
                  : pct >= 75
                  ? 'bg-[#1F5A3B]'
                  : pct >= 45
                  ? 'bg-amber-600'
                  : 'bg-rose-700';

              return (
                <div key={dim.bubbleId} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#2d251d]">{label}</span>
                    <span className="font-bold tabular-nums text-[#524639]">
                      {dim.score !== null ? `${dim.score}%` : '—'}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#EAE1D3]">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                      style={{ width: `${dim.score !== null ? Math.max(6, pct) : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. GREEN LIGHTS VS TRADE-OFFS */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Green Lights */}
        <section className="rounded-2xl border border-[#dce6dc] bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2 text-[#1F5A3B]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <h4 className="text-sm font-bold">{copy.step3.greenLightsTitle}</h4>
          </div>
          {evaluation.greenLights.length === 0 ? (
            <p className="mt-3 text-xs text-[#736453]">{copy.step3.noneGreen}</p>
          ) : (
            <ul className="mt-3 space-y-3">
              {evaluation.greenLights.map((b) => (
                <li key={b.id} className="flex items-start gap-2.5 text-xs sm:text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5A3B]" />
                  <div>
                    <div className="font-semibold text-[#1C1510]">
                      {b.title}
                      {b.isMustHave && (
                        <span className="ms-1.5 text-[11px] font-medium text-[#1F5A3B]">
                          · {copy.step3.mustHaveTag}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-[#524639]">{b.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Watch-outs */}
        <section className="rounded-2xl border border-[#eadcc8] bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2 text-amber-800">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <h4 className="text-sm font-bold">{copy.step3.watchOutsTitle}</h4>
          </div>
          {evaluation.watchOuts.length === 0 ? (
            <p className="mt-3 text-xs text-[#1F5A3B] font-medium">
              {copy.step3.noneWatchOut}
            </p>
          ) : (
            <ul className="mt-3 space-y-3">
              {evaluation.watchOuts.map((b) => {
                const Icon =
                  b.status === 'mismatch'
                    ? XCircle
                    : b.status === 'unconfirmed'
                    ? HelpCircle
                    : AlertTriangle;
                const iconColor =
                  b.status === 'mismatch'
                    ? 'text-rose-700'
                    : b.status === 'unconfirmed'
                    ? 'text-stone-500'
                    : 'text-amber-700';

                return (
                  <li key={b.id} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
                    <div>
                      <div className="font-semibold text-[#1C1510]">
                        {b.title}
                        {b.isMustHave && (
                          <span className="ms-1.5 text-[11px] font-semibold text-rose-700">
                            · {copy.step3.mustHaveTag}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-[#524639]">{b.detail}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {/* 4. UNCONFIRMED POLICIES — 1-TAP HOST VERIFIER */}
      {evaluation.unconfirmedItems.length > 0 && (
        <section className="rounded-2xl border border-[#dfd3be] bg-[#FDFBF7] p-4 sm:p-5">
          <div className="flex items-start gap-2.5">
            <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C85A32]" />
            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-bold text-[#1C1510]">
                {copy.step3.unconfirmedTitle}
              </h4>
              <p className="mt-1 text-xs text-[#524639]">
                {copy.step3.unconfirmedSubtitle}
              </p>

              <ul className="mt-3 space-y-2 text-xs text-[#2d251d]">
                {evaluation.unconfirmedItems.map((u) => (
                  <li key={u.questionId} className="flex items-start gap-2">
                    <span className="font-bold text-[#C85A32]">•</span>
                    <span>
                      <strong className="font-semibold">{u.label}:</strong>{' '}
                      {u.promptQuestion}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#1F5A3B] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#17462e] whitespace-nowrap"
                  >
                    <WhatsAppIcon variant="monochrome" className="h-4 w-4 shrink-0" />
                    {copy.step3.askWhatsapp}
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#d8cbb4] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#1C1510] transition-colors hover:bg-[#FAF7F2] whitespace-nowrap"
                >
                  {copiedWhatsapp ? (
                    <Check className="h-4 w-4 text-[#1F5A3B]" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#736453]" />
                  )}
                  {copiedWhatsapp ? copy.step3.copiedQuestions : copy.step3.copyQuestions}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. BETTER MATCHES IN CITY + SIDE-BY-SIDE COMPARISON */}
      {evaluation.betterAlternatives.length > 0 && (
        <section className="space-y-4">
          <div>
            <h4 className="font-display text-xl font-bold text-[#1C1510]">
              {copy.step3.alternativesTitle(cityLabel)}
            </h4>
            <p className="mt-1 text-xs sm:text-sm text-[#524639]">
              {hasStrictlyBetter
                ? copy.step3.alternativesSubtitleBetter
                : copy.step3.alternativesSubtitleRivals}
            </p>
          </div>

          <div className="space-y-4">
            {evaluation.betterAlternatives.map((alt, idx) => (
              <article
                key={alt.id}
                className="rounded-2xl border border-[#dfd3be] bg-white p-4 sm:p-5 shadow-xs"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#736453]">
                      <span className="font-bold text-[#C85A32]">#{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span className="capitalize">{alt.type.replace('-', ' ')}</span>
                      {alt.neighborhood && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{alt.neighborhood}</span>
                        </>
                      )}
                      {alt.rating && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#1C1510] tabular-nums">
                            <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                            {alt.rating.toFixed(1)}
                          </span>
                        </>
                      )}
                    </div>

                    <h5 className="mt-1 font-display text-lg font-bold text-[#1C1510]">
                      {alt.name}
                    </h5>

                    {alt.topReasons.length > 0 && (
                      <p className="mt-1 text-xs text-[#524639]">
                        {alt.topReasons.join(' · ')}
                      </p>
                    )}
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0">
                    <span className="text-xl font-extrabold tabular-nums text-[#1F5A3B]">
                      {alt.matchPercent}%
                    </span>
                    {alt.deltaPercent > 0 && (
                      <span className="text-xs font-bold text-[#C85A32] tabular-nums">
                        {copy.step3.betterDeltaBadge(alt.deltaPercent)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Mini Side-by-Side Comparison for #1 Top Alternative */}
                {idx === 0 && alt.comparison.length > 0 && (
                  <div className="mt-4 overflow-x-auto rounded-xl border border-[#ece3d3] bg-[#FDFBF7]">
                    <table className="w-full text-start text-xs">
                      <thead>
                        <tr className="border-b border-[#ece3d3] text-[#736453]">
                          <th className="px-3 py-2 font-semibold text-start">
                            {copy.step3.compareHeaderMetric}
                          </th>
                          <th className="px-3 py-2 font-semibold text-start">
                            {copy.step3.compareHeaderCurrent}
                          </th>
                          <th className="px-3 py-2 font-semibold text-start text-[#1F5A3B]">
                            {alt.name}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#efe8da]">
                        {alt.comparison.map((cell) => {
                          const rawB = BUBBLE_BY_ID[cell.bubbleId];
                          const metricLabel = rawB
                            ? localizeStayFitBubble(rawB, lang).shortLabel
                            : cell.label;
                          return (
                            <tr key={cell.bubbleId}>
                              <td className="px-3 py-2 font-semibold text-[#1C1510] whitespace-nowrap">
                                {metricLabel}
                              </td>
                              <td
                                className={`px-3 py-2 ${
                                  cell.winner === 'current'
                                    ? 'font-semibold text-[#1F5A3B]'
                                    : 'text-[#524639]'
                                }`}
                              >
                                {cell.currentSummary}
                              </td>
                              <td
                                className={`px-3 py-2 ${
                                  cell.winner === 'alternative'
                                    ? 'font-semibold text-[#1F5A3B]'
                                    : 'text-[#524639]'
                                }`}
                              >
                                {cell.alternativeSummary}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigateAlternative(alt)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#1C1510] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#33271e] whitespace-nowrap"
                  >
                    {copy.step3.viewStayBtn}
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </button>

                  <a
                    href={alt.affiliateUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    onClick={() =>
                      trackStayAffiliateClick({
                        stayId: alt.id,
                        stayName: alt.name,
                        city: cityLabel,
                        placement: 'stay_fit_alternative',
                        url: alt.affiliateUrl,
                      })
                    }
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#d8cbb4] bg-[#FDFBF7] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1C1510] transition-colors hover:border-[#C85A32] hover:bg-white whitespace-nowrap"
                  >
                    {copy.step3.checkRatesBtn}
                    <ExternalLink className="h-3.5 w-3.5 text-[#736453]" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 6. FOOTER CONTROLS */}
      <div className="sticky bottom-0 -mx-5 sm:-mx-7 mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#e6dccb] bg-[#FAF7F2]/95 px-5 sm:px-7 py-4 backdrop-blur-md">
        <button
          type="button"
          onClick={onStartOver}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#d8cbb4] bg-white px-4 py-2 text-sm font-semibold text-[#524639] transition-colors hover:text-[#1C1510] whitespace-nowrap"
        >
          <RotateCcw className="h-4 w-4" />
          {copy.step3.startOverBtn}
        </button>

        <button
          type="button"
          onClick={onEditAnswers}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#C85A32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#b04b26] whitespace-nowrap"
        >
          <SlidersHorizontal className="h-4 w-4" />
          {copy.step3.editAnswersBtn}
        </button>
      </div>
    </div>
  );
};
