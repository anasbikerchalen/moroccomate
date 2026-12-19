import React, { useMemo } from 'react';
import {
  AirplaneTilt,
  Clock,
  CreditCard,
  Tag,
  Translate,
} from '@phosphor-icons/react';
import type { ShopDomain } from '../../../listings/types';
import type {
  DayOfWeek,
  Language,
  ShopOpeningHours,
  ShopPayment,
  ShopPricing,
  ShopShipping,
} from '../../../types/shop';
import { getMoroccoTimeParts } from '../../../utils/timeEngine';
import { ShopIcon } from './ShopIcon';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';

interface ShopPricingPaymentLedgerProps {
  pricing?: ShopPricing;
  payment?: ShopPayment;
}

export const ShopPricingPaymentLedger: React.FC<ShopPricingPaymentLedgerProps> = ({
  pricing,
  payment,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang).shop;

  if (!pricing && !payment) return null;

  const defaultPricingTitle = pricing
    ? ui.pricingModels[pricing.pricing_type] || ui.pricingModels.fixed
    : '';

  const priceLevelMap = {
    budget: ui.priceLevels.budget,
    'mid-range': ui.priceLevels.midRange,
    premium: ui.priceLevels.premium,
    luxury: ui.priceLevels.luxury,
  };
  const priceLevelLabel = pricing?.price_level ? priceLevelMap[pricing.price_level] : undefined;

  const paymentSummary = payment
    ? `${
        payment.cash_currency
          ? `${ui.sections.cashLabel} (${payment.cash_currency})`
          : ui.sections.cashLabel
      }${
        payment.cards_accepted
          ? ui.sections.cardsAcceptedSuffix
          : ui.sections.cashOnlySuffix
      }`
    : '';

  return (
    <div className="border-y border-[#DFD2BC] divide-y divide-[#E5D9C5]">
      <div className="py-3 flex items-baseline justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E5B37]">
          {ui.sections.pricingLedgerEyebrow}
        </span>
        <span className="text-xs text-[#6A5E52]">{ui.sections.shopPolicy}</span>
      </div>

      {pricing && (
        <div className="py-4 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6A5E52]">
            <Tag weight="duotone" className="w-4 h-4 text-[#C85A32] shrink-0" />
            <span>{ui.sections.pricingPolicy}</span>
          </div>
          <p className="font-display text-xl sm:text-2xl font-semibold text-[#173042]">
            {pricing.title || defaultPricingTitle}
            {priceLevelLabel ? (
              <span className="text-sm sm:text-base font-normal text-[#6A5E52]">
                {' · '}
                {priceLevelLabel}
              </span>
            ) : null}
          </p>
          {pricing.note && (
            <p className="text-xs sm:text-sm text-[#4C4339] leading-snug">
              {pricing.note}
            </p>
          )}
        </div>
      )}

      {payment && (
        <div className="py-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6A5E52]">
            <CreditCard weight="duotone" className="w-4 h-4 text-[#173042] shrink-0" />
            <span>{ui.sections.paymentMethods}</span>
          </div>
          <p className="text-sm sm:text-base font-semibold text-[#173042]">
            {payment.custom_note || paymentSummary}
          </p>
          {payment.cards_accepted && (
            <div className="flex items-center gap-3 pt-1">
              <ShopIcon name="visa" />
              <ShopIcon name="mastercard" />
              <ShopIcon name="contactless" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface ShopHoursShippingStripProps {
  shopDomain?: ShopDomain;
  openingHours?: ShopOpeningHours;
  languages?: Language[];
  shipping?: ShopShipping;
  showOpeningHours?: boolean;
  showLanguages?: boolean;
  showShipping?: boolean;
}

const MINUTES_PER_DAY = 24 * 60;
const DAYS_MAP: DayOfWeek[] = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

function parseClockMinutes(timeStr: string): number {
  const [h, m] = (timeStr || '00:00').split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

function formatClock(minutes: number): string {
  const norm = ((minutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  const h = Math.floor(norm / 60);
  const m = norm % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function parseSplitIntervals(rawHours: string | undefined, openFallback: string, closeFallback: string): Array<[number, number]> {
  const source = rawHours && rawHours.trim() ? rawHours : `${openFallback}-${closeFallback}`;
  const chunks = source.split(',').map((s) => s.trim()).filter(Boolean);
  const intervals: Array<[number, number]> = [];
  for (const chunk of chunks) {
    const times = chunk.match(/(\d{1,2}:\d{2})/g);
    if (times && times.length >= 2) {
      const start = parseClockMinutes(times[0]);
      const endRaw = parseClockMinutes(times[1]);
      intervals.push([start, endRaw <= start ? endRaw + MINUTES_PER_DAY : endRaw]);
    }
  }
  if (intervals.length === 0) {
    const start = parseClockMinutes(openFallback);
    const endRaw = parseClockMinutes(closeFallback);
    intervals.push([start, endRaw <= start ? endRaw + MINUTES_PER_DAY : endRaw]);
  }
  return intervals;
}

export const ShopHoursShippingStrip: React.FC<ShopHoursShippingStripProps> = ({
  shopDomain = 'artisan',
  openingHours,
  languages,
  shipping,
  showOpeningHours = true,
  showLanguages = true,
  showShipping = true,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang).shop.sections;

  const moroccoNow = getMoroccoTimeParts();
  const currentDayIndex = moroccoNow.dayOfWeek;
  const currentDayName = DAYS_MAP[currentDayIndex];
  const currentTimeNumber = moroccoNow.currentMinutes;

  const scheduleList = Array.isArray(openingHours?.schedule)
    ? openingHours!.schedule
    : [];

  const todaySchedule = useMemo(() => {
    if (scheduleList.length === 0) return undefined;
    return (
      scheduleList.find((s) => s.day_of_week === currentDayName) ||
      scheduleList[0]
    );
  }, [scheduleList, currentDayName]);

  const statusInfo = useMemo(() => {
    if (!todaySchedule) {
      return {
        isOpen: false,
        dotClass: 'bg-[#8E8174]',
        textClass: 'text-[#625950]',
        label: ui.hoursUnconfirmed,
      };
    }

    if (currentTimeNumber < 8 * 60) {
      const yesterdayName = DAYS_MAP[(currentDayIndex + 6) % 7];
      const yesterdaySchedule = scheduleList.find((s) => s.day_of_week === yesterdayName);
      if (yesterdaySchedule && !yesterdaySchedule.is_closed) {
        const yIntervals = parseSplitIntervals(
          yesterdaySchedule.raw_hours,
          yesterdaySchedule.open_time,
          yesterdaySchedule.close_time
        );
        for (const [yOpen, yClose] of yIntervals) {
          if (yClose > MINUTES_PER_DAY && currentTimeNumber + MINUTES_PER_DAY < yClose) {
            return {
              isOpen: true,
              dotClass: 'bg-[#1F4B34]',
              textClass: 'text-[#1F4B34]',
              label: ui.closesAt(formatClock(yClose)),
            };
          }
        }
      }
    }

    if (todaySchedule.is_closed) {
      return {
        isOpen: false,
        dotClass: 'bg-[#C85A32]',
        textClass: 'text-[#9A4722]',
        label: ui.closedToday,
      };
    }

    const intervals = parseSplitIntervals(
      todaySchedule.raw_hours,
      todaySchedule.open_time,
      todaySchedule.close_time
    );
    for (const [startMin, endMin] of intervals) {
      if (currentTimeNumber >= startMin && currentTimeNumber < endMin) {
        return {
          isOpen: true,
          dotClass: 'bg-[#1F4B34]',
          textClass: 'text-[#1F4B34]',
          label: ui.closesAt(formatClock(endMin)),
        };
      }
    }

    const upcoming = intervals.find(([startMin]) => currentTimeNumber < startMin);
    if (upcoming) {
      return {
        isOpen: false,
        dotClass: 'bg-[#8E8174]',
        textClass: 'text-[#625950]',
        label: ui.closedOpensAt(formatClock(upcoming[0])),
      };
    }

    const tomorrowName = DAYS_MAP[(currentDayIndex + 1) % 7];
    const tomorrowSchedule = scheduleList.find((s) => s.day_of_week === tomorrowName);
    const tomorrowTime =
      tomorrowSchedule && !tomorrowSchedule.is_closed
        ? tomorrowSchedule.open_time
        : ui.morning;

    return {
      isOpen: false,
      dotClass: 'bg-[#8E8174]',
      textClass: 'text-[#625950]',
      label: ui.closedOpensTomorrow(tomorrowTime),
    };
  }, [todaySchedule, currentTimeNumber, currentDayIndex, scheduleList, ui]);

  const validLanguageNames = useMemo(() => {
    if (!Array.isArray(languages)) return [];
    return languages
      .map((l) => (typeof l === 'string' ? l : l?.name))
      .filter((n): n is string => typeof n === 'string' && n.trim().length > 0);
  }, [languages]);

  const hasHours =
    showOpeningHours &&
    Boolean(openingHours && scheduleList.length > 0 && todaySchedule);
  const hasLanguages = showLanguages && validLanguageNames.length > 0;
  const hasShipping = showShipping && Boolean(shipping && shipping.available);

  if (!hasHours && !hasLanguages && !hasShipping) return null;

  return (
    <div className="space-y-8">
      {(hasHours || hasLanguages) && (
        <div
          className={
            hasHours
              ? 'border-y border-[#DFD2BC] py-6 grid grid-cols-1 xl:grid-cols-[1.6fr_0.4fr] gap-8 items-start'
              : 'border-y border-[#DFD2BC] py-4'
          }
        >
          {hasHours && todaySchedule && openingHours && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#173042] flex items-center gap-2">
                  <Clock weight="duotone" className="w-5 h-5 text-[#C85A32]" />
                  <span>{ui.openingHours}</span>
                </h2>
                <span className={`inline-flex items-center gap-2 text-xs font-bold ${statusInfo.textClass}`}>
                  <span className={`w-2 h-2 rounded-full ${statusInfo.dotClass}`} aria-hidden="true" />
                  <span>{statusInfo.label}</span>
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 pt-1 border-t border-[#E5D9C5] tabular-nums">
                {scheduleList.map((day) => {
                  const isToday = day.day_of_week === currentDayName;
                  const displayHours = day.is_closed
                    ? ui.closedLabel
                    : day.raw_hours || `${day.open_time}–${day.close_time}`;
                  const segments = displayHours
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean);

                  return (
                    <div
                      key={day.day_of_week}
                      className={`py-2.5 px-2.5 border-t-2 transition-colors ${
                        isToday ? 'border-t-[#C85A32] bg-[#F6EFE3]/70' : 'border-t-transparent'
                      }`}
                    >
                      <span
                        className={`block text-[11px] font-bold uppercase tracking-wider ${
                          isToday ? 'text-[#C85A32]' : 'text-[#6A5E52]'
                        }`}
                      >
                        {day.short_label || day.day_label.slice(0, 3)}
                      </span>
                      <div
                        className={`mt-1 space-y-0.5 text-xs leading-snug ${
                          isToday ? 'font-bold text-[#173042]' : 'font-medium text-[#3F372E]'
                        }`}
                      >
                        {segments.map((seg, idx) => (
                          <span key={idx} className="block whitespace-nowrap">
                            {seg}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {openingHours.note && (
                <p className="text-xs text-[#6A5E52]">{openingHours.note}</p>
              )}
            </div>
          )}

          {hasLanguages && (
            <div
              className={
                hasHours
                  ? 'space-y-2 xl:border-s xl:border-[#DFD2BC] xl:ps-8'
                  : 'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2'
              }
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8E5B37]">
                <Translate weight="duotone" className="w-4 h-4 text-[#C85A32] shrink-0" />
                <span>{ui.languagesSpoken}</span>
              </div>
              <p
                className={
                  hasHours
                    ? 'font-display text-lg sm:text-xl font-semibold text-[#173042] leading-snug'
                    : 'text-sm sm:text-base font-semibold text-[#173042] leading-snug'
                }
              >
                {validLanguageNames.join(' · ')}
              </p>
              {hasHours && <p className="text-xs text-[#625950]">{ui.staffAssistance}</p>}
            </div>
          )}
        </div>
      )}

      {hasShipping && shipping && (
        <section className="border-b border-[#DFD2BC] pb-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1F4B34]">
              <AirplaneTilt weight="duotone" className="w-4 h-4 text-[#C85A32] shrink-0" />
              <span>{ui.shippingEyebrow}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#173042]">
              {shipping.label || ui.shippingDefault}
            </h2>
            {shipping.note && (
              <p className="text-xs sm:text-sm text-[#4C4339] leading-snug">
                {shipping.note}
              </p>
            )}
          </div>

          {shopDomain !== 'essentials' && (
            <div className="lg:col-span-6 relative flex items-center justify-end min-h-[86px]">
              <svg
                className="w-full max-w-[330px] h-[86px] text-[#c99b66] stroke-current"
                viewBox="0 0 340 90"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <line x1="10" y1="85" x2="330" y2="85" strokeWidth="1.2" strokeLinecap="round" />
                <rect x="25" y="60" width="28" height="25" strokeWidth="1.2" />
                <path d="M25 60 L29 60 L29 57 L33 57 L33 60 L37 60 L37 57 L41 57 L41 60 L45 60 L45 57 L49 57 L49 60 L53 60" strokeWidth="1.2" />
                <path d="M36 68 C36 66 42 66 42 68 V76 H36 V68 Z" strokeWidth="1" />
                <rect x="58" y="48" width="18" height="37" strokeWidth="1.2" />
                <path d="M58 48 L67 40 L76 48" strokeWidth="1.2" />
                <rect x="85" y="24" width="26" height="61" strokeWidth="1.3" />
                <path d="M85 24 L98 12 L111 24" strokeWidth="1.3" />
                <line x1="98" y1="12" x2="98" y2="5" strokeWidth="1.3" />
                <circle cx="98" cy="5" r="2.2" strokeWidth="1" />
                <path d="M91 33 C91 30 105 30 105 33 V42 H91 V33 Z" strokeWidth="1.1" />
                <path d="M93 50 C93 47 103 47 103 50 V60 H93 V50 Z" strokeWidth="1.1" />
                <rect x="116" y="55" width="35" height="30" strokeWidth="1.2" />
                <path d="M116 55 L120 55 L120 51 L125 51 L125 55 L130 55 L130 51 L135 51 L135 55 L140 55 L140 51 L145 51 L145 55 L151 55" strokeWidth="1.2" />
                <path d="M127 85 V70 C127 65 140 65 140 70 V85" strokeWidth="1.2" />
                <path d="M158 85 Q160 65 163 52" strokeWidth="1.3" strokeLinecap="round" />
                <path d="M163 52 Q150 48 145 54" strokeWidth="1.2" />
                <path d="M163 52 Q158 40 152 42" strokeWidth="1.2" />
                <path d="M163 52 Q168 38 174 44" strokeWidth="1.2" />
                <path d="M163 52 Q176 46 179 53" strokeWidth="1.2" />
              </svg>

              <div className="absolute end-2 sm:end-6 top-1/2 -translate-y-1/2 flex flex-col items-center select-none rotate-[-4deg]">
                <span
                  className="text-sm sm:text-base text-[#46392b] font-medium tracking-wide whitespace-nowrap"
                  style={{ fontFamily: 'Georgia, Cambria, serif', fontStyle: 'italic' }}
                >
                  {ui.takeHomeLine1}
                </span>
                <span
                  className="text-sm sm:text-base text-[#46392b] font-medium tracking-wide whitespace-nowrap -mt-0.5"
                  style={{ fontFamily: 'Georgia, Cambria, serif', fontStyle: 'italic' }}
                >
                  {ui.takeHomeLine2}
                </span>
                <svg width="85" height="12" viewBox="0 0 85 12" fill="none" className="text-[#64503c] stroke-current">
                  <path d="M4 4 C24 10 65 1 80 8" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
