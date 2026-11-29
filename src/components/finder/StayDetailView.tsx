// src/components/finder/StayDetailView.tsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Home, ExternalLink, Phone, Wifi, Wind, Coffee, Waves, ShieldCheck, Clock, Sun, Accessibility, Sparkles, Footprints, BedDouble, ScrollText, HelpCircle, MessageSquareText, UtensilsCrossed, Compass } from 'lucide-react';
import { adaptToStayListing, getStayPrice, getStayPriceMad, getStayLifestyle, getStayOwnerAnswer } from '../../engine/stayAdapter';
import { useSavedStore } from '../../state/savedStore';
import { WalkingDistanceSection } from './stay/WalkingDistanceSection';
import { TraditionalSpacesSection } from './stay/TraditionalSpacesSection';
import { RoomDetailsSection } from './stay/RoomDetailsSection';
import { AmenitiesSection } from './stay/AmenitiesSection';
import { PoliciesSection } from './stay/PoliciesSection';
import InteractiveRestaurantMenu from '../menu/InteractiveRestaurantMenu';
import PlaceFAQSection from '../common/PlaceFAQSection';
import { buildPlaceFaqs } from '../../data/seo/faqEngine';
import { useLangPath } from '../../utils/localeRouting';
import { LocationBottomBar } from './stay/LocationBottomBar';
import PlaceReviewsSection from '../reviews/PlaceReviewsSection';
import ListingHeroHeader, { WhatsAppIcon, type HeroFeatureChip, type HeroMetadataItem } from './ListingHeroHeader';
import ListingSectionNavigator, { type ListingNavigatorItem } from './ListingSectionNavigator';
import { hasVerifiedReviews } from './listingNavUtils';
import type { ReviewSource } from '../../types/reviews';
import { getPlaceUiCopy, localizeCityName } from '../../data/placeUiI18n';
import {
  getStayAffiliateBookingUrl,
  isOtaBookingUrl,
  trackStayAffiliateClick,
} from '../../utils/stayAffiliate';
import { getSleepListingsByCity } from '../../data/controllers/sleepController';
import { evaluateStayFit } from '../../engine/stayFitEngine';
import { getStayFitUiCopy } from '../../data/stayFitI18n';
import {
  getStayFitProfileInput,
  hasActiveStayFitProfile,
  useStayFitStore,
} from '../../state/stayFitStore';
import type { StayFitAlternative, StayFitBubbleId } from '../../types/stayFit';
import { StayFitFloatingDock, StayFitTriggerCard } from './stay/StayFitTriggerCard';
import { StayFitModal, type StayFitModalStep } from './stay/StayFitModal';

interface StayDetailViewProps {
  item: any;
  onBack: () => void;
}

