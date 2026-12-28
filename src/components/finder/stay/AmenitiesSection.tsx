import React from 'react';
import {
  Check,
  Coffee,
  Snowflake,
  SuitcaseRolling,
  WifiHigh,
} from '@phosphor-icons/react';
import { PropertyAmenities, SectionVisibilityFlags } from '../../../types/stay';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';
import { cn } from '../../../utils/cn';

interface AmenitiesSectionProps {
  amenities: PropertyAmenities;
  visibility?: SectionVisibilityFlags;
}

export const AmenitiesSection: React.FC<AmenitiesSectionProps> = ({
  amenities,
  visibility = {},
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang);
  const { climate, breakfast, wifi, extra_services } = amenities;

  const showBreakfast =
    visibility.show_breakfast !== false && breakfast?.available !== false;
  const showExtraServices =
    visibility.show_extra_services !== false &&
    Array.isArray(extra_services?.services) &&
    extra_services.services.length > 0;

  const activeColumns =
    2 + (showBreakfast ? 1 : 0) + (showExtraServices ? 1 : 0);

  return (
    <section className="mm-tactile-card !rounded-3xl p-6 sm:p-8 shadow-[0_16px_38px_-14px_rgba(44,34,22,0.14)] space-y-5 w-full">
      <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#173042]">
        {ui.stay.amenities.title}
      </h2>

      {/* Elevated Amenities Ledger */}
      <div
        className={cn(
          'border-t border-[#EFE7DA] grid grid-cols-1 divide-y sm:divide-y-0 sm:divide-x divide-[#EFE7DA]',
          activeColumns >= 4
            ? 'sm:grid-cols-2'
            : activeColumns === 3
              ? 'sm:grid-cols-3'
              : 'sm:grid-cols-2'
        )}
      >
        {/* 1. Climate Control */}
        <div className="py-5 sm:pr-5 space-y-3">
          <div className="flex items-center gap-2 text-[#173042]">
            <Snowflake
              weight="duotone"
              className="w-5 h-5 text-[#1F4B34] shrink-0"
            />
            <h3 className="text-sm font-bold uppercase tracking-wider">
              {ui.stay.amenities.climateControl}
            </h3>
          </div>

          <ul className="space-y-2 text-xs sm:text-sm text-[#4C4339]">
            {Array.isArray(climate?.details) && climate.details.length > 0 ? (
              climate.details.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-snug">
                  <Check
                    weight="bold"
                    className="w-3.5 h-3.5 text-[#1F4B34] shrink-0 mt-0.5"
                  />
                  <span>{detail}</span>
                </li>
              ))
            ) : (
              <>
                {climate.has_ac && (
                  <li className="flex items-start gap-2 leading-snug">
                    <Check
                      weight="bold"
                      className="w-3.5 h-3.5 text-[#1F4B34] shrink-0 mt-0.5"
                    />
                    <span>
                      {ui.stay.amenities.airConditioning} (
                      {climate.working
                        ? ui.stay.amenities.working
                        : ui.stay.amenities.available}
                      )
                    </span>
                  </li>
                )}
                {climate.has_heating && (
                  <li className="flex items-start gap-2 leading-snug">
                    <Check
                      weight="bold"
                      className="w-3.5 h-3.5 text-[#1F4B34] shrink-0 mt-0.5"
                    />
                    <span>
                      {ui.stay.amenities.heating} ({ui.stay.amenities.available})
                    </span>
                  </li>
                )}
                {climate.has_extra_blankets && (
                  <li className="flex items-start gap-2 leading-snug">
                    <Check
                      weight="bold"
                      className="w-3.5 h-3.5 text-[#1F4B34] shrink-0 mt-0.5"
                    />
                    <span>
                      {ui.stay.amenities.extraBlankets} (
                      {ui.stay.amenities.available})
                    </span>
                  </li>
                )}
              </>
            )}
          </ul>
        </div>

        {/* 2. Breakfast (Conditional) */}
        {showBreakfast && (
          <div className="py-5 sm:px-5 space-y-2.5">
            <div className="flex items-center gap-2 text-[#173042]">
              <Coffee
                weight="duotone"
                className="w-5 h-5 text-[#C85A32] shrink-0"
              />
              <h3 className="text-sm font-bold uppercase tracking-wider">
                {ui.stay.amenities.breakfast}
              </h3>
            </div>

            <div className="space-y-1 text-xs sm:text-sm">
              <p className="font-medium text-[#29231F]">
                {breakfast.type || ui.stay.amenities.defaultBreakfastType}
              </p>
              <p className="font-bold text-[#173042] tabular-nums">
                {breakfast.notes ||
                  `${breakfast.included ? ui.stay.amenities.included : ui.stay.amenities.available} · ${breakfast.start_time || '08:00'} – ${breakfast.end_time || '10:30'}`}
              </p>
            </div>
          </div>
        )}

        {/* 3. Wi-Fi (only when confirmed available) */}
        {wifi.available && (
          <div
            className={cn(
              'py-5 space-y-2.5',
              showExtraServices ? 'sm:px-5' : 'sm:pl-5'
            )}
          >
            <div className="flex items-center gap-2 text-[#173042]">
              <WifiHigh
                weight="duotone"
                className="w-5 h-5 text-[#173042] shrink-0"
              />
              <h3 className="text-sm font-bold uppercase tracking-wider">
                {ui.stay.amenities.wifi}
              </h3>
            </div>

            <div className="space-y-1 text-xs sm:text-sm">
              {wifi.quality && (
                <p className="font-semibold text-[#173042]">
                  {wifi.quality}
                </p>
              )}
              {wifi.location && (
                <p className="text-[#625950]">
                  {/^(inside|dans|en|in|في)\s+/i.test(wifi.location) ||
                  wifi.location === ui.stay.amenities.defaultWifiLocation
                    ? wifi.location
                    : ui.stay.amenities.insidePrefix(wifi.location)}
                </p>
              )}
            </div>
          </div>
        )}

        {/* 4. Extra Services (Conditional) */}
        {showExtraServices && (
          <div className="py-5 sm:pl-5 space-y-3">
            <div className="flex items-center gap-2 text-[#173042]">
              <SuitcaseRolling
                weight="duotone"
                className="w-5 h-5 text-[#8E5B37] shrink-0"
              />
              <h3 className="text-sm font-bold uppercase tracking-wider">
                {ui.stay.amenities.extraServices}
              </h3>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-[#4C4339]">
              {(Array.isArray(extra_services?.services)
                ? extra_services.services
                : []
              ).map((svc) => (
                <li key={svc.id} className="flex items-start gap-2 leading-snug">
                  <Check
                    weight="bold"
                    className="w-3.5 h-3.5 text-[#1F4B34] shrink-0 mt-0.5"
                  />
                  <span>{svc.name}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};
