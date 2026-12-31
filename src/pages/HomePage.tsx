import { useState, useMemo, useRef, useEffect, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { MapPin, ChevronDown, ChevronUp, ArrowRight, Heart, Check, Search, X, Compass, BookOpen, Navigation, Wrench, Menu, UtensilsCrossed } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SEO } from '../components/ui/SEO';
import { LanguageSwitcher } from '../components/ui/LanguageSwitcher';
import { LocalizedLink } from '../components/ui/LocalizedLink';
import { useLangPath } from '../utils/localeRouting';
import { buildHomeSeo } from '../data/seo/seoEngine';
import { useParameterStore } from '../state/parameterStore';
import { useExploreStore } from '../state/exploreStore';
import { useSavedStore } from '../state/savedStore';
import { prefetchExplorePage, prefetchResultPage } from '../utils/prefetch';
import { sanitizeSearchTerm, trackEvent, trackSearchQuery } from '../utils/analytics';
import { prefetchCityListings } from '../listings/asyncLoader';
import HomeSearchBar from '../components/home/HomeSearchBar';
import { SpinMyMoroccoStrip } from '../components/home/SpinMyMoroccoStrip';
import { HomeToolsStrip } from '../components/tools/HomeToolsStrip';
import { HomeBroadsheetSection } from '../components/blog/HomeBroadsheetSection';
import { SiteFooter } from '../components/layout/SiteFooter';
import { getPopularGuidesLocalized, orderTouristicCitiesByRecommendedId } from '../utils/homeGuides';

const FavoritesDrawer = lazy(() => import('../components/finder/FavoritesDrawer'));
import { cities } from '../data/cities';
import { getCityTier } from '../data/touristicHierarchy';
import heroIllustration from '../assets/images/finder/finder_hero_matte_1786297047661.webp';
import logoImg from '../assets/images/logo.png';
// 🖼️ Home page circular category images (Gemini-generated, circle-safe centered subjects)
import catFoodImg from '../assets/images/home/home_category_food_circle.webp';
import catStaysImg from '../assets/images/home/home_category_sleep_circle.webp';
import catThingsImg from '../assets/images/home/home_category_things_circle.webp';
import catShoppingImg from '../assets/images/home/home_category_shopping_circle.webp';
import camelComfortImg from '../assets/images/camel_guide_comfort.png';
import camelHoursCostImg from '../assets/images/camel_guide_hours_cost.png';
import camelFoodImg from '../assets/images/camel_guide_food.png';
import camelPoliciesImg from '../assets/images/camel_guide_policies.png';
import camelDirectionsImg from '../assets/images/camel_guide_directions.png';
import camelShoppingImg from '../assets/images/camel_guide_shopping.png';

const FINANCIAL_CAMEL_IMG = '/assets/aistudio/Financial__good_2f78229a.jpg';

// Regional classification and tags for all 31 Touristic destinations
const CITY_DESTINATIONS_META: Record<string, { region: 'imperial' | 'coast' | 'sahara' | 'atlas'; vibeLabel: string; icon: string }> = {
  marrakech: { region: 'imperial', vibeLabel: 'Red City & Medina', icon: '🏰' },
  fes: { region: 'imperial', vibeLabel: 'Old World Capital', icon: '🕌' },
  meknes: { region: 'imperial', vibeLabel: 'Imperial Gates', icon: '🏛️' },
  rabat: { region: 'imperial', vibeLabel: 'Coastal Capital', icon: '👑' },
  casablanca: { region: 'coast', vibeLabel: 'Atlantic Metropolis', icon: '🏙️' },
  essaouira: { region: 'coast', vibeLabel: 'Wind & Ramparts', icon: '🌊' },
  agadir: { region: 'coast', vibeLabel: 'Golden Bay & Sun', icon: '🏖️' },
  taghazout: { region: 'coast', vibeLabel: 'World Surf Haven', icon: '🏄' },
  imsouane: { region: 'coast', vibeLabel: 'Endless Wave Bay', icon: '🌊' },
  tanger: { region: 'coast', vibeLabel: 'Strait of Gibraltar', icon: '⛵' },
  assilah: { region: 'coast', vibeLabel: 'Art & Ocean Walls', icon: '🎨' },
  tetouan: { region: 'coast', vibeLabel: 'Andalusian Medina', icon: '🕊️' },
  m_diq: { region: 'coast', vibeLabel: 'Mediterranean Riviera', icon: '🛥️' },
  saidia: { region: 'coast', vibeLabel: 'Blue Pearl Beach', icon: '🌴' },
  el_jadida: { region: 'coast', vibeLabel: 'Portuguese Citadel', icon: '🏰' },
  dakhla: { region: 'coast', vibeLabel: 'Lagoon & Kitesurf', icon: '🪁' },
  merzouga: { region: 'sahara', vibeLabel: 'Erg Chebbi Dunes', icon: '🐪' },
  ouarzazate: { region: 'sahara', vibeLabel: 'Desert Studios', icon: '🎬' },
  zagora: { region: 'sahara', vibeLabel: 'Draa Valley Palms', icon: '🌴' },
  mhamid: { region: 'sahara', vibeLabel: 'Deep Sahara Dunes', icon: '⛺' },
  erfoud: { region: 'sahara', vibeLabel: 'Date Palm Oasis', icon: '🏜️' },
  rissani: { region: 'sahara', vibeLabel: 'Caravan Souk', icon: '🏺' },
  tinghir: { region: 'sahara', vibeLabel: 'Todra Gorge Oasis', icon: '⛰️' },
  todra_dades: { region: 'sahara', vibeLabel: 'Canyon Valleys', icon: '🏜️' },
  boumalne_dades: { region: 'sahara', vibeLabel: 'Kasbah Valley', icon: '🏰' },
  kelaat_m_gouna: { region: 'sahara', vibeLabel: 'Valley of the Roses', icon: '🌹' },
  chefchaouen: { region: 'atlas', vibeLabel: 'The Blue Pearl', icon: '💙' },
  ifrane: { region: 'atlas', vibeLabel: 'Cedar Forests', icon: '🌲' },
  taroudant: { region: 'atlas', vibeLabel: 'Souss Medina Walls', icon: '🧱' },
  tafraout: { region: 'atlas', vibeLabel: 'Granite & Almonds', icon: '⛰️' },
  tiznit: { region: 'atlas', vibeLabel: 'Silver Jewelry City', icon: '✨' },
};

const REGION_TAB_DEFS = [
  { id: 'all', key: 'home.regions.all', count: 31 },
  { id: 'imperial', key: 'home.regions.imperial', count: 4 },
  { id: 'coast', key: 'home.regions.coast', count: 12 },
  { id: 'sahara', key: 'home.regions.sahara', count: 10 },
  { id: 'atlas', key: 'home.regions.atlas', count: 5 },
] as const;

