import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Command } from 'cmdk';
import * as Tabs from '@radix-ui/react-tabs';
import {
  AirplaneTilt,
  ArrowRight,
  ArrowSquareOut,
  ArrowsLeftRight,
  Bus,
  Car,
  CaretDown,
  Check,
  Clock,
  Compass,
  MagnifyingGlass,
  MapPin,
  ShieldWarning,
  SuitcaseRolling,
  Taxi,
  Train,
  X,
} from '@phosphor-icons/react';
import {
  HUB_METADATA,
  INTERCITY_ROUTES,
  PETIT_VS_GRAND_TAXI,
  TRANSPORT_HUBS,
  findIntercityRoute,
  getIntercityTip,
  getTransferSuggestion,
  type IntercityMode,
  type IntercityRoute,
  type TravelOption,
  type TravelOptionMode,
  type TransportHub,
} from '../../move-around/intercityData';
import { LocalizedLink } from '../ui/LocalizedLink';
import { cn } from '../../utils/cn';
import alboraqHeroImg from '../../assets/images/intercity_alboraq_train_1798400168114.jpg';
import coachHeroImg from '../../assets/images/intercity_morocco_coach_1798400167855.jpg';
import atlasHeroImg from '../../assets/images/intercity_atlas_road_1798400168048.jpg';

type ModeFilter = 'all' | IntercityMode;
type OptionGroupFilter = 'all' | 'rail' | 'bus' | 'road' | 'air';

const MODE_FILTER_OPTIONS: Array<{ id: ModeFilter; label: string }> = [
  { id: 'all', label: 'All Routes' },
  { id: 'al-boraq', label: 'Al Boraq' },
  { id: 'oncf', label: 'ONCF Train' },
  { id: 'ctm', label: 'CTM / Supratours' },
  { id: 'grand-taxi', label: 'Grand Taxi' },
];

const OPTION_GROUP_TABS: Array<{ id: OptionGroupFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'rail', label: 'Trains' },
  { id: 'bus', label: 'Buses' },
  { id: 'road', label: 'Car & Taxi' },
  { id: 'air', label: 'Flights' },
];

function getOptionGroup(mode: TravelOptionMode): Exclude<OptionGroupFilter, 'all'> {
  if (mode === 'al-boraq' || mode === 'oncf') return 'rail';
  if (mode === 'ctm' || mode === 'supratours' || mode === 'local-bus') return 'bus';
  if (mode === 'flight') return 'air';
  return 'road';
}

function getOptionVisuals(mode: TravelOptionMode) {
  if (mode === 'al-boraq' || mode === 'oncf') {
    return {
      Icon: Train,
      tint: 'bg-[#EDF5F0] text-[#1F4B34]',
      bar: 'bg-[#1F4B34]',
      accent: 'text-[#1F4B34]',
    };
  }
  if (mode === 'ctm' || mode === 'supratours' || mode === 'local-bus') {
    return {
      Icon: Bus,
      tint: 'bg-[#FDF0EA] text-[#9E4222]',
      bar: 'bg-[#C85A32]',
      accent: 'text-[#9E4222]',
    };
  }
  if (mode === 'flight') {
    return {
      Icon: AirplaneTilt,
      tint: 'bg-[#EEF2F7] text-[#173042]',
      bar: 'bg-[#173042]',
      accent: 'text-[#173042]',
    };
  }
  if (mode === 'grand-taxi' || mode === 'private-transfer') {
    return {
      Icon: Taxi,
      tint: 'bg-[#FAF3EA] text-[#8E5B37]',
      bar: 'bg-[#8E5B37]',
      accent: 'text-[#8E5B37]',
    };
  }
  if (mode === 'tour') {
    return {
      Icon: Compass,
      tint: 'bg-[#FAF3EA] text-[#8E5B37]',
      bar: 'bg-[#A66A38]',
      accent: 'text-[#8E5B37]',
    };
  }
  return {
    Icon: Car,
    tint: 'bg-[#F3EFE9] text-[#4C4339]',
    bar: 'bg-[#6E6052]',
    accent: 'text-[#4C4339]',
  };
}

