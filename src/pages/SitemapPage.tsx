import React, { useMemo, useState } from 'react';
import {
  BedDouble,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Compass,
  FileCode2,
  MapPin,
  Search,
  ShoppingBag,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { SEO } from '../components/ui/SEO';
import { LocalizedLink } from '../components/ui/LocalizedLink';
import { BroadsheetHeader } from '../components/blog/BroadsheetHeader';
import { SiteFooter } from '../components/layout/SiteFooter';
import { useLangPath } from '../utils/localeRouting';
import { SITEMAP_PAGE_I18N } from '../data/sitemapI18n';
import { buildSitemapPageSeo } from '../data/seo/seoEngine';
import { localizeCityName } from '../data/placeUiI18n';
import { CATEGORY_LABELS_I18N } from '../data/seo/i18nSeo';
import { cityMap } from '../data/cities';
import { getAllPlacePages, getPlaceIndex, type PlaceUrlCategory } from '../listings/placeRoutes';
import { getAllActivities } from '../things-to-do';
import { getAllBlogArticles, getLocalizedArticleContent } from '../data/blog';
import { CITY_SEARCH_INTENTS, getSearchIntent, doesListingMatchIntent } from '../data/seo/searchIntents';
import { hasListingTranslations, localizeListing } from '../listings/translations';

type SitemapFilter = 'all' | 'guides' | 'food' | 'sleep' | 'shopping' | 'things' | 'blog';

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
  guides: SitemapGuideItem[];
  food: SitemapPlaceItem[];
  sleep: SitemapPlaceItem[];
  shopping: SitemapPlaceItem[];
  things: SitemapPlaceItem[];
  totalCount: number;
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

export default function SitemapPage() {
  const { lang } = useLangPath();
  const copy = SITEMAP_PAGE_I18N[lang];
  const seo = useMemo(() => buildSitemapPageSeo(lang), [lang]);
  const catLabels = CATEGORY_LABELS_I18N[lang];

  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<SitemapFilter>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [collapsedCities, setCollapsedCities] = useState<Record<string, boolean>>({});

  const blogArticles = useMemo(() => {
    return getAllBlogArticles().map((article) => {
      const loc = getLocalizedArticleContent(article, lang);
      return {
        slug: article.slug,
        title: loc.title,
        cityLabel: loc.kickerCityLabel,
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
        group = {
          cityKey: key,
          cityLabel: localizeCityName(key, baseName, lang),
          region: cityMap[key]?.region || '',
          guides: [],
          food: [],
          sleep: [],
          shopping: [],
          things: [],
          totalCount: 0,
        };
        map.set(key, group);
      }
      return group;
    };

    let totalPlaces = 0;
    let totalMenus = 0;
    let totalExperiences = 0;

    // 1. Places & Menus
    for (const { city, category, slug, listing } of getAllPlacePages()) {
      if (isExcludedCommodity(slug)) continue;
      const group = ensureCity(city);
      const isTranslated = hasListingTranslations(listing.id);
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

    // 2. Things To Do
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

    // 3. Browse pages & Search intents per city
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

  const showCoreCard =
    (activeFilter === 'all' || activeFilter === 'blog') &&
    (!normalizedQuery ||
      [
        copy.links.home,
        copy.links.nearMe,
        copy.links.blog,
        copy.links.about,
        copy.links.contact,
        copy.links.privacy,
        copy.links.terms,
        ...filteredBlogArticles.map((b) => b.title),
      ].some((s) => s.toLowerCase().includes(normalizedQuery)));

  const filteredCities = useMemo(() => {
    if (activeFilter === 'blog') return [];
    return cityGroups
      .filter((g) => selectedCity === 'all' || g.cityKey === selectedCity)
      .map((g) => {
        const cityNameMatch = matchesText(g.cityLabel) || matchesText(g.cityKey);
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

  const toggleCity = (cityKey: string) => {
    setCollapsedCities((prev) => ({ ...prev, [cityKey]: !prev[cityKey] }));
  };

  const setAllExpanded = (expanded: boolean) => {
    const next: Record<string, boolean> = {};
    for (const c of cityGroups) {
      next[c.cityKey] = !expanded;
    }
    setCollapsedCities(next);
  };

  const resetFilters = () => {
    setQuery('');
    setActiveFilter('all');
    setSelectedCity('all');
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

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 pt-8 sm:pt-10 pb-12">
        {/* Hero Header */}
        <section className="pb-8 border-b border-[#EADBCE]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-[#C85A32]">
                {copy.kicker}
              </p>
              <h1 className="mt-2 font-display font-medium text-[32px] sm:text-[42px] md:text-[46px] leading-[1.08] tracking-tight text-[#29231F] text-balance">
                {copy.title}
              </h1>
              <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#625950] max-w-2xl">
                {copy.subtitle}
              </p>
            </div>

            <a
              href="/sitemap.xml"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#EADBCE] bg-[#FFFDF9] hover:border-[#C9A84C] text-[#29231F] text-xs font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              <FileCode2 className="w-4 h-4 text-[#C85A32]" aria-hidden="true" />
              <span>{copy.xmlLinkLabel}</span>
            </a>
          </div>

          {/* Stats Strip */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { label: copy.stats.cities, value: totals.cities },
              { label: copy.stats.places, value: totals.places },
              { label: copy.stats.menus, value: totals.menus },
              { label: copy.stats.experiences, value: totals.experiences },
              { label: copy.stats.articles, value: totals.articles },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#EADBCE] bg-[#FFFDF9] px-4 py-3"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#71685F]">
                  {stat.label}
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-[#29231F] tabular-nums">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Filter & Search Bar */}
        <section
          aria-label="Directory filters"
          className="mt-7 rounded-[20px] border border-[#E9D8C8] bg-[#FFFDF9] p-4 sm:p-5 shadow-[0_6px_24px_rgba(80,55,35,0.05)] space-y-3.5"
        >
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
                className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-[#EADBCE] bg-[#FAF7F2]/60 text-sm text-[#29231F] placeholder:text-[#8E8377] focus:outline-none focus:border-[#C9A84C]"
              />
            </div>

            <select
              aria-label={copy.allCitiesLabel}
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-[#EADBCE] bg-[#FAF7F2]/60 text-sm font-medium text-[#29231F] focus:outline-none focus:border-[#C9A84C]"
            >
              <option value="all">{copy.allCitiesLabel}</option>
              {cityGroups.map((city) => (
                <option key={city.cityKey} value={city.cityKey}>
                  {city.cityLabel} ({city.totalCount})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#29231F] text-white'
                        : 'bg-[#FAF7F2] text-[#625950] border border-[#EADBCE] hover:border-[#C9A84C]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {filteredCities.length > 0 && (
              <div className="flex items-center gap-3 text-xs">
                <span className="text-[#71685F]">
                  {copy.showingCities(filteredCities.length, cityGroups.length)}
                </span>
                <button
                  type="button"
                  onClick={() => setAllExpanded(true)}
                  className="font-semibold text-[#C85A32] hover:underline cursor-pointer"
                >
                  {copy.expandAll}
                </button>
                <span className="text-[#D6CEBE]">·</span>
                <button
                  type="button"
                  onClick={() => setAllExpanded(false)}
                  className="font-semibold text-[#625950] hover:underline cursor-pointer"
                >
                  {copy.collapseAll}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Section 1: Core Pages & Travel Journal */}
        {showCoreCard && (
          <section aria-labelledby="sitemap-core-heading" className="mt-8">
            <div className="mb-4">
              <h2 id="sitemap-core-heading" className="font-display text-2xl font-semibold text-[#29231F]">
                {copy.sections.coreTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#71685F] mt-0.5">{copy.sections.coreSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-4 rounded-2xl border border-[#EADBCE] bg-[#FFFDF9] p-5">
                <div className="flex items-center gap-2 pb-3 border-b border-[#EADBCE]/70">
                  <Compass className="w-4 h-4 text-[#C85A32]" aria-hidden="true" />
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#29231F]">
                    Moroccan Mate
                  </h3>
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  {[
                    { label: copy.links.home, to: '/' },
                    { label: copy.links.nearMe, to: '/eat/marrakech/near-me' },
                    { label: copy.links.blog, to: '/blog' },
                    { label: copy.links.about, to: '/about' },
                    { label: copy.links.contact, to: '/contact' },
                    { label: copy.links.privacy, to: '/privacy' },
                    { label: copy.links.terms, to: '/terms' },
                  ]
                    .filter((item) => matchesText(item.label) || matchesText(item.to))
                    .map((item) => (
                      <li key={item.to}>
                        <LocalizedLink
                          to={item.to}
                          className="text-[#29231F] hover:text-[#C85A32] hover:underline underline-offset-4 font-medium transition-colors"
                        >
                          {item.label}
                        </LocalizedLink>
                      </li>
                    ))}
                </ul>
              </div>

              <div className="lg:col-span-8 rounded-2xl border border-[#EADBCE] bg-[#FFFDF9] p-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EADBCE]/70">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#C9A84C]" aria-hidden="true" />
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#29231F]">
                      {copy.sections.blogTitle}
                    </h3>
                  </div>
                  <span className="text-xs text-[#71685F] tabular-nums">{filteredBlogArticles.length}</span>
                </div>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {filteredBlogArticles.map((article) => (
                    <LocalizedLink
                      key={article.slug}
                      to={article.url}
                      className="group flex flex-col py-1"
                    >
                      <span className="text-sm font-medium text-[#29231F] group-hover:text-[#C85A32] group-hover:underline underline-offset-4 leading-snug">
                        {article.title}
                      </span>
                      <span className="text-[11px] text-[#71685F] mt-0.5">{article.cityLabel}</span>
                    </LocalizedLink>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Section 2: Destinations by City */}
        {filteredCities.length > 0 ? (
          <section aria-labelledby="sitemap-cities-heading" className="mt-10 space-y-5">
            <div>
              <h2 id="sitemap-cities-heading" className="font-display text-2xl font-semibold text-[#29231F]">
                {copy.sections.citiesTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#71685F] mt-0.5">{copy.sections.citiesSubtitle}</p>
            </div>

            <div className="space-y-4">
              {filteredCities.map((city) => {
                const isCollapsed = Boolean(collapsedCities[city.cityKey]);
                const hasLocalizedPack =
                  city.food.some((f) => f.isTranslated) || city.sleep.some((s) => s.isTranslated);

                return (
                  <article
                    key={city.cityKey}
                    id={`city-${city.cityKey}`}
                    className="rounded-2xl border border-[#EADBCE] bg-[#FFFDF9] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleCity(city.cityKey)}
                      aria-expanded={!isCollapsed}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 bg-[#FAF7F2]/70 hover:bg-[#FAF3E0]/50 border-b border-[#EADBCE]/70 text-start cursor-pointer transition-colors"
                    >
                      <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                        <MapPin className="w-4 h-4 text-[#C85A32] shrink-0" aria-hidden="true" />
                        <h3 className="font-display text-xl font-semibold text-[#29231F]">
                          {city.cityLabel}
                        </h3>
                        {city.region && (
                          <span className="text-xs text-[#71685F] hidden sm:inline">
                            · {city.region}
                          </span>
                        )}
                        {hasLocalizedPack && (
                          <span className="px-2 py-0.5 rounded-md bg-[#FAF3E0] border border-[#C9A84C]/35 text-[10px] font-bold uppercase tracking-wider text-[#8A6D1F]">
                            {copy.links.translatedBadge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs font-semibold text-[#71685F] tabular-nums">
                          {city.visibleCount}
                        </span>
                        {isCollapsed ? (
                          <ChevronDown className="w-4 h-4 text-[#71685F]" aria-hidden="true" />
                        ) : (
                          <ChevronUp className="w-4 h-4 text-[#71685F]" aria-hidden="true" />
                        )}
                      </div>
                    </button>

                    {!isCollapsed && (
                      <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {city.guides.length > 0 && (
                          <div>
                            <h4 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C85A32] pb-2 border-b border-[#EADBCE]/60">
                              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{copy.sections.browseAndIntents}</span>
                            </h4>
                            <ul className="mt-2.5 space-y-1.5 text-sm">
                              {city.guides.map((g) => (
                                <li key={g.url}>
                                  <LocalizedLink
                                    to={g.url}
                                    className="text-[#29231F] hover:text-[#C85A32] hover:underline underline-offset-4 leading-snug block py-0.5"
                                  >
                                    {g.label}
                                  </LocalizedLink>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {city.food.length > 0 && (
                          <div>
                            <h4 className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C85A32] pb-2 border-b border-[#EADBCE]/60">
                              <span className="inline-flex items-center gap-1.5">
                                <Utensils className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{copy.sections.foodAndMenus}</span>
                              </span>
                              <span className="text-[#71685F] tabular-nums">{city.food.length}</span>
                            </h4>
                            <ul className="mt-2.5 space-y-1.5 text-sm">
                              {city.food.map((place) => (
                                <li key={place.id} className="flex items-baseline justify-between gap-2 py-0.5">
                                  <LocalizedLink
                                    to={place.url}
                                    className="text-[#29231F] hover:text-[#C85A32] hover:underline underline-offset-4 leading-snug min-w-0 truncate"
                                    title={place.neighborhood ? `${place.name} (${place.neighborhood})` : place.name}
                                  >
                                    {place.name}
                                  </LocalizedLink>
                                  {place.menuUrl && (
                                    <LocalizedLink
                                      to={place.menuUrl}
                                      className="shrink-0 px-1.5 py-0.5 rounded bg-[#FAF3E0] hover:bg-[#C9A84C]/25 text-[10px] font-bold text-[#8A6D1F] transition-colors"
                                    >
                                      {copy.links.menuBadge}
                                    </LocalizedLink>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {city.sleep.length > 0 && (
                          <div>
                            <h4 className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C85A32] pb-2 border-b border-[#EADBCE]/60">
                              <span className="inline-flex items-center gap-1.5">
                                <BedDouble className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{copy.sections.staysAndMenus}</span>
                              </span>
                              <span className="text-[#71685F] tabular-nums">{city.sleep.length}</span>
                            </h4>
                            <ul className="mt-2.5 space-y-1.5 text-sm">
                              {city.sleep.map((place) => (
                                <li key={place.id} className="flex items-baseline justify-between gap-2 py-0.5">
                                  <LocalizedLink
                                    to={place.url}
                                    className="text-[#29231F] hover:text-[#C85A32] hover:underline underline-offset-4 leading-snug min-w-0 truncate"
                                    title={place.neighborhood ? `${place.name} (${place.neighborhood})` : place.name}
                                  >
                                    {place.name}
                                  </LocalizedLink>
                                  {place.menuUrl && (
                                    <LocalizedLink
                                      to={place.menuUrl}
                                      className="shrink-0 px-1.5 py-0.5 rounded bg-[#FAF3E0] hover:bg-[#C9A84C]/25 text-[10px] font-bold text-[#8A6D1F] transition-colors"
                                    >
                                      {copy.links.menuBadge}
                                    </LocalizedLink>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {city.shopping.length > 0 && (
                          <div>
                            <h4 className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C85A32] pb-2 border-b border-[#EADBCE]/60">
                              <span className="inline-flex items-center gap-1.5">
                                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{copy.sections.shopping}</span>
                              </span>
                              <span className="text-[#71685F] tabular-nums">{city.shopping.length}</span>
                            </h4>
                            <ul className="mt-2.5 space-y-1.5 text-sm">
                              {city.shopping.map((place) => (
                                <li key={place.id} className="py-0.5">
                                  <LocalizedLink
                                    to={place.url}
                                    className="text-[#29231F] hover:text-[#C85A32] hover:underline underline-offset-4 leading-snug block truncate"
                                  >
                                    {place.name}
                                  </LocalizedLink>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {city.things.length > 0 && (
                          <div>
                            <h4 className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C85A32] pb-2 border-b border-[#EADBCE]/60">
                              <span className="inline-flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{copy.sections.thingsToDo}</span>
                              </span>
                              <span className="text-[#71685F] tabular-nums">{city.things.length}</span>
                            </h4>
                            <ul className="mt-2.5 space-y-1.5 text-sm">
                              {city.things.map((act) => (
                                <li key={act.id} className="py-0.5">
                                  <LocalizedLink
                                    to={act.url}
                                    className="text-[#29231F] hover:text-[#C85A32] hover:underline underline-offset-4 leading-snug block truncate"
                                  >
                                    {act.name}
                                  </LocalizedLink>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        ) : (
          !showCoreCard && (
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
          )
        )}

        <SiteFooter variant="editorial" />
      </main>
    </div>
  );
}
