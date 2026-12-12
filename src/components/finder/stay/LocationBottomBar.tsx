import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { PropertyLocation } from '../../../types/stay';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';

interface LocationBottomBarProps {
  location: PropertyLocation;
  propertyName: string;
}

export const LocationBottomBar: React.FC<LocationBottomBarProps> = ({
  location,
  propertyName
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang);

  const handleOpenMap = () => {
    if (location.directions_url) {
      window.open(location.directions_url, '_blank', 'noopener,noreferrer');
    } else {
      const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${propertyName}, ${location.exact_address}`
      )}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section className="mb-14 w-full">
      <div className="mm-tactile-card !rounded-2xl p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Left Address Info */}
        <div className="flex items-center gap-3.5">
          <div className="mm-icon-tile !w-10 !h-10 !rounded-xl shrink-0 bg-[#EEF2E6] border border-[#D4DEC2] text-[#5E6D3B]">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#1F241D]">
              {ui.stay.locationBar.title}
            </h3>
            <p className="text-sm text-[#615B52]">
              {location.exact_address}
            </p>
          </div>
        </div>

        {/* Right CTA Button */}
        <button
          onClick={handleOpenMap}
          className="mm-btn-olive px-6 py-2.5 rounded-xl text-sm active:scale-98 cursor-pointer self-start sm:self-auto"
        >
          <ExternalLink className="w-4 h-4" />
          <span>{ui.stay.locationBar.openExactLocation}</span>
        </button>
      </div>
    </section>
  );
};
