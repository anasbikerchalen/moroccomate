import { useState, useEffect, useMemo, useRef } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Heart, ChevronRight, MapPin, Compass, Stamp, Loader2, Scale, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SEO } from '../components/ui/SEO';
import { LanguageSwitcher } from '../components/ui/LanguageSwitcher';
import { LocalizedLink } from '../components/ui/LocalizedLink';
import { SiteFooter } from '../components/layout/SiteFooter';
import { useLangPath } from '../utils/localeRouting';
import { performSafeBack } from '../utils/backNavigation';
import { prefetchBackRoutes } from '../utils/prefetch';
import { CATEGORY_LABELS_I18N } from '../data/seo/i18nSeo';
import { buildPlaceSeo } from '../data/seo/seoEngine';
import DetailView from '../components/finder/DetailView';
import { useSavedStore } from '../state/savedStore';
import { useShopCompareStore } from '../state/shopCompareStore';
import FavoritesDrawer from '../components/finder/FavoritesDrawer';
import {
  getPlaceBySlug,
  getPlaceSlugById,
  getPlaceIndex,
  normalizePlaceCategory,
  PLACE_CATEGORY_LABEL,
  type PlaceUrlCategory,
} from '../listings/placeRoutes';
import { getListingRating, isListingHiddenOrUnverified } from '../listings/utils';
import { cityMap } from '../data/cities';
import logoImg from '../assets/images/logo.png';
import { getStayOwnerAnswer, getStayPriceMad } from '../engine/stayAdapter';
import { getCityPopularIntents, doesListingMatchIntent } from '../data/seo/searchIntents';
import { hasListingTranslations, localizeListing } from '../listings/translations';
import { getPlaceUiCopy, localizeCityName } from '../data/placeUiI18n';

import { getActivityByCityAndSlug } from '../things-to-do';
import { usePassportStore } from '../state/passportStore';
import {
  getDeckPlaceBySlug,
  pickCompassSuggestion,
  type DeckPlaceItem,
} from '../utils/listingDeckEngine';
import { playTactileSound, prefersReducedMotion } from '../utils/playfulFeedback';
import TiltPeekCard from '../components/listing-play/TiltPeekCard';
import QuickPeekDrawer from '../components/listing-play/QuickPeekDrawer';
import CompassRouletteCard from '../components/listing-play/CompassRouletteCard';
import CityDeckNavigator from '../components/listing-play/CityDeckNavigator';
import PassportModal from '../components/listing-play/PassportModal';
import StampToast from '../components/listing-play/StampToast';

/**
 * Morocco Finder — individual place page.
 * Route: /place/:city/:category/:slug  -> a real, shareable, indexable page
 * for every Eat / Sleep / Shopping listing. The URL uses the place NAME
 * (e.g. /place/marrakech/food/le-jardin), never a random id.
 */
