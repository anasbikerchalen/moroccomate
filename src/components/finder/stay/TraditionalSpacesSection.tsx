import React from 'react';
import { PropertyFeature } from '../../../types/stay';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';
import { StayIcon } from './StayIcon';

interface TraditionalSpacesSectionProps {
  spaces: PropertyFeature[];
  title?: string;
  subtitle?: string;
}

export const TraditionalSpacesSection: React.FC<TraditionalSpacesSectionProps> = ({
  spaces,
  title,
  subtitle
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang);
  if (!Array.isArray(spaces) || spaces.length === 0) return null;

  const resolvedTitle = title ?? ui.stay.spaces.title;
  const resolvedSubtitle = subtitle ?? ui.stay.spaces.subtitle;

  return (
    <section className="mm-tactile-card !rounded-3xl p-6 sm:p-8 shadow-[0_16px_38px_-14px_rgba(44,34,22,0.14)] w-full">
      <div className="mb-5">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-[#1F241D]">
          {resolvedTitle}
        </h2>
        {resolvedSubtitle && (
          <p className="mt-1 text-sm text-[#615B52]">
            {resolvedSubtitle}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {spaces.map((space) => (
          <div
            key={space.id}
            className="rounded-2xl border border-[#E6DCCB] bg-[#FAF7F2]/85 flex flex-col justify-start p-5 transition-all hover:border-[#D4DEC2]"
          >
            {/* Architectural Icon */}
            <div className="mm-icon-tile !w-10 !h-10 !rounded-xl mb-4 bg-[#EEF2E6] border border-[#D4DEC2] text-[#5E6D3B]">
              <StayIcon name={space.icon} size={24} className="text-[#5E6D3B]" />
            </div>

            {/* Feature Name */}
            <h3 className="text-base font-bold text-[#1F241D]">
              {space.name}
            </h3>

            {/* Feature Description */}
            <p className="mt-2 text-sm leading-relaxed text-[#615B52]">
              {space.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
