import type { ActivityListing, VisitListing, ThingToDoListing } from './types'

const HIDDEN_VERIFICATION_STATUSES = new Set([
  'unverified',
  'possibly-closed',
  'wrong-city',
]);

/**
 * Shared guard for excluding unverified, possibly-closed, wrong-city,
 * or temporarily hidden listings from recommendations, peer cards, and indexing.
 */
export function isListingHiddenOrUnverified(listing: any): boolean {
  if (!listing) return false;
  const status = String(
    listing?.filter?.verificationStatus ?? listing?.verificationStatus ?? ''
  ).toLowerCase();
  const hidden = Boolean(
    listing?.filter?.isTemporarilyHidden ?? listing?.isTemporarilyHidden
  );
  return hidden || HIDDEN_VERIFICATION_STATUSES.has(status);
}

export function mapToThingToDo(listing: ActivityListing | VisitListing): ThingToDoListing {
  return listing as ThingToDoListing;
}

export interface ConsolidatedRating {
  averageRating: number;
  totalReviews: number;
  googleRating?: number;
  googleReviewCount?: number;
  tripadvisorRating?: number;
  tripadvisorReviewCount?: number;
  bookingRating?: number;
  bookingReviewCount?: number;
}

function normalizeToFiveStar(value: unknown): number | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) return undefined;
  const scaled = value > 5 && value <= 10 ? value / 2 : value;
  return Number(Math.min(5, scaled).toFixed(2));
}

/**
 * LI-05: Consolidated rating computation across multiple rating sources.
 * Computes a weighted average rating (strictly normalized to the 0–5 scale)
 * and total review count across Google, TripAdvisor, and Booking.
 */
export function getListingRating(listing: any): ConsolidatedRating {
  if (!listing) {
    return { averageRating: 4.5, totalReviews: 0 };
  }

  let totalWeightedScore = 0;
  let totalReviews = 0;

  const gRating = normalizeToFiveStar(listing.googleRating ?? listing.ui?.googleRating);
  const gCount = listing.googleReviewCount ?? listing.ui?.googleReviewCount;
  const taRating = normalizeToFiveStar(listing.tripadvisorRating ?? listing.ui?.tripadvisorRating);
  const taCount = listing.tripadvisorReviewCount ?? listing.ui?.tripadvisorReviewCount;
  const bkRating = normalizeToFiveStar(listing.bookingRating ?? listing.ui?.bookingRating);
  const bkCount = listing.bookingReviewCount ?? listing.ui?.bookingReviewCount;

  if (typeof gRating === 'number' && gRating > 0) {
    const count = gCount || 1;
    totalWeightedScore += gRating * count;
    totalReviews += count;
  }

  if (typeof taRating === 'number' && taRating > 0) {
    const count = taCount || 1;
    totalWeightedScore += taRating * count;
    totalReviews += count;
  }

  if (typeof bkRating === 'number' && bkRating > 0) {
    const count = bkCount || 1;
    totalWeightedScore += bkRating * count;
    totalReviews += count;
  }

  const fallbackRating = normalizeToFiveStar(listing.rating ?? listing.ui?.rating ?? gRating);
  const averageRating = totalReviews > 0
    ? Number(Math.min(5, totalWeightedScore / totalReviews).toFixed(1))
    : (fallbackRating ?? 4.5);

  const finalReviewCount = totalReviews > 0 ? totalReviews : (listing.reviewCount || listing.ui?.reviewCount || gCount || 0);

  return {
    averageRating,
    totalReviews: finalReviewCount,
    googleRating: gRating,
    googleReviewCount: gCount,
    tripadvisorRating: taRating,
    tripadvisorReviewCount: taCount,
    bookingRating: bkRating,
    bookingReviewCount: bkCount,
  };
}

const DEFAULT_FALLBACK_IMAGE = '/assets/home/backgrounds/homepage_default_image.webp';

/**
 * LI-06: Localize external image URLs or fallback gracefully to local static assets.
 */
export function getSafeListingImage(imageSrc?: string, fallbackType: string = 'general'): string {
  if (!imageSrc || typeof imageSrc !== 'string' || imageSrc.trim() === '') {
    return DEFAULT_FALLBACK_IMAGE;
  }

  // If image URL is valid local path or standard HTTPS URL, return as-is
  if (imageSrc.startsWith('/') || imageSrc.startsWith('http://') || imageSrc.startsWith('https://')) {
    return imageSrc;
  }

  return DEFAULT_FALLBACK_IMAGE;
}