function getRouteHeroImage(route: IntercityRoute): string {
  if (route.mode === 'al-boraq' || route.mode === 'oncf') return alboraqHeroImg;
  if (route.mode === 'grand-taxi') return atlasHeroImg;
  if (
    route.to === 'Merzouga' ||
    route.from === 'Merzouga' ||
    route.to === 'Ouarzazate' ||
    route.from === 'Ouarzazate' ||
    route.to === 'Zagora' ||
    route.from === 'Zagora'
  ) {
    return atlasHeroImg;
  }
  return coachHeroImg;
}

/** Rough minutes parser for relative speed comparison bars across options. */
function estimateMinutes(durationText: string): number {
  const firstSegment = durationText.split('·')[0].split('–')[0].trim();
  const hMatch = firstSegment.match(/(\d+)\s*h/i);
  const mMatch = firstSegment.match(/(\d+)\s*m/i);
  const hours = hMatch ? Number(hMatch[1]) : 0;
  const mins = mMatch ? Number(mMatch[1]) : 0;
  const total = hours * 60 + mins;
  return total > 0 ? total : 180;
}

/** Short clean primary price (drops long parenthetical tiers for fast human scanning). */
function getHeadlinePrice(priceText: string): string {
  const parts = priceText.split('·').map((s) => s.trim());
  if (parts.length > 1 && /promo/i.test(parts[0])) {
    return `From ${parts[0].replace(/\s*promo/i, '').trim()}`;
  }
  return parts[0];
}

function getModeColor(mode: IntercityMode) {
  if (mode === 'al-boraq' || mode === 'oncf') {
    return {
      text: 'text-[#1F4B34]',
      bg: 'bg-[#EDF5F0]',
      border: 'border-[#B9D3C3]',
    };
  }
  if (mode === 'grand-taxi') {
    return {
      text: 'text-[#8E5B37]',
      bg: 'bg-[#FAF3EA]',
      border: 'border-[#DFD2BC]',
    };
  }
  return {
    text: 'text-[#9E4222]',
    bg: 'bg-[#FDF0EA]',
    border: 'border-[#E5B8A6]',
  };
}

