import React, { useState } from 'react';
import { NearbyPlace } from '../../../types/stay';
import { StayIcon } from './StayIcon';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';

interface WalkingDistanceMapProps {
  propertyName: string;
  nearbyPlaces: NearbyPlace[];
  hoveredPlaceId?: string | null;
  onHoverPlace?: (id: string | null) => void;
  centerIcon?: string;
}

export const WalkingDistanceMap: React.FC<WalkingDistanceMapProps> = ({
  propertyName,
  nearbyPlaces,
  hoveredPlaceId,
  onHoverPlace,
  centerIcon = 'riad'
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  // SVG coordinate configuration (viewBox 440 x 300)
  const width = 440;
  const height = 300;
  const centerX = width / 2;
  const centerY = height / 2 + 8;

  // Collision-free layouts for 1..6 landmarks keeping center stay label, N compass, and top-right hint clear
  const getNodeLayout = (idx: number, total: number): { x: number; y: number; labelPos: 'above' | 'below' } => {
    const layouts: Record<number, Array<{ x: number; y: number; labelPos: 'above' | 'below' }>> = {
      1: [{ x: 215, y: 56, labelPos: 'above' }],
      2: [
        { x: 94, y: 136, labelPos: 'below' },
        { x: 346, y: 136, labelPos: 'below' },
      ],
      3: [
        { x: 215, y: 56, labelPos: 'above' },
        { x: 94, y: 205, labelPos: 'below' },
        { x: 346, y: 205, labelPos: 'below' },
      ],
      4: [
        { x: 215, y: 58, labelPos: 'above' },
        { x: 88, y: 152, labelPos: 'below' },
        { x: 352, y: 152, labelPos: 'below' },
        { x: 220, y: 244, labelPos: 'below' },
      ],
      5: [
        { x: 215, y: 54, labelPos: 'above' },
        { x: 352, y: 112, labelPos: 'below' },
        { x: 334, y: 230, labelPos: 'below' },
        { x: 108, y: 230, labelPos: 'below' },
        { x: 88, y: 112, labelPos: 'below' },
      ],
      6: [
        { x: 215, y: 52, labelPos: 'above' },
        { x: 352, y: 102, labelPos: 'below' },
        { x: 352, y: 204, labelPos: 'below' },
        { x: 220, y: 248, labelPos: 'below' },
        { x: 88, y: 204, labelPos: 'below' },
        { x: 88, y: 102, labelPos: 'below' },
      ],
    };

    const preset = layouts[Math.min(6, Math.max(1, total))];
    if (preset && preset[idx]) {
      return preset[idx];
    }

    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / Math.max(1, total);
    const x = centerX + Math.cos(angle) * 135;
    const y = centerY + Math.sin(angle) * 92;
    return { x, y, labelPos: y < centerY - 40 ? 'above' : 'below' };
  };

  // Helper to get category badge colors matching mockup
  const getCategoryTheme = (category: string, index: number) => {
    switch (category.toLowerCase()) {
      case 'square':
      case 'landmark':
        return {
          bg: '#cf8257',
          lightBg: '#f8ece4',
          border: '#bc6c3e',
          text: '#ffffff',
          dot: '#cf8257'
        };
      case 'souk / market':
      case 'market':
        return {
          bg: '#94a77e',
          lightBg: '#edf2e7',
          border: '#7c9264',
          text: '#ffffff',
          dot: '#94a77e'
        };
      case 'taxi':
      case 'transport':
      case 'activity':
        return {
          bg: '#e4a838',
          lightBg: '#fbf3de',
          border: '#cb8e1e',
          text: '#ffffff',
          dot: '#e4a838'
        };
      case 'train station':
      case 'bus station':
      case 'airport':
      case 'marina':
        return {
          bg: '#6c8fa3',
          lightBg: '#e9f1f5',
          border: '#53768a',
          text: '#ffffff',
          dot: '#6c8fa3'
        };
      default: {
        const fallbacks = [
          { bg: '#cf8257', lightBg: '#f8ece4', border: '#bc6c3e', text: '#ffffff', dot: '#cf8257' },
          { bg: '#94a77e', lightBg: '#edf2e7', border: '#7c9264', text: '#ffffff', dot: '#94a77e' },
          { bg: '#e4a838', lightBg: '#fbf3de', border: '#cb8e1e', text: '#ffffff', dot: '#e4a838' },
          { bg: '#6c8fa3', lightBg: '#e9f1f5', border: '#53768a', text: '#ffffff', dot: '#6c8fa3' }
        ];
        return fallbacks[index % fallbacks.length];
      }
    }
  };

  return (
    <div className="relative w-full h-[320px] sm:h-[350px] overflow-hidden rounded-xl border border-[#e8dfcf] bg-[#f7f2e7] shadow-inner select-none">
      {/* Background illustrated map graphic: Street grid pattern */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="street-grid" width="70" height="70" patternUnits="userSpaceOnUse">
            <path
              d="M 0 20 L 70 20 M 20 0 L 20 70 M 0 55 L 70 55 M 55 0 L 55 70"
              fill="none"
              stroke="#dfd4bf"
              strokeWidth="2.5"
            />
            <circle cx="20" cy="20" r="2" fill="#d2c4ac" />
            <circle cx="55" cy="55" r="2" fill="#d2c4ac" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#street-grid)" />
        {/* Soft curving medina thoroughfares */}
        <path
          d="M -20 180 Q 140 130 220 160 T 460 140"
          fill="none"
          stroke="#fdfbf7"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M 210 -20 Q 230 140 220 320"
          fill="none"
          stroke="#fdfbf7"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M 120 320 Q 160 210 320 120"
          fill="none"
          stroke="#fdfbf7"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </svg>

      {/* Interactive Radial Graph */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Connecting dotted lines from center stay to nearby places */}
        {nearbyPlaces.map((place, idx) => {
          const pos = getNodeLayout(idx, nearbyPlaces.length);
          const isHighlighted = hoveredPlaceId === place.id || activeTooltip === place.id;

          return (
            <g key={`line-${place.id}`}>
              <line
                x1={centerX}
                y1={centerY}
                x2={pos.x}
                y2={pos.y}
                stroke={isHighlighted ? '#735738' : '#ab9b82'}
                strokeWidth={isHighlighted ? '2.5' : '1.75'}
                strokeDasharray="4 4"
                className="transition-all duration-300"
              />
            </g>
          );
        })}

        {/* Center Property Hub */}
        <g className="cursor-default">
          <circle
            cx={centerX}
            cy={centerY}
            r="23"
            fill="#344e29"
            stroke="#ffffff"
            strokeWidth="3"
            className="shadow-md"
          />
          {/* Centered Property Icon */}
          <foreignObject x={centerX - 12} y={centerY - 12} width="24" height="24">
            <div className="flex items-center justify-center w-full h-full text-white">
              <StayIcon name={centerIcon} size={16} className="text-white" />
            </div>
          </foreignObject>

          {/* Center Property Name Label Box */}
          <g transform={`translate(${centerX}, ${centerY + 34})`}>
            <rect
              x="-68"
              y="-12"
              width="136"
              height="24"
              rx="12"
              fill="#ffffff"
              stroke="#e2d8c6"
              strokeWidth="1"
              className="drop-shadow-xs"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              className="text-[11px] font-semibold fill-[#1f1b16]"
              textLength={propertyName.length > 20 ? 136 : undefined}
              lengthAdjust={propertyName.length > 20 ? 'spacingAndGlyphs' : undefined}
            >
              <title>{propertyName}</title>
              {propertyName}
            </text>
          </g>
        </g>

        {/* Peripheral Nearby Places Nodes */}
        {nearbyPlaces.map((place, idx) => {
          const pos = getNodeLayout(idx, nearbyPlaces.length);
          const theme = getCategoryTheme(place.category, idx);
          const isHighlighted = hoveredPlaceId === place.id || activeTooltip === place.id;
          const pillX = Math.max(74, Math.min(width - 74, pos.x));
          const pillY = pos.labelPos === 'above' ? Math.max(24, pos.y - 28) : Math.min(height - 20, pos.y + 27);

          return (
            <g
              key={`node-${place.id}`}
              className="cursor-pointer transition-transform duration-300 group"
              onMouseEnter={() => {
                setActiveTooltip(place.id);
                onHoverPlace?.(place.id);
              }}
              onMouseLeave={() => {
                setActiveTooltip(null);
                onHoverPlace?.(null);
              }}
            >
              {/* Ripple / pulse when highlighted */}
              {isHighlighted && (
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="26"
                  fill={theme.lightBg}
                  opacity="0.8"
                  className="animate-pulse"
                />
              )}

              {/* Node Icon Circle */}
              <circle
                cx={pos.x}
                cy={pos.y}
                r={isHighlighted ? '20' : '18'}
                fill={theme.bg}
                stroke="#ffffff"
                strokeWidth="2.5"
                className="drop-shadow-sm transition-all duration-200"
              />

              <foreignObject
                x={pos.x - (isHighlighted ? 12 : 10)}
                y={pos.y - (isHighlighted ? 12 : 10)}
                width={isHighlighted ? 24 : 20}
                height={isHighlighted ? 24 : 20}
              >
                <div className="flex items-center justify-center w-full h-full text-white">
                  <StayIcon
                    name={place.icon || place.category}
                    size={isHighlighted ? 15 : 13}
                    className="text-white"
                  />
                </div>
              </foreignObject>

              {/* Place Name & Time Label Pill */}
              {(() => {
                const mins = place.travel_time_minutes ?? place.walking_time_minutes;
                const mode = place.travel_mode ?? (mins > 35 ? 'drive' : 'walk');
                const modeShort = mode === 'drive' ? ui.logistics.minDriveShort(mins) : ui.logistics.minWalkShort(mins);
                const fullLabel = `${place.name} · ${modeShort}`;
                return (
                  <g transform={`translate(${pillX}, ${pillY})`}>
                    <rect
                      x="-68"
                      y="-11"
                      width="136"
                      height="22"
                      rx="11"
                      fill="#ffffff"
                      stroke={isHighlighted ? theme.border : '#e2d8c6'}
                      strokeWidth={isHighlighted ? '1.5' : '1'}
                      className="drop-shadow-xs transition-colors"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      textLength={fullLabel.length > 22 ? 124 : undefined}
                      lengthAdjust={fullLabel.length > 22 ? 'spacingAndGlyphs' : undefined}
                      className={`text-[10.5px] ${
                        isHighlighted ? 'font-bold fill-[#1c1917]' : 'font-medium fill-[#3a3227]'
                      }`}
                    >
                      <title>{fullLabel}</title>
                      {place.name} · {modeShort}
                    </text>
                  </g>
                );
              })()}
            </g>
          );
        })}
      </svg>

      {/* Compass Needle (Bottom Left) */}
      <div className="absolute bottom-3 left-3.5 z-10 flex flex-col items-center justify-center rounded-md bg-[#faf7f0]/90 px-2 py-1 border border-[#e5dcce] shadow-xs">
        <span className="text-[10px] font-bold text-[#b45309] leading-none">▲</span>
        <span className="text-[10px] font-bold tracking-widest text-[#5c4e3e]">{ui.logistics.northLetter}</span>
      </div>

      {/* Map Interactive Hint */}
      <div className="absolute top-3 right-3 z-10 rounded-full bg-[#faf7f0]/90 px-2.5 py-0.5 border border-[#e5dcce] text-[10px] font-medium text-[#766755]">
        {ui.logistics.interactiveRadiusGraph}
      </div>
    </div>
  );
};
