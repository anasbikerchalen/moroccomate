import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MapPin,
  ExternalLink,
  Compass,
  Clock,
  Users,
  Languages,
  ShieldCheck,
  Accessibility,
  CalendarCheck,
  Phone,
  Sparkles,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import type { ActivityListing } from '../../things-to-do';
import { formatDuration, formatPrice, formatGroupLabel, getCityLabel } from '../../things-to-do';
import { useSavedStore } from '../../state/savedStore';
import ListingHeroHeader, { type HeroFeatureChip, type HeroMetadataItem } from '../finder/ListingHeroHeader';
import type { ReviewSource } from '../../types/reviews';
import { getAvailableOriginNeighborhoods, isJemaaElFnaListing } from '../../move-around';
import { MoveAroundDrawer } from '../move-around/MoveAroundDrawer';
import { useAppLanguage } from '../../utils/localeRouting';
import { getPlaceUiCopy, localizeDayName } from '../../data/placeUiI18n';
import { getShopStatus } from '../../utils/timeEngine';
import { extractHeroPlaceTypes } from '../../utils/listingHeroAspects';

interface ActivityHeaderProps {
  activity: ActivityListing;
  activeReviewSource?: ReviewSource | null;
  onSelectReviewSource?: (source: ReviewSource | null) => void;
}

const DAY_NAMES_BY_INDEX = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/**
 * Unified Things to Do hero header with separated full-screen mascot stage,
 * multi-source + 4 aspect ratings, live Open Now status, and booking/social hub.
 */