function CityDialogPicker({
  label,
  value,
  otherValue,
  onChange,
}: {
  label: string;
  value: TransportHub;
  otherValue: TransportHub;
  onChange: (city: TransportHub) => void;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const meta = HUB_METADATA[value];

  const grouped = useMemo(
    () => ({
      rail: TRANSPORT_HUBS.filter((h) => HUB_METADATA[h].group === 'rail'),
      coast: TRANSPORT_HUBS.filter((h) => HUB_METADATA[h].group === 'coast'),
      other: TRANSPORT_HUBS.filter((h) => HUB_METADATA[h].group === 'atlas-north-desert'),
    }),
    []
  );

  const sections = [
    { title: 'ONCF Rail Hubs', items: grouped.rail },
    { title: 'Atlantic Coast & Surf', items: grouped.coast },
    { title: 'Atlas, Rif & Sahara', items: grouped.other },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="group w-full min-h-[54px] flex items-center justify-between gap-3 border-b-2 border-[#173042]/20 hover:border-[#C85A32] bg-transparent py-1.5 px-1 text-left transition-colors cursor-pointer"
      >
        <div className="min-w-0">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8E5B37]">
            {label}
          </span>
          <span className="block font-display text-xl sm:text-2xl font-semibold text-[#173042] group-hover:text-[#C85A32] transition-colors truncate leading-tight">
            {value}
          </span>
          <span className="block text-[11px] text-[#625950] truncate">
            {meta.cue}
          </span>
        </div>
        <CaretDown
          weight="bold"
          className="w-4 h-4 text-[#173042] shrink-0 group-hover:translate-y-0.5 transition-transform"
        />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-[#142333]/50 backdrop-blur-[2px] flex items-start sm:items-center justify-center p-3 sm:p-6 pt-14"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`Select ${label}`}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#FFFDF9] border border-[#DFD2BC] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Command label={`Search ${label}`} className="w-full">
              <div className="flex items-center gap-2.5 border-b border-[#E5D9C5] px-4 py-3 bg-[#FAF7F2]">
                <MagnifyingGlass weight="bold" className="w-4 h-4 text-[#C85A32] shrink-0" />
                <Command.Input
                  autoFocus
                  placeholder="Type a city, station, or desert town..."
                  className="flex-1 bg-transparent text-sm font-medium text-[#173042] placeholder:text-[#8E8174] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close city picker"
                  className="w-8 h-8 rounded-full hover:bg-[#EDE1CF] flex items-center justify-center text-[#625950] cursor-pointer"
                >
                  <X weight="bold" className="w-4 h-4" />
                </button>
              </div>

              <Command.List className="max-h-[420px] overflow-y-auto p-2 space-y-2">
                <Command.Empty className="py-8 text-center text-sm text-[#625950]">
                  No matching city found.
                </Command.Empty>

                {sections.map((section) => (
                  <Command.Group
                    key={section.title}
                    heading={section.title}
                    className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-[#8E5B37]"
                  >
                    {section.items.map((city) => {
                      const info = HUB_METADATA[city];
                      const isCurrent = city === value;
                      const isOpposite = city === otherValue;
                      return (
                        <Command.Item
                          key={city}
                          value={`${city} ${info.cue}`}
                          onSelect={() => {
                            onChange(city);
                            setOpen(false);
                          }}
                          className={cn(
                            'flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-colors data-[selected=true]:bg-[#F6EFE3]',
                            isCurrent ? 'font-bold text-[#173042] bg-[#FAF3EA]' : 'text-[#3F372E]'
                          )}
                        >
                          <div className="min-w-0">
                            <span className="block truncate font-semibold text-[#173042]">
                              {city}
                            </span>
                            <span className="block text-[11px] text-[#6A5E52] truncate">
                              {info.cue}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {isOpposite && (
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E5B37]">
                                Swap
                              </span>
                            )}
                            {isCurrent && (
                              <Check weight="bold" className="w-4 h-4 text-[#1F4B34]" />
                            )}
                          </div>
                        </Command.Item>
                      );
                    })}
                  </Command.Group>
                ))}
              </Command.List>
            </Command>
          </div>
        </div>
      )}
    </>
  );
}

