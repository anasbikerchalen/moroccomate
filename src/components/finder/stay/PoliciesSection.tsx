import React from 'react';
import {
  CalendarCheck,
  Check,
  Clock,
  CreditCard,
  UserCheck,
} from '@phosphor-icons/react';
import { PropertyPolicies } from '../../../types/stay';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';

interface PoliciesSectionProps {
  policies: PropertyPolicies;
}

export const PoliciesSection: React.FC<PoliciesSectionProps> = ({
  policies,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang);
  const {
    check_in_start,
    check_in_end,
    check_out_time,
    late_arrivals,
    payment,
    cancellation,
  } = policies;

  return (
    <section className="space-y-4 w-full">
      <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#173042]">
        {ui.stay.policies.title}
      </h2>

      {/* Unboxed Hairline-Ruled Policies Strip */}
      <dl className="border-y border-[#DFD2BC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#DFD2BC]">
        {/* 1. Check-in */}
        <div className="py-4 sm:pr-4 space-y-1.5">
          <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6A5E52]">
            <Clock weight="duotone" className="w-4 h-4 text-[#1F4B34]" />
            <span>{ui.stay.policies.checkIn}</span>
          </dt>
          <dd className="font-display text-lg font-bold text-[#173042] tabular-nums">
            {check_in_start} – {check_in_end}
          </dd>
        </div>

        {/* 2. Check-out */}
        <div className="py-4 sm:px-4 space-y-1.5">
          <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6A5E52]">
            <Clock weight="duotone" className="w-4 h-4 text-[#8E5B37]" />
            <span>{ui.stay.policies.checkOut}</span>
          </dt>
          <dd className="font-display text-lg font-bold text-[#173042] tabular-nums">
            {check_out_time}
          </dd>
        </div>

        {/* 3. Late arrivals */}
        <div className="py-4 sm:px-4 space-y-1.5">
          <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6A5E52]">
            <UserCheck weight="duotone" className="w-4 h-4 text-[#173042]" />
            <span>{ui.stay.policies.lateArrivals}</span>
          </dt>
          <dd className="space-y-0.5">
            <p className="text-sm font-bold text-[#173042]">
              {late_arrivals.primary_text}
            </p>
            {late_arrivals.secondary_text && (
              <p className="text-xs text-[#625950] leading-snug">
                {late_arrivals.secondary_text}
              </p>
            )}
          </dd>
        </div>

        {/* 4. Payment */}
        <div className="py-4 sm:px-4 space-y-1.5">
          <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6A5E52]">
            <CreditCard weight="duotone" className="w-4 h-4 text-[#173042]" />
            <span>{ui.stay.policies.payment}</span>
          </dt>
          <dd className="space-y-1 text-xs text-[#3F372E]">
            {payment.methods.includes('credit_card') ? (
              <div className="flex items-center gap-1.5 font-semibold text-[#173042]">
                <Check
                  weight="bold"
                  className="w-3.5 h-3.5 text-[#1F4B34] shrink-0"
                />
                <span>{ui.stay.policies.creditCardsAccepted}</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 font-semibold text-[#173042]">
                <Check
                  weight="bold"
                  className="w-3.5 h-3.5 text-[#1F4B34] shrink-0"
                />
                <span>{ui.stay.policies.cashPreferred}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <Check
                weight="bold"
                className="w-3.5 h-3.5 text-[#1F4B34] shrink-0"
              />
              <span>
                {payment.currencies.includes('MAD')
                  ? ui.stay.policies.moroccanDirham
                  : payment.currencies.join(', ')}
              </span>
            </div>
            {payment.cash_preferred && payment.methods.includes('credit_card') && (
              <p className="pt-0.5 text-[11px] font-medium text-[#7A6F64]">
                {ui.stay.policies.cashPreferred}
              </p>
            )}
          </dd>
        </div>

        {/* 5. Cancellation */}
        <div className="py-4 sm:pl-4 space-y-1.5">
          <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C85A32]">
            <CalendarCheck weight="duotone" className="w-4 h-4 text-[#C85A32]" />
            <span>{ui.stay.policies.cancellation}</span>
          </dt>
          <dd className="space-y-1">
            <p className="text-xs sm:text-sm font-bold text-[#173042] leading-snug">
              {cancellation.policy_summary}
            </p>
            {cancellation.penalty_summary && (
              <p className="text-[11px] text-[#625950] leading-snug">
                {cancellation.penalty_summary}
              </p>
            )}
          </dd>
        </div>
      </dl>
    </section>
  );
};
