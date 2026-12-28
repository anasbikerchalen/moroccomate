import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Navigation,
  ChevronDown,
  Phone,
  Heart,
  Share2,
  Check,
  Globe,
  Instagram,
  Trophy,
  Copy,
  UtensilsCrossed,
  Home,
  Compass,
  ShoppingBag,
  Clock,
  ExternalLink,
  CalendarCheck,
  Car,
  ArrowDown,
  Scale,
} from 'lucide-react';
import logoImg from '../../assets/images/logo.png';
import { cn } from '../../utils/cn';
import type { PlaceReviewsData, ReviewSource } from '../../types/reviews';
import type { StorefrontBannerConfig } from '../../listings/types';
import PlatformIcon, { formatCompactCount } from '../reviews/PlatformIcon';
import {
  playTactileSound,
  prefersReducedMotion,
  spawnSaffronSparks,
} from '../../utils/playfulFeedback';
import { useAppLanguage } from '../../utils/localeRouting';
import { getPlaceUiCopy } from '../../data/placeUiI18n';
import { BookingComIcon, BookingComWordmark } from './BookingComLogo';
import {
  MASCOT_BY_CATEGORY,
  computeHeroRatingsAndAspects,
  extractHeroPlaceTypes,
  getHeroCategoryCopy,
} from '../../utils/listingHeroAspects';

export type ListingHeroCategory = 'eat' | 'sleep' | 'things' | 'shop';

export interface HeroMetadataItem {
  id: string;
  icon?: React.ReactNode;
  label: string;
  sublabel?: string;
  tone?: 'default' | 'open' | 'closed' | 'accent';
  /** Optional interactive schedule popover trigger (e.g., Eat / Shop / Things weekly hours) */
  onClick?: () => void;
  isExpanded?: boolean;
  popoverContent?: React.ReactNode;
}

export interface HeroFeatureChip {
  id: string;
  label: string;
  icon?: React.ReactNode;
  tooltip?: string;
  tone?: 'neutral' | 'emerald' | 'amber' | 'sky' | 'purple';
}

export interface HeroActionConfig {
  /** Primary green Get Directions CTA */
  directionsUrl: string;
  directionsLabel?: string;
  onDirectionsClick?: () => void;
  /** Primary booking / visit CTA */
  primaryAction?: {
    label: string;
    href?: string;
    onClick?: () => void;
    icon?: React.ReactNode;
    variant?: 'terracotta' | 'whatsapp' | 'dark' | 'muted';
    title?: string;
  };
  /** Optional direct phone number */
  phone?: string;
  onCopyPhone?: () => void;
  copiedPhone?: boolean;
  /** Optional WhatsApp number */
  whatsappNumber?: string;
  /** Optional website URL */
  websiteUrl?: string;
  websiteTitle?: string;
  /** Optional Instagram URL */
  instagramUrl?: string;
  /** Bookmark state & handler */
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  /** Share handler & copied state */
  onShare?: () => void;
  copiedLink?: boolean;
  saveLabel?: string;
  savedLabel?: string;
  /** Optional Shop Comparison toggle & modal trigger */
  compareAction?: {
    isCompared: boolean;
    onToggle: () => void;
    compareCount: number;
    onOpenCompare: () => void;
    compareLabel: string;
    comparedLabel: string;
  };
  /** Optional partner/affiliate booking CTA (rendered with rel="sponsored noopener noreferrer") */
  affiliateAction?: {
    label: string;
    href: string;
    title?: string;
    disclosure?: string;
    onClick?: () => void;
  };
  /** Promotes affiliateAction as the dominant primary CTA (used on Sleep pages for Stay22) */
  prioritizeAffiliateCta?: boolean;
  /** Optional node rendered inside the Booking & Social card above the primary CTA (e.g. Stay dates & price) */
  actionHeaderNode?: React.ReactNode;
  /** Optional reassurance microcopy directly under the primary Stay booking CTA */
  bookingReassurance?: string;
  /** Optional ref attached to the Booking & Social card for scroll visibility detection */
  actionCardRef?: React.Ref<HTMLDivElement>;
  /** Optional interactive transport guide button (e.g. Jemaa el-Fna listings) */
  moveAroundAction?: {
    label: string;
    onClick: () => void;
    title?: string;
    subtitle?: string;
  };
}

export interface ListingHeroHeaderProps {
  category: ListingHeroCategory;
  categoryBadge: string;
  title: string;
  subtitle?: string;
  metadata: HeroMetadataItem[];
  /** Strictly gated on populated reviewsData or root platform ratings */
  reviewsData?: PlaceReviewsData | null;
  activeReviewSource?: ReviewSource | null;
  onSelectReviewSource?: (source: ReviewSource | null) => void;
  /** Kept for compatibility with callers */
  features?: HeroFeatureChip[];
  servedFor?: string[];
  servedForLabel?: string;
  /** Right-hand Booking, Directions & Website/Social card configuration */
  actions: HeroActionConfig;
  /** Optional compact wide storefront fascia band displayed above the listing hero */
  storefrontBanner?: StorefrontBannerConfig;
  /** Optional secondary badge inside ratings card (e.g. "Top Rated" or "Verified") */
  highlightBadge?: string;
  /** Optional extra node under left column (e.g. SavvyBadge) */
  extraLeftNode?: React.ReactNode;
  /** Optional full-width node */
  bottomHeroNode?: React.ReactNode;
  /** Raw listing object used to derive combined multi-source ratings, 4 aspect scores & specialty types */
  listingData?: any;
  /** Explicit place type / specialty labels (e.g. ['Moroccan', 'Pizza']) */
  placeTypes?: string[];
  /** Target element ID for auto-scroll jump below the hero (defaults to 'listing-details-start') */
  detailsTargetId?: string;
  className?: string;
}

