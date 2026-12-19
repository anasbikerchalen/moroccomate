import React from 'react';
import { Receipt } from '@phosphor-icons/react';
import { Luggage, AlertCircle } from 'lucide-react';
import type { ShopPriceGuideItem } from '../../../types/shop';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';

interface ShopPriceGuideSectionProps {
  items?: ShopPriceGuideItem[];
  title?: string;
  subtitle?: string;
}

export const ShopPriceGuideSection: React.FC<ShopPriceGuideSectionProps> = ({
  items,
  title,
  subtitle,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang).shop.sections;

  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <section className="border-y border-[#DFD2BC] py-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Receipt weight="duotone" className="w-5 h-5 text-[#C85A32] shrink-0" />
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#173042]">
            {title || ui.priceGuideTitle}
          </h2>
        </div>
        <p className="text-xs text-[#6A5E52]">{subtitle || ui.priceGuideSubtitle}</p>
      </div>

      {/* Unboxed 2-Column Editorial Price Ledger */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-[#E5D9C5] divide-y divide-[#EFE7D9]">
        {items.map((entry, idx) => {
          const cleanText = (val?: string) => {
            const trimmed = val?.trim();
            if (!trimmed) return undefined;
            const lower = trimmed.toLowerCase();
            return lower === 'not available' || lower === 'pending' || lower === 'n/a'
              ? undefined
              : trimmed;
          };
          const cleanRange = cleanText(entry.range);
          const cleanEstimate = cleanText(entry.priceEstimate);
          const hasMin = typeof entry.minMad === 'number' && entry.minMad > 0;
          const hasMax = typeof entry.maxMad === 'number' && entry.maxMad > 0;
          const displayPrice =
            cleanEstimate ||
            (hasMin && hasMax
              ? `${entry.minMad}–${entry.maxMad} MAD${entry.unit ? ` / ${entry.unit}` : ''}`
              : hasMin
                ? `${entry.minMad}+ MAD${entry.unit ? ` / ${entry.unit}` : ''}`
                : undefined);

          return (
            <div
              key={`${entry.item}-${idx}`}
              className="flex items-baseline justify-between gap-4 py-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#173042] leading-snug">
                  {entry.item}
                </p>
                {(cleanRange || entry.carryOnSafe || entry.fragile) && (
                  <p className="text-xs text-[#625950] mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    {cleanRange && <span>{cleanRange}</span>}
                    {entry.carryOnSafe && (
                      <span className="inline-flex items-center gap-1 text-[#1F4B34] font-medium">
                        <Luggage className="w-3 h-3 shrink-0" />
                        {ui.carryOnSafe}
                      </span>
                    )}
                    {entry.fragile && (
                      <span className="inline-flex items-center gap-1 text-[#9A4722] font-medium">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        {ui.fragile}
                      </span>
                    )}
                  </p>
                )}
              </div>
              {displayPrice && (
                <span className="shrink-0 font-display text-base font-bold text-[#8E5B37] tabular-nums whitespace-nowrap">
                  {displayPrice}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
