import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Drawer } from 'vaul';
import { AirplaneTilt, ArrowRight, MapPinLine, NavigationArrow, X } from '@phosphor-icons/react';
import { LocalizedLink } from '../ui/LocalizedLink';
import { cn } from '../../utils/cn';
import {
  getAvailableOriginNeighborhoods,
  normalizeKey,
  resolveMoveAroundForPlace,
  type PlaceCategory,
} from '../../move-around';
import MoveAroundResultPanel from './MoveAroundResultPanel';
import NeighborhoodCommandPicker from './NeighborhoodCommandPicker';

interface MoveAroundDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  placeName: string;
  cityId: string;
  cityName: string;
  neighborhood: string;
  category: PlaceCategory;
  ctaLabel?: string;
}

const POPULAR_QUICK_ORIGINS_BY_CITY: Record<string, string[]> = {
  marrakech: [
    'Guéliz',
    'Hivernage',
    'Majorelle',
    'Palmeraie',
    'Mellah',
    'Kasbah',
    'Bab Doukkala',
    'Jemaa el-Fna',
  ],
  agadir: [
    'Marina Agadir',
    'Secteur Balnéaire',
    'Founty (Baie des Palmiers)',
    'Talborjt',
    'Dakhla',
    'Salam',
    'Hay Mohammadi',
  ],
};

