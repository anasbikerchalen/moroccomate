import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  FileCode2,
  Search,
  X,
} from 'lucide-react';
import { SEO } from '../components/ui/SEO';
import { LocalizedLink } from '../components/ui/LocalizedLink';
import { BroadsheetHeader } from '../components/blog/BroadsheetHeader';
import { SiteFooter } from '../components/layout/SiteFooter';
import { BLOG_IMAGE_MAP } from '../components/blog/blogImageMap';
import { useLangPath } from '../utils/localeRouting';
import { SITEMAP_PAGE_I18N } from '../data/sitemapI18n';
import { buildSitemapPageSeo } from '../data/seo/seoEngine';
import { localizeCityName } from '../data/placeUiI18n';
import { CATEGORY_LABELS_I18N } from '../data/seo/i18nSeo';
import { cityMap } from '../data/cities';
import { getAllPlacePages, getPlaceIndex, type PlaceUrlCategory } from '../listings/placeRoutes';
import { getAllActivities } from '../things-to-do';
import { getAllBlogArticles, getLocalizedArticleContent, type BlogImageKey } from '../data/blog';
import { CITY_SEARCH_INTENTS, getSearchIntent, doesListingMatchIntent } from '../data/seo/searchIntents';
import { hasListingTranslations, localizeListing } from '../listings/translations';

type SitemapFilter = 'all' | 'guides' | 'food' | 'sleep' | 'shopping' | 'things' | 'blog';
type CityPanelTab = 'guides' | 'food' | 'sleep' | 'shopping' | 'things';

interface SitemapPlaceItem {
  id: string;
  name: string;
  neighborhood?: string;
  url: string;
  menuUrl?: string;
  isTranslated: boolean;
}

interface SitemapGuideItem {
  label: string;
  url: string;
}

interface SitemapCityGroup {
  cityKey: string;
  cityLabel: string;
  region: string;
  lat?: number;
  lon?: number;
  guides: SitemapGuideItem[];
  food: SitemapPlaceItem[];
  sleep: SitemapPlaceItem[];
  shopping: SitemapPlaceItem[];
  things: SitemapPlaceItem[];
  totalCount: number;
  hasLocalizedPack: boolean;
}

const COMMODITY_TOKENS = ['dominos', 'kfc-', 'mcdonald', 'burger-king', 'pizza-hut', 'bim-', 'decathlon-'];

function isExcludedCommodity(slug: string): boolean {
  const lower = slug.toLowerCase();
  return COMMODITY_TOKENS.some((token) => lower.includes(token));
}

function rawCityLabel(cityKey: string): string {
  const key = cityKey.toLowerCase();
  if (cityMap[key]?.name) return cityMap[key].name;
  return key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ');
}

function hasPlaceMenu(listing: any): boolean {
  const menuData = listing?.ui?.menu || listing?.menu;
  return Boolean(
    menuData &&
      ((Array.isArray(menuData.sections) && menuData.sections.length > 0) ||
        (Array.isArray(menuData.menuPhotos) && menuData.menuPhotos.length > 0) ||
        (Array.isArray(menuData.scannedMenuPhotos) && menuData.scannedMenuPhotos.length > 0))
  );
}

const FEATURED_CITY_ORDER = [
  'agadir',
  'marrakech',
  'casablanca',
  'fes',
  'tangier',
  'essaouira',
  'chefchaouen',
  'rabat',
  'ouarzazate',
  'merzouga',
];

const CITY_VISUAL_MAP: Record<string, { src: string; alt: string }> = {
  agadir: {
    src: '/images/blog/agadir-bay-dining.webp',
    alt: 'Agadir Atlantic bay promenade and coastal terrace',
  },
  marrakech: {
    src: '/images/blog/marrakech-courtyard.webp',
    alt: 'Marrakech courtyard architecture and palm garden',
  },
  fes: {
    src: '/images/blog/fes-craft.webp',
    alt: 'Fes medina traditional craft and zellij architecture',
  },
  essaouira: {
    src: '/images/blog/essaouira-ramparts.webp',
    alt: 'Essaouira historic oceanfront ramparts',
  },
  chefchaouen: {
    src: '/images/blog/chefchaouen-blue.webp',
    alt: 'Chefchaouen blue-washed medina alleyway',
  },
  merzouga: {
    src: '/images/blog/sahara-dunes.webp',
    alt: 'Merzouga Erg Chebbi desert dunes',
  },
  zagora: {
    src: '/images/blog/sahara-dunes.webp',
    alt: 'Draa Valley desert dunes near Zagora',
  },
  ouarzazate: {
    src: '/images/blog/riad-courtyard.webp',
    alt: 'Southern Moroccan earthen riad courtyard',
  },
};

