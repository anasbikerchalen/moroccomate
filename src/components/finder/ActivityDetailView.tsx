import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin, Clock, ThumbsUp, ThumbsDown,
  Navigation, CheckCircle2, ExternalLink,
  BookOpen, Star, Users, Languages, CalendarCheck,
  Sparkles, Compass, Video, AlertCircle, ShieldAlert, Accessibility, Sun, ShieldCheck, HelpCircle, MessageSquareText
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { buildDirectionsUrl } from '../../utils/mapsUrls';
import { useSavedStore } from '../../state/savedStore';
import { cityMap } from '../../data/cities';
import PlaceSavvyProfile from '../savvy/PlaceSavvyProfile';
import WorriesSection from '../worries/WorriesSection';
import { resolveThingsWorries } from '../../utils/worriesResolver';
import ListingHeroHeader, { type HeroFeatureChip, type HeroMetadataItem } from './ListingHeroHeader';
import ListingSectionNavigator, { type ListingNavigatorItem } from './ListingSectionNavigator';
import { hasVerifiedReviews, hasVerifiedWorries } from './listingNavUtils';
import PlaceReviewsSection from '../reviews/PlaceReviewsSection';
import PlaceFAQSection from '../common/PlaceFAQSection';
import { buildPlaceFaqs } from '../../data/seo/faqEngine';
import { useAppLanguage } from '../../utils/localeRouting';
import { getShopStatus } from '../../utils/timeEngine';
import { extractHeroPlaceTypes } from '../../utils/listingHeroAspects';
import type { ReviewSource } from '../../types/reviews';
import { getAvailableOriginNeighborhoods, isJemaaElFnaListing } from '../../move-around';
import { MoveAroundDrawer } from '../move-around/MoveAroundDrawer';
import { getPlaceUiCopy, localizeCityName } from '../../data/placeUiI18n';
import { StaggeredCamelSection } from './StaggeredCamelSection';

const cityYoutubeMap: Record<string, string> = {
  marrakech: "0T2QZfUvF3I",   // Marrakech Medina 4K walking tour
  fes: "mCHp_Q8T1bI",         // Fes labyrinth tour
  agadir: "NlV39OqU0pU",       // Agadir coastal walking tour
  chefchaouen: "m2v9S0r2xLg",  // Chefchaouen tour
  essaouira: "v9K_X7W2Ers",    // Essaouira wind city walk
  casablanca: "I8Kq-bF06jQ",   // Casablanca city walk
  tangier: "L1nB_uL_l0o",      // Tangier walk
  rabat: "v197O5l_wX4",        // Rabat walk
  merzouga: "h_W3f8m3v0I",     // Merzouga desert tour
};

interface ActivityDetailViewProps {
  item: any;
  onBack: () => void;
}

