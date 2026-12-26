import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import {
  AirplaneTilt,
  ArrowLeft,
  ArrowRight,
  ArrowsLeftRight,
  BookOpenText,
  Bus,
  Check,
  Compass,
  DeviceMobile,
  MapPin,
  NavigationArrow,
  Taxi,
  Train,
  WarningOctagon,
} from '@phosphor-icons/react';
import { SEO } from '../components/ui/SEO';
import { buildMoveAroundSeo, buildMoveAroundRouteSeo } from '../data/seo/seoEngine';
import { LocalizedLink } from '../components/ui/LocalizedLink';
import { SiteFooter } from '../components/layout/SiteFooter';
import { cn } from '../utils/cn';
import { useLangPath } from '../utils/localeRouting';
import { getAllBlogArticles, getLocalizedArticleContent } from '../data/blog';
import logoImg from '../assets/images/logo.png';
import {
  UPCOMING_MOROCCO_CITIES,
  findCityTransportProfile,
  findCanonicalRoutePathForPair,
  getAvailableCitiesWithTransport,
  getIndexableRoutesForCity,
  getNeighborhoodsForCity,
  resolveMoveAroundForPlace,
  shortPlaceName,
  type PlaceCategory,
} from '../move-around';
import MoveAroundResultPanel from '../components/move-around/MoveAroundResultPanel';
import NeighborhoodCommandPicker from '../components/move-around/NeighborhoodCommandPicker';
import {
  getArrivalHubKind,
  splitTextToBullets,
  TRANSPORT_ARTWORK,
  TransportGraphicFrame,
} from '../components/move-around/transportGraphics';

const CATEGORY_MODES: Array<{ id: PlaceCategory; label: string }> = [
  { id: 'stays', label: 'Riad / Hotel' },
  { id: 'eats', label: 'Restaurant / Café' },
  { id: 'things-to-do', label: 'Landmark / Activity' },
  { id: 'shops', label: 'Shop / Souk' },
];

const CITY_QUICK_ROUTES: Record<string, Array<{ from: string; to: string; label: string }>> = {
  marrakech: [
    { from: 'Guéliz', to: 'Jemaa el-Fna', label: 'Guéliz → Jemaa el-Fna' },
    { from: 'Majorelle', to: 'Jemaa el-Fna', label: 'Majorelle → Jemaa el-Fna' },
    { from: 'Hivernage', to: 'Jemaa el-Fna', label: 'Hivernage → Jemaa el-Fna' },
    { from: 'Palmeraie', to: 'Jemaa el-Fna', label: 'Palmeraie → Jemaa el-Fna' },
    { from: 'Kasbah', to: 'Jemaa el-Fna', label: 'Kasbah → Jemaa el-Fna' },
    { from: 'Mellah', to: 'Jemaa el-Fna', label: 'Mellah → Jemaa el-Fna' },
    { from: 'M’hamid', to: 'Jemaa el-Fna', label: 'M’hamid → Jemaa el-Fna' },
  ],
  agadir: [
    { from: 'Marina Agadir', to: 'Secteur Balnéaire', label: 'Marina → Secteur Balnéaire' },
    { from: 'Founty (Baie des Palmiers)', to: 'Secteur Balnéaire', label: 'Founty → Secteur Balnéaire' },
    { from: 'Nouveau Talborjt', to: 'Secteur Balnéaire', label: 'Nouveau Talborjt → Secteur Balnéaire' },
    { from: 'Talborjt', to: 'Secteur Balnéaire', label: 'Talborjt → Secteur Balnéaire' },
    { from: 'Anza Plage', to: 'Secteur Balnéaire', label: 'Anza Plage → Secteur Balnéaire' },
    { from: 'Dakhla', to: 'Secteur Balnéaire', label: 'Dakhla → Secteur Balnéaire' },
  ],
};

const CITY_DEFAULTS: Record<string, { from: string; to: string }> = {
  marrakech: { from: 'Guéliz', to: 'Jemaa el-Fna' },
  agadir: { from: 'Marina Agadir', to: 'Secteur Balnéaire' },
};

function getHubIcon(type: string) {
  switch (type) {
    case 'airport':
      return <AirplaneTilt weight="duotone" className="w-5 h-5 text-[#C85A32] shrink-0" />;
    case 'train-station':
      return <Train weight="duotone" className="w-5 h-5 text-[#1F4B34] shrink-0" />;
    case 'bus-terminal':
      return <Bus weight="duotone" className="w-5 h-5 text-[#C85A32] shrink-0" />;
    default:
      return <Taxi weight="duotone" className="w-5 h-5 text-[#173042] shrink-0" />;
  }
}

