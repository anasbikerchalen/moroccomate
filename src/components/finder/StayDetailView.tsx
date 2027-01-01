// src/components/finder/StayDetailView.tsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MapPin,
  Home,
  ExternalLink,
  Phone,
  Wifi,
  Wind,
  Coffee,
  Waves,
  ShieldCheck,
  Clock,
  Sun,
  Accessibility,
  Sparkles,
  Footprints,
  BedDouble,
  ScrollText,
  HelpCircle,
  MessageSquareText,
  UtensilsCrossed,
  Compass,
  Calendar,
  CalendarCheck,
  Users,
  BookOpen,
  Award,
  Check,
  Columns3,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { BookingComIcon, BookingComWordmark } from './BookingComLogo';
import { adaptToStayListing, getStayPrice, getStayPriceMad, getStayLifestyle, getStayOwnerAnswer } from '../../engine/stayAdapter';
import { useSavedStore } from '../../state/savedStore';
import { WalkingDistanceSection } from './stay/WalkingDistanceSection';
import { TraditionalSpacesSection } from './stay/TraditionalSpacesSection';
import { RoomDetailsSection } from './stay/RoomDetailsSection';
import { AmenitiesSection } from './stay/AmenitiesSection';
import { PoliciesSection } from './stay/PoliciesSection';
import { StayOverviewSection, StayTrustAndTravelersSection } from './stay/StayEditorialInsights';
import InteractiveRestaurantMenu from '../menu/InteractiveRestaurantMenu';
import PlaceFAQSection from '../common/PlaceFAQSection';
import { buildPlaceFaqs } from '../../data/seo/faqEngine';
import { useLangPath } from '../../utils/localeRouting';
import { LocationBottomBar } from './stay/LocationBottomBar';
import PlaceReviewsSection from '../reviews/PlaceReviewsSection';
import ListingHeroHeader, { WhatsAppIcon, type HeroFeatureChip, type HeroMetadataItem } from './ListingHeroHeader';
import ListingSectionNavigator, { type ListingNavigatorItem } from './ListingSectionNavigator';
import { hasVerifiedReviews } from './listingNavUtils';
import { extractHeroPlaceTypes } from '../../utils/listingHeroAspects';
import type { ReviewSource } from '../../types/reviews';
import { getPlaceUiCopy, localizeCityName } from '../../data/placeUiI18n';
import {
  formatStayDualPrice,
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
import { StayFitTriggerCard } from './stay/StayFitTriggerCard';
import { StayFitModal, type StayFitModalStep } from './stay/StayFitModal';
import { useConsentStore } from '../../state/consentStore';
import { getAvailableOriginNeighborhoods, isJemaaElFnaListing } from '../../move-around';
import { MoveAroundDrawer } from '../move-around/MoveAroundDrawer';
import { StaggeredCamelSection } from './StaggeredCamelSection';
import { StayCompareEmbed } from '../compare/StayCompareEmbed';
import { STAY_COMPARE_I18N } from '../../data/stayCompare/stayCompareI18n';

interface StayDetailViewProps {
  item: any;
  onBack: () => void;
}

function addDaysIso(isoDate: string, days: number): string {
  try {
    const dt = new Date(`${isoDate}T00:00:00`);
    dt.setDate(dt.getDate() + days);
    return dt.toISOString().split('T')[0];
  } catch {
    return '';
  }
}

function formatShortDate(isoDate: string, lang: string): string {
  try {
    const dt = new Date(`${isoDate}T00:00:00`);
    return new Intl.DateTimeFormat(lang || 'en', { month: 'short', day: 'numeric' }).format(dt);
  } catch {
    return isoDate;
  }
}

export default function StayDetailView({ item }: StayDetailViewProps) {
  const { lang, navigateLang } = useLangPath();
  const ui = useMemo(() => getPlaceUiCopy(lang), [lang]);
  const fitCopy = useMemo(() => getStayFitUiCopy(lang), [lang]);
  const { toggleBookmark, isBookmarked } = useSavedStore();
  const consentStatus = useConsentStore((s) => s.status);
  const [selectedReviewSource, setSelectedReviewSource] = useState<ReviewSource | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [fitModalOpen, setFitModalOpen] = useState(false);
  const [fitModalStep, setFitModalStep] = useState<StayFitModalStep>(1);
  const [moveAroundOpen, setMoveAroundOpen] = useState(false);
  const [isHeroActionVisible, setIsHeroActionVisible] = useState(true);
  const actionCardRef = useRef<HTMLDivElement | null>(null);
  const fitHeroRef = useRef<HTMLDivElement | null>(null);

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);

  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);

  const {
    selectedBubbles,
    quickCheckMode,
    answers,
    completedAt,
    setSelectedBubbles,
    setQuickCheckMode,
  } = useStayFitStore();

  // Bridge: collected sleep listing → modular stay template schema
  const stay = useMemo(() => adaptToStayListing(item, lang), [item, lang]);
  const affiliateBookingUrl = useMemo(
    () =>
      getStayAffiliateBookingUrl(item, stay, {
        checkin: checkIn || undefined,
        checkout: checkOut || undefined,
        adults: guests,
        rooms: 1,
      }),
    [item, stay, checkIn, checkOut, guests]
  );

  const localizedCityLabel = useMemo(
    () => localizeCityName(String(item?.city || ''), stay.location.city, lang),
    [item?.city, stay.location.city, lang]
  );

  const stayCityKey = String(item?.city || stay.location.city || '').toLowerCase();
  const stayNeighborhood = String(stay.location.neighborhood || item?.neighborhood || '');
  const showJemaaTransportCta = useMemo(
    () => isJemaaElFnaListing(stayCityKey, stayNeighborhood),
    [stayCityKey, stayNeighborhood]
  );
  const moveAroundOrigins = useMemo(() => {
    if (!stayCityKey || !stayNeighborhood) return [];
    return getAvailableOriginNeighborhoods(stayCityKey, stayNeighborhood);
  }, [stayCityKey, stayNeighborhood]);
  const showMoveAroundCta = showJemaaTransportCta || moveAroundOrigins.length > 0;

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
  const priceMad = getStayPriceMad(item);
  const { primaryMad: dualMad, secondaryEur: dualEur } = useMemo(
    () => formatStayDualPrice(price, priceMad),
    [price, priceMad]
  );
  const lifestyle = getStayLifestyle(item);
  const lifestyleKey = (lifestyle === 'lean' || lifestyle === 'balanced' || lifestyle === 'premium'
    ? lifestyle
    : 'balanced') as 'lean' | 'balanced' | 'premium';
  const idString = String(item?.id || '');
  const bookmarked = isBookmarked(idString);

  useEffect(() => {
    setFitModalOpen(false);
    setCheckIn('');
    setCheckOut('');
    setGuests(2);
  }, [idString]);

  useEffect(() => {
    const el = actionCardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const onScroll = () => setIsHeroActionVisible(window.scrollY < 360);
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsHeroActionVisible(entry.isIntersecting);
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

  const handleCheckInChange = (nextCheckIn: string) => {
    setCheckIn(nextCheckIn);
    if (!nextCheckIn) return;
    if (!checkOut || checkOut <= nextCheckIn) {
      setCheckOut(addDaysIso(nextCheckIn, 2));
    }
  };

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

  const isModernProperty = ['hotel', 'resort', 'apartment', 'hostel'].includes(rawTypeKey);
  const spacesTitle = isModernProperty ? ui.stay.spacesModern.title : ui.stay.spaces.title;
  const spacesSubtitle = isModernProperty ? ui.stay.spacesModern.subtitle : ui.stay.spaces.subtitle;

  const hasOverviewData = Boolean(
    item?.description ||
      item?.customStory ||
      item?.neighborhoodOverview ||
      item?.tip ||
      item?.hiddenFeesNotice ||
      item?.childPolicy ||
      item?.availabilityText
  );

  const hasTrustData = Boolean(
    (item?.trustScores && Object.values(item.trustScores).some((v) => Number(v) > 0)) ||
      (Array.isArray(item?.pros) && item.pros.length > 0) ||
      (Array.isArray(item?.cons) && item.cons.length > 0) ||
      (item?.reviewHighlights && Object.values(item.reviewHighlights).some(Boolean))
  );

  const stayMetadata: HeroMetadataItem[] = [
    {
      id: 'location',
      icon: <MapPin className="w-4 h-4 text-[#C85A32] shrink-0" />,
      label: `${localizedCityLabel}, ${ui.stay.moroccoCountry}`,
      sublabel: stay.location.neighborhood ? `· ${stay.location.neighborhood}` : undefined,
    },
    {
      id: 'type-price',
      icon: <Sparkles className="w-3.5 h-3.5 text-[#C85A32] shrink-0" />,
      label: ui.stay.lifestyleLabels[lifestyleKey] || lifestyle,
      tone: 'accent',
    },
    {
      id: 'checkin',
      icon: <Clock className="w-4 h-4 text-[#1F5A3B] shrink-0" />,
      label: item?.has24hReception
        ? 'Open 24h Reception'
        : item?.logistics?.checkIn
          ? `${ui.hero.openNow} · ${ui.stay.checkInPrefix} ${item.logistics.checkIn}`
          : ui.hero.openNow,
      tone: 'open',
    },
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
        variant: 'dark' as const,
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

  const ctaLabel =
    checkIn && checkOut
      ? ui.stay.booking.checkRatesForDates(formatShortDate(checkIn, lang), formatShortDate(checkOut, lang))
      : ui.hero.checkRatesAvailability;

  const bookingReassuranceText = [
    ui.stay.booking.reassuranceCompare,
    item?.freeCancellation ? ui.stay.chips.freeCancellation : '',
  ]
    .filter(Boolean)
    .join(' · ');

  const heroBookingHeaderNode = (
    <div className="space-y-1.5 border-b border-[#EFE7DA] pb-2">
      {/* Nightly Price Summary + Availability */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-1.5">
          {dualMad ? (
            <>
              <span className="font-serif text-lg sm:text-[21px] leading-none font-bold text-[#1F241D] tabular-nums tracking-tight">
                {dualMad}
              </span>
              {dualEur && (
                <span className="text-xs font-medium text-[#615B52] tabular-nums">
                  ({dualEur})
                </span>
              )}
              <span className="text-[11px] font-medium text-[#615B52]">
                {ui.stay.booking.perNightTag}
              </span>
            </>
          ) : (
            <span className="text-xs font-semibold text-[#1F241D]">
              {ui.stay.booking.selectDatesHint}
            </span>
          )}
        </div>

        {item?.availabilityText && (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#D4DEC2] bg-[#EEF2E6] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#3F4B25]">
            <Check className="w-3 h-3 text-[#5E6D3B] shrink-0" />
            <span>{item.availabilityText}</span>
          </span>
        )}
      </div>

      {/* Unified Segmented Architectural Date & Guest Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 rounded-xl border border-[#E6DCCB] bg-[#FAF7F2]/85 divide-y sm:divide-y-0 sm:divide-x divide-[#E6DCCB] overflow-hidden">
        <label className="flex flex-col px-2.5 py-1 text-start transition-colors focus-within:bg-[#FFFDF9] hover:bg-[#FFFDF9]/80">
          <span className="flex items-center gap-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#615B52]">
            <Calendar className="w-3 h-3 text-[#5E6D3B]" />
            {ui.stay.booking.checkInDate}
          </span>
          <input
            type="date"
            value={checkIn}
            min={todayIso}
            aria-label={ui.stay.booking.checkInDate}
            onChange={(e) => handleCheckInChange(e.target.value)}
            className="mt-0.5 w-full bg-transparent text-xs font-semibold text-[#1F241D] focus:outline-none tabular-nums"
          />
        </label>

        <label className="flex flex-col px-2.5 py-1 text-start transition-colors focus-within:bg-[#FFFDF9] hover:bg-[#FFFDF9]/80 border-s border-[#E6DCCB] sm:border-s-0">
          <span className="flex items-center gap-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#615B52]">
            <Calendar className="w-3 h-3 text-[#5E6D3B]" />
            {ui.stay.booking.checkOutDate}
          </span>
          <input
            type="date"
            value={checkOut}
            min={checkIn || todayIso}
            aria-label={ui.stay.booking.checkOutDate}
            onChange={(e) => setCheckOut(e.target.value)}
            className="mt-0.5 w-full bg-transparent text-xs font-semibold text-[#1F241D] focus:outline-none tabular-nums"
          />
        </label>

        <label className="col-span-2 sm:col-span-1 flex flex-col px-2.5 py-1 text-start transition-colors focus-within:bg-[#FFFDF9] hover:bg-[#FFFDF9]/80">
          <span className="flex items-center gap-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#615B52]">
            <Users className="w-3 h-3 text-[#5E6D3B]" />
            {ui.stay.booking.guests}
          </span>
          <select
            value={guests}
            aria-label={ui.stay.booking.guests}
            onChange={(e) => setGuests(Number(e.target.value) || 2)}
            className="mt-0.5 w-full bg-transparent text-xs font-semibold text-[#1F241D] focus:outline-none cursor-pointer"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {ui.stay.booking.guestOption(n)}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );

  const isBookingComAffiliate = affiliateBookingUrl.toLowerCase().includes('booking.com');
  const isFitCompleted = Boolean(hasFitProfile && fitEvaluation && fitEvaluation.answeredCount > 0);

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
        category="sleep"
        categoryBadge={stayTypeLabel}
        title={stay.name}
        listingData={item}
        placeTypes={extractHeroPlaceTypes({ category: 'sleep', listing: item, lang })}
        detailsTargetId="listing-details-start"
        storefrontBanner={item?.storefrontBanner || item?.ui?.storefrontBanner}
        metadata={stayMetadata}
        reviewsData={stayReviewsData}
        activeReviewSource={selectedReviewSource}
        onSelectReviewSource={setSelectedReviewSource}
        features={stayFeatures}
        highlightBadge={item?.isVerified ? ui.stay.verifiedStay : undefined}
        actions={{
          prioritizeAffiliateCta: true,
          actionCardRef,
          actionHeaderNode: heroBookingHeaderNode,
          bookingReassurance: bookingReassuranceText,
          directionsUrl,
          directionsLabel: ui.hero.getDirections,
          primaryAction: stayPrimaryAction,
          affiliateAction: {
            label: ctaLabel,
            href: affiliateBookingUrl,
            title: ui.hero.checkRatesAvailabilityTitle,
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
          instagramUrl: (() => {
            const rawIg = item?.instagram || item?.instagramHandle;
            if (!rawIg || rawIg === 'not-available') return undefined;
            return String(rawIg).startsWith('http')
              ? String(rawIg)
              : `https://instagram.com/${String(rawIg).replace(/^@/, '')}`;
          })(),
          isBookmarked: bookmarked,
          onToggleBookmark: () =>
            toggleBookmark({
              id: idString,
              type: 'sleep',
              name: stay.name,
              city: stay.location.city,
              category: 'sleep',
            }),
          onShare: handleShare,
          copiedLink,
          saveLabel: ui.hero.saveFavorites,
          savedLabel: ui.hero.savedFavorites,
          moveAroundAction: showMoveAroundCta
            ? {
                label: 'How to Get Here',
                subtitle: 'Taxis, Ride Apps & Prices',
                title: showJemaaTransportCta
                  ? 'See taxi rates, ride apps & drop-off gates to Jemaa el-Fna'
                  : `See taxi rates, ride apps & route options to ${stayNeighborhood || localizedCityLabel}`,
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
            id: 'overview',
            label: ui.stay.nav.overview,
            targetId: 'stay-overview-section',
            icon: <BookOpen className="w-4 h-4" />,
            available: hasOverviewData,
          },
          {
            id: 'rooms',
            label: ui.stay.nav.rooms,
            targetId: 'stay-rooms-section',
            icon: <BedDouble className="w-4 h-4" />,
            available: stay.visibility.show_room_details !== false && Boolean(stay.room_details),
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
            id: 'trust',
            label: ui.stay.nav.trust,
            targetId: 'stay-trust-section',
            icon: <Award className="w-4 h-4" />,
            available: hasTrustData,
          },
          {
            id: 'compare',
            label: STAY_COMPARE_I18N[lang].navLabel,
            targetId: 'stay-compare-section',
            icon: <Columns3 className="w-4 h-4" />,
            available: true,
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
      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Stay Fit Check Trigger Card (first section immediately below hero) */}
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

        {/* Property Overview, Neighborhood Vibe, Taxes/Fees & Insider Tip */}
        {hasOverviewData && (
          <div id="stay-overview-section">
            <StayOverviewSection
              description={item?.description}
              customStory={item?.customStory}
              neighborhoodOverview={item?.neighborhoodOverview}
              tip={item?.tip}
              hiddenFeesNotice={item?.hiddenFeesNotice}
              childPolicy={item?.childPolicy}
              availabilityText={item?.availabilityText}
            />
          </div>
        )}

        {/* Room categories & indicative rates */}
        {stay.visibility.show_room_details !== false && Boolean(stay.room_details) && (
          <div id="stay-rooms-section">
            <RoomDetailsSection
              room={stay.room_details}
              rooms={stay.room_types}
              affiliateBookingUrl={affiliateBookingUrl}
              stayId={idString || stay.id}
              stayName={stay.name}
              city={stay.location.city}
              fallbackPriceEur={price}
            />
          </div>
        )}

        {/* Walking distance radar map + what's nearby */}
        {stay.visibility.show_walking_distance !== false && Array.isArray(stay.walking_distance) && stay.walking_distance.length > 0 && (
          <div id="stay-nearby-section">
            <WalkingDistanceSection propertyName={stay.name} nearbyPlaces={stay.walking_distance} />
          </div>
        )}

        {/* Traditional spaces / Modern property facilities */}
        {stay.visibility.show_traditional_spaces !== false && Array.isArray(stay.traditional_spaces) && stay.traditional_spaces.length > 0 && (
          <div id="stay-spaces-section">
            <TraditionalSpacesSection
              spaces={stay.traditional_spaces}
              title={spacesTitle}
              subtitle={spacesSubtitle}
            />
          </div>
        )}

        {/* Comfort & amenities (Offset Right + Left Camel Guide) */}
        {stay.visibility.show_comfort_amenities !== false && Boolean(stay.amenities) && (
          <StaggeredCamelSection
            id="stay-amenities-section"
            align="right"
            topic="comfort"
            guideLabel={ui.sectionGuides.stayAmenities}
            tone="olive"
          >
            <AmenitiesSection amenities={stay.amenities} visibility={stay.visibility} />
          </StaggeredCamelSection>
        )}

        {/* Hotel Dining, Bar & Room-Service Menu */}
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

        {/* Policies & payments (Offset Left + Right Camel Guide) */}
        {stay.visibility.show_policies !== false && Boolean(stay.policies) && (
          <StaggeredCamelSection
            id="stay-policies-section"
            align="left"
            topic="policies"
            guideLabel={ui.sectionGuides.stayPolicies}
            tone="terracotta"
          >
            <PoliciesSection policies={stay.policies} />
          </StaggeredCamelSection>
        )}

        {/* Trust scores breakdown, pros/cons & traveler type highlights */}
        {hasTrustData && (
          <div id="stay-trust-section">
            <StayTrustAndTravelersSection
              trustScores={item?.trustScores}
              pros={item?.pros}
              cons={item?.cons}
              reviewHighlights={item?.reviewHighlights}
            />
          </div>
        )}

        {/* Side-by-Side Stay Comparison */}
        <StayCompareEmbed item={item} lang={lang} />

        {/* Frequently Asked Questions (FAQ) */}
        {stay.visibility?.show_faq !== false && stayFaqs.length > 0 && (
          <div id="stay-faq-section">
            <PlaceFAQSection
              faqs={stayFaqs}
              placeName={stay.name}
              subtitle={ui.stay.faqSubtitle}
              className="mm-tactile-card !rounded-3xl p-6 sm:p-8 shadow-[0_16px_38px_-14px_rgba(44,34,22,0.14)]"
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

        {/* End-of-Page Stay22 Conversion Banner */}
        <section
          aria-label={ui.stay.booking.endBannerTitle}
          className="mm-sand-callout !rounded-2xl p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5E6D3B]">
                {stay.name} · {localizedCityLabel}
              </p>
              {isBookingComAffiliate && <BookingComWordmark />}
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1F241D] leading-snug">
              {ui.stay.booking.endBannerTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#4A433A] max-w-2xl">
              {ui.stay.booking.endBannerSubtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            {dualMad && (
              <div className="text-start sm:text-end px-1">
                <div className="text-lg font-extrabold text-[#1F241D] tabular-nums leading-tight">
                  {dualMad}{' '}
                  {dualEur && (
                    <span className="text-xs font-semibold text-[#615B52] tabular-nums">
                      ({dualEur})
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-[#615B52]">{ui.stay.booking.estimatedNightly}</div>
              </div>
            )}

            <a
              href={affiliateBookingUrl}
              target="_blank"
              rel="sponsored noopener noreferrer"
              onClick={() =>
                trackStayAffiliateClick({
                  stayId: idString || stay.id,
                  stayName: stay.name,
                  city: stay.location.city,
                  placement: 'stay_end_banner',
                  url: affiliateBookingUrl,
                })
              }
              className={cn(
                'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-sm transition-all active:scale-98 whitespace-nowrap',
                isBookingComAffiliate
                  ? 'bg-[#006CE4] hover:bg-[#0055B8]'
                  : 'bg-[#5E6D3B] hover:bg-[#4B582E]'
              )}
            >
              {isBookingComAffiliate ? (
                <BookingComIcon className="w-6 h-6 shrink-0" withBorder />
              ) : (
                <CalendarCheck className="w-4 h-4 text-[#EEF2E6] shrink-0" />
              )}
              <span>{ctaLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-90 shrink-0" />
            </a>
          </div>
        </section>

        {/* Exact location bottom bar */}
        {stay.visibility.show_exact_location !== false && (
          <LocationBottomBar location={stay.location} propertyName={stay.name} />
        )}
      </div>

      {/* Unified Compact Bottom Booking & StayFit Dock (appears when hero booking card scrolls out of view & cookie banner is dismissed) */}
      <AnimatePresence>
        {!isHeroActionVisible && !fitModalOpen && consentStatus !== 'unset' && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 z-30 sm:w-[calc(100%-32px)] max-w-2xl pointer-events-none"
          >
            <div className="pointer-events-auto flex items-center justify-between gap-2 sm:gap-3 rounded-2xl border border-[#C9A84C]/55 bg-[#1F241D]/96 px-3 py-2 sm:px-4 sm:py-2.5 text-white shadow-[0_18px_40px_-10px_rgba(20,25,18,0.65)] backdrop-blur-md">
              <button
                type="button"
                onClick={isFitCompleted ? handleOpenResults : handleOpenStartQuiz}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 hover:bg-white/15 px-2.5 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer shrink-0 tabular-nums whitespace-nowrap"
              >
                <Compass className="w-3.5 h-3.5 text-[#F5D782] shrink-0" />
                <span>
                  {isFitCompleted && fitEvaluation && fitEvaluation.confirmedCount > 0
                    ? ui.stay.booking.stickyFitMatch(fitEvaluation.matchPercent)
                    : ui.stay.booking.stickyFitLabel}
                </span>
              </button>

              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-bold text-white">
                  {stay.name}
                </div>
                {dualMad && (
                  <div className="truncate text-[11px] font-semibold text-[#E8DAAA] tabular-nums">
                    {dualMad} {dualEur ? `(${dualEur})` : ''} {ui.stay.booking.perNightTag}
                  </div>
                )}
              </div>

              <a
                href={affiliateBookingUrl}
                target="_blank"
                rel="sponsored noopener noreferrer"
                onClick={() =>
                  trackStayAffiliateClick({
                    stayId: idString || stay.id,
                    stayName: stay.name,
                    city: stay.location.city,
                    placement: 'stay_sticky_dock',
                    url: affiliateBookingUrl,
                  })
                }
                className={cn(
                  'inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3.5 sm:px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors whitespace-nowrap shrink-0',
                  isBookingComAffiliate
                    ? 'bg-[#006CE4] hover:bg-[#0055B8]'
                    : 'bg-[#5E6D3B] hover:bg-[#4B582E]'
                )}
              >
                {isBookingComAffiliate && <BookingComIcon className="w-5 h-5 shrink-0" withBorder />}
                <span>{ui.stay.booking.stickyBookCta}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-90 shrink-0" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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

      {showMoveAroundCta && (
        <MoveAroundDrawer
          isOpen={moveAroundOpen}
          onClose={() => setMoveAroundOpen(false)}
          placeName={stay.name}
          cityId={showJemaaTransportCta ? 'marrakech' : stayCityKey}
          cityName={showJemaaTransportCta ? 'Marrakech' : stay.location.city}
          neighborhood={stayNeighborhood || (showJemaaTransportCta ? 'Jemaa el-Fna' : stay.location.city)}
          category="stays"
          ctaLabel="How to Get to This Stay"
        />
      )}
    </motion.div>
  );
}