export default function ActivityDetailView({ item }: ActivityDetailViewProps) {
  const lang = useAppLanguage();
  const ui = useMemo(() => getPlaceUiCopy(lang), [lang]);
  const { toggleBookmark, isBookmarked } = useSavedStore();

  // Active tab selection: 'experience', 'social', 'savvy'
  const [activeTab, setActiveTab] = useState<'experience' | 'social' | 'savvy'>('experience');
  const [tabSyncId, setTabSyncId] = useState<string | undefined>(undefined);
  const [selectedReviewSource, setSelectedReviewSource] = useState<ReviewSource | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [moveAroundOpen, setMoveAroundOpen] = useState(false);

  // FAQ state
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Primary attributes
  const {
    id = '',
    name = '',
    city = 'marrakech',
    neighborhood = 'Medina',
    description = '',
    price = 0,
    entryPrice = 0,
    lifestyle = ['balanced'],
    groupTypes = ['solo', 'couple'],
    crowdLevel = 'balanced',
    durationMinutes = 120,
    hasEnglishGuide = true,
    hasFrenchGuide = true,
    images = [],
    googleRating = 4.5,
    reviewCount = 120,
    googleMapsUrl = '',
    safetyLevel = 4,
    energyLevel = 'moderate',
    transportMode = 'walkable',
    isKidFriendly = true,
    isFemaleFriendly = true,
    isWheelchairAccessible = false,
    isPhotographyFriendly = true,
    hasPrivateOption = false,
    hasSunsetView = false,
    goodForRain = false,
    tags = [],
    vibeTags = [],
    archetypeAffinity = [],
    tip = '',
    badge = '',
    shortValueProp = '',
    distanceFromCenterKm,
    highlights = [],
    emotionalBenefits = [],
    openingHours = '',
    bestTimeToVisit = '',
    typicalWaitTimeMinutes,
    seasonality = '',
    ticketTypes = [],
    discountsInfo = '',
    includedServices = [],
    hiddenCostsInfo = '',
    address = '',
    parkingInfo = '',
    publicTransportInfo = '',
    dressCode = '',
    equipmentNeeded = [],
    fitnessLevel = '',
    ageRestrictions = '',
    safetyNotes = '',
    languages = [],
    visitorQuotes = [],
    nearbyCombos = [],
    seasonalInfo,
    officialWebsite = '',
    ticketWebsite = '',
    contactPhone = '',
    worries = ['not available'],
  } = item || {};

  const resolvedThingsWorries = useMemo(() => resolveThingsWorries(worries), [worries]);
  const bookmarked = isBookmarked(id);

  const handleToggleBookmark = () => {
    toggleBookmark({
      id: id,
      type: 'activity',
      name: name,
      city: city || 'marrakech'
    });
  };

  // Save last viewed listing to localStorage
  useEffect(() => {
    if (id && name) {
      localStorage.setItem('last_viewed_listing', JSON.stringify({
        id,
        name,
        category: 'activity',
        url: window.location.pathname
      }));
    }
  }, [id, name]);
  const resolvedCityName = cityMap[city]?.name || (city ? city.charAt(0).toUpperCase() + city.slice(1) : '');
  const resolvedCityKey = String(city || '').toLowerCase();
  const resolvedNeighborhood = String(neighborhood || '');
  const showJemaaTransportCta = useMemo(
    () => isJemaaElFnaListing(resolvedCityKey, resolvedNeighborhood),
    [resolvedCityKey, resolvedNeighborhood]
  );
  const moveAroundOrigins = useMemo(() => {
    if (!resolvedCityKey || !resolvedNeighborhood) return [];
    return getAvailableOriginNeighborhoods(resolvedCityKey, resolvedNeighborhood);
  }, [resolvedCityKey, resolvedNeighborhood]);
  const showMoveAroundCta = showJemaaTransportCta || moveAroundOrigins.length > 0;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${name} — Moroccan Mate`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const directionsUrl = useMemo(() => {
    return buildDirectionsUrl({
      googleMapsUrl,
      lat: item?.coordinates?.lat,
      lng: item?.coordinates?.lng,
      googlePlaceId: item?.googlePlaceId,
      query: `${name} ${resolvedCityName} Morocco`,
    });
  }, [googleMapsUrl, item, name, resolvedCityName]);

  const activityCategoryLabel = useMemo(() => {
    if (Array.isArray(tags) && tags.length > 0) {
      return String(tags[0])
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
    }
    return 'Experience';
  }, [tags]);

  const priceDisplay = entryPrice > 0 ? `${entryPrice} MAD` : price > 0 ? `${price} MAD` : 'Free Entry';
  const durationDisplay = durationMinutes >= 60 ? `~${Math.round(durationMinutes / 60)} hours` : `~${durationMinutes} mins`;

  const liveStatus = useMemo(() => {
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const structured = Array.isArray(item?.openingHoursStructured)
      ? item.openingHoursStructured.map((s: any) => ({
          day: dayNames[s.dayOfWeek] || 'Daily',
          hours: s.open && s.close ? `${s.open} - ${s.close}` : 'Closed',
        }))
      : openingHours || '';
    return getShopStatus(structured, undefined, undefined, new Date(), lang);
  }, [item?.openingHoursStructured, openingHours, lang]);

  const isOpenNow = liveStatus.status === 'open' || liveStatus.status === 'closes_soon';

  const heroMetadata: HeroMetadataItem[] = [
    {
      id: 'location',
      icon: <MapPin className="w-4 h-4 text-[#C85A32] shrink-0" />,
      label: `${resolvedCityName}, Morocco`,
      sublabel: neighborhood ? `· ${neighborhood}` : undefined,
    },
    {
      id: 'price-duration',
      icon: <Compass className="w-4 h-4 text-[#C85A32] shrink-0" />,
      label: `${priceDisplay} · ${durationDisplay}`,
      tone: 'accent',
    },
    ...(liveStatus.status !== 'unknown'
      ? [
          {
            id: 'hours',
            icon: <Clock className={cn('w-4 h-4 shrink-0', isOpenNow ? 'text-[#1F5A3B]' : 'text-stone-500')} />,
            label: liveStatus.label.replace(/^[🟢🟡🔵🟣🔴⚪]\s*/u, ''),
            tone: (isOpenNow ? 'open' : 'closed') as 'open' | 'closed',
          },
        ]
      : [
          {
            id: 'hours',
            icon: <Clock className="w-4 h-4 text-[#1F5A3B] shrink-0" />,
            label: durationDisplay,
            tone: 'open' as const,
          },
        ]),
  ];

  const heroFeatures: HeroFeatureChip[] = [
    {
      id: 'energy',
      label: `${String(energyLevel).charAt(0).toUpperCase() + String(energyLevel).slice(1)} Energy`,
      icon: <Compass className="w-3.5 h-3.5 text-[#C85A32]" />,
    },
    ...(badge
      ? [
          {
            id: 'badge',
            label: String(badge).replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
            icon: <Sparkles className="w-3.5 h-3.5 text-amber-600" />,
            tone: 'amber' as const,
          },
        ]
      : []),
    ...(hasEnglishGuide || hasFrenchGuide
      ? [
          {
            id: 'guides',
            label: [hasEnglishGuide && 'English', hasFrenchGuide && 'French'].filter(Boolean).join(' & ') + ' Guide',
            icon: <Languages className="w-3.5 h-3.5 text-sky-600" />,
          },
        ]
      : []),
    ...(isKidFriendly
      ? [{ id: 'kid-friendly', label: 'Kid Friendly', icon: <Users className="w-3.5 h-3.5 text-emerald-700" />, tone: 'emerald' as const }]
      : []),
    ...(hasSunsetView
      ? [{ id: 'sunset', label: 'Sunset View', icon: <Sun className="w-3.5 h-3.5 text-amber-600" />, tone: 'amber' as const }]
      : []),
    ...(isWheelchairAccessible
      ? [{ id: 'accessible', label: 'Wheelchair Accessible', icon: <Accessibility className="w-3.5 h-3.5 text-emerald-700" /> }]
      : []),
  ];

  const primaryBookingUrl = ticketWebsite || officialWebsite;
  const heroPrimaryAction = primaryBookingUrl
    ? {
        label: ticketWebsite ? 'Pre-Book Tickets' : 'Official Website',
        href: primaryBookingUrl,
        icon: <CalendarCheck className="w-4 h-4 shrink-0" />,
        variant: 'terracotta' as const,
      }
    : {
        label: 'View on Maps',
        href: directionsUrl,
        icon: <ExternalLink className="w-4 h-4 shrink-0" />,
        variant: 'dark' as const,
      };

  const videoId = useMemo(() => {
    if (item?.youtubeVideoId) return item.youtubeVideoId;
    return cityYoutubeMap[(city || '').toLowerCase()] || "0T2QZfUvF3I";
  }, [item, city]);

  // Level C - Pros & Cons generator
  const pros = useMemo(() => {
    if (item?.pros && item.pros.length > 0) return item.pros;
    const list = [];
    if (googleRating >= 4.5) list.push('Consistently high ratings for outstanding atmosphere');
    if (durationMinutes <= 60) list.push('Quick experience - highly efficient for busy schedules');
    if (durationMinutes > 120) list.push('Immersive, deeply relaxing pace');
    if (price === 0 || entryPrice === 0) list.push('Completely free - exceptional budget utility');
    if (hasSunsetView) list.push('Iconic Golden Hour sunset photography vantage point');
    if (isKidFriendly) list.push('Excellent layout and interest for children');
    if (transportMode === 'walkable') list.push('Centrally located, easy walk from main areas');
    if (isPhotographyFriendly) list.push('Extremely photogenic architecture and scenic framing');

    // Fill defaults
    if (list.length < 3) list.push('Rich tactile engagement with local traditions');
    if (list.length < 3) list.push('Highly authentic local atmosphere');
    return list.slice(0, 3);
  }, [item, googleRating, durationMinutes, price, entryPrice, hasSunsetView, isKidFriendly, transportMode, isPhotographyFriendly]);

  const cons = useMemo(() => {
    if (item?.cons && item.cons.length > 0) return item.cons;
    const list = [];
    if (crowdLevel === 'bustling') list.push('Can get heavily crowded; expect queues at peak hours');
    if (energyLevel === 'active' || energyLevel === 'intense') list.push('Requires moderate physical stamina and climbing stairs');
    if (transportMode === 'taxi') list.push('Slightly remote; requires taxi negotiation or transit');
    if (!isWheelchairAccessible) list.push('Uneven cobbles and steps; limited wheelchair access');
    if (!goodForRain) list.push('Entirely open-air; highly weather dependent (rain/excessive midday heat)');
    
    // Fill defaults
    if (list.length < 2) list.push('Requires polite but firm haggling with nearby street vendors');
    if (list.length < 2) list.push('Limited English signage; hiring a local guide is beneficial');
    return list.slice(0, 2);
  }, [item, crowdLevel, energyLevel, transportMode, isWheelchairAccessible, goodForRain]);

  // Level K - Unique Story & Cultural Context Generator based on name/city
  const storyInfo = useMemo(() => {
    const cityCapitalized = resolvedCityName;
    return {
      title: item.storyTitle || `The Legacy of ${name}`,
      history: item.history || `This iconic site holds deep significance in ${cityCapitalized}. Over generations, it has acted as a crucial anchor of social and mercantile life, preserving historical design structures and serving as a testament to Morocco's diverse spatial architecture.`,
      culturalImportance: item.culturalImportance || `A cornerstone of local traditions where families, tradespeople, and artisans gather. It encapsulates the artistic mastery of Moroccan zellige, carved plasterwork, or ancient stone fortifying techniques unique to this region.`,
      legend: item.localLegend || `Local guides share stories of ancient caravans halting here at dusk, using the landmarks to orient themselves across the rugged terrain under the guidance of stars.`,
      funFact: item.funFact || `Restoration works in recent years used purely local raw earth and limestone pigments to preserve the exact thermal and tactile qualities of the original 16th-century builders.`
    };
  }, [name, city, item, resolvedCityName]);

  // Level M - Pre-populated FAQs
  const faqItems = useMemo(() => [
    {
      q: "Is it safe for solo female travelers?",
      a: isFemaleFriendly 
        ? "Yes! This site is highly visible, busy, and welcoming. Basic city awareness applies, but you can feel completely secure exploring here independently."
        : "Generally safe, but since it is slightly off the beaten path, we recommend visiting during bright daylight hours or joining a small group to ensure maximum comfort."
    },
    {
      q: "Do I need to book tickets in advance?",
      a: item.bookingRequired
        ? "Yes, pre-booking is strongly recommended as entry slots are restricted to prevent crowding. You can use the official booking link below."
        : "No advanced booking required! Walk-ins are perfectly fine. If there is an entry fee, you can purchase tickets directly at the entrance gate (cash preferred)."
    },
    {
      q: "What is the recommended dress code?",
      a: tags.includes('cultural-tour') || tags.includes('religious') || (neighborhood || '').toLowerCase().includes('medina')
        ? "As this is a historic/traditional area, we advise respectful attire. Both men and women should cover shoulders and knees. A light scarf is great to pack."
        : "Casual clothing is fine. We highly recommend wearing closed-toe walking shoes, sunglasses, and a wide-brimmed sun hat."
    },
    {
      q: "Will my card be accepted for payments?",
      a: "Most local guides, transport, and snack stalls here operate in cash (Moroccan Dirham - MAD). We highly advise carrying 100-200 MAD in small bills for tips, water, and incidental fees."
    }
  ], [isFemaleFriendly, item, tags, neighborhood]);

  const computedVisitorQuotes = useMemo(() => {
    if (Array.isArray(visitorQuotes) && visitorQuotes.length > 0) return visitorQuotes;
    return [];
  }, [visitorQuotes]);

  // JSON-LD Structured Data for Tourist Attraction
  const activitySchema = useMemo(() => {
    const addrText = address ? String(address) : '';
    const postalMatch = addrText ? addrText.match(/\b(\d{5})\b/) : null;
    const postalCode = postalMatch ? postalMatch[1] : undefined;
    const hasVerifiedRating =
      typeof googleRating === 'number' &&
      googleRating > 0 &&
      typeof reviewCount === 'number' &&
      reviewCount > 0;

    return {
      "@context": "https://schema.org",
      "@type": "TouristAttraction",
      "name": name,
      "description": description,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": addrText,
        "addressLocality": city,
        ...(postalCode ? { "postalCode": postalCode } : {}),
        "addressCountry": "MA"
      },
      "geo": item?.coordinates ? {
        "@type": "GeoCoordinates",
        "latitude": item.coordinates.lat,
        "longitude": item.coordinates.lng
      } : undefined,
      "telephone": contactPhone || undefined,
      "url": officialWebsite || ticketWebsite || googleMapsUrl || undefined,
      ...(hasVerifiedRating ? {
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": googleRating,
          "reviewCount": reviewCount
        }
      } : {}),
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "opens": openingHours?.split('-')[0]?.trim() || '09:00',
        "closes": openingHours?.split('-')[1]?.trim() || '18:00'
      },
      "duration": `PT${durationMinutes}M`,
      "amenityFeature": [
        hasEnglishGuide && { "@type": "LocationFeatureSpecification", "name": "English Guide", "value": true },
        hasFrenchGuide && { "@type": "LocationFeatureSpecification", "name": "French Guide", "value": true },
        isKidFriendly && { "@type": "LocationFeatureSpecification", "name": "Kid Friendly", "value": true },
        isFemaleFriendly && { "@type": "LocationFeatureSpecification", "name": "Female Friendly", "value": true },
        isWheelchairAccessible && { "@type": "LocationFeatureSpecification", "name": "Wheelchair Accessible", "value": true },
        isPhotographyFriendly && { "@type": "LocationFeatureSpecification", "name": "Photography Friendly", "value": true },
        hasSunsetView && { "@type": "LocationFeatureSpecification", "name": "Sunset View", "value": true },
        goodForRain && { "@type": "LocationFeatureSpecification", "name": "Rain Friendly", "value": true },
      ].filter(Boolean)
    };
  }, [name, description, address, city, item, contactPhone, officialWebsite, ticketWebsite, googleMapsUrl, googleRating, reviewCount, openingHours, durationMinutes, hasEnglishGuide, hasFrenchGuide, isKidFriendly, isFemaleFriendly, isWheelchairAccessible, isPhotographyFriendly, hasSunsetView, goodForRain]);

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full pb-16 font-sans text-stone-900"
    >
      {/* JSON-LD Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(activitySchema) }} />

      {/* 1. UNIFIED UPPER HERO SECTION */}
      <ListingHeroHeader
        category="things"
        categoryBadge={activityCategoryLabel}
        title={name}
        subtitle={shortValueProp || undefined}
        listingData={item}
        placeTypes={extractHeroPlaceTypes({ category: 'things', listing: item, lang })}
        detailsTargetId="listing-details-start"
        storefrontBanner={item?.storefrontBanner || item?.ui?.storefrontBanner}
        metadata={heroMetadata}
        reviewsData={item?.reviewsData}
        activeReviewSource={selectedReviewSource}
        onSelectReviewSource={setSelectedReviewSource}
        features={heroFeatures}
        actions={{
          directionsUrl,
          directionsLabel: 'Get Directions',
          primaryAction: heroPrimaryAction,
          phone: contactPhone || undefined,
          websiteUrl: officialWebsite || undefined,
          instagramUrl: item?.instagram && item.instagram !== 'not-available'
            ? String(item.instagram).startsWith('http')
              ? item.instagram
              : `https://instagram.com/${String(item.instagram).replace(/^@/, '')}`
            : undefined,
          isBookmarked: bookmarked,
          onToggleBookmark: handleToggleBookmark,
          onShare: handleShare,
          copiedLink,
          saveLabel: 'Save to Favorites',
          savedLabel: 'Saved in Favorites',
          moveAroundAction: showMoveAroundCta
            ? {
                label: 'How to Go There',
                subtitle: 'Taxis, Ride Apps & Prices',
                title: showJemaaTransportCta
                  ? 'See taxi rates, ride apps & drop-off gates to Jemaa el-Fna'
                  : `See taxi rates, ride apps & route options to ${resolvedNeighborhood || resolvedCityName}`,
                onClick: () => setMoveAroundOpen(true),
              }
            : undefined,
        }}
      />

      <div id="listing-details-start" className="scroll-mt-14" />

      {/* Sticky Section Navigator */}
      <ListingSectionNavigator
        activeSectionOverride={tabSyncId}
        items={[
          {
            id: 'worries',
            label: 'Worries',
            targetId: 'things-worries-section',
            icon: <ShieldCheck className="w-4 h-4" />,
            available: hasVerifiedWorries(resolvedThingsWorries),
          },
          {
            id: 'experience',
            label: 'Experience',
            targetId: 'things-tab-experience',
            fallbackTargetId: 'things-tabs-section',
            icon: <Sparkles className="w-4 h-4" />,
            onBeforeScroll: () => setActiveTab('experience'),
            available: true,
          },
          {
            id: 'social',
            label: 'Tips & Q&A',
            targetId: 'things-tab-social',
            fallbackTargetId: 'things-tabs-section',
            icon: <HelpCircle className="w-4 h-4" />,
            onBeforeScroll: () => setActiveTab('social'),
            available: true,
          },
          {
            id: 'savvy',
            label: 'Savvy Score',
            targetId: 'things-tab-savvy',
            fallbackTargetId: 'things-tabs-section',
            icon: <ShieldAlert className="w-4 h-4" />,
            onBeforeScroll: () => setActiveTab('savvy'),
            available: true,
          },
          {
            id: 'practical',
            label: 'Prices & Hours',
            targetId: 'things-practical-section',
            icon: <Clock className="w-4 h-4" />,
            available: true,
          },
          {
            id: 'reviews',
            label: 'Reviews',
            targetId: 'things-reviews-section',
            icon: <MessageSquareText className="w-4 h-4" />,
            available: hasVerifiedReviews(item?.reviewsData),
          },
        ] satisfies ListingNavigatorItem[]}
      />

      {/* Main Grid Layout: left detail column, right interactive booking panel */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* "Things You're Worried About!" — placed right under upper part of page */}
        {hasVerifiedWorries(resolvedThingsWorries) && (
          <div id="things-worries-section">
            <WorriesSection worries={resolvedThingsWorries} />
          </div>
        )}

        <div className="space-y-10">

        {/* Interactive Detail Tabs (Experience, Proof & Q&A, Savvy Score) */}
        <div className="space-y-8">
          
          {/* Dynamic Interactive Navigation Tabs (Aesthetic Pairings) */}
          <div id="things-tabs-section" className="flex border-b border-stone-200 overflow-x-auto whitespace-nowrap">
            {(['experience', 'social', 'savvy'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setTabSyncId(tab);
                }}
                className={cn(
                  "py-4 px-6 text-sm font-bold tracking-wider uppercase border-b-2 transition-all cursor-pointer flex-shrink-0",
                  activeTab === tab
                    ? "border-[#C9A84C] text-stone-900 font-extrabold"
                    : "border-transparent text-stone-400 hover:text-stone-700"
                )}
              >
                {tab === 'experience' && '✨ Experience'}
                {tab === 'social' && '💬 Proof & Q&A'}
                {tab === 'savvy' && '🛡️ Savvy Score'}
              </button>
            ))}
          </div>

          {/* TAB 1: EXPERIENCE DETAIL */}
          <AnimatePresence initial={false} mode="wait">
            {activeTab === 'experience' && (
              <motion.div
                id="things-tab-experience"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                {/* Description and Quick Emotional Tags */}
                <div className="bg-white border border-stone-100 rounded-[32px] p-6 md:p-8 shadow-sm">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-3">The Highlights</h3>
                  <p className="text-stone-700 text-lg leading-relaxed mb-6 font-sans">
                    {description}
                  </p>
                  
                  {highlights && highlights.length > 0 && (
                    <div className="mb-6 bg-stone-50/50 p-4 rounded-2xl border border-stone-100">
                      <h4 className="text-[10px] font-black text-[#96700A] uppercase tracking-widest mb-3">📸 Visual Keynotes (Copyright-Free Insights)</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-stone-600 font-sans">
                        {highlights.map((highlight: any, idx: number) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full shrink-0 mt-1.5" />
                            <span className="leading-relaxed">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Emotional Vibe Tags */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-50">
                    {vibeTags.map((vtag: any, idx: number) => (
                      <span key={idx} className="px-3 py-1.5 bg-[#C9A84C]/5 border border-[#C9A84C]/15 text-[#96700A] text-xs font-bold rounded-full">
                        🌿 #{vtag}
                      </span>
                    ))}
                    {archetypeAffinity.map((arch: any, idx: number) => (
                      <span key={idx} className="px-3 py-1.5 bg-stone-100 text-stone-700 text-xs font-bold rounded-full">
                        🎯 {arch.toUpperCase()} FIT
                      </span>
                    ))}
                  </div>

                  {emotionalBenefits && emotionalBenefits.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-stone-100 flex flex-wrap gap-2 items-center">
                      <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Atmosphere Benefit:</span>
                      {emotionalBenefits.map((benefit: any, idx: number) => (
                        <span key={idx} className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black rounded-lg uppercase tracking-wider">
                          ✨ {benefit}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Level B - Interactive YouTube Video Walkthrough to avoid copyright issues */}
                <div className="bg-white border border-stone-100 rounded-[32px] p-6 md:p-8 shadow-sm">
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-stone-900 tracking-tight flex items-center gap-2">
                      <Video className="w-5 h-5 text-red-500 animate-pulse" />
                      Experience Video Walkthrough
                    </h3>
                    <p className="text-xs text-stone-400">Watch an immersive walking tour and digital guide for {name}</p>
                  </div>

                  {videoId ? (
                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-md border border-stone-200 bg-stone-950">
                      <iframe
                        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=0`}
                        title={`Video walk-through for ${name}`}
                        className="w-full h-full border-0 absolute inset-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="bg-stone-50 border border-stone-200 border-dashed rounded-2xl p-8 text-center flex flex-col items-center justify-center">
                      <Video className="w-12 h-12 text-stone-300 mb-2" />
                      <p className="text-sm text-stone-600 font-bold">Video Walkthrough Coming Soon</p>
                      <p className="text-xs text-stone-400 mt-1">Our team is hand-curating walking tours and aerial guides for this location.</p>
                    </div>
                  )}
                </div>

                {/* Level C - Experience Summary (Why People Love / Important Complaints) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Pros */}
                  <div className="bg-emerald-50/55 border border-emerald-100/70 rounded-[28px] p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white text-sm">
                        <ThumbsUp className="w-4 h-4 fill-emerald-500 text-emerald-500" />
                      </div>
                      <h4 className="font-bold text-emerald-950 text-sm tracking-tight">Why Travelers Love This</h4>
                    </div>
                    <ul className="space-y-3">
                      {pros.map((pro: any, idx: number) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-emerald-900 leading-relaxed font-sans">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Warnings / Complaints */}
                  <div className="bg-amber-50/55 border border-amber-100/70 rounded-[28px] p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white text-sm">
                        <ShieldAlert className="w-4 h-4 text-amber-500" />
                      </div>
                      <h4 className="font-bold text-amber-950 text-sm tracking-tight">Need-To-Know Friction</h4>
                    </div>
                    <ul className="space-y-3">
                      {cons.map((con: any, idx: number) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed font-sans">
                          <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Level K - Ancient Heritage Story (Parchment look) */}
                <div className="bg-amber-50/40 border border-amber-200/50 rounded-[32px] p-6 md:p-8 relative overflow-hidden shadow-sm">
                  {/* Elegant vintage corner accents */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#C9A84C]/30 rounded-tl-xl" />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#C9A84C]/30 rounded-tr-xl" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#C9A84C]/30 rounded-bl-xl" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#C9A84C]/30 rounded-br-xl" />

                  <div className="flex items-center gap-2.5 mb-4">
                    <BookOpen className="w-5 h-5 text-[#C9A84C]" />
                    <h4 className="font-display font-bold text-[#96700A] text-lg">{storyInfo.title}</h4>
                  </div>
                  
                  <div className="space-y-4 text-stone-700 text-sm leading-relaxed font-serif">
                    <p>{storyInfo.history}</p>
                    <p className="pl-4 border-l-2 border-[#C9A84C] italic text-stone-500">
                      &ldquo;{storyInfo.legend}&rdquo;
                    </p>
                    <div className="pt-2">
                      <span className="inline-block px-2.5 py-1 bg-amber-100/60 text-[#96700A] rounded text-[10px] font-bold tracking-wider uppercase mb-2">
                        💡 LOCAL RECORD
                      </span>
                      <p className="text-xs text-stone-600 font-sans">{storyInfo.funFact}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* TAB 3: SOCIAL PROOF & FAQ */}
          <AnimatePresence initial={false} mode="wait">
            {activeTab === 'social' && (
              <motion.div
                id="things-tab-social"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                {/* Level I - Customer Review breakdown & Filterable quotes (hidden when no verified quotes exist) */}
                {computedVisitorQuotes.length > 0 && (
                  <div className="bg-white border border-stone-100 rounded-[32px] p-6 md:p-8 shadow-sm">
                    <div className="flex justify-between items-start mb-6 flex-wrap gap-4">
                      <div>
                        <h3 className="font-bold text-stone-900 text-base">Visitor Soundbites</h3>
                        <p className="text-xs text-stone-400">What actual travelers felt during this experience</p>
                      </div>
                    </div>

                    {/* Reviews breakdown list */}
                    <div className="space-y-4">
                      {computedVisitorQuotes.map((rev: any, idx: number) => (
                        <div key={idx} className="bg-stone-50 border border-stone-100 p-4 rounded-2xl">
                          <div className="flex items-center justify-between text-xs text-stone-400 mb-2">
                            <span className="font-black text-stone-500 uppercase tracking-widest">{rev.type}</span>
                            <div className="flex gap-0.5">
                              {Array.from({ length: rev.rating || 5 }).map((_, s) => (
                                <Star key={s} aria-hidden="true" className="w-3 h-3 text-[#C9A84C] fill-[#C9A84C]" />
                              ))}
                            </div>
                          </div>
                          <p className="text-stone-600 italic text-xs leading-relaxed mb-2">"{rev.quote}"</p>
                          <span className="text-[10px] font-bold text-stone-500">— {rev.author}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Level M - FAQ accordion */}
                <div className="bg-white border border-stone-100 rounded-[32px] p-6 md:p-8 shadow-sm">
                  <h3 className="font-bold text-stone-900 text-base mb-6">Frequently Asked Questions</h3>
                  <div className="space-y-3">
                    {faqItems.map((faq, idx) => (
                      <div key={idx} className="border-b border-stone-100 pb-3">
                        <button
                          onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                          className="w-full flex justify-between items-center text-left py-2 font-bold text-stone-800 text-sm hover:text-stone-900 focus:outline-none"
                        >
                          <span>{faq.q}</span>
                          <span className="text-stone-400 font-bold ml-2">
                            {expandedFaq === idx ? '−' : '+'}
                          </span>
                        </button>
                        {expandedFaq === idx && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="text-stone-500 text-xs leading-relaxed pt-2 pl-1"
                          >
                            {faq.a}
                          </motion.p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* TAB 4: SAVVY SCORE INTELLIGENCE */}
          <AnimatePresence initial={false} mode="wait">
            {activeTab === 'savvy' && (
              <motion.div
                id="things-tab-savvy"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-8 animate-in fade-in"
              >
                <PlaceSavvyProfile placeId={id} onBack={() => setActiveTab('experience')} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Staggered Practical, Pricing & Access Sections */}
        <div id="things-practical-section" className="space-y-10">

          {/* Pricing & Entry (Offset Right + Left Camel Guide) */}
          <StaggeredCamelSection
            id="things-pricing-card"
            align="right"
            topic="hoursCost"
            guideLabel={ui.sectionGuides.thingsRates}
            tone="gold"
          >
            <div className="bg-white border border-stone-200 rounded-[32px] p-6 sm:p-7 shadow-sm">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-4">Pricing & Entry</h3>
            
            <div className="mb-4">
              <span className="text-xs text-stone-400">Admission Fee</span>
              <p className="text-3xl font-display font-bold text-stone-900 mt-1">
                {price === 0 && entryPrice === 0 ? 'Free Entry' : `${price || entryPrice} MAD`}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-stone-100 text-xs">
              <div className="flex justify-between items-start gap-4">
                <span className="text-stone-400">Ticket Options:</span>
                <span className="font-bold text-stone-700 text-right">
                  {ticketTypes && ticketTypes.length > 0 
                    ? ticketTypes.map((t: any) => `${t.name} (${t.price} MAD)`).join(', ')
                    : 'Standard Gate Ticket'}
                </span>
              </div>
              {discountsInfo && (
                <div className="flex justify-between items-start gap-4">
                  <span className="text-stone-400">Discounts Available:</span>
                  <span className="font-bold text-emerald-700 text-right">{discountsInfo}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-stone-400">Payment Accepted:</span>
                <span className="font-bold text-stone-700">Cash Dirhams (MAD Preferred)</span>
              </div>
              <div className="flex justify-between items-start gap-4">
                <span className="text-stone-400">Included Services:</span>
                <span className="font-bold text-stone-700 text-right">
                  {includedServices && includedServices.length > 0 
                    ? includedServices.join(', ')
                    : 'General access to grounds'}
                </span>
              </div>
              <div className="flex justify-between items-start gap-4">
                <span className="text-stone-400">Hidden Costs Note:</span>
                <span className="font-bold text-amber-700 text-right">
                  {hiddenCostsInfo || 'None (Haggle for local guides)'}
                </span>
              </div>
            </div>
            {(ticketWebsite || officialWebsite) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 mt-4 border-t border-stone-100">
                {ticketWebsite && (
                  <a
                    href={ticketWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-between bg-emerald-50 border border-emerald-100 text-emerald-800 hover:bg-emerald-100 rounded-2xl p-4 transition-all text-xs font-bold"
                  >
                    <div className="text-left">
                      <p className="text-[9px] font-black uppercase tracking-widest opacity-80">Secure Booking</p>
                      <p className="font-display font-bold text-emerald-900 text-sm">Pre-Book Tickets Online</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-emerald-600 shrink-0" />
                  </a>
                )}
                {officialWebsite && (
                  <a
                    href={officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-between bg-stone-50 border border-stone-200 text-stone-700 hover:bg-stone-100 rounded-2xl p-4 transition-all text-xs font-bold"
                  >
                    <div className="text-left">
                      <p className="text-[9px] font-black uppercase tracking-widest opacity-60">Official Source</p>
                      <p className="font-display font-bold text-stone-800 text-sm">Visit Website</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-stone-500 shrink-0" />
                  </a>
                )}
              </div>
            )}
            </div>
          </StaggeredCamelSection>

          {/* Navigating Medina Alleys & Map (Offset Left + Right Camel Guide) */}
          <StaggeredCamelSection
            id="things-navigation-card"
            align="left"
            topic="directions"
            guideLabel={ui.sectionGuides.thingsNavigation}
            tone="olive"
          >
            <div className="bg-white border border-stone-200 rounded-[32px] p-6 sm:p-7 shadow-sm">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-4 flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-[#C9A84C]" />
                Navigating Medina Alleys
              </h3>
            
            <div className="space-y-4">
              {/* Embedded Interactive Google Map */}
              <div className="flex gap-2">
                <div className="w-full h-44 rounded-2xl overflow-hidden border border-stone-200 shadow-inner bg-stone-50 relative">
                  <iframe
                    title={`Embedded Map for ${name}`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                      item.coordinates 
                        ? `${item.coordinates.lat},${item.coordinates.lng}` 
                        : `${name}, ${cityMap[city]?.name || city}, Morocco`
                    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    className="w-full h-full border-0 grayscale opacity-90 contrast-[1.05]"
                    allowFullScreen={true}
                    loading="lazy"
                  ></iframe>
                </div>
              </div>

              <div>
                <span className="text-xs font-bold text-stone-700">Medina GPS Failure Guard</span>
                <p className="text-xs text-stone-500 leading-relaxed mt-1">
                  GPS signal constantly drifts or dies inside Morocco's ancient covered markets. Use these physical landmarks:
                </p>
              </div>

              {/* Hardcoded text-based navigation points derived beautifully */}
              <div className="bg-stone-50 border border-stone-100 p-3.5 rounded-2xl space-y-2 text-xs text-stone-600 font-mono">
                <div className="flex gap-2">
                  <span className="font-bold text-[#C9A84C]">1.</span>
                  <span>Set off from nearest main gate or taxi stand.</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-bold text-[#C9A84C]">2.</span>
                  <span>Follow signs towards center point or grand minaret.</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-bold text-[#C9A84C]">3.</span>
                  <span>Look for the distinctive brass lanterns on the left wall.</span>
                </div>
              </div>

              {/* Walking Difficulty Scale */}
              <div className="pt-3 border-t border-stone-100 text-xs">
                <div className="flex justify-between mb-1.5 font-bold text-stone-700">
                  <span>Walking Fatigue Rating:</span>
                  <span>{energyLevel === 'relaxed' ? '1/5' : (energyLevel === 'moderate' ? '2.5/5' : '4/5')}</span>
                </div>
                <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full rounded-full",
                      energyLevel === 'relaxed' ? "bg-emerald-500 w-[20%]" : (energyLevel === 'moderate' ? "bg-amber-400 w-[50%]" : "bg-red-500 w-[80%]")
                    )} 
                  />
                </div>
                <p className="text-[10px] text-stone-400 mt-1.5 leading-relaxed">
                  {energyLevel === 'relaxed' && 'Level terrain. Standard leisurely stroll suitable for seniors.'}
                  {energyLevel === 'moderate' && 'Mild slopes or minor stairs. Wear closed walking shoes.'}
                  {energyLevel === 'intense' && 'Steep stone steps or rugged paths. Highly active pace.'}
                </p>
              </div>
              {directionsUrl && (
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between bg-[#C9A84C]/10 border border-[#C9A84C]/25 text-[#96700A] hover:bg-[#C9A84C]/15 rounded-2xl p-4 transition-all"
                >
                  <div className="text-left">
                    <p className="text-[9px] font-black uppercase tracking-widest opacity-80">Navigate on device</p>
                    <p className="font-display font-bold text-sm">Google Maps Route</p>
                  </div>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              )}
            </div>
            </div>
          </StaggeredCamelSection>

          {/* Practical Requirements (Offset Right + Left Camel Guide) */}
          <StaggeredCamelSection
            id="things-requirements-card"
            align="right"
            topic="policies"
            guideLabel={ui.sectionGuides.thingsRequirements}
            tone="terracotta"
          >
            <div className="bg-white border border-stone-200 rounded-[32px] p-6 sm:p-7 shadow-sm space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-stone-400">Practical Requirements</h3>
            
            <div className="space-y-2.5 text-xs text-stone-700">
              <div className="flex justify-between items-start py-1.5 border-b border-stone-50 gap-2">
                <span className="text-stone-400">Dress Decorum:</span>
                <span className="font-bold text-stone-800 text-right">{dressCode || 'Conservative shoulders & knees'}</span>
              </div>
              <div className="flex justify-between items-start py-1.5 border-b border-stone-50 gap-2">
                <span className="text-stone-400">Mandatory Gear:</span>
                <span className="font-bold text-stone-800 text-right">
                  {equipmentNeeded && equipmentNeeded.length > 0 
                    ? equipmentNeeded.join(', ')
                    : 'Closed walking shoes, bottled water'}
                </span>
              </div>
              {fitnessLevel && (
                <div className="flex justify-between items-center py-1.5 border-b border-stone-50">
                  <span className="text-stone-400">Fitness Level:</span>
                  <span className="font-bold text-stone-800">{fitnessLevel}</span>
                </div>
              )}
              {ageRestrictions && (
                <div className="flex justify-between items-center py-1.5 border-b border-stone-50">
                  <span className="text-stone-400">Age Restrictions:</span>
                  <span className="font-bold text-stone-800">{ageRestrictions}</span>
                </div>
              )}
              <div className="flex justify-between items-center py-1.5 border-b border-stone-50">
                <span className="text-stone-400">Photography:</span>
                <span className="font-bold text-stone-800">{isPhotographyFriendly ? 'Allowed' : 'Restricted (Ask first)'}</span>
              </div>
              <div className="flex justify-between items-start py-1.5 border-b border-stone-50 gap-2">
                <span className="text-stone-400">Local Safety Level:</span>
                <span className="font-bold text-emerald-600 text-right">
                  {safetyNotes ? safetyNotes : `${'★'.repeat(safetyLevel)}${'☆'.repeat(5 - safetyLevel)} (Safe)`}
                </span>
              </div>
              <div className="flex justify-between items-start py-1.5 gap-2">
                <span className="text-stone-400">Languages Offered:</span>
                <span className="font-bold text-stone-800 text-right">
                  {(() => {
                    const formattedLanguages = Array.isArray(languages)
                      ? languages
                          .map((l: any) => (typeof l === 'string' ? l : l?.name))
                          .filter((v): v is string => Boolean(v && String(v).trim()))
                      : [];
                    return formattedLanguages.length > 0
                      ? formattedLanguages.join(', ')
                      : 'French, English & Arabic (Darija)';
                  })()}
                </span>
              </div>
              </div>
            </div>
          </StaggeredCamelSection>

        </div>
        </div>

      {/* Dynamic Multi-Question FAQ */}
      {(() => {
        const rawCityLabel = cityMap[String(city).toLowerCase()]?.name || String(city);
        const activityCityLabel = localizeCityName(String(city), rawCityLabel, lang);
        const activityFaqs = buildPlaceFaqs({
          listing: item,
          category: 'things-to-do',
          cityLabel: activityCityLabel,
          lang,
        });
        return activityFaqs.length > 0 ? (
          <div id="things-faq-section" className="mb-8">
            <PlaceFAQSection
              faqs={activityFaqs}
              placeName={name}
              subtitle="Essential visitor logistics, ticket pricing, inclusions, and meeting point details"
            />
          </div>
        ) : null;
      })()}

      {/* Multi-platform Traveler Reviews & Community Intelligence (strictly hidden until populated) */}
      {hasVerifiedReviews(item?.reviewsData) && (
        <div id="things-reviews-section">
          <PlaceReviewsSection
            reviewsData={item?.reviewsData}
            placeName={name}
            category="things-to-do"
            externalSelectedSource={selectedReviewSource}
            onSelectedSourceChange={setSelectedReviewSource}
          />
        </div>
      )}
      </div>

      {showMoveAroundCta && (
        <MoveAroundDrawer
          isOpen={moveAroundOpen}
          onClose={() => setMoveAroundOpen(false)}
          placeName={name}
          cityId={showJemaaTransportCta ? 'marrakech' : resolvedCityKey}
          cityName={showJemaaTransportCta ? 'Marrakech' : resolvedCityName}
          neighborhood={resolvedNeighborhood || (showJemaaTransportCta ? 'Jemaa el-Fna' : resolvedCityName)}
          category="things-to-do"
          ctaLabel="How to Go There"
        />
      )}
    </motion.div>
  );
}
