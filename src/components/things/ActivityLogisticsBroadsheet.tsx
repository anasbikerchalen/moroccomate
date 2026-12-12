import React from 'react';
import {
  ArrowUpRight,
  CalendarCheck,
  Clock,
  CreditCard,
  ShieldCheck,
  Tag,
  Translate,
  UsersThree,
} from '@phosphor-icons/react';
import type { ActivityListing } from '../../things-to-do';
import { formatDuration, formatGroupLabel, formatPrice } from '../../things-to-do';

interface ActivityPracticalSummaryProps {
  activity: ActivityListing;
}

const PRICING_TYPE_LABELS: Record<string, string> = {
  fixed: 'Fixed price',
  from: 'Starting price',
  free: 'Free experience',
  contact: 'Price on request',
};

const PAYMENT_METHOD_LABELS: Record<string, string> = {
  cash: 'Cash',
  visa: 'Visa',
  mastercard: 'Mastercard',
  contactless: 'Contactless',
  mobile_payment: 'Mobile payment',
};

export const ActivityPracticalSummary: React.FC<ActivityPracticalSummaryProps> = ({
  activity,
}) => {
  const v = activity.visibility || {};
  const showPricing = v.show_pricing !== false && Boolean(activity.pricing);
  const showPayment =
    v.show_payment !== false &&
    Boolean(activity.payment && Array.isArray(activity.payment.methods) && activity.payment.methods.length > 0);
  const showDuration =
    v.show_duration !== false &&
    Boolean(activity.duration_minutes && activity.duration_minutes > 0);
  const showGroup =
    v.show_group_size !== false && Boolean(activity.capacity || activity.suitability);

  const validLanguages =
    v.show_languages !== false && Array.isArray(activity.languages)
      ? activity.languages
          .map((l) => (typeof l === 'string' ? l : l?.name))
          .filter((n): n is string => typeof n === 'string' && n.trim().length > 0)
      : [];
  const showLanguages = validLanguages.length > 0;

  if (!showPricing && !showPayment && !showDuration && !showGroup && !showLanguages) {
    return null;
  }

  const groupLabel = activity.capacity ? formatGroupLabel(activity.capacity) : null;
  const groupNote = activity.capacity
    ? activity.capacity.max_guests
      ? activity.capacity.max_guests <= 8
        ? 'Small group'
        : 'Large group'
      : activity.capacity.group_type === 'private'
        ? 'Private option available'
        : 'Groups welcome'
    : null;

  const suitabilityNotes = [
    activity.suitability?.children_allowed === true ? 'Children welcome' : null,
    activity.suitability?.fitness_level
      ? `Fitness: ${activity.suitability.fitness_level.charAt(0).toUpperCase()}${activity.suitability.fitness_level.slice(1)}`
      : null,
  ].filter((x): x is string => Boolean(x));

  const paymentSummary = activity.payment
    ? [
        activity.payment.cash_currency
          ? `Cash (${activity.payment.cash_currency})`
          : 'Cash',
        activity.payment.cards_accepted ? 'Cards accepted' : null,
      ]
        .filter(Boolean)
        .join(' · ')
    : '';

  return (
    <div className="border-y border-[#DFD2BC] divide-y divide-[#E5D9C5] bg-transparent">
      <div className="py-3 flex items-baseline justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E5B37]">
          Logistics & Rates
        </span>
        <span className="text-xs text-[#6A5E52]">Key facts at a glance</span>
      </div>

      {/* Price Hero Row */}
      {showPricing && activity.pricing && (
        <div className="py-4 flex items-baseline justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6A5E52]">
            <Tag weight="duotone" className="w-4 h-4 text-[#C85A32] shrink-0" />
            <span>Price</span>
          </div>
          <div className="text-right tabular-nums">
            <div className="font-display text-2xl sm:text-3xl font-bold text-[#173042] leading-tight">
              {formatPrice(activity.pricing)}
            </div>
            <span className="text-xs text-[#6A5E52]">
              {PRICING_TYPE_LABELS[activity.pricing.pricing_type] ||
                activity.pricing.pricing_type}
            </span>
          </div>
        </div>
      )}

      {/* Practicals Hairline Definition Ledger */}
      <dl className="divide-y divide-[#EFE7D9] text-sm">
        {showDuration && activity.duration_minutes && (
          <div className="py-3.5 grid grid-cols-[120px_1fr] gap-3 items-baseline">
            <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6A5E52]">
              <Clock weight="duotone" className="w-4 h-4 text-[#8E5B37] shrink-0" />
              <span>Duration</span>
            </dt>
            <dd className="text-right font-semibold text-[#173042] tabular-nums">
              {formatDuration(activity.duration_minutes)}{' '}
              <span className="font-normal text-xs text-[#6A5E52]">(approx.)</span>
            </dd>
          </div>
        )}

        {showGroup && (
          <div className="py-3.5 grid grid-cols-[120px_1fr] gap-3 items-start">
            <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6A5E52] pt-0.5">
              <UsersThree weight="duotone" className="w-4 h-4 text-[#1F4B34] shrink-0" />
              <span>Group Size</span>
            </dt>
            <dd className="text-right space-y-1">
              {groupLabel && (
                <div className="font-semibold text-[#173042] tabular-nums">
                  {groupLabel}
                </div>
              )}
              {(groupNote || suitabilityNotes.length > 0) && (
                <div className="text-xs text-[#625950]">
                  {[groupNote, ...suitabilityNotes].filter(Boolean).join(' · ')}
                </div>
              )}
            </dd>
          </div>
        )}

        {showLanguages && (
          <div className="py-3.5 grid grid-cols-[120px_1fr] gap-3 items-baseline">
            <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6A5E52]">
              <Translate weight="duotone" className="w-4 h-4 text-[#C85A32] shrink-0" />
              <span>Languages</span>
            </dt>
            <dd className="text-right font-semibold text-[#173042]">
              {validLanguages.join(' · ')}
            </dd>
          </div>
        )}

        {showPayment && activity.payment && (
          <div className="py-3.5 grid grid-cols-[120px_1fr] gap-3 items-start">
            <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6A5E52] pt-0.5">
              <CreditCard weight="duotone" className="w-4 h-4 text-[#173042] shrink-0" />
              <span>Payment</span>
            </dt>
            <dd className="text-right space-y-1">
              <div className="font-semibold text-[#173042]">{paymentSummary}</div>
              <div className="text-xs text-[#625950]">
                {activity.payment.methods
                  .map((m) => PAYMENT_METHOD_LABELS[m] || m)
                  .join(' · ')}
              </div>
              {activity.payment.custom_note && (
                <div className="text-xs text-[#7A6F64]">
                  {activity.payment.custom_note}
                </div>
              )}
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
};

