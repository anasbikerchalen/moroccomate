import React, { useMemo, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import {
  Baby,
  CalendarCheck,
  Check,
  MapPinLine,
  Receipt,
  UsersThree,
  WarningCircle,
} from '@phosphor-icons/react';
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

  const hasNarrative = Boolean(
    description || customStory || neighborhoodOverview
  );
  const hasPracticals = Boolean(
    hiddenFeesNotice || childPolicy || availabilityText
  );
  const hasTip = Boolean(tip);

  if (!hasNarrative && !hasPracticals && !hasTip) return null;

  const practicalCount = [availabilityText, hiddenFeesNotice, childPolicy].filter(
    Boolean
  ).length;

  return (
    <section className="mm-tactile-card !rounded-3xl p-6 sm:p-8 shadow-[0_16px_38px_-14px_rgba(44,34,22,0.14)] space-y-7 w-full">
      {/* 1. Editorial Narrative + Neighborhood Spread */}
      {hasNarrative && (
        <div className="space-y-5">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#173042]">
            {copy.aboutTitle}
          </h2>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {(description || customStory) && (
              <div
                className={cn(
                  'space-y-4',
                  neighborhoodOverview ? 'lg:col-span-7' : 'lg:col-span-12'
                )}
              >
                {description && (
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#2c251d]">
                    {description}
                  </p>
                )}
                {customStory && customStory !== description && (
                  <div className="pt-4 border-t border-[#E5D9C5] space-y-1.5">
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E5B37]">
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
                  'space-y-2.5',
                  description || customStory
                    ? 'lg:col-span-5 lg:border-l lg:border-[#DFD2BC] lg:pl-7 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#E5D9C5]'
                    : 'lg:col-span-12'
                )}
              >
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E5B37]">
                  <MapPinLine
                    weight="duotone"
                    className="w-4 h-4 text-[#C85A32] shrink-0"
                  />
                  <h3>{copy.neighborhoodTitle}</h3>
                </div>
                <p className="text-sm leading-relaxed text-[#3a3127]">
                  {neighborhoodOverview}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. Practical Availability, Taxes/Fees & Child Policy Matrix */}
      {hasPracticals && (
        <div
          className={cn(
            'border-t border-[#EFE7DA] pt-5 grid grid-cols-1 divide-y sm:divide-y-0 sm:divide-x divide-[#EFE7DA]',
            practicalCount === 3
              ? 'sm:grid-cols-3'
              : practicalCount === 2
                ? 'sm:grid-cols-2'
                : 'sm:grid-cols-1'
          )}
        >
          {availabilityText && (
            <div className="py-4 sm:pr-5 flex items-start gap-3">
              <CalendarCheck
                weight="duotone"
                className="w-5 h-5 text-[#1F4B34] shrink-0 mt-0.5"
              />
              <div className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#1F4B34]">
                  {copy.availabilityLabel}
                </span>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#1c2b21] leading-snug">
                  {availabilityText}
                </p>
              </div>
            </div>
          )}

          {hiddenFeesNotice && (
            <div className="py-4 sm:px-5 first:sm:pl-0 flex items-start gap-3">
              <Receipt
                weight="duotone"
                className="w-5 h-5 text-[#C85A32] shrink-0 mt-0.5"
              />
              <div className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#8E5B37]">
                  {copy.taxesFeesTitle}
                </span>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#2d241b] leading-snug">
                  {hiddenFeesNotice}
                </p>
              </div>
            </div>
          )}

          {childPolicy && (
            <div className="py-4 sm:pl-5 first:sm:pl-0 flex items-start gap-3">
              <Baby
                weight="duotone"
                className="w-5 h-5 text-[#173042] shrink-0 mt-0.5"
              />
              <div className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6A5E52]">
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

      {/* 3. Camel Insider Quote Strip */}
      {hasTip && (
        <div className="flex flex-col sm:flex-row items-center gap-4 border-t border-[#EFE7DA] pt-6">
          <img
            src={camelInsiderPointerImg}
            alt={ui.insiderTip.camelAlt}
            referrerPolicy="no-referrer"
            className="w-16 h-16 object-contain shrink-0 select-none"
          />
          <div className="min-w-0 text-center sm:text-start">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E5B37]">
              {copy.insiderTipTitle}
            </h3>
            <p className="mt-1 font-serif italic text-base sm:text-lg text-[#173042] leading-relaxed">
              “{tip}”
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

export const StayTrustAndTravelersSection: React.FC<
  StayTrustAndTravelersSectionProps
> = ({ trustScores, pros, cons, reviewHighlights }) => {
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
      .filter(
        (x): x is { key: keyof TrustScoresInput; label: string; value: number } =>
          Boolean(x)
      );
  }, [trustScores, copy.dimensions]);

  const highlightTabs = useMemo(() => {
    if (!reviewHighlights) return [];
    const order: TravelerTabKey[] = [
      'couples',
      'families',
      'solo',
      'business',
      'nomad',
    ];
    return order
      .map((k) => {
        const text = reviewHighlights[k];
        if (!text || typeof text !== 'string' || !text.trim()) return null;
        return { key: k, label: copy.tabs[k], text: text.trim() };
      })
      .filter(
        (x): x is { key: TravelerTabKey; label: string; text: string } =>
          Boolean(x)
      );
  }, [reviewHighlights, copy.tabs]);

  const [activeTab, setActiveTab] = useState<string>(
    highlightTabs[0]?.key || 'couples'
  );

  const effectiveTabKey = highlightTabs.some((t) => t.key === activeTab)
    ? activeTab
    : highlightTabs[0]?.key || '';

  const cleanPros = Array.isArray(pros) ? pros.filter(Boolean) : [];
  const cleanCons = Array.isArray(cons) ? cons.filter(Boolean) : [];

  if (
    scoreEntries.length === 0 &&
    cleanPros.length === 0 &&
    cleanCons.length === 0 &&
    highlightTabs.length === 0
  ) {
    return null;
  }

  const hasProsOrCons = cleanPros.length > 0 || cleanCons.length > 0;

  return (
    <section className="mm-tactile-card !rounded-3xl p-6 sm:p-8 shadow-[0_16px_38px_-14px_rgba(44,34,22,0.14)] space-y-7 w-full">
      {/* 1. Trust Scores + Pros / Cons Split */}
      {(scoreEntries.length > 0 || hasProsOrCons) && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {scoreEntries.length > 0 && (
            <div
              className={cn(
                'space-y-4',
                hasProsOrCons ? 'lg:col-span-6' : 'lg:col-span-12'
              )}
            >
              <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#E5D9C5]">
                <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#173042]">
                  {copy.trustScoresTitle}
                </h2>
                <span className="text-xs font-semibold text-[#6A5E52] tabular-nums">
                  {copy.outOfTen}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-4">
                {scoreEntries.map((item) => {
                  const pct = Math.max(
                    0,
                    Math.min(100, (item.value / 10) * 100)
                  );
                  return (
                    <div key={item.key} className="space-y-1.5">
                      <div className="flex items-baseline justify-between text-xs sm:text-sm">
                        <span className="font-semibold text-[#29231F]">
                          {item.label}
                        </span>
                        <span className="font-display text-base font-bold text-[#173042] tabular-nums">
                          {item.value.toFixed(1)}
                        </span>
                      </div>
                      <div className="h-[3px] w-full bg-[#E5D9C5] overflow-hidden">
                        <div
                          className="h-full bg-[#1F4B34]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {hasProsOrCons && (
            <div
              className={cn(
                'grid grid-cols-1 gap-6',
                cleanPros.length > 0 && cleanCons.length > 0
                  ? 'sm:grid-cols-2'
                  : 'grid-cols-1',
                scoreEntries.length > 0
                  ? 'lg:col-span-6 lg:border-l lg:border-[#DFD2BC] lg:pl-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-[#E5D9C5]'
                  : 'lg:col-span-12'
              )}
            >
              {cleanPros.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F4B34] pb-2 border-b border-[#E5D9C5]">
                    {copy.prosTitle}
                  </h3>
                  <ul className="space-y-2.5">
                    {cleanPros.map((pro, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#1c2b21] leading-snug"
                      >
                        <Check
                          weight="bold"
                          className="w-4 h-4 text-[#1F4B34] shrink-0 mt-0.5"
                        />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {cleanCons.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B4441F] pb-2 border-b border-[#E5D9C5]">
                    {copy.consTitle}
                  </h3>
                  <ul className="space-y-2.5">
                    {cleanCons.map((con, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#3d2e22] leading-snug"
                      >
                        <WarningCircle
                          weight="duotone"
                          className="w-4 h-4 text-[#C85A32] shrink-0 mt-0.5"
                        />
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

      {/* 2. Radix Tabs Traveler Insights Ledger */}
      {highlightTabs.length > 0 && effectiveTabKey && (
        <Tabs.Root
          value={effectiveTabKey}
          onValueChange={setActiveTab}
          className="border-t border-[#EFE7DA] pt-6 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 border-b border-[#E5D9C5] pb-2">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#173042] flex items-center gap-2">
              <UsersThree
                weight="duotone"
                className="w-5 h-5 text-[#C85A32] shrink-0"
              />
              <span>{copy.travelerInsightsTitle}</span>
            </h3>

            <Tabs.List
              aria-label="Traveler style insights"
              className="flex flex-wrap items-center gap-x-5 gap-y-1"
            >
              {highlightTabs.map((tab) => (
                <Tabs.Trigger
                  key={tab.key}
                  value={tab.key}
                  className={cn(
                    'min-h-[34px] py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border-b-2 focus:outline-none',
                    'border-transparent text-[#625950] hover:text-[#173042]',
                    'data-[state=active]:border-[#C85A32] data-[state=active]:text-[#173042] data-[state=active]:font-bold'
                  )}
                >
                  {tab.label}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
          </div>

          {highlightTabs.map((tab) => (
            <Tabs.Content
              key={tab.key}
              value={tab.key}
              className="focus:outline-none text-sm sm:text-[15px] leading-relaxed text-[#2c251d]"
            >
              {tab.text}
            </Tabs.Content>
          ))}
        </Tabs.Root>
      )}
    </section>
  );
};
