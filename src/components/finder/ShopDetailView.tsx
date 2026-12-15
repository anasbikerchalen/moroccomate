// src/components/finder/ShopDetailView.tsx
// Rebuilt from the morocco-finder-stay-template (1) design — ShopTemplateView
// with its full section set, fed by the collected shop data via the adapter.
import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MapPin,
  ShoppingBag,
  ExternalLink,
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
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { adaptToTemplateShop } from '../../engine/shopTemplateAdapter';
import { getShopById } from '../../shop';
import { ShopListing as LegacyShopListing } from '../../listings/types';
import { useSavedStore } from '../../state/savedStore';
import { ShopTemplateView } from './shop-template/ShopTemplateView';
import { buildPlaceFaqs } from '../../data/seo/faqEngine';
import { useAppLanguage } from '../../utils/localeRouting';
import { getPlaceUiCopy, localizeDayName } from '../../data/placeUiI18n';
import { getShopStatus } from '../../utils/timeEngine';
import { extractHeroPlaceTypes } from '../../utils/listingHeroAspects';
import ListingHeroHeader, { type HeroFeatureChip, type HeroMetadataItem } from './ListingHeroHeader';
import ListingSectionNavigator, { type ListingNavigatorItem } from './ListingSectionNavigator';
import { hasVerifiedReviews, hasVerifiedWorries } from './listingNavUtils';
import type { ReviewSource } from '../../types/reviews';
import { isJemaaElFnaListing } from '../../move-around';
import { MoveAroundDrawer } from '../move-around/MoveAroundDrawer';

interface ShopDetailViewProps {
  item: LegacyShopListing;
  onBack: () => void;
}