export const MoveAroundDrawer: React.FC<MoveAroundDrawerProps> = ({
  isOpen,
  onClose,
  placeName,
  cityId,
  cityName,
  neighborhood,
  category,
  ctaLabel = 'How to Get Here',
}) => {
  const normCity = normalizeKey(cityId);
  const isMarrakech = normCity === 'marrakech';

  const availableOrigins = useMemo(() => {
    const origins = getAvailableOriginNeighborhoods(cityId, neighborhood);
    if (isMarrakech && !origins.some((n) => n.toLowerCase().includes('jemaa'))) {
      return ['Jemaa el-Fna', ...origins];
    }
    return origins;
  }, [cityId, neighborhood, isMarrakech]);

  const quickOriginList = POPULAR_QUICK_ORIGINS_BY_CITY[normCity] || [];

  const defaultOrigin = useMemo(() => {
    if (isMarrakech && availableOrigins.includes('Guéliz')) return 'Guéliz';
    const preferred = quickOriginList.find(
      (q) =>
        availableOrigins.includes(q) &&
        normalizeKey(q) !== normalizeKey(neighborhood)
    );
    return (
      preferred ||
      availableOrigins.find((n) => normalizeKey(n) !== normalizeKey(neighborhood)) ||
      availableOrigins[0] ||
      (isMarrakech ? 'Guéliz' : neighborhood)
    );
  }, [isMarrakech, availableOrigins, quickOriginList, neighborhood]);

  const [originNeighborhood, setOriginNeighborhood] = useState<string>(defaultOrigin);

  useEffect(() => {
    setOriginNeighborhood((prev) =>
      availableOrigins.includes(prev) ? prev : defaultOrigin
    );
  }, [availableOrigins, defaultOrigin]);

  const resolution = useMemo(
    () =>
      resolveMoveAroundForPlace(
        {
          cityId,
          cityName,
          neighborhood: originNeighborhood,
        },
        {
          placeId: placeName,
          placeName,
          category,
          cityId,
          cityName,
          neighborhood,
        }
      ),
    [cityId, cityName, originNeighborhood, placeName, category, neighborhood]
  );

  const quickButtons = (quickOriginList.length > 0 ? quickOriginList : availableOrigins.slice(0, 6)).filter(
    (q) => availableOrigins.includes(q)
  );

  return (
    <Drawer.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-[#142333]/55 backdrop-blur-[2px]" />
        <Drawer.Content
          aria-describedby={undefined}
          className="fixed bottom-0 left-0 right-0 z-50 mx-auto max-w-4xl max-h-[92vh] bg-[#FAF7F2] rounded-t-[28px] border-t border-x border-[#DFD2BC] shadow-2xl flex flex-col outline-none"
        >
          {/* Native Vaul Grab Handle */}
          <div className="shrink-0 pt-3 pb-1 flex justify-center bg-[#FFFDF9] rounded-t-[28px]">
            <div className="w-11 h-1.5 rounded-full bg-[#D8C9B4]" aria-hidden="true" />
          </div>

          {/* Drawer Header */}
          <div className="shrink-0 bg-[#FFFDF9] border-b border-[#E5D9C5] px-4 sm:px-6 pb-4 pt-1 flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C85A32]">
                <NavigationArrow weight="duotone" className="w-4 h-4 shrink-0" />
                <span>{ctaLabel}</span>
              </div>
              <Drawer.Title className="font-display text-xl sm:text-2xl font-semibold text-[#173042] truncate">
                {placeName}
              </Drawer.Title>
              <p className="font-sans text-xs text-[#625950] flex items-center gap-1.5">
                <MapPinLine weight="duotone" className="w-3.5 h-3.5 text-[#C85A32] shrink-0" />
                <span>
                  {neighborhood}, {cityName}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close transport guide"
              className="w-11 h-11 rounded-full bg-[#F6EFE3] hover:bg-[#EDE1CF] border border-[#E5D9C5] flex items-center justify-center text-[#173042] transition-colors cursor-pointer shrink-0"
            >
              <X weight="bold" className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 space-y-5">
            {/* Searchable Command Station Selector + Quick Origins */}
            <div className="space-y-3 pb-4 border-b border-[#E5D9C5]">
              <NeighborhoodCommandPicker
                label={`Starting from in ${cityName}`}
                value={originNeighborhood}
                options={availableOrigins}
                onChange={setOriginNeighborhood}
                highlightLabel={`Search ${availableOrigins.length} areas`}
              />

              {quickButtons.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {quickButtons.map((q) => {
                    const active = originNeighborhood === q;
                    return (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setOriginNeighborhood(q)}
                        className={cn(
                          'min-h-[36px] px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border-b-2',
                          active
                            ? 'border-[#C85A32] text-[#173042] bg-[#F6EFE3]/70'
                            : 'border-transparent text-[#625950] hover:text-[#173042]'
                        )}
                      >
                        {normalizeKey(q) === normalizeKey(neighborhood) ? 'Already here' : q}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <MoveAroundResultPanel
              resolution={resolution}
              compact
              onSelectFallbackOrigin={(q) => setOriginNeighborhood(q)}
            />
          </div>

          {/* Footer Link */}
          <div className="shrink-0 bg-[#FFFDF9] border-t border-[#E5D9C5] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-sans text-xs text-[#625950]">
                {isMarrakech
                  ? 'Meter tariffs · pickup zones · 2026 Al Azzouzia bus hub'
                  : normCity === 'agadir'
                    ? 'Metered orange petit taxis · ride apps · Amalway BHNS & ALSA buses'
                    : 'Local taxi fares · ride apps · pickup guidance'}
              </span>
              {normalizeKey(cityId) === 'marrakech' && (
                <LocalizedLink
                  to="/blog/marrakech-airport-to-city-center"
                  onClick={onClose}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C85A32] hover:text-[#9E4222] underline decoration-[#C85A32]/40 underline-offset-4 transition-colors whitespace-nowrap"
                >
                  <AirplaneTilt weight="duotone" className="w-3.5 h-3.5 shrink-0" />
                  <span>Airport to Medina Guide (Bus 19 &amp; Taxi)</span>
                </LocalizedLink>
              )}
            </div>
            <Link
              to={normalizeKey(cityId) ? `/move-around/${normalizeKey(cityId)}` : '/move-around'}
              onClick={onClose}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-bold text-[#173042] hover:text-[#C85A32] transition-colors whitespace-nowrap"
            >
              <span>Full Move Around Planner</span>
              <ArrowRight weight="bold" className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export default MoveAroundDrawer;
