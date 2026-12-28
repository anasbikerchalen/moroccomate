import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import {
  AirplaneTilt,
  ArrowLeft,
  ArrowRight,
  ArrowsLeftRight,
  Bus,
  Check,
  Taxi,
  Train,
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
import { IntercityTransportPanel } from '../components/move-around/IntercityTransportPanel';
import NeighborhoodCommandPicker from '../components/move-around/NeighborhoodCommandPicker';
import {
  getArrivalHubKind,
  splitTextToBullets,
  TRANSPORT_ARTWORK,
  TransportGraphicFrame,
} from '../components/move-around/transportGraphics';

const CATEGORY_MODES: Array<{ id: PlaceCategory; label: string }> = [
  { id: 'stays', label: 'Riad / Hotel' },
  { id: 'eats', label: 'Food' },
  { id: 'things-to-do', label: 'Sight' },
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

const CITY_CARD_BLURBS: Record<string, string> = {
  marrakech: 'Petit taxis, Line 19 airport bus, ride apps',
  agadir: 'Orange taxis, AE Aerobus, BHNS busway',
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
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { lang } = useLangPath();
  const activeTab: 'cities' | 'intercity' =
    searchParams.get('tab') === 'intercity' ? 'intercity' : 'cities';
  const handleTabChange = (next: string) => {
    const mode = next === 'intercity' ? 'intercity' : 'cities';
    const nextParams = new URLSearchParams(searchParams);
    if (mode === 'intercity') {
      nextParams.set('tab', 'intercity');
    } else {
      nextParams.delete('tab');
    }
    setSearchParams(nextParams, { replace: true });
  };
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
      <header className="border-b border-[#E9D8C8] bg-[#FFFDF9]/95 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <LocalizedLink to="/" className="flex items-center gap-2 min-w-0">
              <img
                src={logoImg}
                alt="Moroccan Mate logo"
                className="w-7 h-7 object-contain shrink-0"
              />
              <span className="font-display text-base sm:text-lg font-semibold text-[#173042] whitespace-nowrap">
                Moroccan Mate
              </span>
            </LocalizedLink>
            <span className="hidden sm:inline text-[#D6CEBE]" aria-hidden="true">
              /
            </span>
            <Link
              to="/move-around"
              className="hidden sm:inline text-xs font-bold uppercase tracking-[0.12em] text-[#C85A32] hover:text-[#9E4222] whitespace-nowrap transition-colors"
            >
              Move Around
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
            {isCityPage && (
              <LocalizedLink
                to={`/eat/${cityId}/near-me`}
                className="min-h-[34px] hidden sm:inline-flex items-center px-3 py-1 rounded-full border border-[#EADBCE] hover:border-[#C85A32]/50 text-xs font-semibold text-[#29231F] transition-colors whitespace-nowrap"
              >
                Near Me
              </LocalizedLink>
            )}
            <LocalizedLink
              to="/"
              className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#173042] hover:bg-[#0F2230] text-xs font-semibold text-white transition-colors whitespace-nowrap"
            >
              <ArrowLeft weight="bold" className="w-3.5 h-3.5" />
              <span>Explore</span>
            </LocalizedLink>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-5 sm:py-6 space-y-6">
        {/* Compact Single-Row Page Header */}
        <section className="pb-4 border-b border-[#DFD2BC] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1 max-w-2xl">
            <h1
              className="font-display text-2xl sm:text-3xl font-semibold text-[#173042] tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {activeRouteContent
                ? activeRouteContent.h1
                : isCityPage
                  ? `Move Around ${cityName}`
                  : 'Move Around Morocco'}
            </h1>
            <p className="text-xs sm:text-sm text-[#5E5448] leading-snug">
              {activeRouteContent
                ? activeRouteContent.summary
                : isCityPage
                  ? `${cityRouteEntries.length} routes · day & night taxi fares, buses, and ride apps`
                  : activeTab === 'intercity'
                    ? 'Compare ONCF trains, Al Boraq, CTM/Supratours buses, and Grand Taxis across 29 corridors.'
                    : 'Choose a city for local taxis and buses, or compare routes between cities.'}
            </p>
          </div>

          {isCityPage && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 shrink-0 text-xs">
              {!activeRouteContent ? (
                <select
                  aria-label="Switch city guide"
                  value={cityId}
                  onChange={(e) => handleCitySelection(e.target.value)}
                  className="min-h-[36px] border-b border-[#173042]/30 bg-transparent pr-3 py-1 text-xs sm:text-sm font-bold text-[#173042] focus:outline-none focus:border-[#C85A32] cursor-pointer"
                >
                  <option value="morocco">All cities</option>
                  {cities.map((c) => (
                    <option key={c.cityId} value={c.cityId}>
                      {c.cityName}
                    </option>
                  ))}
                </select>
              ) : (
                <Link
                  to={`/move-around/${cityId}`}
                  className="font-semibold text-[#173042] hover:text-[#C85A32] whitespace-nowrap"
                >
                  All {cityName} routes
                </Link>
              )}
              <Link
                to="/move-around?tab=intercity"
                className="inline-flex items-center gap-1 font-semibold text-[#C85A32] hover:text-[#9E4222] whitespace-nowrap"
              >
                <span>Between Cities</span>
                <ArrowRight weight="bold" className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </section>

        {/* HUB VIEW (/move-around): Choose a City OR Between Cities (no Marrakech default) */}
        {!isCityPage ? (
          <Tabs.Root
            value={activeTab}
            onValueChange={handleTabChange}
            className="space-y-5"
          >
            <Tabs.List
              aria-label="Transport scope"
              className="flex items-center gap-6 border-b border-[#DFD2BC]"
            >
              <Tabs.Trigger
                value="cities"
                className={cn(
                  'min-h-[40px] pb-2.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap border-b-2 -mb-[1px] focus:outline-none',
                  'border-transparent text-[#5E5448] hover:text-[#173042]',
                  'data-[state=active]:border-[#C85A32] data-[state=active]:text-[#173042] data-[state=active]:font-bold'
                )}
              >
                Choose a City
              </Tabs.Trigger>
              <Tabs.Trigger
                value="intercity"
                className={cn(
                  'min-h-[40px] pb-2.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap border-b-2 -mb-[1px] focus:outline-none',
                  'border-transparent text-[#5E5448] hover:text-[#173042]',
                  'data-[state=active]:border-[#C85A32] data-[state=active]:text-[#173042] data-[state=active]:font-bold'
                )}
              >
                Between Cities
              </Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="cities" forceMount className="space-y-8 data-[state=inactive]:hidden focus:outline-none">
              <section aria-label="Choose a city transport guide" className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {cities.map((c) => {
                    const count = getIndexableRoutesForCity(c.cityId).length;
                    const blurb = CITY_CARD_BLURBS[c.cityId] || 'Local taxis, buses, and airport transfers';
                    return (
                      <Link
                        key={c.cityId}
                        to={`/move-around/${c.cityId}`}
                        className="group rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] hover:border-[#C85A32] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors shadow-[0_4px_16px_rgba(80,55,35,0.04)]"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-baseline justify-between gap-3">
                            <h2 className="font-display text-2xl sm:text-[26px] font-semibold text-[#173042] group-hover:text-[#C85A32] transition-colors">
                              {c.cityName}
                            </h2>
                            <span className="text-xs font-semibold text-[#8E5B37] tabular-nums whitespace-nowrap">
                              {count} routes
                            </span>
                          </div>
                          <p className="text-sm text-[#5E5448]">{blurb}</p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C85A32] group-hover:text-[#9E4222]">
                          <span>Open {c.cityName} guide</span>
                          <ArrowRight weight="bold" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    );
                  })}
                </div>

                <p className="text-xs text-[#6A5E52]">
                  Coming next: {UPCOMING_MOROCCO_CITIES.map((u) => u.cityName).join(' · ')}
                </p>
              </section>

              {/* Root Hub FAQs (bound 1:1 to FAQPage JSON-LD) */}
              {moveAroundSeo.faq && moveAroundSeo.faq.length > 0 && (
                <section
                  aria-label="Morocco Transport Frequently Asked Questions"
                  className="pt-6 border-t border-[#DFD2BC] space-y-4"
                >
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#173042]">
                    Getting Around Morocco: FAQs
                  </h2>
                  <dl className="border-y border-[#DFD2BC] divide-y divide-[#E5D9C5]">
                    {moveAroundSeo.faq.map((item) => (
                      <div key={item.question} className="py-3.5 space-y-1">
                        <dt className="font-display text-base font-semibold text-[#173042]">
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
            </Tabs.Content>

            <Tabs.Content value="intercity" forceMount className="data-[state=inactive]:hidden focus:outline-none">
              <IntercityTransportPanel />
            </Tabs.Content>
          </Tabs.Root>
        ) : (
        <div className="space-y-8">
        {/* CITY & ROUTE VIEW: Compact Hub Strip + Pickers + Live Fare Board */}
        <section id="route-planner" aria-label="Route Planner" className="space-y-4 scroll-mt-20">
          {/* Compact Single-Row Airport & Train/Bus Shortcuts */}
          {hasArrivalHubs && (
            <div className="flex flex-wrap items-center gap-2">
              {airportHub && (() => {
                const isActive = fromNeighborhood === airportHub || toNeighborhood === airportHub;
                return (
                  <button
                    type="button"
                    onClick={() => handleSelectArrivalHub(airportHub)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                      isActive
                        ? 'bg-[#FDF0EA] border-[#C85A32] text-[#9E4222]'
                        : 'bg-[#FFFDF9] border-[#DFD2BC] text-[#173042] hover:border-[#C85A32]'
                    )}
                  >
                    <AirplaneTilt weight="duotone" className="w-3.5 h-3.5 text-[#C85A32]" />
                    <span>{shortPlaceName(airportHub)}</span>
                  </button>
                );
              })()}

              {secondaryHub && (() => {
                const isActive = fromNeighborhood === secondaryHub || toNeighborhood === secondaryHub;
                const isBus = secondaryHubKind === 'bus-terminal';
                return (
                  <button
                    type="button"
                    onClick={() => handleSelectArrivalHub(secondaryHub)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                      isActive
                        ? 'bg-[#EDF5F0] border-[#1F4B34] text-[#1F4B34]'
                        : 'bg-[#FFFDF9] border-[#DFD2BC] text-[#173042] hover:border-[#1F4B34]'
                    )}
                  >
                    {isBus ? (
                      <Bus weight="duotone" className="w-3.5 h-3.5 text-[#1F4B34]" />
                    ) : (
                      <Train weight="duotone" className="w-3.5 h-3.5 text-[#1F4B34]" />
                    )}
                    <span>{shortPlaceName(secondaryHub)}</span>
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
                      'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                      isLinkActive
                        ? 'bg-[#173042] border-[#173042] text-white'
                        : 'bg-[#FFFDF9] border-[#DFD2BC] text-[#173042] hover:border-[#173042]'
                    )}
                  >
                    <span>
                      {secondaryHubKind === 'bus-terminal' ? 'Airport ↔ Bus' : 'Airport ↔ Train'}
                    </span>
                  </button>
                );
              })()}
            </div>
          )}

          {/* From -> Swap -> To Station Pickers */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 md:gap-5 items-end">
            <NeighborhoodCommandPicker
              label="From"
              value={fromNeighborhood}
              options={neighborhoods}
              onChange={setFromNeighborhood}
            />

            <div className="flex justify-center md:pb-1.5">
              <button
                type="button"
                onClick={handleSwap}
                aria-label="Swap origin and destination"
                title="Swap direction"
                className="min-h-[40px] min-w-[40px] rounded-full border border-[#DFD2BC] bg-[#FFFDF9] hover:bg-[#F6EFE3] hover:border-[#C85A32] flex items-center justify-center text-[#173042] transition-colors cursor-pointer"
              >
                <ArrowsLeftRight weight="bold" className="w-4 h-4" />
              </button>
            </div>

            <NeighborhoodCommandPicker
              label="To"
              value={toNeighborhood}
              options={neighborhoods}
              onChange={setToNeighborhood}
            />
          </div>

          {/* Radix Underline Category Switcher + Quick Text Rail */}
          <div className="border-y border-[#E5D9C5] py-2 flex flex-col lg:flex-row lg:items-center justify-between gap-2">
            <Tabs.Root
              value={placeCategory}
              onValueChange={(v) => setPlaceCategory(v as PlaceCategory)}
              className="flex flex-wrap items-center gap-x-3 gap-y-1"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8E5B37] shrink-0">
                To:
              </span>
              <Tabs.List
                aria-label="Destination category"
                className="flex flex-wrap items-center gap-x-3.5 gap-y-1"
              >
                {CATEGORY_MODES.map((cat) => (
                  <Tabs.Trigger
                    key={cat.id}
                    value={cat.id}
                    className={cn(
                      'min-h-[32px] py-0.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border-b-2 focus:outline-none',
                      'border-transparent text-[#625950] hover:text-[#173042]',
                      'data-[state=active]:border-[#C85A32] data-[state=active]:text-[#173042] data-[state=active]:font-bold'
                    )}
                  >
                    {cat.label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
            </Tabs.Root>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#6A5E52] mr-0.5">
                Quick:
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

        {/* Section 4: Editorial Broadsheet Matrix — City Transport Ground Rules */}
        {cityProfile && (
          <section className="pt-8 border-t-2 border-[#173042]/15 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#173042]">
                {cityProfile.cityName} Transport Rules
              </h2>
              <span className="text-xs font-medium text-[#625950] tabular-nums">
                Day 06:00–20:00 · Night +50% after 20:00
              </span>
            </div>

            {/* Top Hairline 3-Column Visual Fleet Matrix */}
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
                    <h3 className="font-display text-xl font-semibold text-[#173042]">
                      Petit Taxi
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
                    <h3 className="font-display text-xl font-semibold text-[#173042]">
                      Ride Apps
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
                    <h3 className="font-display text-xl font-semibold text-[#173042]">
                      {isAgadirCity ? 'BHNS & ALSA Bus' : 'City Bus (Hafila)'}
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
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#173042]">
              Getting Around {cityName}: FAQs
            </h2>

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
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#173042]">
                All {cityRouteEntries.length} {cityName} Transport Routes
              </h2>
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
                  <div className="min-w-0 space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37]">
                      {cityName} Transport Guide · {primaryGuide.readTimeMinutes} min read
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-[#173042] leading-snug">
                      {loc.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#5E5448] leading-snug line-clamp-2">
                      {loc.deck}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <LocalizedLink
                      to={`/blog/${primaryGuide.slug}`}
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C85A32] hover:bg-[#B24D27] text-xs font-bold text-white transition-colors whitespace-nowrap"
                    >
                      <span>Read Guide</span>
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
        </div>
        )}

        <SiteFooter variant="editorial" />
      </main>
    </div>
  );
}