export default function PlaceListingPage() {
  const { city, category: categoryParam, slug: rawSlug, categoryOrSlug } = useParams<{
    city: string;
    category?: string;
    slug?: string;
    categoryOrSlug?: string;
  }>();
  const { hash } = useLocation();
  const { t } = useTranslation();
  const { lang, navigateLang } = useLangPath();
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [passportOpen, setPassportOpen] = useState(false);
  const [peekPlace, setPeekPlace] = useState<DeckPlaceItem | null>(null);
  const [toastOpen, setToastOpen] = useState(false);
  const [isGoingBack, setIsGoingBack] = useState(false);
  const discoveryZoneRef = useRef<HTMLElement | null>(null);
  const compassRef = useRef<HTMLDivElement | null>(null);
  const backCleanupRef = useRef<(() => void) | null>(null);

  const bookmarks = useSavedStore((state) => state.bookmarks);
  const {
    items: compareItems,
    toggleCompare,
    isCompared,
    openCompareModal,
  } = useShopCompareStore();
  const passportEntries = usePassportStore((s) => s.entries);
  const recordVisit = usePassportStore((s) => s.recordVisit);
  const unlockStamp = usePassportStore((s) => s.unlockStamp);

  const cityKey = String(city || '').toLowerCase();

  // Synchronous resolution of category, slug, listing, and any needed canonical redirect
  const resolved = useMemo(() => {
    if (!cityKey) return { category: null, slug: undefined, listing: undefined, redirectUrl: null };

    // Case 1: 3-segment URL (/place/:city/:category/:slug)
    if (categoryParam && rawSlug) {
      const normalizedCat = normalizePlaceCategory(categoryParam);
      if (normalizedCat) {
        let found = getPlaceBySlug(cityKey, normalizedCat, rawSlug);
        let canonicalSlug = rawSlug;

        // If not found by slug, check if rawSlug was an internal listing ID
        if (!found) {
          const mappedSlug = getPlaceSlugById(cityKey, normalizedCat, rawSlug);
          if (mappedSlug) {
            found = getPlaceBySlug(cityKey, normalizedCat, mappedSlug);
            canonicalSlug = mappedSlug;
          }
        }

        const needsCanonicalRedirect =
          categoryParam.toLowerCase() !== normalizedCat || canonicalSlug !== rawSlug;

        return {
          category: normalizedCat,
          slug: canonicalSlug,
          listing: found,
          redirectUrl: needsCanonicalRedirect
            ? `/place/${cityKey}/${normalizedCat}/${canonicalSlug}`
            : null,
        };
      }
    }

    // Case 2: 2-segment URL (/place/:city/:categoryOrSlug)
    if (categoryOrSlug && !rawSlug) {
      // 2a. If it's a category synonym (e.g. /place/marrakech/sleep)
      const maybeCat = normalizePlaceCategory(categoryOrSlug);
      if (maybeCat) {
        return {
          category: maybeCat,
          slug: undefined,
          listing: undefined,
          redirectUrl: `/finder/${cityKey}/${maybeCat}`,
        };
      }

      // 2b. Search across all place categories synchronously for this slug or id
      const categories: PlaceUrlCategory[] = ['food', 'sleep', 'shopping'];
      for (const cat of categories) {
        let found = getPlaceBySlug(cityKey, cat, categoryOrSlug);
        let canonicalSlug = categoryOrSlug;
        if (!found) {
          const mappedSlug = getPlaceSlugById(cityKey, cat, categoryOrSlug);
          if (mappedSlug) {
            found = getPlaceBySlug(cityKey, cat, mappedSlug);
            canonicalSlug = mappedSlug;
          }
        }
        if (found) {
          return {
            category: cat,
            slug: canonicalSlug,
            listing: found,
            redirectUrl: `/place/${cityKey}/${cat}/${canonicalSlug}`,
          };
        }
      }

      // 2c. Check if it's a Things to Do activity
      const activity = getActivityByCityAndSlug(cityKey, categoryOrSlug);
      if (activity) {
        return {
          category: null,
          slug: activity.slug || categoryOrSlug,
          listing: undefined,
          redirectUrl: `/things/${cityKey}/${activity.slug || categoryOrSlug}`,
        };
      }
    }

    return { category: null, slug: undefined, listing: undefined, redirectUrl: null };
  }, [cityKey, categoryParam, rawSlug, categoryOrSlug]);

  const { category, slug, listing: rawListing, redirectUrl } = resolved;

  const listing = useMemo(
    () => (rawListing ? localizeListing(rawListing, lang) : undefined),
    [rawListing, lang]
  );

  // Execute canonical URL replacement in history without flashing "Place not found"
  useEffect(() => {
    if (redirectUrl) {
      navigateLang(redirectUrl, { replace: true });
    }
  }, [redirectUrl, navigateLang]);

  // Scroll smoothly to hash anchors (e.g. #menu) once the listing is mounted
  useEffect(() => {
    if (!listing || !hash) return;
    const id = hash.replace(/^#/, '');
    if (!id) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [listing, hash, slug]);

  // Warm lazy destination chunks while idle so Back responds immediately without Transition freeze
  useEffect(() => {
    const win = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => prefetchBackRoutes(), { timeout: 1200 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => prefetchBackRoutes(), 350);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    return () => {
      backCleanupRef.current?.();
    };
  }, []);

  // Contextually matched sibling places in the same city (neighborhood, price tier, property type, tags)
  const sisterPlaces = useMemo(() => {
    if (!cityKey || !category) return [];
    try {
      const index = getPlaceIndex(cityKey, category);
      const currentRaw = index.bySlug.get(slug || '');
      const currentNeighborhood = String(currentRaw?.neighborhood || '').toLowerCase().trim();
      const currentType = String(currentRaw?.type || '').toLowerCase().trim();
      const currentLifestyle = String(currentRaw?.lifestyle || '').toLowerCase().trim();
      const currentPriceMad = category === 'sleep' && currentRaw ? getStayPriceMad(currentRaw, cityKey) : 0;
      const currentTags = new Set(
        [
          ...(Array.isArray(currentRaw?.tags) ? currentRaw.tags : []),
          ...(Array.isArray(currentRaw?.vibeTags) ? currentRaw.vibeTags : []),
        ].map((x) => String(x).toLowerCase())
      );

      const candidates: Array<{
        id: string;
        slug: string;
        name: string;
        neighborhood?: string;
        rating?: number;
        pricingModel?: 'fixed' | 'negotiable' | 'mixed' | 'market_price';
        score: number;
      }> = [];

      for (const [s, rawEntry] of index.bySlug.entries()) {
        if (s === slug || isListingHiddenOrUnverified(rawEntry)) continue;
        const l = localizeListing(rawEntry, lang);
        const r = getListingRating(l);
        const rawPm = rawEntry?.pricingModel;
        const pricingModel =
          rawPm === 'fixed' || rawPm === 'negotiable' || rawPm === 'mixed' || rawPm === 'market_price'
            ? rawPm
            : undefined;

        let score = 0;
        const entryNeighborhood = String(rawEntry?.neighborhood || '').toLowerCase().trim();
        if (currentNeighborhood && entryNeighborhood && entryNeighborhood === currentNeighborhood) {
          score += 5;
        }
        const entryType = String(rawEntry?.type || '').toLowerCase().trim();
        if (currentType && entryType && entryType === currentType) {
          score += 4;
        }
        const entryLifestyle = String(rawEntry?.lifestyle || '').toLowerCase().trim();
        if (currentLifestyle && entryLifestyle && entryLifestyle === currentLifestyle) {
          score += 2.5;
        }
        if (category === 'sleep' && currentPriceMad > 0) {
          const entryMad = getStayPriceMad(rawEntry, cityKey);
          if (entryMad > 0) {
            const ratio = Math.max(currentPriceMad, entryMad) / Math.min(currentPriceMad, entryMad);
            if (ratio <= 1.35) score += 4;
            else if (ratio <= 1.6) score += 2;
            else if (ratio >= 2.8) score -= 2;
          }
        }
        const entryTags = [
          ...(Array.isArray(rawEntry?.tags) ? rawEntry.tags : []),
          ...(Array.isArray(rawEntry?.vibeTags) ? rawEntry.vibeTags : []),
        ];
        let tagOverlap = 0;
        for (const t of entryTags) {
          if (currentTags.has(String(t).toLowerCase())) tagOverlap += 1;
        }
        score += Math.min(tagOverlap, 4);
        if (r?.averageRating) {
          score += Math.min(Number(r.averageRating), 5) * 0.3;
        }

        candidates.push({
          id: String(rawEntry?.id || s),
          slug: s,
          name: l.name || l.title || 'Place',
          neighborhood: l.neighborhood,
          rating: r?.averageRating,
          pricingModel,
          score,
        });
      }

      return candidates
        .sort((a, b) => b.score - a.score)
        .slice(0, 6)
        .map(({ score: _score, ...rest }) => rest);
    } catch {
      return [];
    }
  }, [cityKey, category, slug, lang]);

  // High-intent search filter links for this city (only intents backed by >=3 places)
  const popularIntents = useMemo(() => {
    if (!cityKey || !category) return [];
    try {
      const candidates = getCityPopularIntents(cityKey, category, lang);
      const index = getPlaceIndex(cityKey, category);
      const allListings = Array.from(index.bySlug.values());
      return candidates
        .filter((intent) => {
          let matches = 0;
          for (const l of allListings) {
            if (isListingHiddenOrUnverified(l)) continue;
            if (doesListingMatchIntent(l, intent)) matches++;
            if (matches >= 3) return true;
          }
          return false;
        })
        .slice(0, 6);
    } catch {
      return [];
    }
  }, [cityKey, category, lang]);

  const totalStampsCount = useMemo(
    () => Object.values(passportEntries).filter((e) => e.stamped).length,
    [passportEntries]
  );

  const rawCityLabel = cityMap[cityKey]?.name || (cityKey ? cityKey.charAt(0).toUpperCase() + cityKey.slice(1).replace(/_/g, ' ') : 'Morocco');
  const cityLabel = localizeCityName(cityKey, rawCityLabel, lang);
  const ui = getPlaceUiCopy(lang);
  const placeName = listing ? (listing.name || listing.title || 'Place') : '';

  // Record visit in Passport once per listing load
  const lastRecordedVisitKeyRef = useRef<string | null>(null);
  useEffect(() => {
    if (!listing || !category || !slug) return;
    const visitKey = `${cityKey}:${category}:${slug}`;
    if (lastRecordedVisitKeyRef.current === visitKey) return;
    lastRecordedVisitKeyRef.current = visitKey;
    try {
      const prevVisits = Number(window.sessionStorage.getItem('mm_session_places') || '0');
      window.sessionStorage.setItem('mm_session_places', String(prevVisits + 1));
    } catch {
      // Ignore storage access errors
    }
    const r = getListingRating(listing);
    recordVisit({
      id: String(listing.id || slug),
      slug,
      city: cityKey,
      cityLabel,
      category,
      name: placeName,
      neighborhood: listing.neighborhood,
      rating: r?.averageRating,
      url: `/place/${cityKey}/${category}/${slug}`,
    });
    setToastOpen(false);
  }, [listing, category, slug, cityKey, cityLabel, placeName, recordVisit]);

  // Unlock Zellige Stamp when visitor scrolls down to the discovery section (suppress toast on 1st search landing)
  useEffect(() => {
    if (!listing || !category || !slug) return;
    const target = discoveryZoneRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          const r = getListingRating(listing);
          const { newlyStamped } = unlockStamp({
            id: String(listing.id || slug),
            slug,
            city: cityKey,
            cityLabel,
            category,
            name: placeName,
            neighborhood: listing.neighborhood,
            rating: r?.averageRating,
            url: `/place/${cityKey}/${category}/${slug}`,
          });
          let sessionPlaces = 1;
          try {
            sessionPlaces = Number(window.sessionStorage.getItem('mm_session_places') || '1');
          } catch {
            sessionPlaces = 1;
          }
          if (newlyStamped && sessionPlaces > 1) {
            playTactileSound('stamp');
            setToastOpen(true);
          }
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [listing, category, slug, cityKey, cityLabel, placeName, unlockStamp]);

  // Auto-hide StampToast after 5.5s
  useEffect(() => {
    if (!toastOpen) return;
    const timer = window.setTimeout(() => setToastOpen(false), 5500);
    return () => window.clearTimeout(timer);
  }, [toastOpen]);

  const cityStampCount = useMemo(
    () =>
      Object.values(passportEntries).filter(
        (e) => e.stamped && e.city === cityKey
      ).length,
    [passportEntries, cityKey]
  );

  // Not found fallback
  if (!listing) {
    return (
      <div className="min-h-screen bg-[#F5EFE6] text-[#1F241D] flex flex-col">
        <SEO title={t('place.notFoundTitle')} noIndex />
        <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">
          <h1 className="font-display text-3xl font-bold text-[#1F241D]">{t('place.notFoundTitle')}</h1>
          <p className="mt-2 text-sm text-[#615B52] max-w-sm">
            {t('place.notFoundDesc')}
          </p>
          <button
            type="button"
            onClick={() => navigateLang('/')}
            className="mt-6 inline-flex items-center gap-2 rounded-xl mm-btn-olive px-6 py-3 text-sm font-bold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            {t('place.backToHome')}
          </button>
        </div>
      </div>
    );
  }

  const categoryLabel = CATEGORY_LABELS_I18N[lang]?.[category!] || PLACE_CATEGORY_LABEL[category!];
  const isSleep = category === 'sleep';
  const ownerAnswer = isSleep ? getStayOwnerAnswer(listing, lang) : '';

  const seoBundle = buildPlaceSeo({
    listing,
    category: category!,
    cityKey,
    cityLabel: rawCityLabel,
    slug: slug!,
    lang,
    ownerAnswer,
  });

  const handleBack = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (isGoingBack) return;
    backCleanupRef.current?.();
    const targetCategory = category || 'food';
    backCleanupRef.current = performSafeBack({
      fallbackPath: `/finder/${cityKey}/${targetCategory}`,
      navigateLang,
      onPendingChange: setIsGoingBack,
    });
  };

  const isUnverifiedListing = isListingHiddenOrUnverified(listing);

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#1F241D] flex flex-col">
      <SEO
        title={seoBundle.title}
        description={seoBundle.description}
        canonical={seoBundle.canonical}
        type="website"
        image={seoBundle.image}
        schemaType={seoBundle.schemaType}
        schemaData={seoBundle.schemaData}
        faq={seoBundle.faq}
        breadcrumbs={seoBundle.breadcrumbs}
        noIndex={isUnverifiedListing}
        disableHreflang={!hasListingTranslations(listing.id)}
      />

      {/* Minimal header: back navigation + wordmark */}
      <header className="sticky top-0 z-40 bg-[#F5EFE6]/95 backdrop-blur-sm border-b border-[#E6DCCB]">
        <div className="mx-auto w-full max-w-6xl flex items-center justify-between gap-2 px-3 py-2 sm:px-6 sm:py-3 lg:px-8">
          <button
            type="button"
            onClick={handleBack}
            aria-busy={isGoingBack}
            className="min-h-[40px] inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 mm-icon-tile !rounded-2xl text-xs sm:text-sm font-bold text-[#1F241D] hover:border-[#5E6D3B] cursor-pointer active:scale-95 shrink-0"
            title={t('place.backToListings')}
          >
            {isGoingBack ? (
              <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#5E6D3B] animate-spin shrink-0" />
            ) : (
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1F241D] rtl:rotate-180 shrink-0" />
            )}
            <span>{t('common.back')}</span>
          </button>
          <LocalizedLink to="/" className="flex items-center gap-1.5 sm:gap-2 shrink-0 min-w-0">
            <img src={logoImg} alt="Moroccan Mate logo" className="w-6 h-6 sm:w-7 sm:h-7 object-contain shrink-0" />
            <span className="font-display text-sm sm:text-base font-bold text-[#1F241D] whitespace-nowrap">Moroccan Mate</span>
          </LocalizedLink>
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LanguageSwitcher compact />
            <button
              type="button"
              onClick={() => {
                playTactileSound('tick');
                setPassportOpen(true);
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 mm-icon-tile !rounded-2xl hover:border-[#5E6D3B] cursor-pointer text-[#1F241D]"
              aria-label={ui.play.openPassportAria}
              title={ui.play.openPassportAria}
            >
              <Stamp className="w-3.5 h-3.5 text-[#5E6D3B]" />
              <span className="font-sans text-xs font-semibold">{ui.play.passport}</span>
              {totalStampsCount > 0 && (
                <span className="bg-[#1F241D] text-[#F5D782] text-[10px] font-bold px-1.5 py-0.2 rounded-full leading-none tabular-nums">
                  {totalStampsCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                playTactileSound('tick');
                setFavoritesOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 mm-icon-tile !rounded-2xl hover:border-[#5E6D3B] cursor-pointer text-[#1F241D]"
              aria-label={t('common.viewSaved')}
              title={t('common.viewSaved')}
            >
              <Heart className={`w-3.5 h-3.5 ${bookmarks.length > 0 ? 'text-[#5E6D3B] fill-[#5E6D3B]' : 'text-[#615B52]'}`} />
              <span className="font-sans text-xs font-semibold hidden sm:inline">{t('common.saved')}</span>
              {bookmarks.length > 0 && (
                <span className="bg-[#5E6D3B] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full leading-none tabular-nums">
                  {bookmarks.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Crawlable Breadcrumbs */}
      <div className="w-full bg-[#FFFDF9]/90 border-b border-[#E6DCCB] mb-4 sm:mb-5">
        <nav aria-label="Breadcrumb" className="mx-auto w-full max-w-6xl px-4 py-2 sm:px-6 lg:px-8 text-xs text-[#5E5448] flex items-center gap-1.5 flex-wrap">
          <LocalizedLink to="/" className="hover:text-[#5E6D3B] font-medium transition-colors">{t('common.home')}</LocalizedLink>
          <ChevronRight className="w-3 h-3 text-stone-400 rtl:rotate-180 shrink-0" />
          <LocalizedLink to={`/finder/${cityKey}/${category}`} className="hover:text-[#5E6D3B] font-medium transition-colors">
            {categoryLabel} · {cityLabel}
          </LocalizedLink>
          <ChevronRight className="w-3 h-3 text-stone-400 rtl:rotate-180 shrink-0" />
          <span className="text-[#1F241D] font-semibold truncate max-w-[240px] sm:max-w-none">{placeName}</span>
        </nav>
        {cityKey === 'agadir' &&
          category === 'sleep' &&
          /taghazout|imi ouaddar/i.test(`${listing?.neighborhood || ''} ${listing?.name || ''}`) && (
            <div className="mx-auto w-full max-w-6xl px-4 pb-2 sm:px-6 lg:px-8 text-xs text-[#615B52] flex items-center gap-2 flex-wrap">
              <MapPin className="w-3.5 h-3.5 text-[#C85A32] shrink-0" />
              <span>
                {lang === 'fr'
                  ? 'Près d’Agadir (~25 min au nord, côte de Taghazout Bay)'
                  : lang === 'es'
                    ? 'Cerca de Agadir (~25 min al norte, costa de Taghazout Bay)'
                    : lang === 'de'
                      ? 'Nahe Agadir (~25 Min. nördlich, Küste Taghazout Bay)'
                      : lang === 'ar'
                        ? 'بالقرب من أكادير (~25 دقيقة شمالاً، ساحل تغازوت باي)'
                        : 'Located near Agadir (~25 min north on the Taghazout Bay coast)'}
              </span>
              <LocalizedLink
                to="/finder/taghazout/sleep"
                className="font-semibold text-[#5E6D3B] underline hover:text-[#1F241D]"
              >
                {lang === 'fr'
                  ? 'Voir les séjours à Taghazout'
                  : lang === 'es'
                    ? 'Ver alojamientos en Taghazout'
                    : lang === 'de'
                      ? 'Unterkünfte in Taghazout ansehen'
                      : lang === 'ar'
                        ? 'تصفح الإقامات في تغازوت'
                        : 'Browse Taghazout stays'}
              </LocalizedLink>
            </div>
          )}
      </div>

      {/* Main content: the full place detail */}
      <motion.main
        key={`${cityKey}-${category}-${slug}`}
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="w-full flex-1"
      >
        <DetailView item={listing} onBack={handleBack} category={category} />

        {/* Interactive Discovery & Crawlable Internal Linking Network */}
        <section
          ref={discoveryZoneRef}
          id="listing-play-discovery-zone"
          className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 border-t border-[#E6DCCB] mt-12 space-y-8"
        >
          {/* Mobile Traveler Passport Entry (kept out of crowded mobile top bar) */}
          <div className="sm:hidden">
            <button
              type="button"
              onClick={() => {
                playTactileSound('tick');
                setPassportOpen(true);
              }}
              className="w-full flex items-center justify-between gap-3 px-4 py-3 mm-tactile-card mm-tactile-card-interactive !rounded-2xl cursor-pointer text-start"
              aria-label={ui.play.openPassportAria}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-[#EEF2E6] border border-[#D4DEC2] flex items-center justify-center shrink-0">
                  <Stamp className="w-4 h-4 text-[#5E6D3B]" />
                </span>
                <div className="min-w-0">
                  <span className="block font-serif text-sm font-bold text-[#1F241D]">{ui.play.travelerPassport}</span>
                  <span className="block text-[11px] text-[#615B52] truncate">
                    {totalStampsCount > 0
                      ? ui.play.placesStamped(totalStampsCount)
                      : ui.play.collectStamps}
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#5E6D3B] text-white text-[11px] font-bold shrink-0 tabular-nums">
                {totalStampsCount > 0 ? `${totalStampsCount} ★` : ui.play.openLabel}
              </span>
            </button>
          </div>

          {/* 1. Booklet City Deck Swipe Bar (Prev / Next in City) */}
          {category && slug && (
            <CityDeckNavigator
              cityKey={cityKey}
              cityLabel={cityLabel}
              category={category}
              categoryLabel={categoryLabel}
              currentSlug={slug}
              onQuickPeek={setPeekPlace}
            />
          )}

          {/* 2. Interactive Moroccan Brass Compass Roulette */}
          {category && slug && (
            <CompassRouletteCard
              sectionRef={compassRef}
              cityKey={cityKey}
              cityLabel={cityLabel}
              currentCategory={category}
              currentSlug={slug}
              onQuickPeek={setPeekPlace}
            />
          )}

          {category === 'food' ? (
            <div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#5E6D3B]">{t('place.planYourTrip')}</p>
                  <h2 className="font-serif text-2xl font-bold text-[#1F241D] mt-1">
                    {t('place.completeJourney', { city: cityLabel })}
                  </h2>
                </div>
                <LocalizedLink
                  to={`/finder/${cityKey}/food`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5E6D3B] hover:text-[#4B582E] transition-colors"
                >
                  <span>{t('place.exploreAllDining', { city: cityLabel })}</span>
                  <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </LocalizedLink>
              </div>

              {/* 3 Complementary Trip Pillars with 3D Tilt + Quick Peek */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <TiltPeekCard
                  className="rounded-2xl"
                  quickPeekLabel={ui.play.peekStay(cityLabel)}
                  onQuickPeek={() => {
                    const pick = pickCompassSuggestion({ cityKey, filterCategory: 'sleep', lang });
                    if (pick) setPeekPlace(pick);
                  }}
                >
                  <LocalizedLink
                    to={`/finder/${cityKey}/sleep`}
                    className="h-full p-5 mm-tactile-card mm-tactile-card-interactive !rounded-2xl flex flex-col justify-between group"
                  >
                    <div>
                      <span className="text-2xl mb-2 block">🛏️</span>
                      <h3 className="font-serif text-lg font-semibold text-[#1F241D] group-hover:text-[#5E6D3B] transition-colors">
                        {t('place.whereToStay')}
                      </h3>
                      <p className="text-xs text-[#615B52] mt-1.5 leading-relaxed">
                        {t('place.whereToStayDesc', { city: cityLabel })}
                      </p>
                    </div>
                    <span className="mt-4 text-xs font-bold text-[#5E6D3B] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      {t('place.exploreStays')} <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </span>
                  </LocalizedLink>
                </TiltPeekCard>

                <TiltPeekCard
                  className="rounded-2xl"
                  quickPeekLabel={ui.play.peekActivity(cityLabel)}
                  onQuickPeek={() => {
                    const pick = pickCompassSuggestion({ cityKey, filterCategory: 'things', lang });
                    if (pick) setPeekPlace(pick);
                  }}
                >
                  <LocalizedLink
                    to={`/finder/${cityKey}/things-to-do`}
                    className="h-full p-5 mm-tactile-card mm-tactile-card-interactive !rounded-2xl flex flex-col justify-between group"
                  >
                    <div>
                      <span className="text-2xl mb-2 block">✨</span>
                      <h3 className="font-serif text-lg font-semibold text-[#1F241D] group-hover:text-[#5E6D3B] transition-colors">
                        {t('place.thingsToDo')}
                      </h3>
                      <p className="text-xs text-[#615B52] mt-1.5 leading-relaxed">
                        {t('place.thingsToDoDesc', { city: cityLabel })}
                      </p>
                    </div>
                    <span className="mt-4 text-xs font-bold text-[#5E6D3B] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      {t('place.exploreActivities')} <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </span>
                  </LocalizedLink>
                </TiltPeekCard>

                <TiltPeekCard
                  className="rounded-2xl"
                  quickPeekLabel={ui.play.peekShop(cityLabel)}
                  onQuickPeek={() => {
                    const pick = pickCompassSuggestion({ cityKey, filterCategory: 'shopping', lang });
                    if (pick) setPeekPlace(pick);
                  }}
                >
                  <LocalizedLink
                    to={`/finder/${cityKey}/shopping`}
                    className="h-full p-5 mm-tactile-card mm-tactile-card-interactive !rounded-2xl flex flex-col justify-between group"
                  >
                    <div>
                      <span className="text-2xl mb-2 block">🛍️</span>
                      <h3 className="font-serif text-lg font-semibold text-[#1F241D] group-hover:text-[#5E6D3B] transition-colors">
                        {t('place.artisanShopping')}
                      </h3>
                      <p className="text-xs text-[#615B52] mt-1.5 leading-relaxed">
                        {t('place.artisanShoppingDesc', { city: cityLabel })}
                      </p>
                    </div>
                    <span className="mt-4 text-xs font-bold text-[#5E6D3B] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      {t('place.exploreShopping')} <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </span>
                  </LocalizedLink>
                </TiltPeekCard>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#5E6D3B]">{t('place.discoverMore')}</p>
                  <h2 className="font-serif text-2xl font-bold text-[#1F241D] mt-1">
                    {t('place.moreInCategory', { category: categoryLabel, city: cityLabel })}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {category === 'shopping' && compareItems.length > 0 && (
                    <button
                      type="button"
                      onClick={openCompareModal}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#173042] text-white text-xs font-bold shadow-2xs hover:bg-[#1f3f56] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Scale className="w-3.5 h-3.5 text-[#F5D782]" />
                      <span className="tabular-nums">
                        {ui.shop.actions.compareShop} ({compareItems.length}/3)
                      </span>
                    </button>
                  )}
                  <LocalizedLink
                    to={`/finder/${cityKey}/${category}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5E6D3B] hover:text-[#4B582E] transition-colors"
                  >
                    <span>{t('place.viewAllInCity', { city: cityLabel, category: categoryLabel.toLowerCase() })}</span>
                    <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </LocalizedLink>
                </div>
              </div>

              {/* Sibling place cards with 3D Tilt + Quick Peek */}
              {sisterPlaces.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sisterPlaces.map((sibling) => {
                    const siblingCompared = category === 'shopping' && isCompared(sibling.id);
                    const pricingBadgeLabel = sibling.pricingModel
                      ? ui.shop.pricingModels[sibling.pricingModel]
                      : undefined;
                    const pricingBadgeStyle =
                      sibling.pricingModel === 'fixed'
                        ? 'text-[#3E4A24] bg-[#EEF2E6] border-[#D4DEC2]'
                        : sibling.pricingModel === 'negotiable'
                          ? 'text-[#9A3F1F] bg-[#FAF0EA] border-[#E8CBB8]'
                          : sibling.pricingModel === 'mixed'
                            ? 'text-[#8C6218] bg-[#FAF6EC] border-[#E6D6B3]'
                            : 'text-[#524639] bg-[#F5F1E9] border-[#E0D6C6]';

                    return (
                      <TiltPeekCard
                        key={sibling.slug}
                        className="rounded-2xl"
                        quickPeekLabel={ui.play.quickPeekAria(sibling.name)}
                        onQuickPeek={() => {
                          const full = category ? getDeckPlaceBySlug(cityKey, category, sibling.slug, lang) : null;
                          if (full) setPeekPlace(full);
                        }}
                      >
                        <div className="h-full p-4 mm-tactile-card mm-tactile-card-interactive !rounded-2xl flex flex-col justify-between group">
                          <LocalizedLink
                            to={`/place/${cityKey}/${category}/${sibling.slug}`}
                            onClick={() => playTactileSound('tick')}
                            className="block flex-1 pr-14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E6D3B] rounded-lg"
                          >
                            <h3 className="font-serif text-base font-semibold text-[#1F241D] group-hover:text-[#5E6D3B] transition-colors line-clamp-1">
                              {sibling.name}
                            </h3>
                            {sibling.neighborhood && (
                              <p className="text-xs text-[#615B52] mt-1 flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-[#5E6D3B] shrink-0" />
                                <span className="truncate">{sibling.neighborhood}</span>
                              </p>
                            )}
                          </LocalizedLink>

                          {(sibling.rating || (category === 'shopping' && (pricingBadgeLabel || sibling.id))) && (
                            <div className="mt-3 pt-2.5 border-t border-[#E6DCCB]/70 flex items-center justify-between gap-2 flex-wrap">
                              <div className="flex items-center gap-2 min-w-0 flex-wrap">
                                {sibling.rating && (
                                  <span className="text-xs font-bold text-[#B77431] tabular-nums whitespace-nowrap">
                                    ★ {sibling.rating}
                                  </span>
                                )}
                                {category === 'shopping' && pricingBadgeLabel && (
                                  <span
                                    className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-semibold whitespace-nowrap ${pricingBadgeStyle}`}
                                  >
                                    {pricingBadgeLabel}
                                  </span>
                                )}
                              </div>

                              {category === 'shopping' && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    playTactileSound('tick');
                                    toggleCompare({
                                      id: sibling.id,
                                      city: cityKey,
                                      name: sibling.name,
                                    });
                                  }}
                                  aria-pressed={siblingCompared}
                                  aria-label={`${siblingCompared ? ui.shop.actions.comparedShop : ui.shop.actions.compareShop} ${sibling.name}`}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors shrink-0 cursor-pointer whitespace-nowrap ${
                                    siblingCompared
                                      ? 'bg-[#173042] border-[#173042] text-white'
                                      : 'bg-[#FAF7F2] border-[#E6DCCB] text-[#5C4E3E] hover:border-[#173042] hover:text-[#173042]'
                                  }`}
                                >
                                  {siblingCompared ? (
                                    <Check className="w-3 h-3 text-[#F5D782]" />
                                  ) : (
                                    <Scale className="w-3 h-3" />
                                  )}
                                  <span>
                                    {siblingCompared
                                      ? ui.shop.actions.comparedShop
                                      : `+ ${ui.shop.actions.compareShop}`}
                                  </span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </TiltPeekCard>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* City category & search intent cross-links */}
          <div className="mm-tactile-card !rounded-2xl p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#615B52] flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#5E6D3B]" />
              {t('place.exploreByCategory', { city: cityLabel })}
            </h3>
            <div className="flex flex-wrap gap-2 pt-1">
              <LocalizedLink to={`/finder/${cityKey}/food`} className="mm-btn-sand px-3 py-1.5 rounded-xl text-xs font-medium hover:text-[#5E6D3B]">
                🍽️ {t('place.foodIn', { city: cityLabel })}
              </LocalizedLink>
              <LocalizedLink to={`/finder/${cityKey}/sleep`} className="mm-btn-sand px-3 py-1.5 rounded-xl text-xs font-medium hover:text-[#5E6D3B]">
                🛏️ {t('place.staysIn', { city: cityLabel })}
              </LocalizedLink>
              <LocalizedLink to={`/finder/${cityKey}/things-to-do`} className="mm-btn-sand px-3 py-1.5 rounded-xl text-xs font-medium hover:text-[#5E6D3B]">
                ✨ {t('place.thingsIn', { city: cityLabel })}
              </LocalizedLink>
              <LocalizedLink to={`/finder/${cityKey}/shopping`} className="mm-btn-sand px-3 py-1.5 rounded-xl text-xs font-medium hover:text-[#5E6D3B]">
                🛍️ {t('place.shoppingIn', { city: cityLabel })}
              </LocalizedLink>
              {popularIntents.map((pi) => (
                <LocalizedLink
                  key={pi.slug}
                  to={`/finder/${cityKey}/${category}/${pi.slug}`}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#EEF2E6] text-[#3E4A24] hover:bg-[#5E6D3B] hover:text-white border border-[#D4DEC2] transition-colors"
                >
                  {pi.icon} {pi.label} · {cityLabel}
                </LocalizedLink>
              ))}
            </div>
          </div>

          {/* Editorial verification & correction notice */}
          <div className="mm-tactile-card !rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#615B52]">
            <span>
              {(() => {
                const rawUpdated =
                  (typeof listing?.ui?.menu?.lastUpdated === 'string' && listing.ui.menu.lastUpdated.trim()) ||
                  (typeof listing?.menu?.lastUpdated === 'string' && listing.menu.lastUpdated.trim()) ||
                  (typeof listing?.lastUpdated === 'string' && listing.lastUpdated.trim()) ||
                  '';
                if (rawUpdated) {
                  return lang === 'fr'
                    ? `Dernière mise à jour : ${rawUpdated}`
                    : lang === 'es'
                      ? `Última actualización: ${rawUpdated}`
                      : lang === 'de'
                        ? `Zuletzt aktualisiert: ${rawUpdated}`
                        : lang === 'ar'
                          ? `آخر تحديث: ${rawUpdated}`
                          : `Last updated: ${rawUpdated}`;
                }
                return lang === 'fr'
                  ? 'Fiche éditoriale indépendante Moroccan Mate'
                  : lang === 'es'
                    ? 'Ficha editorial independiente de Moroccan Mate'
                    : lang === 'de'
                      ? 'Unabhängiger Eintrag von Moroccan Mate'
                      : lang === 'ar'
                        ? 'دليل تحريري مستقل من Moroccan Mate'
                        : 'Independent Moroccan Mate editorial listing';
              })()}
            </span>
            <LocalizedLink
              to="/contact"
              className="font-semibold text-[#5E6D3B] hover:text-[#4B582E] underline underline-offset-2 transition-colors"
            >
              {lang === 'fr'
                ? 'Signaler une mise à jour ou erreur'
                : lang === 'es'
                  ? 'Reportar un cambio o error'
                  : lang === 'de'
                    ? 'Änderung oder Fehler melden'
                    : lang === 'ar'
                      ? 'الإبلاغ عن تحديث أو خطأ'
                      : 'Report an update or correction'}
            </LocalizedLink>
          </div>
        </section>
      </motion.main>

      <SiteFooter
        variant="compact"
        contextLabel={`${categoryLabel} · ${listing.neighborhood || cityLabel} · ${cityLabel}`}
      />

      {/* Favorites Drawer */}
      <FavoritesDrawer isOpen={favoritesOpen} onClose={() => setFavoritesOpen(false)} />

      {/* Interactive Quick-Peek Drawer */}
      <QuickPeekDrawer
        place={peekPlace}
        onClose={() => setPeekPlace(null)}
        onSpinAnother={() => {
          if (!peekPlace) return;
          const nextPick = pickCompassSuggestion({
            cityKey,
            filterCategory: peekPlace.category,
            excludeSlug: slug,
            excludeCategory: category || undefined,
            lastPickedSlug: peekPlace.slug,
            lang,
          });
          if (nextPick) setPeekPlace(nextPick);
        }}
      />

      {/* Traveler Passport Modal */}
      <PassportModal
        isOpen={passportOpen}
        onClose={() => setPassportOpen(false)}
        currentCityKey={cityKey}
        currentCityLabel={cityLabel}
        onSpinCompass={() => {
          compassRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }}
      />

      {/* Stamp Unlock Toast */}
      <StampToast
        visible={toastOpen}
        placeName={placeName}
        cityLabel={cityLabel}
        cityStampCount={cityStampCount}
        onOpenPassport={() => {
          setToastOpen(false);
          setPassportOpen(true);
        }}
        onDismiss={() => setToastOpen(false)}
      />
    </div>
  );
}
