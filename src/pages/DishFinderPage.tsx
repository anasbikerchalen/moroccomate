import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  Navigation,
  Star,
  ArrowRight,
  ArrowLeft,
  SlidersHorizontal,
  RotateCcw,
  UtensilsCrossed,
  Clock,
  BookOpen,
  ExternalLink,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SEO } from '../components/ui/SEO';
import { LocalizedLink } from '../components/ui/LocalizedLink';
import { SiteFooter } from '../components/layout/SiteFooter';
import { useLangPath } from '../utils/localeRouting';
import { trackEvent } from '../utils/analytics';
import { buildDishFinderSeo } from '../data/seo/seoEngine';
import logoImg from '../assets/images/logo.png';
import {
  CITY_ZONE_FILTERS,
  TAGINE_VARIANT_FILTERS,
  parseDishAndCityQuery,
} from '../data/dishes/dishDictionary';
import {
  logZeroResultDishSearch,
  searchDishSpots,
} from '../data/dishes/dishSearchEngine';
import type { DishCityId, DishZone, TagineVariant } from '../data/dishes/types';

const CITY_DISPLAY_META: Record<'agadir' | 'marrakech', {
  name: string;
  dishTitle: string;
  breadcrumbLabel: string;
  defaultCount: number;
  defaultLinked: number;
  heroTitle: string;
  heroIntro: string;
  placeholder: string;
  allFoodLabel: string;
  restaurantsLinkLabel: string;
  spotsLabel: string;
}> = {
  agadir: {
    name: 'Agadir',
    dishTitle: 'Tagine',
    breadcrumbLabel: 'Tagine in Agadir',
    defaultCount: 41,
    defaultLinked: 16,
    heroTitle: '🍲 Best Tagines in Agadir — Compare MAD Prices',
    heroIntro:
      'Compare 41 tagine spots from Souk El Had stalls to Marina & Tamraght kitchens. Places listed on Moroccan Mate link directly to their full guide.',
    placeholder: 'Filter by neighborhood, restaurant, or ingredient (e.g. kefta, lamb, Talborjt, Founty)...',
    allFoodLabel: 'All Agadir Food',
    restaurantsLinkLabel: 'Agadir Restaurants',
    spotsLabel: 'Tagine Spots',
  },
  marrakech: {
    name: 'Marrakech',
    dishTitle: 'Tagine & Tanjia',
    breadcrumbLabel: 'Tagine & Tanjia in Marrakech',
    defaultCount: 46,
    defaultLinked: 12,
    heroTitle: '🍲 Best Tagines & Tanjia in Marrakech — Compare MAD Prices',
    heroIntro:
      'Compare 46 verified tagine and tanjia spots across Jemaa el-Fnaa, Rue Kennaria, Rahba Kedima, Kasbah, Guéliz, and Agdal — including 16 budget picks at or under 60 MAD. Every listing includes a direct Google Maps link.',
    placeholder: 'Filter by neighborhood, restaurant, or ingredient (e.g. tanjia, kefta, Kennaria, Guéliz)...',
    allFoodLabel: 'All Marrakech Food',
    restaurantsLinkLabel: 'Marrakech Restaurants',
    spotsLabel: 'Tagine & Tanjia Spots',
  },
};