const CATEGORY_DEFS = [
  { id: 'food', image: catFoodImg },
  { id: 'sleep', image: catStaysImg },
  { id: 'things-to-do', image: catThingsImg },
  { id: 'shopping', image: catShoppingImg },
] as const;

export default function HomePage() {
  const { t } = useTranslation();
  const { lang, lp, navigateLang } = useLangPath();
  const prefersReducedMotion = useReducedMotion();
  const [selectedCity, setLocalCity] = useState<string>('');
  const [selectedCategory, setLocalCategory] = useState<string | null>(null);
  const [manualDishMode, setManualDishMode] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [cityPromptPulse, setCityPromptPulse] = useState(0);
  const [showAllCities, setShowAllCities] = useState(false);
  const [citySearchQuery, setCitySearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<'all' | 'imperial' | 'coast' | 'sahara' | 'atlas'>('all');
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [hasOpenedFavorites, setHasOpenedFavorites] = useState(false);
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [nearMeOpen, setNearMeOpen] = useState(false);
  const bookmarks = useSavedStore((state) => state.bookmarks);

  const setCityInStore = useParameterStore((state) => state.setCity);
  const setActiveCategory = useExploreStore((state) => state.setActiveCategory);
  const setExploreView = useExploreStore((state) => state.setView);

  const cityBarRef = useRef<HTMLDivElement | null>(null);
  const searchBarWrapRef = useRef<HTMLDivElement | null>(null);
  const nearMeRef = useRef<HTMLDivElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const lastCitySearchRef = useRef<string>('');

  useEffect(() => {
    const handleDocClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (nearMeRef.current && !nearMeRef.current.contains(target)) {
        setNearMeOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(target)) {
        setMobileMenuOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setNearMeOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleDocClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleDocClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  // 31 Master Touristic Destinations (Rule 7) — matched by ID so accented Fès stays in top 7
  const touristicCities = useMemo(() => {
    const list = cities.filter((c: any) => getCityTier(c.id) === 'touristic');
    return orderTouristicCitiesByRecommendedId(list);
  }, []);

  const quickBarCities = useMemo(() => {
    const top = touristicCities.slice(0, 7);
    if (selectedCity && !top.some((c: any) => c.id === selectedCity)) {
      const current = touristicCities.find((c: any) => c.id === selectedCity);
      if (current) return [...top.slice(0, 6), current];
    }
    return top;
  }, [touristicCities, selectedCity]);

  const filteredExplorerCities = useMemo(() => {
    return touristicCities.filter((city: any) => {
      const meta = CITY_DESTINATIONS_META[city.id] || { region: 'coast', vibeLabel: 'Morocco Destination', icon: '📍' };
      const matchesRegion = selectedRegion === 'all' || meta.region === selectedRegion;
      const q = citySearchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        city.name.toLowerCase().includes(q) ||
        meta.vibeLabel.toLowerCase().includes(q);
      return matchesRegion && matchesSearch;
    });
  }, [touristicCities, selectedRegion, citySearchQuery]);

  const isAwaitingCity = Boolean(selectedCategory && !selectedCity);

  // Track debounced searches inside the expanded 31-city explorer
  useEffect(() => {
    if (!showAllCities) return;
    const safeTerm = sanitizeSearchTerm(citySearchQuery);
    if (!safeTerm || safeTerm === lastCitySearchRef.current) return;
    const timer = window.setTimeout(() => {
      lastCitySearchRef.current = safeTerm;
      trackSearchQuery(citySearchQuery, filteredExplorerCities.length, 'city_explorer');
    }, 900);
    return () => window.clearTimeout(timer);
  }, [showAllCities, citySearchQuery, filteredExplorerCities.length]);

  // Warm alternate 3D clay mascot poses + finder/results chunks on idle so city+category opens instantly
  useEffect(() => {
    if (typeof window === 'undefined') return;
    [camelHoursCostImg, camelFoodImg, camelPoliciesImg, camelDirectionsImg, camelShoppingImg].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    const win = window as any;
    const warm = () => {
      prefetchExplorePage();
      prefetchResultPage();
    };
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(warm, { timeout: 1200 });
      return () => win.cancelIdleCallback?.(id);
    }
    const tId = window.setTimeout(warm, 500);
    return () => window.clearTimeout(tId);
  }, []);

  const heroCamelState = useMemo(() => {
    if (hoveredCategory === 'food') {
      return {
        key: 'food',
        src: camelFoodImg,
        message: t('home.camelGuideHover.food'),
        widthClass: 'w-[98px] sm:w-[116px] min-[1180px]:w-[150px] xl:w-[164px]',
      };
    }
    if (hoveredCategory === 'sleep') {
      return {
        key: 'sleep',
        src: camelPoliciesImg,
        message: t('home.camelGuideHover.sleep'),
        widthClass: 'w-[86px] sm:w-[104px] min-[1180px]:w-[138px] xl:w-[152px]',
      };
    }
    if (hoveredCategory === 'things-to-do') {
      return {
        key: 'things-to-do',
        src: camelDirectionsImg,
        message: t('home.camelGuideHover.things-to-do'),
        widthClass: 'w-[90px] sm:w-[108px] min-[1180px]:w-[144px] xl:w-[158px]',
      };
    }
    if (hoveredCategory === 'shopping') {
      return {
        key: 'shopping',
        src: camelShoppingImg,
        message: t('home.camelGuideHover.shopping'),
        widthClass: 'w-[88px] sm:w-[106px] min-[1180px]:w-[140px] xl:w-[154px]',
      };
    }
    if (isAwaitingCity) {
      return {
        key: 'pick-city',
        src: camelHoursCostImg,
        message: t('home.camelGuidePickCity'),
        widthClass: 'w-[88px] sm:w-[106px] min-[1180px]:w-[140px] xl:w-[154px]',
      };
    }
    return {
      key: 'default',
      src: camelComfortImg,
      message: t('home.camelGuideDefault'),
      widthClass: 'w-[102px] sm:w-[122px] min-[1180px]:w-[162px] xl:w-[178px]',
    };
  }, [hoveredCategory, isAwaitingCity, t]);

  const toFinderCitySlug = (cityId: string) => {
    const lower = cityId.toLowerCase();
    return lower === 'tanger' ? 'tangier' : lower;
  };

  const prefetchCityListingsLazy = (cityId: string, categoryId: string) => {
    prefetchCityListings(toFinderCitySlug(cityId), categoryId);
  };

  const goFinder = (cityId: string, categoryId: string, startMode: 'browse' | 'quiz' = 'browse') => {
    const citySlug = toFinderCitySlug(cityId);
    trackEvent('category_select', {
      category_id: categoryId,
      city_id: citySlug,
      start_mode: startMode,
    });
    setCityInStore(cityId);
    setActiveCategory(categoryId as any);
    prefetchExplorePage();
    if (startMode === 'quiz') {
      prefetchCityListings(citySlug, categoryId);
      setExploreView('quiz');
      navigateLang(`/finder/${citySlug}/${categoryId}?start=quiz`);
    } else {
      prefetchResultPage();
      prefetchCityListings(citySlug, categoryId);
      setExploreView('results');
      navigateLang(`/finder/${citySlug}/${categoryId}`);
    }
  };

  const handleCitySelect = (cityId: string, source: 'quick_bar' | 'explorer' | 'search' = 'quick_bar') => {
    setLocalCity(cityId);
    if (manualDishMode) {
      setShowAllCities(false);
    }
    trackEvent('city_select', {
      city_id: toFinderCitySlug(cityId),
      source,
    });
    prefetchExplorePage();
    prefetchResultPage();
    if (selectedCategory) {
      prefetchCityListingsLazy(cityId, selectedCategory);
      goFinder(cityId, selectedCategory);
    }
  };

  const handleCategoryClick = (categoryId: string) => {
    const isSame = selectedCategory === categoryId;
    const nextCategory = isSame ? null : categoryId;
    setLocalCategory(nextCategory);
    setManualDishMode(false);
    if (!isSame) {
      prefetchExplorePage();
      prefetchResultPage();
    }
    if (!isSame && selectedCity) {
      prefetchCityListingsLazy(selectedCity, categoryId);
      goFinder(selectedCity, categoryId);
    } else if (!isSame && !selectedCity) {
      trackEvent('ui_click', {
        button_name: 'category_card_wait_city',
        location: 'home_hero',
        category: categoryId,
      });
      setCityPromptPulse((n) => n + 1);
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      cityBarRef.current?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  const homeBundle = useMemo(() => buildHomeSeo(lang), [lang]);

  const popularGuideItems = useMemo(() => getPopularGuidesLocalized(lang), [lang]);

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#1F241D]">
      <SEO
        title={homeBundle.title}
        description={homeBundle.description}
        canonical={homeBundle.canonical}
        schemaType={homeBundle.schemaType}
        schemaData={homeBundle.schemaData}
      />

      <header className="relative z-50 max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 pt-4 md:pt-5 flex items-center justify-between gap-4">
        {/* Zone 1: Brand mark */}
        <LocalizedLink to="/" className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6D3B]/40 rounded-2xl">
          <div className="mm-icon-tile w-9 h-9 sm:w-10 sm:h-10 rounded-2xl flex items-center justify-center p-1.5 shrink-0">
            <img
              src={logoImg}
              alt="Moroccan Mate logo"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-display text-lg sm:text-xl font-semibold leading-none text-[#1F241D] whitespace-nowrap">
            Moroccan Mate
          </span>
        </LocalizedLink>

        {/* Zone 2: Clean single-line text links (Desktop) */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-sans font-medium text-[#4C453C]">
          <LocalizedLink
            to="/blog"
            onClick={() => trackEvent('ui_click', { button_name: 'header_blog', location: 'home_header' })}
            className="hover:text-[#1F241D] hover:underline underline-offset-4 decoration-[#5E6D3B]/50 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {t('common.blog')}
          </LocalizedLink>

          {/* Near Me: direct link when city is selected, honest city picker dropdown otherwise */}
          <div ref={nearMeRef} className="relative">
            {selectedCity ? (
              <LocalizedLink
                to={`/${selectedCategory === 'sleep' ? 'sleep' : selectedCategory === 'things-to-do' ? 'things' : selectedCategory === 'shopping' ? 'shop' : 'eat'}/${toFinderCitySlug(selectedCity)}/near-me`}
                onClick={() =>
                  trackEvent('ui_click', {
                    button_name: 'header_near_me',
                    location: 'home_header',
                    city: toFinderCitySlug(selectedCity),
                  })
                }
                className="inline-flex items-center gap-1.5 hover:text-[#1F241D] hover:underline underline-offset-4 decoration-[#5E6D3B]/50 transition-colors whitespace-nowrap shrink-0 py-2"
                title={t('common.nearMeTitle')}
              >
                <span>{t('common.nearMe')}</span>
              </LocalizedLink>
            ) : (
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={nearMeOpen}
                onClick={() => setNearMeOpen((v) => !v)}
                className="inline-flex items-center gap-1 hover:text-[#1F241D] hover:underline underline-offset-4 decoration-[#5E6D3B]/50 transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
              >
                <span>{t('common.nearMe')}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-[#615B52] transition-transform duration-150 ${nearMeOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            )}

            {nearMeOpen && !selectedCity && (
              <div
                role="menu"
                aria-label="Choose a city for Near Me"
                className="absolute start-0 top-full mt-2 w-56 rounded-2xl bg-[#FFFDF9] border border-[#E6DCCB] shadow-[0_16px_36px_-10px_rgba(68,52,34,0.18)] p-2 z-50 text-left rtl:text-right"
              >
                <p className="px-2.5 py-1.5 text-[11px] font-semibold text-[#615B52]">
                  {t('home.pickCityForNearMe', { defaultValue: 'Choose a city first' })}
                </p>
                <div className="divide-y divide-[#EFE7DA]">
                  {quickBarCities.map((c: any) => (
                    <LocalizedLink
                      key={`near-${c.id}`}
                      to={`/eat/${toFinderCitySlug(c.id)}/near-me`}
                      role="menuitem"
                      onClick={() => {
                        setNearMeOpen(false);
                        trackEvent('ui_click', {
                          button_name: 'header_near_me_city',
                          location: 'home_header',
                          city: toFinderCitySlug(c.id),
                        });
                      }}
                      className="flex items-center justify-between min-h-[40px] px-2.5 py-2 rounded-xl text-xs font-semibold text-[#1F241D] hover:bg-[#EEF2E6] hover:text-[#4B582E] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#5E6D3B] shrink-0" aria-hidden="true" />
                        <span>{c.name}</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#615B52] rtl:rotate-180 shrink-0" aria-hidden="true" />
                    </LocalizedLink>
                  ))}
                </div>
              </div>
            )}
          </div>

          <LocalizedLink
            to="/tools"
            onClick={() => trackEvent('ui_click', { button_name: 'header_tools', location: 'home_header' })}
            className="hover:text-[#1F241D] hover:underline underline-offset-4 decoration-[#5E6D3B]/50 transition-colors whitespace-nowrap shrink-0 py-2"
            title="Morocco Travel Tools — MAD converter, tipping & souk haggling calculators"
          >
            {t('common.tools')}
          </LocalizedLink>

          <Link
            to="/move-around"
            onClick={() => trackEvent('ui_click', { button_name: 'header_move_around', location: 'home_header' })}
            className="hover:text-[#1F241D] hover:underline underline-offset-4 decoration-[#5E6D3B]/50 transition-colors whitespace-nowrap shrink-0 py-2"
            title="Move Around Morocco — Taxi prices, ride apps & city transit"
          >
            {t('common.moveAround')}
          </Link>
        </nav>

        {/* Zone 3: Language + Primary Saved Action + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageSwitcher compact />

          <button
            type="button"
            onClick={() => {
              trackEvent('ui_click', { button_name: 'header_saved', location: 'home_header' });
              setHasOpenedFavorites(true);
              setFavoritesOpen(true);
            }}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-full bg-[#FFFDF9] hover:bg-white border border-[#E6DCCB] hover:border-[#5E6D3B] text-[#1F241D] text-xs font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6D3B]/40"
            aria-label={t('common.viewSaved')}
            title={t('common.viewSaved')}
          >
            <Heart
              className={`w-4 h-4 shrink-0 ${
                bookmarks.length > 0 ? 'text-[#C2613C] fill-[#C2613C]' : 'text-[#5E6D3B]'
              }`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">{t('common.saved')}</span>
            {bookmarks.length > 0 && (
              <span className="bg-[#5E6D3B] text-white text-[11px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center leading-none tabular-nums">
                {bookmarks.length}
              </span>
            )}
          </button>

          {/* Mobile Labeled Menu Drawer Trigger */}
          <div ref={mobileMenuRef} className="relative md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={t('common.menu', { defaultValue: 'Menu' })}
              className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] p-2 rounded-full bg-[#FFFDF9] border border-[#E6DCCB] text-[#1F241D] shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6D3B]/40"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
            </button>

            {mobileMenuOpen && (
              <div
                role="menu"
                className="absolute end-0 top-full mt-2 w-64 rounded-2xl bg-[#FFFDF9] border border-[#E6DCCB] shadow-[0_18px_40px_-10px_rgba(68,52,34,0.22)] p-2 z-50 text-left rtl:text-right"
              >
                <div className="space-y-0.5">
                  <LocalizedLink
                    to="/blog"
                    role="menuitem"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium text-[#1F241D] hover:bg-[#FAF7F2]"
                  >
                    <BookOpen className="w-4 h-4 text-[#B77431] shrink-0" aria-hidden="true" />
                    <span>{t('common.blog')}</span>
                  </LocalizedLink>
                  <Link
                    to="/dishes"
                    role="menuitem"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium text-[#1F241D] hover:bg-[#FAF7F2]"
                  >
                    <UtensilsCrossed className="w-4 h-4 text-[#C2613C] shrink-0" aria-hidden="true" />
                    <span>{t('common.dishFinder')}</span>
                  </Link>
                  <LocalizedLink
                    to="/tools"
                    role="menuitem"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium text-[#1F241D] hover:bg-[#FAF7F2]"
                  >
                    <Wrench className="w-4 h-4 text-[#B77431] shrink-0" aria-hidden="true" />
                    <span>{t('common.tools')}</span>
                  </LocalizedLink>
                  <Link
                    to="/move-around"
                    role="menuitem"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium text-[#1F241D] hover:bg-[#FAF7F2]"
                  >
                    <Navigation className="w-4 h-4 text-[#5E6D3B] shrink-0" aria-hidden="true" />
                    <span>{t('common.moveAround')}</span>
                  </Link>
                </div>

                <div className="mt-2 pt-2 border-t border-[#EFE7DA]">
                  <p className="px-3 py-1 text-[11px] font-semibold text-[#615B52] flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#5E6D3B] shrink-0" aria-hidden="true" />
                    <span>{t('common.nearMe')}</span>
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1.5 px-2 pb-1">
                    {quickBarCities.slice(0, 6).map((c: any) => (
                      <LocalizedLink
                        key={`mob-near-${c.id}`}
                        to={`/eat/${toFinderCitySlug(c.id)}/near-me`}
                        role="menuitem"
                        onClick={() => setMobileMenuOpen(false)}
                        className="min-h-[36px] px-2.5 py-1.5 rounded-full bg-[#FAF7F2] border border-[#E6DCCB] text-xs font-medium text-[#1F241D] inline-flex items-center"
                      >
                        {c.name}
                      </LocalizedLink>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <section className="relative overflow-x-clip">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <img src={heroIllustration} alt="" className="absolute inset-0 w-full h-full object-cover" loading="eager" {...({ fetchPriority: 'high' } as any)} />
          <div className="absolute inset-0 bg-gradient-to-b from-[#F5EFE6]/80 via-[#F5EFE6]/40 to-[#F5EFE6]" />
        </div>

        <div className="relative z-20 max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 pt-4 sm:pt-6 md:pt-7 pb-6 sm:pb-8 flex flex-col items-center justify-center text-center">
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            style={{ textWrap: 'balance' }}
            className="font-display font-medium text-[26px] leading-[1.08] sm:text-[34px] md:text-[40px] md:leading-[1.05] tracking-tight max-w-[680px] text-[#1F241D]"
          >
            {t('home.heroTitleLine1')}
            <br className="hidden sm:block" /> {t('home.heroTitleLine2')}
          </motion.h1>

          {/* Direct Place, City & Dish Instant Search */}
          <motion.div
            ref={searchBarWrapRef}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: 'easeOut' }}
            className="mt-4 sm:mt-5 w-full relative z-40"
          >
            <HomeSearchBar
              onSelectCity={(cityId) => handleCitySelect(cityId, 'search')}
              onClearCity={() => setLocalCity('')}
              isFoodMode={manualDishMode}
              selectedCityId={selectedCity}
              onSearchDropdownChange={setIsSearchDropdownOpen}
              onActivateFoodMode={() => {
                if (selectedCategory && !selectedCity) {
                  setLocalCategory(null);
                }
                setShowAllCities(false);
                setManualDishMode(true);
              }}
              onClearFoodMode={() => {
                setManualDishMode(false);
              }}
            />
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: 'easeOut' }}
            className="mt-3 sm:mt-3.5 w-full max-w-[980px] relative z-20"
          >
            {/* Contextual inline cue when a category was tapped before picking a city */}
            <div aria-live="polite" className="min-h-0">
              <AnimatePresence>
                {isAwaitingCity && selectedCategory && (
                  <motion.div
                    key={`city-cue-${cityPromptPulse}`}
                    initial={{ opacity: 0, y: -4, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="mb-2 mx-auto w-fit max-w-full inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5E6D3B] text-white text-xs font-sans font-semibold shadow-md"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#F5DFAA] shrink-0" />
                    <span className="truncate">
                      {t('home.pickCityForCategory', {
                        category: t(`home.categories.${selectedCategory}.title`),
                        defaultValue: `Now pick a city for ${t(`home.categories.${selectedCategory}.title`)}`,
                      })}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLocalCategory(null)}
                      aria-label={t('common.clear', { defaultValue: 'Clear' })}
                      className="ms-0.5 p-0.5 rounded-full text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Tactile Destination Quick Bar */}
            <motion.div
              ref={cityBarRef}
              key={cityPromptPulse > 0 && isAwaitingCity ? `bar-pulse-${cityPromptPulse}` : 'bar-idle'}
              animate={
                isAwaitingCity && cityPromptPulse > 0
                  ? { scale: [1, 1.025, 1, 1.015, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: 0.55, ease: 'easeInOut' }}
              className={`bg-[#FFFDF9] border rounded-2xl lg:rounded-full lg:w-fit lg:mx-auto px-3 sm:px-4 py-1.5 sm:py-2 flex items-center justify-center gap-1 sm:gap-1.5 flex-wrap lg:flex-nowrap transition-all duration-300 ${
              isAwaitingCity
                ? 'gold-breathe border-[#5E6D3B] ring-4 ring-[#5E6D3B]/25 shadow-[0_12px_32px_rgba(94,109,59,0.22)]'
                : 'border-[#E6DCCB] shadow-[0_10px_28px_-8px_rgba(68,52,34,0.09),inset_0_1px_0_rgba(255,255,255,0.9)]'
            }`}>
              <MapPin className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${isAwaitingCity ? 'text-[#5E6D3B] scale-110' : 'text-[#5E6D3B]'}`} />

              {isAwaitingCity ? (
                <span className="inline-flex items-center gap-1 bg-[#5E6D3B] text-white text-[11px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs whitespace-nowrap shrink-0">
                  {t('home.step2PickCity')}
                </span>
              ) : (
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#615B52] mr-0.5 sm:mr-1 whitespace-nowrap shrink-0">
                  {t('home.destinationLabel')}
                </span>
              )}

              {/* Popular Destinations Quick Buttons */}
              {quickBarCities.map((c: any) => {
                const isSelected = selectedCity === c.id;
                return (
                  <a
                    key={c.id}
                    href={lp(`/finder/${toFinderCitySlug(c.id)}/${selectedCategory || 'food'}`)}
                    aria-current={isSelected ? 'true' : undefined}
                    onMouseEnter={() => {
                      prefetchExplorePage();
                      prefetchResultPage();
                      if (selectedCategory) prefetchCityListingsLazy(c.id, selectedCategory);
                    }}
                    onFocus={() => {
                      prefetchExplorePage();
                      prefetchResultPage();
                      if (selectedCategory) prefetchCityListingsLazy(c.id, selectedCategory);
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleCitySelect(c.id, 'quick_bar');
                    }}
                    className={`min-h-[38px] sm:min-h-[34px] inline-flex items-center px-3 py-1.5 rounded-xl sm:rounded-full text-xs font-sans transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6D3B]/40 ${
                      isSelected
                        ? 'bg-[#5E6D3B] text-white shadow-xs font-semibold'
                        : isAwaitingCity
                          ? 'bg-[#F4E8D2] text-[#1F241D] border border-[#C9A84C]/55 hover:bg-[#5E6D3B] hover:text-white hover:border-[#5E6D3B] font-medium'
                          : 'text-[#1F241D] hover:bg-[#EEF2E6] hover:text-[#4B582E] font-medium'
                    }`}
                  >
                    {c.name}
                  </a>
                );
              })}

              {/* Expand all 31 cities button */}
              <button
                type="button"
                onClick={() => {
                  trackEvent('ui_click', {
                    button_name: 'toggle_more_cities',
                    location: 'home_city_bar',
                    action: showAllCities ? 'close' : 'open',
                  });
                  setShowAllCities(!showAllCities);
                }}
                className={`min-h-[38px] sm:min-h-[34px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl sm:rounded-full text-xs font-sans font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6D3B]/40 ${
                  showAllCities
                    ? 'bg-[#5E6D3B] text-white shadow-xs'
                    : 'bg-[#EFE7DA] hover:bg-[#E6DCCB] text-[#1F241D] border border-[#E6DCCB]'
                }`}
                aria-label={showAllCities ? t('home.closeCities') : t('home.chooseDestinations')}
              >
                <span>{showAllCities ? t('home.closeCities') : t('home.moreCities')}</span>
                {showAllCities ? <ChevronUp className="w-3.5 h-3.5 shrink-0" /> : <ChevronDown className="w-3.5 h-3.5 text-[#5E6D3B] shrink-0" />}
              </button>
            </motion.div>

            {/* Tactile Expanded Destination Explorer */}
            <AnimatePresence>
              {showAllCities && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="mt-3.5 w-full mm-tactile-card p-4 sm:p-5 md:p-6 text-left rtl:text-right"
                >
                  {/* Top Bar: Title, Search & Close */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#E6DCCB]">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-base sm:text-lg font-semibold text-[#1F241D]">
                          {t('home.chooseDestinations')}
                        </span>
                        <span className="text-[11px] font-semibold text-[#5E6D3B] hidden sm:inline-block">
                          · {t('home.curatedHubs')}
                        </span>
                      </div>
                      <p className="font-sans text-[11px] text-[#615B52] mt-0.5">
                        {t('home.explorerSubtitle')}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 absolute start-3 top-1/2 -translate-y-1/2 text-[#5E6D3B]" />
                        <input
                          type="text"
                          placeholder={t('home.searchCityPlaceholder')}
                          value={citySearchQuery}
                          onChange={(e) => setCitySearchQuery(e.target.value)}
                          className="ps-8 pe-7 py-1.5 text-xs bg-[#FAF7F2] border border-[#E6DCCB] rounded-xl focus:outline-none focus:border-[#5E6D3B] w-[150px] sm:w-[190px] font-sans text-[#1F241D] placeholder:text-[#7E766B]"
                        />
                        {citySearchQuery && (
                          <button
                            type="button"
                            onClick={() => setCitySearchQuery('')}
                            aria-label={t('common.clear', { defaultValue: 'Clear search' })}
                            className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[#615B52] hover:text-[#1F241D] cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowAllCities(false)}
                        className="mm-icon-tile w-8 h-8 rounded-xl flex items-center justify-center text-[#615B52] hover:text-[#1F241D] cursor-pointer shrink-0"
                        title={t('home.closeCities')}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Region Filter Tabs */}
                  <div className="flex items-center gap-1.5 overflow-x-auto py-2.5 no-scrollbar">
                    {REGION_TAB_DEFS.map((tab) => {
                      const isActive = selectedRegion === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            trackEvent('ui_click', {
                              button_name: 'region_tab',
                              location: 'city_explorer',
                              action: tab.id,
                            });
                            setSelectedRegion(tab.id as any);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-sans whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                            isActive
                              ? 'bg-[#5E6D3B] text-white font-semibold shadow-xs'
                              : 'bg-[#FAF7F2] hover:bg-[#EEF2E6] text-[#615B52] hover:text-[#1F241D] border border-[#E6DCCB]'
                          }`}
                        >
                          <span>{t(tab.key)}</span>
                          <span className={`text-[10px] font-semibold tabular-nums ${
                            isActive ? 'text-white/85' : 'text-[#615B52]'
                          }`}>
                            {tab.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Tactile Destination Cards Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-2.5 max-h-[290px] overflow-y-auto pr-1 pt-1">
                    {filteredExplorerCities.map((c: any) => {
                      const meta = CITY_DESTINATIONS_META[c.id] || { vibeLabel: 'Morocco Hub', icon: '📍' };
                      const isSelected = selectedCity === c.id;
                      return (
                        <a
                          key={c.id}
                          href={lp(`/finder/${toFinderCitySlug(c.id)}/${selectedCategory || 'food'}`)}
                          onClick={(e) => {
                            e.preventDefault();
                            handleCitySelect(c.id, 'explorer');
                            setShowAllCities(false);
                          }}
                          className={`group flex items-center justify-between p-2.5 rounded-2xl border transition-all duration-150 cursor-pointer ${
                            isSelected
                              ? 'bg-[#5E6D3B] text-white border-[#5E6D3B] shadow-sm'
                              : 'bg-[#FAF7F2] hover:bg-[#FFFDF9] border-[#E6DCCB] hover:border-[#5E6D3B]/50 hover:shadow-xs'
                          }`}
                        >
                          <div className="min-w-0 pr-1.5">
                            <p className={`font-sans text-xs font-semibold truncate ${
                              isSelected ? 'text-white' : 'text-[#1F241D] group-hover:text-[#5E6D3B]'
                            }`}>
                              {c.name}
                            </p>
                            <p className={`font-sans text-[10px] truncate ${
                              isSelected ? 'text-white/85' : 'text-[#615B52]'
                            }`}>
                              {meta.vibeLabel}
                            </p>
                          </div>
                          <span className="text-sm shrink-0 transition-transform group-hover:scale-110">
                            {meta.icon}
                          </span>
                        </a>
                      );
                    })}
                  </div>

                  {filteredExplorerCities.length === 0 && (
                    <div className="text-center py-6 text-xs text-[#615B52]">
                      {t('home.noCitiesMatch', { query: citySearchQuery })}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Category Explorer Pass Cards */}
          <div className="relative mt-3 sm:mt-4 min-[1180px]:mt-6 w-full max-w-[1200px]">
            {/* Reactive 3D Clay Kid Camel Host: hidden while searching, in dish mode, or browsing all cities so tips never conflict */}
            {!showAllCities && !manualDishMode && !isSearchDropdownOpen && (
              <motion.div
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.28, ease: 'easeOut' }}
                className="flex justify-end items-end mb-[-4px] sm:mb-[-6px] min-[1180px]:mb-0 min-[1180px]:absolute min-[1180px]:bottom-[calc(100%-10px)] min-[1180px]:end-[-24px] xl:end-[-44px] z-20 pointer-events-none"
              >
                <div className="flex flex-row min-[1180px]:flex-col items-center min-[1180px]:items-start gap-2 min-[1180px]:gap-1 relative">
                  <motion.div
                    key={`bubble-${heroCamelState.key}`}
                    initial={prefersReducedMotion ? false : { opacity: 0.85, y: 4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 26 }
                    }
                    className={`relative max-w-[195px] sm:max-w-[235px] min-[1180px]:max-w-[215px] rounded-2xl border-2 px-3 py-1.5 sm:px-3.5 sm:py-2 text-start shadow-[0_8px_22px_-6px_rgba(68,52,34,0.20)] transition-colors duration-200 ${
                      hoveredCategory
                        ? 'border-[#5E6D3B] bg-[#FFFDF9]'
                        : 'border-[#C9A84C] bg-[#FFFDF9]/95'
                    }`}
                  >
                    <p className="font-sans text-[11px] sm:text-xs font-semibold leading-snug text-[#1F241D]">
                      {heroCamelState.message}
                    </p>
                    {/* Side tail pointing at camel on mobile/tablet */}
                    <span
                      aria-hidden="true"
                      className={`min-[1180px]:hidden absolute end-[-6px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rotate-45 border-t-2 border-r-2 rtl:border-t-0 rtl:border-r-0 rtl:border-b-2 rtl:border-l-2 bg-[#FFFDF9] transition-colors duration-200 ${
                        hoveredCategory ? 'border-[#5E6D3B]' : 'border-[#C9A84C]'
                      }`}
                    />
                    {/* Downward tail pointing at camel's head on desktop */}
                    <span
                      aria-hidden="true"
                      className={`hidden min-[1180px]:block absolute -bottom-[7px] start-9 h-3 w-3 rotate-45 border-b-2 border-r-2 bg-[#FFFDF9] transition-colors duration-200 ${
                        hoveredCategory ? 'border-[#5E6D3B]' : 'border-[#C9A84C]'
                      }`}
                    />
                  </motion.div>

                  <div className="min-h-[82px] sm:min-h-[96px] min-[1180px]:min-h-[126px] flex items-end justify-center">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.img
                        key={heroCamelState.key}
                        src={heroCamelState.src}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0.7, y: 10, scale: 0.92, rotate: -3 }
                        }
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 1, y: 0, scale: 1, rotate: 0 }
                        }
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 6, scale: 0.94 }
                        }
                        transition={{ type: 'spring', stiffness: 460, damping: 24 }}
                        className={`${heroCamelState.widthClass} max-h-[104px] sm:max-h-[124px] min-[1180px]:max-h-[164px] w-auto shrink-0 object-contain select-none drop-shadow-[0_8px_16px_rgba(68,52,34,0.18)] rtl:-scale-x-100`}
                      />
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 md:gap-5 relative z-20">
              {CATEGORY_DEFS.map((cat) => {
                const active = selectedCategory === cat.id;
                const categoryHref = lp(`/finder/${toFinderCitySlug(selectedCity || 'marrakech')}/${cat.id}`);
                const catSmall = t(`home.categories.${cat.id}.smallLabel`);
                const catTitle = t(`home.categories.${cat.id}.title`);
                const catDesc = t(`home.categories.${cat.id}.description`);

                return (
                  <motion.a
                    key={cat.id}
                    href={categoryHref}
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: active ? -4 : -3 }}
                    whileTap={{ scale: 0.985 }}
                    onMouseEnter={() => {
                      setHoveredCategory(cat.id);
                      prefetchExplorePage();
                      prefetchResultPage();
                      if (selectedCity) prefetchCityListingsLazy(selectedCity, cat.id);
                    }}
                    onMouseLeave={() => {
                      setHoveredCategory((prev) => (prev === cat.id ? null : prev));
                    }}
                    onFocus={() => {
                      setHoveredCategory(cat.id);
                      prefetchExplorePage();
                      prefetchResultPage();
                      if (selectedCity) prefetchCityListingsLazy(selectedCity, cat.id);
                    }}
                    onBlur={() => {
                      setHoveredCategory((prev) => (prev === cat.id ? null : prev));
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleCategoryClick(cat.id);
                    }}
                    className={`mm-pass-card group text-left rtl:text-right flex flex-col justify-between cursor-pointer ${
                      active
                        ? 'ring-2 ring-[#5E6D3B] border-[#5E6D3B] shadow-[0_18px_38px_-10px_rgba(94,109,59,0.28)] -translate-y-1'
                        : 'hover:border-[#5E6D3B]/45 hover:shadow-[0_18px_38px_-10px_rgba(68,52,34,0.14)]'
                    }`}
                  >
                    {active && (
                      <span className="absolute top-3 right-3 rtl:right-auto rtl:left-3 z-10 inline-flex items-center gap-1 bg-[#5E6D3B] text-white text-[10px] font-sans font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
                        <Check className="w-3 h-3 stroke-[2.5]" />
                        <span>{t('common.selected')}</span>
                      </span>
                    )}

                    {/* Main Pass Body */}
                    <div className="p-3.5 sm:p-4 md:p-5 flex sm:flex-col gap-3.5 sm:gap-3 items-center sm:items-stretch flex-1">
                      <div className="relative shrink-0 sm:mx-auto">
                        <img
                          src={cat.image}
                          alt={catTitle}
                          loading="eager"
                          decoding="async"
                          className={`w-[74px] h-[74px] sm:w-[118px] sm:h-[118px] md:w-[132px] md:h-[132px] lg:w-[140px] lg:h-[140px] object-cover rounded-full ring-4 transition-transform duration-300 ${
                            active
                              ? 'scale-[1.03] ring-[#5E6D3B]/30'
                              : 'ring-[#F5EFE6] group-hover:scale-[1.02] group-hover:ring-[#EEF2E6]'
                          }`}
                        />
                      </div>
                      <div className="flex-1 min-w-0 sm:text-center">
                        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#B77431]">
                          {catSmall}
                        </p>
                        <h2 className="font-display text-base sm:text-lg md:text-[19px] font-semibold text-[#1F241D] mt-0.5 group-hover:text-[#5E6D3B] transition-colors">
                          {catTitle}
                        </h2>
                        <p className="font-sans text-xs leading-snug text-[#615B52] mt-1 line-clamp-2">
                          {catDesc}
                        </p>
                      </div>
                    </div>

                    {/* Notched Ticket Stub Footer Strip (pure CSS) */}
                    <div
                      className={`relative px-4 py-2.5 border-t border-dashed flex items-center justify-between text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-[#5E6D3B] border-white/25 text-white'
                          : 'bg-[#FAF4E9]/85 border-[#E6DCCB] text-[#5E6D3B] group-hover:bg-[#EEF2E6]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-2 -top-2 w-4 h-4 rounded-full bg-[#F5EFE6] border-r border-[#E6DCCB]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -right-2 -top-2 w-4 h-4 rounded-full bg-[#F5EFE6] border-l border-[#E6DCCB]"
                      />
                      <span className="mx-auto inline-flex items-center gap-1.5 whitespace-nowrap">
                        {active ? (
                          <>
                            <span>{t('home.pickCityAbove')}</span>
                            <ArrowRight className="w-3.5 h-3.5 -rotate-90 stroke-[2.5]" />
                          </>
                        ) : (
                          <>
                            <span>
                              {selectedCity
                                ? `${t('common.explore')} ${cities.find((c: any) => c.id === selectedCity)?.name || selectedCity}`
                                : t('common.explore')}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 transition-transform group-hover:translate-x-0.5" />
                          </>
                        )}
                      </span>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Quiet Optional Quiz Invite Row (browse-first flow) */}
            <div className="mt-4 sm:mt-5 pt-3.5 border-t border-[#E6DCCB]/85 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-xs sm:text-[13px] font-sans text-[#615B52]">
              <span className="font-medium text-[#1F241D]">
                {selectedCity
                  ? t('home.quizInviteCityLabel', {
                      city: cities.find((c: any) => c.id === selectedCity)?.name || selectedCity,
                      defaultValue: `Quick quiz for ${cities.find((c: any) => c.id === selectedCity)?.name || selectedCity}:`,
                    })
                  : `${t('home.quizInviteLabel', { defaultValue: 'Not sure what to pick?' })} ${t('home.quizInvitePrefix', { defaultValue: 'Take a quick quiz:' })}`}
              </span>
              <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                {CATEGORY_DEFS.map((cat, idx) => {
                  const quizCityId = selectedCity || 'marrakech';
                  const quizHref = lp(`/finder/${toFinderCitySlug(quizCityId)}/${cat.id}?start=quiz`);
                  return (
                    <span key={`quiz-${cat.id}`} className="inline-flex items-center gap-2">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#C8B9A4]">
                          ·
                        </span>
                      )}
                      <a
                        href={quizHref}
                        onMouseEnter={() => {
                          prefetchExplorePage();
                          prefetchCityListingsLazy(quizCityId, cat.id);
                        }}
                        onClick={(e) => {
                          e.preventDefault();
                          prefetchCityListingsLazy(quizCityId, cat.id);
                          goFinder(quizCityId, cat.id, 'quiz');
                        }}
                        className="font-semibold text-[#5E6D3B] hover:text-[#3E4925] underline decoration-[#5E6D3B]/35 underline-offset-4 hover:decoration-[#5E6D3B] transition-colors whitespace-nowrap shrink-0 min-h-[40px] inline-flex items-center cursor-pointer"
                      >
                        {t(`home.categories.${cat.id}.title`)}
                      </a>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 pb-10">
        {/* Playful 3-slot Spin My Morocco reel bar */}
        <SpinMyMoroccoStrip
          selectedCityId={selectedCity}
          onLaunchFinder={(cityId, categoryId, startMode = 'browse') =>
            goFinder(cityId, categoryId, startMode)
          }
        />

        {/* Why Travelers Check Moroccan Mate First — Tactile Olive & Sand Bento Strip with Peeking 3D Clay Camels */}
        <section
          aria-labelledby="home-trust-heading"
          data-testid="home-trust-strip"
          className="pt-8 pb-10 border-t border-[#E6DCCB]"
        >
          <h2
            id="home-trust-heading"
            className="font-display text-lg sm:text-xl font-semibold text-[#1F241D] mb-6"
          >
            {t('home.trustStrip.heading')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-5">
            {/* Card 0: Tactile Ivory Card + Key Camel */}
            <div className="group relative overflow-visible mm-tactile-card p-5 sm:p-6 min-h-[146px] flex flex-col justify-between">
              <div className="pe-24 sm:pe-28">
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#5E6D3B]">
                  {t('home.trustStrip.items.0.kicker')}
                </span>
                <h3 className="font-display text-base sm:text-[17px] font-semibold leading-snug text-[#1F241D] mt-1">
                  {t('home.trustStrip.items.0.title')}
                </h3>
                <p className="font-sans text-[13px] leading-snug text-[#615B52] mt-1.5">
                  {t('home.trustStrip.items.0.body')}
                </p>
              </div>
              <img
                src={camelPoliciesImg}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="pointer-events-none select-none absolute -bottom-2 end-1.5 sm:end-2 w-[92px] sm:w-[104px] h-auto object-contain drop-shadow-[0_10px_18px_rgba(68,52,34,0.18)] transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:-rotate-2 rtl:-scale-x-100"
              />
            </div>

            {/* Card 1: Signature Olive Sage Widget + User's Calculator Camel Sticker */}
            <div className="group relative overflow-visible mm-olive-widget p-5 sm:p-6 min-h-[146px] flex flex-col justify-between">
              <div className="pe-24 sm:pe-28">
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5DFAA]">
                  {t('home.trustStrip.items.1.kicker')}
                </span>
                <h3 className="font-display text-base sm:text-[17px] font-semibold leading-snug text-white mt-1">
                  {t('home.trustStrip.items.1.title')}
                </h3>
                <p className="font-sans text-[13px] leading-snug text-white/90 mt-1.5">
                  {t('home.trustStrip.items.1.body')}
                </p>
              </div>
              <div className="pointer-events-none select-none absolute -bottom-3 end-2 sm:end-3 w-[88px] h-[88px] sm:w-[98px] sm:h-[98px] rounded-full bg-white ring-4 ring-[#F5DFAA]/85 shadow-[0_12px_24px_-6px_rgba(24,32,12,0.38)] overflow-hidden transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:rotate-3">
                <img
                  src={FINANCIAL_CAMEL_IMG}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-top scale-105"
                />
              </div>
            </div>

            {/* Card 2: Signature Warm Sand Callout + Map Camel */}
            <div className="group relative overflow-visible mm-sand-callout p-5 sm:p-6 min-h-[146px] flex flex-col justify-between">
              <div className="pe-24 sm:pe-28">
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A5A1F]">
                  {t('home.trustStrip.items.2.kicker')}
                </span>
                <h3 className="font-display text-base sm:text-[17px] font-semibold leading-snug text-[#1F241D] mt-1">
                  {t('home.trustStrip.items.2.title')}
                </h3>
                <p className="font-sans text-[13px] leading-snug text-[#4C453C] mt-1.5">
                  {t('home.trustStrip.items.2.body')}
                </p>
              </div>
              <img
                src={camelDirectionsImg}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="pointer-events-none select-none absolute -bottom-2 end-1.5 sm:end-2 w-[94px] sm:w-[106px] h-auto object-contain drop-shadow-[0_10px_18px_rgba(96,68,30,0.20)] transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:rotate-2 rtl:-scale-x-100"
              />
            </div>
          </div>
        </section>

        <HomeToolsStrip />

        <HomeBroadsheetSection />

        <div className="pt-8 border-t border-[#E6DCCB] mt-8">
          <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[#615B52] mb-4">
            {t('home.featuredHeading')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="mm-tactile-card p-4 sm:p-5 space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#B77431] block">{t('home.whereToEat')}</span>
              <ul className="space-y-1 text-xs">
                <li><LocalizedLink to="/place/marrakech/food/al-fassia-gueliz" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">Al Fassia Guéliz (Marrakech)</LocalizedLink></li>
                <li><LocalizedLink to="/place/agadir/food/pure-passion-restaurant" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">Pure Passion (Agadir)</LocalizedLink></li>
                <li><LocalizedLink to="/place/essaouira/food/taros" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">Taros (Essaouira)</LocalizedLink></li>
                <li><LocalizedLink to="/place/tangier/food/cafe-hafa" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">Café Hafa (Tangier)</LocalizedLink></li>
              </ul>
            </div>
            <div className="mm-tactile-card p-4 sm:p-5 space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E6D3B] block">{t('home.whereToStay')}</span>
              <ul className="space-y-1 text-xs">
                <li><LocalizedLink to="/place/marrakech/sleep/la-mamounia" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">La Mamounia (Marrakech)</LocalizedLink></li>
                <li><LocalizedLink to="/place/agadir/sleep/riad-villa-blanche" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">Riad Villa Blanche (Agadir)</LocalizedLink></li>
                <li><LocalizedLink to="/place/essaouira/sleep/madada-mogador" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">Madada Mogador (Essaouira)</LocalizedLink></li>
                <li><LocalizedLink to="/place/tangier/sleep/el-minzah-hotel" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">El Minzah Hotel (Tangier)</LocalizedLink></li>
              </ul>
            </div>
            <div className="mm-tactile-card p-4 sm:p-5 space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A6D1F] block">{t('home.localShopping')}</span>
              <ul className="space-y-1 text-xs">
                <li><LocalizedLink to="/place/marrakech/shopping/ensemble-artisanal" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">Ensemble Artisanal (Marrakech)</LocalizedLink></li>
                <li><LocalizedLink to="/place/agadir/shopping/souk-el-had-artisan-complex-gate-9-10" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">Souk El Had Artisans (Agadir)</LocalizedLink></li>
                <li><LocalizedLink to="/place/essaouira/shopping/souk-jdid-antique-market" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">Souk Jdid Antiques (Essaouira)</LocalizedLink></li>
                <li><LocalizedLink to="/place/fes/shopping/art-naji-fes-zellige-ceramics" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">Art Naji Ceramics (Fès)</LocalizedLink></li>
              </ul>
            </div>
            <div className="mm-tactile-card p-4 sm:p-5 space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E6D3B] block">{t('home.thingsToDo')}</span>
              <ul className="space-y-1 text-xs">
                <li><LocalizedLink to="/things/marrakech/bahia-palace" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">Bahia Palace (Marrakech)</LocalizedLink></li>
                <li><LocalizedLink to="/things/agadir/souk-el-had" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">Souk El Had (Agadir)</LocalizedLink></li>
                <li><LocalizedLink to="/things/tangier/caves-of-hercules" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">Caves of Hercules (Tangier)</LocalizedLink></li>
                <li><LocalizedLink to="/things/casablanca/hassan-ii-mosque" className="block py-1 text-[#1F241D] hover:text-[#5E6D3B] font-medium transition-colors">Hassan II Mosque (Casablanca)</LocalizedLink></li>
              </ul>
            </div>
          </div>

          <hr className="border-t border-[#E6DCCB] my-8" />

          <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[#615B52] mb-4">
            {t('home.popularGuidesHeading')}
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {popularGuideItems.map((linkItem) => (
              <LocalizedLink
                key={linkItem.url}
                to={linkItem.url}
                className="mm-btn-sand px-3.5 py-2 rounded-2xl text-xs font-medium whitespace-nowrap"
              >
                {linkItem.title}
              </LocalizedLink>
            ))}
          </div>
        </div>

        <SiteFooter variant="editorial" />
      </div>

      {(favoritesOpen || hasOpenedFavorites) && (
        <Suspense fallback={null}>
          <FavoritesDrawer isOpen={favoritesOpen} onClose={() => setFavoritesOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}