export const ActivityHeader: React.FC<ActivityHeaderProps> = ({
  activity,
  activeReviewSource,
  onSelectReviewSource,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang);
  const { toggleBookmark, isBookmarked } = useSavedStore();
  const [copiedLink, setCopiedLink] = useState(false);
  const [moveAroundOpen, setMoveAroundOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);

  const bookmarked = isBookmarked(activity.id);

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

  const activityCityKey = String(activity.city || '').toLowerCase();
  const activityNeighborhood = String(activity.neighborhood || '');
  const showJemaaTransportCta = useMemo(
    () => isJemaaElFnaListing(activityCityKey, activityNeighborhood),
    [activityCityKey, activityNeighborhood]
  );
  const moveAroundOrigins = useMemo(() => {
    if (!activityCityKey || !activityNeighborhood) return [];
    return getAvailableOriginNeighborhoods(activityCityKey, activityNeighborhood);
  }, [activityCityKey, activityNeighborhood]);
  const showMoveAroundCta = showJemaaTransportCta || moveAroundOrigins.length > 0;

  const cityLabel = getCityLabel(activity.city);
  const directionsUrl =
    activity.directions_url ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${activity.name} ${cityLabel || ''} Morocco`
    )}`;

  const duration = formatDuration(activity.duration_minutes);
  const price = formatPrice(activity.pricing);
  const groupLabel = formatGroupLabel(activity.capacity);

  const structuredHoursEntries = useMemo<Array<{ day: string; hours: string }>>(() => {
    if (!Array.isArray(activity.openingHoursStructured) || activity.openingHoursStructured.length === 0) {
      return [];
    }
    return activity.openingHoursStructured.map((slot) => ({
      day: DAY_NAMES_BY_INDEX[slot.dayOfWeek] || 'Daily',
      hours: slot.open && slot.close ? `${slot.open} - ${slot.close}` : 'Closed',
    }));
  }, [activity.openingHoursStructured]);

  const liveActivityStatus = useMemo(() => {
    const source = structuredHoursEntries.length > 0 ? structuredHoursEntries : (activity.schedule_text || '');
    return getShopStatus(source, undefined, undefined, new Date(), lang);
  }, [structuredHoursEntries, activity.schedule_text, lang]);

  const isActivityOpenNow =
    liveActivityStatus.status === 'open' ||
    liveActivityStatus.status === 'closes_soon' ||
    liveActivityStatus.status === 'ramadan_night';
  const hasScheduleList = structuredHoursEntries.length > 0;

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `${activity.name} — Moroccan Mate`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const metadata: HeroMetadataItem[] = useMemo(() => {
    const locationParts = [
      cityLabel ? `${cityLabel}, ${ui.hero.morocco}` : undefined,
      activity.neighborhood,
      activity.location_descriptor,
    ].filter(Boolean);

    return [
      {
        id: 'location',
        icon: <MapPin className="w-4 h-4 text-[#C85A32] shrink-0" />,
        label: locationParts[0] || ui.hero.morocco,
        sublabel: locationParts.length > 1 ? `· ${locationParts.slice(1).join(' · ')}` : undefined,
      },
      ...(price || duration
        ? [
            {
              id: 'price-duration',
              icon: <Compass className="w-4 h-4 text-[#C85A32] shrink-0" />,
              label: [price, duration].filter(Boolean).join(' · '),
              tone: 'accent' as const,
            },
          ]
        : []),
      ...(liveActivityStatus.status !== 'unknown' || hasScheduleList
        ? [
            {
              id: 'hours',
              icon: (
                <Clock
                  className={cn(
                    'w-4 h-4 shrink-0',
                    isActivityOpenNow ? 'text-[#1F5A3B]' : 'text-stone-500'
                  )}
                />
              ),
              label: liveActivityStatus.label.replace(/^[🟢🟡🔵🟣🔴⚪]\s*/u, ''),
              tone: (isActivityOpenNow ? 'open' : 'closed') as 'open' | 'closed',
              onClick: hasScheduleList ? () => setIsScheduleOpen((prev) => !prev) : undefined,
              isExpanded: isScheduleOpen,
              popoverContent: hasScheduleList ? (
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
                        isActivityOpenNow
                          ? 'text-emerald-700 bg-emerald-50 border-emerald-200/60'
                          : 'text-rose-700 bg-rose-50 border-rose-200/60'
                      )}
                    >
                      {isActivityOpenNow ? ui.hero.openNow : ui.hero.closed}
                    </span>
                  </div>
                  <div className="space-y-1.5 text-xs">
                    {structuredHoursEntries.map((entry, idx) => (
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
        : duration
          ? [
              {
                id: 'hours',
                icon: <Clock className="w-4 h-4 text-[#1F5A3B] shrink-0" />,
                label: duration,
                tone: 'open' as const,
              },
            ]
          : []),
    ];
  }, [
    cityLabel,
    ui.hero.morocco,
    ui.hero.weeklySchedule,
    ui.hero.openNow,
    ui.hero.closed,
    activity.neighborhood,
    activity.location_descriptor,
    price,
    duration,
    liveActivityStatus.status,
    liveActivityStatus.label,
    isActivityOpenNow,
    hasScheduleList,
    isScheduleOpen,
    structuredHoursEntries,
    lang,
  ]);

  const features: HeroFeatureChip[] = useMemo(() => {
    const chips: HeroFeatureChip[] = [];

    if (activity.category) {
      chips.push({
        id: 'category',
        label: activity.category,
        icon: <Compass className="w-3.5 h-3.5 text-[#C85A32]" />,
      });
    }

    if (groupLabel) {
      chips.push({
        id: 'group',
        label: groupLabel,
        icon: <Users className="w-3.5 h-3.5 text-stone-600" />,
      });
    }

    if (activity.languages && activity.languages.length > 0) {
      const langNames = activity.languages
        .map((l: any) => (typeof l === 'string' ? l : l?.name))
        .filter((v): v is string => Boolean(v && String(v).trim()));
      if (langNames.length > 0) {
        chips.push({
          id: 'languages',
          label: langNames.slice(0, 3).join(' / '),
          icon: <Languages className="w-3.5 h-3.5 text-sky-600" />,
        });
      }
    }

    if (activity.cancellation?.free_cancellation || activity.cancellation?.cancellation_type === 'free') {
      chips.push({
        id: 'free-cancel',
        label: 'Free Cancellation',
        icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />,
        tone: 'emerald',
      });
    }

    if (activity.accessibility?.wheelchair_accessible) {
      chips.push({
        id: 'accessible',
        label: 'Wheelchair Accessible',
        icon: <Accessibility className="w-3.5 h-3.5 text-emerald-700" />,
      });
    }

    if (activity.badge) {
      chips.push({
        id: 'badge',
        label: activity.badge.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        icon: <Sparkles className="w-3.5 h-3.5 text-amber-600" />,
        tone: 'amber',
      });
    }

    return chips;
  }, [activity.category, activity.languages, activity.cancellation, activity.accessibility, activity.badge, groupLabel]);

  const bookingUrl = activity.booking?.booking_url || activity.ticketWebsite;
  const rawContact = activity.booking?.booking_contact || activity.contactPhone;
  const phoneContact = rawContact && /^[+0-9\s()-]{6,}$/.test(rawContact.trim()) ? rawContact.trim() : undefined;

  const cleanWebsite = useMemo(() => {
    const raw = activity.officialWebsite || activity.website;
    if (!raw || raw === 'not-available') return undefined;
    return raw.startsWith('http') ? raw : `https://${raw}`;
  }, [activity.officialWebsite, activity.website]);

  const cleanInstagram = useMemo(() => {
    const raw = activity.instagram;
    if (!raw || raw === 'not-available') return undefined;
    return raw.startsWith('http') ? raw : `https://instagram.com/${raw.replace(/^@/, '')}`;
  }, [activity.instagram]);

  const primaryAction = bookingUrl
    ? {
        label: activity.booking?.instant_booking ? 'Book Experience' : 'Reserve Spot',
        href: bookingUrl,
        icon: <CalendarCheck className="w-4 h-4 shrink-0" />,
        variant: 'terracotta' as const,
        title: 'Open official booking page',
      }
    : phoneContact
      ? {
          label: 'Book by Phone',
          href: `tel:${phoneContact.replace(/[^0-9+]/g, '')}`,
          icon: <Phone className="w-4 h-4 shrink-0" />,
          variant: 'terracotta' as const,
        }
      : cleanWebsite
        ? {
            label: ui.hero.website,
            href: cleanWebsite,
            icon: <ExternalLink className="w-4 h-4 shrink-0" />,
            variant: 'dark' as const,
          }
        : {
            label: 'View Photos & Map',
            href: directionsUrl,
            icon: <ExternalLink className="w-4 h-4 shrink-0" />,
            variant: 'dark' as const,
          };

  return (
    <>
      <ListingHeroHeader
        category="things"
        categoryBadge={activity.activity_type || activity.category || 'Experience'}
        title={activity.name}
        subtitle={activity.short_description}
        listingData={activity}
        placeTypes={extractHeroPlaceTypes({ category: 'things', listing: activity, lang })}
        detailsTargetId="listing-details-start"
        storefrontBanner={activity.storefrontBanner}
        metadata={metadata}
        reviewsData={activity.reviewsData}
        activeReviewSource={activeReviewSource}
        onSelectReviewSource={onSelectReviewSource}
        features={features}
        actions={{
          directionsUrl,
          directionsLabel: 'Get Directions',
          primaryAction,
          phone: phoneContact,
          websiteUrl: cleanWebsite,
          instagramUrl: cleanInstagram,
          isBookmarked: bookmarked,
          onToggleBookmark: () =>
            toggleBookmark({
              id: activity.id,
              type: 'activity',
              name: activity.name,
              city: activity.city,
              category: 'things',
            }),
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
                  : `See taxi rates, ride apps & route options to ${activityNeighborhood || cityLabel}`,
                onClick: () => setMoveAroundOpen(true),
              }
            : undefined,
        }}
      />

      {showMoveAroundCta && (
        <MoveAroundDrawer
          isOpen={moveAroundOpen}
          onClose={() => setMoveAroundOpen(false)}
          placeName={activity.name}
          cityId={showJemaaTransportCta ? 'marrakech' : activityCityKey}
          cityName={showJemaaTransportCta ? 'Marrakech' : cityLabel}
          neighborhood={activityNeighborhood || (showJemaaTransportCta ? 'Jemaa el-Fna' : cityLabel)}
          category="things-to-do"
          ctaLabel="How to Go There"
        />
      )}
    </>
  );
};
