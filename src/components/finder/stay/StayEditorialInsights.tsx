import React, { useMemo, useState } from 'react';
import {
  MapPin,
  ReceiptText,
  Baby,
  CheckCircle2,
  AlertCircle,
  CalendarClock,
  Sparkles,
  Users,
} from 'lucide-react';
import camelInsiderPointerImg from '../../../assets/images/camel_insider_pointer.webp';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';
import { cn } from '../../../utils/cn';

type TravelerTabKey = 'solo' | 'couples' | 'families' | 'business' | 'nomad';

interface StayOverviewSectionProps {
  description?: string;
  customStory?: string;
  neighborhoodOverview?: string;
  tip?: string;
  hiddenFeesNotice?: string;
  childPolicy?: string;
  availabilityText?: string;
}

export const StayOverviewSection: React.FC<StayOverviewSectionProps> = ({
  description,
  customStory,
  neighborhoodOverview,
  tip,
  hiddenFeesNotice,
  childPolicy,
  availabilityText,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang);
  const copy = ui.stay.overview;

  const hasNarrative = Boolean(description || customStory || neighborhoodOverview);
  const hasPracticals = Boolean(hiddenFeesNotice || childPolicy || availabilityText);
  const hasTip = Boolean(tip);

  if (!hasNarrative && !hasPracticals && !hasTip) return null;

  return (
    <section className="space-y-6 w-full">
      {hasNarrative && (
        <div>
          <h2 className="mb-4 font-serif text-2xl font-bold tracking-tight text-[#1c1917]">
            {copy.aboutTitle}
          </h2>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {(description || customStory) && (
              <div
                className={cn(
                  'rounded-xl border border-[#e8dfcf] bg-[#fdfbf7] p-5 sm:p-6 shadow-xs space-y-3',
                  neighborhoodOverview ? 'lg:col-span-7' : 'lg:col-span-12'
                )}
              >
                {description && (
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#2c251d]">
                    {description}
                  </p>
                )}
                {customStory && customStory !== description && (
                  <div className="pt-2 border-t border-[#ece4d6]">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#7e6f5e] mb-1.5">
                      {copy.storyTitle}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4f4438]">
                      {customStory}
                    </p>
                  </div>
                )}
              </div>
            )}

            {neighborhoodOverview && (
              <div
                className={cn(
                  'rounded-xl border border-[#e8dfcf] bg-[#fdfbf7] p-5 sm:p-6 shadow-xs flex flex-col justify-between',
                  description || customStory ? 'lg:col-span-5' : 'lg:col-span-12'
                )}
              >
                <div>
                  <div className="flex items-center gap-2 mb-2.5 text-[#3b2d1d]">
                    <MapPin className="w-4 h-4 text-[#C85A32] shrink-0" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#7e6f5e]">
                      {copy.neighborhoodTitle}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#3a3127]">
                    {neighborhoodOverview}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Practical fees, child policy & availability callouts */}
      {hasPracticals && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {availabilityText && (
            <div className="rounded-xl border border-[#d6e4d6] bg-[#f4f8f4] p-4 shadow-2xs flex items-start gap-3">
              <CalendarClock className="w-4 h-4 text-[#1F5A3B] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#1F5A3B]">
                  {copy.availabilityLabel}
                </span>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#1c2b21] leading-snug">
                  {availabilityText}
                </p>
              </div>
            </div>
          )}

          {hiddenFeesNotice && (
            <div className="rounded-xl border border-[#e5d8c2] bg-[#fbf6ec] p-4 shadow-2xs flex items-start gap-3">
              <ReceiptText className="w-4 h-4 text-[#9A4722] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#805527]">
                  {copy.taxesFeesTitle}
                </span>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#2d241b] leading-snug">
                  {hiddenFeesNotice}
                </p>
              </div>
            </div>
          )}

          {childPolicy && (
            <div className="rounded-xl border border-[#e8dfcf] bg-[#fdfbf7] p-4 shadow-2xs flex items-start gap-3">
              <Baby className="w-4 h-4 text-[#53412d] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#7e6f5e]">
                  {copy.childPolicyTitle}
                </span>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#2c251d] leading-snug">
                  {childPolicy}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Local Insider Tip */}
      {hasTip && (
        <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-[#e3d3b7] bg-[#fbf5e7] p-5 shadow-xs">
          <img
            src={camelInsiderPointerImg}
            alt={ui.insiderTip.camelAlt}
            className="w-14 h-14 object-contain shrink-0 select-none"
          />
          <div className="min-w-0 text-center sm:text-start">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#805527]">
              {copy.insiderTipTitle}
            </h3>
            <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#292017] leading-relaxed">
              {tip}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

interface TrustScoresInput {
  cleanliness?: number;
  safety?: number;
  staff?: number;
  value?: number;
  comfort?: number;
  location?: number;
}

interface ReviewHighlightsInput {
  solo?: string;
  couples?: string;
  families?: string;
  business?: string;
  nomad?: string;
}

interface StayTrustAndTravelersSectionProps {
  trustScores?: TrustScoresInput;
  pros?: string[];
  cons?: string[];
  reviewHighlights?: ReviewHighlightsInput;
}

export const StayTrustAndTravelersSection: React.FC<StayTrustAndTravelersSectionProps> = ({
  trustScores,
  pros,
  cons,
  reviewHighlights,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang);
  const copy = ui.stay.overview;

  const scoreEntries = useMemo(() => {
    if (!trustScores) return [];
    const keys: Array<keyof TrustScoresInput> = [
      'cleanliness',
      'safety',
      'staff',
      'value',
      'comfort',
      'location',
    ];
    return keys
      .map((k) => {
        const val = Number(trustScores[k]);
        if (!Number.isFinite(val) || val <= 0) return null;
        return { key: k, label: copy.dimensions[k], value: val };
      })
      .filter((x): x is { key: keyof TrustScoresInput; label: string; value: number } => Boolean(x));
  }, [trustScores, copy.dimensions]);

  const highlightTabs = useMemo(() => {
    if (!reviewHighlights) return [];
    const order: TravelerTabKey[] = ['couples', 'families', 'solo', 'business', 'nomad'];
    return order
      .map((k) => {
        const text = reviewHighlights[k];
        if (!text || typeof text !== 'string' || !text.trim()) return null;
        return { key: k, label: copy.tabs[k], text: text.trim() };
      })
      .filter((x): x is { key: TravelerTabKey; label: string; text: string } => Boolean(x));
  }, [reviewHighlights, copy.tabs]);

  const [activeTab, setActiveTab] = useState<TravelerTabKey | null>(null);
  const resolvedTab = useMemo(() => {
    if (highlightTabs.length === 0) return null;
    if (activeTab && highlightTabs.some((t) => t.key === activeTab)) {
      return highlightTabs.find((t) => t.key === activeTab) || highlightTabs[0];
    }
    return highlightTabs[0];
  }, [highlightTabs, activeTab]);

  const cleanPros = Array.isArray(pros) ? pros.filter(Boolean) : [];
  const cleanCons = Array.isArray(cons) ? cons.filter(Boolean) : [];

  if (scoreEntries.length === 0 && cleanPros.length === 0 && cleanCons.length === 0 && highlightTabs.length === 0) {
    return null;
  }

  return (
    <section className="space-y-6 w-full">
      {/* 1. Trust Scores + Pros / Cons */}
      {(scoreEntries.length > 0 || cleanPros.length > 0 || cleanCons.length > 0) && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {scoreEntries.length > 0 && (
            <div
              className={cn(
                'rounded-xl border border-[#e8dfcf] bg-[#fdfbf7] p-5 sm:p-6 shadow-xs',
                cleanPros.length > 0 || cleanCons.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'
              )}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#1c1917]">
                  {copy.trustScoresTitle}
                </h2>
                <span className="text-xs font-semibold text-[#7e6f5e] tabular-nums">
                  {copy.outOfTen}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                {scoreEntries.map((item) => {
                  const pct = Math.max(0, Math.min(100, (item.value / 10) * 100));
                  return (
                    <div key={item.key} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-medium text-[#3b3126]">{item.label}</span>
                        <span className="font-bold text-[#142333] tabular-nums">
                          {item.value.toFixed(1)}
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#ebe2d2] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#1F4B34]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {(cleanPros.length > 0 || cleanCons.length > 0) && (
            <div
              className={cn(
                'grid grid-cols-1 gap-4',
                cleanPros.length > 0 && cleanCons.length > 0 ? 'sm:grid-cols-2' : 'grid-cols-1',
                scoreEntries.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'
              )}
            >
              {cleanPros.length > 0 && (
                <div className="rounded-xl border border-[#d6e4d6] bg-[#f7faf7] p-5 shadow-xs">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F5A3B] mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#1F5A3B]" />
                    <span>{copy.prosTitle}</span>
                  </h3>
                  <ul className="space-y-2.5">
                    {cleanPros.map((pro, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#1c2b21] leading-snug">
                        <CheckCircle2 className="w-4 h-4 text-[#1F5A3B] shrink-0 mt-0.5" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {cleanCons.length > 0 && (
                <div className="rounded-xl border border-[#e7d6c0] bg-[#fdf7ef] p-5 shadow-xs">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#8F4D26] mb-3 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-[#C85A32]" />
                    <span>{copy.consTitle}</span>
                  </h3>
                  <ul className="space-y-2.5">
                    {cleanCons.map((con, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#3d2e22] leading-snug">
                        <AlertCircle className="w-4 h-4 text-[#C85A32] shrink-0 mt-0.5" />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 2. Review Highlights by Traveler Style */}
      {highlightTabs.length > 0 && resolvedTab && (
        <div className="rounded-xl border border-[#e8dfcf] bg-[#fdfbf7] p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#C85A32] shrink-0" />
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1c1917]">
                {copy.travelerInsightsTitle}
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {highlightTabs.map((tab) => {
                const isActive = tab.key === resolvedTab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap',
                      isActive
                        ? 'bg-[#173042] text-white shadow-2xs'
                        : 'bg-white text-[#4e4235] border border-[#e2d6c3] hover:border-[#c9b79c]'
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#2c251d]">
            {resolvedTab.text}
          </p>
        </div>
      )}
    </section>
  );
};