function formatCoordinate(lat?: number, lon?: number): string {
  if (typeof lat !== 'number' || typeof lon !== 'number') return 'MOROCCO';
  const latDir = lat >= 0 ? 'N' : 'S';
  const lonDir = lon >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(2)}° ${latDir} · ${Math.abs(lon).toFixed(2)}° ${lonDir}`;
}

const INITIAL_CITY_ITEMS = 24;
const INITIAL_ARTICLES = 6;
const SEARCH_CITY_PREVIEW = 9;

export default function SitemapPage() {
  const { lang } = useLangPath();
  const copy = SITEMAP_PAGE_I18N[lang];
  const seo = useMemo(() => buildSitemapPageSeo(lang), [lang]);
  const catLabels = CATEGORY_LABELS_I18N[lang];

  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<SitemapFilter>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [cityTab, setCityTab] = useState<CityPanelTab>('food');
  const [cityItemLimit, setCityItemLimit] = useState<number>(INITIAL_CITY_ITEMS);
  const [showAllArticles, setShowAllArticles] = useState<boolean>(false);

  const blogArticles = useMemo(() => {
    return getAllBlogArticles().map((article) => {
      const loc = getLocalizedArticleContent(article, lang);
      const imgAsset = BLOG_IMAGE_MAP[article.heroImageKey as BlogImageKey];
      return {
        slug: article.slug,
        title: loc.title,
        cityLabel: loc.kickerCityLabel,
        readTime: article.readTimeMinutes,
        imageSrc: imgAsset?.src || '/images/blog/riad-courtyard.webp',
        imageAlt: imgAsset?.defaultAlt || loc.title,
        url: `/blog/${article.slug}`,
      };
    });
  }, [lang]);

  const { cityGroups, totals } = useMemo(() => {
    const map = new Map<string, SitemapCityGroup>();
    const ensureCity = (cityKey: string): SitemapCityGroup => {
      const key = cityKey.toLowerCase();
      let group = map.get(key);
      if (!group) {
        const baseName = rawCityLabel(key);
        const cityMeta = cityMap[key];
        group = {
          cityKey: key,
          cityLabel: localizeCityName(key, baseName, lang),
          region: cityMeta?.region || '',
          lat: cityMeta?.lat,
          lon: cityMeta?.lon,
          guides: [],
          food: [],
          sleep: [],
          shopping: [],
          things: [],
          totalCount: 0,
          hasLocalizedPack: false,
        };
        map.set(key, group);
      }
      return group;
    };

    let totalPlaces = 0;
    let totalMenus = 0;
    let totalExperiences = 0;

    for (const { city, category, slug, listing } of getAllPlacePages()) {
      if (isExcludedCommodity(slug)) continue;
      const group = ensureCity(city);
      const isTranslated = hasListingTranslations(listing.id);
      if (isTranslated) group.hasLocalizedPack = true;
      const localized = isTranslated ? localizeListing(listing, lang) : listing;
      const name = String(localized.ui?.name || localized.name || localized.title || slug);
      const menuAvailable = (category === 'food' || category === 'sleep') && hasPlaceMenu(listing);
      const item: SitemapPlaceItem = {
        id: String(listing.id || slug),
        name,
        neighborhood: localized.neighborhood || listing.neighborhood,
        url: `/place/${city}/${category}/${slug}`,
        ...(menuAvailable ? { menuUrl: `/place/${city}/${category}/${slug}/menu` } : {}),
        isTranslated,
      };
      group[category].push(item);
      totalPlaces++;
      if (menuAvailable) totalMenus++;
    }

    for (const act of getAllActivities()) {
      const slug = act.slug;
      const cityKey = String(act.city || '').toLowerCase();
      if (!slug || !cityKey) continue;
      const group = ensureCity(cityKey);
      group.things.push({
        id: String(act.id || slug),
        name: String(act.name || slug),
        neighborhood: act.neighborhood,
        url: `/things/${cityKey}/${slug}`,
        isTranslated: false,
      });
      totalExperiences++;
    }

    for (const group of map.values()) {
      const cKey = group.cityKey;
      const browseCategories: Array<{ key: 'food' | 'sleep' | 'shopping' | 'things-to-do'; count: number }> = [
        { key: 'food', count: group.food.length },
        { key: 'sleep', count: group.sleep.length },
        { key: 'shopping', count: group.shopping.length },
        { key: 'things-to-do', count: group.things.length },
      ];
      for (const seg of browseCategories) {
        if (seg.count >= 3) {
          group.guides.push({
            label: `${copy.links.browseCityPrefix} ${catLabels[seg.key]} (${seg.count})`,
            url: `/finder/${cKey}/${seg.key}`,
          });
        }
      }
      if (group.food.length > 0) {
        group.guides.push({
          label: `${catLabels.food} — ${copy.links.nearMePrefix}`,
          url: `/eat/${cKey}/near-me`,
        });
      }
      if (group.sleep.length > 0) {
        group.guides.push({
          label: `${catLabels.sleep} — ${copy.links.nearMePrefix}`,
          url: `/stay/${cKey}/near-me`,
        });
      }
      const intentCats = CITY_SEARCH_INTENTS[cKey];
      if (intentCats) {
        for (const [cat, slugs] of Object.entries(intentCats)) {
          const normCat = cat === 'sleep' || cat === 'stay' ? 'sleep' : cat === 'food' || cat === 'eat' ? 'food' : 'shopping';
          let index: ReturnType<typeof getPlaceIndex> | null = null;
          try {
            index = getPlaceIndex(cKey, normCat as PlaceUrlCategory);
          } catch {
            index = null;
          }
          for (const intentSlug of slugs) {
            const enIntent = getSearchIntent(cat, intentSlug, 'en');
            const locIntent = getSearchIntent(cat, intentSlug, lang);
            if (!enIntent || !locIntent || !index) continue;
            let matches = 0;
            for (const l of index.bySlug.values()) {
              if (doesListingMatchIntent(l, enIntent)) {
                matches++;
                if (matches >= 3) break;
              }
            }
            if (matches >= 3) {
              group.guides.push({
                label: locIntent.headerTitle(group.cityLabel) || locIntent.label,
                url: `/finder/${cKey}/${cat}/${intentSlug}`,
              });
            }
          }
        }
      }

      group.food.sort((a, b) => a.name.localeCompare(b.name));
      group.sleep.sort((a, b) => a.name.localeCompare(b.name));
      group.shopping.sort((a, b) => a.name.localeCompare(b.name));
      group.things.sort((a, b) => a.name.localeCompare(b.name));
      group.totalCount =
        group.guides.length +
        group.food.length +
        group.sleep.length +
        group.shopping.length +
        group.things.length;
    }

    const sortedGroups = Array.from(map.values())
      .filter((g) => g.totalCount > 0)
      .sort((a, b) => {
        const ai = FEATURED_CITY_ORDER.indexOf(a.cityKey);
        const bi = FEATURED_CITY_ORDER.indexOf(b.cityKey);
        if (ai !== -1 && bi !== -1) return ai - bi;
        if (ai !== -1) return -1;
        if (bi !== -1) return 1;
        return a.cityLabel.localeCompare(b.cityLabel);
      });

    return {
      cityGroups: sortedGroups,
      totals: {
        cities: sortedGroups.length,
        places: totalPlaces,
        menus: totalMenus,
        experiences: totalExperiences,
        articles: blogArticles.length,
      },
    };
  }, [lang, copy.links.browseCityPrefix, copy.links.nearMePrefix, catLabels, blogArticles.length]);

  const normalizedQuery = query.trim().toLowerCase();

  const matchesText = (text?: string) =>
    !normalizedQuery || String(text || '').toLowerCase().includes(normalizedQuery);

  const filteredBlogArticles = useMemo(() => {
    if (activeFilter !== 'all' && activeFilter !== 'blog') return [];
    return blogArticles.filter((a) => matchesText(a.title) || matchesText(a.cityLabel) || matchesText(a.url));
  }, [blogArticles, activeFilter, normalizedQuery]);

  const coreLinks = useMemo(
    () =>
      [
        { label: copy.links.home, to: '/' },
        { label: 'Move Around Morocco', to: '/move-around' },
        { label: 'Move Around Marrakech', to: '/move-around/marrakech' },
        { label: copy.links.nearMe, to: '/eat/marrakech/near-me' },
        { label: copy.links.blog, to: '/blog' },
        { label: copy.links.about, to: '/about' },
        { label: copy.links.contact, to: '/contact' },
        { label: copy.links.privacy, to: '/privacy' },
        { label: copy.links.terms, to: '/terms' },
      ].filter((item) => matchesText(item.label) || matchesText(item.to)),
    [copy.links, normalizedQuery]
  );

  const showCoreSection =
    (activeFilter === 'all' || activeFilter === 'blog') &&
    selectedCity === 'all' &&
    (!normalizedQuery || coreLinks.length > 0 || filteredBlogArticles.length > 0);

  const filteredCities = useMemo(() => {
    if (activeFilter === 'blog') return [];
    return cityGroups
      .filter((g) => selectedCity === 'all' || g.cityKey === selectedCity)
      .map((g) => {
        const cityNameMatch = matchesText(g.cityLabel) || matchesText(g.cityKey) || matchesText(g.region);
        const filterPlaces = (items: SitemapPlaceItem[]) =>
          cityNameMatch
            ? items
            : items.filter((it) => matchesText(it.name) || matchesText(it.neighborhood) || matchesText(it.url));
        const filterGuides = (items: SitemapGuideItem[]) =>
          cityNameMatch ? items : items.filter((it) => matchesText(it.label) || matchesText(it.url));

        const guides = activeFilter === 'all' || activeFilter === 'guides' ? filterGuides(g.guides) : [];
        const food = activeFilter === 'all' || activeFilter === 'food' ? filterPlaces(g.food) : [];
        const sleep = activeFilter === 'all' || activeFilter === 'sleep' ? filterPlaces(g.sleep) : [];
        const shopping = activeFilter === 'all' || activeFilter === 'shopping' ? filterPlaces(g.shopping) : [];
        const things = activeFilter === 'all' || activeFilter === 'things' ? filterPlaces(g.things) : [];

        return {
          ...g,
          guides,
          food,
          sleep,
          shopping,
          things,
          visibleCount: guides.length + food.length + sleep.length + shopping.length + things.length,
        };
      })
      .filter((g) => g.visibleCount > 0);
  }, [cityGroups, selectedCity, activeFilter, normalizedQuery]);

  const activeCityData = useMemo(
    () => (selectedCity !== 'all' ? filteredCities.find((c) => c.cityKey === selectedCity) || null : null),
    [filteredCities, selectedCity]
  );

  // Keep active city tab valid whenever city or section filter changes
  useEffect(() => {
    if (!activeCityData) return;
    if (activeFilter !== 'all' && activeFilter !== 'blog') {
      setCityTab(activeFilter as CityPanelTab);
      setCityItemLimit(INITIAL_CITY_ITEMS);
      return;
    }
    const order: CityPanelTab[] = ['food', 'sleep', 'guides', 'shopping', 'things'];
    if (activeCityData[cityTab].length === 0) {
      const firstAvailable = order.find((k) => activeCityData[k].length > 0) || 'guides';
      setCityTab(firstAvailable);
    }
    setCityItemLimit(INITIAL_CITY_ITEMS);
  }, [selectedCity, activeFilter, activeCityData?.cityKey]);

  const openCityDirectory = (cityKey: string, initialTab?: CityPanelTab) => {
    setSelectedCity(cityKey);
    if (initialTab) setCityTab(initialTab);
    setCityItemLimit(INITIAL_CITY_ITEMS);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 180, behavior: 'smooth' });
    }
  };

  const resetFilters = () => {
    setQuery('');
    setActiveFilter('all');
    setSelectedCity('all');
    setCityItemLimit(INITIAL_CITY_ITEMS);
  };

  const filterTabs: Array<{ id: SitemapFilter; label: string }> = [
    { id: 'all', label: copy.filters.all },
    { id: 'guides', label: copy.filters.guides },
    { id: 'food', label: copy.filters.food },
    { id: 'sleep', label: copy.filters.sleep },
    { id: 'shopping', label: copy.filters.shopping },
    { id: 'things', label: copy.filters.things },
    { id: 'blog', label: copy.filters.blog },
  ];

  const isSearchingAcrossAll = selectedCity === 'all' && normalizedQuery.length > 0;
  const visibleArticles =
    showAllArticles || activeFilter === 'blog' || normalizedQuery.length > 0
      ? filteredBlogArticles
      : filteredBlogArticles.slice(0, INITIAL_ARTICLES);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#29231F] font-sans">
      <SEO
        title={seo.title}
        description={seo.description}
        canonical={seo.canonical}
        image={seo.image}
        schemaType={seo.schemaType}
        schemaData={seo.schemaData}
        breadcrumbs={seo.breadcrumbs}
      />

      <BroadsheetHeader active="none" />

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 pt-8 sm:pt-12 pb-14">
        {/* Editorial Hero Header */}
        <section>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C85A32]">
                {copy.kicker}
              </p>
              <h1 className="mt-2 font-display font-medium text-[34px] sm:text-[44px] md:text-[50px] leading-[1.06] tracking-tight text-[#29231F] text-balance">
                {copy.title}
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#625950] max-w-2xl">
                {copy.subtitle}
              </p>
            </div>

            <a
              href="/sitemap.xml"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#EADBCE] bg-[#FFFDF9] hover:border-[#29231F] text-[#29231F] text-xs font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              <FileCode2 className="w-4 h-4 text-[#C85A32]" aria-hidden="true" />
              <span>{copy.xmlLinkLabel}</span>
            </a>
          </div>

          {/* Hairline Ledger Metrics Strip — Zero pill/card clutter */}
          <dl className="mt-8 py-4 border-y border-[#EADBCE] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-4">
            {[
              { label: copy.stats.cities, value: totals.cities },
              { label: copy.stats.places, value: totals.places },
              { label: copy.stats.menus, value: totals.menus },
              { label: copy.stats.experiences, value: totals.experiences },
              { label: copy.stats.articles, value: totals.articles },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className={`px-2 sm:px-4 ${
                  idx > 0 ? 'lg:border-s lg:border-[#EADBCE]' : 'ps-0'
                }`}
              >
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#71685F]">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-2xl sm:text-3xl font-medium text-[#29231F] tabular-nums">
                  {stat.value.toLocaleString()}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Clean Filter & Search Toolbar */}
        <section aria-label="Directory filters" className="mt-7 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#71685F] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className="w-full ps-10 pe-9 py-2.5 rounded-lg border border-[#EADBCE] bg-[#FFFDF9] text-sm text-[#29231F] placeholder:text-[#8E8377] focus:outline-none focus:border-[#29231F] transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={copy.resetFilters}
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-[#71685F] hover:text-[#29231F] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <select
              aria-label={copy.allCitiesLabel}
              value={selectedCity}
              onChange={(e) => {
                setSelectedCity(e.target.value);
                setCityItemLimit(INITIAL_CITY_ITEMS);
              }}
              className="px-3.5 py-2.5 rounded-lg border border-[#EADBCE] bg-[#FFFDF9] text-sm font-medium text-[#29231F] focus:outline-none focus:border-[#29231F] transition-colors"
            >
              <option value="all">{copy.allCitiesLabel}</option>
              {cityGroups.map((city) => (
                <option key={city.cityKey} value={city.cityKey}>
                  {city.cityLabel} ({city.totalCount})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EADBCE]/80">
            <div className="flex flex-wrap items-center gap-1.5">
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#29231F] text-[#FAF7F2]'
                        : 'text-[#625950] hover:text-[#29231F] hover:bg-[#EFE7DA]/70'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeFilter !== 'blog' && (
              <span className="text-xs text-[#71685F] tabular-nums">
                {copy.showingCities(filteredCities.length, cityGroups.length)}
              </span>
            )}
          </div>
        </section>

        {/* MODE A: Focused Single-City Directory Panel (when a city is chosen) */}
        {activeCityData && (
          <section aria-labelledby="focused-city-heading" className="mt-8 space-y-6">
            <button
              type="button"
              onClick={() => setSelectedCity('all')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#C85A32] hover:text-[#29231F] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
              <span>{copy.backToAtlas}</span>
            </button>

            <div className="rounded-2xl border border-[#EADBCE] bg-[#FFFDF9] overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12">
                {CITY_VISUAL_MAP[activeCityData.cityKey] ? (
                  <div className="md:col-span-4 aspect-[16/10] md:aspect-auto md:min-h-[210px] bg-[#EFE7DA] overflow-hidden">
                    <img
                      src={CITY_VISUAL_MAP[activeCityData.cityKey].src}
                      alt={CITY_VISUAL_MAP[activeCityData.cityKey].alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="md:col-span-4 min-h-[160px] bg-[#F4ECE0] p-6 flex flex-col justify-between border-b md:border-b-0 md:border-e border-[#EADBCE]">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#71685F] tabular-nums">
                      {formatCoordinate(activeCityData.lat, activeCityData.lon)}
                    </span>
                    <span className="font-display text-3xl text-[#29231F]/80">
                      {activeCityData.cityLabel}
                    </span>
                  </div>
                )}

                <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-[#71685F]">
                      {activeCityData.region && <span>{activeCityData.region}</span>}
                      {activeCityData.region && activeCityData.hasLocalizedPack && <span>·</span>}
                      {activeCityData.hasLocalizedPack && (
                        <span className="font-semibold text-[#8A6D1F]">{copy.links.translatedBadge}</span>
                      )}
                      <span>·</span>
                      <span className="tabular-nums">{activeCityData.visibleCount}</span>
                    </div>

                    <h2
                      id="focused-city-heading"
                      className="mt-1.5 font-display text-3xl sm:text-4xl font-medium text-[#29231F]"
                    >
                      {activeCityData.cityLabel}
                    </h2>
                  </div>

                  {/* Direct Finder Category Links */}
                  <div className="flex flex-wrap gap-x-5 gap-y-2 pt-4 border-t border-[#EADBCE]/80 text-xs font-semibold">
                    {activeCityData.food.length >= 3 && (
                      <LocalizedLink
                        to={`/finder/${activeCityData.cityKey}/food`}
                        className="text-[#29231F] hover:text-[#C85A32] hover:underline underline-offset-4"
                      >
                        {catLabels.food} ({activeCityData.food.length})
                      </LocalizedLink>
                    )}
                    {activeCityData.sleep.length >= 3 && (
                      <LocalizedLink
                        to={`/finder/${activeCityData.cityKey}/sleep`}
                        className="text-[#29231F] hover:text-[#C85A32] hover:underline underline-offset-4"
                      >
                        {catLabels.sleep} ({activeCityData.sleep.length})
                      </LocalizedLink>
                    )}
                    {activeCityData.shopping.length >= 3 && (
                      <LocalizedLink
                        to={`/finder/${activeCityData.cityKey}/shopping`}
                        className="text-[#29231F] hover:text-[#C85A32] hover:underline underline-offset-4"
                      >
                        {catLabels.shopping} ({activeCityData.shopping.length})
                      </LocalizedLink>
                    )}
                    {activeCityData.things.length >= 3 && (
                      <LocalizedLink
                        to={`/finder/${activeCityData.cityKey}/things-to-do`}
                        className="text-[#29231F] hover:text-[#C85A32] hover:underline underline-offset-4"
                      >
                        {catLabels['things-to-do']} ({activeCityData.things.length})
                      </LocalizedLink>
                    )}
                  </div>
                </div>
              </div>

              {/* Single-City Sub-Navigation Tabs */}
              <div className="px-6 py-3 bg-[#FAF7F2]/80 border-t border-[#EADBCE] flex flex-wrap gap-2">
                {(
                  [
                    { id: 'food' as CityPanelTab, label: copy.sections.foodAndMenus, count: activeCityData.food.length },
                    { id: 'sleep' as CityPanelTab, label: copy.sections.staysAndMenus, count: activeCityData.sleep.length },
                    { id: 'guides' as CityPanelTab, label: copy.sections.browseAndIntents, count: activeCityData.guides.length },
                    { id: 'shopping' as CityPanelTab, label: copy.sections.shopping, count: activeCityData.shopping.length },
                    { id: 'things' as CityPanelTab, label: copy.sections.thingsToDo, count: activeCityData.things.length },
                  ] as const
                )
                  .filter((t) => t.count > 0)
                  .map((t) => {
                    const active = cityTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setCityTab(t.id);
                          setCityItemLimit(INITIAL_CITY_ITEMS);
                        }}
                        className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#29231F] text-[#FAF7F2]'
                            : 'text-[#625950] hover:text-[#29231F] hover:bg-[#EFE7DA]'
                        }`}
                      >
                        <span>{t.label}</span>
                        <span className="ms-1.5 opacity-75 tabular-nums">{t.count}</span>
                      </button>
                    );
                  })}
              </div>

              {/* Tab Content: Clean 2/3-Column Directory Cards */}
              <div className="p-6 sm:p-8 border-t border-[#EADBCE]">
                {cityTab === 'guides' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {activeCityData.guides.map((g) => (
                      <LocalizedLink
                        key={g.url}
                        to={g.url}
                        className="group p-4 rounded-xl border border-[#EADBCE]/90 bg-[#FAF7F2]/50 hover:border-[#29231F] transition-colors flex items-center justify-between gap-3"
                      >
                        <span className="text-sm font-medium text-[#29231F] group-hover:text-[#C85A32]">
                          {g.label}
                        </span>
                        <ChevronRight
                          className="w-4 h-4 text-[#71685F] shrink-0 rtl:rotate-180 group-hover:text-[#C85A32]"
                          aria-hidden="true"
                        />
                      </LocalizedLink>
                    ))}
                  </div>
                ) : (
                  (() => {
                    const list = activeCityData[cityTab];
                    const sliced = list.slice(0, cityItemLimit);
                    const remaining = list.length - sliced.length;
                    return (
                      <div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                          {sliced.map((place) => (
                            <div
                              key={place.id}
                              className="pb-3 border-b border-[#EADBCE]/70 flex items-baseline justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <LocalizedLink
                                  to={place.url}
                                  className="text-sm font-medium text-[#29231F] hover:text-[#C85A32] hover:underline underline-offset-4 block truncate"
                                  title={place.name}
                                >
                                  {place.name}
                                </LocalizedLink>
                                {place.neighborhood && (
                                  <p className="text-xs text-[#71685F] mt-0.5 truncate">
                                    {place.neighborhood}
                                  </p>
                                )}
                              </div>
                              {place.menuUrl && (
                                <LocalizedLink
                                  to={place.menuUrl}
                                  className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-[#C85A32] hover:underline underline-offset-4"
                                >
                                  {copy.links.menuBadge}
                                </LocalizedLink>
                              )}
                            </div>
                          ))}
                        </div>

                        {remaining > 0 && (
                          <div className="mt-6 pt-2">
                            <button
                              type="button"
                              onClick={() => setCityItemLimit((n) => n + INITIAL_CITY_ITEMS)}
                              className="px-4 py-2 rounded-lg border border-[#EADBCE] bg-[#FAF7F2] hover:border-[#29231F] text-xs font-semibold text-[#29231F] transition-colors cursor-pointer"
                            >
                              {copy.showMore(remaining)}
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })()
                )}
              </div>
            </div>
          </section>
        )}

        {/* MODE B: Active Cross-City Search Results */}
        {!activeCityData && isSearchingAcrossAll && filteredCities.length > 0 && (
          <section aria-labelledby="search-results-heading" className="mt-8 space-y-6">
            <h2 id="search-results-heading" className="font-display text-2xl font-medium text-[#29231F]">
              {copy.searchResultsTitle}
            </h2>

            <div className="space-y-5">
              {filteredCities.map((city) => {
                const combinedPlaces = [
                  ...city.food,
                  ...city.sleep,
                  ...city.shopping,
                  ...city.things,
                ];
                const previewPlaces = combinedPlaces.slice(0, SEARCH_CITY_PREVIEW);
                const extraCount = combinedPlaces.length - previewPlaces.length;

                return (
                  <article
                    key={city.cityKey}
                    className="rounded-2xl border border-[#EADBCE] bg-[#FFFDF9] p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-[#EADBCE]/80">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <h3 className="font-display text-xl font-medium text-[#29231F]">
                          {city.cityLabel}
                        </h3>
                        {city.region && (
                          <span className="text-xs text-[#71685F]">· {city.region}</span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => openCityDirectory(city.cityKey)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C85A32] hover:underline underline-offset-4 cursor-pointer"
                      >
                        <span>{copy.exploreCity}</span>
                        <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                      </button>
                    </div>

                    {city.guides.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs">
                        {city.guides.slice(0, 4).map((g) => (
                          <LocalizedLink
                            key={g.url}
                            to={g.url}
                            className="font-semibold text-[#173042] hover:text-[#C85A32] hover:underline underline-offset-4"
                          >
                            {g.label}
                          </LocalizedLink>
                        ))}
                      </div>
                    )}

                    {previewPlaces.length > 0 && (
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3">
                        {previewPlaces.map((place) => (
                          <div
                            key={place.id}
                            className="pb-2 border-b border-[#EADBCE]/60 flex items-baseline justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <LocalizedLink
                                to={place.url}
                                className="text-sm font-medium text-[#29231F] hover:text-[#C85A32] hover:underline underline-offset-4 block truncate"
                              >
                                {place.name}
                              </LocalizedLink>
                              {place.neighborhood && (
                                <span className="text-xs text-[#71685F] block truncate">
                                  {place.neighborhood}
                                </span>
                              )}
                            </div>
                            {place.menuUrl && (
                              <LocalizedLink
                                to={place.menuUrl}
                                className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-[#C85A32] hover:underline"
                              >
                                {copy.links.menuBadge}
                              </LocalizedLink>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {extraCount > 0 && (
                      <button
                        type="button"
                        onClick={() => openCityDirectory(city.cityKey)}
                        className="mt-4 text-xs font-semibold text-[#625950] hover:text-[#29231F] underline underline-offset-4 cursor-pointer"
                      >
                        {copy.showMore(extraCount)}
                      </button>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* MODE C: Visual Destination Atlas Grid (Default View — NO raw URL dumps) */}
        {!activeCityData && !isSearchingAcrossAll && filteredCities.length > 0 && (
          <section aria-labelledby="sitemap-cities-heading" className="mt-8">
            <div className="mb-6">
              <h2 id="sitemap-cities-heading" className="font-display text-2xl sm:text-3xl font-medium text-[#29231F]">
                {copy.sections.citiesTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#625950] mt-1">{copy.sections.citiesSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCities.map((city, idx) => {
                const visual = CITY_VISUAL_MAP[city.cityKey];
                const indexNum = String(idx + 1).padStart(2, '0');
                const categoryEntries = (
                  [
                    {
                      tab: 'food',
                      label: catLabels.food,
                      count: city.food.length,
                      finderUrl: city.food.length >= 3 ? `/finder/${city.cityKey}/food` : `/eat/${city.cityKey}/near-me`,
                    },
                    {
                      tab: 'sleep',
                      label: catLabels.sleep,
                      count: city.sleep.length,
                      finderUrl: city.sleep.length >= 3 ? `/finder/${city.cityKey}/sleep` : `/stay/${city.cityKey}/near-me`,
                    },
                    {
                      tab: 'shopping',
                      label: catLabels.shopping,
                      count: city.shopping.length,
                      finderUrl: `/finder/${city.cityKey}/shopping`,
                    },
                    {
                      tab: 'things',
                      label: catLabels['things-to-do'],
                      count: city.things.length,
                      finderUrl: `/finder/${city.cityKey}/things-to-do`,
                    },
                  ] satisfies Array<{
                    tab: CityPanelTab;
                    label: string;
                    count: number;
                    finderUrl: string;
                  }>
                ).filter((entry) => entry.count > 0);

                return (
                  <article
                    key={city.cityKey}
                    id={`city-${city.cityKey}`}
                    className="group rounded-2xl border border-[#EADBCE] bg-[#FFFDF9] overflow-hidden flex flex-col hover:border-[#C9A84C] transition-colors"
                  >
                    {visual ? (
                      <div className="relative aspect-[16/10] bg-[#EFE7DA] overflow-hidden">
                        <img
                          src={visual.src}
                          alt={visual.alt}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/10] bg-[#F4ECE0] p-5 flex flex-col justify-between border-b border-[#EADBCE]/80">
                        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#71685F] tabular-nums">
                          <span>{indexNum}</span>
                          <span>{formatCoordinate(city.lat, city.lon)}</span>
                        </div>
                        <p className="font-display text-3xl font-medium text-[#29231F]/80">
                          {city.cityLabel}
                        </p>
                      </div>
                    )}

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-display text-2xl font-medium text-[#29231F]">
                            {city.cityLabel}
                          </h3>
                          <span className="text-xs text-[#71685F] tabular-nums">
                            {city.visibleCount}
                          </span>
                        </div>

                        <p className="mt-1 text-xs text-[#71685F]">
                          {city.region || 'Morocco'}
                          {city.hasLocalizedPack && (
                            <span className="text-[#8A6D1F] font-semibold"> · {copy.links.translatedBadge}</span>
                          )}
                        </p>

                        {/* Compact Direct Category Links (No massive URL lists) */}
                        <div className="mt-4 pt-3 border-t border-[#EADBCE]/70 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                          {categoryEntries.map((entry) =>
                            entry.count >= 3 ? (
                              <LocalizedLink
                                key={entry.tab}
                                to={entry.finderUrl}
                                className="flex items-baseline justify-between text-[#29231F] hover:text-[#C85A32] transition-colors"
                              >
                                <span className="truncate font-medium">{entry.label}</span>
                                <span className="ms-1 text-[#71685F] tabular-nums">{entry.count}</span>
                              </LocalizedLink>
                            ) : (
                              <button
                                key={entry.tab}
                                type="button"
                                onClick={() => openCityDirectory(city.cityKey, entry.tab)}
                                className="flex items-baseline justify-between text-[#29231F] hover:text-[#C85A32] transition-colors text-start cursor-pointer"
                              >
                                <span className="truncate font-medium">{entry.label}</span>
                                <span className="ms-1 text-[#71685F] tabular-nums">{entry.count}</span>
                              </button>
                            )
                          )}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#EADBCE]/70 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => openCityDirectory(city.cityKey)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C85A32] hover:text-[#29231F] transition-colors cursor-pointer"
                        >
                          <span>{copy.exploreCity}</span>
                          <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                        </button>

                        {city.guides.length > 0 && (
                          <button
                            type="button"
                            onClick={() => openCityDirectory(city.cityKey, 'guides')}
                            className="text-xs text-[#71685F] hover:text-[#29231F] tabular-nums cursor-pointer"
                          >
                            {city.guides.length} {copy.filters.guides}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Section 2: Core Pages & Travel Journal */}
        {showCoreSection && (
          <section aria-labelledby="sitemap-core-heading" className="mt-14 pt-10 border-t border-[#EADBCE]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h2 id="sitemap-core-heading" className="font-display text-2xl sm:text-3xl font-medium text-[#29231F]">
                  {copy.sections.coreTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#625950] mt-1">{copy.sections.coreSubtitle}</p>
              </div>
              <LocalizedLink
                to="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C85A32] hover:text-[#29231F] transition-colors"
              >
                <span>{copy.readJournal}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
              </LocalizedLink>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Institutional Core Pages */}
              <div className="lg:col-span-4 rounded-2xl border border-[#EADBCE] bg-[#FFFDF9] p-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#71685F] pb-3 border-b border-[#EADBCE]/80">
                  Moroccan Mate
                </h3>
                <ul className="mt-3 divide-y divide-[#EADBCE]/60 text-sm">
                  {coreLinks.map((item) => (
                    <li key={item.to}>
                      <LocalizedLink
                        to={item.to}
                        className="py-2.5 flex items-center justify-between text-[#29231F] hover:text-[#C85A32] font-medium transition-colors"
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#8E8377] rtl:rotate-180" aria-hidden="true" />
                      </LocalizedLink>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual Editorial Journal Grid */}
              <div className="lg:col-span-8">
                <div className="flex items-baseline justify-between pb-3 border-b border-[#EADBCE]/80 mb-4">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#71685F]">
                    {copy.sections.blogTitle}
                  </h3>
                  <span className="text-xs text-[#71685F] tabular-nums">{filteredBlogArticles.length}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {visibleArticles.map((article) => (
                    <LocalizedLink
                      key={article.slug}
                      to={article.url}
                      className="group rounded-xl border border-[#EADBCE] bg-[#FFFDF9] hover:border-[#C9A84C] overflow-hidden flex items-stretch transition-colors"
                    >
                      <div className="w-24 sm:w-28 shrink-0 bg-[#EFE7DA] overflow-hidden">
                        <img
                          src={article.imageSrc}
                          alt={article.imageAlt}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-3.5 min-w-0 flex flex-col justify-center">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C85A32]">
                          {article.cityLabel}
                        </p>
                        <h4 className="mt-1 text-sm font-medium text-[#29231F] group-hover:text-[#C85A32] leading-snug line-clamp-2">
                          {article.title}
                        </h4>
                      </div>
                    </LocalizedLink>
                  ))}
                </div>

                {filteredBlogArticles.length > INITIAL_ARTICLES &&
                  activeFilter !== 'blog' &&
                  normalizedQuery.length === 0 && (
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => setShowAllArticles((prev) => !prev)}
                        className="px-4 py-2 rounded-lg border border-[#EADBCE] bg-[#FFFDF9] hover:border-[#29231F] text-xs font-semibold text-[#29231F] transition-colors cursor-pointer"
                      >
                        {showAllArticles
                          ? copy.showFewerArticles
                          : copy.showAllArticles(filteredBlogArticles.length)}
                      </button>
                    </div>
                  )}
              </div>
            </div>
          </section>
        )}

        {/* Empty State */}
        {filteredCities.length === 0 && !showCoreSection && (
          <div className="mt-8 rounded-2xl border border-[#EADBCE] bg-[#FFFDF9] p-10 text-center">
            <p className="text-sm text-[#625950]">{copy.emptyState}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 px-4 py-2 rounded-lg bg-[#29231F] text-white text-xs font-semibold hover:bg-[#C85A32] transition-colors cursor-pointer"
            >
              {copy.resetFilters}
            </button>
          </div>
        )}

        <SiteFooter variant="editorial" />
      </main>
    </div>
  );
}
