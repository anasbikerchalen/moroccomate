// src/components/finder/ShopDetailView.tsx
// Unified Shop Detail broadsheet — localized across 5 languages, using the
// consolidated ShopTemplateView without eagerly pulling all 27 shop city bundles.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { buildDirectionsUrl } from '../../utils/mapsUrls';
import {
  MapPin,
  ShoppingBag,
  ShieldCheck,
  Award,
  Globe,
  Phone,
  Truck,
  Accessibility,
  Hammer,
  Tag,
  Clock,
  Map,
  MessageSquareText,
  HelpCircle,
  Compass,
  Handshake,
  Sparkles,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { adaptToTemplateShop } from '../../engine/shopTemplateAdapter';
import { enrichShopTags } from '../../engine/shopTagRules';
import { ShopListing as LegacyShopListing } from '../../listings/types';
import { loadCityListings } from '../../listings/asyncLoader';
import { useSavedStore } from '../../state/savedStore';
import { useConsentStore } from '../../state/consentStore';
import { ShopTemplateView } from './shop-template/ShopTemplateView';
import { buildPlaceFaqs } from '../../data/seo/faqEngine';
import { useLangPath } from '../../utils/localeRouting';
import { getPlaceUiCopy, localizeCityName, localizeDayName } from '../../data/placeUiI18n';
import { getShopStatus } from '../../utils/timeEngine';
import { extractHeroPlaceTypes } from '../../utils/listingHeroAspects';
import ListingHeroHeader, {
  WhatsAppIcon,
  type HeroFeatureChip,
  type HeroMetadataItem,
} from './ListingHeroHeader';
import ListingSectionNavigator, { type ListingNavigatorItem } from './ListingSectionNavigator';
import { hasVerifiedReviews, hasVerifiedWorries } from './listingNavUtils';
import type { ReviewSource } from '../../types/reviews';
import { getAvailableOriginNeighborhoods, isJemaaElFnaListing } from '../../move-around';
import { MoveAroundDrawer } from '../move-around/MoveAroundDrawer';
import { evaluateShopFit } from '../../engine/shopFitEngine';
import { getShopFitUiCopy } from '../../data/shopFitI18n';
import {
  getShopFitProfileInput,
  hasActiveShopFitProfile,
  useShopFitStore,
} from '../../state/shopFitStore';
import type { ShopFitAlternative, ShopFitBubbleId } from '../../types/shopFit';
import { ShopFitFloatingDock, ShopFitTriggerCard } from './shop/ShopFitTriggerCard';
import { ShopFitModal, type ShopFitModalStep } from './shop/ShopFitModal';
import { ShopCompareModal } from './shop/ShopCompareModal';
import { useShopCompareStore } from '../../state/shopCompareStore';

interface ShopDetailViewProps {
  item: LegacyShopListing;
  onBack: () => void;
}

export default function ShopDetailView({ item: passedItem }: ShopDetailViewProps) {
  const { lang, navigateLang } = useLangPath();
  const ui = useMemo(() => getPlaceUiCopy(lang), [lang]);
  const fitCopy = useMemo(() => getShopFitUiCopy(lang), [lang]);
  const { toggleBookmark, isBookmarked } = useSavedStore();
  const {
    items: compareItems,
    toggleCompare,
    isCompared,
    openCompareModal,
  } = useShopCompareStore();
  const consentStatus = useConsentStore((s) => s.status);
  const [selectedReviewSource, setSelectedReviewSource] = useState<ReviewSource | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [moveAroundOpen, setMoveAroundOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [fitModalOpen, setFitModalOpen] = useState(false);
  const [fitModalStep, setFitModalStep] = useState<ShopFitModalStep>(1);
  const [isFitHeroVisible, setIsFitHeroVisible] = useState(true);
  const [cityShopListings, setCityShopListings] = useState<LegacyShopListing[]>([]);
  const fitHeroRef = useRef<HTMLDivElement | null>(null);

  const {
    selectedBubbles,
    quickCheckMode,
    answers,
    completedAt,
    setSelectedBubbles,
    setQuickCheckMode,
  } = useShopFitStore();

  useEffect(() => {
    if (!isScheduleOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && target.closest('[data-schedule-container="true"]')) return;
      setIsScheduleOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsScheduleOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isScheduleOpen]);

  // Preserve localized fields on passedItem while deriving read-time domain/tags
  const legacyItem = useMemo<LegacyShopListing>(
    () => enrichShopTags(passedItem) as LegacyShopListing,
    [passedItem]
  );

  // Bridge: collected shop data → modular template schema (localized)
  const shop = useMemo(() => adaptToTemplateShop(legacyItem, lang), [legacyItem, lang]);
  const isEssentials = shop.shop_domain === 'essentials';

  const shopCityKey = String(legacyItem?.city || shop.city || '').toLowerCase();
  const shopNeighborhood = String(shop.neighborhood || legacyItem?.neighborhood || '');
  const showJemaaTransportCta = useMemo(
    () => isJemaaElFnaListing(shopCityKey, shopNeighborhood),
    [shopCityKey, shopNeighborhood]
  );
  const moveAroundOrigins = useMemo(() => {
    if (!shopCityKey || !shopNeighborhood) return [];
    return getAvailableOriginNeighborhoods(shopCityKey, shopNeighborhood);
  }, [shopCityKey, shopNeighborhood]);
  const showMoveAroundCta = showJemaaTransportCta || moveAroundOrigins.length > 0;

  const shopFaqs = useMemo(
    () => buildPlaceFaqs({ listing: legacyItem, category: 'shopping', cityLabel: shop.city, lang }),
    [legacyItem, shop.city, lang]
  );

  const idString = String(legacyItem?.id || '');
  const bookmarked = isBookmarked(idString);
  const isVerified = legacyItem?.isVerified;
  const isLocalFavorite = legacyItem?.isLocalFavorite;

  const shopReviewsData = shop.reviewsData || legacyItem?.reviewsData;

  const hasFitProfile = useMemo(
    () => hasActiveShopFitProfile({ answers, completedAt }),
    [answers, completedAt]
  );

  const localizedCityLabel = useMemo(
    () => localizeCityName(String(legacyItem?.city || ''), shop.city, lang),
    [legacyItem?.city, shop.city, lang]
  );

  useEffect(() => {
    setFitModalOpen(false);
  }, [idString]);

  useEffect(() => {
    const el = fitHeroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const onScroll = () => setIsFitHeroVisible(window.scrollY < 460);
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsFitHeroVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [idString]);

  useEffect(() => {
    if (!hasFitProfile && !fitModalOpen) return;
    let active = true;
    const cityKey = String(legacyItem?.city || shop.city || 'marrakech').toLowerCase();
    loadCityListings(cityKey, 'shopping')
      .then((list) => {
        if (active && Array.isArray(list)) {
          setCityShopListings(list as LegacyShopListing[]);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [hasFitProfile, fitModalOpen, legacyItem?.city, shop.city]);

  const fitEvaluation = useMemo(() => {
    if (!hasFitProfile && !fitModalOpen) return null;
    return evaluateShopFit(
      legacyItem,
      getShopFitProfileInput({ selectedBubbles, quickCheckMode, answers }),
      {
        cityListings: cityShopListings,
        includeAlternatives: true,
        alternativeLimit: 3,
      }
    );
  }, [hasFitProfile, fitModalOpen, legacyItem, selectedBubbles, quickCheckMode, answers, cityShopListings]);

  const handleOpenStartQuiz = () => {
    setFitModalStep(1);
    setFitModalOpen(true);
  };

  const handleOpenQuickCheck = () => {
    setQuickCheckMode(true);
    setFitModalStep(2);
    setFitModalOpen(true);
  };

  const handleQuickTopicClick = (bubbleId: ShopFitBubbleId) => {
    setSelectedBubbles([bubbleId]);
    setFitModalStep(2);
    setFitModalOpen(true);
  };

  const handleOpenResults = () => {
    setFitModalStep(3);
    setFitModalOpen(true);
  };

  const handleOpenEditPriorities = () => {
    setFitModalStep(1);
    setFitModalOpen(true);
  };

  const handleNavigateAlternative = (alt: ShopFitAlternative) => {
    if (!alt?.placeUrl) return;
    navigateLang(alt.placeUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `${shop.name} — Moroccan Mate`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const directionsUrl = useMemo(() => {
    return buildDirectionsUrl({
      googleMapsUrl: shop.directions_url,
      lat: shop.latitude,
      lng: shop.longitude,
      query: `${shop.name}, ${shop.city}, Morocco`,
    });
  }, [shop.directions_url, shop.latitude, shop.longitude, shop.name, shop.city]);

  const handleDirectionsClick = () => {
    window.open(directionsUrl, '_blank', 'noopener,noreferrer');
  };

  const categoryBadge = shop.shop_type?.name || ui.shop.shopTypes.default;

  const pricingKey = (legacyItem?.pricingModel || 'fixed') as keyof typeof ui.shop.pricingModels;
  const pricingLabel = ui.shop.pricingModels[pricingKey] || ui.shop.pricingModels.fixed;

  const priceLevelMap = {
    budget: ui.shop.priceLevels.budget,
    'mid-range': ui.shop.priceLevels.midRange,
    premium: ui.shop.priceLevels.premium,
    luxury: ui.shop.priceLevels.luxury,
  };
  const priceLevelLabel = legacyItem?.priceLevel ? priceLevelMap[legacyItem.priceLevel] : undefined;

  const cleanWebsite = useMemo(() => {
    if (!legacyItem?.website || legacyItem.website === 'not-available') return undefined;
    return legacyItem.website.startsWith('http')
      ? legacyItem.website
      : `https://${legacyItem.website}`;
  }, [legacyItem?.website]);

  const cleanInstagram = useMemo(() => {
    if (!legacyItem?.instagram || legacyItem.instagram === 'not-available') return undefined;
    return legacyItem.instagram.startsWith('http')
      ? legacyItem.instagram
      : `https://instagram.com/${legacyItem.instagram.replace('@', '')}`;
  }, [legacyItem?.instagram]);

  const cleanPhoneForTel = legacyItem?.phoneNumber
    ? legacyItem.phoneNumber.replace(/[^0-9+]/g, '')
    : '';

  const cleanWhatsapp = legacyItem?.whatsappNumber
    ? legacyItem.whatsappNumber.replace(/[^0-9]/g, '')
    : '';

  const shopHoursEntries = useMemo(() => {
    if (Array.isArray(legacyItem?.openingHours) && legacyItem.openingHours.length > 0) {
      return legacyItem.openingHours;
    }
    if (Array.isArray(shop.opening_hours?.schedule) && shop.opening_hours.schedule.length > 0) {
      return shop.opening_hours.schedule.map((entry) => ({
        day: entry.day_label,
        hours: entry.is_closed
          ? ui.shop.sections.closedLabel
          : entry.raw_hours || `${entry.open_time} - ${entry.close_time}`,
      }));
    }
    return [];
  }, [legacyItem?.openingHours, shop.opening_hours, ui.shop.sections.closedLabel]);

  const liveShopStatus = useMemo(
    () =>
      getShopStatus(
        shopHoursEntries,
        legacyItem?.fridayHours,
        legacyItem?.ramadanHours,
        new Date(),
        lang
      ),
    [shopHoursEntries, legacyItem?.fridayHours, legacyItem?.ramadanHours, lang]
  );

  const isShopOpenNow =
    liveShopStatus.status === 'open' ||
    liveShopStatus.status === 'closes_soon' ||
    liveShopStatus.status === 'ramadan_night';
  const hasHoursSchedule = shopHoursEntries.length > 0;

  const shopMetadata: HeroMetadataItem[] = [
    {
      id: 'location',
      icon: <MapPin className="w-4 h-4 text-[#C85A32] shrink-0" />,
      label: `${shop.city}, ${ui.hero.morocco}`,
      sublabel: shop.neighborhood ? `· ${shop.neighborhood}` : undefined,
    },
    {
      id: 'pricing',
      icon: <Tag className="w-4 h-4 text-[#C85A32] shrink-0" />,
      label: priceLevelLabel ? `${pricingLabel} (${priceLevelLabel})` : pricingLabel,
    },
    ...(hasHoursSchedule || legacyItem?.bestTimeToVisit
      ? [
          {
            id: 'hours',
            icon: (
              <Clock
                className={cn(
                  'w-4 h-4 shrink-0',
                  isShopOpenNow ? 'text-[#1F5A3B]' : 'text-stone-500'
                )}
              />
            ),
            label:
              liveShopStatus.status !== 'unknown'
                ? liveShopStatus.label.replace(/^[🟢🟡🔵🟣🔴⚪]\s*/u, '')
                : ui.shop.sections.bestPrefix(String(legacyItem?.bestTimeToVisit || '')),
            tone: (isShopOpenNow ? 'open' : 'closed') as 'open' | 'closed',
            onClick: hasHoursSchedule ? () => setIsScheduleOpen((prev) => !prev) : undefined,
            isExpanded: isScheduleOpen,
            popoverContent: hasHoursSchedule ? (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="absolute top-full end-0 mt-2 z-50 w-72 sm:w-80 bg-white rounded-2xl shadow-xl border border-stone-200/90 p-4 space-y-3"
              >
                <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                  <span className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#C9A84C]" /> {ui.hero.weeklySchedule}
                  </span>
                  <span
                    className={cn(
                      'text-[10px] font-semibold px-2 py-0.5 rounded-md border',
                      isShopOpenNow
                        ? 'text-emerald-700 bg-emerald-50 border-emerald-200/60'
                        : 'text-rose-700 bg-rose-50 border-rose-200/60'
                    )}
                  >
                    {isShopOpenNow ? ui.hero.openNow : ui.hero.closed}
                  </span>
                </div>
                <div className="space-y-1.5 text-xs">
                  {shopHoursEntries.map((entry: any, idx: number) => (
                    <div
                      key={`${entry.day}-${idx}`}
                      className="flex items-center justify-between gap-2 py-1 px-2 rounded-lg text-stone-700 hover:bg-stone-50"
                    >
                      <span className="font-medium">{localizeDayName(entry.day, lang)}</span>
                      <span className="tabular-nums text-end text-stone-800">{entry.hours}</span>
                    </div>
                  ))}
                </div>
                {(legacyItem?.fridayHours || legacyItem?.ramadanHours) && (
                  <div className="pt-2 border-t border-stone-100 space-y-1 text-[11px] text-stone-600">
                    {legacyItem.fridayHours && (
                      <p>{ui.shop.sections.fridayNote(legacyItem.fridayHours)}</p>
                    )}
                    {legacyItem.ramadanHours && (
                      <p>{ui.shop.sections.ramadanNote(legacyItem.ramadanHours)}</p>
                    )}
                  </div>
                )}
              </motion.div>
            ) : undefined,
          },
        ]
      : []),
  ];

  const shopFeatures: HeroFeatureChip[] = [
    {
      id: 'pricing-model',
      label: pricingLabel,
      icon: <Tag className="w-3.5 h-3.5 text-[#C85A32]" />,
      tone: legacyItem?.pricingModel === 'fixed' ? 'emerald' : 'neutral',
    },
    ...(isVerified
      ? [
          {
            id: 'verified',
            label: ui.shop.trustChips.verified,
            icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />,
            tone: 'emerald' as const,
          },
        ]
      : []),
    ...(isLocalFavorite && !isEssentials
      ? [
          {
            id: 'local-favorite',
            label: ui.shop.trustChips.localFavorite,
            icon: <Award className="w-3.5 h-3.5 text-amber-700" />,
            tone: 'amber' as const,
          },
        ]
      : []),
    ...(legacyItem?.hasNoPressure && !isEssentials
      ? [
          {
            id: 'no-pressure',
            label: ui.shop.trustChips.noPressure,
            icon: <Handshake className="w-3.5 h-3.5 text-emerald-700" />,
            tone: 'emerald' as const,
          },
        ]
      : []),
    ...(legacyItem?.workshopVisitable && !isEssentials
      ? [
          {
            id: 'workshop',
            label: ui.shop.trustChips.workshopVisitable,
            icon: <Hammer className="w-3.5 h-3.5 text-[#C85A32]" />,
          },
        ]
      : []),
    ...(shop.shipping?.available
      ? [
          {
            id: 'shipping',
            label: shop.shipping.international
              ? ui.shop.trustChips.worldShipping
              : ui.shop.trustChips.domesticShipping,
            icon: <Truck className="w-3.5 h-3.5 text-sky-600" />,
            tone: 'sky' as const,
          },
        ]
      : []),
    ...(legacyItem?.isWheelchairAccessible
      ? [
          {
            id: 'accessible',
            label: ui.shop.trustChips.wheelchairAccessible,
            icon: <Accessibility className="w-3.5 h-3.5 text-emerald-700" />,
          },
        ]
      : []),
  ];

  // Resolved primary CTA cascade: Website → WhatsApp → Call → Check Shop Fit (opens Shop Fit Check)
  const shopPrimaryAction = cleanWebsite
    ? {
        label: ui.shop.actions.visitWebsite,
        href: cleanWebsite,
        icon: <Globe className="w-4 h-4 shrink-0" />,
        variant: 'terracotta' as const,
        title: ui.shop.actions.visitWebsiteTitle,
      }
    : cleanWhatsapp
      ? {
          label: ui.shop.actions.whatsappInquiry,
          href: `https://wa.me/${cleanWhatsapp}`,
          icon: <WhatsAppIcon className="w-4 h-4 shrink-0" />,
          variant: 'whatsapp' as const,
          title: ui.shop.actions.whatsappInquiryTitle,
        }
      : cleanPhoneForTel
        ? {
            label: ui.shop.actions.callShop,
            href: `tel:${cleanPhoneForTel}`,
            icon: <Phone className="w-4 h-4 shrink-0" />,
            variant: 'terracotta' as const,
          }
        : {
            label: ui.shop.actions.startFitCheck,
            onClick: handleOpenStartQuiz,
            icon: <Sparkles className="w-4 h-4 shrink-0" />,
            variant: 'dark' as const,
            title: ui.shop.actions.startFitCheckTitle,
          };

  const hasWayfinder = shop.visibility?.show_wayfinder !== false && Boolean(shop.medina_nav);
  const hasMakerAuth = Boolean(
    (shop.visibility?.show_seals !== false &&
      !isEssentials &&
      Array.isArray(shop.authenticity_seals) &&
      shop.authenticity_seals.length > 0) ||
      (shop.visibility?.show_maker_story !== false && shop.maker_details)
  );
  const hasBargainCompanion =
    !isEssentials && shop.pricing && shop.pricing.pricing_type !== 'fixed';

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.3 }}
      className="w-full pb-24 font-sans text-stone-900"
    >
      {/* 1. UNIFIED UPPER HERO SECTION */}
      <ListingHeroHeader
        category="shop"
        categoryBadge={categoryBadge}
        title={shop.name}
        subtitle={shop.short_description}
        listingData={legacyItem}
        placeTypes={extractHeroPlaceTypes({ category: 'shop', listing: legacyItem, lang })}
        detailsTargetId="listing-details-start"
        storefrontBanner={legacyItem?.storefrontBanner}
        metadata={shopMetadata}
        reviewsData={shopReviewsData}
        activeReviewSource={selectedReviewSource}
        onSelectReviewSource={setSelectedReviewSource}
        features={shopFeatures}
        highlightBadge={isVerified ? ui.shop.trustChips.verifiedBadge : undefined}
        actions={{
          directionsUrl,
          directionsLabel: ui.shop.actions.getDirections,
          primaryAction: shopPrimaryAction,
          phone: legacyItem?.phoneNumber,
          whatsappNumber: legacyItem?.whatsappNumber,
          websiteUrl: cleanWebsite,
          instagramUrl: cleanInstagram,
          isBookmarked: bookmarked,
          onToggleBookmark: () =>
            toggleBookmark({
              id: idString,
              type: String(legacyItem?.type || 'shop'),
              name: shop.name,
              city: String(legacyItem?.city || 'marrakech').toLowerCase(),
              category: 'shopping',
            }),
          compareAction: {
            isCompared: isCompared(idString),
            onToggle: () =>
              toggleCompare({
                id: idString,
                city: String(legacyItem?.city || 'marrakech').toLowerCase(),
                name: shop.name,
              }),
            compareCount: compareItems.length,
            onOpenCompare: openCompareModal,
            compareLabel: ui.shop.actions.compareShop || 'Compare',
            comparedLabel: ui.shop.actions.comparedShop || 'In Compare',
          },
          onShare: handleShare,
          copiedLink,
          saveLabel: ui.shop.actions.saveFavorites,
          savedLabel: ui.shop.actions.savedFavorites,
          moveAroundAction: showMoveAroundCta
            ? {
                label: ui.shop.actions.howToGetHere,
                subtitle: ui.shop.actions.howToGetSubtitle,
                title: showJemaaTransportCta
                  ? ui.shop.actions.howToGetTitle
                  : `See taxi rates, ride apps & route options to ${shopNeighborhood || shop.city}`,
                onClick: () => setMoveAroundOpen(true),
              }
            : undefined,
        }}
      />

      <div id="listing-details-start" className="scroll-mt-14" />

      {/* Sticky Section Navigator */}
      <ListingSectionNavigator
        items={[
          {
            id: 'worries',
            label: ui.shop.nav.worries,
            targetId: 'shop-worries-section',
            icon: <ShieldCheck className="w-4 h-4" />,
            available: shop.visibility?.show_worries !== false && hasVerifiedWorries(shop.worries),
          },
          {
            id: 'items',
            label: ui.shop.nav.items,
            targetId: 'shop-items-section',
            icon: <ShoppingBag className="w-4 h-4" />,
            available:
              (shop.visibility?.show_products !== false &&
                Array.isArray(shop.product_categories) &&
                shop.product_categories.length > 0) ||
              (shop.visibility?.show_highlights !== false &&
                Array.isArray(shop.highlights) &&
                shop.highlights.length > 0),
          },
          {
            id: 'wayfinder',
            label: ui.shop.nav.wayfinder,
            targetId: 'shop-wayfinder-section',
            icon: <Compass className="w-4 h-4" />,
            available: hasWayfinder,
          },
          {
            id: 'price-guide',
            label: ui.shop.nav.priceGuide,
            targetId: 'shop-price-guide-section',
            icon: <Tag className="w-4 h-4" />,
            available:
              shop.visibility?.show_price_guide !== false &&
              Array.isArray(shop.price_guide) &&
              shop.price_guide.length > 0,
          },
          {
            id: 'bargain',
            label: ui.shop.nav.bargain,
            targetId: 'shop-bargain-section',
            icon: <Handshake className="w-4 h-4" />,
            available: hasBargainCompanion,
          },
          {
            id: 'maker-auth',
            label: ui.shop.nav.makerAuth,
            targetId: 'shop-maker-auth-section',
            icon: <Award className="w-4 h-4" />,
            available: hasMakerAuth,
          },
          {
            id: 'nearby-pay',
            label: ui.shop.nav.nearbyPay,
            targetId: 'shop-nearby-pay-section',
            icon: <Map className="w-4 h-4" />,
            available:
              (shop.visibility?.show_nearby !== false &&
                Array.isArray(shop.nearby_places) &&
                shop.nearby_places.length > 0) ||
              shop.visibility?.show_pricing !== false ||
              shop.visibility?.show_payment !== false,
          },
          {
            id: 'hours',
            label: ui.shop.nav.hours,
            targetId: 'shop-hours-section',
            icon: <Clock className="w-4 h-4" />,
            available: shop.visibility?.show_opening_hours !== false && Boolean(shop.opening_hours),
          },
          {
            id: 'faq',
            label: ui.shop.nav.faq,
            targetId: 'shop-faq-section',
            icon: <HelpCircle className="w-4 h-4" />,
            available: shop.visibility?.show_faq !== false && shopFaqs.length > 0,
          },
          {
            id: 'reviews',
            label: ui.shop.nav.reviews,
            targetId: 'shop-reviews-section',
            icon: <MessageSquareText className="w-4 h-4" />,
            available:
              shop.visibility?.show_reviews !== false &&
              hasVerifiedReviews(shopReviewsData || (shop as any).reviews),
          },
        ] satisfies ListingNavigatorItem[]}
      />

      {/* 2. BODY CONTENT (SHOP TEMPLATE SECTIONS) */}
      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6 lg:px-8 space-y-10">
        {/* Interactive Shop Fit Check Entry / Summary Card */}
        <div id="shop-fit-check-card" ref={fitHeroRef} className="scroll-mt-20">
          <ShopFitTriggerCard
            shopName={shop.name}
            isEssentials={isEssentials}
            lang={lang}
            copy={fitCopy}
            hasProfile={hasFitProfile}
            evaluation={fitEvaluation}
            onStartQuiz={handleOpenStartQuiz}
            onStartQuickCheck={handleOpenQuickCheck}
            onQuickTopicClick={handleQuickTopicClick}
            onOpenResults={handleOpenResults}
            onEditPriorities={handleOpenEditPriorities}
          />
        </div>

        <ShopTemplateView
          shop={shop}
          faqs={shopFaqs}
          externalSelectedSource={selectedReviewSource}
          onSelectedSourceChange={setSelectedReviewSource}
        />

        {/* Location bottom bar */}
        <div className="mt-4 mm-tactile-card !rounded-2xl p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="mm-icon-tile !w-10 !h-10 !rounded-xl shrink-0 bg-[#EEF2E6] border border-[#D4DEC2] text-[#5E6D3B]">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-[#1F241D]">{ui.shop.actions.locationTitle}</h3>
              <p className="text-sm text-[#615B52]">{shop.address}</p>
            </div>
          </div>
          <button
            onClick={handleDirectionsClick}
            className="mm-btn-olive px-6 py-2.5 rounded-xl text-sm cursor-pointer active:scale-98 self-start sm:self-auto"
          >
            {ui.shop.actions.openExactLocation}
          </button>
        </div>
      </div>

      {/* Compact Sticky Shop Fit Dock when Fit Card scrolls out of view */}
      <ShopFitFloatingDock
        visible={!isFitHeroVisible && !fitModalOpen && consentStatus !== 'unset'}
        shopName={shop.name}
        isEssentials={isEssentials}
        copy={fitCopy}
        hasProfile={hasFitProfile}
        evaluation={fitEvaluation}
        onStartQuiz={handleOpenStartQuiz}
        onOpenResults={handleOpenResults}
        onEditPriorities={handleOpenEditPriorities}
      />

      {/* Full-screen mobile / centered theater window on desktop */}
      <ShopFitModal
        isOpen={fitModalOpen}
        initialStep={fitModalStep}
        onClose={() => setFitModalOpen(false)}
        lang={lang}
        shopName={shop.name}
        shopDomain={isEssentials ? 'essentials' : 'artisan'}
        cityLabel={localizedCityLabel}
        contactWhatsapp={legacyItem?.whatsappNumber}
        evaluation={fitEvaluation}
        onNavigateAlternative={handleNavigateAlternative}
      />

      {showMoveAroundCta && (
        <MoveAroundDrawer
          isOpen={moveAroundOpen}
          onClose={() => setMoveAroundOpen(false)}
          placeName={shop.name}
          cityId={showJemaaTransportCta ? 'marrakech' : shopCityKey}
          cityName={showJemaaTransportCta ? 'Marrakech' : shop.city}
          neighborhood={shopNeighborhood || (showJemaaTransportCta ? 'Jemaa el-Fna' : shop.city)}
          category="shops"
          ctaLabel={ui.shop.actions.howToGetDrawerLabel}
        />
      )}

      <ShopCompareModal defaultCity={String(legacyItem?.city || 'marrakech').toLowerCase()} />
    </motion.div>
  );
}