export default function DishFinderPage() {
  const { city: cityParam, dishSlug: dishSlugParam } = useParams<{
    city?: string;
    dishSlug?: string;
  }>();
  const location = useLocation();
  const { t } = useTranslation();
  const { lp, navigateLang } = useLangPath();

  const initialParams = useMemo(() => new URLSearchParams(location.search), [location.search]);

  const isHubRoute =
    !cityParam &&
    !dishSlugParam &&
    !initialParams.get('city') &&
    !initialParams.get('dish');

  const rawCity = (cityParam || initialParams.get('city') || 'agadir').toLowerCase();
  const activeCity: DishCityId =
    rawCity === 'marrakech' || rawCity === 'marrakesh'
      ? 'marrakech'
      : rawCity === 'casablanca'
        ? 'casablanca'
        : 'agadir';
  const liveCityKey: 'agadir' | 'marrakech' = activeCity === 'marrakech' ? 'marrakech' : 'agadir';
  const cityMeta = CITY_DISPLAY_META[liveCityKey];
  const zoneFilters = CITY_ZONE_FILTERS[liveCityKey];

  const rawDishQuery = dishSlugParam || initialParams.get('dish') || 'tagine';
  const parsedDish = useMemo(() => parseDishAndCityQuery(rawDishQuery), [rawDishQuery]);
  const isTagineLikeQuery =
    parsedDish.dish?.slug === 'tagine' ||
    rawDishQuery.toLowerCase().includes('tagine') ||
    rawDishQuery.toLowerCase().includes('tanjia');
  const isCityTagineActive =
    (activeCity === 'agadir' || activeCity === 'marrakech') && isTagineLikeQuery;

  const [searchText, setSearchText] = useState<string>(() => {
    if (dishSlugParam) return '';
    const q = initialParams.get('dish') || '';
    return ['tagine', 'tajine', 'tanjia'].includes(q.toLowerCase().trim()) ? '' : q;
  });

  const [selectedZone, setSelectedZone] = useState<'all' | DishZone>('all');
  const [selectedVariant, setSelectedVariant] = useState<'all' | TagineVariant>(() => {
    const v = (initialParams.get('variant') || '').toLowerCase();
    const valid = TAGINE_VARIANT_FILTERS.some((f) => f.id === v);
    return valid ? (v as TagineVariant) : 'all';
  });
  const [maxMad, setMaxMad] = useState<number | null>(() => {
    const m = Number(initialParams.get('maxMad'));
    return Number.isFinite(m) && m > 0 ? m : null;
  });
  const [exactPricesOnly, setExactPricesOnly] = useState(false);
  const [alcoholFreeOnly, setAlcoholFreeOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'best' | 'price_low' | 'rating' | 'distance'>('price_low');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  useEffect(() => {
    setSelectedZone('all');
  }, [activeCity]);

  useEffect(() => {
    const v = (new URLSearchParams(location.search).get('variant') || '').toLowerCase();
    if (v && TAGINE_VARIANT_FILTERS.some((f) => f.id === v)) {
      setSelectedVariant(v as TagineVariant);
    }
  }, [location.search]);

  const { results, benchmark } = useMemo(() => {
    if (!isCityTagineActive) {
      return {
        results: [],
        benchmark: {
          totalVenues: 0,
          exactPricedVenues: 0,
          lowestMad: null,
          averageMad: null,
          highestMad: null,
          linkedWebsiteVenues: 0,
        },
      };
    }

    return searchDishSpots({
      cityId: liveCityKey,
      dishSlug: 'tagine',
      queryText: searchText,
      zone: selectedZone,
      variant: selectedVariant,
      maxMad,
      exactPricesOnly,
      alcoholFreeOnly,
      sortBy,
      userCoords,
    });
  }, [
    isCityTagineActive,
    liveCityKey,
    searchText,
    selectedZone,
    selectedVariant,
    maxMad,
    exactPricesOnly,
    alcoholFreeOnly,
    sortBy,
    userCoords,
  ]);

  useEffect(() => {
    if (!isCityTagineActive) {
      logZeroResultDishSearch(rawDishQuery, activeCity, 0);
    } else if (results.length <= 1 && searchText.trim().length > 2) {
      logZeroResultDishSearch(searchText, activeCity, results.length);
    }
  }, [isCityTagineActive, rawDishQuery, activeCity, results.length, searchText]);

  const handleRequestLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoError(t('dishes.geoUnsupported', { defaultValue: 'Location is not available on this device.' }));
      return;
    }
    setGeoLoading(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setSortBy('distance');
        setGeoLoading(false);
        trackEvent('ui_click', { button_name: 'dish_finder_near_me', city: activeCity });
      },
      () => {
        setGeoLoading(false);
        setGeoError(
          t('dishes.geoDenied', {
            defaultValue: 'Could not read your location. Use the area buttons below instead.',
          })
        );
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const resetAllFilters = () => {
    setSearchText('');
    setSelectedZone('all');
    setSelectedVariant('all');
    setMaxMad(null);
    setExactPricesOnly(false);
    setAlcoholFreeOnly(false);
    setSortBy('price_low');
  };

  const hasActiveFilters =
    Boolean(searchText.trim()) ||
    selectedZone !== 'all' ||
    selectedVariant !== 'all' ||
    maxMad !== null ||
    exactPricesOnly ||
    alcoholFreeOnly;

  const seo = useMemo(
    () =>
      buildDishFinderSeo({
        citySlug: isHubRoute ? undefined : liveCityKey,
        dishSlug: isHubRoute ? undefined : 'tagine',
        totalVenues: benchmark.totalVenues || cityMeta.defaultCount,
        lowestMad: benchmark.lowestMad,
        averageMad: benchmark.averageMad,
        linkedWebsiteVenues: benchmark.linkedWebsiteVenues || cityMeta.defaultLinked,
      }),
    [
      isHubRoute,
      liveCityKey,
      cityMeta.defaultCount,
      cityMeta.defaultLinked,
      benchmark.totalVenues,
      benchmark.lowestMad,
      benchmark.averageMad,
      benchmark.linkedWebsiteVenues,
    ]
  );

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#1F241D] flex flex-col">
      <SEO
        title={seo.title}
        description={seo.description}
        canonical={seo.canonical}
        image={seo.image}
        schemaType={seo.schemaType}
        schemaData={seo.schemaData}
        breadcrumbs={seo.breadcrumbs}
        faq={seo.faq}
        cityKey={isHubRoute ? undefined : liveCityKey}
        cityName={isHubRoute ? 'Morocco' : cityMeta.name}
        noIndex={!isCityTagineActive}
        disableHreflang
      />

      {/* Clean 3-Zone Top Bar */}
      <header className="bg-[#FFFDF9] border-b border-[#E6DCCB] sticky top-0 z-40">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          <LocalizedLink
            to="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <img src={logoImg} alt="Moroccan Mate" className="w-8 h-8 object-contain" />
            <span className="font-display text-lg font-semibold text-[#1F241D]">
              Moroccan Mate
            </span>
          </LocalizedLink>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#615B52]">
            <LocalizedLink to="/" className="hover:text-[#1F241D] whitespace-nowrap shrink-0">
              {t('common.home', { defaultValue: 'Home' })}
            </LocalizedLink>
            <LocalizedLink to="/dishes" className="hover:text-[#1F241D] whitespace-nowrap shrink-0">
              Dish Finder
            </LocalizedLink>
            <LocalizedLink
              to={`/finder/${liveCityKey}/food`}
              className="hover:text-[#1F241D] whitespace-nowrap shrink-0"
            >
              {cityMeta.restaurantsLinkLabel}
            </LocalizedLink>
            <LocalizedLink
              to="/blog"
              className="hover:text-[#1F241D] whitespace-nowrap shrink-0"
            >
              {t('common.blog', { defaultValue: 'Blog' })}
            </LocalizedLink>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <LocalizedLink
              to={`/finder/${liveCityKey}/food`}
              className="min-h-[40px] px-4 py-2 rounded-full bg-[#5E6D3B] hover:bg-[#4B582E] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" />
              <span>{cityMeta.allFoodLabel}</span>
            </LocalizedLink>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Fallback state if user searched an unsupported dish/city */}
        {!isCityTagineActive ? (
          <section className="bg-[#FFFDF9] border border-[#E6DCCB] rounded-3xl p-6 sm:p-10 text-center max-w-2xl mx-auto space-y-5 shadow-[0_12px_30px_-8px_rgba(68,52,34,0.08)]">
            <div className="w-16 h-16 rounded-2xl bg-[#FAF1E4] text-3xl flex items-center justify-center mx-auto">
              🍲
            </div>
            <div className="space-y-2">
              <h1
                style={{ textWrap: 'balance' }}
                className="font-display text-2xl sm:text-3xl font-semibold text-[#1F241D]"
              >
                Agadir &amp; Marrakech Tagine Guides are live
              </h1>
              <p className="text-sm sm:text-base text-[#615B52] max-w-lg mx-auto leading-relaxed">
                {`We are rolling out Dish Finder one dish at a time. "${rawDishQuery}" is queued for our next update—explore 41 Tagine spots in Agadir or 46 Tagine & Tanjia spots in Marrakech right now.`}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigateLang('/dishes/agadir/tagine')}
                className="min-h-[48px] px-6 py-3 rounded-full bg-[#C2613C] hover:bg-[#A44724] text-white text-sm sm:text-base font-bold inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <span>🍲 Agadir Tagines (41)</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => navigateLang('/dishes/marrakech/tagine')}
                className="min-h-[48px] px-6 py-3 rounded-full bg-[#5E6D3B] hover:bg-[#4B582E] text-white text-sm sm:text-base font-bold inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <span>🍲 Marrakech Tagines (46)</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
              <LocalizedLink
                to={`/finder/${liveCityKey}/food`}
                className="min-h-[48px] px-6 py-3 rounded-full bg-[#EFE7DA] hover:bg-[#E6DCCB] text-[#1F241D] text-sm font-bold inline-flex items-center"
              >
                Browse All Restaurants
              </LocalizedLink>
            </div>
          </section>
        ) : (
          <>
            {/* Hero Header + City Switcher + Search + Price Benchmark */}
            <section className="bg-[#FFFDF9] border border-[#E6DCCB] rounded-3xl p-5 sm:p-7 shadow-[0_12px_30px_-8px_rgba(68,52,34,0.08)] space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="space-y-2 max-w-2xl">
                  <div className="text-xs font-semibold text-[#C2613C] flex items-center gap-2 flex-wrap">
                    <LocalizedLink to="/dishes" className="hover:underline">
                      Dish Finder
                    </LocalizedLink>
                    <span aria-hidden="true">·</span>
                    <span>{isHubRoute ? 'Morocco' : cityMeta.name}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{benchmark.totalVenues} verified places</span>
                  </div>
                  <h1
                    style={{ textWrap: 'balance' }}
                    className="font-display text-2xl sm:text-4xl font-semibold text-[#1F241D] leading-tight"
                  >
                    {isHubRoute
                      ? '🍲 Moroccan Dish Finder — Compare Real MAD Prices'
                      : cityMeta.heroTitle}
                  </h1>
                  <p className="text-sm sm:text-base text-[#615B52] leading-relaxed">
                    {isHubRoute
                      ? 'Compare verified Moroccan dish prices in MAD by neighborhood and budget. Live guides cover 41 tagine spots in Agadir and 46 tagine & tanjia spots in Marrakech.'
                      : cityMeta.heroIntro}
                  </p>
                  <div className="pt-1 flex flex-wrap items-center gap-2">
                    <LocalizedLink
                      to="/dishes/agadir/tagine"
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs sm:text-sm font-bold transition-colors ${
                        !isHubRoute && liveCityKey === 'agadir'
                          ? 'bg-[#C2613C] border-[#C2613C] text-white'
                          : 'bg-[#FAF1E4] hover:bg-[#F3E4CE] border-[#E7CEB5] text-[#9E411E]'
                      }`}
                    >
                      <span>Agadir Tagines (41)</span>
                    </LocalizedLink>
                    <LocalizedLink
                      to="/dishes/marrakech/tagine"
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs sm:text-sm font-bold transition-colors ${
                        !isHubRoute && liveCityKey === 'marrakech'
                          ? 'bg-[#C2613C] border-[#C2613C] text-white'
                          : 'bg-[#FAF1E4] hover:bg-[#F3E4CE] border-[#E7CEB5] text-[#9E411E]'
                      }`}
                    >
                      <span>Marrakech Tagine &amp; Tanjia (46)</span>
                    </LocalizedLink>
                  </div>
                </div>

                {/* Big 2-Number Local Price Benchmark */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3 shrink-0 w-full lg:w-auto">
                  <div className="bg-[#EEF2E6] border border-[#D4DFC2] rounded-2xl px-3.5 py-3 text-center">
                    <p className="text-[11px] sm:text-xs font-semibold text-[#4B582E]">
                      Lowest Price
                    </p>
                    <p className="text-lg sm:text-2xl font-extrabold text-[#1F241D] tabular-nums mt-0.5">
                      {benchmark.lowestMad ? `${Number.isInteger(benchmark.lowestMad) ? benchmark.lowestMad : benchmark.lowestMad.toFixed(2)} MAD` : '—'}
                    </p>
                  </div>
                  <div className="bg-[#FAF1E4] border border-[#EAD4B8] rounded-2xl px-3.5 py-3 text-center">
                    <p className="text-[11px] sm:text-xs font-semibold text-[#9E411E]">
                      Avg. {cityMeta.dishTitle}
                    </p>
                    <p className="text-lg sm:text-2xl font-extrabold text-[#1F241D] tabular-nums mt-0.5">
                      {benchmark.averageMad ? `~${benchmark.averageMad} MAD` : '—'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Oversized Easy-Scan Search + Near Me Row */}
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1 flex items-center bg-[#FAF7F2] border-2 border-[#E2D6C3] focus-within:border-[#C2613C] rounded-2xl px-4 min-h-[54px] transition-colors">
                  <Search className="w-5 h-5 text-[#C2613C] shrink-0" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder={cityMeta.placeholder}
                    aria-label={`Filter tagine spots in ${cityMeta.name}`}
                    className="w-full bg-transparent px-3 py-2 text-sm sm:text-base font-medium text-[#1F241D] placeholder:text-[#7E766B] focus:outline-none"
                  />
                  {searchText && (
                    <button
                      type="button"
                      onClick={() => setSearchText('')}
                      className="text-xs font-bold text-[#615B52] hover:text-[#1F241D] px-2 py-1 cursor-pointer whitespace-nowrap"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleRequestLocation}
                  disabled={geoLoading}
                  className={`min-h-[54px] px-5 rounded-2xl text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                    userCoords
                      ? 'bg-[#5E6D3B] text-white border-[#5E6D3B]'
                      : 'bg-[#FFFDF9] hover:bg-[#EEF2E6] text-[#1F241D] border-[#D8CBB8]'
                  }`}
                >
                  <Navigation className="w-4 h-4 shrink-0" />
                  <span>
                    {geoLoading
                      ? 'Locating...'
                      : userCoords
                        ? 'Closest to Me Active'
                        : 'Closest to Me'}
                  </span>
                </button>
              </div>

              {geoError && (
                <p className="text-xs text-[#9E411E] font-medium">{geoError}</p>
              )}

              {/* Big Playful Glovo-Style Tagine Type Buttons */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#615B52]">Pick Tagine Type</p>
                <div className="flex flex-wrap gap-2">
                  {TAGINE_VARIANT_FILTERS.map((v) => {
                    const active = selectedVariant === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariant(v.id)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#C2613C] text-white shadow-xs'
                            : 'bg-[#F5EFE6] hover:bg-[#EADDCB] text-[#1F241D]'
                        }`}
                      >
                        {v.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Areas + Price Budget + Sort Row */}
              <div className="pt-3 border-t border-[#EFE7DA] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Area Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  {zoneFilters.map((z) => {
                    const active = selectedZone === z.id;
                    return (
                      <button
                        key={z.id}
                        type="button"
                        onClick={() => setSelectedZone(z.id)}
                        aria-pressed={active}
                        className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#1F241D] text-white'
                            : 'bg-[#FAF7F2] hover:bg-[#EFE7DA] text-[#4E4840] border border-[#E6DCCB]'
                        }`}
                      >
                        {z.label}
                      </button>
                    );
                  })}
                </div>

                {/* Budget + Quick Toggles */}
                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { val: null, label: 'Any MAD' },
                      { val: 60, label: '≤ 60 MAD' },
                      { val: 110, label: '≤ 110 MAD' },
                    ] as const
                  ).map((b) => {
                    const active = maxMad === b.val;
                    return (
                      <button
                        key={String(b.val)}
                        type="button"
                        onClick={() => setMaxMad(b.val)}
                        aria-pressed={active}
                        className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#5E6D3B] text-white'
                            : 'bg-[#FAF7F2] hover:bg-[#EEF2E6] text-[#1F241D] border border-[#E6DCCB]'
                        }`}
                      >
                        {b.label}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setExactPricesOnly((p) => !p)}
                    aria-pressed={exactPricesOnly}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      exactPricesOnly
                        ? 'bg-[#5E6D3B] text-white'
                        : 'bg-[#FAF7F2] hover:bg-[#EEF2E6] text-[#1F241D] border border-[#E6DCCB]'
                    }`}
                  >
                    Exact Prices Only
                  </button>

                  <button
                    type="button"
                    onClick={() => setAlcoholFreeOnly((p) => !p)}
                    aria-pressed={alcoholFreeOnly}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      alcoholFreeOnly
                        ? 'bg-[#5E6D3B] text-white'
                        : 'bg-[#FAF7F2] hover:bg-[#EEF2E6] text-[#1F241D] border border-[#E6DCCB]'
                    }`}
                  >
                    Alcohol-Free
                  </button>
                </div>
              </div>
            </section>

            {/* Results Toolbar: Live Count + Sort */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-3 flex-wrap">
                <p className="text-base sm:text-lg font-bold text-[#1F241D] tabular-nums">
                  Showing {results.length} of {benchmark.totalVenues} {cityMeta.spotsLabel}
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2613C] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset filters</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5 p-1 bg-[#FFFDF9] border border-[#E6DCCB] rounded-xl w-fit">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#615B52] ml-2 mr-1 shrink-0" />
                {(
                  [
                    { id: 'price_low', label: 'Lowest Price' },
                    { id: 'best', label: 'Best Match' },
                    { id: 'rating', label: 'Top Rated' },
                    ...(userCoords ? [{ id: 'distance' as const, label: 'Closest' }] : []),
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSortBy(s.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      sortBy === s.id
                        ? 'bg-[#1F241D] text-white'
                        : 'text-[#615B52] hover:text-[#1F241D]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Empty / Low-Match Smart Fallback */}
            {results.length === 0 ? (
              <section className="bg-[#FFFDF9] border border-[#E6DCCB] rounded-3xl p-8 text-center space-y-4">
                <p className="text-3xl" aria-hidden="true">🍲</p>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#1F241D]">
                  No {cityMeta.name} tagine spots match all those filters
                </h2>
                <p className="text-sm text-[#615B52] max-w-md mx-auto">
                  Try raising your max MAD budget or switching back to all neighborhoods in {cityMeta.name}.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="min-h-[46px] px-6 py-2.5 rounded-full bg-[#C2613C] hover:bg-[#A44724] text-white text-sm font-bold cursor-pointer"
                >
                  Show All {benchmark.totalVenues || cityMeta.defaultCount} {cityMeta.name} Spots
                </button>
              </section>
            ) : (
              /* Ultra-Scannable 2-Column Dish Comparison Cards */
              <section
                aria-label={`${cityMeta.name} Tagine comparison results`}
                className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5"
              >
                {results.map((spot) => (
                  <article
                    key={spot.id}
                    className="bg-[#FFFDF9] border border-[#E6DCCB] rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_10px_24px_-10px_rgba(68,52,34,0.08)]"
                  >
                    <div className="space-y-4">
                      {/* Card Header: Venue Name + Giant MAD Price Block */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                          <h2 className="font-display text-xl sm:text-[22px] font-semibold text-[#1F241D] leading-snug">
                            {spot.venueName}
                          </h2>
                          {/* Clean Unboxed Metadata (Zero-Pill Discipline) */}
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm text-[#615B52]">
                            <span className="font-medium text-[#1F241D]">{spot.neighborhood}</span>
                            {spot.rating !== null && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1 font-semibold text-[#1F241D] tabular-nums">
                                  <Star className="w-3.5 h-3.5 text-[#D99A30] fill-current" />
                                  {spot.rating.toFixed(1)}
                                </span>
                              </>
                            )}
                            {spot.distanceKm !== null && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-[#5E6D3B] tabular-nums">
                                  {spot.distanceKm} km away
                                </span>
                              </>
                            )}
                            {spot.alcoholPolicy !== 'unknown' && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {spot.alcoholPolicy === 'dry' ? 'Alcohol-free' : 'Licensed venue'}
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        {/* High-Contrast Oversized MAD Price Anchor */}
                        <div
                          className={`shrink-0 px-3.5 py-2 rounded-2xl text-right tabular-nums ${
                            spot.hasExactDishPrice
                              ? 'bg-[#C2613C] text-white'
                              : 'bg-[#F4E8D2] text-[#1F241D]'
                          }`}
                        >
                          <p className="text-[10px] font-bold uppercase tracking-wider opacity-85">
                            {spot.hasExactDishPrice ? 'Menu Price' : 'Est. Range'}
                          </p>
                          <p className="text-base sm:text-lg font-extrabold leading-tight whitespace-nowrap">
                            {spot.headlinePriceText}
                          </p>
                        </div>
                      </div>

                      {/* Exact Street Address & Timing Note */}
                      <div className="text-xs sm:text-sm text-[#615B52] space-y-1">
                        <p className="flex items-start gap-1.5">
                          <MapPin className="w-4 h-4 text-[#5E6D3B] shrink-0 mt-0.5" />
                          <span>{spot.address}</span>
                        </p>
                        {spot.timingNote && (
                          <p className="flex items-center gap-1.5 text-[#9E411E] font-medium">
                            <Clock className="w-3.5 h-3.5 shrink-0" />
                            <span>{spot.timingNote}</span>
                          </p>
                        )}
                      </div>

                      {/* Exact Tagine Varieties & Verified Prices */}
                      <ul className="divide-y divide-[#EFE7DA] border-t border-b border-[#EFE7DA]">
                        {spot.items.map((item, i) => (
                          <li
                            key={i}
                            className="py-2.5 flex items-baseline justify-between gap-4 text-sm"
                          >
                            <div className="min-w-0">
                              <span className="font-semibold text-[#1F241D]">
                                {item.label}
                              </span>
                              {item.note && (
                                <p className="text-xs text-[#615B52] mt-0.5">{item.note}</p>
                              )}
                            </div>
                            <span className="font-extrabold text-[#1F241D] tabular-nums whitespace-nowrap shrink-0">
                              {item.priceText}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer Action Row: Google Maps link + Place Guide / Full Menu when available */}
                    <div className="pt-1 flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {spot.googleMapsUrl && (
                          <a
                            href={spot.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                              trackEvent('ui_click', {
                                button_name: 'dish_card_google_maps',
                                place: spot.venueName,
                                city: spot.cityId,
                              })
                            }
                            className="min-h-[42px] px-3.5 py-2 rounded-full bg-[#FAF7F2] hover:bg-[#EFE7DA] border border-[#D8CBB8] text-[#1F241D] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                          >
                            <MapPin className="w-3.5 h-3.5 text-[#C2613C] shrink-0" />
                            <span>Google Maps</span>
                            <ExternalLink className="w-3 h-3 text-[#7E766B] shrink-0" />
                          </a>
                        )}
                        {!spot.placeUrl && !spot.googleMapsUrl && (
                          <p className="text-xs text-[#7E766B]">
                            Price directory entry
                          </p>
                        )}
                      </div>

                      {spot.placeUrl && (
                        <div className="flex flex-wrap items-center gap-2">
                          {spot.menuUrl && (
                            <a
                              href={lp(spot.menuUrl)}
                              onClick={() =>
                                trackEvent('ui_click', {
                                  button_name: 'dish_card_full_menu',
                                  place: spot.venueName,
                                })
                              }
                              className="min-h-[42px] px-4 py-2 rounded-full bg-[#FAF7F2] hover:bg-[#EEF2E6] border border-[#D8CBB8] text-[#1F241D] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                            >
                              <UtensilsCrossed className="w-3.5 h-3.5 text-[#5E6D3B]" />
                              <span>Full Menu</span>
                            </a>
                          )}
                          <a
                            href={lp(spot.placeUrl)}
                            onClick={() =>
                              trackEvent('ui_click', {
                                button_name: 'dish_card_place_guide',
                                place: spot.venueName,
                              })
                            }
                            className="min-h-[42px] px-4 py-2 rounded-full bg-[#5E6D3B] hover:bg-[#4B582E] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>Place Guide</span>
                            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </section>
            )}
          </>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
