import React, { useMemo } from 'react';
import { ArrowUpRight, MapPin, Star } from 'lucide-react';
import { useLangPath } from '../../utils/localeRouting';
import { resolveBlogPlace } from '../../data/blog/placeResolver';
import { BLOG_UI_I18N } from '../../data/blog/blogUiI18n';
import type { PlaceRef } from '../../data/blog/types';
import { LocalizedLink } from '../ui/LocalizedLink';

interface InlinePlaceCardProps {
  placeRef: PlaceRef;
  note: string;
  compact?: boolean;
}

export const InlinePlaceCard: React.FC<InlinePlaceCardProps> = ({ placeRef, note, compact = false }) => {
  const { lang } = useLangPath();
  const ui = BLOG_UI_I18N[lang];
  const resolved = useMemo(() => resolveBlogPlace(placeRef, lang), [placeRef, lang]);

  return (
    <aside
      className={
        compact
          ? 'mt-4 rounded-xl border border-[#DFD2C3] bg-[#F5F7EF] p-4 sm:p-4.5 hover:border-[#5E6D3B]/50 transition-colors duration-200'
          : 'my-6 rounded-2xl border border-[#E5D6C5] bg-[#FAF6EE] p-5 sm:p-6 shadow-[0_6px_22px_rgba(70,48,28,0.06)] hover:border-[#C9A84C]/60 hover:shadow-[0_10px_28px_rgba(70,48,28,0.09)] transition-all duration-200'
      }
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-xs text-[#625950]">
            <span className="font-semibold text-[#A14524]">
              {resolved.categoryLabel}
            </span>
            <span className="text-[#C4B6A6]" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#5E6D3B] shrink-0" aria-hidden="true" />
              <span>
                {resolved.cityName} · {resolved.neighborhood}
              </span>
            </span>
            {resolved.rating !== null && (
              <>
                <span className="text-[#C4B6A6]" aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#29231F] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#C9A84C] text-[#C9A84C]" aria-hidden="true" />
                  <span>{resolved.rating.toFixed(1)}</span>
                </span>
              </>
            )}
            {!compact && resolved.priceText && (
              <>
                <span className="text-[#C4B6A6]" aria-hidden="true">·</span>
                <span className="font-medium text-[#29231F] tabular-nums">
                  {resolved.priceText}
                </span>
              </>
            )}
          </div>

          {compact ? (
            <p className="font-display text-lg font-semibold text-[#1F241D] leading-snug">
              {resolved.name}
            </p>
          ) : (
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1F241D] leading-snug">
              {resolved.name}
            </h3>
          )}

          <p className="font-sans text-[13px] sm:text-sm leading-relaxed text-[#574F46] max-w-xl">
            {note}
          </p>
        </div>

        <LocalizedLink
          to={resolved.url}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#29231F] hover:bg-[#5E6D3B] text-[#FAF7F2] font-sans text-xs font-semibold shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 self-start sm:self-center"
        >
          <span>{ui.viewListing}</span>
          <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" aria-hidden="true" />
        </LocalizedLink>
      </div>
    </aside>
  );
};