export const WhatsAppIcon: React.FC<{
  className?: string;
  variant?: 'brand' | 'monochrome';
}> = ({ className = 'w-4 h-4', variant = 'brand' }) => {
  if (variant === 'monochrome') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2.546 21.5l4.462-.872A9.956 9.956 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M16.15 14.22c-.22-.11-1.3-.64-1.5-.71-.2-.07-.35-.11-.5.11-.14.22-.56.71-.69.86-.13.14-.25.16-.47.05-.22-.11-.93-.34-1.76-1.09-.65-.58-1.09-1.3-1.22-1.52-.13-.22-.01-.34.1-.45.1-.1.22-.25.33-.38.11-.13.15-.22.22-.37.07-.14.04-.27-.02-.38-.05-.11-.49-1.19-.68-1.63-.18-.43-.36-.37-.5-.38h-.42c-.15 0-.38.05-.58.27-.2.22-.77.75-.77 1.83s.79 2.12.9 2.27c.11.15 1.55 2.36 3.75 3.31.52.23.93.36 1.25.46.53.17 1 .14 1.38.09.42-.06 1.3-.53 1.48-1.04.18-.52.18-.96.13-1.05-.06-.09-.2-.14-.42-.25Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2.546 21.5l4.462-.872A9.956 9.956 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2Z"
        fill="#25D366"
      />
      <path
        d="M16.53 14.38c-.25-.125-1.48-.73-1.71-.813-.23-.084-.397-.125-.564.125-.167.25-.646.813-.792.98-.146.167-.292.188-.542.063-.25-.125-1.056-.39-2.012-1.242-.743-.663-1.245-1.482-1.39-1.732-.147-.25-.016-.385.11-.51.112-.112.25-.292.375-.438.125-.146.167-.25.25-.417.084-.167.042-.313-.02-.438-.063-.125-.564-1.356-.772-1.857-.204-.488-.41-.422-.564-.43l-.48-.008c-.167 0-.438.063-.668.313-.23.25-.876.856-.876 2.087s.897 2.42 1.022 2.587c.125.167 1.765 2.695 4.277 3.78.597.258 1.064.412 1.428.528.6.19 1.146.163 1.577.1.48-.072 1.48-.605 1.689-1.19.208-.584.208-1.085.146-1.19-.063-.104-.23-.167-.48-.292Z"
        fill="#FFFFFF"
      />
    </svg>
  );
};

const DEFAULT_CATEGORY_ICON: Record<ListingHeroCategory, React.ReactNode> = {
  eat: <UtensilsCrossed className="w-3.5 h-3.5 text-[#5E6D3B]" />,
  sleep: <Home className="w-3.5 h-3.5 text-[#5E6D3B]" />,
  things: <Compass className="w-3.5 h-3.5 text-[#5E6D3B]" />,
  shop: <ShoppingBag className="w-3.5 h-3.5 text-[#5E6D3B]" />,
};

const ASPECT_COLOR_THEMES = [
  {
    card: 'bg-[#F6F9F1] border-[#DAE3CB]',
    score: 'text-[#3A4A20]',
    track: 'bg-[#E1EAD4]',
    bar: 'bg-[#5E6D3B]',
  },
  {
    card: 'bg-[#FDF5F2] border-[#EED3C7]',
    score: 'text-[#9A3B1E]',
    track: 'bg-[#F3DDD3]',
    bar: 'bg-[#C85A32]',
  },
  {
    card: 'bg-[#FEF9EE] border-[#EDE0BE]',
    score: 'text-[#87520C]',
    track: 'bg-[#F4E6C5]',
    bar: 'bg-[#C98A2B]',
  },
  {
    card: 'bg-[#F2F7FB] border-[#CCE0EE]',
    score: 'text-[#1D4B68]',
    track: 'bg-[#D6E7F3]',
    bar: 'bg-[#2C6B8E]',
  },
] as const;

