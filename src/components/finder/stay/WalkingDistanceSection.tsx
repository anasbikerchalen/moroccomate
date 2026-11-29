import React, { useState } from 'react';
import { Car, Footprints } from 'lucide-react';
import { NearbyPlace } from '../../../types/stay';
import { formatNearbyTravelLabel } from '../../../engine/proximityEngine';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';
import { StayIcon } from './StayIcon';
import { WalkingDistanceMap } from './WalkingDistanceMap';

interface WalkingDistanceSectionProps {
  propertyName: string;
  nearbyPlaces: NearbyPlace[];
}

export const WalkingDistanceSection: React.FC<WalkingDistanceSectionProps> = ({
  propertyName,
  nearbyPlaces
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang);
  const [hoveredPlaceId, setHoveredPlaceId] = useState<string | null>(null);

  if (!Array.isArray(nearbyPlaces) || nearbyPlaces.length === 0) return null;

  const getLocalizedCategoryLabel = (category: string) => {
    const key = String(category || '').toLowerCase().trim();
    const cats = ui.stay.nearby.categories;
    if (key === 'square') return cats.square;
    if (key === 'souk / market' || key === 'market') return cats.market;
    if (key === 'taxi' || key === 'transport') return cats.taxi;
    if (key === 'train station') return cats.trainStation;
    if (key === 'bus station') return cats.busStation;
    if (key === 'airport') return cats.airport;
    if (key === 'marina') return cats.marina;
    if (key === 'landmark') return cats.landmark;
    if (key === 'beach') return cats.beach;
    if (key === 'park') return cats.park;
    if (key === 'mosque') return cats.mosque;
    if (key === 'museum') return cats.museum;
    if (key === 'golf') return cats.golf;
    if (key === 'entertainment') return cats.entertainment;
    if (key === 'other') return cats.other;
    return category;
  };

  // Category visual presets matching Morocco Finder design
  const getCategoryTheme = (category: string, index: number) => {
    switch (category.toLowerCase()) {
      case 'square':
      case 'landmark':
        return {
          bg: 'bg-[#cf8257]',
          text: 'text-white'
        };
      case 'souk / market':
      case 'market':
        return {
          bg: 'bg-[#94a77e]',
          text: 'text-white'
        };
      case 'taxi':
      case 'transport':
      case 'activity':
        return {
          bg: 'bg-[#e4a838]',
          text: 'text-white'
        };
      case 'train station':
      case 'bus station':
      case 'airport':
      case 'marina':
        return {
          bg: 'bg-[#6c8fa3]',
          text: 'text-white'
        };
      default: {
        const palettes = [
          { bg: 'bg-[#cf8257]', text: 'text-white' },
          { bg: 'bg-[#94a77e]', text: 'text-white' },
          { bg: 'bg-[#e4a838]', text: 'text-white' },
          { bg: 'bg-[#6c8fa3]', text: 'text-white' }
        ];
        return palettes[index % palettes.length];
      }
    }
  };

  return (
    <section className="mb-12 w-full">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Walking Distance Map Graph */}
        <div className="lg:col-span-7">
          {/* Header Title & Subtitle */}
          {(() => {
            const hasDrive = nearbyPlaces.some((p) => p.travel_mode === 'drive' || (p.travel_time_minutes ?? p.walking_time_minutes) > 35);
            return (
              <div className="mb-4 flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#b45309]/10 text-[#a14006]">
                  <Footprints className="w-5 h-5 text-[#a14006]" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-bold tracking-tight text-[#1c1917]">
                    {hasDrive ? ui.stay.nearby.landmarksTitle : ui.stay.nearby.walkingTitle}
                  </h2>
                  <p className="text-sm text-[#736554]">
                    {hasDrive ? ui.stay.nearby.driveSubtitle : ui.stay.nearby.walkSubtitle}
                  </p>
                </div>
              </div>
            );
          })()}

          {/* Interactive Illustrated Map Canvas */}
          <WalkingDistanceMap
            propertyName={propertyName}
            nearbyPlaces={nearbyPlaces}
            hoveredPlaceId={hoveredPlaceId}
            onHoverPlace={setHoveredPlaceId}
          />
        </div>

        {/* Right Column: "What's nearby" List */}
        <div className="flex flex-col justify-start lg:col-span-5 lg:pl-2">
          <h3 className="mb-4 font-serif text-2xl font-bold tracking-tight text-[#1c1917]">
            {ui.stay.nearby.whatsNearby}
          </h3>

          <div className="divide-y divide-[#ece3d4] rounded-xl border border-[#e8dfcf] bg-[#fdfbf7] shadow-xs">
            {nearbyPlaces.map((place, idx) => {
              const theme = getCategoryTheme(place.category, idx);
              const isHovered = hoveredPlaceId === place.id;

              return (
                <div
                  key={place.id}
                  onMouseEnter={() => setHoveredPlaceId(place.id)}
                  onMouseLeave={() => setHoveredPlaceId(null)}
                  className={`flex items-center justify-between p-4 transition-all duration-200 cursor-pointer ${
                    isHovered ? 'bg-[#f4ece0]' : 'hover:bg-[#f8f3eb]'
                  }`}
                >
                  {/* Left: Avatar Icon + Name + Category */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-xs ${theme.bg} ${theme.text}`}
                    >
                      <StayIcon
                        name={place.icon || place.category}
                        size={20}
                        className="text-white"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-base font-semibold text-[#1c1917] truncate">
                        {place.name}
                      </h4>
                      <p className="text-xs text-[#786b5b] truncate">
                        {getLocalizedCategoryLabel(place.category)}
                      </p>
                    </div>
                  </div>

                  {/* Right: Walk or Drive Icon + Minutes */}
                  <div className="flex shrink-0 items-center gap-1.5 pl-3 text-sm font-semibold text-[#302820] tabular-nums">
                    {(place.travel_mode === 'drive' || (place.travel_time_minutes ?? place.walking_time_minutes) > 35) ? (
                      <Car className="w-4 h-4 text-[#8a7a69]" />
                    ) : (
                      <Footprints className="w-4 h-4 text-[#8a7a69]" />
                    )}
                    <span>{formatNearbyTravelLabel(place, lang)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
