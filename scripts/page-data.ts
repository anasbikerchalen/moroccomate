/**
 * =========================================================================
 * SHARED SEO PAGE DATA — used by generate-sitemap.ts and prerender-places.ts
 * =========================================================================
 * Collects title / description / image / structured data for EVERY
 * indexable page across all 5 languages, using the unified seoEngine.
 * No content is generated here — real listing data only.
 */
import {
  getAllPlacePages,
  getBrowseCities,
  getPlaceIndex,
  PLACE_CATEGORY_LABEL,
  type PlaceUrlCategory,
} from '../src/listings/placeRoutes';
import { getAllActivities } from '../src/things-to-do';
import { getListingRating, isListingHiddenOrUnverified } from '../src/listings/utils';
import { cityMap } from '../src/data/cities';
import { getStayOwnerAnswer, getStayPriceMad } from '../src/engine/stayAdapter';
import { CITY_SEARCH_INTENTS, getSearchIntent, doesListingMatchIntent } from '../src/data/seo/searchIntents';
import { SUPPORTED_LANGS, localizePath, type AppLanguage } from '../src/utils/localeRouting';
import { CATEGORY_LABELS_I18N, type BrowseSegment } from '../src/data/seo/i18nSeo';
import {
  BASE_URL,
  DEFAULT_OG_IMAGE,
  buildBlogArticleSeo,
  buildBlogIndexSeo,
  buildBrowseSeo,
  buildDishFinderSeo,
  buildHomeSeo,
  buildMenuSeo,
  buildMoveAroundSeo,
  buildMoveAroundRouteSeo,
  buildPlaceSeo,
  buildSearchIntentSeo,
  buildThingsSeo,
  buildTrustPageSeo,
  buildSitemapPageSeo,
  buildToolsHubSeo,
  buildToolPageSeo,
  extractListingReviewsData,
  formatMenuLastUpdated,
  hasSubstantialListingMenu,
  smartTrim,
  type BreadcrumbItem,
  type FaqItem,
  type TrustPageKey,
} from '../src/data/seo/seoEngine';
import { searchDishSpots } from '../src/data/dishes/dishSearchEngine';
import { TOOL_DEFINITIONS, TOOLS_HUB_META, TOOLS_HUB_LAST_UPDATED } from '../src/data/tools/toolsCatalog';
import {
  CASH_VS_CARD_ROWS,
  HAGGLE_CATEGORIES,
  TIPPING_SCENARIOS,
} from '../src/data/tools/toolsData';
import { TOOLS_UI_I18N } from '../src/data/tools/toolsUiI18n';
import {
  STAY_COMPARE_I18N,
  STAY_COMPARE_LAST_UPDATED,
} from '../src/data/stayCompare/stayCompareI18n';
import {
  COMPARE_CRITERIA_MAP,
  DEFAULT_CRITERIA_IDS,
} from '../src/data/stayCompare/stayCompareCatalog';
import {
  trimIntentSnippet,
  scoreListingForIntent,
  buildIntentIntroAndFaqs,
  buildCategoryGuideContent,
} from '../src/data/seo/intentGuideHelpers';
import { getAllBlogArticles, getLocalizedArticleContent, type ArticleBlock } from '../src/data/blog';
import { resolveBlogPublicImagePath } from '../src/data/blog/imagePaths';
import { resolveBlogPlace } from '../src/data/blog/placeResolver';
import { getEatPriceMetrics } from '../src/utils/eatPrice';
import {
  getAvailableCitiesWithTransport,
  getIndexableRoutesForCity,
  shortPlaceName,
  UPCOMING_MOROCCO_CITIES,
  type MoveAroundRouteRichContent,
} from '../src/move-around';
import { INTERCITY_ROUTES, PETIT_VS_GRAND_TAXI } from '../src/move-around/intercityData';
import { getWalkingDistancePlaces, formatNearbyTravelLabel } from '../src/engine/proximityEngine';
import {
  getLocalizedSectionTitle,
  getLocalizedSectionDescription,
  getDishDisplayName,
  getDishSecondaryText,
} from '../src/data/menuTranslations';
import {
  hasListingTranslations,
  localizeListing,
} from '../src/listings/translations';

export { BASE_URL, DEFAULT_OG_IMAGE };

export interface IndexablePage {
  path: string;          // URL path, no trailing slash
  basePath: string;      // Canonical unprefixed base path (e.g. "/", "/finder/marrakech/food")
  lang: AppLanguage;     // Language code for this page
  hasLocalizedRoutes?: boolean; // Whether 5-lang localized versions exist in sitemap/prerender
  availableLangs?: AppLanguage[]; // Exact languages that have real prerendered HTML for this route
  noIndex?: boolean;     // When true, pre-render with <meta name="robots" content="noindex, follow"> and exclude from sitemap.xml
  priority: number;
  lastUpdated?: string;  // Real YYYY-MM-DD content date when known
  title: string;         // Final <= 60 char title ready for <title>
  description: string;   // Final <= 155 char description
  image: string;         // Absolute image URL for social previews
  jsonLd: Record<string, any> | null;
  breadcrumbs?: BreadcrumbItem[];
  faq?: FaqItem[];
  h1: string;            // Main heading for the prerendered fallback content
  images?: Array<{
    loc: string;
    title?: string;
    caption?: string;
  }>;
  meta?: {
    city?: string;
    category?: string;
    neighborhood?: string;
    price?: number;
    priceRangeText?: string;
    rating?: number;
    reviewCount?: number;
    address?: string;
    amenities?: string[];
    cuisines?: string[];
    bestDishes?: string[];
    pros?: string[];
    cons?: string[];
    worries?: Array<{ title: string; tag?: string; description: string }>;
    customStory?: string;
    neighborhoodOverview?: string;
    locationSummary?: string;
    hiddenFeesNotice?: string;
    roomTypes?: Array<{ name: string; view?: string; priceMad?: number; beds?: string; size?: string }>;
    reviewHighlights?: Array<{ audience: string; text: string }>;
    practicalDetails?: Array<{ label: string; value: string }>;
    productCategories?: string[];
    navSteps?: string[];
    tip?: string;
    openingHours?: string;
    seasonalHoursNote?: string;
    specialties?: string[];
    lifestyle?: string;
    fullDescription?: string;
    editorialGuide?: Array<{ heading: string; body: string }>;
    knowBeforeYouGo?: string[];
    nearbyDistances?: Array<{ name: string; travelLabel: string; distanceText?: string }>;
    sampleReviews?: Array<{ author: string; rating: number; text: string }>;
    durationMinutes?: number;
    highlights?: string[];
    includedServices?: string[];
    excludedServices?: string[];
    requirements?: string[];
    citySlug?: string;
    hasMenu?: boolean;
    menuUrl?: string;
    placeUrl?: string;
    branchNote?: string;
    quickFacts?: Array<{ label: string; value: string }>;
    culturalSchedule?: Array<{
      day: string;
      time: string;
      event: string;
      price?: string;
      language?: string;
      note?: string;
    }>;
    menuSections?: Array<{
      title: string;
      description?: string;
      items: Array<{ name: string; description?: string; price: number; isEstimated?: boolean }>;
    }>;
    menuPhotos?: Array<{
      url: string;
      alt: string;
      title?: string;
      caption?: string;
      width?: number;
      height?: number;
    }>;
    matchedPlaces?: Array<{
      name: string;
      url: string;
      rating?: number;
      reviewCount?: number;
      price?: number;
      priceRangeText?: string;
      isFree?: boolean;
      neighborhood?: string;
      summary?: string;
      pros?: string[];
      matchedTraits?: string[];
    }>;
    intentIntro?: string;
    relatedLinks?: Array<{ label: string; url: string; kind: 'intent' | 'blog' }>;
    lastUpdatedDisplay?: string;
    trustPageKey?: TrustPageKey;
    moveAroundRoute?: MoveAroundRouteRichContent;
    moveAroundHub?: {
      isCity: boolean;
      cityName?: string;
      citySlug?: string;
      petitTaxiNotes?: string;
      rideAppsList?: string[];
      rideAppsNote?: string;
      publicTransitNotes?: string;
      hubs?: Array<{ name: string; type: string; info?: string }>;
      generalGuides?: Array<{ stepNumber: number; title: string; description: string }>;
      generalAdvices?: Array<{ title: string; message: string }>;
      hubRoutes?: Array<{ label: string; path: string; distanceText: string }>;
      popularRoutes?: Array<{ label: string; path: string; distanceText: string }>;
      neighborhoodRoutes?: Array<{ label: string; path: string; distanceText: string }>;
      upcomingCities?: Array<{ cityName: string; transitHighlight: string }>;
      liveCities?: Array<{ cityName: string; path: string; routeCount: number }>;
      intercityRoutes?: Array<{
        from: string;
        to: string;
        modeLabel: string;
        duration: string;
        priceMad: string;
        stations: string;
      }>;
      petitVsGrandTaxi?: { petit: string[]; grand: string[] };
    };
    blogIndexArticles?: Array<{
      slug: string;
      title: string;
      deck: string;
      cityLabel: string;
      publishedAt: string;
      readTimeMinutes: number;
      url: string;
    }>;
    blogArticle?: {
      authorName: string;
      authorRole: string;
      publishedAt: string;
      readTimeMinutes: number;
      kickerCityLabel: string;
      heroImageUrl: string;
      heroCaption: string;
      blocks: ArticleBlock[];
    };
    menuSummary?: {
      dishCount: number;
      sectionCount: number;
      minPrice?: number;
      maxPrice?: number;
    };
    homepageGuides?: Array<{
      title: string;
      deck: string;
      cityLabel: string;
      readTimeMinutes: number;
      publishedAt: string;
      url: string;
    }>;
    homepageCities?: Array<{
      cityKey: string;
      cityLabel: string;
      links: Array<{ label: string; url: string }>;
    }>;
    sitemapData?: {
      guides: Array<{ title: string; cityLabel: string; url: string }>;
      cities: Array<{
        cityKey: string;
        cityLabel: string;
        foodUrl?: string;
        foodCount: number;
        sleepUrl?: string;
        sleepCount: number;
        thingsUrl?: string;
        thingsCount: number;
        shoppingUrl?: string;
        shoppingCount: number;
      }>;
    };
    toolsHub?: {
      summary: string;
      tools: Array<{ title: string; kicker: string; summary: string; url: string }>;
    };
    compareStaysHub?: {
      subtitle: string;
      sampleColumns: [string, string];
      sampleRows: Array<{ label: string; left: string; right: string }>;
      guideCards: Array<{ kicker: string; title: string; body: string }>;
      sampleCaption: string;
      sampleNote: string;
      guideHeading: string;
    };
    travelTool?: {
      kicker: string;
      summary: string;
      relatedLinks: Array<{ label: string; url: string }>;
      referenceTables?: Array<{
        title: string;
        headers: string[];
        rows: string[][];
      }>;
    };
    dishFinder?: {
      isHub: boolean;
      intro: string;
      benchmark: {
        totalVenues: number;
        exactPricedVenues: number;
        lowestMad: number | null;
        averageMad: number | null;
        linkedWebsiteVenues: number;
      };
      spots: Array<{
        name: string;
        neighborhood: string;
        headlinePriceText: string;
        address: string;
        timingNote?: string;
        googleMapsUrl: string | null;
        placeUrl: string | null;
        menuUrl: string | null;
        items: Array<{ label: string; priceText: string }>;
      }>;
    };
  };
}

