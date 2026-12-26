import React, { useEffect, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import * as Accordion from '@radix-ui/react-accordion';
import {
  ArrowRight,
  ArrowUpRight,
  Bus,
  CaretDown,
  Clock,
  DeviceMobile,
  Horse,
  Info,
  MapPinLine,
  MoonStars,
  NavigationArrow,
  PersonSimpleWalk,
  SuitcaseRolling,
  Taxi,
  Train,
  WarningOctagon,
} from '@phosphor-icons/react';
import { cn } from '../../utils/cn';
import type {
  MoveAroundMode,
  MoveAroundResolution,
  TransportAdvice,
  TransportOptionItem,
  TransportPrice,
} from '../../move-around';
import {
  getModeArtwork,
  getNeighborhoodArtwork,
  splitHeadlineAndBullets,
  splitTextToBullets,
  TransportGraphicFrame,
} from './transportGraphics';
import DriverCardDialog from './DriverCardDialog';

interface MoveAroundResultPanelProps {
  resolution: MoveAroundResolution;
  compact?: boolean;
  onSelectFallbackOrigin?: (neighborhood: string) => void;
}

const MODE_LABELS: Record<MoveAroundMode, string> = {
  walk: 'Walk',
  'petit-taxi': 'Petit Taxi',
  'grand-taxi': 'Grand Taxi',
  'ride-app': 'Ride App',
  tram: 'Tram',
  'city-bus': 'City Bus',
  train: 'Train',
  'ctm-bus': 'CTM Coach',
  'supratours-bus': 'Supratours',
  'other-bus': 'Coach',
  'private-transfer': 'Private Transfer',
  'rental-car': 'Rental Car',
  shuttle: 'Shuttle',
  caleche: 'Calèche',
  ferry: 'Ferry',
};

function ModeIcon({
  mode,
  className,
}: {
  mode: MoveAroundMode;
  className?: string;
}) {
  switch (mode) {
    case 'walk':
      return <PersonSimpleWalk weight="duotone" className={className} />;
    case 'ride-app':
      return <DeviceMobile weight="duotone" className={className} />;
    case 'city-bus':
    case 'ctm-bus':
    case 'supratours-bus':
    case 'other-bus':
    case 'shuttle':
      return <Bus weight="duotone" className={className} />;
    case 'train':
    case 'tram':
      return <Train weight="duotone" className={className} />;
    case 'caleche':
      return <Horse weight="duotone" className={className} />;
    default:
      return <Taxi weight="duotone" className={className} />;
  }
}

function AdviceIcon({
  type,
  className,
}: {
  type: TransportAdvice['type'];
  className?: string;
}) {
  switch (type) {
    case 'scam-alert':
    case 'warning':
    case 'safety':
      return <WarningOctagon weight="duotone" className={className} />;
    case 'luggage':
      return <SuitcaseRolling weight="duotone" className={className} />;
    case 'night':
      return <MoonStars weight="duotone" className={className} />;
    default:
      return <Info weight="duotone" className={className} />;
  }
}

function formatPriceRange(price: TransportPrice): string {
  if (typeof price.fixed === 'number') {
    return price.fixed === 0 ? '0 MAD' : `${price.fixed} MAD`;
  }
  if (typeof price.min === 'number' && typeof price.max === 'number') {
    if (price.min === price.max) {
      return `${price.min} MAD`;
    }
    return `${price.min}–${price.max} MAD`;
  }
  if (typeof price.min === 'number') {
    return `From ${price.min} MAD`;
  }
  if (typeof price.max === 'number') {
    return `Up to ${price.max} MAD`;
  }
  return 'Check fare';
}

function formatPriceUnit(unit?: TransportPrice['unit']): string {
  switch (unit) {
    case 'per-person':
      return 'per person';
    case 'per-seat':
      return 'per seat';
    case 'per-car':
      return 'per car';
    case 'per-day':
      return 'per day';
    case 'estimate':
      return 'estimate';
    case 'per-ride':
      return 'per ride';
    default:
      return '';
  }
}

function formatDuration(
  duration?: TransportOptionItem['durationMinutes']
): string {
  if (!duration) return '';
  if (typeof duration.min === 'number' && typeof duration.max === 'number') {
    return duration.min === duration.max
      ? `${duration.min} min`
      : `${duration.min}–${duration.max} min`;
  }
  if (typeof duration.min === 'number') return `${duration.min}+ min`;
  if (typeof duration.max === 'number') return `~${duration.max} min`;
  return '';
}

function getAdviceToneClass(type: TransportAdvice['type']): string {
  switch (type) {
    case 'scam-alert':
    case 'warning':
      return 'text-[#B4441F]';
    case 'safety':
      return 'text-[#8B6217]';
    case 'night':
      return 'text-[#1D3549]';
    default:
      return 'text-[#1F4B34]';
  }
}

function getCarAccessLabel(carAccess?: string): string {
  if (carAccess === 'pedestrian-only') return 'Pedestrian interior · perimeter gates';
  if (carAccess === 'partial') return 'Partial car access · edge drop-offs';
  if (carAccess === 'full') return 'Direct door-to-door car access';
  return '';
}

export const MoveAroundResultPanel: React.FC<MoveAroundResultPanelProps> = ({
  resolution,
  compact = false,
  onSelectFallbackOrigin,
}) => {
  const recommendedId =
    resolution.options.find((o) => o.recommended)?.id ??
    resolution.options[0]?.id ??
    '';

  const [activeOptionTab, setActiveOptionTab] = useState<string>(recommendedId);
  const [driverCardOpen, setDriverCardOpen] = useState(false);

  useEffect(() => {
    setActiveOptionTab(recommendedId);
  }, [recommendedId, resolution.headline]);

  if (resolution.isEmptyDraft || resolution.options.length === 0) {
    return (
      <div className="border-y border-[#DFD2BC] py-8 px-4 text-center space-y-3">
        <NavigationArrow
          weight="duotone"
          className="w-8 h-8 text-[#C85A32] mx-auto"
        />
        <h3 className="font-display text-xl font-semibold text-[#173042]">
          Route Corridor Not Researched Yet
        </h3>
        <p className="font-sans text-sm text-[#625950] max-w-md mx-auto">
          {resolution.destination.cityId.toLowerCase() === 'agadir'
            ? 'All 153 Agadir corridors (16 quarters plus AGA Airport and Bus Station) are live—pick a quick beachfront route below.'
            : 'All 325 Marrakech corridors (all Medina quarters, Guéliz, Hivernage, and hubs) are live—pick a quick hub route below.'}
        </p>
        {onSelectFallbackOrigin && (
          <div className="pt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {(resolution.destination.cityId.toLowerCase() === 'agadir'
              ? ['Marina Agadir', 'Founty (Baie des Palmiers)', 'Talborjt', 'Anza Plage']
              : ['Guéliz', 'Hivernage', 'Majorelle', 'Kasbah']
            ).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => onSelectFallbackOrigin(q)}
                className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1F4B34] hover:text-[#C85A32] border-b border-[#1F4B34]/40 hover:border-[#C85A32] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>
                  {q} →{' '}
                  {resolution.destination.cityId.toLowerCase() === 'agadir'
                    ? 'Secteur Balnéaire'
                    : 'Jemaa el-Fna'}
                </span>
                <ArrowRight weight="bold" className="w-3.5 h-3.5" />
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  const carAccessLabel = getCarAccessLabel(resolution.zone?.carAccess);
  const originName =
    resolution.origin.neighborhood || resolution.origin.cityName || 'Start';
  const destName =
    resolution.destination.neighborhood || resolution.destination.placeName;
  const originArt = getNeighborhoodArtwork(originName);
  const destArt = getNeighborhoodArtwork(destName);
  const summaryParts = splitHeadlineAndBullets(resolution.summary, 2);

  const firstDistance = resolution.options.find(
    (o) => typeof o.distanceKm === 'number'
  )?.distanceKm;
  const minTimes = resolution.options
    .map((o) => o.durationMinutes?.min)
    .filter((n): n is number => typeof n === 'number');
  const fastestMin = minTimes.length > 0 ? Math.min(...minTimes) : null;

  const effectiveTab = resolution.options.some((o) => o.id === activeOptionTab)
    ? activeOptionTab
    : recommendedId;

  const activeOption = resolution.options.find((o) => o.id === effectiveTab);

  return (
    <div className="space-y-8">
      {/* 1. UNBOXED VISUAL CORRIDOR STRIP (Hairline Bounded, Artwork Anchored) */}
      <div className="border-y border-[#DFD2BC] bg-[#F7F1E6]/45 px-3 sm:px-5 py-5 space-y-4">
        <div
          className={cn(
            'grid gap-4 items-center',
            compact
              ? 'grid-cols-1 sm:grid-cols-[1fr_auto_1fr]'
              : 'grid-cols-1 md:grid-cols-[1fr_auto_1fr]'
          )}
        >
          {/* Origin Visual Anchor */}
          <div className="flex items-center gap-3.5 min-w-0">
            <TransportGraphicFrame
              src={originArt.src}
              alt={`${originName} area`}
              className="w-16 h-14 sm:w-20 sm:h-16 rounded-lg border border-[#DFD2BC] shrink-0"
            />
            <div className="min-w-0">
              <span className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E5B37]">
                Depart From
              </span>
              <p className="font-display text-xl sm:text-2xl font-semibold text-[#173042] truncate">
                {originName}
              </p>
              <p className="font-sans text-xs text-[#625950] truncate">
                {originArt.districtType} · {originArt.shortCue}
              </p>
            </div>
          </div>

          {/* Center SVG Transit Track Metrics */}
          <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-1.5 px-2 py-2 sm:py-0 border-y sm:border-y-0 border-[#E5D9C5] text-center">
            <div className="flex items-center gap-2 text-xs font-bold text-[#173042] tabular-nums">
              {typeof firstDistance === 'number' && (
                <span>~{firstDistance.toFixed(1)} km</span>
              )}
              {fastestMin !== null && (
                <>
                  {typeof firstDistance === 'number' && (
                    <span aria-hidden="true" className="text-[#C8BFB2]">
                      ·
                    </span>
                  )}
                  <span>{fastestMin}+ min</span>
                </>
              )}
            </div>
            <div
              className="flex items-center gap-1.5 text-[#C85A32]"
              aria-hidden="true"
            >
              <span className="w-2 h-2 rounded-full border-2 border-[#C85A32] bg-[#FAF7F2]" />
              <span className="w-10 sm:w-14 h-px bg-[#C85A32]/50" />
              <ArrowRight weight="bold" className="w-4 h-4" />
            </div>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#625950] tabular-nums">
              {resolution.options.length} modes
            </span>
          </div>

          {/* Destination Visual Anchor */}
          <div className="flex items-center gap-3.5 min-w-0 md:justify-end">
            <TransportGraphicFrame
              src={destArt.src}
              alt={`${destName} area`}
              className="w-16 h-14 sm:w-20 sm:h-16 rounded-lg border border-[#DFD2BC] shrink-0 md:order-2"
            />
            <div className="min-w-0 md:text-right">
              <span className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F4B34]">
                Arrive At
              </span>
              <p className="font-display text-xl sm:text-2xl font-semibold text-[#173042] truncate">
                {destName}
              </p>
              <p className="font-sans text-xs text-[#625950] truncate">
                {carAccessLabel || `${destArt.districtType} · ${destArt.shortCue}`}
              </p>
            </div>
          </div>
        </div>

        {/* Scannable Route Takeaway + Drop-off Gates Strip */}
        {(summaryParts.lead ||
          resolution.zone?.nearestDropOffGates?.length ||
          resolution.categoryNote) && (
          <div className="pt-3.5 border-t border-[#DFD2BC] grid grid-cols-1 lg:grid-cols-[1.3fr_0.9fr] gap-4 items-start">
            <div className="space-y-1.5">
              {summaryParts.lead && (
                <p className="font-sans text-sm font-medium text-[#173042] leading-snug">
                  {summaryParts.lead}
                </p>
              )}
              {summaryParts.bullets.length > 0 && (
                <ul className="space-y-1">
                  {summaryParts.bullets.map((b, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-[#4C4339] leading-snug"
                    >
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C85A32] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="space-y-1.5 text-xs lg:border-l lg:border-[#DFD2BC] lg:pl-4">
              {resolution.zone?.nearestDropOffGates &&
                resolution.zone.nearestDropOffGates.length > 0 && (
                  <div className="text-[#3F372E] leading-snug">
                    <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[11px] text-[#8E5B37] mr-1.5">
                      <MapPinLine weight="duotone" className="w-3.5 h-3.5" />
                      Drop-off gates:
                    </span>
                    <span>
                      {resolution.zone.nearestDropOffGates.slice(0, 4).join(' · ')}
                    </span>
                  </div>
                )}

              {resolution.categoryNote && (
                <div className="text-[#29231F] leading-snug">
                  <span className="font-bold text-[#173042] capitalize">
                    {resolution.destination.category.replace(/-/g, ' ')} tip:{' '}
                  </span>
                  <span className="text-[#4C4339]">
                    {splitTextToBullets(resolution.categoryNote, 2).join(' · ')}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 2. RADIX TABS MODE SPOTLIGHT (Visual Boarding-Pass Board, Not Card Stack) */}
      <Tabs.Root
        value={effectiveTab}
        onValueChange={setActiveOptionTab}
        className="space-y-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#6A5E52]">
            Select Mode to Inspect ({resolution.options.length})
          </h4>
          <span className="font-sans text-xs text-[#7A6F64]">
            Best pick first · tap any tab
          </span>
        </div>

        {/* Horizontal Visual Transit Mode Dock */}
        <Tabs.List
          aria-label="Transport options"
          className="flex overflow-x-auto border-y border-[#DFD2BC] divide-x divide-[#DFD2BC] -mx-1 px-1 sm:mx-0 sm:px-0"
        >
          {resolution.options.map((opt) => {
            const priceText = formatPriceRange(opt.price);
            const durText = formatDuration(opt.durationMinutes);
            return (
              <Tabs.Trigger
                key={opt.id}
                value={opt.id}
                className={cn(
                  'group relative min-h-[68px] flex-1 min-w-[140px] sm:min-w-[155px] px-3.5 py-2.5 text-left transition-colors cursor-pointer shrink-0',
                  'bg-[#FAF7F2] hover:bg-[#F3EBE0] data-[state=active]:bg-[#FFFDF9]',
                  'border-b-[3px] border-b-transparent data-[state=active]:border-b-[#C85A32] focus:outline-none'
                )}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#786A5B] group-data-[state=active]:text-[#C85A32]">
                    <ModeIcon mode={opt.mode} className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      {MODE_LABELS[opt.mode] || opt.mode}
                    </span>
                  </span>
                  {opt.recommended && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1F4B34] whitespace-nowrap">
                      Best
                    </span>
                  )}
                </div>

                <div className="flex items-baseline justify-between gap-2 tabular-nums">
                  <span className="font-sans text-sm sm:text-base font-extrabold text-[#173042] whitespace-nowrap">
                    {priceText}
                  </span>
                  {durText && (
                    <span className="font-sans text-[11px] font-medium text-[#625950] whitespace-nowrap">
                      {durText}
                    </span>
                  )}
                </div>
              </Tabs.Trigger>
            );
          })}
        </Tabs.List>

        {/* Active Boarding-Pass Sheet */}
        {resolution.options.map((option) => {
          const durationText = formatDuration(option.durationMinutes);
          const priceText = formatPriceRange(option.price);
          const unitText = formatPriceUnit(option.price.unit);
          const artwork = getModeArtwork(option.mode);
          const optionSummary = splitHeadlineAndBullets(option.info, 2);
          const fareBullets = splitTextToBullets(option.price.priceNote, 2);

          return (
            <Tabs.Content
              key={option.id}
              value={option.id}
              className="focus:outline-none"
            >
              <div
                className={cn(
                  'grid gap-6 items-start pb-6 border-b border-[#DFD2BC]',
                  compact
                    ? 'grid-cols-1 md:grid-cols-[240px_1fr]'
                    : 'grid-cols-1 lg:grid-cols-[300px_1fr]'
                )}
              >
                {/* Left Column: Visual Artwork + Big Editorial Fare Index */}
                <div className="space-y-3">
                  <TransportGraphicFrame
                    src={artwork.src}
                    alt={artwork.alt}
                    mode={option.mode}
                    className="w-full aspect-[16/10] rounded-lg border border-[#DFD2BC]"
                  />

                  <div className="flex items-baseline justify-between gap-3 pt-1 border-b border-[#E5D9C5] pb-2.5">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#8E5B37]">
                        Typical Fare
                      </span>
                      <span className="font-display text-3xl font-bold text-[#173042] tabular-nums leading-none">
                        {priceText}
                      </span>
                    </div>
                    {unitText && (
                      <span className="text-xs font-medium text-[#625950] tabular-nums">
                        {unitText}
                      </span>
                    )}
                  </div>

                  {/* Quick Visual Specs: Time, Meter/Pricing, Comfort Segmented Bar */}
                  <div className="space-y-2 text-xs tabular-nums">
                    <div className="flex items-center justify-between text-[#3F372E]">
                      <span className="inline-flex items-center gap-1.5 text-[#6A5E52]">
                        <Clock weight="duotone" className="w-4 h-4 text-[#8E5B37]" />
                        Duration
                      </span>
                      <span className="font-bold text-[#173042]">
                        {durationText || 'Varies'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[#3F372E]">
                      <span className="text-[#6A5E52]">Meter / Rate</span>
                      <span className="font-bold text-[#173042]">
                        {option.price.meterExpected === true
                          ? 'Meter required'
                          : option.price.meterExpected === false
                            ? 'Fixed / Agreed'
                            : typeof option.distanceKm === 'number'
                              ? `~${option.distanceKm.toFixed(1)} km`
                              : 'On-demand'}
                      </span>
                    </div>

                    {typeof option.comfort === 'number' && (
                      <div className="flex items-center justify-between text-[#3F372E]">
                        <span className="text-[#6A5E52]">Comfort</span>
                        <div
                          className="flex items-center gap-1"
                          aria-label={`Comfort ${option.comfort} out of 5`}
                        >
                          {[1, 2, 3, 4, 5].map((lvl) => (
                            <span
                              key={lvl}
                              className={cn(
                                'w-4 h-1.5 rounded-sm',
                                lvl <= (option.comfort ?? 0)
                                  ? 'bg-[#1F4B34]'
                                  : 'bg-[#E5D9C5]'
                              )}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Scannable Editorial Spec Sheet */}
                <div className="space-y-4 min-w-0">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span className="font-bold uppercase tracking-[0.14em] text-[#C85A32]">
                        {MODE_LABELS[option.mode] || option.mode}
                      </span>
                      {option.recommended && (
                        <>
                          <span aria-hidden="true" className="text-[#C8BFB2]">
                            ·
                          </span>
                          <span className="font-bold text-[#1F4B34]">
                            Top Tourist Pick
                          </span>
                        </>
                      )}
                      {option.tag && (
                        <>
                          <span aria-hidden="true" className="text-[#C8BFB2]">
                            ·
                          </span>
                          <span className="font-semibold text-[#625950]">
                            {option.tag}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h5 className="font-display text-2xl sm:text-[26px] font-semibold text-[#173042] leading-tight">
                        {option.label}
                      </h5>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        {(option.mode === 'petit-taxi' ||
                          option.mode === 'grand-taxi' ||
                          option.mode === 'ride-app' ||
                          option.mode === 'private-transfer') && (
                          <button
                            type="button"
                            onClick={() => setDriverCardOpen(true)}
                            className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-[#173042] hover:bg-[#0F2230] px-4 py-2 text-xs font-bold text-white transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <Taxi weight="duotone" className="w-4 h-4 text-[#F4D9C6]" />
                            <span>Show to driver</span>
                          </button>
                        )}
                        {option.bookingUrl && (
                          <a
                            href={option.bookingUrl}
                            target="_blank"
                            rel={
                              option.isAffiliate
                                ? 'sponsored nofollow noopener noreferrer'
                                : 'noopener noreferrer'
                            }
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#C85A32] hover:underline whitespace-nowrap"
                          >
                            <span>
                              {option.bookingLabel ||
                                (option.mode === 'private-transfer'
                                  ? 'Book transfer'
                                  : 'Official timetable')}
                            </span>
                            <ArrowUpRight weight="bold" className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quick Key Insight Lead + Bullets */}
                  {optionSummary.lead && (
                    <div className="space-y-1">
                      <p className="font-sans text-sm font-medium text-[#173042] leading-snug">
                        {optionSummary.lead}
                      </p>
                      {optionSummary.bullets[0] && (
                        <p className="font-sans text-xs text-[#4C4339] leading-snug">
                          · {optionSummary.bullets[0]}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Clean Hairline Definition Spec Table (Zero Nested Boxes) */}
                  <dl className="border-t border-[#E5D9C5] divide-y divide-[#EFE7D9] text-xs">
                    {option.pickupPoint && (
                      <div className="py-2 grid grid-cols-[100px_1fr] gap-3">
                        <dt className="font-bold uppercase tracking-wider text-[11px] text-[#8E5B37]">
                          Catch at
                        </dt>
                        <dd className="text-[#29231F] leading-snug">
                          {option.pickupPoint}
                        </dd>
                      </div>
                    )}
                    {option.dropoffPoint && (
                      <div className="py-2 grid grid-cols-[100px_1fr] gap-3">
                        <dt className="font-bold uppercase tracking-wider text-[11px] text-[#1F4B34]">
                          Drop at
                        </dt>
                        <dd className="text-[#29231F] leading-snug">
                          {option.dropoffPoint}
                        </dd>
                      </div>
                    )}
                    {fareBullets.length > 0 && (
                      <div className="py-2 grid grid-cols-[100px_1fr] gap-3">
                        <dt className="font-bold uppercase tracking-wider text-[11px] text-[#6A5E52]">
                          Fare reality
                        </dt>
                        <dd className="text-[#3F372E] leading-snug space-y-0.5">
                          {fareBullets.map((fb, idx) => (
                            <span key={idx} className="block">
                              {idx > 0 ? `· ${fb}` : fb}
                            </span>
                          ))}
                        </dd>
                      </div>
                    )}
                    {option.operatorsOrApps &&
                      option.operatorsOrApps.length > 0 && (
                        <div className="py-2 grid grid-cols-[100px_1fr] gap-3">
                          <dt className="font-bold uppercase tracking-wider text-[11px] text-[#6A5E52]">
                            Operators
                          </dt>
                          <dd className="font-semibold text-[#173042]">
                            {option.operatorsOrApps.join(' · ')}
                          </dd>
                        </div>
                      )}
                    {option.price.nightSurchargeNote && (
                      <div className="py-2 grid grid-cols-[100px_1fr] gap-3">
                        <dt className="font-bold uppercase tracking-wider text-[11px] text-[#1D3549] inline-flex items-center gap-1">
                          <MoonStars weight="duotone" className="w-3.5 h-3.5" />
                          Night
                        </dt>
                        <dd className="text-[#1D3549] leading-snug">
                          {option.price.nightSurchargeNote}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {/* Numbered Step-by-Step Guide (Editorial Index Format) */}
                  {option.guideSteps && option.guideSteps.length > 0 && (
                    <div className="pt-1 space-y-2">
                      <h6 className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#6A5E52]">
                        How to Take It
                      </h6>
                      <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                        {option.guideSteps.map((step) => {
                          const stepLine =
                            splitTextToBullets(step.description, 1)[0] ||
                            step.description;
                          return (
                            <li
                              key={`${option.id}-step-${step.stepNumber}`}
                              className="flex items-start gap-2.5 text-xs pt-2 border-t border-[#EFE7D9]"
                            >
                              <span className="font-display text-base font-bold text-[#C85A32] leading-none shrink-0 tabular-nums">
                                0{step.stepNumber}
                              </span>
                              <div className="min-w-0 leading-snug">
                                <span className="font-bold text-[#173042] block">
                                  {step.title}
                                </span>
                                <span className="text-[#4C4339]">{stepLine}</span>
                                {step.landmarkOrStop && (
                                  <span className="block text-[11px] font-semibold text-[#8E5B37] mt-0.5">
                                    Stop: {step.landmarkOrStop}
                                  </span>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  )}

                  {/* Scannable Option Warnings */}
                  {option.advices && option.advices.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {option.advices.map((advice) => (
                        <div
                          key={advice.id}
                          className="flex items-start gap-2 text-xs leading-snug pt-2 border-t border-[#E5D9C5]"
                        >
                          <AdviceIcon
                            type={advice.type}
                            className={cn(
                              'w-4 h-4 shrink-0 mt-0.5',
                              getAdviceToneClass(advice.type)
                            )}
                          />
                          <div>
                            <span className="font-bold text-[#173042] block">
                              {advice.title}
                            </span>
                            <span className="text-[#4C4339]">
                              {splitTextToBullets(advice.message, 1)[0]}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Tabs.Content>
          );
        })}
      </Tabs.Root>

      {/* 3. ALL MODES TIMETABLE COMPARISON (Radix Accordion — Crisp Horizontal Hairlines) */}
      <div className="space-y-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#6A5E52]">
            All {resolution.options.length} Options Timetable
          </h4>
          <span className="font-sans text-xs text-[#7A6F64]">
            Tap any row to expand details
          </span>
        </div>

        <Accordion.Root
          type="single"
          collapsible
          className="border-y border-[#DFD2BC] divide-y divide-[#E5D9C5]"
        >
          {resolution.options.map((option) => {
            const art = getModeArtwork(option.mode);
            const durText = formatDuration(option.durationMinutes);
            const priceText = formatPriceRange(option.price);
            const leadNote = splitHeadlineAndBullets(option.info, 1).lead;

            return (
              <Accordion.Item key={`table-${option.id}`} value={option.id}>
                <Accordion.Header>
                  <Accordion.Trigger className="group w-full min-h-[58px] py-2.5 px-2 sm:px-3 flex items-center justify-between gap-3 text-left hover:bg-[#F6EFE3]/60 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3 min-w-0">
                      <TransportGraphicFrame
                        src={art.src}
                        alt={art.alt}
                        mode={option.mode}
                        className="w-12 h-9 rounded border border-[#DFD2BC] shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 text-xs">
                          <span className="font-bold text-[#173042] truncate">
                            {option.label}
                          </span>
                          {option.recommended && (
                            <span className="font-bold text-[#1F4B34]">
                              · Top Pick
                            </span>
                          )}
                          {option.tag && (
                            <span className="text-[#C85A32] font-semibold">
                              · {option.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#625950] truncate">
                          {option.pickupPoint || leadNote}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-5 shrink-0 tabular-nums">
                      {durText && (
                        <span className="hidden sm:inline text-xs font-medium text-[#625950]">
                          {durText}
                        </span>
                      )}
                      <span className="text-sm font-extrabold text-[#173042] whitespace-nowrap">
                        {priceText}
                      </span>
                      <CaretDown
                        weight="bold"
                        className="w-4 h-4 text-[#786A5B] transition-transform duration-200 group-data-[state=open]:rotate-180"
                      />
                    </div>
                  </Accordion.Trigger>
                </Accordion.Header>

                <Accordion.Content className="px-2 sm:px-3 pb-4 pt-1 bg-[#FFFDF9]/75 text-xs space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#EFE7D9]">
                    {option.pickupPoint && (
                      <div>
                        <span className="font-bold uppercase tracking-wider text-[10px] text-[#8E5B37] block">
                          Catch At
                        </span>
                        <span className="text-[#29231F]">
                          {option.pickupPoint}
                        </span>
                      </div>
                    )}
                    {option.dropoffPoint && (
                      <div>
                        <span className="font-bold uppercase tracking-wider text-[10px] text-[#1F4B34] block">
                          Drop At
                        </span>
                        <span className="text-[#29231F]">
                          {option.dropoffPoint}
                        </span>
                      </div>
                    )}
                  </div>
                  {option.price.priceNote && (
                    <p className="text-[#4C4339] leading-snug">
                      <strong className="text-[#173042]">Fare note: </strong>
                      {splitTextToBullets(option.price.priceNote, 2).join(' · ')}
                    </p>
                  )}
                </Accordion.Content>
              </Accordion.Item>
            );
          })}
        </Accordion.Root>
      </div>

      {/* 4. UNBOXED TWO-COLUMN ARRIVAL CHECKLIST & WATCH OUTS LEDGER */}
      {(resolution.guides.length > 0 || resolution.advices.length > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
          {resolution.guides.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#6A5E52]">
                Arrival Checklist
              </h4>
              <ol className="border-y border-[#E5D9C5] divide-y divide-[#EFE7D9]">
                {resolution.guides.map((step) => (
                  <li
                    key={`route-guide-${step.stepNumber}`}
                    className="py-3 flex items-start gap-3 text-xs"
                  >
                    <span className="font-display text-lg font-bold text-[#173042]/45 leading-none shrink-0 tabular-nums">
                      0{step.stepNumber}
                    </span>
                    <div className="min-w-0 leading-snug">
                      <span className="font-bold text-[#173042] block">
                        {step.title}
                      </span>
                      <span className="text-[#4C4339]">
                        {splitTextToBullets(step.description, 1)[0]}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {resolution.advices.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#6A5E52]">
                Local Watch Outs
              </h4>
              <div className="border-y border-[#E5D9C5] divide-y divide-[#EFE7D9]">
                {resolution.advices.map((advice) => {
                  const parts = splitTextToBullets(advice.message, 2);
                  return (
                    <div
                      key={advice.id}
                      className="py-3 flex items-start gap-3 text-xs leading-snug"
                    >
                      <AdviceIcon
                        type={advice.type}
                        className={cn(
                          'w-4 h-4 shrink-0 mt-0.5',
                          getAdviceToneClass(advice.type)
                        )}
                      />
                      <div className="space-y-0.5">
                        <span className="font-bold block text-[#173042]">
                          {advice.title}
                        </span>
                        {parts.map((line, i) => (
                          <span key={i} className="block text-[#4C4339]">
                            {i > 0 ? `· ${line}` : line}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      <DriverCardDialog
        open={driverCardOpen}
        onOpenChange={setDriverCardOpen}
        resolution={resolution}
        activeOption={activeOption}
      />
    </div>
  );
};

export default MoveAroundResultPanel;
