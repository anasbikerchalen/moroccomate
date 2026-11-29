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
    <section className="mb-12 w-full">
      <div className="mb-5">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-[#1c1917]">
          {resolvedTitle}
        </h2>
        {resolvedSubtitle && (
          <p className="mt-1 text-sm text-[#736554]">
            {resolvedSubtitle}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {spaces.map((space) => (
          <div
            key={space.id}
            className="flex flex-col justify-start rounded-xl border border-[#e8dfcf] bg-[#fdfbf7] p-5 shadow-xs transition-all hover:border-[#dbcbb3] hover:shadow-sm"
          >
            {/* Architectural Icon */}
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#3a4e2e]/10 text-[#2c3d23]">
              <StayIcon name={space.icon} size={24} className="text-[#2c3d23]" />
            </div>

            {/* Feature Name */}
            <h3 className="text-base font-bold text-[#1c1917]">
              {space.name}
            </h3>

            {/* Feature Description */}
            <p className="mt-2 text-sm leading-relaxed text-[#685c4e]">
              {space.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