/** Human-readable token formatter for snake_case / kebab-case listing attributes */
function formatToken(raw: unknown): string {
  const s = String(raw || '').trim();
  if (!s) return '';
  if (s.includes(' ')) return s;
  return s
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatTokenList(arr: unknown): string {
  if (!Array.isArray(arr) || arr.length === 0) return '';
  return arr.map(formatToken).filter(Boolean).join(', ');
}

/** Pretty city label with graceful fallback for every data city id */
function cityLabel(city: string): string {
  const key = String(city || '').toLowerCase();
  if (key === 'taroudant_tafraoute') return 'Taroudant & Tafraoute';
  if (cityMap[key]?.name) return cityMap[key].name;
  return key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ');
}

/** Exclude only confirmed duplicate slug that 301-redirects in vercel.json */
function isExcludedCommoditySlug(_category: string, slug: string): boolean {
  return slug.toLowerCase() === 'kam-kam-dunes-2';
}

/** True when a listing is explicitly flagged unverified or temporarily hidden (kept live with noindex, follow) */
function isUnverifiedListing(listing: any): boolean {
  return isListingHiddenOrUnverified(listing);
}

/** Builds a safe internal URL that only uses a non-EN prefix when that target HTML exists */
function safeListingUrl(basePath: string, lang: AppLanguage, hasLocalizedHtml: boolean): string {
  return hasLocalizedHtml && lang !== 'en' ? localizePath(basePath, lang) : basePath;
}

/** Eat / Sleep / Shopping place pages + /menu pages across all 5 languages */
export function collectPlacePages(): IndexablePage[] {
  const pages: IndexablePage[] = [];
  for (const { city, category, slug, listing } of getAllPlacePages()) {
    // Exclude global fast food, commodity supermarkets & duplicate entries from indexable sitemap
    if (isExcludedCommoditySlug(category, slug)) continue;

    const label = cityLabel(city);
    const isSleep = category === 'sleep';
    const isEat = category === 'food';
    const eatMetrics = isEat ? getEatPriceMetrics(listing) : null;
    const price = isSleep
      ? getStayPriceMad(listing, city)
      : isEat
        ? (eatMetrics?.avgPersonMad ?? 0)
        : Number(listing.pricePerPerson ?? listing.filter?.pricePerPerson ?? 0);
    const rating = getListingRating(listing);
    const basePlacePath = `/place/${city}/${category}/${slug}`;
    const menuData = isEat || isSleep ? (listing.ui?.menu || listing.menu) : undefined;
    const totalMenuDishCount =
      menuData && Array.isArray(menuData.sections)
        ? menuData.sections.reduce(
            (sum: number, sec: any) => sum + (Array.isArray(sec?.items) ? sec.items.length : 0),
            0
          )
        : 0;
    const hasMenu = (isEat || isSleep) && hasSubstantialListingMenu(listing);
    const rawMenuPhotos = (isEat || isSleep) && menuData
      ? (Array.isArray(menuData.menuPhotos) && menuData.menuPhotos.length > 0
          ? menuData.menuPhotos
          : Array.isArray(menuData.scannedMenuPhotos)
            ? menuData.scannedMenuPhotos.map((url: string, idx: number) => ({
                url,
                alt: `${listing.ui?.name || listing.name || 'Restaurant'} menu page ${idx + 1}`,
                title: `${listing.ui?.name || listing.name || 'Restaurant'} Menu Page ${idx + 1}`,
                caption: `Menu page ${idx + 1}`,
              }))
            : [])
      : [];
    const normalizedMenuPhotos = rawMenuPhotos.map((p: any) => ({
      url: String(p.url),
      alt: String(p.alt || ''),
      title: p.title ? String(p.title) : undefined,
      caption: p.caption ? String(p.caption) : undefined,
      width: typeof p.width === 'number' ? p.width : undefined,
      height: typeof p.height === 'number' ? p.height : undefined,
    }));
    const sitemapImages = normalizedMenuPhotos.map((p: any) => ({
      loc: p.url.startsWith('http') ? p.url : `${BASE_URL}${p.url.startsWith('/') ? '' : '/'}${p.url}`,
      title: p.title,
      caption: p.caption || p.alt,
    }));
    const openingHoursStr =
      (listing.ui?.openTime || listing.openTime) && (listing.ui?.closeTime || listing.closeTime)
        ? `${listing.ui?.openTime || listing.openTime} – ${listing.ui?.closeTime || listing.closeTime}`
        : undefined;

    const rawNearby = isEat || isSleep ? getWalkingDistancePlaces(listing) : [];
    const rawReviewsList = extractListingReviewsData(listing)?.reviews || [];
    const sampleReviews = Array.isArray(rawReviewsList)
      ? rawReviewsList
          .filter((r: any) => r?.text && String(r.text).trim().length >= 30)
          .slice(0, 5)
          .map((r: any) => ({
            author: String(r.author || 'Traveler'),
            rating: Number(r.rating || 5),
            text: String(r.text).trim(),
          }))
      : undefined;

    const isFullyTranslated = hasListingTranslations(listing.id);
    const langsForListing = isFullyTranslated ? SUPPORTED_LANGS : (['en'] as const);

    for (const lang of langsForListing) {
      const localizedListing = localizeListing(listing, lang);
      const localizedNearby = isEat || isSleep ? getWalkingDistancePlaces(localizedListing) : rawNearby;
      const nearbyDistances =
        localizedNearby.length > 0
          ? localizedNearby.slice(0, 6).map((p) => ({
              name: p.name,
              travelLabel: formatNearbyTravelLabel(p, lang),
              distanceText: typeof p.distance_km === 'number' ? `${p.distance_km} km` : undefined,
            }))
          : undefined;
      const seasonalHoursNote: string | undefined =
        localizedListing.ui?.seasonalHoursNote || localizedListing.seasonalHoursNote;
      const rawEditorial =
        localizedListing.ui?.editorialGuide || localizedListing.editorialGuide;
      const editorialGuide: Array<{ heading: string; body: string }> | undefined = Array.isArray(
        rawEditorial
      )
        ? rawEditorial.map((part: any) => ({
            heading: String(part?.heading || part?.title || ''),
            body: String(part?.body || ''),
          }))
        : undefined;
      const knowBeforeYouGo: string[] | undefined = Array.isArray(
        localizedListing.ui?.knowBeforeYouGo || localizedListing.knowBeforeYouGo
      )
        ? (localizedListing.ui?.knowBeforeYouGo || localizedListing.knowBeforeYouGo)
        : undefined;
      const localizedOwnerAnswer = isSleep
        ? getStayOwnerAnswer(localizedListing, lang)
        : undefined;

      const seo = buildPlaceSeo({
        listing: localizedListing,
        category,
        cityKey: city,
        cityLabel: label,
        slug,
        lang,
        ownerAnswer: localizedOwnerAnswer,
      });

      // Keep localized titles distinct when a very long English name leaves no localized words
      let resolvedPlaceTitle = seo.title;
      const alreadyLocalizedTitle =
        /[éèêëàâäöüßñç\u0600-\u06FF]/i.test(resolvedPlaceTitle) ||
        /\b(carte|prix|avis|carta|precios|reseñas|guía|menü|preise|bewertungen|guide|منيو|تقييمات|دليل|hôtels|hoteles|hafen|riad|séjour|estancia|aufenthalt|فندق|إقامة)\b/i.test(
          resolvedPlaceTitle
        );
      if (lang !== 'en' && resolvedPlaceTitle.length >= 46 && !resolvedPlaceTitle.includes('(') && !alreadyLocalizedTitle) {
        const langTag =
          lang === 'fr' ? 'Avis' : lang === 'es' ? 'Guía' : lang === 'de' ? 'Guide' : 'دليل';
        if (!resolvedPlaceTitle.toLowerCase().includes(langTag.toLowerCase())) {
          const shortBase = smartTrim(resolvedPlaceTitle, Math.max(20, 60 - langTag.length - 3));
          resolvedPlaceTitle = `${shortBase} (${langTag})`;
        }
      }

      const catLabel = CATEGORY_LABELS_I18N[lang]?.[category] || PLACE_CATEGORY_LABEL[category];
      const localizedMenuData = isEat || isSleep ? (localizedListing.ui?.menu || localizedListing.menu) : undefined;
      const fullMenuSections = hasMenu
        ? ((localizedMenuData?.sections || menuData?.sections) || []).map((sec: any) => ({
            title: getLocalizedSectionTitle(sec, lang),
            description: getLocalizedSectionDescription(sec, lang),
            items: (sec.items || []).map((it: any) => ({
              name: getDishDisplayName(it, lang),
              description: getDishSecondaryText(it, lang),
              price: Number(it.price || 0),
              ...(it.isEstimated ? { isEstimated: true } : {}),
            })),
          }))
        : undefined;
      const menuPrices = (fullMenuSections || [])
        .flatMap((sec: any) => sec.items || [])
        .map((it: any) => Number(it.price || 0))
        .filter((p: number) => Number.isFinite(p) && p > 0);
      const menuSummary = hasMenu
        ? {
            dishCount: totalMenuDishCount,
            sectionCount: (fullMenuSections || []).length,
            minPrice: menuPrices.length > 0 ? Math.min(...menuPrices) : undefined,
            maxPrice: menuPrices.length > 0 ? Math.max(...menuPrices) : undefined,
          }
        : undefined;

      const unverified = isUnverifiedListing(listing);

      pages.push({
        path: localizePath(basePlacePath, lang),
        basePath: basePlacePath,
        lang,
        hasLocalizedRoutes: isFullyTranslated,
        availableLangs: [...langsForListing],
        priority: 0.7,
        ...(unverified ? { noIndex: true } : {}),
        lastUpdated:
          (typeof menuData?.lastUpdated === 'string' && menuData.lastUpdated) ||
          (typeof listing.lastUpdated === 'string' && listing.lastUpdated) ||
          undefined,
        title: resolvedPlaceTitle,
        description: seo.description,
        image: seo.image,
        jsonLd: seo.jsonLd,
        breadcrumbs: seo.breadcrumbs,
        faq: seo.faq,
        h1: seo.h1,
        ...(sitemapImages.length > 0 ? { images: sitemapImages } : {}),
        meta: {
          city: label,
          citySlug: city,
          category: catLabel,
          neighborhood: localizedListing.ui?.neighborhood || localizedListing.neighborhood,
          price: price > 0 ? price : undefined,
          priceRangeText: isEat && eatMetrics?.perPersonRangeText
            ? `${eatMetrics.perPersonRangeText} / person`
            : undefined,
          rating: rating?.averageRating,
          reviewCount: rating?.totalReviews,
          address:
            localizedListing.ui?.exactAddressAndCoordinates?.address ||
            localizedListing.ui?.address ||
            localizedListing.address,
          amenities: Array.isArray(localizedListing.amenities) ? localizedListing.amenities : undefined,
          cuisines: Array.isArray(localizedListing.foodStyles)
            ? localizedListing.foodStyles
            : Array.isArray(localizedListing.quiz?.foodStyles)
              ? localizedListing.quiz.foodStyles
              : undefined,
          bestDishes: Array.isArray(localizedListing.bestDishes)
            ? localizedListing.bestDishes
            : Array.isArray(localizedListing.ui?.bestDishes)
              ? localizedListing.ui.bestDishes
              : undefined,
          tip: localizedListing.tip || localizedListing.ui?.tip,
          pros: Array.isArray(localizedListing.pros || localizedListing.ui?.pros)
            ? (localizedListing.pros || localizedListing.ui?.pros).filter(Boolean).map(String)
            : undefined,
          cons: Array.isArray(localizedListing.cons || localizedListing.ui?.cons)
            ? (localizedListing.cons || localizedListing.ui?.cons).filter(Boolean).map(String)
            : undefined,
          worries: Array.isArray(localizedListing.worries || localizedListing.ui?.worries)
            ? (localizedListing.worries || localizedListing.ui?.worries)
                .map((w: any) =>
                  typeof w === 'string'
                    ? { title: 'Note', description: w }
                    : w?.description
                      ? {
                          title: String(w.title || 'Traveler Check'),
                          tag: w.tag ? String(w.tag) : undefined,
                          description: String(w.description),
                        }
                      : null
                )
                .filter(Boolean)
            : undefined,
          customStory: localizedListing.customStory ? String(localizedListing.customStory).trim() : undefined,
          neighborhoodOverview: localizedListing.neighborhoodOverview
            ? String(localizedListing.neighborhoodOverview).trim()
            : undefined,
          locationSummary: localizedListing.locationSummary
            ? String(localizedListing.locationSummary).trim()
            : undefined,
          hiddenFeesNotice: localizedListing.hiddenFeesNotice
            ? String(localizedListing.hiddenFeesNotice).trim()
            : undefined,
          roomTypes: Array.isArray(localizedListing.roomTypes) && localizedListing.roomTypes.length > 0
            ? localizedListing.roomTypes
                .filter((r: any) => r?.name)
                .map((r: any) => ({
                  name: String(r.name),
                  view: r.view ? String(r.view) : undefined,
                  priceMad: Number(r.price) > 0 ? getStayPriceMad(Number(r.price), city) : undefined,
                  beds: r.beds ? String(r.beds) : undefined,
                  size: r.size ? String(r.size) : undefined,
                }))
            : undefined,
          reviewHighlights:
            localizedListing.reviewHighlights && typeof localizedListing.reviewHighlights === 'object'
              ? Object.entries(localizedListing.reviewHighlights)
                  .filter(([, v]) => typeof v === 'string' && v.trim().length > 0)
                  .map(([k, v]) => ({ audience: formatToken(k), text: String(v).trim() }))
              : undefined,
          productCategories:
            Array.isArray(localizedListing.productCategories) && localizedListing.productCategories.length > 0
              ? localizedListing.productCategories.map(String).filter(Boolean)
              : undefined,
          navSteps:
            Array.isArray(localizedListing.navSteps) && localizedListing.navSteps.length > 0
              ? localizedListing.navSteps.map(String).filter(Boolean)
              : undefined,
          practicalDetails: (() => {
            const rows: Array<{ label: string; value: string }> = [];
            const add = (label: string, val: string) => {
              if (val && val.trim().length > 0) rows.push({ label, value: val.trim() });
            };
            if (isEat) {
              if (localizedListing.halalStatus) add('Halal', formatToken(localizedListing.halalStatus));
              if (localizedListing.alcoholPolicy) add('Alcohol', formatToken(localizedListing.alcoholPolicy));
              if (localizedListing.ramadanFriendly) add('Ramadan', formatToken(localizedListing.ramadanFriendly));
              add('Seating', formatTokenList(localizedListing.seatingTypes));
              add('Reservations', formatTokenList(localizedListing.reservationMethod));
              add('Closed', formatTokenList(localizedListing.closedDays));
              add('Payment', formatTokenList(localizedListing.paymentMethods));
            } else if (isSleep) {
              if (localizedListing.cancellationPolicy) add('Cancellation', String(localizedListing.cancellationPolicy));
              if (localizedListing.childPolicy) add('Children', String(localizedListing.childPolicy));
              if (localizedListing.coupleIdPolicy && localizedListing.coupleIdPolicy !== 'check-directly') {
                add('Couple ID Policy', formatToken(localizedListing.coupleIdPolicy));
              }
              add('Dietary', formatTokenList(localizedListing.dietaryOptions));
              add('Languages', formatTokenList(localizedListing.languagesSpoken));
              add('Payment', formatTokenList(localizedListing.paymentMethods));
            } else {
              if (localizedListing.pricingModel) add('Pricing', formatToken(localizedListing.pricingModel));
              if (localizedListing.landmark) add('Landmark', String(localizedListing.landmark));
              add('Authenticity', formatTokenList(localizedListing.authenticitySeals));
              add('Languages', formatTokenList(localizedListing.languagesSpoken));
              add('Payment', formatTokenList(localizedListing.paymentMethods));
            }
            return rows.length > 0 ? rows : undefined;
          })(),
          fullDescription:
            localizedListing.description ||
            localizedListing.ui?.description ||
            localizedListing.short_description,
          openingHours: openingHoursStr,
          seasonalHoursNote,
          editorialGuide,
          knowBeforeYouGo,
          nearbyDistances,
          sampleReviews,
          hasMenu,
          menuUrl: hasMenu ? safeListingUrl(`${basePlacePath}/menu`, lang, isFullyTranslated) : undefined,
          branchNote: localizedListing.branchNote || localizedListing.ui?.branchNote || undefined,
          quickFacts:
            Array.isArray(localizedListing.quickFacts || localizedListing.ui?.quickFacts) &&
            (localizedListing.quickFacts || localizedListing.ui?.quickFacts).length > 0
              ? localizedListing.quickFacts || localizedListing.ui?.quickFacts
              : undefined,
          culturalSchedule:
            Array.isArray(localizedListing.culturalSchedule || localizedListing.ui?.culturalSchedule) &&
            (localizedListing.culturalSchedule || localizedListing.ui?.culturalSchedule).length > 0
              ? localizedListing.culturalSchedule || localizedListing.ui?.culturalSchedule
              : undefined,
          menuSections: fullMenuSections,
          lastUpdatedDisplay: (() => {
            const raw =
              (typeof menuData?.lastUpdated === 'string' && menuData.lastUpdated.trim()) ||
              (typeof listing.lastUpdated === 'string' && listing.lastUpdated.trim()) ||
              '';
            return raw ? formatMenuLastUpdated(raw, lang) || raw : undefined;
          })(),
          ...(menuSummary ? { menuSummary } : {}),
          ...(normalizedMenuPhotos.length > 0 ? { menuPhotos: normalizedMenuPhotos } : {}),
        },
      });

      if (hasMenu) {
        const baseMenuPath = `${basePlacePath}/menu`;
        const menuSeo = buildMenuSeo({
          listing: localizedListing,
          category: isSleep ? 'sleep' : 'food',
          cityKey: city,
          cityLabel: label,
          slug,
          lang,
        });

        pages.push({
          path: localizePath(baseMenuPath, lang),
          basePath: baseMenuPath,
          lang,
          hasLocalizedRoutes: isFullyTranslated,
          availableLangs: [...langsForListing],
          priority: 0.8,
          ...(unverified ? { noIndex: true } : {}),
          lastUpdated:
            (typeof menuData?.lastUpdated === 'string' && menuData.lastUpdated) ||
            (typeof listing.lastUpdated === 'string' && listing.lastUpdated) ||
            undefined,
          title: menuSeo.title,
          description: menuSeo.description,
          image: menuSeo.image,
          jsonLd: menuSeo.jsonLd,
          breadcrumbs: menuSeo.breadcrumbs,
          faq: menuSeo.faq,
          h1: menuSeo.h1,
          ...(sitemapImages.length > 0 ? { images: sitemapImages } : {}),
          meta: {
            city: label,
            citySlug: city,
            category: catLabel,
            neighborhood: localizedListing.ui?.neighborhood || localizedListing.neighborhood,
            price: price > 0 ? price : undefined,
            priceRangeText: menuSeo.priceRangeText,
            rating: rating?.averageRating,
            reviewCount: rating?.totalReviews,
            address:
              localizedListing.ui?.exactAddressAndCoordinates?.address ||
              localizedListing.ui?.address ||
              localizedListing.address,
            cuisines: Array.isArray(localizedListing.foodStyles)
              ? localizedListing.foodStyles
              : Array.isArray(localizedListing.quiz?.foodStyles)
                ? localizedListing.quiz.foodStyles
                : undefined,
            bestDishes: Array.isArray(localizedListing.bestDishes)
              ? localizedListing.bestDishes
              : Array.isArray(localizedListing.ui?.bestDishes)
                ? localizedListing.ui.bestDishes
                : undefined,
            openingHours: openingHoursStr,
            seasonalHoursNote,
            placeUrl: safeListingUrl(basePlacePath, lang, isFullyTranslated),
            branchNote: localizedListing.branchNote || localizedListing.ui?.branchNote || undefined,
            quickFacts:
              Array.isArray(localizedListing.quickFacts || localizedListing.ui?.quickFacts) &&
              (localizedListing.quickFacts || localizedListing.ui?.quickFacts).length > 0
                ? localizedListing.quickFacts || localizedListing.ui?.quickFacts
                : undefined,
            culturalSchedule:
              Array.isArray(localizedListing.culturalSchedule || localizedListing.ui?.culturalSchedule) &&
              (localizedListing.culturalSchedule || localizedListing.ui?.culturalSchedule).length > 0
                ? localizedListing.culturalSchedule || localizedListing.ui?.culturalSchedule
                : undefined,
            menuSections: fullMenuSections,
            lastUpdatedDisplay: (() => {
              const raw =
                (typeof menuData?.lastUpdated === 'string' && menuData.lastUpdated.trim()) ||
                (typeof listing.lastUpdated === 'string' && listing.lastUpdated.trim()) ||
                '';
              return raw ? formatMenuLastUpdated(raw, lang) || raw : undefined;
            })(),
            ...(menuSummary ? { menuSummary } : {}),
            ...(normalizedMenuPhotos.length > 0 ? { menuPhotos: normalizedMenuPhotos } : {}),
          },
        });
      }
    }
  }
  return pages;
}

/** Things To Do pages (/things/:city/:name-slug) across all 5 languages */
export function collectThingsPages(): IndexablePage[] {
  const pages: IndexablePage[] = [];
  const seen = new Set<string>();
  for (const activity of getAllActivities()) {
    if (!activity.slug || !activity.city) continue;
    const key = `${activity.city}::${activity.slug}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const cityKey = String(activity.city).toLowerCase();
    const label = cityLabel(cityKey);
    const basePath = `/things/${cityKey}/${activity.slug}`;

    const hlStrings = Array.isArray(activity.highlights)
      ? activity.highlights.map((h: any) => (typeof h === 'string' ? h : h.name || '')).filter(Boolean)
      : [];
    const includedStrings = Array.isArray(activity.included_items)
      ? activity.included_items.map((inc: any) => (typeof inc === 'string' ? inc : inc.title || inc.name || '')).filter(Boolean)
      : [];
    const reqStrings = Array.isArray(activity.requirements)
      ? activity.requirements.map((r: any) => (typeof r === 'string' ? r : r.item || r.name || '')).filter(Boolean)
      : [];
    const rawFullDesc = activity.description || activity.short_description || '';

    const thingReviewsList = extractListingReviewsData(activity)?.reviews || [];
    const thingSampleReviews = Array.isArray(thingReviewsList)
      ? thingReviewsList
          .filter((r: any) => r?.text && String(r.text).trim().length >= 30)
          .slice(0, 5)
          .map((r: any) => ({
            author: String(r.author || 'Traveler'),
            rating: Number(r.rating || 5),
            text: String(r.text).trim(),
          }))
      : undefined;

    for (const lang of ['en'] as const) {
      const seo = buildThingsSeo({
        activity,
        cityKey,
        cityLabel: label,
        lang,
      });

      pages.push({
        path: localizePath(basePath, lang),
        basePath,
        lang,
        hasLocalizedRoutes: false,
        priority: 0.7,
        title: seo.title,
        description: seo.description,
        image: seo.image,
        jsonLd: seo.jsonLd,
        breadcrumbs: seo.breadcrumbs,
        faq: seo.faq,
        h1: seo.h1,
        meta: {
          city: label,
          citySlug: cityKey,
          category: CATEGORY_LABELS_I18N[lang]['things-to-do'],
          neighborhood: activity.neighborhood,
          address: activity.address,
          price: activity.pricing?.price,
          durationMinutes: activity.duration_minutes,
          openingHours: activity.schedule_text,
          fullDescription: rawFullDesc,
          highlights: hlStrings,
          includedServices: includedStrings,
          requirements: reqStrings,
          ...(thingSampleReviews && thingSampleReviews.length > 0 ? { sampleReviews: thingSampleReviews } : {}),
        },
      });
    }
  }
  return pages;
}

/** Homepage, finder hub and city/category browse pages across all 5 languages */
export function collectStaticPages(): IndexablePage[] {
  const segments: BrowseSegment[] = ['food', 'sleep', 'things-to-do', 'shopping'];
  const pages: IndexablePage[] = [];

  const allArticles = getAllBlogArticles();
  const sortedArticles = [...allArticles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  for (const lang of SUPPORTED_LANGS) {
    const home = buildHomeSeo(lang);
    const homepageGuides = sortedArticles.slice(0, 8).map((art) => {
      const loc = getLocalizedArticleContent(art, lang);
      return {
        title: loc.title,
        deck: loc.deck,
        cityLabel: loc.kickerCityLabel,
        readTimeMinutes: art.readTimeMinutes,
        publishedAt: art.publishedAt,
        url: localizePath(`/blog/${art.slug}`, lang),
      };
    });
    pages.push({
      path: localizePath('/', lang),
      basePath: '/',
      lang,
      hasLocalizedRoutes: true,
      availableLangs: [...SUPPORTED_LANGS],
      priority: lang === 'en' ? 1.0 : 0.9,
      title: home.title,
      description: home.description,
      image: home.image,
      jsonLd: home.jsonLd,
      h1: home.h1,
      meta: {
        homepageGuides,
      },
    });

    const trustKeys: TrustPageKey[] = ['about', 'contact', 'privacy', 'terms'];
    for (const key of trustKeys) {
      const trustSeo = buildTrustPageSeo(key, lang);
      pages.push({
        path: localizePath(`/${key}`, lang),
        basePath: `/${key}`,
        lang,
        hasLocalizedRoutes: true,
        priority: key === 'about' || key === 'contact' ? 0.7 : 0.5,
        title: trustSeo.title,
        description: trustSeo.description,
        image: trustSeo.image,
        jsonLd: trustSeo.jsonLd,
        breadcrumbs: trustSeo.breadcrumbs,
        h1: trustSeo.h1,
        meta: {
          trustPageKey: key,
        },
      });
    }

    const sitemapSeo = buildSitemapPageSeo(lang);
    pages.push({
      path: localizePath('/sitemap', lang),
      basePath: '/sitemap',
      lang,
      hasLocalizedRoutes: true,
      priority: 0.6,
      title: sitemapSeo.title,
      description: sitemapSeo.description,
      image: sitemapSeo.image,
      jsonLd: sitemapSeo.jsonLd,
      breadcrumbs: sitemapSeo.breadcrumbs,
      h1: sitemapSeo.h1,
    });
  }

  // Dish Finder (/dishes hub, /dishes/agadir/tagine & /dishes/marrakech/tagine)
  const agadirTagineData = searchDishSpots({
    cityId: 'agadir',
    dishSlug: 'tagine',
    sortBy: 'price_low',
  });
  const dishBench = {
    totalVenues: agadirTagineData.benchmark.totalVenues,
    exactPricedVenues: agadirTagineData.benchmark.exactPricedVenues,
    lowestMad: agadirTagineData.benchmark.lowestMad,
    averageMad: agadirTagineData.benchmark.averageMad,
    linkedWebsiteVenues: agadirTagineData.benchmark.linkedWebsiteVenues,
  };
  const dishSpotsSummary = agadirTagineData.results.map((s) => ({
    name: s.venueName,
    neighborhood: s.neighborhood,
    headlinePriceText: s.headlinePriceText,
    address: s.address,
    ...(s.timingNote ? { timingNote: s.timingNote } : {}),
    googleMapsUrl: s.googleMapsUrl,
    placeUrl: s.placeUrl,
    menuUrl: s.menuUrl,
    items: s.items.map((it) => ({ label: it.label, priceText: it.priceText })),
  }));
  const dishLastChecked = agadirTagineData.results
    .map((s) => s.lastChecked)
    .filter((d): d is string => /^\d{4}-\d{2}-\d{2}$/.test(String(d || '')))
    .sort()
    .pop();

  const marrakechTagineData = searchDishSpots({
    cityId: 'marrakech',
    dishSlug: 'tagine',
    sortBy: 'price_low',
  });
  const marrakechDishBench = {
    totalVenues: marrakechTagineData.benchmark.totalVenues,
    exactPricedVenues: marrakechTagineData.benchmark.exactPricedVenues,
    lowestMad: marrakechTagineData.benchmark.lowestMad,
    averageMad: marrakechTagineData.benchmark.averageMad,
    linkedWebsiteVenues: marrakechTagineData.benchmark.linkedWebsiteVenues,
  };
  const marrakechDishSpotsSummary = marrakechTagineData.results.map((s) => ({
    name: s.venueName,
    neighborhood: s.neighborhood,
    headlinePriceText: s.headlinePriceText,
    address: s.address,
    ...(s.timingNote ? { timingNote: s.timingNote } : {}),
    googleMapsUrl: s.googleMapsUrl,
    placeUrl: s.placeUrl,
    menuUrl: s.menuUrl,
    items: s.items.map((it) => ({ label: it.label, priceText: it.priceText })),
  }));
  const marrakechDishLastChecked = marrakechTagineData.results
    .map((s) => s.lastChecked)
    .filter((d): d is string => /^\d{4}-\d{2}-\d{2}$/.test(String(d || '')))
    .sort()
    .pop();

  const dishHubSeo = buildDishFinderSeo({
    totalVenues: dishBench.totalVenues,
    lowestMad: dishBench.lowestMad,
    averageMad: dishBench.averageMad,
    linkedWebsiteVenues: dishBench.linkedWebsiteVenues,
  });
  pages.push({
    path: '/dishes',
    basePath: '/dishes',
    lang: 'en',
    hasLocalizedRoutes: false,
    priority: 0.8,
    ...(marrakechDishLastChecked || dishLastChecked
      ? { lastUpdated: [dishLastChecked, marrakechDishLastChecked].filter(Boolean).sort().pop() }
      : {}),
    title: dishHubSeo.title,
    description: dishHubSeo.description,
    image: dishHubSeo.image,
    jsonLd: dishHubSeo.jsonLd,
    breadcrumbs: dishHubSeo.breadcrumbs,
    faq: dishHubSeo.faq,
    h1: dishHubSeo.h1,
    meta: {
      dishFinder: {
        isHub: true,
        intro:
          'Compare verified Moroccan dish prices in MAD by neighborhood and budget. Live guides cover 41 tagine spots in Agadir and 46 tagine & tanjia spots in Marrakech.',
        benchmark: dishBench,
        spots: dishSpotsSummary,
      },
    },
  });

  const agadirTagineSeo = buildDishFinderSeo({
    citySlug: 'agadir',
    dishSlug: 'tagine',
    totalVenues: dishBench.totalVenues,
    lowestMad: dishBench.lowestMad,
    averageMad: dishBench.averageMad,
    linkedWebsiteVenues: dishBench.linkedWebsiteVenues,
  });
  pages.push({
    path: '/dishes/agadir/tagine',
    basePath: '/dishes/agadir/tagine',
    lang: 'en',
    hasLocalizedRoutes: false,
    priority: 0.8,
    ...(dishLastChecked ? { lastUpdated: dishLastChecked } : {}),
    title: agadirTagineSeo.title,
    description: agadirTagineSeo.description,
    image: agadirTagineSeo.image,
    jsonLd: agadirTagineSeo.jsonLd,
    breadcrumbs: agadirTagineSeo.breadcrumbs,
    faq: agadirTagineSeo.faq,
    h1: agadirTagineSeo.h1,
    meta: {
      city: 'Agadir',
      citySlug: 'agadir',
      dishFinder: {
        isHub: false,
        intro:
          'Compare 41 tagine spots from Souk El Had stalls to Marina & Tamraght kitchens. Places listed on Moroccan Mate link directly to their full guide and MAD menu.',
        benchmark: dishBench,
        spots: dishSpotsSummary,
      },
    },
  });

  const marrakechTagineSeo = buildDishFinderSeo({
    citySlug: 'marrakech',
    dishSlug: 'tagine',
    totalVenues: marrakechDishBench.totalVenues,
    lowestMad: marrakechDishBench.lowestMad,
    averageMad: marrakechDishBench.averageMad,
    linkedWebsiteVenues: marrakechDishBench.linkedWebsiteVenues,
  });
  pages.push({
    path: '/dishes/marrakech/tagine',
    basePath: '/dishes/marrakech/tagine',
    lang: 'en',
    hasLocalizedRoutes: false,
    priority: 0.8,
    ...(marrakechDishLastChecked ? { lastUpdated: marrakechDishLastChecked } : {}),
    title: marrakechTagineSeo.title,
    description: marrakechTagineSeo.description,
    image: marrakechTagineSeo.image,
    jsonLd: marrakechTagineSeo.jsonLd,
    breadcrumbs: marrakechTagineSeo.breadcrumbs,
    faq: marrakechTagineSeo.faq,
    h1: marrakechTagineSeo.h1,
    meta: {
      city: 'Marrakech',
      citySlug: 'marrakech',
      dishFinder: {
        isHub: false,
        intro:
          'Compare 46 verified tagine and tanjia spots across Jemaa el-Fnaa, Rue Kennaria, Rahba Kedima, Kasbah, Guéliz, and Agdal — including 16 budget picks at or under 60 MAD. Every spot includes a Google Maps link.',
        benchmark: marrakechDishBench,
        spots: marrakechDishSpotsSummary,
      },
    },
  });

  const liveTransportCities = getAvailableCitiesWithTransport();
  const moveAroundSeo = buildMoveAroundSeo();
  pages.push({
    path: '/move-around',
    basePath: '/move-around',
    lang: 'en',
    hasLocalizedRoutes: false,
    priority: 0.8,
    title: moveAroundSeo.title,
    description: moveAroundSeo.description,
    image: moveAroundSeo.image,
    jsonLd: moveAroundSeo.jsonLd,
    breadcrumbs: moveAroundSeo.breadcrumbs,
    faq: moveAroundSeo.faq,
    h1: moveAroundSeo.h1,
    meta: {
      moveAroundHub: {
        isCity: false,
        liveCities: liveTransportCities.map((c) => ({
          cityName: c.cityName,
          path: `/move-around/${c.cityId.toLowerCase()}`,
          routeCount: getIndexableRoutesForCity(c.cityId).length,
        })),
        upcomingCities: UPCOMING_MOROCCO_CITIES.map((u) => ({
          cityName: u.cityName,
          transitHighlight: u.transitHighlight,
        })),
        intercityRoutes: INTERCITY_ROUTES.map((r) => ({
          from: r.from,
          to: r.to,
          modeLabel: r.modeLabel,
          duration: r.duration,
          priceMad: r.priceMad,
          stations: r.stations,
        })),
        petitVsGrandTaxi: PETIT_VS_GRAND_TAXI,
      },
    },
  });

  for (const transportCity of liveTransportCities) {
    const citySeo = buildMoveAroundSeo(transportCity.cityId);
    const cityRouteEntries = getIndexableRoutesForCity(transportCity.cityId);
    pages.push({
      path: citySeo.canonical,
      basePath: citySeo.canonical,
      lang: 'en',
      hasLocalizedRoutes: false,
      priority: 0.8,
      title: citySeo.title,
      description: citySeo.description,
      image: citySeo.image,
      jsonLd: citySeo.jsonLd,
      breadcrumbs: citySeo.breadcrumbs,
      faq: citySeo.faq,
      h1: citySeo.h1,
      meta: {
        city: transportCity.cityName,
        citySlug: transportCity.cityId.toLowerCase(),
        moveAroundHub: {
          isCity: true,
          cityName: transportCity.cityName,
          citySlug: transportCity.cityId.toLowerCase(),
          petitTaxiNotes: transportCity.petitTaxi?.notes,
          rideAppsList: transportCity.rideApps?.apps,
          rideAppsNote: transportCity.rideApps?.statusNote,
          publicTransitNotes: transportCity.publicTransit?.notes,
          hubs: transportCity.hubs?.map((h) => ({
            name: h.name,
            type: h.type,
            info: h.info,
          })),
          generalGuides: transportCity.generalGuides?.map((g) => ({
            stepNumber: g.stepNumber,
            title: g.title,
            description: g.description,
          })),
          generalAdvices: transportCity.generalAdvices?.map((a) => ({
            title: a.title,
            message: a.message,
          })),
          hubRoutes: cityRouteEntries
            .filter((e) => e.route.isHubRoute)
            .map((e) => ({
              label: `${shortPlaceName(e.route.fromNeighborhood)} → ${shortPlaceName(e.route.toNeighborhood)}`,
              path: e.path,
              distanceText: e.route.estimatedDistanceKm ? `${e.route.estimatedDistanceKm} km` : '',
            })),
          popularRoutes: cityRouteEntries
            .filter((e) => !e.route.isHubRoute && e.indexable)
            .map((e) => ({
              label: `${shortPlaceName(e.route.fromNeighborhood)} → ${shortPlaceName(e.route.toNeighborhood)}`,
              path: e.path,
              distanceText: e.route.estimatedDistanceKm ? `${e.route.estimatedDistanceKm} km` : '',
            })),
          neighborhoodRoutes: cityRouteEntries
            .filter((e) => !e.route.isHubRoute && !e.indexable)
            .map((e) => ({
              label: `${shortPlaceName(e.route.fromNeighborhood)} → ${shortPlaceName(e.route.toNeighborhood)}`,
              path: e.path,
              distanceText: e.route.estimatedDistanceKm ? `${e.route.estimatedDistanceKm} km` : '',
            })),
        },
      },
    });

    for (const entry of cityRouteEntries) {
      const routeSeo = buildMoveAroundRouteSeo(transportCity.cityId, entry.routeSlug);
      if (!routeSeo) continue;
      pages.push({
        path: routeSeo.canonical,
        basePath: routeSeo.canonical,
        lang: 'en',
        hasLocalizedRoutes: false,
        noIndex: !entry.indexable,
        priority: entry.route.isHubRoute ? 0.8 : entry.indexable ? 0.7 : 0.4,
        title: routeSeo.title,
        description: routeSeo.description,
        image: routeSeo.image,
        jsonLd: routeSeo.jsonLd,
        breadcrumbs: routeSeo.breadcrumbs,
        faq: routeSeo.faq,
        h1: routeSeo.h1,
        meta: {
          city: transportCity.cityName,
          citySlug: transportCity.cityId.toLowerCase(),
          moveAroundRoute: routeSeo.routeContent,
        },
      });
    }
  }

  const browseCityMap = new Map<
    string,
    {
      cityKey: string;
      cityLabel: string;
      foodUrl?: string;
      foodCount: number;
      sleepUrl?: string;
      sleepCount: number;
      thingsUrl?: string;
      thingsCount: number;
      shoppingUrl?: string;
      shoppingCount: number;
    }
  >();

  for (const segment of segments) {
    for (const city of getBrowseCities(segment)) {
      const label = cityLabel(city);
      const cityKey = city.toLowerCase();

      const matchedPlaces: Array<{
        id?: string;
        rawListing?: any;
        name: string;
        url: string;
        rating?: number;
        reviewCount?: number;
        price?: number;
        priceRangeText?: string;
        isFree?: boolean;
        neighborhood?: string;
        summary?: string;
        pros?: string[];
        matchedTraits?: string[];
        isTranslated: boolean;
      }> = [];
      try {
        if (segment === 'things-to-do') {
          for (const act of getAllActivities().filter((a: any) => String(a.city || '').toLowerCase() === cityKey)) {
            if (!act.slug) continue;
            const actPrice = Number(act.pricing?.price ?? act.price ?? 0);
            const isFree = act.pricing?.pricing_type === 'free';
            const actSummary = trimIntentSnippet(act.short_description || act.description || '', 155);
            matchedPlaces.push({
              name: act.name || 'Experience',
              url: `/things/${cityKey}/${act.slug}`,
              price: !isFree && actPrice > 0 ? actPrice : undefined,
              isFree: isFree || undefined,
              neighborhood: act.neighborhood,
              summary: actSummary || undefined,
              isTranslated: false,
            });
          }
        } else {
          const normCat = segment === 'food' ? 'food' : segment === 'sleep' ? 'sleep' : 'shopping';
          const index = getPlaceIndex(cityKey, normCat as PlaceUrlCategory);
          for (const [s, l] of index.bySlug.entries()) {
            if (isExcludedCommoditySlug(normCat, s)) continue;
            if (isUnverifiedListing(l)) continue;
            const r = getListingRating(l);
            const isSleep = normCat === 'sleep';
            const eatMetrics = normCat === 'food' ? getEatPriceMetrics(l) : null;
            const price = isSleep
              ? getStayPriceMad(l, cityKey)
              : normCat === 'food'
                ? (eatMetrics?.avgPersonMad ?? 0)
                : 0;
            matchedPlaces.push({
              id: l.id,
              rawListing: l,
              name: l.name || l.title || 'Place',
              url: `/place/${cityKey}/${normCat}/${s}`,
              rating: r?.averageRating,
              reviewCount: r?.totalReviews,
              price: price > 0 ? price : undefined,
              priceRangeText: eatMetrics?.perPersonRangeText || undefined,
              neighborhood: l.neighborhood,
              isTranslated: hasListingTranslations(l.id),
            });
          }
        }
      } catch {
        // Graceful fallback
      }

      // Only index category browse pages that have at least 3 curated items
      if (matchedPlaces.length >= 3) {
        const basePath = `/finder/${city}/${segment}`;
        const langsForBrowse: AppLanguage[] = [...SUPPORTED_LANGS];

        if (!browseCityMap.has(cityKey)) {
          browseCityMap.set(cityKey, {
            cityKey,
            cityLabel: label,
            foodCount: 0,
            sleepCount: 0,
            thingsCount: 0,
            shoppingCount: 0,
          });
        }
        const entry = browseCityMap.get(cityKey)!;
        if (segment === 'food') {
          entry.foodUrl = basePath;
          entry.foodCount = matchedPlaces.length;
        } else if (segment === 'sleep') {
          entry.sleepUrl = basePath;
          entry.sleepCount = matchedPlaces.length;
        } else if (segment === 'things-to-do') {
          entry.thingsUrl = basePath;
          entry.thingsCount = matchedPlaces.length;
        } else if (segment === 'shopping') {
          entry.shoppingUrl = basePath;
          entry.shoppingCount = matchedPlaces.length;
        }

        const cityIntentSlugs: string[] =
          CITY_SEARCH_INTENTS[cityKey]?.[segment] ||
          (cityKey === 'tangier' ? CITY_SEARCH_INTENTS.tanger?.[segment] || [] : []);
        const cityBlogArticles = sortedArticles.filter(
          (art) => String(art.cityId || '').toLowerCase() === cityKey
        );

        for (const lang of langsForBrowse) {
          const localizedMatched = matchedPlaces.map((p) => {
            const loc = p.rawListing ? localizeListing(p.rawListing, lang) : null;
            const summary =
              p.summary ||
              (loc
                ? trimIntentSnippet(
                    loc.short_description || loc.ui?.description || loc.description || loc.customStory || '',
                    150
                  )
                : '');
            const rawPros: string[] = loc
              ? Array.isArray(loc.ui?.pros)
                ? loc.ui.pros
                : Array.isArray(loc.pros)
                  ? loc.pros
                  : []
              : [];
            const pros = rawPros.map((item) => String(item || '').trim()).filter(Boolean).slice(0, 2);
            const traitPool: string[] = loc
              ? [
                  ...(Array.isArray(loc.amenities) ? loc.amenities : []),
                  ...(Array.isArray(loc.quiz?.foodStyles || loc.foodStyles) ? (loc.quiz?.foodStyles || loc.foodStyles) : []),
                  ...(Array.isArray(loc.productCategories) ? loc.productCategories : []),
                  ...(segment === 'shopping' && loc.pricingModel ? [loc.pricingModel === 'fixed' ? 'Fixed Price' : 'Negotiable'] : []),
                ].map((tr) => formatToken(tr)).filter(Boolean)
              : [];
            const matchedTraits = Array.from(new Set(traitPool)).slice(0, 3);

            return {
              name: loc ? (loc.ui?.name || loc.name || loc.title || p.name) : p.name,
              url: safeListingUrl(p.url, lang, p.isTranslated),
              rating: p.rating,
              reviewCount: p.reviewCount,
              price: p.price,
              priceRangeText: p.priceRangeText,
              isFree: p.isFree,
              neighborhood: loc ? (loc.ui?.neighborhood || loc.neighborhood || p.neighborhood) : p.neighborhood,
              summary: summary || undefined,
              pros: pros.length > 0 ? pros : undefined,
              matchedTraits: matchedTraits.length > 0 ? matchedTraits : undefined,
            };
          });

          const { intro, faqs } = buildCategoryGuideContent({
            cityLabel: label,
            segment,
            lang,
            places: localizedMatched,
          });

          const relatedLinks: Array<{ label: string; url: string; kind: 'intent' | 'blog' }> = [];
          for (const intentSlug of cityIntentSlugs.slice(0, 8)) {
            const intentObj = getSearchIntent(segment, intentSlug, lang);
            if (!intentObj) continue;
            relatedLinks.push({
              label: intentObj.headerTitle(label),
              url: localizePath(`/finder/${cityKey}/${segment}/${intentSlug}`, lang),
              kind: 'intent',
            });
          }
          for (const art of cityBlogArticles.slice(0, 4)) {
            const locArt = getLocalizedArticleContent(art, lang);
            relatedLinks.push({
              label: locArt.title,
              url: localizePath(`/blog/${art.slug}`, lang),
              kind: 'blog',
            });
          }

          const browseSeo = buildBrowseSeo({
            cityLabel: label,
            cityKey,
            segment,
            lang,
            matchedPlaces: localizedMatched,
          });
          pages.push({
            path: localizePath(basePath, lang),
            basePath,
            lang,
            hasLocalizedRoutes: true,
            availableLangs: langsForBrowse,
            priority: lang === 'en' ? 0.8 : 0.75,
            title: browseSeo.title,
            description: browseSeo.description,
            image: browseSeo.image,
            jsonLd: browseSeo.jsonLd,
            breadcrumbs: browseSeo.breadcrumbs,
            faq: faqs,
            h1: browseSeo.h1,
            meta: {
              city: label,
              citySlug: cityKey,
              category: segment,
              intentIntro: intro,
              relatedLinks: relatedLinks.length > 0 ? relatedLinks : undefined,
              matchedPlaces: localizedMatched,
            },
          });
        }
      }
    }
  }

  // Enrich the HTML /sitemap and homepage city directory with real grouped links
  const sortedCities = Array.from(browseCityMap.values()).sort((a, b) =>
    a.cityLabel.localeCompare(b.cityLabel)
  );
  const topHomeCityKeys = [
    'marrakech',
    'agadir',
    'fes',
    'casablanca',
    'tangier',
    'essaouira',
    'chefchaouen',
    'rabat',
    'merzouga',
    'ouarzazate',
    'taghazout',
    'dakhla',
  ];
  for (const p of pages) {
    if (p.basePath === '/') {
      p.meta = {
        ...p.meta,
        homepageCities: topHomeCityKeys
          .map((k) => browseCityMap.get(k))
          .filter((c): c is NonNullable<typeof c> => Boolean(c))
          .map((c) => {
            const links: Array<{ label: string; url: string }> = [];
            if (c.foodUrl) links.push({ label: CATEGORY_LABELS_I18N[p.lang].food, url: c.foodUrl });
            if (c.sleepUrl) links.push({ label: CATEGORY_LABELS_I18N[p.lang].sleep, url: c.sleepUrl });
            if (c.thingsUrl) links.push({ label: CATEGORY_LABELS_I18N[p.lang]['things-to-do'], url: c.thingsUrl });
            if (c.shoppingUrl) links.push({ label: CATEGORY_LABELS_I18N[p.lang].shopping, url: c.shoppingUrl });
            return { cityKey: c.cityKey, cityLabel: c.cityLabel, links };
          }),
      };
    } else if (p.basePath === '/sitemap') {
      p.meta = {
        ...p.meta,
        sitemapData: {
          guides: sortedArticles.map((art) => {
            const loc = getLocalizedArticleContent(art, p.lang);
            return {
              title: loc.title,
              cityLabel: loc.kickerCityLabel,
              url: localizePath(`/blog/${art.slug}`, p.lang),
            };
          }),
          cities: sortedCities,
        },
      };
    }
  }

  return pages;
}

/** Programmatic SEO / "People Also Search For" feature landing pages across all cities & 5 languages */
export function collectSearchIntentPages(): IndexablePage[] {
  const pages: IndexablePage[] = [];

  for (const [city, categories] of Object.entries(CITY_SEARCH_INTENTS)) {
    const label = cityLabel(city);
    const cityKey = city.toLowerCase();
    for (const [category, slugs] of Object.entries(categories)) {
      for (const slug of slugs) {
        const enIntent = getSearchIntent(category, slug, 'en');
        if (!enIntent) continue;

        const rawMatches: Array<{ slug: string; listing: any; score: number }> = [];
        let normCat: PlaceUrlCategory = 'sleep';
        try {
          normCat = category === 'sleep' || category === 'stay' ? 'sleep' : category === 'food' || category === 'eat' ? 'food' : 'shopping';
          const index = getPlaceIndex(cityKey, normCat);
          for (const [s, l] of index.bySlug.entries()) {
            if (isExcludedCommoditySlug(normCat, s)) continue;
            if (isUnverifiedListing(l)) continue;
            if (doesListingMatchIntent(l, enIntent)) {
              rawMatches.push({
                slug: s,
                listing: l,
                score: scoreListingForIntent(l, slug, enIntent.matchTags || []),
              });
            }
          }
        } catch {
          // Graceful fallback
        }

        rawMatches.sort((a, b) => {
          if (b.score !== a.score) return b.score - a.score;
          const ra = getListingRating(a.listing)?.averageRating || 0;
          const rb = getListingRating(b.listing)?.averageRating || 0;
          if (rb !== ra) return rb - ra;
          return a.slug.localeCompare(b.slug);
        });

        const topMatches = rawMatches.slice(0, 12);

        if (topMatches.length >= 3) {
          const basePath = `/finder/${cityKey}/${category}/${slug}`;
          const maxLastUpdated = topMatches
            .map((m) => String(m.listing?.lastUpdated || m.listing?.menu?.lastUpdated || m.listing?.ui?.menu?.lastUpdated || '').trim())
            .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))
            .sort()
            .pop();
          const langsForIntent: AppLanguage[] = [...SUPPORTED_LANGS];

          for (const lang of langsForIntent) {
            const intent = getSearchIntent(category, slug, lang);
            if (!intent) continue;

            const localizedMatched = topMatches.map(({ slug: s, listing: raw }) => {
              const isTranslated = hasListingTranslations(raw?.id);
              const loc = localizeListing(raw, lang);
              const r = getListingRating(raw);
              const eatMetrics = normCat === 'food' ? getEatPriceMetrics(raw) : null;
              const price =
                normCat === 'sleep'
                  ? getStayPriceMad(raw, cityKey)
                  : normCat === 'food'
                    ? (eatMetrics?.avgPersonMad ?? 0)
                    : 0;
              const summary = trimIntentSnippet(
                loc.short_description || loc.ui?.description || loc.description || loc.customStory || '',
                165
              );
              const rawPros: string[] = Array.isArray(loc.ui?.pros)
                ? loc.ui.pros
                : Array.isArray(loc.pros)
                  ? loc.pros
                  : Array.isArray(loc.highlights)
                    ? loc.highlights
                    : [];
              const pros = rawPros.map((p) => String(p || '').trim()).filter(Boolean).slice(0, 2);
              const traitPool: string[] = [
                ...(Array.isArray(loc.amenities) ? loc.amenities : []),
                ...(Array.isArray(loc.quiz?.foodStyles || loc.foodStyles) ? (loc.quiz?.foodStyles || loc.foodStyles) : []),
                ...(Array.isArray(loc.productCategories) ? loc.productCategories : []),
                ...(normCat === 'shopping' && loc.pricingModel ? [loc.pricingModel === 'fixed' ? 'Fixed Price' : 'Negotiable'] : []),
                ...(Array.isArray(loc.tags) ? loc.tags : []),
              ].map((t) => formatToken(t)).filter(Boolean);
              const matchedTraits = Array.from(new Set(traitPool)).slice(0, 3);

              return {
                name: loc.ui?.name || loc.name || loc.title || 'Place',
                url: safeListingUrl(`/place/${cityKey}/${normCat}/${s}`, lang, isTranslated),
                rating: r?.averageRating,
                reviewCount: r?.totalReviews,
                price: price > 0 ? price : undefined,
                priceRangeText: eatMetrics?.perPersonRangeText || undefined,
                neighborhood: loc.ui?.neighborhood || loc.neighborhood,
                summary: summary || undefined,
                pros: pros.length > 0 ? pros : undefined,
                matchedTraits: matchedTraits.length > 0 ? matchedTraits : undefined,
              };
            });

            const { intro, faqs } = buildIntentIntroAndFaqs({
              intentLabel: intent.label,
              cityLabel: label,
              category: intent.category,
              lang,
              places: localizedMatched,
            });

            const intentSeo = buildSearchIntentSeo({
              intent,
              cityLabel: label,
              cityKey,
              category,
              lang,
              matchedPlaces: localizedMatched,
            });

            pages.push({
              path: localizePath(basePath, lang),
              basePath,
              lang,
              hasLocalizedRoutes: true,
              availableLangs: langsForIntent,
              priority: lang === 'en' ? 0.85 : 0.8,
              ...(maxLastUpdated ? { lastUpdated: maxLastUpdated } : {}),
              title: intentSeo.title,
              description: intentSeo.description,
              image: intentSeo.image,
              jsonLd: intentSeo.jsonLd,
              breadcrumbs: intentSeo.breadcrumbs,
              faq: faqs,
              h1: intentSeo.h1,
              meta: {
                city: label,
                citySlug: cityKey,
                category: intent.category,
                intentIntro: intro,
                matchedPlaces: localizedMatched,
              },
            });
          }
        }
      }
    }
  }

  return pages;
}

export function collectBlogPages(): IndexablePage[] {
  const pages: IndexablePage[] = [];

  const allArticles = getAllBlogArticles();

  for (const lang of SUPPORTED_LANGS) {
    const blogIndexArticles = allArticles.map((art) => {
      const loc = getLocalizedArticleContent(art, lang);
      return {
        slug: art.slug,
        title: loc.title,
        deck: loc.deck,
        cityLabel: loc.kickerCityLabel,
        publishedAt: art.publishedAt,
        readTimeMinutes: art.readTimeMinutes,
        url: localizePath(`/blog/${art.slug}`, lang),
      };
    });
    const indexSeo = buildBlogIndexSeo(
      lang,
      blogIndexArticles.map((a) => ({ title: a.title, url: a.url }))
    );
    pages.push({
      path: localizePath('/blog', lang),
      basePath: '/blog',
      lang,
      hasLocalizedRoutes: true,
      priority: lang === 'en' ? 0.9 : 0.85,
      lastUpdated: allArticles.reduce(
        (latest, a) => (a.publishedAt > latest ? a.publishedAt : latest),
        '2026-05-01'
      ),
      title: indexSeo.title,
      description: indexSeo.description,
      image: indexSeo.image,
      jsonLd: indexSeo.jsonLd,
      breadcrumbs: indexSeo.breadcrumbs,
      h1: indexSeo.h1,
      meta: {
        blogIndexArticles,
      },
    });
  }

  for (const article of getAllBlogArticles()) {
    const basePath = `/blog/${article.slug}`;
    for (const lang of SUPPORTED_LANGS) {
      const loc = getLocalizedArticleContent(article, lang);
      const resolvedPlaces = article.linkedPlaces.map((ref) => resolveBlogPlace(ref, lang));
      const localizedPlaces = resolvedPlaces.map((p) => {
        const schemaType = p.key.startsWith('things:')
          ? 'TouristAttraction'
          : p.key.includes(':sleep:')
            ? 'Hotel'
            : p.key.includes(':shopping:')
              ? 'Store'
              : 'Restaurant';
        return {
          name: p.name,
          url: localizePath(p.url, lang),
          rating: p.rating ?? undefined,
          neighborhood: p.neighborhood,
          schemaType,
        };
      });
      const mergedMentions: Array<{ name: string; url?: string; type?: string }> = [];
      const seenMention = new Set<string>();
      for (const p of localizedPlaces) {
        const key = p.name.trim().toLowerCase();
        if (!seenMention.has(key)) {
          seenMention.add(key);
          mergedMentions.push({ name: p.name, url: p.url, type: p.schemaType });
        }
      }
      for (const name of article.featuredRestaurants ?? []) {
        const key = name.trim().toLowerCase();
        if (key && !seenMention.has(key)) {
          seenMention.add(key);
          mergedMentions.push({ name: name.trim(), type: 'Place' });
        }
      }
      const artSeo = buildBlogArticleSeo({
        slug: article.slug,
        heroImageKey: article.heroImageKey,
        publishedAt: article.publishedAt,
        seoTitle: loc.seoTitle,
        seoDescription: loc.seoDescription,
        title: loc.title,
        authorName: loc.authorName,
        lang,
        keywords: loc.seoKeywords,
        aboutCity: loc.kickerCityLabel,
        mentions: mergedMentions,
        faqs: loc.faqs,
      });
      pages.push({
        path: localizePath(basePath, lang),
        basePath,
        lang,
        hasLocalizedRoutes: true,
        priority: lang === 'en' ? 0.85 : 0.8,
        title: artSeo.title,
        description: artSeo.description,
        image: artSeo.image,
        jsonLd: artSeo.jsonLd,
        breadcrumbs: artSeo.breadcrumbs,
        faq: artSeo.faq,
        h1: artSeo.h1,
        images: [
          {
            loc: artSeo.image,
            title: loc.title,
            caption: loc.heroCaption,
          },
        ],
        meta: {
          city: loc.kickerCityLabel,
          citySlug: article.cityId,
          fullDescription: loc.deck,
          matchedPlaces: localizedPlaces,
          blogArticle: {
            authorName: loc.authorName,
            authorRole: loc.authorRole,
            publishedAt: article.publishedAt,
            readTimeMinutes: article.readTimeMinutes,
            kickerCityLabel: loc.kickerCityLabel,
            heroImageUrl: resolveBlogPublicImagePath(article.heroImageKey),
            heroCaption: loc.heroCaption,
            blocks: loc.blocks,
          },
        },
      });
    }
  }

  return pages;
}

export function collectToolsPages(): IndexablePage[] {
  const pages: IndexablePage[] = [];
  for (const lang of SUPPORTED_LANGS) {
    const hub = TOOLS_HUB_META[lang];
    const hubSeo = buildToolsHubSeo(lang);
    pages.push({
      path: localizePath('/tools', lang),
      basePath: '/tools',
      lang,
      hasLocalizedRoutes: true,
      priority: lang === 'en' ? 0.9 : 0.85,
      lastUpdated: TOOLS_HUB_LAST_UPDATED,
      title: hubSeo.title,
      description: hubSeo.description,
      image: hubSeo.image,
      jsonLd: hubSeo.jsonLd,
      breadcrumbs: hubSeo.breadcrumbs,
      faq: hubSeo.faq,
      h1: hubSeo.h1,
      meta: {
        toolsHub: {
          summary: hub.summary,
          tools: TOOL_DEFINITIONS.map((t) => ({
            title: t.meta[lang].title,
            kicker: t.meta[lang].kicker,
            summary: t.meta[lang].summary,
            url: localizePath(t.path, lang),
          })),
        },
      },
    });
  }

  for (const tool of TOOL_DEFINITIONS) {
    for (const lang of SUPPORTED_LANGS) {
      const loc = tool.meta[lang];
      const seo = buildToolPageSeo(tool.slug, lang);
      pages.push({
        path: localizePath(tool.path, lang),
        basePath: tool.path,
        lang,
        hasLocalizedRoutes: true,
        priority: lang === 'en' ? 0.85 : 0.8,
        lastUpdated: tool.lastUpdated,
        title: seo.title,
        description: seo.description,
        image: seo.image,
        jsonLd: seo.jsonLd,
        breadcrumbs: seo.breadcrumbs,
        faq: seo.faq,
        h1: seo.h1,
        meta: {
          travelTool: {
            kicker: loc.kicker,
            summary: loc.summary,
            relatedLinks: tool.relatedLinks.map((rl) => ({
              label: rl.labels[lang] ?? rl.labels.en,
              url: rl.localize === false ? rl.to : localizePath(rl.to, lang),
            })),
            referenceTables: (() => {
              const ui = TOOLS_UI_I18N[lang];
              if (tool.slug === 'dirham-converter') {
                return [
                  {
                    title: ui.atmHeading,
                    headers: ['Bank / Rule', 'Typical Fee', ui.colNote],
                    rows: ui.atmNotes.map((n) => [n.bank, n.typicalFeeMad, n.note]),
                  },
                  {
                    title: ui.cashVsCardHeading,
                    headers: [ui.colWhere, ui.colPayment, ui.colTypicalCost, ui.colNote],
                    rows: CASH_VS_CARD_ROWS.map((row, idx) => {
                      const locRow = ui.cashVsCard[idx] ?? { placeType: row.placeType, note: row.note };
                      const paymentLabel =
                        row.payment === 'cash-only'
                          ? ui.paymentCashOnly
                          : row.payment === 'cash-preferred'
                            ? ui.paymentCashPreferred
                            : ui.paymentCardOk;
                      return [locRow.placeType, paymentLabel, row.typicalRangeMad, locRow.note];
                    }),
                  },
                ];
              }
              if (tool.slug === 'tipping-calculator') {
                return [
                  {
                    title: ui.quickReferenceTable,
                    headers: [ui.colService, ui.colTypicalTip, ui.colEtiquette],
                    rows: TIPPING_SCENARIOS.map((s) => {
                      const rowLoc = ui.scenarios[s.id] ?? { label: s.label, note: s.note };
                      const tipStr =
                        s.mode === 'bill'
                          ? `${Math.round((s.lowPct ?? 0.08) * 100)}–${Math.round((s.highPct ?? 0.1) * 100)}% ${ui.ofBillSuffix}`
                          : s.mode === 'per-day'
                            ? `${s.lowMad}–${s.highMad} MAD ${ui.perDaySuffix}`
                            : `${s.lowMad}–${s.highMad} MAD`;
                      return [rowLoc.label, tipStr, rowLoc.note];
                    }),
                  },
                ];
              }
              if (tool.slug === 'haggle-calculator') {
                return [
                  {
                    title: ui.marketBenchmark.replace(/:$/, ''),
                    headers: [ui.itemType, ui.fairFinalPrice, ui.colNote],
                    rows: HAGGLE_CATEGORIES.map((c) => {
                      const locCat = ui.haggleCategories[c.id] ?? {
                        label: c.label,
                        typicalFairMad: c.typicalFairMad,
                        tip: c.tip,
                      };
                      return [locCat.label, locCat.typicalFairMad, locCat.tip];
                    }),
                  },
                  {
                    title: ui.arganHeading,
                    headers: ['Check', ui.colNote],
                    rows: ui.arganItems.map((item) => [item.title, item.detail]),
                  },
                ];
              }
              return [];
            })(),
          },
        },
      });
    }
  }
  return pages;
}

export function collectCompareStaysPages(): IndexablePage[] {
  const agadirSleepIdx = getPlaceIndex('agadir', 'sleep');
  const allAgadir = Array.from(agadirSleepIdx.bySlug.values());
  const stayA = allAgadir.find((x: any) => x?.id === 'a-sleep-1') || allAgadir[0];
  const stayB = allAgadir.find((x: any) => x?.id === 'a-sleep-4') || allAgadir[1];

  return SUPPORTED_LANGS.map((lang) => {
    const copy = STAY_COMPARE_I18N[lang];
    const sampleRows =
      stayA && stayB
        ? DEFAULT_CRITERIA_IDS.map((id) => {
            const def = COMPARE_CRITERIA_MAP[id];
            return {
              label: copy.criteria[id] || id,
              left: def ? def.format(stayA, lang, copy).display : '—',
              right: def ? def.format(stayB, lang, copy).display : '—',
            };
          })
        : [];

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: copy.heroH1,
      description: copy.seoDescription,
      applicationCategory: 'TravelApplication',
      operatingSystem: 'Web',
      url: `${BASE_URL}${localizePath('/compare-stays', lang)}`,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'MAD',
      },
    };

    return {
      path: localizePath('/compare-stays', lang),
      basePath: '/compare-stays',
      lang,
      hasLocalizedRoutes: true,
      priority: lang === 'en' ? 0.9 : 0.85,
      lastUpdated: STAY_COMPARE_LAST_UPDATED,
      title: copy.seoTitle,
      description: copy.seoDescription,
      image: DEFAULT_OG_IMAGE,
      jsonLd,
      breadcrumbs: [
        { name: 'Home', item: '/' },
        { name: copy.navLabel, item: '/compare-stays' },
      ],
      faq: copy.faqs,
      h1: copy.heroH1,
      meta: {
        compareStaysHub: {
          subtitle: copy.heroSubtitle,
          sampleColumns: [
            String(stayA?.name || 'Sofitel Agadir Thalassa Sea & Spa'),
            String(stayB?.name || 'The View Agadir'),
          ],
          sampleRows,
          guideCards: copy.guideCards,
          sampleCaption: copy.sampleTableCaption,
          sampleNote: copy.sampleTableNote,
          guideHeading: copy.guideHeading,
        },
      },
    };
  });
}

/** Every indexable page on the website */
export function collectAllPages(): IndexablePage[] {
  return [
    ...collectStaticPages(),
    ...collectToolsPages(),
    ...collectCompareStaysPages(),
    ...collectBlogPages(),
    ...collectSearchIntentPages(),
    ...collectPlacePages(),
    ...collectThingsPages(),
  ];
}