export const ListingHeroHeader: React.FC<ListingHeroHeaderProps> = ({
  category,
  categoryBadge,
  title,
  subtitle,
  metadata,
  reviewsData,
  activeReviewSource,
  onSelectReviewSource,
  actions,
  storefrontBanner,
  highlightBadge,
  extraLeftNode,
  bottomHeroNode,
  listingData,
  placeTypes,
  detailsTargetId = 'listing-details-start',
  className,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang);
  const isEssentialsShop =
    category === 'shop' &&
    (listingData?.shopDomain === 'essentials' ||
      String(listingData?.type || '').toLowerCase() === 'pharmacy' ||
      String(listingData?.type || '').toLowerCase() === 'supermarket');
  const heroCopy = useMemo(
    () => getHeroCategoryCopy(category, lang, { isEssentials: isEssentialsShop }),
    [category, lang, isEssentialsShop]
  );
  const reduceMotion = prefersReducedMotion();

  const [localCopiedLink, setLocalCopiedLink] = useState(false);
  const [localCopiedPhone, setLocalCopiedPhone] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);

  // Compute combined multi-source ratings + 4 category-specific aspects from real data
  const ratingSummary = useMemo(
    () =>
      computeHeroRatingsAndAspects({
        category,
        listing: listingData,
        reviewsData,
        lang,
      }),
    [category, listingData, reviewsData, lang]
  );

  // Smooth rating count-up on mount/change
  const [displayRating, setDisplayRating] = useState<number>(ratingSummary.averageRating);
  useEffect(() => {
    if (!ratingSummary.hasRatings || reduceMotion || ratingSummary.averageRating <= 0) {
      setDisplayRating(ratingSummary.averageRating);
      return;
    }
    let frame = 0;
    const startVal = Math.max(1, ratingSummary.averageRating - 0.8);
    const startTime = performance.now();
    const duration = 450;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayRating(startVal + (ratingSummary.averageRating - startVal) * eased);
      if (t < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [ratingSummary.averageRating, ratingSummary.hasRatings, reduceMotion]);

  // Resolve place specialty types (e.g., ['Moroccan', 'Pizza'])
  const resolvedPlaceTypes = useMemo(() => {
    if (Array.isArray(placeTypes) && placeTypes.length > 0) {
      return placeTypes.slice(0, 3);
    }
    return extractHeroPlaceTypes({ category, listing: listingData, lang });
  }, [placeTypes, category, listingData, lang]);

  // Separate live hours/open-now status item from secondary metadata (location, price, etc.)
  const openStatusItem = useMemo(
    () =>
      metadata.find(
        (m) =>
          m.id === 'hours' ||
          m.id === 'checkin' ||
          m.tone === 'open' ||
          m.tone === 'closed' ||
          Boolean(m.popoverContent)
      ),
    [metadata]
  );

  const secondaryMetadata = useMemo(
    () => metadata.filter((m) => m !== openStatusItem),
    [metadata, openStatusItem]
  );

  // Scroll cleanly past the separated hero section into the listing body
  const scrollToDetails = useCallback(() => {
    if (typeof window === 'undefined') return;
    const targetEl =
      document.getElementById(detailsTargetId) ||
      (sectionRef.current?.nextElementSibling as HTMLElement | null);
    if (!targetEl) return;

    const headerEl = document.querySelector('header');
    const headerHeight = headerEl ? Math.round(headerEl.getBoundingClientRect().height) : 56;
    const top = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerHeight);

    window.scrollTo({
      top,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }, [detailsTargetId, reduceMotion]);

  const sources = ratingSummary.sources;
  const compactTotal =
    formatCompactCount(ratingSummary.totalCount) ||
    (ratingSummary.totalCount > 0 ? String(ratingSummary.totalCount) : '');

  const cleanPhoneForTel = actions.phone ? actions.phone.replace(/[^0-9+]/g, '') : '';
  const cleanWhatsApp = actions.whatsappNumber ? actions.whatsappNumber.replace(/[^0-9]/g, '') : '';

  const isLinkCopied = actions.copiedLink ?? localCopiedLink;
  const isPhoneCopied = actions.copiedPhone ?? localCopiedPhone;

  const handleCopyPhoneClick = () => {
    if (actions.onCopyPhone) {
      actions.onCopyPhone();
      return;
    }
    if (actions.phone && typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(actions.phone).catch(() => {});
      setLocalCopiedPhone(true);
      setTimeout(() => setLocalCopiedPhone(false), 2000);
    }
  };

  const handleShareClick = () => {
    if (actions.onShare) {
      actions.onShare();
      return;
    }
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator
        .share({
          title: `${title} — Moroccan Mate`,
          url: window.location.href,
        })
        .catch(() => {});
    } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
      setLocalCopiedLink(true);
      setTimeout(() => setLocalCopiedLink(false), 2000);
    }
  };

  const handlePlatformClick = (source: ReviewSource) => {
    const nextSource = activeReviewSource === source ? null : source;
    onSelectReviewSource?.(nextSource);
    const reviewsEl = document.getElementById('traveler-reviews-heading');
    if (reviewsEl) {
      reviewsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      scrollToDetails();
    }
  };

  const resolvedHighlightBadge =
    highlightBadge ||
    (ratingSummary.hasRatings && ratingSummary.averageRating >= 4.5 ? ui.hero.topRated : undefined);

  const heroBgSrc = MASCOT_BY_CATEGORY[category];
  const bannerBg = storefrontBanner?.backgroundColor || '#173042';
  const bannerAccent = storefrontBanner?.accentColor || '#C9A84C';
  const hasBannerZoom = Boolean(storefrontBanner?.logoZoom && storefrontBanner.logoZoom !== 1);

  const isBookingCom = Boolean(actions.affiliateAction?.href.toLowerCase().includes('booking.com'));
  const isWalkInMuted = actions.primaryAction?.variant === 'muted';
  const hasDominantConversion = Boolean(
    (actions.prioritizeAffiliateCta && actions.affiliateAction) ||
      (actions.primaryAction && !isWalkInMuted) ||
      (!actions.primaryAction && actions.affiliateAction)
  );

  const primaryHref = actions.primaryAction?.href;
  const isWebsitePrimary = Boolean(
    !isWalkInMuted && primaryHref && actions.websiteUrl && primaryHref === actions.websiteUrl
  );
  const isWhatsappPrimary = Boolean(
    !isWalkInMuted && primaryHref && cleanWhatsApp && primaryHref === `https://wa.me/${cleanWhatsApp}`
  );
  const isPhonePrimary = Boolean(
    !isWalkInMuted && primaryHref && cleanPhoneForTel && primaryHref === `tel:${cleanPhoneForTel}`
  );

  const hasWebsiteOrSocialLinks = Boolean(
    (actions.websiteUrl && !isWebsitePrimary) ||
      actions.instagramUrl ||
      (cleanWhatsApp && !isWhatsappPrimary) ||
      cleanPhoneForTel
  );

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative w-full lg:min-h-[calc(100svh-120px)] flex flex-col justify-between overflow-x-clip border-b border-[#DFD3C1] bg-[#FAF7F2] z-20',
        className
      )}
    >
      {/* Desktop Whole-Section Full-Bleed Background Illustration (Camel standing ONLY on Left, calm warm plaster on Right) */}
      <div
        className="pointer-events-none select-none hidden lg:block absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={heroBgSrc}
          alt={heroCopy.mascotAlt(title)}
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-left"
        />
        {/* Soft readability scrim ONLY behind the right column */}
        <div
          className="absolute inset-y-0 right-0 w-[64%] bg-gradient-to-l from-[#FAF7F2]/92 via-[#FAF7F2]/70 to-transparent"
          aria-hidden="true"
        />
        {/* Gentle bottom fade into the scroll cue strip */}
        <div
          className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FAF7F2]/85 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Storefront Wide Identity Band (ultra-compact fascia only when storefront banner is configured) */}
      {storefrontBanner?.logoUrl && (
        <div
          className="relative z-10 w-full h-[40px] sm:h-[46px] overflow-hidden flex items-center justify-center border-t border-white/10 shrink-0"
          style={{ backgroundColor: bannerBg }}
          aria-label={storefrontBanner.alt || ui.hero.storefrontBannerAlt(title)}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(0,0,0,0.28) 0%, transparent 16%, transparent 84%, rgba(0,0,0,0.28) 100%)',
            }}
            aria-hidden="true"
          />

          <motion.div
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex items-center justify-center w-full h-full px-4"
          >
            <img
              src={storefrontBanner.logoUrl}
              alt={storefrontBanner.alt || ui.hero.storefrontBannerAlt(title)}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              style={
                hasBannerZoom
                  ? { transform: `scale(${storefrontBanner.logoZoom})` }
                  : undefined
              }
              className={cn(
                'w-auto object-contain select-none pointer-events-none',
                hasBannerZoom
                  ? 'h-[36px] sm:h-[42px] max-w-none'
                  : 'h-[30px] sm:h-[36px] max-w-[200px] sm:max-w-[260px]'
              )}
            />
          </motion.div>

          <div
            className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px]"
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${bannerAccent}66 18%, ${bannerAccent} 50%, ${bannerAccent}66 82%, transparent 100%)`,
            }}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Mobile & Tablet Top Full-Bleed Scene Strip (Compact so primary CTAs stay above the fold) */}
      <div className="relative z-10 lg:hidden w-full h-[112px] sm:h-[155px] overflow-hidden shrink-0">
        <img
          src={heroBgSrc}
          alt={heroCopy.mascotAlt(title)}
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-left"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/65 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Main Centered Stage */}
      <div className="relative z-10 flex-1 flex items-center w-full">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-1.5 sm:py-3 lg:py-2.5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-center">
            {/* ───────────────────────────────────────────────────────
                LEFT COLUMN (DESKTOP): OPEN STAGE OVER THE BACKGROUND CAMEL
            ─────────────────────────────────────────────────────── */}
            <div className="hidden lg:flex lg:col-span-5 flex-col items-start justify-end min-h-[240px]">
              {extraLeftNode && <div className="mt-auto">{extraLeftNode}</div>}
            </div>

            {/* ───────────────────────────────────────────────────────
                RIGHT COLUMN: 3 CLEARLY SEPARATED SECTIONS
                (1) Title & Place Info · (2) Rating Card · (3) Booking & Social Card
            ─────────────────────────────────────────────────────── */}
            <div className="lg:col-span-7 flex flex-col gap-3 min-w-0">
              {/* 1. TITLE, PLACE TYPE, LOCATION & OPEN NOW */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {/* Zero-pill editorial category kicker */}
                  <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5E6D3B]">
                    <span className="h-px w-4 bg-[#C9A84C] shrink-0" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1.5">
                      {DEFAULT_CATEGORY_ICON[category]}
                      <span>{categoryBadge}</span>
                    </span>
                  </div>

                  {/* Interactive Open Now / Hours Trigger */}
                  {openStatusItem ? (
                    <div
                      className="relative inline-flex items-center"
                      data-schedule-container={openStatusItem.popoverContent ? 'true' : undefined}
                    >
                      {openStatusItem.onClick ? (
                        <button
                          type="button"
                          onClick={openStatusItem.onClick}
                          aria-expanded={openStatusItem.isExpanded}
                          title={ui.hero.clickScheduleTitle}
                          className={cn(
                            'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap',
                            openStatusItem.tone === 'open'
                              ? 'bg-[#EEF5F0] text-[#1F5A3B] border-[#C5DEC9] hover:bg-[#E2EFE6]'
                              : openStatusItem.tone === 'closed'
                                ? 'bg-[#F5EFE6] text-[#6E493A] border-[#E0CEBA] hover:bg-[#EDE3D5]'
                                : 'bg-[#FFFDF9] text-[#2D261E] border-[#DFD3C1] hover:bg-[#F5EFE6]'
                          )}
                        >
                          <Clock className="w-3.5 h-3.5 shrink-0" />
                          <span>{openStatusItem.label}</span>
                          {openStatusItem.sublabel && (
                            <span className="opacity-75 font-normal">{openStatusItem.sublabel}</span>
                          )}
                          <ChevronDown
                            className={cn(
                              'w-3.5 h-3.5 transition-transform duration-200',
                              openStatusItem.isExpanded && 'rotate-180'
                            )}
                          />
                        </button>
                      ) : (
                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border whitespace-nowrap',
                            openStatusItem.tone === 'open'
                              ? 'bg-[#EEF5F0] text-[#1F5A3B] border-[#C5DEC9]'
                              : openStatusItem.tone === 'closed'
                                ? 'bg-[#F5EFE6] text-[#6E493A] border-[#E0CEBA]'
                                : 'bg-[#FFFDF9] text-[#2D261E] border-[#DFD3C1]'
                          )}
                        >
                          <Clock className="w-3.5 h-3.5 shrink-0" />
                          <span>{openStatusItem.label}</span>
                        </span>
                      )}

                      {openStatusItem.popoverContent && (
                        <AnimatePresence>
                          {openStatusItem.isExpanded && openStatusItem.popoverContent}
                        </AnimatePresence>
                      )}
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B6156] whitespace-nowrap">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>{heroCopy.checkHoursFallback}</span>
                    </span>
                  )}
                </div>

                {/* Title */}
                <h1
                  className="font-serif text-2xl sm:text-3xl lg:text-[30px] xl:text-[32px] font-bold text-[#1F241D] tracking-[-0.02em] leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  {title}
                </h1>

                {subtitle && (
                  <p className="text-xs sm:text-[13.5px] text-[#5E5448] max-w-2xl leading-relaxed">
                    {subtitle}
                  </p>
                )}

                {/* Place Type / Specialty + Location / Price Card */}
                {(resolvedPlaceTypes.length > 0 || secondaryMetadata.length > 0) && (
                  <div
                    id="listing-hero-place-type"
                    className="mt-1 rounded-2xl bg-[#FFFDF9]/95 border border-[#DFD3C1] px-3.5 py-2 shadow-[0_2px_8px_-4px_rgba(31,36,29,0.08)] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#3F372E]"
                  >
                    {resolvedPlaceTypes.length > 0 && (
                      <div className="inline-flex flex-wrap items-center gap-1.5 font-semibold text-[#1F241D]">
                        <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A6F62]">
                          {heroCopy.placeTypeLabel}:
                        </span>
                        <span>{resolvedPlaceTypes.join(' · ')}</span>
                      </div>
                    )}

                    {secondaryMetadata.map((item) => (
                      <span
                        key={item.id}
                        className="inline-flex items-center gap-1.5 font-medium text-[#3F372E]"
                      >
                        {item.icon && (
                          <span className="w-5 h-5 rounded-full bg-[#F5EFE6] border border-[#E6DCCB]/75 inline-flex items-center justify-center shrink-0">
                            {item.icon}
                          </span>
                        )}
                        <span>{item.label}</span>
                        {item.sublabel && (
                          <span className="text-[#6B6156] font-normal text-[11px]">{item.sublabel}</span>
                        )}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* 2. COMBINED MULTI-SOURCE RATING + ASPECT RATINGS */}
              {ratingSummary.hasRatings && (
                <div
                  className="mm-tactile-card !rounded-[20px] px-3.5 py-2.5 sm:px-4 sm:py-2.5 space-y-2"
                  id={`listing-hero-ratings-${category}`}
                >
                  {/* Top Band: Circular Camel Rating Seal + Borderless Platform Sources (logo + text) */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FBF4E4] border-[1.5px] border-[#DFC994] shadow-[0_2px_10px_-3px_rgba(183,116,49,0.28)] flex items-center justify-center shrink-0">
                        <img
                          src={logoImg}
                          alt="Moroccan Mate rating"
                          className="w-7 h-7 sm:w-8 sm:h-8 object-contain select-none shrink-0 drop-shadow-[0_1px_1px_rgba(201,168,76,0.3)]"
                        />
                      </div>

                      <span className="font-serif text-[28px] sm:text-[32px] leading-none font-bold text-[#1F241D] tabular-nums tracking-tight">
                        {displayRating.toFixed(1)}
                      </span>

                      <div className="leading-tight">
                        <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5E6D3B]">
                          {heroCopy.overallScoreLabel}
                        </div>
                        <div className="text-[11px] font-medium text-[#615B52] tabular-nums">
                          {compactTotal ? `${compactTotal} ${ui.hero.reviewsWord}` : null}
                          {compactTotal && sources.length > 0 ? ' · ' : null}
                          {sources.length > 0 ? heroCopy.platformsWord(sources.length) : null}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      {sources.map((s) => {
                        const isSelected = activeReviewSource === s.source;
                        const compactCount = formatCompactCount(s.reviewCount);
                        const scoreText =
                          s.maxRating && s.maxRating !== 5
                            ? `${s.rating}/${s.maxRating}`
                            : s.rating.toFixed(1);

                        return (
                          <button
                            key={s.source}
                            type="button"
                            onClick={() => handlePlatformClick(s.source)}
                            title={ui.hero.viewSourceReviews(s.source)}
                            aria-label={`${s.source}: ${scoreText}${compactCount ? ` (${compactCount})` : ''}`}
                            className={cn(
                              'group inline-flex items-center gap-1.5 py-0.5 transition-all duration-150 cursor-pointer text-start',
                              isSelected
                                ? 'underline decoration-[#5E6D3B] decoration-2 underline-offset-4 opacity-100'
                                : 'opacity-90 hover:opacity-100'
                            )}
                          >
                            <span className="w-5 h-5 rounded-full bg-[#F7F1E7] inline-flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                              <PlatformIcon
                                source={s.source}
                                size="sm"
                                className="w-3.5 h-3.5 shrink-0"
                              />
                            </span>
                            <span className="sr-only">{s.source} </span>
                            <span className="text-[12px] font-bold text-[#1F241D] tabular-nums whitespace-nowrap">
                              {scoreText}
                            </span>
                            {compactCount && (
                              <span className="text-[11px] text-[#615B52] tabular-nums whitespace-nowrap">
                                ({compactCount})
                              </span>
                            )}
                          </button>
                        );
                      })}

                      {resolvedHighlightBadge && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F4E8D2] border border-[#E6DCCB] text-[#7D4B16] text-[10.5px] font-semibold whitespace-nowrap shrink-0">
                          <Trophy className="w-3 h-3 text-[#B77431]" />
                          <span>{resolvedHighlightBadge}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Bottom Band: Category-Specific Aspect Ratings with distinct palette & circular dots (no inner boxes) */}
                  {ratingSummary.aspects.length > 0 && (
                    <div className="pt-2 border-t border-[#EFE7DA] space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A6F62]">
                        <span>{heroCopy.aspectsTitle}</span>
                        <span className="tabular-nums font-medium">5.0</span>
                      </div>

                      <div
                        className={cn(
                          'grid gap-x-4 gap-y-2',
                          ratingSummary.aspects.length === 1
                            ? 'grid-cols-1'
                            : ratingSummary.aspects.length === 2
                              ? 'grid-cols-2'
                              : ratingSummary.aspects.length === 3
                                ? 'grid-cols-2 sm:grid-cols-3'
                                : 'grid-cols-2 sm:grid-cols-4'
                        )}
                      >
                        {ratingSummary.aspects.map((aspect, idx) => {
                          const pct = Math.min(100, Math.max(0, (aspect.score / 5) * 100));
                          const theme = ASPECT_COLOR_THEMES[idx % ASPECT_COLOR_THEMES.length];
                          return (
                            <div
                              key={aspect.id}
                              className="py-0.5 space-y-1"
                            >
                              <div className="flex items-center justify-between gap-1.5">
                                <span className="inline-flex items-center gap-1.5 min-w-0">
                                  <span
                                    className={cn('w-2 h-2 rounded-full shrink-0', theme.bar)}
                                    aria-hidden="true"
                                  />
                                  <span className="text-[11.5px] font-semibold text-[#1F241D] truncate">
                                    {aspect.label}
                                  </span>
                                </span>
                                <span className={cn('text-[11.5px] font-bold tabular-nums shrink-0', theme.score)}>
                                  {aspect.score.toFixed(1)}
                                </span>
                              </div>
                              <div className={cn('h-1.5 w-full rounded-full overflow-hidden', theme.track)}>
                                <div
                                  className={cn('h-full rounded-full transition-all duration-500', theme.bar)}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 3. UNIFIED BOOKING + DIRECTIONS + WEBSITE & SOCIAL MEDIA WHOLE CARD */}
              <div
                ref={actions.actionCardRef}
                id={actions.prioritizeAffiliateCta ? 'stay-main-booking-card' : undefined}
                className="mm-tactile-card !rounded-[20px] px-3.5 py-2.5 sm:px-4 sm:py-2.5 space-y-2"
              >
                {actions.actionHeaderNode}

                {/* Primary Booking & Directions Buttons */}
                <div className="space-y-2">
                  {isWalkInMuted && actions.primaryAction && !actions.prioritizeAffiliateCta && (
                    <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#615B52]">
                      {actions.primaryAction.icon || <Clock className="w-3.5 h-3.5 text-[#5E6D3B] shrink-0" />}
                      <span>{actions.primaryAction.label}</span>
                    </div>
                  )}

                  <div
                    className={cn(
                      'grid grid-cols-1 gap-2',
                      hasDominantConversion && 'sm:grid-cols-2',
                      actions.prioritizeAffiliateCta && actions.primaryAction && 'xl:grid-cols-12'
                    )}
                  >
                    {/* Dominant Conversion CTA */}
                    {actions.prioritizeAffiliateCta && actions.affiliateAction ? (
                      <a
                        href={actions.affiliateAction.href}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        onClick={actions.affiliateAction.onClick}
                        title={actions.affiliateAction.title}
                        id="listing-btn-check-availability"
                        className={cn(
                          'min-h-[38px] inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-xl text-white font-semibold text-xs sm:text-[13px] tracking-[0.01em] transition-all duration-150 hover:-translate-y-[1px] active:scale-[0.99] cursor-pointer whitespace-nowrap',
                          actions.primaryAction ? 'xl:col-span-5 sm:col-span-2' : 'sm:order-2',
                          isBookingCom
                            ? 'bg-[#006CE4] hover:bg-[#0055B8] shadow-[0_8px_18px_-6px_rgba(0,108,228,0.45)]'
                            : 'mm-btn-olive'
                        )}
                      >
                        {isBookingCom ? (
                          <BookingComIcon className="w-4 h-4 shrink-0" withBorder />
                        ) : (
                          <CalendarCheck className="w-4 h-4 text-[#F5D782] shrink-0" />
                        )}
                        <span>{actions.affiliateAction.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-85 shrink-0" />
                      </a>
                    ) : actions.primaryAction && !isWalkInMuted ? (
                      actions.primaryAction.href ? (
                        <a
                          href={actions.primaryAction.href}
                          target={actions.primaryAction.href.startsWith('tel:') ? undefined : '_blank'}
                          rel={actions.primaryAction.href.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                          title={actions.primaryAction.title}
                          id="listing-btn-check-availability"
                          className={cn(
                            'w-full min-h-[38px] inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-xl font-semibold text-xs sm:text-[13px] tracking-[0.01em] transition-all duration-150 hover:-translate-y-[1px] cursor-pointer active:scale-[0.99] whitespace-nowrap sm:order-2',
                            actions.primaryAction.variant === 'whatsapp'
                              ? 'bg-[#168A53] hover:bg-[#117344] text-white shadow-[0_8px_18px_-6px_rgba(22,138,83,0.42)]'
                              : actions.primaryAction.variant === 'dark'
                                ? 'bg-[#1F241D] hover:bg-[#141812] text-white shadow-[0_8px_18px_-6px_rgba(31,36,29,0.36)]'
                                : 'mm-btn-olive'
                          )}
                        >
                          {actions.primaryAction.icon || <CalendarCheck className="w-4 h-4 shrink-0" />}
                          <span>{actions.primaryAction.label}</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={actions.primaryAction.onClick}
                          title={actions.primaryAction.title}
                          id="listing-btn-check-availability"
                          className={cn(
                            'w-full min-h-[38px] inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-xl font-semibold text-xs sm:text-[13px] tracking-[0.01em] transition-all duration-150 hover:-translate-y-[1px] cursor-pointer active:scale-[0.99] whitespace-nowrap sm:order-2',
                            actions.primaryAction.variant === 'whatsapp'
                              ? 'bg-[#168A53] hover:bg-[#117344] text-white'
                              : actions.primaryAction.variant === 'dark'
                                ? 'bg-[#1F241D] hover:bg-[#141812] text-white'
                                : 'mm-btn-olive'
                          )}
                        >
                          {actions.primaryAction.icon || <ExternalLink className="w-4 h-4 shrink-0" />}
                          <span>{actions.primaryAction.label}</span>
                        </button>
                      )
                    ) : !actions.primaryAction && actions.affiliateAction ? (
                      <a
                        href={actions.affiliateAction.href}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        onClick={actions.affiliateAction.onClick}
                        title={actions.affiliateAction.title}
                        id="listing-btn-check-availability"
                        className={cn(
                          'w-full min-h-[38px] inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-xl text-white font-semibold text-xs sm:text-[13px] transition-all duration-150 cursor-pointer active:scale-[0.99] whitespace-nowrap sm:order-2',
                          isBookingCom ? 'bg-[#006CE4] hover:bg-[#0055B8]' : 'mm-btn-olive'
                        )}
                      >
                        <CalendarCheck className="w-4 h-4 shrink-0" />
                        <span>{actions.affiliateAction.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
                      </a>
                    ) : null}

                    {/* Get Directions CTA */}
                    {actions.onDirectionsClick ? (
                      <button
                        type="button"
                        onClick={actions.onDirectionsClick}
                        id="listing-btn-get-directions"
                        className={cn(
                          'min-h-[38px] inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-xl font-semibold text-xs sm:text-[13px] transition-all duration-150 cursor-pointer active:scale-[0.99] whitespace-nowrap',
                          hasDominantConversion
                            ? 'bg-[#EEF2E6] hover:bg-[#5E6D3B] text-[#3E4A24] hover:text-white border border-[#5E6D3B]/25'
                            : 'mm-btn-olive',
                          actions.prioritizeAffiliateCta && actions.primaryAction
                            ? 'xl:col-span-4'
                            : hasDominantConversion
                              ? 'sm:order-1'
                              : ''
                        )}
                      >
                        <Navigation className="w-4 h-4 shrink-0" />
                        <span>{actions.directionsLabel || ui.hero.getDirections}</span>
                      </button>
                    ) : (
                      <a
                        href={actions.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        id="listing-btn-get-directions"
                        className={cn(
                          'min-h-[38px] inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-xl font-semibold text-xs sm:text-[13px] transition-all duration-150 cursor-pointer active:scale-[0.99] whitespace-nowrap',
                          hasDominantConversion
                            ? 'bg-[#EEF2E6] hover:bg-[#5E6D3B] text-[#3E4A24] hover:text-white border border-[#5E6D3B]/25'
                            : 'mm-btn-olive',
                          actions.prioritizeAffiliateCta && actions.primaryAction
                            ? 'xl:col-span-4'
                            : hasDominantConversion
                              ? 'sm:order-1'
                              : ''
                        )}
                      >
                        <Navigation className="w-4 h-4 shrink-0" />
                        <span>{actions.directionsLabel || ui.hero.getDirections}</span>
                      </a>
                    )}

                    {/* Stay Direct / WhatsApp Tertiary CTA beside Booking.com */}
                    {actions.prioritizeAffiliateCta && actions.primaryAction && (
                      actions.primaryAction.href ? (
                        <a
                          href={actions.primaryAction.href}
                          target={actions.primaryAction.href.startsWith('tel:') ? undefined : '_blank'}
                          rel={actions.primaryAction.href.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                          title={actions.primaryAction.title}
                          className={cn(
                            'xl:col-span-3 min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl border font-semibold text-xs transition-all duration-150 cursor-pointer active:scale-[0.99] whitespace-nowrap',
                            actions.primaryAction.variant === 'whatsapp'
                              ? 'bg-[#126E5B]/[0.07] hover:bg-[#126E5B] text-[#0F5C4C] hover:text-white border-[#126E5B]/25'
                              : 'mm-btn-sand hover:border-[#5E6D3B]'
                          )}
                        >
                          {actions.primaryAction.icon || <ExternalLink className="w-3.5 h-3.5 shrink-0" />}
                          <span>{actions.primaryAction.label}</span>
                        </a>
                      ) : actions.primaryAction.onClick ? (
                        <button
                          type="button"
                          onClick={actions.primaryAction.onClick}
                          title={actions.primaryAction.title}
                          className="xl:col-span-3 min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl mm-btn-sand font-semibold text-xs transition-all duration-150 cursor-pointer active:scale-[0.99] whitespace-nowrap"
                        >
                          {actions.primaryAction.icon || <ExternalLink className="w-3.5 h-3.5 shrink-0" />}
                          <span>{actions.primaryAction.label}</span>
                        </button>
                      ) : null
                    )}
                  </div>

                  {/* Secondary Partner / Affiliate CTA when primaryAction leads (Eat / Things) */}
                  {!actions.prioritizeAffiliateCta && actions.primaryAction && actions.affiliateAction && (
                    <a
                      href={actions.affiliateAction.href}
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      onClick={actions.affiliateAction.onClick}
                      title={actions.affiliateAction.title}
                      id="listing-btn-check-availability"
                      className="w-full min-h-[38px] inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-xl font-semibold text-xs border mm-btn-sand hover:border-[#5E6D3B] transition-all duration-150 cursor-pointer whitespace-nowrap"
                    >
                      <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>{actions.affiliateAction.label}</span>
                      <ExternalLink className="w-3 h-3 opacity-80 shrink-0" />
                    </a>
                  )}

                  {actions.prioritizeAffiliateCta && (actions.bookingReassurance || isBookingCom) && (
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] font-medium text-[#4B582E]">
                      {isBookingCom && <BookingComWordmark />}
                      {actions.bookingReassurance && <span>{actions.bookingReassurance}</span>}
                    </div>
                  )}

                  {actions.moveAroundAction && (
                    <button
                      type="button"
                      onClick={actions.moveAroundAction.onClick}
                      title={actions.moveAroundAction.title}
                      id="listing-btn-move-around"
                      className="w-full min-h-[34px] inline-flex items-center justify-between gap-2 px-3 py-1 rounded-xl bg-[#FAF7F2] hover:bg-[#EFE7DA] text-[#1F241D] border border-[#E6DCCB] font-semibold text-xs transition-colors cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <Car className="w-3.5 h-3.5 text-[#5E6D3B] shrink-0" />
                        <span>{actions.moveAroundAction.label}</span>
                      </span>
                      {actions.moveAroundAction.subtitle && (
                        <span className="text-[10.5px] font-medium text-[#615B52] truncate">
                          {actions.moveAroundAction.subtitle}
                        </span>
                      )}
                    </button>
                  )}
                </div>

                {/* Whole Website & Social Media Strip inside the Booking & Social Card */}
                <div className="pt-2 border-t border-[#EAE0CF] flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7A6F62] me-0.5 whitespace-nowrap">
                      {heroCopy.websiteSocialTitle}:
                    </span>

                    {actions.websiteUrl && !isWebsitePrimary && (
                      <a
                        href={actions.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full bg-[#FAF7F2] hover:bg-[#EFE7DA] border border-[#E5D9C4] text-[#1F241D] text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0"
                        title={actions.websiteTitle || ui.hero.visitWebsiteTitle}
                      >
                        <Globe className="w-3 h-3 text-[#5E6D3B] shrink-0" />
                        <span>{ui.hero.website}</span>
                        <ExternalLink className="w-2.5 h-2.5 opacity-60 shrink-0" />
                      </a>
                    )}

                    {actions.instagramUrl && (
                      <a
                        href={actions.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full bg-[#FAF7F2] hover:bg-rose-50/90 border border-[#E5D9C4] hover:border-rose-200 text-[#881B40] text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0"
                        title={ui.hero.openInstagramTitle}
                      >
                        <Instagram className="w-3 h-3 text-[#D62966] shrink-0" />
                        <span>{ui.hero.instagram}</span>
                      </a>
                    )}

                    {cleanWhatsApp && !isWhatsappPrimary && (
                      <a
                        href={`https://wa.me/${cleanWhatsApp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full bg-[#FAF7F2] hover:bg-emerald-50/90 border border-[#E5D9C4] hover:border-emerald-200 text-[#126E5B] text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0"
                        title={ui.hero.messageWhatsAppTitle}
                      >
                        <WhatsAppIcon className="w-3 h-3 shrink-0" />
                        <span>{ui.hero.whatsapp}</span>
                      </a>
                    )}

                    {cleanPhoneForTel && (
                      isPhonePrimary ? (
                        <button
                          type="button"
                          onClick={handleCopyPhoneClick}
                          aria-label={isPhoneCopied ? ui.hero.phoneCopiedTitle : ui.hero.copyPhoneTitle(actions.phone || '')}
                          title={isPhoneCopied ? ui.hero.phoneCopiedTitle : ui.hero.copyPhoneTitle(actions.phone || '')}
                          className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full bg-[#FAF7F2] hover:bg-[#EFE7DA] border border-[#E5D9C4] text-[#173D2A] text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                        >
                          {isPhoneCopied ? (
                            <Check className="w-3 h-3 text-emerald-700 shrink-0" />
                          ) : (
                            <Copy className="w-3 h-3 text-[#5E5448] shrink-0" />
                          )}
                          <span dir="ltr">{isPhoneCopied ? ui.hero.copied : actions.phone}</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center h-7 rounded-full bg-[#FAF7F2] border border-[#E5D9C4] overflow-hidden shrink-0">
                          <a
                            href={`tel:${cleanPhoneForTel}`}
                            className="inline-flex items-center gap-1 h-full px-2.5 hover:bg-[#EFE7DA] text-[#173D2A] text-[11px] font-semibold transition-colors whitespace-nowrap"
                            title={ui.hero.callTargetTitle(actions.phone || '')}
                          >
                            <Phone className="w-3 h-3 shrink-0" />
                            <span>{ui.hero.call}</span>
                          </a>
                          <span className="w-px h-3.5 bg-[#DFD2BC]" aria-hidden="true" />
                          <button
                            type="button"
                            onClick={handleCopyPhoneClick}
                            aria-label={isPhoneCopied ? ui.hero.phoneCopiedTitle : ui.hero.copyPhoneTitle(actions.phone || '')}
                            title={isPhoneCopied ? ui.hero.phoneCopiedTitle : ui.hero.copyPhoneTitle(actions.phone || '')}
                            className="inline-flex items-center justify-center w-7 h-full hover:bg-[#EFE7DA] text-[#5E5448] hover:text-[#142333] transition-colors cursor-pointer"
                          >
                            {isPhoneCopied ? (
                              <Check className="w-3 h-3 text-emerald-700 shrink-0" />
                            ) : (
                              <Copy className="w-3 h-3 shrink-0" />
                            )}
                          </button>
                        </div>
                      )
                    )}

                    {!hasWebsiteOrSocialLinks && (
                      <span className="text-[11px] text-[#6B6156]">
                        {ui.hero.shareListingTitle}
                      </span>
                    )}
                  </div>

                  {/* Save & Share */}
                  <div className="flex items-center gap-1.5 shrink-0 ms-auto">
                    <button
                      type="button"
                      onClick={(e) => {
                        const willBookmark = !actions.isBookmarked;
                        actions.onToggleBookmark();
                        if (willBookmark) {
                          playTactileSound('sparkle');
                          spawnSaffronSparks(e.currentTarget, 14);
                        } else {
                          playTactileSound('tick');
                        }
                      }}
                      id="listing-btn-save-to-list"
                      className={cn(
                        'inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full text-[11px] font-semibold border transition-all duration-150 cursor-pointer active:scale-95 whitespace-nowrap shrink-0',
                        actions.isBookmarked
                          ? 'bg-[#5E6D3B] text-white border-[#5E6D3B] shadow-2xs'
                          : 'bg-[#FAF7F2] hover:bg-[#EFE7DA] text-[#1F241D] border-[#E6DCCB]'
                      )}
                    >
                      <Heart
                        className={cn(
                          'w-3 h-3 shrink-0 transition-transform duration-200',
                          actions.isBookmarked && 'fill-current scale-110 text-[#F5D782]'
                        )}
                      />
                      <span>
                        {actions.isBookmarked
                          ? actions.savedLabel || ui.hero.savedFavorites
                          : actions.saveLabel || ui.hero.saveFavorites}
                      </span>
                    </button>

                    {actions.compareAction && (
                      <>
                        <button
                          type="button"
                          onClick={() => actions.compareAction?.onToggle()}
                          id="listing-btn-compare-shop"
                          className={cn(
                            'inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full text-[11px] font-semibold border transition-all duration-150 cursor-pointer active:scale-95 whitespace-nowrap shrink-0',
                            actions.compareAction.isCompared
                              ? 'bg-[#173042] text-white border-[#173042] shadow-2xs'
                              : 'bg-[#FAF7F2] hover:bg-[#EFE7DA] text-[#1F241D] border-[#E6DCCB]'
                          )}
                        >
                          {actions.compareAction.isCompared ? (
                            <Check className="w-3 h-3 shrink-0 text-[#F5D782]" />
                          ) : (
                            <Scale className="w-3 h-3 shrink-0 text-[#5E5448]" />
                          )}
                          <span>
                            {actions.compareAction.isCompared
                              ? actions.compareAction.comparedLabel
                              : actions.compareAction.compareLabel}
                          </span>
                        </button>

                        {actions.compareAction.compareCount >= 1 && (
                          <button
                            type="button"
                            onClick={() => actions.compareAction?.onOpenCompare()}
                            className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full bg-[#C85A32] hover:bg-[#B24B26] text-white text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                          >
                            <span>({actions.compareAction.compareCount})</span>
                          </button>
                        )}
                      </>
                    )}

                    <button
                      type="button"
                      onClick={handleShareClick}
                      className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full hover:bg-[#EFE7DA] text-[#2D261E] text-[11px] font-semibold transition-colors active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
                      title={isLinkCopied ? ui.hero.linkCopiedTitle : ui.hero.shareListingTitle}
                    >
                      {isLinkCopied ? (
                        <Check className="w-3 h-3 text-emerald-700 shrink-0" />
                      ) : (
                        <Share2 className="w-3 h-3 text-[#5E5448] shrink-0" />
                      )}
                      <span>{isLinkCopied ? ui.hero.copied : ui.hero.share}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {bottomHeroNode && (
            <div className="mt-4">
              {bottomHeroNode}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Auto-Scroll Jump Cue */}
      <div className="relative z-10 w-full flex justify-center pb-2 pt-0.5 shrink-0">
        <button
          type="button"
          onClick={scrollToDetails}
          id="listing-hero-scroll-cue"
          className="group inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#FFFDF9]/95 hover:bg-[#FFFDF9] border border-[#DFD3C1] text-xs font-semibold text-[#5E6D3B] hover:text-[#1F241D] shadow-2xs transition-all cursor-pointer whitespace-nowrap"
        >
          <span>{heroCopy.scrollCueText}</span>
          <ArrowDown
            className={cn(
              'w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5',
              !reduceMotion && 'animate-bounce'
            )}
          />
        </button>
      </div>
    </section>
  );
};

export default ListingHeroHeader;