interface ActivityBookingAndScheduleStripProps {
  activity: ActivityListing;
}

const DAY_ORDER = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

const DAY_LABELS: Record<string, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

export const ActivityBookingAndScheduleStrip: React.FC<
  ActivityBookingAndScheduleStripProps
> = ({ activity }) => {
  const v = activity.visibility || {};

  const hasSlots = Boolean(
    activity.schedule &&
      Array.isArray(activity.schedule.slots) &&
      activity.schedule.slots.length > 0
  );
  const showSchedule =
    v.show_schedule !== false && (hasSlots || Boolean(activity.schedule_text));

  const showBooking =
    v.show_booking !== false &&
    Boolean(
      activity.booking &&
        (activity.booking.booking_required ||
          activity.booking.reservation_required ||
          activity.booking.instant_booking ||
          activity.booking.booking_url)
    );

  const showCancellation =
    v.show_cancellation !== false &&
    Boolean(
      activity.cancellation &&
        (activity.cancellation.free_cancellation ||
          activity.cancellation.non_refundable ||
          activity.cancellation.deadline_hours ||
          activity.cancellation.cancellation_type)
    );

  if (!showSchedule && !showBooking && !showCancellation) return null;

  const scheduleRows = hasSlots
    ? DAY_ORDER.map((day) => {
        const daySlots = activity.schedule!.slots.filter(
          (s) => s.day_of_week === day
        );
        if (daySlots.length === 0) return null;
        const times = daySlots
          .map((s) => (s.end_time ? `${s.start_time} – ${s.end_time}` : s.start_time))
          .join(' · ');
        return { day: DAY_LABELS[day], times };
      }).filter((row): row is { day: string; times: string } => row !== null)
    : [];

  const everyDay = scheduleRows.length === 7;

  const bookingState = activity.booking
    ? activity.booking.instant_booking
      ? 'Instant booking available'
      : activity.booking.reservation_required
        ? 'Reservation required'
        : activity.booking.booking_required
          ? 'Booking recommended'
          : 'No booking required'
    : '';

  const cancellationLabel = activity.cancellation
    ? activity.cancellation.free_cancellation
      ? 'Free cancellation'
      : activity.cancellation.non_refundable
        ? 'Non-refundable'
        : 'Partial refund possible'
    : '';

  const cancellationDetail =
    activity.cancellation?.free_cancellation &&
    activity.cancellation.deadline_hours
      ? `Up to ${activity.cancellation.deadline_hours} hours before start`
      : null;

  const hasRightCol = showBooking || showCancellation;

  return (
    <section className="border-y border-[#DFD2BC] py-6">
      <div
        className={
          showSchedule && hasRightCol
            ? 'grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-10 items-start'
            : 'grid grid-cols-1'
        }
      >
        {/* Left: Schedule Timetable */}
        {showSchedule && (
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#173042] flex items-center gap-2">
                <Clock weight="duotone" className="w-5 h-5 text-[#C85A32]" />
                <span>Schedule</span>
              </h3>
              {everyDay && (
                <span className="text-xs font-bold uppercase tracking-wider text-[#1F4B34]">
                  Open every day
                </span>
              )}
            </div>

            {scheduleRows.length > 0 ? (
              <dl className="border-t border-[#E5D9C5] divide-y divide-[#EFE7D9] text-sm">
                {scheduleRows.map((row) => (
                  <div
                    key={row.day}
                    className="py-2 flex items-baseline justify-between gap-4"
                  >
                    <dt className="font-semibold text-[#173042]">{row.day}</dt>
                    <dd className="text-[#4C4339] font-medium tabular-nums">
                      {row.times}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="text-sm font-medium text-[#173042] pt-1 border-t border-[#E5D9C5]">
                {activity.schedule_text}
              </p>
            )}

            {activity.schedule?.note && (
              <p className="text-xs text-[#6A5E52]">{activity.schedule.note}</p>
            )}
          </div>
        )}

        {/* Right: Booking & Cancellation Rules */}
        {hasRightCol && (
          <div
            className={
              showSchedule
                ? 'space-y-5 lg:border-l lg:border-[#DFD2BC] lg:pl-8'
                : 'grid grid-cols-1 sm:grid-cols-2 gap-6'
            }
          >
            {showBooking && activity.booking && (
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8E5B37]">
                  <CalendarCheck weight="duotone" className="w-4 h-4 text-[#C85A32]" />
                  <span>Booking</span>
                </div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#173042]">
                  {bookingState}
                </p>
                {activity.booking.booking_contact && (
                  <p className="text-xs text-[#4C4339]">
                    Contact: {activity.booking.booking_contact}
                  </p>
                )}
                {activity.booking.booking_url && (
                  <a
                    href={activity.booking.booking_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#C85A32] hover:text-[#173042] transition-colors"
                  >
                    <span>View booking options</span>
                    <ArrowUpRight weight="bold" className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}

            {showCancellation && activity.cancellation && (
              <div
                className={
                  showBooking && showSchedule
                    ? 'pt-5 border-t border-[#E5D9C5] space-y-1.5'
                    : 'space-y-1.5'
                }
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1F4B34]">
                  <ShieldCheck weight="duotone" className="w-4 h-4 text-[#1F4B34]" />
                  <span>Cancellation</span>
                </div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#173042]">
                  {cancellationLabel}
                </p>
                {cancellationDetail && (
                  <p className="text-xs text-[#4C4339]">{cancellationDetail}</p>
                )}
                {activity.cancellation.policy_url && (
                  <a
                    href={activity.cancellation.policy_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#C85A32] hover:text-[#173042] transition-colors"
                  >
                    <span>View full policy</span>
                    <ArrowUpRight weight="bold" className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