export default function ShopDetailView({ item: passedItem }: ShopDetailViewProps) {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang);
  const { toggleBookmark, isBookmarked } = useSavedStore();
  const [selectedReviewSource, setSelectedReviewSource] = useState<ReviewSource | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [moveAroundOpen, setMoveAroundOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);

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

  // Resolve through the canonical shop module backend (single source of truth)
  const legacyItem = useMemo<LegacyShopListing>(
    () => (getShopById(String(passedItem?.id)) as LegacyShopListing) || passedItem,
    [passedItem],
  );

  // Bridge: collected shop data → modular template schema
  const shop = useMemo(() => adaptToTemplateShop(legacyItem), [legacyItem]);

  const showJemaaTransportCta = useMemo(
    () =>
      isJemaaElFnaListing(
        String(legacyItem?.city || shop.city || ''),
        String(shop.neighborhood || legacyItem?.neighborhood || '')
      ),
    [legacyItem?.city, legacyItem?.neighborhood, shop.city, shop.neighborhood]
  );

  const shopFaqs = useMemo(
    () => buildPlaceFaqs({ listing: legacyItem, category: 'shopping', cityLabel: shop.city, lang }),
    [legacyItem, shop.city, lang]
  );

  const idString = String(legacyItem?.id || '');
  const bookmarked = isBookmarked(idString);
  const isVerified = legacyItem?.isVerified;
  const isLocalFavorite = legacyItem?.isLocalFavorite;

  const shopReviewsData = shop.reviewsData || legacyItem?.reviewsData;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${shop.name} — Moroccan Mate`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const directionsUrl = useMemo(() => {
    if (shop.directions_url) return shop.directions_url;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${shop.name}, ${shop.city}, Morocco`
    )}`;
  }, [shop.directions_url, shop.name, shop.city]);

  const handleDirectionsClick = () => {
    window.open(directionsUrl, '_blank', 'noopener,noreferrer');
  };

  const rawTypeLabel =
    shop.shop_type?.name ||
    legacyItem?.category ||
    legacyItem?.type?.replace(/-/g, ' ') ||
    'Artisan Shop';

  const categoryBadge = rawTypeLabel
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const pricingLabel =
    legacyItem?.pricingModel === 'fixed'
      ? 'Fixed Price'
      : legacyItem?.pricingModel === 'mixed'
        ? 'Mixed Pricing'
        : 'Negotiable';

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

  const shopHoursEntries = useMemo(() => {
    if (Array.isArray(legacyItem?.openingHours) && legacyItem.openingHours.length > 0) {
      return legacyItem.openingHours;
    }
    if (Array.isArray(shop.opening_hours) && shop.opening_hours.length > 0) {
      return shop.opening_hours.map((entry: any) => ({
        day: entry.day || entry.dayName || 'Daily',
        hours: entry.hours || entry.hoursText || '',
      }));
    }
    return [];
  }, [legacyItem?.openingHours, shop.opening_hours]);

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

  const isShopOpenNow = liveShopStatus.status === 'open' || liveShopStatus.status === 'closes_soon' || liveShopStatus.status === 'ramadan_night';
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
      label: legacyItem?.priceLevel ? `${pricingLabel} (${legacyItem.priceLevel})` : pricingLabel,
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
                : `Best: ${legacyItem?.bestTimeToVisit}`,
            tone: (isShopOpenNow ? 'open' : 'closed') as 'open' | 'closed',
            onClick: hasHoursSchedule ? () => setIsScheduleOpen((prev) => !prev) : undefined,
            isExpanded: isScheduleOpen,
            popoverContent: hasHoursSchedule ? (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="absolute top-full right-0 mt-2 z-50 w-72 sm:w-80 bg-white rounded-2xl shadow-xl border border-stone-200/90 p-4 space-y-3"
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
                      <span className="tabular-nums text-right text-stone-800">{entry.hours}</span>
                    </div>
                  ))}
                </div>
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
            label: 'Physically Verified',
            icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />,
            tone: 'emerald' as const,
          },
        ]
      : []),
    ...(isLocalFavorite
      ? [
          {
            id: 'local-favorite',
            label: 'Local Favorite',
            icon: <Award className="w-3.5 h-3.5 text-amber-700" />,
            tone: 'amber' as const,
          },
        ]
      : []),
    ...(legacyItem?.workshopVisitable
      ? [
          {
            id: 'workshop',
            label: 'Workshop Visitable',
            icon: <Hammer className="w-3.5 h-3.5 text-[#C85A32]" />,
          },
        ]
      : []),
    ...(shop.shipping?.available
      ? [
          {
            id: 'shipping',
            label: shop.shipping.international ? 'Worldwide Shipping' : 'Shipping Available',
            icon: <Truck className="w-3.5 h-3.5 text-sky-600" />,
            tone: 'sky' as const,
          },
        ]
      : []),
    ...(legacyItem?.isWheelchairAccessible
      ? [
          {
            id: 'accessible',
            label: 'Wheelchair Accessible',
            icon: <Accessibility className="w-3.5 h-3.5 text-emerald-700" />,
          },
        ]
      : []),
  ];

  const shopPrimaryAction = cleanWebsite
    ? {
        label: 'Visit Website',
        href: cleanWebsite,
        icon: <Globe className="w-4 h-4 shrink-0" />,
        variant: 'terracotta' as const,
        title: 'Visit official shop website',
      }
    : cleanPhoneForTel
      ? {
          label: 'Call Shop',
          href: `tel:${cleanPhoneForTel}`,
          icon: <Phone className="w-4 h-4 shrink-0" />,
          variant: 'terracotta' as const,
        }
      : {
          label: 'View on Maps',
          href: directionsUrl,
          icon: <ExternalLink className="w-4 h-4 shrink-0" />,
          variant: 'dark' as const,
        };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.3 }}
      className="w-full pb-16 font-sans text-stone-900"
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
        highlightBadge={isVerified ? 'Verified Shop' : undefined}
        actions={{
          directionsUrl,
          directionsLabel: 'Get Directions',
          primaryAction: shopPrimaryAction,
          phone: legacyItem?.phoneNumber,
          websiteUrl: cleanWebsite,
          instagramUrl: cleanInstagram,
          isBookmarked: bookmarked,
          onToggleBookmark: () =>
            toggleBookmark({
              id: idString,
              type: 'shop',
              name: shop.name,
              city: shop.city,
              category: 'shop',
            }),
          onShare: handleShare,
          copiedLink,
          saveLabel: 'Save to Favorites',
          savedLabel: 'Saved in Favorites',
          moveAroundAction: showJemaaTransportCta
            ? {
                label: 'How to Get Here',
                subtitle: 'Taxis, Buses & Souk Gates',
                title: 'See taxi rates, ride apps & souk gates to Jemaa el-Fna',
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
            label: 'Worries',
            targetId: 'shop-worries-section',
            icon: <ShieldCheck className="w-4 h-4" />,
            available: shop.visibility?.show_worries !== false && hasVerifiedWorries(shop.worries),
          },
          {
            id: 'items',
            label: 'What to Buy',
            targetId: 'shop-items-section',
            icon: <ShoppingBag className="w-4 h-4" />,
            available:
              (shop.visibility?.show_products !== false && Array.isArray(shop.product_categories) && shop.product_categories.length > 0) ||
              (shop.visibility?.show_highlights !== false && Array.isArray(shop.highlights) && shop.highlights.length > 0),
          },
          {
            id: 'price-guide',
            label: 'Price Guide',
            targetId: 'shop-price-guide-section',
            icon: <Tag className="w-4 h-4" />,
            available: shop.visibility?.show_price_guide !== false && Array.isArray(shop.price_guide) && shop.price_guide.length > 0,
          },
          {
            id: 'nearby-pay',
            label: 'Map & Pay',
            targetId: 'shop-nearby-pay-section',
            icon: <Map className="w-4 h-4" />,
            available:
              (shop.visibility?.show_nearby !== false && Array.isArray(shop.nearby_places) && shop.nearby_places.length > 0) ||
              shop.visibility?.show_pricing !== false ||
              shop.visibility?.show_payment !== false,
          },
          {
            id: 'hours',
            label: 'Hours',
            targetId: 'shop-hours-section',
            icon: <Clock className="w-4 h-4" />,
            available: shop.visibility?.show_opening_hours !== false && Boolean(shop.opening_hours),
          },
          {
            id: 'faq',
            label: 'FAQ',
            targetId: 'shop-faq-section',
            icon: <HelpCircle className="w-4 h-4" />,
            available: shop.visibility?.show_faq !== false && shopFaqs.length > 0,
          },
          {
            id: 'reviews',
            label: 'Reviews',
            targetId: 'shop-reviews-section',
            icon: <MessageSquareText className="w-4 h-4" />,
            available: shop.visibility?.show_reviews !== false && hasVerifiedReviews(shopReviewsData || (shop as any).reviews),
          },
        ] satisfies ListingNavigatorItem[]}
      />

      {/* ─────────────────────────────────────────────────────────────
          2. BODY CONTENT (SHOP TEMPLATE SECTIONS)
      ───────────────────────────────────────────────────────────── */}
      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6 lg:px-8 space-y-10">
        {/* The template shop page: products, highlights,
            radar minimap, pricing, payment, hours, languages, shipping */}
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
              <h3 className="text-base font-bold text-[#1F241D]">Location</h3>
              <p className="text-sm text-[#615B52]">{shop.address}</p>
            </div>
          </div>
          <button
            onClick={handleDirectionsClick}
            className="mm-btn-olive px-6 py-2.5 rounded-xl text-sm cursor-pointer active:scale-98 self-start sm:self-auto"
          >
            Open exact location
          </button>
        </div>
      </div>

      {showJemaaTransportCta && (
        <MoveAroundDrawer
          isOpen={moveAroundOpen}
          onClose={() => setMoveAroundOpen(false)}
          placeName={shop.name}
          cityId="marrakech"
          cityName="Marrakech"
          neighborhood={shop.neighborhood || 'Jemaa el-Fna'}
          category="shops"
          ctaLabel="How to Get to This Shop"
        />
      )}
    </motion.div>
  );
}
