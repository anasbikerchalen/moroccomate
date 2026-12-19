import React, { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { ShopNearbyPlace } from '../../../types/shop';
import { StayIcon } from '../stay/StayIcon';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';

interface ShopNearbySectionProps {
  shopName: string;
  nearbyPlaces: ShopNearbyPlace[];
  originCoords?: { lat: number; lng: number };
  title?: string;
  subtitle?: string;
}

interface RadarSlot {
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: 'middle' | 'start' | 'end';
}

function truncateRadarLabel(label: string, maxChars = 22): string {
  const clean = label.trim();
  if (clean.length <= maxChars) return clean;
  return `${clean.slice(0, maxChars - 1).trimEnd()}…`;
}

export const ShopNearbySection: React.FC<ShopNearbySectionProps> = ({
  shopName,
  nearbyPlaces,
  originCoords,
  title,
  subtitle,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang).shop.sections;
  const [hoveredPlaceId, setHoveredPlaceId] = useState<string | null>(null);

  if (!Array.isArray(nearbyPlaces) || nearbyPlaces.length === 0) return null;

  const getTheme = (category: string, index: number) => {
    switch (category.toLowerCase()) {
      case 'square':
      case 'landmark':
        return { bg: '#c97a52', lightBg: '#faede7', border: '#b86840', text: '#ffffff' };
      case 'souk':
      case 'market':
        return { bg: '#94a77e', lightBg: '#edf2e7', border: '#7c9264', text: '#ffffff' };
      case 'taxi':
      case 'transport':
        return { bg: '#e4a838', lightBg: '#fbf3de', border: '#cb8e1e', text: '#ffffff' };
      case 'cafe':
      case 'restaurant':
        return { bg: '#a07855', lightBg: '#f4ede6', border: '#895e3a', text: '#ffffff' };
      default: {
        const fallbacks = [
          { bg: '#c97a52', lightBg: '#faede7', border: '#b86840', text: '#ffffff' },
          { bg: '#94a77e', lightBg: '#edf2e7', border: '#7c9264', text: '#ffffff' },
          { bg: '#e4a838', lightBg: '#fbf3de', border: '#cb8e1e', text: '#ffffff' },
          { bg: '#a07855', lightBg: '#f4ede6', border: '#895e3a', text: '#ffffff' },
        ];
        return fallbacks[index % fallbacks.length];
      }
    }
  };

  const width = 440;
  const height = 310;
  const centerX = width / 2;
  const centerY = height / 2 - 4;

  // Carefully spaced cardinal slots so side labels sit cleanly below pins without crossing the center hub or frame edges
  const defaultSlots: RadarSlot[] = [
    { x: centerX, y: 66, labelX: 0, labelY: -40, anchor: 'middle' },
    { x: 92, y: centerY - 2, labelX: 0, labelY: 36, anchor: 'middle' },
    { x: width - 92, y: centerY - 2, labelX: 0, labelY: 36, anchor: 'middle' },
    { x: centerX, y: height - 74, labelX: 0, labelY: 36, anchor: 'middle' },
  ];

  const getSlot = (idx: number): RadarSlot => {
    if (defaultSlots[idx]) return defaultSlots[idx];
    const angle = (idx * 2 * Math.PI) / nearbyPlaces.length;
    const x = centerX + Math.cos(angle) * 128;
    const y = centerY + Math.sin(angle) * 86;
    const isTop = y < centerY - 20;
    return {
      x,
      y,
      labelX: 0,
      labelY: isTop ? -40 : 36,
      anchor: 'middle',
    };
  };

  const isDrivePlace = (place: ShopNearbyPlace) =>
    place.travel_mode === 'drive' || (place.travel_time_minutes ?? place.walking_minutes) > 35;

  const formatTravelTime = (place: ShopNearbyPlace) => {
    const mins = place.travel_time_minutes ?? place.walking_minutes;
    return isDrivePlace(place) ? ui.minDrive(mins) : ui.minWalk(mins);
  };

  const buildDirectionsHref = (place: ShopNearbyPlace) => {
    const hasDestCoords =
      Number.isFinite(place.latitude) &&
      Number.isFinite(place.longitude) &&
      place.latitude !== 0 &&
      place.longitude !== 0;

    if (originCoords && hasDestCoords) {
      const mode = isDrivePlace(place) ? 'driving' : 'walking';
      return `https://www.google.com/maps/dir/?api=1&origin=${originCoords.lat},${originCoords.lng}&destination=${place.latitude},${place.longitude}&travelmode=${mode}`;
    }
    if (hasDestCoords) {
      return `https://www.google.com/maps/search/?api=1&query=${place.latitude},${place.longitude}`;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name)}`;
  };

  return (
    <section className="rounded-2xl border border-[#ece4d5] bg-white p-6 sm:p-7 shadow-2xs">
      <div className="flex items-start gap-3.5 mb-5">
        <div className="flex h-8 w-8 items-center justify-center text-[#1c1917]">
          <MapPin className="w-6 h-6 stroke-[1.75]" />
        </div>
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1c1917]">
            {title || ui.nearbyTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#786b5b] mt-0.5">
            {subtitle || ui.nearbySubtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-7">
          <div className="relative w-full h-[270px] sm:h-[305px] overflow-hidden rounded-xl border border-[#e8dfcf] bg-[#f8f3e8] shadow-inner select-none">
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern id="shop-street-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path
                    d="M 0 18 L 60 18 M 18 0 L 18 60 M 0 45 L 60 45 M 45 0 L 45 60"
                    fill="none"
                    stroke="#ded1ba"
                    strokeWidth="2"
                  />
                  <circle cx="18" cy="18" r="1.5" fill="#cfc2aa" />
                  <circle cx="45" cy="45" r="1.5" fill="#cfc2aa" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#shop-street-grid)" />
              <path
                d="M -20 150 Q 140 110 220 150 T 460 140"
                fill="none"
                stroke="#fffefb"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M 220 -20 Q 235 140 220 330"
                fill="none"
                stroke="#fffefb"
                strokeWidth="12"
                strokeLinecap="round"
              />
            </svg>

            <svg
              className="absolute inset-0 w-full h-full"
              viewBox={`0 0 ${width} ${height}`}
              preserveAspectRatio="xMidYMid meet"
            >
              {nearbyPlaces.map((place, idx) => {
                const pos = getSlot(idx);
                const isHighlighted = hoveredPlaceId === place.id;

                return (
                  <line
                    key={`line-${place.id}`}
                    x1={centerX}
                    y1={centerY}
                    x2={pos.x}
                    y2={pos.y}
                    stroke={isHighlighted ? '#6b4d2e' : '#a8987f'}
                    strokeWidth={isHighlighted ? '2.5' : '1.75'}
                    strokeDasharray="4 4"
                    className="transition-all duration-300"
                  />
                );
              })}

              <g className="cursor-default" aria-label={shopName}>
                <circle
                  cx={centerX}
                  cy={centerY}
                  r="22"
                  fill="#2e4c34"
                  stroke="#ffffff"
                  strokeWidth="3"
                  className="shadow-sm"
                />
                <foreignObject x={centerX - 10} y={centerY - 10} width="20" height="20">
                  <div className="flex items-center justify-center w-full h-full text-white">
                    <StayIcon name="souk" size={14} className="text-white" />
                  </div>
                </foreignObject>
              </g>

              {nearbyPlaces.map((place, idx) => {
                const pos = getSlot(idx);
                const theme = getTheme(place.category, idx);
                const isHighlighted = hoveredPlaceId === place.id;
                const mapsHref = buildDirectionsHref(place);
                const travelLabel = formatTravelTime(place);
                const displayName = truncateRadarLabel(place.name);

                return (
                  <a
                    key={`node-${place.id}`}
                    href={mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${place.name} — ${travelLabel}`}
                    className="cursor-pointer focus:outline-none"
                    onMouseEnter={() => setHoveredPlaceId(place.id)}
                    onMouseLeave={() => setHoveredPlaceId(null)}
                    onFocus={() => setHoveredPlaceId(place.id)}
                    onBlur={() => setHoveredPlaceId(null)}
                  >
                    <title>{`${place.name} (${travelLabel})`}</title>
                    <g className="transition-all duration-200">
                      {isHighlighted && (
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r="25"
                          fill={theme.lightBg}
                          opacity="0.85"
                          className="animate-pulse"
                        />
                      )}
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isHighlighted ? '19' : '17'}
                        fill={theme.bg}
                        stroke="#ffffff"
                        strokeWidth="2.5"
                        className="drop-shadow-xs transition-transform"
                      />
                      <foreignObject x={pos.x - 9} y={pos.y - 9} width="18" height="18">
                        <div className="flex items-center justify-center w-full h-full text-white">
                          <StayIcon name={place.icon || place.category} size={13} className="text-white" />
                        </div>
                      </foreignObject>
                      <g transform={`translate(${pos.x + pos.labelX}, ${pos.y + pos.labelY})`}>
                        <text
                          x="0"
                          y="0"
                          textAnchor={pos.anchor}
                          style={{
                            paintOrder: 'stroke',
                            stroke: '#f8f3e8',
                            strokeWidth: 4,
                            strokeLinejoin: 'round',
                          }}
                          className={`text-[11px] select-none ${
                            isHighlighted ? 'font-bold fill-[#1c1917]' : 'font-semibold fill-[#342b22]'
                          }`}
                        >
                          {displayName}
                        </text>
                        <text
                          x="0"
                          y="13"
                          textAnchor={pos.anchor}
                          style={{
                            paintOrder: 'stroke',
                            stroke: '#f8f3e8',
                            strokeWidth: 3.5,
                            strokeLinejoin: 'round',
                          }}
                          className="text-[10px] fill-[#6f6150] font-medium select-none"
                        >
                          {travelLabel}
                        </text>
                      </g>
                    </g>
                  </a>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col gap-3">
          {nearbyPlaces.map((place, idx) => {
            const theme = getTheme(place.category, idx);
            const isHighlighted = hoveredPlaceId === place.id;
            const mapsHref = buildDirectionsHref(place);

            return (
              <a
                key={place.id}
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredPlaceId(place.id)}
                onMouseLeave={() => setHoveredPlaceId(null)}
                onFocus={() => setHoveredPlaceId(place.id)}
                onBlur={() => setHoveredPlaceId(null)}
                className={`group flex items-center justify-between gap-3 p-2.5 rounded-xl transition-all cursor-pointer ${
                  isHighlighted ? 'bg-[#f6efe4] ring-1 ring-[#c2842e]' : 'hover:bg-[#faf5ec]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-2xs"
                    style={{ backgroundColor: theme.bg }}
                  >
                    <StayIcon name={place.icon || place.category} size={18} className="text-white" />
                  </div>
                  <span className="text-sm font-semibold text-[#1c1917] group-hover:text-[#5E6D3B] transition-colors truncate">
                    {place.name}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#7a6a57] whitespace-nowrap tabular-nums shrink-0">
                  <span>{formatTravelTime(place)}</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-75 transition-opacity" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