export default function StayDetailView({ item }: StayDetailViewProps) {
  const { lang, navigateLang } = useLangPath();
  const ui = useMemo(() => getPlaceUiCopy(lang), [lang]);
  const fitCopy = useMemo(() => getStayFitUiCopy(lang), [lang]);
  const { toggleBookmark, isBookmarked } = useSavedStore();
  const [selectedReviewSource, setSelectedReviewSource] = useState<ReviewSource | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [fitModalOpen, setFitModalOpen] = useState(false);
  const [fitModalStep, setFitModalStep] = useState<StayFitModalStep>(1);
  const [isHeroFitVisible, setIsHeroFitVisible] = useState(true);
  const fitHeroRef = useRef<HTMLDivElement | null>(null);

  const {
    selectedBubbles,
    quickCheckMode,
    answers,
    completedAt,
    setSelectedBubbles,
    setQuickCheckMode,
  } = useStayFitStore();

  // Bridge: collected sleep listing → new modular stay template schema
  const stay = useMemo(() => adaptToStayListing(item, lang), [item, lang]);
  const affiliateBookingUrl = useMemo(() => getStayAffiliateBookingUrl(item, stay), [item, stay]);
  const localizedCityLabel = useMemo(
    () => localizeCityName(String(item?.city || ''), stay.location.city, lang),
    [item?.city, stay.location.city, lang]
  );

  const stayFaqs = useMemo(
    () =>
      buildPlaceFaqs({
        listing: item,
        category: 'sleep',
        cityLabel: localizedCityLabel,
        lang,
        ownerAnswer: getStayOwnerAnswer(item, lang),
      }),
    [item, localizedCityLabel, lang]
  );

  const price = getStayPrice(item);
  const priceMad = getStayPriceMad(price);
  const lifestyle = getStayLifestyle(item);
  const lifestyleKey = (lifestyle === 'lean' || lifestyle === 'balanced' || lifestyle === 'premium'
    ? lifestyle
    : 'balanced') as 'lean' | 'balanced' | 'premium';
  const idString = String(item?.id || '');
  const bookmarked = isBookmarked(idString);

  useEffect(() => {
    setFitModalOpen(false);
  }, [idString]);

  useEffect(() => {
    const el = fitHeroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const onScroll = () => setIsHeroFitVisible(window.scrollY < 320);
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsHeroFitVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [idString]);

  const hasFitProfile = useMemo(
    () => hasActiveStayFitProfile({ answers, completedAt }),
    [answers, completedAt]
  );

  const citySleepListings = useMemo(
    () => getSleepListingsByCity(item?.city || stay.location.city),
    [item?.city, stay.location.city]
  );

  const fitEvaluation = useMemo(() => {
    if (!hasFitProfile && !fitModalOpen) return null;
    return evaluateStayFit(
      item,
      getStayFitProfileInput({ selectedBubbles, quickCheckMode, answers }),
      {
        cityListings: citySleepListings,
        includeAlternatives: true,
        alternativeLimit: 3,
      }
    );
  }, [hasFitProfile, fitModalOpen, item, selectedBubbles, quickCheckMode, answers, citySleepListings]);

  const handleOpenStartQuiz = () => {
    setFitModalStep(1);
    setFitModalOpen(true);
  };

  const handleOpenQuickCheck = () => {
    setQuickCheckMode(true);
    setFitModalStep(2);
    setFitModalOpen(true);
  };

  const handleQuickTopicClick = (bubbleId: StayFitBubbleId) => {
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

  const handleNavigateAlternative = (alt: StayFitAlternative) => {
    if (!alt?.placeUrl) return;
    navigateLang(alt.placeUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stayReviewsData = stay.reviewsData || item?.reviewsData || item?.ui?.reviewsData;
  const stayMenu = item?.menu || item?.ui?.menu;
  const hasStayMenu = Boolean(
    stayMenu &&
      ((Array.isArray(stayMenu.sections) && stayMenu.sections.length > 0) ||
        (Array.isArray(stayMenu.menuPhotos) && stayMenu.menuPhotos.length > 0) ||
        (Array.isArray(stayMenu.scannedMenuPhotos) && stayMenu.scannedMenuPhotos.length > 0))
  );

  const directionsUrl = stay.location?.directions_url
    || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${stay.name}, ${stay.location.city}, Morocco`)}`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${stay.name} — Moroccan Mate`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const rawTypeKey = String(item?.type || stay.type || '').toLowerCase();
  const stayTypeLabel =
    ui.stay.propertyTypes[rawTypeKey] ||
    (stay.type
      ? stay.type.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
      : ui.stay.defaultStayType);

  const stayMetadata: HeroMetadataItem[] = [
    {
      id: 'location',
      icon: <MapPin className="w-4 h-4 text-[#C85A32] shrink-0" />,
      label: `${localizedCityLabel}, ${ui.stay.moroccoCountry}`,
      sublabel: stay.location.neighborhood ? `· ${stay.location.neighborhood}` : undefined,
    },
    {
      id: 'type-price',
      icon: <Home className="w-4 h-4 text-[#C85A32] shrink-0" />,
      label: priceMad > 0 ? `~${priceMad.toLocaleString('en-US')} MAD${ui.stay.perNightSuffix}` : stayTypeLabel,
      sublabel: `· ${ui.stay.lifestyleLabels[lifestyleKey] || lifestyle}`,
      tone: 'accent',
    },
    ...(item?.logistics?.checkIn
      ? [
          {
            id: 'checkin',
            icon: <Clock className="w-4 h-4 text-[#1F5A3B] shrink-0" />,
            label: `${ui.stay.checkInPrefix} ${item.logistics.checkIn}`,
            tone: 'open' as const,
          },
        ]
      : []),
  ];

  const stayFeatures: HeroFeatureChip[] = [
    ...(item?.hasBreakfast || stay.amenities?.breakfast?.included || stay.amenities?.breakfast?.available
      ? [{ id: 'breakfast', label: ui.stay.chips.breakfastIncluded, icon: <Coffee className="w-3.5 h-3.5 text-amber-700" />, tone: 'amber' as const }]
      : []),
    ...(item?.hasPool || stay.traditional_spaces?.some((s) => s.id.includes('pool') || s.name.toLowerCase().includes('pool'))
      ? [{ id: 'pool', label: ui.stay.chips.swimmingPool, icon: <Waves className="w-3.5 h-3.5 text-sky-600" />, tone: 'sky' as const }]
      : []),
    ...(stay.amenities?.wifi?.available || item?.amenities?.includes('wifi')
      ? [{ id: 'wifi', label: ui.stay.chips.freeWifi, icon: <Wifi className="w-3.5 h-3.5 text-sky-600" /> }]
      : []),
    ...(item?.hasAC || stay.amenities?.climate?.has_ac
      ? [{ id: 'ac', label: ui.stay.chips.airConditioning, icon: <Wind className="w-3.5 h-3.5 text-sky-600" /> }]
      : []),
    ...(item?.hasRooftop || stay.traditional_spaces?.some((s) => s.id.includes('rooftop') || s.name.toLowerCase().includes('rooftop'))
      ? [{ id: 'rooftop', label: ui.stay.chips.rooftopTerrace, icon: <Sun className="w-3.5 h-3.5 text-amber-600" /> }]
      : []),
    ...(item?.freeCancellation
      ? [{ id: 'cancel', label: ui.stay.chips.freeCancellation, icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />, tone: 'emerald' as const }]
      : []),
    ...(item?.isWheelchairAccessible
      ? [{ id: 'access', label: ui.stay.chips.accessible, icon: <Accessibility className="w-3.5 h-3.5 text-emerald-700" /> }]
      : []),
    ...(item?.isHiddenGem
      ? [{ id: 'gem', label: ui.stay.chips.hiddenGem, icon: <Sparkles className="w-3.5 h-3.5 text-purple-600" />, tone: 'purple' as const }]
      : []),
  ];

  const cleanWhatsapp = stay.contact_whatsapp ? stay.contact_whatsapp.replace(/[^0-9]/g, '') : '';
  const cleanPhone = stay.phone ? stay.phone.replace(/[^0-9+]/g, '') : '';
  const hasDirectNonOtaBooking = Boolean(stay.booking_url && !isOtaBookingUrl(stay.booking_url));

  const stayPrimaryAction = hasDirectNonOtaBooking
    ? {
        label: ui.stay.directBooking,
        href: stay.booking_url,
        icon: <ExternalLink className="w-4 h-4 shrink-0" />,
        variant: 'terracotta' as const,
        title: ui.stay.directBookingTitle,
      }
    : cleanWhatsapp
      ? {
          label: ui.stay.whatsappHost,
          href: `https://wa.me/${cleanWhatsapp}`,
          icon: <WhatsAppIcon variant="monochrome" className="w-4 h-4 shrink-0" />,
          variant: 'whatsapp' as const,
          title: ui.stay.whatsappHostTitle,
        }
      : cleanPhone
        ? {
            label: ui.stay.callStay,
            href: `tel:${cleanPhone}`,
            icon: <Phone className="w-4 h-4 shrink-0" />,
            variant: 'dark' as const,
          }
        : undefined;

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
        category="sleep"
        categoryBadge={stayTypeLabel}
        title={stay.name}
        subtitle={stay.tagline}
        storefrontBanner={item?.storefrontBanner || item?.ui?.storefrontBanner}
        metadata={stayMetadata}
        reviewsData={stayReviewsData}
        activeReviewSource={selectedReviewSource}
        onSelectReviewSource={setSelectedReviewSource}
        features={stayFeatures}
        highlightBadge={item?.isVerified ? ui.stay.verifiedStay : undefined}
        actions={{
          directionsUrl,
          directionsLabel: ui.hero.getDirections,
          primaryAction: stayPrimaryAction,
          affiliateAction: {
            label: ui.hero.checkRatesAvailability,
            href: affiliateBookingUrl,
            title: ui.hero.checkRatesAvailabilityTitle,
            disclosure: ui.hero.affiliateDisclosure,
            onClick: () =>
              trackStayAffiliateClick({
                stayId: idString || stay.id,
                stayName: stay.name,
                city: stay.location.city,
                placement: 'stay_hero',
                url: affiliateBookingUrl,
              }),
          },
          phone: stay.phone,
          whatsappNumber: hasDirectNonOtaBooking ? stay.contact_whatsapp : undefined,
          websiteUrl: item?.officialWebsite || undefined,
          websiteTitle: ui.hero.visitWebsiteTitle,
          isBookmarked: bookmarked,
          onToggleBookmark: () =>
            toggleBookmark({
              id: idString,
              type: 'sleep',
              name: stay.name,
              city: stay.location.city,
              category: 'sleep'
            }),
          onShare: handleShare,
          copiedLink,
          saveLabel: ui.hero.saveFavorites,
          savedLabel: ui.hero.savedFavorites,
        }}
        bottomHeroNode={
          <div id="stay-fit-hero" ref={fitHeroRef}>
            <StayFitTriggerCard
              stayName={stay.name}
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
        }
      />

      {/* Sticky Section Navigator */}
      <ListingSectionNavigator
        items={[
          {
            id: 'fit',
            label:
              hasFitProfile && fitEvaluation && fitEvaluation.confirmedCount > 0
                ? ui.stay.nav.fitPercent(fitEvaluation.matchPercent)
                : ui.stay.nav.fitCheck,
            targetId: 'stay-fit-hero',
            icon: <Compass className="w-4 h-4" />,
            available: true,
          },
          {
            id: 'nearby',
            label: ui.stay.nav.nearby,
            targetId: 'stay-nearby-section',
            icon: <Footprints className="w-4 h-4" />,
            available: stay.visibility.show_walking_distance !== false && Array.isArray(stay.walking_distance) && stay.walking_distance.length > 0,
          },
          {
            id: 'spaces',
            label: ui.stay.nav.spaces,
            targetId: 'stay-spaces-section',
            icon: <Home className="w-4 h-4" />,
            available: stay.visibility.show_traditional_spaces !== false && Array.isArray(stay.traditional_spaces) && stay.traditional_spaces.length > 0,
          },
          {
            id: 'rooms',
            label: ui.stay.nav.rooms,
            targetId: 'stay-rooms-section',
            icon: <BedDouble className="w-4 h-4" />,
            available: stay.visibility.show_room_details !== false && Boolean(stay.room_details),
          },
          {
            id: 'amenities',
            label: ui.stay.nav.amenities,
            targetId: 'stay-amenities-section',
            icon: <Sparkles className="w-4 h-4" />,
            available: stay.visibility.show_comfort_amenities !== false && Boolean(stay.amenities),
          },
          {
            id: 'menu',
            label: ui.stay.nav.menu,
            targetId: 'restaurant-menu-section',
            icon: <UtensilsCrossed className="w-4 h-4" />,
            available: hasStayMenu,
          },
          {
            id: 'policies',
            label: ui.stay.nav.policies,
            targetId: 'stay-policies-section',
            icon: <ScrollText className="w-4 h-4" />,
            available: stay.visibility.show_policies !== false && Boolean(stay.policies),
          },
          {
            id: 'faq',
            label: ui.stay.nav.faq,
            targetId: 'stay-faq-section',
            icon: <HelpCircle className="w-4 h-4" />,
            available: stay.visibility?.show_faq !== false && stayFaqs.length > 0,
          },
          {
            id: 'reviews',
            label: ui.stay.nav.reviews,
            targetId: 'stay-reviews-section',
            icon: <MessageSquareText className="w-4 h-4" />,
            available: stay.visibility?.show_reviews !== false && hasVerifiedReviews(stayReviewsData),
          },
        ] satisfies ListingNavigatorItem[]}
      />

      {/* ─────────────────────────────────────────────────────────────
          2. BODY CONTENT (WARM, WELL-SPACED SECTIONS)
      ───────────────────────────────────────────────────────────── */}
      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6 lg:px-8 space-y-10">
        
        {/* Walking distance radar map + what's nearby (the minimap) */}
        {stay.visibility.show_walking_distance !== false && Array.isArray(stay.walking_distance) && stay.walking_distance.length > 0 && (
          <div id="stay-nearby-section">
            <WalkingDistanceSection propertyName={stay.name} nearbyPlaces={stay.walking_distance} />
          </div>
        )}

        {/* Traditional spaces / property features */}
        {stay.visibility.show_traditional_spaces !== false && Array.isArray(stay.traditional_spaces) && stay.traditional_spaces.length > 0 && (
          <div id="stay-spaces-section">
            <TraditionalSpacesSection spaces={stay.traditional_spaces} />
          </div>
        )}

        {/* Room configuration */}
        {stay.visibility.show_room_details !== false && Boolean(stay.room_details) && (
          <div id="stay-rooms-section">
            <RoomDetailsSection room={stay.room_details} />
          </div>
        )}

        {/* Comfort & amenities */}
        {stay.visibility.show_comfort_amenities !== false && Boolean(stay.amenities) && (
          <div id="stay-amenities-section">
            <AmenitiesSection amenities={stay.amenities} visibility={stay.visibility} />
          </div>
        )}

        {/* Hotel Dining, Bar & Room-Service Menu (same interactive design as Eat listings) */}
        {hasStayMenu && (
          <InteractiveRestaurantMenu
            menu={stayMenu}
            restaurantId={idString}
            restaurantName={stay.name}
            city={stay.location.city}
            primaryCuisine={Array.isArray(item?.foodStyles) && item.foodStyles[0] ? item.foodStyles[0] : ui.stay.primaryCuisineFallback}
            highlightedDishes={Array.isArray(item?.bestDishes) ? item.bestDishes : []}
            reservationContact={stay.phone}
            whatsappNumber={stay.contact_whatsapp}
            bookingUrl={stay.booking_url}
            website={item?.officialWebsite || ''}
            googleMapsUrl={directionsUrl}
            paymentMethods={item?.paymentMethods || []}
            directionsUrl={directionsUrl}
          />
        )}

        {/* Policies & payments */}
        {stay.visibility.show_policies !== false && Boolean(stay.policies) && (
          <div id="stay-policies-section">
            <PoliciesSection policies={stay.policies} />
          </div>
        )}

        {/* Frequently Asked Questions (FAQ) */}
        {stay.visibility?.show_faq !== false && stayFaqs.length > 0 && (
          <div id="stay-faq-section">
            <PlaceFAQSection
              faqs={stayFaqs}
              placeName={stay.name}
              subtitle={ui.stay.faqSubtitle}
            />
          </div>
        )}

        {/* Multi-platform Traveler Reviews */}
        {stay.visibility?.show_reviews !== false && hasVerifiedReviews(stayReviewsData) && (
          <div id="stay-reviews-section">
            <PlaceReviewsSection
              reviewsData={stayReviewsData}
              placeName={stay.name}
              category="sleep"
              externalSelectedSource={selectedReviewSource}
              onSelectedSourceChange={setSelectedReviewSource}
            />
          </div>
        )}

        {/* Exact location bottom bar */}
        {stay.visibility.show_exact_location !== false && (
          <LocationBottomBar location={stay.location} propertyName={stay.name} />
        )}
      </div>

      {/* Always-visible floating dock when scrolled past the Hero Fit Card */}
      <StayFitFloatingDock
        visible={!isHeroFitVisible && !fitModalOpen}
        stayName={stay.name}
        lang={lang}
        copy={fitCopy}
        hasProfile={hasFitProfile}
        evaluation={fitEvaluation}
        onStartQuiz={handleOpenStartQuiz}
        onOpenResults={handleOpenResults}
        onEditPriorities={handleOpenEditPriorities}
      />

      {/* Full-screen mobile / 88% centered theater window on desktop */}
      <StayFitModal
        isOpen={fitModalOpen}
        initialStep={fitModalStep}
        onClose={() => setFitModalOpen(false)}
        lang={lang}
        stayName={stay.name}
        cityLabel={stay.location.city}
        contactWhatsapp={stay.contact_whatsapp}
        evaluation={fitEvaluation}
        onNavigateAlternative={handleNavigateAlternative}
      />
    </motion.div>
  );
}