export default function MoveAroundPage() {
  const { citySlug, routeSlug } = useParams<{ citySlug?: string; routeSlug?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { lang } = useLangPath();
  const cities = useMemo(() => getAvailableCitiesWithTransport(), []);
  const defaultCityId = cities[0]?.cityId || 'marrakech';

  const matchedSlugProfile = useMemo(
    () => (citySlug ? findCityTransportProfile(citySlug) : undefined),
    [citySlug]
  );

  const queryCity = searchParams.get('city');
  const matchedQueryProfile = useMemo(
    () => (!citySlug && queryCity ? findCityTransportProfile(queryCity) : undefined),
    [citySlug, queryCity]
  );

  const isCityPage = Boolean(matchedSlugProfile);
  const cityId = matchedSlugProfile?.cityId || defaultCityId;

  const routeSeoBundle = useMemo(
    () => (isCityPage && routeSlug ? buildMoveAroundRouteSeo(cityId, routeSlug) : null),
    [isCityPage, cityId, routeSlug]
  );
  const activeRouteContent = routeSeoBundle?.routeContent ?? null;

  const cityRouteEntries = useMemo(() => getIndexableRoutesForCity(cityId), [cityId]);
  const hubRouteEntries = useMemo(
    () => cityRouteEntries.filter((e) => e.route.isHubRoute),
    [cityRouteEntries]
  );
  const popularRouteEntries = useMemo(
    () => cityRouteEntries.filter((e) => !e.route.isHubRoute && e.indexable),
    [cityRouteEntries]
  );
  const otherRouteEntries = useMemo(
    () => cityRouteEntries.filter((e) => !e.route.isHubRoute && !e.indexable),
    [cityRouteEntries]
  );

  const neighborhoods = useMemo(() => getNeighborhoodsForCity(cityId), [cityId]);
  const airportHub = useMemo(
    () => neighborhoods.find((n) => getArrivalHubKind(n) === 'airport'),
    [neighborhoods]
  );
  const secondaryHub = useMemo(
    () =>
      neighborhoods.find((n) => getArrivalHubKind(n) === 'train-station') ??
      neighborhoods.find((n) => getArrivalHubKind(n) === 'bus-terminal'),
    [neighborhoods]
  );
  const secondaryHubKind = secondaryHub ? getArrivalHubKind(secondaryHub) : undefined;
  const hasArrivalHubs = Boolean(airportHub || secondaryHub);
  const cityDefaults = CITY_DEFAULTS[cityId] ?? {
    from: neighborhoods[0] || '',
    to: neighborhoods[1] || neighborhoods[0] || '',
  };
  const quickRoutes = CITY_QUICK_ROUTES[cityId] ?? CITY_QUICK_ROUTES.marrakech;
  const isAgadirCity = cityId === 'agadir';

  const initialDest =
    activeRouteContent?.toLabel || searchParams.get('to') || cityDefaults.to;
  const initialFrom =
    activeRouteContent?.fromLabel ||
    searchParams.get('from') ||
    (neighborhoods.includes(cityDefaults.from) ? cityDefaults.from : neighborhoods[0] || cityDefaults.from);

  const [fromNeighborhood, setFromNeighborhood] = useState<string>(initialFrom);
  const [toNeighborhood, setToNeighborhood] = useState<string>(initialDest);
  const [placeCategory, setPlaceCategory] = useState<PlaceCategory>('stays');

  useEffect(() => {
    if (!activeRouteContent) return;
    setFromNeighborhood(activeRouteContent.fromLabel);
    setToNeighborhood(activeRouteContent.toLabel);
  }, [activeRouteContent?.canonicalPath]);

  useEffect(() => {
    if (neighborhoods.length === 0) return;
    if (!neighborhoods.includes(fromNeighborhood)) {
      setFromNeighborhood(neighborhoods.includes(cityDefaults.from) ? cityDefaults.from : neighborhoods[0]);
    }
    if (!neighborhoods.includes(toNeighborhood)) {
      setToNeighborhood(
        neighborhoods.includes(cityDefaults.to) ? cityDefaults.to : neighborhoods[0]
      );
    }
  }, [neighborhoods, fromNeighborhood, toNeighborhood, cityDefaults.from, cityDefaults.to]);

  const cityProfile = useMemo(() => findCityTransportProfile(cityId), [cityId]);
  const cityName = cityProfile?.cityName || 'Marrakech';

  const suggestedTransportGuides = useMemo(() => {
    const normCity = cityId.trim().toLowerCase();
    return getAllBlogArticles().filter(
      (a) => a.cityId.toLowerCase() === normCity && a.desk === 'transport'
    );
  }, [cityId]);

  const resolution = useMemo(
    () =>
      resolveMoveAroundForPlace(
        {
          cityId,
          cityName,
          neighborhood: fromNeighborhood,
        },
        {
          placeId: `${cityId}:${toNeighborhood}`,
          placeName: toNeighborhood,
          category: placeCategory,
          cityId,
          cityName,
          neighborhood: toNeighborhood,
        }
      ),
    [cityId, cityName, fromNeighborhood, toNeighborhood, placeCategory]
  );

  const petitTaxiBullets = useMemo(
    () => splitTextToBullets(cityProfile?.petitTaxi?.notes, 3),
    [cityProfile?.petitTaxi?.notes]
  );
  const rideAppBullets = useMemo(
    () => splitTextToBullets(cityProfile?.rideApps?.statusNote, 3),
    [cityProfile?.rideApps?.statusNote]
  );
  const busBullets = useMemo(
    () => splitTextToBullets(cityProfile?.publicTransit?.notes, 3),
    [cityProfile?.publicTransit?.notes]
  );

  const moveAroundSeo = useMemo(
    () => routeSeoBundle ?? buildMoveAroundSeo(isCityPage ? cityId : undefined),
    [routeSeoBundle, isCityPage, cityId]
  );

  const currentPairCanonicalPath = useMemo(
    () => findCanonicalRoutePathForPair(cityId, fromNeighborhood, toNeighborhood),
    [cityId, fromNeighborhood, toNeighborhood]
  );

  // Unknown or unpopulated city route redirects cleanly to the Morocco hub to avoid soft-404s
  if (citySlug && !matchedSlugProfile) {
    return <Navigate to="/move-around" replace />;
  }

  // Unknown route slug under a live city redirects cleanly to that city's Move Around hub
  if (isCityPage && routeSlug && !routeSeoBundle) {
    return <Navigate to={`/move-around/${cityId}`} replace />;
  }

  // Reverse route slug (B-to-A) canonicalizes to the single canonical URL (A-to-B)
  if (routeSeoBundle && routeSeoBundle.isReverse) {
    return <Navigate to={routeSeoBundle.canonical} replace />;
  }

  // Canonicalize legacy ?city=<liveCity> links on the root hub to /move-around/<city>
  if (!citySlug && matchedQueryProfile) {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('city');
    const qs = nextParams.toString();
    return (
      <Navigate
        to={`/move-around/${matchedQueryProfile.cityId}${qs ? `?${qs}` : ''}`}
        replace
      />
    );
  }

  const handleSwap = () => {
    const prevFrom = fromNeighborhood;
    setFromNeighborhood(toNeighborhood);
    setToNeighborhood(prevFrom);
  };

  const handleCitySelection = (nextValue: string) => {
    if (nextValue === 'morocco') {
      navigate('/move-around');
      return;
    }
    navigate(`/move-around/${nextValue}`);
  };

  const handleSelectArrivalHub = (hubName: string, targetOverride?: string) => {
    setFromNeighborhood(hubName);
    if (targetOverride) {
      setToNeighborhood(targetOverride);
    } else if (toNeighborhood === hubName) {
      setToNeighborhood(neighborhoods.includes(cityDefaults.to) ? cityDefaults.to : neighborhoods[0]);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#29231F] font-sans">
      <SEO
        title={moveAroundSeo.title}
        description={moveAroundSeo.description}
        canonical={moveAroundSeo.canonical}
        image={moveAroundSeo.image}
        schemaType={moveAroundSeo.schemaType}
        schemaData={moveAroundSeo.schemaData}
        breadcrumbs={moveAroundSeo.breadcrumbs}
        faq={moveAroundSeo.faq}
        cityKey={isCityPage ? cityId : undefined}
        cityName={isCityPage ? cityName : 'Morocco'}
        noIndex={activeRouteContent ? !activeRouteContent.indexable : false}
        disableHreflang
      />

      {/* Top Navigation */}
      <header className="border-b border-[#E9D8C8] bg-[#FFFDF9]/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <LocalizedLink to="/" className="flex items-center gap-2.5 min-w-0 group">
              <img
                src={logoImg}
                alt="Moroccan Mate logo"
                className="w-8 h-8 object-contain shrink-0"
              />
              <span className="font-display text-lg font-semibold text-[#173042] whitespace-nowrap">
                Moroccan Mate
              </span>
            </LocalizedLink>
            <span className="hidden sm:inline text-[#D6CEBE]" aria-hidden="true">
              /
            </span>
            <Link
              to="/move-around"
              className="hidden sm:inline text-xs font-bold uppercase tracking-[0.14em] text-[#C85A32] hover:text-[#9E4222] whitespace-nowrap transition-colors"
            >
              Move Around Morocco
            </Link>
            {isCityPage && (
              <>
                <span className="hidden md:inline text-[#D6CEBE]" aria-hidden="true">
                  /
                </span>
                <Link
                  to={`/move-around/${cityId}`}
                  className="hidden md:inline text-xs font-semibold text-[#173042] hover:text-[#C85A32] whitespace-nowrap transition-colors"
                >
                  {cityName}
                </Link>
              </>
            )}
            {activeRouteContent && (
              <>
                <span className="hidden lg:inline text-[#D6CEBE]" aria-hidden="true">
                  /
                </span>
                <span className="hidden lg:inline text-xs font-medium text-[#5E5448] truncate max-w-[260px]">
                  {activeRouteContent.shortFrom} to {activeRouteContent.shortTo}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <LocalizedLink
              to={`/eat/${isCityPage ? cityId : 'marrakech'}/near-me`}
              className="min-h-[38px] hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#EADBCE] hover:border-[#C85A32]/50 text-xs font-semibold text-[#29231F] transition-colors whitespace-nowrap"
            >
              <Compass weight="duotone" className="w-4 h-4 text-[#C85A32]" />
              <span>Near Me</span>
            </LocalizedLink>
            <LocalizedLink
              to="/"
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#173042] hover:bg-[#0F2230] text-xs font-semibold text-white transition-colors whitespace-nowrap"
            >
              <ArrowLeft weight="bold" className="w-3.5 h-3.5" />
              <span>Explore Morocco</span>
            </LocalizedLink>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 space-y-9">
        {/* Section 1: Editorial Hero Title */}
        <section className="pb-6 border-b border-[#DFD2BC] space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C85A32]">
                <NavigationArrow weight="duotone" className="w-4 h-4 shrink-0" />
                <span>
                  {activeRouteContent
                    ? `${cityName} Route Guide · ${activeRouteContent.isHubRoute ? 'Hub Transfer' : 'Neighborhood Pair'}`
                    : isCityPage
                      ? `City Transit Planner · ${cityName} (${cityRouteEntries.length} routes)`
                      : 'Morocco Transit Planner · Nationwide Guide'}
                </span>
              </div>
              <h1
                className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#173042] tracking-tight leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                {activeRouteContent
                  ? activeRouteContent.h1
                  : isCityPage
                    ? `How to Move Around ${cityName}`
                    : 'How to Move Around Morocco'}
              </h1>
              <p className="text-sm sm:text-base text-[#5E5448] leading-snug">
                {activeRouteContent
                  ? activeRouteContent.summary
                  : isCityPage
                    ? isAgadirCity
                      ? `Compare orange petit taxi meters, AGA Airport grand taxis, AE Aerobus, ride apps, and the Amalway BHNS Busway across ${cityRouteEntries.length} dedicated route guides.`
                      : `Compare ${cityName} petit taxi meters, ride apps, city buses, and car-free Medina gates across ${cityRouteEntries.length} dedicated route guides.`
                    : 'Compare petit taxi meters, ride-hailing apps, city buses, and hub transfers across Morocco—live now for Marrakech (325 routes) and Agadir (153 routes).'}
              </p>
            </div>

            {/* City Selector (Routes cleanly between Morocco Hub & Dedicated City Pages) */}
            <div className="flex items-center gap-3 shrink-0">
              <label className="flex items-center gap-2 text-xs text-[#625950]">
                <span className="font-bold uppercase tracking-wider text-[11px] text-[#8E5B37]">
                  Guide:
                </span>
                <select
                  value={isCityPage ? cityId : 'morocco'}
                  onChange={(e) => handleCitySelection(e.target.value)}
                  className="min-h-[40px] border-b border-[#173042]/30 bg-transparent pr-4 py-1 text-sm font-bold text-[#173042] focus:outline-none focus:border-[#C85A32] cursor-pointer"
                >
                  <option value="morocco">All Morocco (Overview)</option>
                  {cities.map((c) => {
                    const count = getIndexableRoutesForCity(c.cityId).length;
                    return (
                      <option key={c.cityId} value={c.cityId}>
                        {c.cityName} (Live · {count} routes)
                      </option>
                    );
                  })}
                </select>
              </label>
            </div>
          </div>

          {/* Morocco City Coverage Strip: links live city pages + honest upcoming roadmap */}
          <div className="pt-3 border-t border-[#EFE7D9] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37]">
              City Guides:
            </span>
            {cities.map((c) => {
              const active = isCityPage && c.cityId === cityId;
              return (
                <Link
                  key={c.cityId}
                  to={`/move-around/${c.cityId}`}
                  className={cn(
                    'inline-flex items-center gap-1.5 font-semibold transition-colors whitespace-nowrap',
                    active
                      ? 'text-[#C85A32] underline underline-offset-4 font-bold'
                      : 'text-[#173042] hover:text-[#C85A32]'
                  )}
                >
                  <MapPin weight="duotone" className="w-3.5 h-3.5 text-[#C85A32]" />
                  <span>{c.cityName} (Live)</span>
                </Link>
              );
            })}
            <span aria-hidden="true" className="text-[#C8BFB2]">
              |
            </span>
            <span className="text-[#6A5E52] leading-snug">
              Expanding next:{' '}
              {UPCOMING_MOROCCO_CITIES.map((u) => u.cityName).join(' · ')}
            </span>
          </div>
        </section>

        {/* Section 2: Open Architectural Route Selector (Standout Arrival Hubs + cmdk Command Pickers + Radix Tabs) */}
        <section id="route-planner" aria-label="Route Planner" className="space-y-6 scroll-mt-24">
          {/* Standout Airport & Train Station Shortcut Bar */}
          {hasArrivalHubs && (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C85A32]">
                  Arriving or Leaving? Start from a Main Hub
                </p>
                <span className="text-xs text-[#625950]">
                  One tap to check taxi rates, shuttle bus & transfers
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] gap-3">
                {airportHub && (() => {
                  const isActive = fromNeighborhood === airportHub || toNeighborhood === airportHub;
                  const isOrigin = fromNeighborhood === airportHub;
                  return (
                    <button
                      type="button"
                      onClick={() => handleSelectArrivalHub(airportHub)}
                      className={cn(
                        'group relative text-left rounded-2xl border p-4 flex items-center gap-3.5 transition-all cursor-pointer',
                        isActive
                          ? 'bg-[#FDF0EA] border-[#C85A32] shadow-[0_8px_22px_rgba(200,90,50,0.14)]'
                          : 'bg-[#FFFDF9] border-[#DFD2BC] hover:border-[#C85A32]/70 hover:bg-[#FAF3EA]'
                      )}
                    >
                      <span
                        className={cn(
                          'w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border transition-colors',
                          isActive
                            ? 'bg-[#C85A32] border-[#C85A32] text-white'
                            : 'bg-[#FDF0EA] border-[#E5B8A6] text-[#C85A32]'
                        )}
                      >
                        <AirplaneTilt weight="duotone" className="w-6 h-6" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C85A32]">
                            Airport
                          </span>
                          {isActive && (
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#B24D27]">
                              {isOrigin ? 'Selected · From' : 'Selected · To'}
                            </span>
                          )}
                        </div>
                        <span className="block font-display text-lg font-semibold text-[#173042] truncate">
                          {airportHub}
                        </span>
                        <span className="block text-xs text-[#5E5448] truncate">
                          {isAgadirCity
                            ? 'Grand taxi · AE Aerobus · Private transfer'
                            : 'Official taxi · Line 19 bus · Private transfer'}
                        </span>
                      </div>
                    </button>
                  );
                })()}

                {secondaryHub && (() => {
                  const isActive = fromNeighborhood === secondaryHub || toNeighborhood === secondaryHub;
                  const isOrigin = fromNeighborhood === secondaryHub;
                  const isBus = secondaryHubKind === 'bus-terminal';
                  return (
                    <button
                      type="button"
                      onClick={() => handleSelectArrivalHub(secondaryHub)}
                      className={cn(
                        'group relative text-left rounded-2xl border p-4 flex items-center gap-3.5 transition-all cursor-pointer',
                        isActive
                          ? 'bg-[#EDF5F0] border-[#1F4B34] shadow-[0_8px_22px_rgba(31,75,52,0.12)]'
                          : 'bg-[#FFFDF9] border-[#DFD2BC] hover:border-[#1F4B34]/70 hover:bg-[#F3F8F5]'
                      )}
                    >
                      <span
                        className={cn(
                          'w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border transition-colors',
                          isActive
                            ? 'bg-[#1F4B34] border-[#1F4B34] text-white'
                            : 'bg-[#EDF5F0] border-[#B9D3C3] text-[#1F4B34]'
                        )}
                      >
                        {isBus ? (
                          <Bus weight="duotone" className="w-6 h-6" />
                        ) : (
                          <Train weight="duotone" className="w-6 h-6" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1F4B34]">
                            {isBus ? 'Bus Station' : 'Train Station'}
                          </span>
                          {isActive && (
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1F4B34]">
                              {isOrigin ? 'Selected · From' : 'Selected · To'}
                            </span>
                          )}
                        </div>
                        <span className="block font-display text-lg font-semibold text-[#173042] truncate">
                          {secondaryHub}
                        </span>
                        <span className="block text-xs text-[#5E5448] truncate">
                          {isBus
                            ? 'Intercity coaches · Orange taxi · BHNS'
                            : 'ONCF trains · Metered taxis · Supratours'}
                        </span>
                      </div>
                    </button>
                  );
                })()}

                {airportHub && secondaryHub && (() => {
                  const isLinkActive =
                    (fromNeighborhood === airportHub && toNeighborhood === secondaryHub) ||
                    (fromNeighborhood === secondaryHub && toNeighborhood === airportHub);
                  return (
                    <button
                      type="button"
                      onClick={() => handleSelectArrivalHub(airportHub, secondaryHub)}
                      className={cn(
                        'rounded-2xl border px-4 py-3.5 flex sm:flex-col items-center justify-center gap-1.5 text-center transition-colors cursor-pointer sm:col-span-2 lg:col-span-1 lg:min-w-[144px]',
                        isLinkActive
                          ? 'bg-[#173042] border-[#173042] text-white'
                          : 'bg-[#FFFDF9] border-[#DFD2BC] text-[#173042] hover:border-[#173042]/60 hover:bg-[#FAF7F2]'
                      )}
                    >
                      <ArrowsLeftRight weight="bold" className="w-4 h-4 shrink-0" />
                      <span className="text-xs font-bold whitespace-nowrap">
                        {secondaryHubKind === 'bus-terminal' ? 'Airport ↔ Bus' : 'Airport ↔ Train'}
                      </span>
                      <span
                        className={cn(
                          'text-[11px] whitespace-nowrap hidden sm:inline',
                          isLinkActive ? 'text-white/80' : 'text-[#625950]'
                        )}
                      >
                        Direct transfer
                      </span>
                    </button>
                  );
                })()}
              </div>
            </div>
          )}

          {/* From -> Swap -> To Station Pickers */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-6 items-end">
            <NeighborhoodCommandPicker
              label="From — Hub or Quarter"
              value={fromNeighborhood}
              options={neighborhoods}
              onChange={setFromNeighborhood}
              highlightLabel="Search"
            />

            <div className="flex justify-center md:pb-2">
              <button
                type="button"
                onClick={handleSwap}
                aria-label="Swap origin and destination"
                title="Swap direction"
                className="min-h-[44px] min-w-[44px] rounded-full border border-[#DFD2BC] bg-[#FFFDF9] hover:bg-[#F6EFE3] hover:border-[#C85A32] flex items-center justify-center text-[#173042] transition-colors cursor-pointer"
              >
                <ArrowsLeftRight weight="bold" className="w-4 h-4" />
              </button>
            </div>

            <NeighborhoodCommandPicker
              label="To — Hub or Quarter"
              value={toNeighborhood}
              options={neighborhoods}
              onChange={setToNeighborhood}
              highlightLabel="Search"
            />
          </div>

          {/* Radix Underline Category Switcher + Quick Jemaa el-Fna Text Rail */}
          <div className="border-y border-[#E5D9C5] py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <Tabs.Root
              value={placeCategory}
              onValueChange={(v) => setPlaceCategory(v as PlaceCategory)}
              className="flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E5B37] shrink-0">
                Heading to:
              </span>
              <Tabs.List
                aria-label="Destination category"
                className="flex flex-wrap items-center gap-x-4 gap-y-1"
              >
                {CATEGORY_MODES.map((cat) => (
                  <Tabs.Trigger
                    key={cat.id}
                    value={cat.id}
                    className={cn(
                      'min-h-[36px] py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border-b-2 focus:outline-none',
                      'border-transparent text-[#625950] hover:text-[#173042]',
                      'data-[state=active]:border-[#C85A32] data-[state=active]:text-[#173042] data-[state=active]:font-bold'
                    )}
                  >
                    {cat.label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
            </Tabs.Root>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#6A5E52] mr-1">
                Corridors:
              </span>
              {quickRoutes.map((qr, idx) => {
                const isSelected =
                  fromNeighborhood === qr.from && toNeighborhood === qr.to;
                return (
                  <React.Fragment key={qr.label}>
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#C8BFB2]">
                        ·
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setFromNeighborhood(qr.from);
                        setToNeighborhood(qr.to);
                      }}
                      className={cn(
                        'py-1 transition-colors cursor-pointer whitespace-nowrap',
                        isSelected
                          ? 'text-[#C85A32] font-bold underline underline-offset-4'
                          : 'text-[#4C4339] hover:text-[#173042] font-medium'
                      )}
                    >
                      {shortPlaceName(qr.from)}
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Editorial Transit Board Result */}
        <section aria-label="Route Transport Options" className="space-y-4">
          {currentPairCanonicalPath &&
            (!activeRouteContent || activeRouteContent.canonicalPath !== currentPairCanonicalPath) && (
              <div className="rounded-xl border border-[#DFD2BC] bg-[#FFFDF9] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#4C4339]">
                  Viewing <strong className="text-[#173042]">{fromNeighborhood}</strong> to{' '}
                  <strong className="text-[#173042]">{toNeighborhood}</strong>
                </span>
                <Link
                  to={currentPairCanonicalPath}
                  className="inline-flex items-center gap-1 font-bold text-[#C85A32] hover:text-[#9E4222] underline underline-offset-2"
                >
                  <span>Open full route page &amp; fare table</span>
                  <ArrowRight weight="bold" className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

          <MoveAroundResultPanel
            resolution={resolution}
            onSelectFallbackOrigin={(originQ) => {
              setFromNeighborhood(originQ);
              setToNeighborhood(cityDefaults.to);
            }}
          />

          {/* Quick Comparison Table & Related Routes on Dedicated Route Pages */}
          {activeRouteContent && (
            <div className="pt-6 space-y-6">
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#173042]">
                  {activeRouteContent.shortFrom} to {activeRouteContent.shortTo}: Side-by-Side Comparison
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9]">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[#E5D9C5] bg-[#FAF3EA] text-[#173042]">
                        <th className="py-3 px-4 font-bold">Option</th>
                        <th className="py-3 px-4 font-bold">Day Price</th>
                        <th className="py-3 px-4 font-bold">Night (20:00+)</th>
                        <th className="py-3 px-4 font-bold">Time</th>
                        <th className="py-3 px-4 font-bold">Luggage</th>
                        <th className="py-3 px-4 font-bold">Capacity</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE7D9]">
                      {activeRouteContent.comparisonRows.map((row) => (
                        <tr key={`${row.mode}-${row.label}`}>
                          <td className="py-3 px-4">
                            <span className="font-semibold text-[#173042] block">{row.label}</span>
                            {row.tag && (
                              <span className="text-[11px] font-semibold text-[#C85A32]">{row.tag}</span>
                            )}
                          </td>
                          <td className="py-3 px-4 font-semibold text-[#173042] whitespace-nowrap">
                            {row.dayPriceText}
                          </td>
                          <td className="py-3 px-4 text-[#4C4339] whitespace-nowrap">
                            {row.nightPriceText}
                          </td>
                          <td className="py-3 px-4 text-[#4C4339] whitespace-nowrap">
                            {row.durationText}
                          </td>
                          <td className="py-3 px-4 text-[#4C4339] whitespace-nowrap">
                            {row.luggageText}
                          </td>
                          <td className="py-3 px-4 text-[#4C4339] whitespace-nowrap">
                            {row.maxPassengersText}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {activeRouteContent.relatedRoutes.length > 0 && (
                <div className="space-y-3">
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#173042]">
                    Related {cityName} Routes
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {activeRouteContent.relatedRoutes.map((rel) => (
                      <Link
                        key={rel.path}
                        to={rel.path}
                        className="rounded-xl border border-[#DFD2BC] bg-[#FFFDF9] hover:border-[#C85A32]/60 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm transition-colors"
                      >
                        <span className="font-medium text-[#173042] truncate">{rel.label}</span>
                        {rel.distanceText && (
                          <span className="text-[11px] text-[#6A5E52] shrink-0 tabular-nums">
                            {rel.distanceText}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Section 4: Editorial Broadsheet Matrix — Marrakech Transport Ground Rules (Selected Element) */}
        {cityProfile && (
          <section className="pt-8 border-t-2 border-[#173042]/15 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E5B37]">
                  Local Reference Sheet
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#173042]">
                  {cityProfile.cityName} Transport Ground Rules
                </h2>
              </div>
              <span className="text-xs font-medium text-[#625950] tabular-nums">
                Day 06:00–20:00 · Night +50% after 20:00
              </span>
            </div>

            {/* Top Hairline 3-Column Visual Fleet Matrix (Zero Boxed Cards Inside Boxes) */}
            <div className="border-y border-[#DFD2BC] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DFD2BC]">
              {/* Column 1: Petit Taxi */}
              {cityProfile.petitTaxi && (
                <article className="py-5 md:pr-6 flex flex-col gap-4">
                  <TransportGraphicFrame
                    src={TRANSPORT_ARTWORK.petitTaxi}
                    alt={`${cityProfile.petitTaxi.colorName || ''} ${cityProfile.cityName} Petit Taxi`.trim()}
                    mode="petit-taxi"
                    className="w-full aspect-[16/10] rounded-lg border border-[#E5D9C5]"
                  />

                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-[#173042] flex items-center gap-2">
                      <Taxi weight="duotone" className="w-5 h-5 text-[#C85A32]" />
                      <span>Petit Taxi</span>
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#625950]">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-[#C8BFB2]"
                        style={{
                          backgroundColor:
                            cityProfile.petitTaxi.colorHex || '#E5D3B3',
                        }}
                        aria-hidden="true"
                      />
                      <span>{cityProfile.petitTaxi.colorName}</span>
                    </span>
                  </div>

                  {/* Typographic Metric Row */}
                  <dl className="grid grid-cols-3 border-y border-[#EFE7D9] py-2.5 text-center tabular-nums divide-x divide-[#EFE7D9]">
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-[#71685F]">
                        Drop Start
                      </dt>
                      <dd className="font-display text-lg font-bold text-[#173042]">
                        {cityProfile.petitTaxi.meterStartMad} MAD
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-[#71685F]">
                        Day Min
                      </dt>
                      <dd className="font-display text-lg font-bold text-[#173042]">
                        {cityProfile.petitTaxi.minFareDayMad} MAD
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-[#71685F]">
                        Night Min
                      </dt>
                      <dd className="font-display text-lg font-bold text-[#173042]">
                        {cityProfile.petitTaxi.minFareNightMad} MAD
                      </dd>
                    </div>
                  </dl>

                  <ul className="space-y-1.5 text-xs text-[#3F372E] leading-snug">
                    {petitTaxiBullets.map((line, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check
                          weight="bold"
                          className="w-3.5 h-3.5 text-[#1F4B34] shrink-0 mt-0.5"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )}

              {/* Column 2: Ride-Hailing Apps */}
              {cityProfile.rideApps && (
                <article className="py-5 md:px-6 flex flex-col gap-4">
                  <TransportGraphicFrame
                    src={TRANSPORT_ARTWORK.rideApp}
                    alt={`${cityProfile.cityName} ride-hailing apps pickup`}
                    mode="ride-app"
                    className="w-full aspect-[16/10] rounded-lg border border-[#E5D9C5]"
                  />

                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-[#173042] flex items-center gap-2">
                      <DeviceMobile
                        weight="duotone"
                        className="w-5 h-5 text-[#1F4B34]"
                      />
                      <span>Ride Apps</span>
                    </h3>
                    <span className="text-xs font-semibold text-[#1F4B34]">
                      {cityProfile.rideApps.apps.length} active options
                    </span>
                  </div>

                  {/* Clean App Tariff Ledger */}
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-1 border-y border-[#EFE7D9] py-2.5 text-xs tabular-nums">
                    {cityProfile.rideApps.apps.map((app) => (
                      <div
                        key={app}
                        className="flex items-baseline justify-between"
                      >
                        <dt className="font-bold text-[#173042]">{app}</dt>
                        <dd className="text-[11px] text-[#625950]">
                          {app === 'inDrive'
                            ? '15–30 MAD'
                            : app === 'Roby'
                              ? '+15 fee'
                              : app === 'Uber'
                                ? 'Licensed'
                                : 'Patchy'}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <ul className="space-y-1.5 text-xs text-[#3F372E] leading-snug">
                    {rideAppBullets.map((line, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check
                          weight="bold"
                          className="w-3.5 h-3.5 text-[#1F4B34] shrink-0 mt-0.5"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )}

              {/* Column 3: City Bus (Hafila) */}
              {cityProfile.publicTransit && (
                <article className="py-5 md:pl-6 flex flex-col gap-4">
                  <TransportGraphicFrame
                    src={TRANSPORT_ARTWORK.cityBus}
                    alt={`${cityProfile.cityName} city bus transit`}
                    mode="city-bus"
                    className="w-full aspect-[16/10] rounded-lg border border-[#E5D9C5]"
                  />

                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-[#173042] flex items-center gap-2">
                      <Bus weight="duotone" className="w-5 h-5 text-[#C85A32]" />
                      <span>{isAgadirCity ? 'BHNS & ALSA Bus' : 'City Bus (Hafila)'}</span>
                    </h3>
                    <span className="text-xs text-[#625950]">
                      {cityProfile.publicTransit.hasTram ? 'Tramway + Bus' : isAgadirCity ? 'Dedicated Busway' : 'No tramway'}
                    </span>
                  </div>

                  {/* Typographic Bus Fares */}
                  <dl className="grid grid-cols-2 border-y border-[#EFE7D9] py-2.5 text-center tabular-nums divide-x divide-[#EFE7D9]">
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-[#71685F]">
                        {isAgadirCity ? 'BHNS / ALSA' : 'Urban Lines'}
                      </dt>
                      <dd className="font-display text-lg font-bold text-[#173042]">
                        {isAgadirCity ? '4–5.5 MAD' : `4–${cityProfile.publicTransit.ticketPriceMad ?? 5} MAD`}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-[#71685F]">
                        {isAgadirCity ? 'AE Aerobus' : 'Line 19 Airport'}
                      </dt>
                      <dd className="font-display text-lg font-bold text-[#173042]">
                        {isAgadirCity ? '50 MAD' : '30 MAD'}
                      </dd>
                    </div>
                  </dl>

                  <ul className="space-y-1.5 text-xs text-[#3F372E] leading-snug">
                    {busBullets.map((line, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check
                          weight="bold"
                          className="w-3.5 h-3.5 text-[#1F4B34] shrink-0 mt-0.5"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )}
            </div>

            {/* Asymmetric Two-Column Broadsheet Ledger: Hubs Timetable + Numbered Ground Rules */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-start">
              {/* Left: Primary Transit Hubs Timetable */}
              {cityProfile.hubs && cityProfile.hubs.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#6A5E52]">
                      Primary Transit Hubs & Gates
                    </h3>
                    <span className="text-xs text-[#7A6F64] tabular-nums">
                      {cityProfile.hubs.length} hubs
                    </span>
                  </div>

                  <dl className="border-y border-[#DFD2BC] divide-y divide-[#E5D9C5]">
                    {cityProfile.hubs.map((hub) => {
                      const shortInfo = splitTextToBullets(hub.info, 2);
                      const matchedRouteHub =
                        hub.type === 'airport'
                          ? airportHub
                          : hub.type === 'train-station' || hub.type === 'bus-terminal'
                            ? secondaryHub
                            : undefined;
                      return (
                        <div
                          key={hub.id}
                          className="py-3.5 flex items-start gap-3"
                        >
                          <span className="mt-0.5">{getHubIcon(hub.type)}</span>
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <dt className="text-sm font-bold text-[#173042]">
                                {hub.name}
                              </dt>
                              {matchedRouteHub ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    handleSelectArrivalHub(matchedRouteHub);
                                    document
                                      .getElementById('route-planner')
                                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                  }}
                                  className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#C85A32] hover:text-[#9E4222] cursor-pointer"
                                >
                                  <span>Plan route</span>
                                  <ArrowRight weight="bold" className="w-3 h-3" />
                                </button>
                              ) : (
                                hub.neighborhood && (
                                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8E5B37]">
                                    {hub.neighborhood}
                                  </span>
                                )
                              )}
                            </div>
                            {shortInfo.length > 0 && (
                              <dd className="text-xs text-[#4C4339] leading-snug">
                                {shortInfo.join(' · ')}
                              </dd>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              )}

              {/* Right: Numbered City Ground Rules Ledger */}
              {cityProfile.generalAdvices && cityProfile.generalAdvices.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#6A5E52]">
                      Street & Fare Rules
                    </h3>
                    <WarningOctagon
                      weight="duotone"
                      className="w-4 h-4 text-[#C85A32]"
                    />
                  </div>

                  <ol className="border-y border-[#DFD2BC] divide-y divide-[#E5D9C5]">
                    {cityProfile.generalAdvices.map((advice, idx) => {
                      const bullets = splitTextToBullets(advice.message, 2);
                      return (
                        <li
                          key={advice.id}
                          className="py-3.5 flex items-start gap-3 text-xs leading-snug"
                        >
                          <span className="font-display text-lg font-bold text-[#C85A32]/75 leading-none shrink-0 tabular-nums">
                            0{idx + 1}
                          </span>
                          <div className="space-y-0.5">
                            <span className="font-bold text-[#173042] block text-sm">
                              {advice.title}
                            </span>
                            <span className="text-[#4C4339] block">
                              {bullets.join(' · ')}
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Section 5: Visible Transport FAQs (Bound 1:1 to FAQPage JSON-LD) */}
        {moveAroundSeo.faq && moveAroundSeo.faq.length > 0 && (
          <section
            aria-label={
              isCityPage
                ? `${cityName} Transport Frequently Asked Questions`
                : 'Morocco Transport Frequently Asked Questions'
            }
            className="pt-8 border-t-2 border-[#173042]/15 space-y-5"
          >
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E5B37]">
                Quick Answers
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#173042]">
                {isCityPage
                  ? `Getting Around ${cityName}: Frequently Asked Questions`
                  : 'Getting Around Morocco: Frequently Asked Questions'}
              </h2>
            </div>

            <dl className="border-y border-[#DFD2BC] divide-y divide-[#E5D9C5]">
              {moveAroundSeo.faq.map((item) => (
                <div key={item.question} className="py-4 space-y-1.5">
                  <dt className="font-display text-base sm:text-lg font-semibold text-[#173042]">
                    {item.question}
                  </dt>
                  <dd className="text-xs sm:text-sm text-[#4C4339] leading-relaxed max-w-4xl">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Section 5B: All Dedicated Route Guides Directory (always mounted in DOM for crawlability) */}
        {cityRouteEntries.length > 0 && (
          <section
            aria-label={`All ${cityName} route guides`}
            className="pt-8 border-t-2 border-[#173042]/15 space-y-5"
          >
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E5B37]">
                Full Route Index
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#173042]">
                All {cityRouteEntries.length} {cityName} Transport Routes
              </h2>
              <p className="text-xs sm:text-sm text-[#5E5448] max-w-3xl">
                Every neighborhood-to-neighborhood and arrival hub pair has its own dedicated page with day and night taxi fares, ride-app tips, bus lines, and French/Darija driver cards.
              </p>
            </div>

            {hubRouteEntries.length > 0 && (
              <details open={!activeRouteContent} className="rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] p-4 sm:p-5">
                <summary className="cursor-pointer font-display text-lg font-semibold text-[#173042]">
                  {isAgadirCity ? 'Airport & Bus Station Transfers' : 'Airport & Train Station Transfers'} ({hubRouteEntries.length})
                </summary>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {hubRouteEntries.map((entry) => (
                    <Link
                      key={entry.path}
                      to={entry.path}
                      className="text-xs sm:text-sm text-[#173042] hover:text-[#C85A32] hover:underline py-1 truncate"
                    >
                      {shortPlaceName(entry.route.fromNeighborhood)} → {shortPlaceName(entry.route.toNeighborhood)}
                    </Link>
                  ))}
                </div>
              </details>
            )}

            {popularRouteEntries.length > 0 && (
              <details open={!activeRouteContent} className="rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] p-4 sm:p-5">
                <summary className="cursor-pointer font-display text-lg font-semibold text-[#173042]">
                  Popular Tourist Routes ({popularRouteEntries.length})
                </summary>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {popularRouteEntries.map((entry) => (
                    <Link
                      key={entry.path}
                      to={entry.path}
                      className="text-xs sm:text-sm text-[#173042] hover:text-[#C85A32] hover:underline py-1 truncate"
                    >
                      {shortPlaceName(entry.route.fromNeighborhood)} → {shortPlaceName(entry.route.toNeighborhood)}
                    </Link>
                  ))}
                </div>
              </details>
            )}

            {otherRouteEntries.length > 0 && (
              <details className="rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] p-4 sm:p-5">
                <summary className="cursor-pointer font-display text-lg font-semibold text-[#173042]">
                  More Local Neighborhood Pairs ({otherRouteEntries.length})
                </summary>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {otherRouteEntries.map((entry) => (
                    <Link
                      key={entry.path}
                      to={entry.path}
                      className="text-xs sm:text-sm text-[#173042] hover:text-[#C85A32] hover:underline py-1 truncate"
                    >
                      {shortPlaceName(entry.route.fromNeighborhood)} → {shortPlaceName(entry.route.toNeighborhood)}
                    </Link>
                  ))}
                </div>
              </details>
            )}
          </section>
        )}

        {/* Suggested Transport Blog Guide — shown at bottom only when a specific city is chosen */}
        {isCityPage && suggestedTransportGuides.length > 0 && (
          <section
            aria-label={`Suggested ${cityName} transport guide`}
            className="rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_4px_18px_rgba(80,55,35,0.04)]"
          >
            {(() => {
              const primaryGuide = suggestedTransportGuides[0];
              const loc = getLocalizedArticleContent(primaryGuide, lang);
              return (
                <>
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF3EA] border border-[#E5D9C5] flex items-center justify-center shrink-0 mt-0.5">
                      <AirplaneTilt weight="duotone" className="w-5 h-5 text-[#C85A32]" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E5B37]">
                        <span className="inline-flex items-center gap-1">
                          <BookOpenText weight="duotone" className="w-3.5 h-3.5 text-[#C85A32]" />
                          <span>Suggested {cityName} Transport Guide</span>
                        </span>
                        <span aria-hidden="true" className="text-[#C8BFB2]">·</span>
                        <span className="text-[#625950] font-semibold">
                          {primaryGuide.readTimeMinutes} min read
                        </span>
                      </div>
                      <h2 className="font-display text-lg sm:text-xl font-semibold text-[#173042] leading-snug">
                        {loc.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#5E5448] leading-snug line-clamp-2">
                        {loc.deck}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <LocalizedLink
                      to={`/blog/${primaryGuide.slug}`}
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C85A32] hover:bg-[#B24D27] text-xs font-bold text-white transition-colors whitespace-nowrap"
                    >
                      <span>Read Airport Guide</span>
                      <ArrowRight weight="bold" className="w-3.5 h-3.5 rtl:rotate-180" />
                    </LocalizedLink>
                    <LocalizedLink
                      to={`/blog?city=${encodeURIComponent(cityId)}&desk=transport`}
                      className="min-h-[40px] inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-[#DFD2BC] bg-[#FAF7F2] hover:border-[#C85A32]/60 text-xs font-semibold text-[#173042] transition-colors whitespace-nowrap"
                    >
                      <span>All {cityName} Transport</span>
                    </LocalizedLink>
                  </div>
                </>
              );
            })()}
          </section>
        )}

        <SiteFooter variant="editorial" />
      </main>
    </div>
  );
}