function TravelOptionCard({
  option,
  fastestMinutes,
  slowestMinutes,
}: {
  option: TravelOption;
  fastestMinutes: number;
  slowestMinutes: number;
}) {
  const { Icon, tint, bar, accent } = getOptionVisuals(option.mode);
  const mins = estimateMinutes(option.duration);
  const span = Math.max(slowestMinutes - fastestMinutes, 60);
  // Shorter trips fill less of the time track so "faster" reads instantly left-to-right.
  const barWidth = Math.max(18, Math.min(100, Math.round(18 + ((mins - fastestMinutes) / span) * 82)));
  const headlinePrice = getHeadlinePrice(option.priceMad);
  const hasExtraPriceDetail = headlinePrice !== option.priceMad;
  const primaryLink = option.bookingLinks?.[0];

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[#E5D9C5] bg-[#FFFDF9] p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C85A32]/60 hover:shadow-[0_10px_28px_rgba(23,48,66,0.07)]">
      <div className="space-y-3.5">
        {/* Header: Icon + Operator + optional quiet editorial label */}
        <div className="flex items-start gap-3">
          <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', tint)}>
            <Icon weight="duotone" className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            {option.badge && (
              <p className={cn('text-[10px] font-bold uppercase tracking-[0.14em] leading-none mb-1', accent)}>
                {option.badge}
              </p>
            )}
            <h4 className="font-display text-lg font-semibold text-[#173042] leading-snug">
              {option.operator}
            </h4>
          </div>
        </div>

        {/* Big scannable metrics: Time & Price */}
        <div className="flex items-baseline justify-between gap-3 pt-1 border-t border-[#F0E8DA]">
          <div className="flex items-center gap-1.5 text-[#173042]">
            <Clock weight="bold" className="w-3.5 h-3.5 text-[#8E5B37] shrink-0" />
            <span className="font-display text-xl font-semibold tabular-nums leading-none">
              {option.duration.split('·')[0].trim()}
            </span>
          </div>
          <div className="text-right">
            <span className="font-display text-xl font-semibold tabular-nums text-[#C85A32] leading-none">
              {headlinePrice}
            </span>
          </div>
        </div>

        {/* Visual time comparison bar */}
        <div className="space-y-1">
          <div className="h-1.5 w-full rounded-full bg-[#EFE7D9] overflow-hidden">
            <div
              className={cn('h-full rounded-full transition-all duration-300', bar)}
              style={{ width: `${barWidth}%` }}
            />
          </div>
          {hasExtraPriceDetail && (
            <p className="text-[11px] text-[#6A5E52] tabular-nums leading-snug">
              {option.priceMad}
            </p>
          )}
        </div>

        {/* Compact station line & practical note */}
        <div className="space-y-1.5 text-xs text-[#4C4339]">
          <p className="flex items-start gap-1.5 leading-snug">
            <MapPin weight="fill" className="w-3.5 h-3.5 text-[#8E5B37] shrink-0 mt-0.5" />
            <span className="font-medium text-[#173042]">{option.stations}</span>
          </p>
          {option.luggageNote && (
            <p className="flex items-start gap-1.5 leading-snug text-[#625950]">
              <SuitcaseRolling weight="regular" className="w-3.5 h-3.5 text-[#8E5B37] shrink-0 mt-0.5" />
              <span>{option.luggageNote}</span>
            </p>
          )}
          {option.notes && (
            <p className="text-[#5E5448] leading-relaxed pt-0.5">{option.notes}</p>
          )}
        </div>
      </div>

      {/* Footer action */}
      <div className="mt-4 pt-3 border-t border-[#F0E8DA] flex items-center justify-between gap-2">
        {primaryLink ? (
          <a
            href={primaryLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#173042] hover:text-[#C85A32] transition-colors"
          >
            <span>Book via {primaryLink.label.split('(')[0].trim()}</span>
            <ArrowSquareOut weight="bold" className="w-3.5 h-3.5" />
          </a>
        ) : (
          <span className="text-xs text-[#6A5E52]">Buy locally on departure</span>
        )}
      </div>
    </article>
  );
}

/**
 * Intercity transport planner (Al Boraq, ONCF, CTM, Supratours, Buses, Taxis & Flights)
 * living inside MoveAroundPage so ALL Morocco transport stays in one place.
 */
export const IntercityTransportPanel: React.FC = () => {
  const [fromCity, setFromCity] = useState<TransportHub>('Casablanca');
  const [toCity, setToCity] = useState<TransportHub>('Marrakech');
  const [modeFilter, setModeFilter] = useState<ModeFilter>('all');
  const [optionGroup, setOptionGroup] = useState<OptionGroupFilter>('all');
  const plannerCardRef = useRef<HTMLDivElement>(null);

  const match = useMemo(
    () => findIntercityRoute(fromCity, toCity),
    [fromCity, toCity]
  );

  useEffect(() => {
    setOptionGroup('all');
  }, [fromCity, toCity]);

  const transferHint = useMemo(
    () => (match ? null : getTransferSuggestion(fromCity, toCity)),
    [match, fromCity, toCity]
  );

  const filteredRoutes = useMemo(
    () =>
      modeFilter === 'all'
        ? INTERCITY_ROUTES
        : INTERCITY_ROUTES.filter((r) => r.mode === modeFilter),
    [modeFilter]
  );

  const liveCityLinks = useMemo(() => {
    const seen = new Set<string>();
    const links: Array<{ city: TransportHub; path: string }> = [];
    for (const city of [fromCity, toCity]) {
      const path = HUB_METADATA[city]?.liveCityPath;
      if (path && !seen.has(city)) {
        seen.add(city);
        links.push({ city, path });
      }
    }
    return links;
  }, [fromCity, toCity]);

  const handleSelectFrom = (next: TransportHub) => {
    if (next === toCity) {
      setToCity(fromCity);
    }
    setFromCity(next);
  };

  const handleSelectTo = (next: TransportHub) => {
    if (next === fromCity) {
      setFromCity(toCity);
    }
    setToCity(next);
  };

  const handleSwap = () => {
    setFromCity(toCity);
    setToCity(fromCity);
  };

  const handleLoadCorridor = (from: TransportHub, to: TransportHub) => {
    setFromCity(from);
    setToCity(to);
    plannerCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-8">
      {/* Compact From / Swap / To Picker */}
      <section
        ref={plannerCardRef}
        aria-label="Between cities route planner"
        className="space-y-6"
      >
        <div className="rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] p-4 sm:p-5 shadow-[0_4px_18px_rgba(80,55,35,0.04)]">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 md:gap-5 items-end">
            <CityDialogPicker
              label="From"
              value={fromCity}
              otherValue={toCity}
              onChange={handleSelectFrom}
            />
            <div className="flex justify-center md:pb-1.5">
              <button
                type="button"
                onClick={handleSwap}
                aria-label="Swap departure and arrival cities"
                title="Swap cities"
                className="min-h-[42px] min-w-[42px] rounded-full border border-[#DFD2BC] bg-[#FAF6F0] hover:bg-[#F6EFE3] hover:border-[#C85A32] flex items-center justify-center text-[#173042] transition-colors cursor-pointer"
              >
                <ArrowsLeftRight weight="bold" className="w-4 h-4" />
              </button>
            </div>
            <CityDialogPicker
              label="To"
              value={toCity}
              otherValue={fromCity}
              onChange={handleSelectTo}
            />
          </div>
        </div>

        {/* Matched Corridor: Editorial Photo Hero + Visual Option Cards + Alert Cards */}
        {match ? (
          (() => {
            const { route, isReversed } = match;
            const tipText = getIntercityTip(route, isReversed);
            const heroImage = getRouteHeroImage(route);
            const primaryBooking = route.bookingLinks[0];
            const options = route.options ?? [];

            const durationList = options.map((o) => estimateMinutes(o.duration));
            const fastestMinutes = durationList.length > 0 ? Math.min(...durationList) : 60;
            const slowestMinutes = durationList.length > 0 ? Math.max(...durationList) : 240;

            const availableGroups = OPTION_GROUP_TABS.filter(
              (tab) =>
                tab.id === 'all' || options.some((o) => getOptionGroup(o.mode) === tab.id)
            );
            const visibleOptions =
              optionGroup === 'all'
                ? options
                : options.filter((o) => getOptionGroup(o.mode) === optionGroup);

            return (
              <div className="space-y-7">
                {/* Visual Route Hero Banner */}
                <div className="rounded-2xl overflow-hidden border border-[#DFD2BC] bg-[#FFFDF9] shadow-[0_8px_30px_rgba(23,48,66,0.06)]">
                  <div className="relative min-h-[210px] sm:min-h-[240px] flex flex-col justify-end p-5 sm:p-7 bg-[#173042]">
                    <img
                      src={heroImage}
                      alt={`${fromCity} to ${toCity} Morocco transport corridor`}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#122636]/92 via-[#122636]/55 to-[#122636]/20"
                    />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                      <div className="space-y-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5DCC5]">
                          {route.modeLabel}
                          {route.options ? ` · ${route.options.length} ways to travel` : ''}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-white">
                          <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-balance">
                            {fromCity}
                          </h2>
                          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F5DCC5] tabular-nums">
                            <span className="hidden sm:inline-block w-8 border-t border-dashed border-[#F5DCC5]/70" />
                            <span>{route.duration}</span>
                            <ArrowRight weight="bold" className="w-4 h-4" />
                          </span>
                          <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-balance">
                            {toCity}
                          </h2>
                        </div>

                        <p className="text-sm text-white/90 max-w-2xl leading-snug">
                          {tipText}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <div className="text-white lg:text-right">
                          <span className="block text-[10px] uppercase tracking-[0.14em] text-[#F5DCC5]">
                            Typical fare
                          </span>
                          <span className="font-display text-2xl font-semibold tabular-nums">
                            {route.priceMad}
                          </span>
                        </div>
                        {primaryBooking && (
                          <a
                            href={primaryBooking.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#C85A32] hover:bg-[#AE4B27] px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>Book {primaryBooking.label.split('(')[0].trim()}</span>
                            <ArrowSquareOut weight="bold" className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quick Decision Strip (open surface, hairline dividers, zero nested boxes) */}
                  {(route.bestOverall || route.cheapest || route.fastest) ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#EAE0CF] bg-[#FFFDF9]">
                      {route.bestOverall && (
                        <div className="px-5 py-4">
                          <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#1F4B34]">
                            Best overall
                          </span>
                          <p className="mt-0.5 text-sm font-semibold text-[#173042]">
                            {route.bestOverall}
                          </p>
                        </div>
                      )}
                      {route.cheapest && (
                        <div className="px-5 py-4">
                          <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#8E5B37]">
                            Cheapest option
                          </span>
                          <p className="mt-0.5 text-sm font-semibold text-[#173042]">
                            {route.cheapest}
                          </p>
                        </div>
                      )}
                      {route.fastest && (
                        <div className="px-5 py-4">
                          <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#C85A32]">
                            Fastest option
                          </span>
                          <p className="mt-0.5 text-sm font-semibold text-[#173042]">
                            {route.fastest}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#4C4339] bg-[#FFFDF9]">
                      <div className="flex items-start gap-2">
                        <MapPin weight="fill" className="w-4 h-4 text-[#8E5B37] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-[#173042]">Stations:</strong> {route.stations}
                        </span>
                      </div>
                      {route.luggageNote && (
                        <span className="text-xs text-[#625950]">{route.luggageNote}</span>
                      )}
                    </div>
                  )}
                </div>

                {/* All Ways to Travel — Visual Card Grid */}
                {options.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#173042]">
                          Compare all {options.length} ways to go
                        </h3>
                        <p className="text-xs sm:text-sm text-[#625950]">
                          Shorter bars mean a faster journey. Tap any operator to check live tickets.
                        </p>
                      </div>

                      {availableGroups.length > 2 && (
                        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EFE7D9]/70 self-start sm:self-auto">
                          {availableGroups.map((tab) => {
                            const active = optionGroup === tab.id;
                            return (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => setOptionGroup(tab.id)}
                                className={cn(
                                  'px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer',
                                  active
                                    ? 'bg-[#FFFDF9] text-[#173042] shadow-sm'
                                    : 'text-[#5E5448] hover:text-[#173042]'
                                )}
                              >
                                {tab.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {visibleOptions.map((opt) => (
                        <TravelOptionCard
                          key={`${opt.mode}-${opt.operator}`}
                          option={opt}
                          fastestMinutes={fastestMinutes}
                          slowestMinutes={slowestMinutes}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Scannable Scam & Station Trap Cards */}
                {route.warnings && route.warnings.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <ShieldWarning weight="duotone" className="w-5 h-5 text-[#C85A32]" />
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#173042]">
                        Watch out before you go
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                      {route.warnings.map((w) => (
                        <div
                          key={`${w.scope}-${w.title}`}
                          className="rounded-2xl border border-[#ECCBC0] bg-[#FDF5F0] p-4 space-y-1.5"
                        >
                          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9E4222]">
                            {w.scope}
                          </p>
                          <h4 className="text-sm font-semibold text-[#173042] leading-snug">
                            {w.title}
                          </h4>
                          <p className="text-xs text-[#4C4339] leading-relaxed">
                            {w.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quiet inline footer: city taxi guides + verified sources */}
                <div className="pt-2 border-t border-[#E5D9C5] flex flex-wrap items-center justify-between gap-x-5 gap-y-2 text-xs text-[#625950]">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    {route.verifiedDate && (
                      <span>Updated {route.verifiedDate}</span>
                    )}
                    {route.sources && route.sources.length > 0 && (
                      <>
                        {route.verifiedDate && <span aria-hidden="true">·</span>}
                        <span>Sources:</span>
                        {route.sources.map((src, i) => (
                          <React.Fragment key={src.url + src.label}>
                            <a
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline underline-offset-2 hover:text-[#C85A32]"
                            >
                              {src.label}
                            </a>
                            {i < route.sources!.length - 1 && (
                              <span aria-hidden="true">·</span>
                            )}
                          </React.Fragment>
                        ))}
                      </>
                    )}
                  </div>

                  {liveCityLinks.length > 0 && (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-[#6A5E52]">Local taxis:</span>
                      {liveCityLinks.map((item) => (
                        <LocalizedLink
                          key={item.city}
                          to={item.path}
                          className="font-semibold text-[#C85A32] hover:text-[#9E4222] underline underline-offset-4"
                        >
                          {item.city} guide
                        </LocalizedLink>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })()
        ) : (
          transferHint && (
            <div className="rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] p-5 sm:p-6 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E5B37]">
                Connecting journey
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#173042]">
                Best way between {fromCity} and {toCity}: go via {transferHint.viaCity}
              </h2>
              <p className="text-sm text-[#4C4339] leading-relaxed max-w-2xl">
                {transferHint.summary}
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {findIntercityRoute(fromCity, transferHint.viaCity) && (
                  <button
                    type="button"
                    onClick={() => handleLoadCorridor(fromCity, transferHint.viaCity)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#DFD2BC] bg-[#FAF6F0] hover:border-[#C85A32] px-4 py-2 text-xs font-semibold text-[#173042] transition-colors cursor-pointer"
                  >
                    <span>
                      Leg 1: {fromCity} → {transferHint.viaCity}
                    </span>
                    <ArrowRight weight="bold" className="w-3.5 h-3.5 text-[#C85A32]" />
                  </button>
                )}
                {findIntercityRoute(transferHint.viaCity, toCity) && (
                  <button
                    type="button"
                    onClick={() => handleLoadCorridor(transferHint.viaCity, toCity)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#DFD2BC] bg-[#FAF6F0] hover:border-[#C85A32] px-4 py-2 text-xs font-semibold text-[#173042] transition-colors cursor-pointer"
                  >
                    <span>
                      Leg 2: {transferHint.viaCity} → {toCity}
                    </span>
                    <ArrowRight weight="bold" className="w-3.5 h-3.5 text-[#C85A32]" />
                  </button>
                )}
              </div>
            </div>
          )
        )}
      </section>

      {/* Clean Editorial Corridor Directory */}
      <section className="pt-4 border-t border-[#DFD2BC] space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold text-[#173042]">
            Browse all routes ({filteredRoutes.length})
          </h2>
          <span className="text-xs text-[#6A5E52]">Tap any route to open its guide above</span>
        </div>

        <Tabs.Root value={modeFilter} onValueChange={(v) => setModeFilter(v as ModeFilter)}>
          <Tabs.List
            aria-label="Filter corridors by transport mode"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#DFD2BC] pb-0"
          >
            {MODE_FILTER_OPTIONS.map((opt) => (
              <Tabs.Trigger
                key={opt.id}
                value={opt.id}
                className={cn(
                  'min-h-[40px] pb-2.5 text-xs sm:text-sm font-semibold border-b-2 -mb-[1px] transition-colors cursor-pointer whitespace-nowrap focus:outline-none',
                  'border-transparent text-[#5E5448] hover:text-[#173042]',
                  'data-[state=active]:border-[#C85A32] data-[state=active]:text-[#173042] data-[state=active]:font-bold'
                )}
              >
                {opt.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </Tabs.Root>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredRoutes.map((r) => {
            const isSelected =
              (r.from === fromCity && r.to === toCity) ||
              (r.from === toCity && r.to === fromCity);
            const colors = getModeColor(r.mode);
            const isFullGuide = Boolean(r.options && r.options.length > 1);
            return (
              <button
                key={`${r.from}-${r.to}`}
                type="button"
                onClick={() => handleLoadCorridor(r.from, r.to)}
                className={cn(
                  'group text-left rounded-2xl border p-4 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2',
                  isSelected
                    ? 'border-[#C85A32] bg-[#FDF5F0]'
                    : 'border-[#E5D9C5] bg-[#FFFDF9] hover:border-[#C85A32]/60 hover:-translate-y-0.5'
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className={cn('text-[10px] font-bold uppercase tracking-[0.12em]', colors.text)}>
                      {r.modeLabel}
                    </p>
                    <p className="font-display text-lg font-semibold text-[#173042] leading-snug group-hover:text-[#C85A32] transition-colors">
                      {r.from} ↔ {r.to}
                    </p>
                  </div>
                  <ArrowRight
                    weight="bold"
                    className="w-4 h-4 text-[#C85A32] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5"
                  />
                </div>

                <div className="flex items-baseline justify-between gap-2 text-xs pt-1 border-t border-[#F0E8DA]">
                  <span className="tabular-nums text-[#4C4339]">{r.duration}</span>
                  <span className="font-semibold tabular-nums text-[#C85A32]">{r.priceMad}</span>
                </div>

                {isFullGuide && (
                  <p className="text-[11px] font-medium text-[#1F4B34]">
                    {r.options!.length} options · scam alerts included
                  </p>
                )}
              </button>
            );
          })}
        </div>

        <p className="text-[11px] text-[#6A5E52]">
          Fares are typical ranges in Moroccan Dirhams (MAD). Always confirm live prices on oncf-voyages.ma, ctm.ma, or supratours.ma before travel.
        </p>
      </section>

      {/* Petit Taxi vs Grand Taxi Ground Rules */}
      <section className="pt-5 border-t border-[#DFD2BC] grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        <div className="space-y-2">
          <h3 className="font-display text-xl font-semibold text-[#173042]">
            Petit Taxi Rules
          </h3>
          <ul className="space-y-1.5 text-sm text-[#4C4339] list-disc ps-5 leading-relaxed">
            {PETIT_VS_GRAND_TAXI.petit.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-xl font-semibold text-[#173042]">
            Grand Taxi Rules
          </h3>
          <ul className="space-y-1.5 text-sm text-[#4C4339] list-disc ps-5 leading-relaxed">
            {PETIT_VS_GRAND_TAXI.grand.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related Practical Transport Guides */}
      <section className="border-t-2 border-[#173042]/15 pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <LocalizedLink
          to="/blog/oncf-train-ctm-bus-taxi-guide-morocco"
          className="group rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] hover:border-[#C85A32] p-5 flex items-center justify-between gap-4 transition-colors"
        >
          <div className="space-y-1 min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F4B34]">
              Transport Guide
            </span>
            <p className="font-display text-lg font-semibold text-[#173042] group-hover:text-[#C85A32] transition-colors">
              ONCF Trains, CTM Buses &amp; Taxis in Morocco
            </p>
          </div>
          <ArrowRight weight="bold" className="w-4 h-4 text-[#C85A32] shrink-0 rtl:rotate-180" />
        </LocalizedLink>

        <LocalizedLink
          to="/blog/merzouga-vs-zagora-marrakech-day-trips"
          className="group rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] hover:border-[#C85A32] p-5 flex items-center justify-between gap-4 transition-colors"
        >
          <div className="space-y-1 min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C85A32]">
              Desert &amp; Day Trips Guide
            </span>
            <p className="font-display text-lg font-semibold text-[#173042] group-hover:text-[#C85A32] transition-colors">
              Merzouga vs Zagora &amp; Marrakech Day Trips
            </p>
          </div>
          <ArrowRight weight="bold" className="w-4 h-4 text-[#C85A32] shrink-0 rtl:rotate-180" />
        </LocalizedLink>
      </section>
    </div>
  );
};
