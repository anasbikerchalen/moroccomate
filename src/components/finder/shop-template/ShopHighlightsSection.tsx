import React from 'react';
import { Star } from 'lucide-react';
import { ShopHighlight } from '../../../types/shop';
import { ShopIcon } from './ShopIcon';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';

interface ShopHighlightsSectionProps {
  highlights: ShopHighlight[];
  title?: string;
}

export const ShopHighlightsSection: React.FC<ShopHighlightsSectionProps> = ({
  highlights,
  title,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang).shop.sections;

  if (!Array.isArray(highlights) || highlights.length === 0) return null;

  return (
    <section className="mm-tactile-card !rounded-2xl p-6 sm:p-7 flex flex-col gap-5">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="mm-icon-tile !w-9 !h-9 !rounded-xl bg-[#F4E8D2] border border-[#DFCCA8] text-[#B77431] shrink-0">
          <Star className="w-5 h-5 stroke-[1.75]" />
        </div>
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1F241D]">
          {title || ui.highlightsTitle}
        </h2>
      </div>

      {/* Dynamic Highlights List */}
      <div className="flex flex-col gap-4">
        {highlights.map((item) => (
          <div key={item.id} className="flex items-start gap-3.5 group">
            <div className="shrink-0 flex items-center justify-center transition-transform group-hover:scale-105">
              <ShopIcon name={item.icon || item.id} size={36} />
            </div>

            <div className="pt-0.5">
              <h3 className="text-sm sm:text-base font-bold text-[#1F241D]">
                {item.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#615B52] mt-0.5">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
