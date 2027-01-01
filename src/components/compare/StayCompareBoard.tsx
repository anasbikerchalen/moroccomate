import React, { useMemo, useState } from 'react';
import {
  Plus,
  X,
  ArrowLeftRight,
  ExternalLink,
  SlidersHorizontal,
  ArrowRight,
  Check,
  Building2,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import type { AppLanguage } from '../../utils/localeRouting';
import { LocalizedLink } from '../ui/LocalizedLink';
import { BookingComIcon } from '../finder/BookingComLogo';
import { trackStayAffiliateClick } from '../../utils/stayAffiliate';
import {
  COMPARE_CRITERIA,
  COMPARE_CRITERIA_MAP,
  DEFAULT_CRITERIA_IDS,
  MAX_COMPARE_STAYS,
  OPTIONAL_CRITERIA_IDS,
  getBestValueIndices,
  getCompareCityDisplay,
  getCompareStayBookingUrl,
  getStayDetailPath,
  serializeCompareParams,
  type CompareCriterionGroup,
} from '../../data/stayCompare/stayCompareCatalog';
import { STAY_COMPARE_I18N } from '../../data/stayCompare/stayCompareI18n';
import { StayComparePickerModal } from './StayComparePickerModal';

export interface StayCompareBoardProps {
  lang: AppLanguage;
  stays: Array<any | null>;
  onChangeStays: (next: Array<any | null>) => void;
  activeCriteriaIds: string[];
  onChangeCriteriaIds: (next: string[]) => void;
  defaultCityKey: string;
  cityStays: any[];
  allStays: any[] | null;
  loadingAll: boolean;
  onRequestAllStays: () => void;
  /** When true, slot 0 is locked to the current stay page. */
  lockedFirstSlot?: boolean;
  /** Placement label for Stay22 affiliate click analytics. */
  placement: 'compare_embed' | 'compare_hub';
  /** Show the link to open the full /compare-stays hub with current selections. */
  showOpenHubLink?: boolean;
  /** Lookup map of all known stays by city for canonical slug disambiguation. */
  className?: string;
}

const GROUP_ORDER: Array<Exclude<CompareCriterionGroup, 'default'>> = ['comfort', 'logistics', 'roomDining'];

export const StayCompareBoard: React.FC<StayCompareBoardProps> = ({
  lang,
  stays,
  onChangeStays,
  activeCriteriaIds,
  onChangeCriteriaIds,
  defaultCityKey,
  cityStays,
  allStays,
  loadingAll,
  onRequestAllStays,
  lockedFirstSlot = false,
  placement,
  showOpenHubLink = false,
  className,
}) => {
  const copy = STAY_COMPARE_I18N[lang];
  const [pickerSlot, setPickerSlot] = useState<number | null>(null);
  const [criteriaMenuOpen, setCriteriaMenuOpen] = useState(false);

  const selectedIds = useMemo(
    () => stays.map((s) => (s?.id ? String(s.id) : '')).filter(Boolean),
    [stays]
  );

  const canAddThird = stays.length < MAX_COMPARE_STAYS;

  const extraCriteriaCount = useMemo(
    () => activeCriteriaIds.filter((id) => OPTIONAL_CRITERIA_IDS.includes(id)).length,
    [activeCriteriaIds]
  );

  const bestIndicesByCriterion = useMemo(() => {
    const map: Record<string, Set<number>> = {};
    for (const id of activeCriteriaIds) {
      map[id] = getBestValueIndices(stays, id);
    }
    return map;
  }, [stays, activeCriteriaIds]);

  const handlePickSlot = (slotIdx: number, stay: any) => {
    const next = [...stays];
    next[slotIdx] = stay;
    onChangeStays(next);
  };

  const handleRemoveSlot = (slotIdx: number) => {
    if (lockedFirstSlot && slotIdx === 0) return;
    if (stays.length > 2) {
      onChangeStays(stays.filter((_, idx) => idx !== slotIdx));
    } else {
      const next = [...stays];
      next[slotIdx] = null;
      onChangeStays(next);
    }
  };

  const handleAddThirdColumn = () => {
    if (!canAddThird) return;
    const nextIdx = stays.length;
    onChangeStays([...stays, null]);
    setPickerSlot(nextIdx);
  };

  const toggleOptionalCriterion = (id: string) => {
    if (activeCriteriaIds.includes(id)) {
      onChangeCriteriaIds(activeCriteriaIds.filter((c) => c !== id));
    } else {
      onChangeCriteriaIds([...activeCriteriaIds, id]);
    }
  };

  const groupedOptionalCriteria = useMemo(() => {
    const groups: Record<CompareCriterionGroup, typeof COMPARE_CRITERIA> = {
      default: [],
      comfort: [],
      logistics: [],
      roomDining: [],
    };
    for (const c of COMPARE_CRITERIA) {
      if (!c.isDefault) groups[c.group].push(c);
    }
    return groups;
  }, []);

  const hubLinkHref = useMemo(() => {
    const qs = serializeCompareParams(
      stays.map((s) => s?.id),
      activeCriteriaIds
    );
    return `/compare-stays${qs}`;
  }, [stays, activeCriteriaIds]);

  const slugPool = useMemo(() => {
    if (allStays && allStays.length > 0) return allStays;
    return cityStays;
  }, [allStays, cityStays]);

  const nonPriceCriteriaIds = useMemo(
    () => activeCriteriaIds.filter((id) => id !== 'price'),
    [activeCriteriaIds]
  );

  return (
    <div className={cn('space-y-4', className)}>
      {/* Action toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCriteriaMenuOpen((v) => !v)}
            aria-expanded={criteriaMenuOpen}
            className={cn(
              'inline-flex min-h-[42px] items-center gap-2 rounded-xl border-[1.5px] px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap',
              criteriaMenuOpen || extraCriteriaCount > 0
                ? 'border-[#5E6D3B] bg-[#5E6D3B] text-white hover:bg-[#4B582E]'
                : 'border-[#D9CCB7] bg-[#FFFDF9] text-[#1F241D] hover:border-[#5E6D3B]'
            )}
          >
            <SlidersHorizontal className="w-4 h-4 shrink-0" />
            <span>
              {copy.addCriterion}
              {extraCriteriaCount > 0 ? ` (${extraCriteriaCount})` : ''}
            </span>
          </button>

          {canAddThird && (
            <button
              type="button"
              onClick={handleAddThirdColumn}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border-[1.5px] border-[#D9CCB7] bg-[#FFFDF9] hover:border-[#5E6D3B] hover:text-[#5E6D3B] px-3.5 py-2 text-xs sm:text-sm font-bold text-[#1F241D] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>{copy.addThirdStay}</span>
            </button>
          )}
        </div>

        {showOpenHubLink && (
          <LocalizedLink
            to={hubLinkHref}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-bold text-[#5E6D3B] hover:text-[#1F241D] underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            <span>{copy.openFullCompare}</span>
            <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" />
          </LocalizedLink>
        )}
      </div>

      {/* Collapsible "+ Add criterion" panel */}
      {criteriaMenuOpen && (
        <div className="rounded-2xl border-[1.5px] border-[#D9CCB7] bg-[#FFFDF9] p-4 sm:p-5 shadow-[0_10px_24px_-12px_rgba(45,36,24,0.14)] space-y-4">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#EFE7DA]">
            <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] text-[#5E6D3B]">
              {copy.criteriaHeading}
            </h3>
            <div className="flex items-center gap-3">
              {extraCriteriaCount > 0 && (
                <button
                  type="button"
                  onClick={() => onChangeCriteriaIds([...DEFAULT_CRITERIA_IDS])}
                  className="text-xs font-semibold text-[#615B52] hover:text-[#1F241D] underline underline-offset-2 cursor-pointer"
                >
                  {copy.criteriaResetDefault}
                </button>
              )}
              <button
                type="button"
                onClick={() => setCriteriaMenuOpen(false)}
                className="inline-flex min-h-[34px] items-center rounded-lg bg-[#5E6D3B] px-3 py-1 text-xs font-bold text-white hover:bg-[#4B582E] transition-colors cursor-pointer"
              >
                {copy.doneLabel}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {GROUP_ORDER.map((groupKey) => (
              <div key={groupKey} className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#615B52]">
                  {copy.groups[groupKey]}
                </p>
                <div className="space-y-1.5">
                  {groupedOptionalCriteria[groupKey].map((crit) => {
                    const active = activeCriteriaIds.includes(crit.id);
                    return (
                      <button
                        key={crit.id}
                        type="button"
                        onClick={() => toggleOptionalCriterion(crit.id)}
                        className={cn(
                          'w-full flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-start text-xs sm:text-sm font-semibold transition-colors cursor-pointer',
                          active
                            ? 'border-[#5E6D3B] bg-[#5E6D3B]/10 text-[#1F241D]'
                            : 'border-[#E6DCCB] bg-[#FAF7F2]/60 text-[#4A433A] hover:border-[#5E6D3B]/50'
                        )}
                      >
                        <span className="truncate">{copy.criteria[crit.id] || crit.id}</span>
                        <span
                          className={cn(
                            'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border',
                            active
                              ? 'border-[#5E6D3B] bg-[#5E6D3B] text-white'
                              : 'border-[#C9BDA8] bg-white'
                          )}
                        >
                          {active && <Check className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Vertical rectangular columns (snap-scroll on mobile, balanced grid on desktop) */}
      <div
        className={cn(
          'flex md:grid gap-4 sm:gap-5 overflow-x-auto md:overflow-visible pb-2 md:pb-0 snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0',
          stays.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
        )}
      >
        {stays.map((stay, colIdx) => {
          const isLocked = lockedFirstSlot && colIdx === 0;

          if (!stay) {
            return (
              <div
                key={`empty-slot-${colIdx}`}
                className="min-w-[82%] sm:min-w-[320px] md:min-w-0 snap-start flex flex-col items-center justify-center min-h-[380px] rounded-2xl border-2 border-dashed border-[#CDBEA5] bg-[#FAF7F2]/80 hover:border-[#5E6D3B] hover:bg-[#FFFDF9] transition-all duration-150 p-6 text-center shadow-[0_8px_22px_-12px_rgba(45,36,24,0.08)] relative"
              >
                {stays.length > 2 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveSlot(colIdx)}
                    aria-label={copy.removeStay}
                    className="absolute top-3 end-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6DCCB] bg-[#FFFDF9] text-[#615B52] hover:text-[#1F241D] hover:border-[#5E6D3B] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setPickerSlot(colIdx)}
                  className="group flex flex-col items-center gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border-[1.5px] border-[#5E6D3B]/40 bg-[#FFFDF9] text-[#5E6D3B] shadow-sm transition-transform duration-150 group-hover:scale-105 group-hover:bg-[#5E6D3B] group-hover:text-white">
                    <Plus className="w-8 h-8" strokeWidth={2.2} />
                  </span>
                  <div className="space-y-1">
                    <p className="font-display text-xl sm:text-2xl font-bold text-[#1F241D]">
                      {copy.emptyTitle}
                    </p>
                    <p className="text-xs sm:text-sm text-[#615B52] max-w-[240px]">
                      {copy.emptyHint}
                    </p>
                  </div>
                  <span className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#5E6D3B] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors group-hover:bg-[#4B582E]">
                    {copy.pickStayBtn}
                  </span>
                </button>
              </div>
            );
          }

          const priceDef = COMPARE_CRITERIA_MAP.price;
          const priceVal = priceDef.format(stay, lang, copy);
          const isBestPrice = bestIndicesByCriterion.price?.has(colIdx);
          const bookingUrl = getCompareStayBookingUrl(stay);
          const detailPath = getStayDetailPath(stay, slugPool);
          const cityDisplay = getCompareCityDisplay(String(stay?.city || ''), lang);

          return (
            <article
              key={`${stay.id || colIdx}-${colIdx}`}
              className="min-w-[84%] sm:min-w-[330px] md:min-w-0 snap-start flex flex-col rounded-2xl border-[1.5px] border-[#D9CCB7] hover:border-[#5E6D3B] bg-[#FFFDF9] shadow-[0_14px_32px_-10px_rgba(45,36,24,0.14)] overflow-hidden transition-all duration-150"
            >
              {/* Bold editorial column header */}
              <div className="px-5 pt-4 pb-5 bg-[#FAF7F2] border-b border-[#E6DCCB] space-y-3">
                <div className="flex items-center justify-between gap-2 min-h-[30px]">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#5E6D3B] truncate">
                    {isLocked ? copy.currentStayTag : cityDisplay}
                  </span>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {!isLocked && (
                      <button
                        type="button"
                        onClick={() => setPickerSlot(colIdx)}
                        aria-label={copy.swapStay}
                        title={copy.swapStay}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E0D4C1] bg-[#FFFDF9] px-2.5 text-[11px] font-bold text-[#4A433A] hover:border-[#5E6D3B] hover:text-[#5E6D3B] transition-colors cursor-pointer"
                      >
                        <ArrowLeftRight className="w-3 h-3" />
                        <span>{copy.swapStay}</span>
                      </button>
                    )}
                    {!isLocked && (
                      <button
                        type="button"
                        onClick={() => handleRemoveSlot(colIdx)}
                        aria-label={copy.removeStay}
                        title={copy.removeStay}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E0D4C1] bg-[#FFFDF9] text-[#615B52] hover:border-[#1F241D] hover:text-[#1F241D] transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1F241D] leading-snug line-clamp-2 min-h-[2.6em]">
                    {stay.name || stay.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#615B52] flex items-center gap-1.5 truncate">
                    <Building2 className="w-3.5 h-3.5 text-[#5E6D3B] shrink-0" />
                    <span className="truncate">
                      {stay.neighborhood ? `${stay.neighborhood} · ${cityDisplay}` : cityDisplay}
                    </span>
                  </p>
                </div>

                {/* Big nightly price focal point */}
                <div className="pt-2 border-t border-[#E8DECE] flex items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-2xl sm:text-[26px] font-extrabold text-[#1F241D] tabular-nums leading-none">
                      {priceVal.display}
                    </span>
                    {priceVal.secondary && (
                      <span className="text-xs sm:text-sm font-semibold text-[#615B52] tabular-nums">
                        {priceVal.secondary}
                      </span>
                    )}
                  </div>
                  <div className="text-end shrink-0">
                    {isBestPrice ? (
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#5E6D3B]">
                        {copy.bestPrice}
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#615B52]">{copy.perNight}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Clean, minimal hairline-divided criteria rows */}
              <dl className="flex-1 px-5 py-1 divide-y divide-[#EFE7DA]">
                {nonPriceCriteriaIds.map((critId) => {
                  const def = COMPARE_CRITERIA_MAP[critId];
                  if (!def) return null;
                  const formatted = def.format(stay, lang, copy);
                  const isBest = bestIndicesByCriterion[critId]?.has(colIdx);
                  const isOptional = !def.isDefault;

                  return (
                    <div
                      key={critId}
                      className="py-3 flex items-start justify-between gap-3"
                    >
                      <dt className="flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#615B52] shrink-0">
                        <span>{copy.criteria[critId] || critId}</span>
                        {isOptional && (
                          <button
                            type="button"
                            onClick={() => toggleOptionalCriterion(critId)}
                            aria-label={copy.removeRow}
                            title={copy.removeRow}
                            className="inline-flex h-4 w-4 items-center justify-center rounded text-[#9A8F80] hover:text-[#1F241D] hover:bg-[#EFE7DA] cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </dt>
                      <dd className="text-end min-w-0">
                        <div
                          className={cn(
                            'text-sm sm:text-[15px] font-bold tabular-nums leading-snug',
                            isBest
                              ? 'text-[#4B582E]'
                              : formatted.tone === 'positive'
                                ? 'text-[#1F241D]'
                                : formatted.tone === 'caution'
                                  ? 'text-[#8C5B24]'
                                  : 'text-[#4A433A]'
                          )}
                        >
                          {formatted.display}
                          {isBest && critId === 'rating' && (
                            <span className="ms-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#5E6D3B]">
                              {copy.topRated}
                            </span>
                          )}
                        </div>
                        {formatted.secondary && (
                          <div className="text-[11px] text-[#615B52] tabular-nums mt-0.5 truncate">
                            {formatted.secondary}
                          </div>
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              {/* Action buttons footer (Stay22 Check Rates + View Stay) */}
              <div className="px-5 py-4 bg-[#FAF7F2]/60 border-t border-[#E6DCCB] space-y-2.5">
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  onClick={() =>
                    trackStayAffiliateClick({
                      stayId: String(stay.id || ''),
                      stayName: String(stay.name || stay.title || ''),
                      city: String(stay.city || ''),
                      placement,
                      url: bookingUrl,
                    })
                  }
                  className="w-full inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#006CE4] hover:bg-[#0055B8] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors whitespace-nowrap"
                >
                  <BookingComIcon className="w-5 h-5 shrink-0" withBorder />
                  <span>{copy.checkRates}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-90 shrink-0" />
                </a>

                <LocalizedLink
                  to={detailPath}
                  className="w-full inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-[#D9CCB7] bg-[#FFFDF9] hover:border-[#5E6D3B] hover:text-[#5E6D3B] px-4 py-2 text-sm font-bold text-[#1F241D] transition-colors whitespace-nowrap"
                >
                  <span>{copy.viewStay}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 rtl:rotate-180" />
                </LocalizedLink>
              </div>
            </article>
          );
        })}
      </div>

      {/* Picker modal */}
      <StayComparePickerModal
        isOpen={pickerSlot !== null}
        onClose={() => setPickerSlot(null)}
        lang={lang}
        defaultCityKey={defaultCityKey}
        cityStays={cityStays}
        allStays={allStays}
        loadingAll={loadingAll}
        onRequestAllStays={onRequestAllStays}
        selectedIds={selectedIds}
        onSelectStay={(stay) => {
          if (pickerSlot !== null) {
            handlePickSlot(pickerSlot, stay);
          }
        }}
      />
    </div>
  );
};
