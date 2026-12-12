import React from 'react';
import { Receipt } from '@phosphor-icons/react';
import type { ShopPriceGuideItem } from '../../../types/shop';

interface ShopPriceGuideSectionProps {
  items?: ShopPriceGuideItem[];
  title?: string;
  subtitle?: string;
}

export const ShopPriceGuideSection: React.FC<ShopPriceGuideSectionProps> = ({
  items,
  title = 'Price guide & typical items',
  subtitle = 'Verified typical items and Moroccan Dirham (MAD) estimates at this shop.',
}) => {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <section className="border-y border-[#DFD2BC] py-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Receipt weight="duotone" className="w-5 h-5 text-[#C85A32] shrink-0" />
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#173042]">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="text-xs text-[#6A5E52]">{subtitle}</p>
        )}
      </div>

      {/* Unboxed 2-Column Editorial Price Ledger */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-[#E5D9C5] divide-y divide-[#EFE7D9]">
        {items.map((entry, idx) => (
          <div
            key={`${entry.item}-${idx}`}
            className="flex items-baseline justify-between gap-4 py-3"
          >
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#173042] leading-snug">
                {entry.item}
              </p>
              {entry.range && (
                <p className="text-xs text-[#625950] mt-0.5">{entry.range}</p>
              )}
            </div>
            {entry.priceEstimate && (
              <span className="shrink-0 font-display text-base font-bold text-[#8E5B37] tabular-nums whitespace-nowrap">
                {entry.priceEstimate}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
