import { agadirEat } from '../../listings/eat/agadir.eat';
import { marrakechEat } from '../../listings/eat/marrakech.eat';
import { getListingRating } from '../../listings/utils';
import { trackSearchQuery } from '../../utils/analytics';
import { AGADIR_TAGINE_SPOTS } from './agadir.dishes';
import { MARRAKECH_TAGINE_SPOTS } from './marrakech.dishes';
import { normalizeDishTerm } from './dishDictionary';
import type {
  DishBenchmarkStats,
  DishCityId,
  DishSpot,
  DishZone,
  TagineVariant,
} from './types';

export interface EnrichedDishSpot extends Omit<DishSpot, 'googleMapsUrl'> {
  rating: number | null;
  reviewCount: number | null;
  distanceKm: number | null;
  googleMapsUrl: string | null;
  placeUrl: string | null;
  menuUrl: string | null;
}

export interface DishSearchFilters {
  cityId: DishCityId;
  dishSlug: string;
  queryText?: string;
  zone?: 'all' | DishZone;
  variant?: 'all' | TagineVariant;
  maxMad?: number | null;
  exactPricesOnly?: boolean;
  linkedOnly?: boolean;
  alcoholFreeOnly?: boolean;
  vegetarianOnly?: boolean;
  sortBy?: 'best' | 'price_low' | 'rating' | 'distance';
  userCoords?: { lat: number; lng: number } | null;
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const agadirEatById = new Map(agadirEat.map((l) => [l.id, l]));
const marrakechEatById = new Map(marrakechEat.map((l) => [l.id, l]));

export function getDishSpots(cityId: DishCityId, dishSlug: string): DishSpot[] {
  if (cityId === 'agadir' && dishSlug === 'tagine') {
    return AGADIR_TAGINE_SPOTS;
  }
  if (cityId === 'marrakech' && dishSlug === 'tagine') {
    return MARRAKECH_TAGINE_SPOTS;
  }
  return [];
}

export function enrichDishSpot(
  spot: DishSpot,
  userCoords?: { lat: number; lng: number } | null
): EnrichedDishSpot {
  const cityLookup = spot.cityId === 'marrakech' ? marrakechEatById : agadirEatById;
  const linkedListing = spot.linkedPlaceId ? cityLookup.get(spot.linkedPlaceId) : undefined;

  const lat = spot.lat ?? linkedListing?.ui?.exactAddressAndCoordinates?.lat;
  const lng = spot.lng ?? linkedListing?.ui?.exactAddressAndCoordinates?.lng;

  const distanceKm =
    userCoords && typeof lat === 'number' && typeof lng === 'number' && lat !== 0 && lng !== 0
      ? Math.round(haversineKm(userCoords.lat, userCoords.lng, lat, lng) * 10) / 10
      : null;

  let rating: number | null = null;
  let reviewCount: number | null = null;
  if (linkedListing) {
    const consolidated = getListingRating(linkedListing);
    if (consolidated.totalReviews > 0 && consolidated.averageRating > 0) {
      rating = Math.round(consolidated.averageRating * 10) / 10;
      reviewCount = consolidated.totalReviews;
    } else if (typeof linkedListing.ui?.googleRating === 'number' && linkedListing.ui.googleRating > 0) {
      rating = Math.round(linkedListing.ui.googleRating * 10) / 10;
      const gCount = linkedListing.ui?.googleReviewCount;
      if (typeof gCount === 'number' && gCount > 0) reviewCount = gCount;
    }
  }

  // Strictly link ONLY when linkedSlug is declared (places verified on website with dishes)
  const placeUrl = spot.linkedSlug ? `/place/${spot.cityId}/food/${spot.linkedSlug}` : null;
  const menuUrl =
    spot.linkedSlug && spot.hasFullMenuPage
      ? `/place/${spot.cityId}/food/${spot.linkedSlug}/menu`
      : null;

  const googleMapsUrl = spot.googleMapsUrl || linkedListing?.ui?.googleMapsUrl || null;

  return {
    ...spot,
    lat,
    lng,
    rating,
    reviewCount,
    distanceKm,
    googleMapsUrl,
    placeUrl,
    menuUrl,
  };
}

export function computeDishBenchmark(spots: EnrichedDishSpot[]): DishBenchmarkStats {
  const exactSpots = spots.filter((s) => s.hasExactDishPrice && typeof s.minMad === 'number');
  const exactLowestValues = exactSpots
    .map((s) => s.minMad!)
    .filter((n) => Number.isFinite(n) && n > 0);

  const exactHighValues = exactSpots
    .map((s) => s.maxMad ?? s.minMad!)
    .filter((n) => Number.isFinite(n) && n > 0);

  const lowestMad = exactLowestValues.length > 0 ? Math.min(...exactLowestValues) : null;
  const highestMad = exactHighValues.length > 0 ? Math.max(...exactHighValues) : null;
  const averageMad =
    exactLowestValues.length > 0
      ? Math.round(
          exactLowestValues.reduce((sum, val) => sum + val, 0) / exactLowestValues.length
        )
      : null;

  return {
    totalVenues: spots.length,
    exactPricedVenues: exactSpots.length,
    lowestMad,
    averageMad,
    highestMad,
    linkedWebsiteVenues: spots.filter((s) => Boolean(s.placeUrl)).length,
  };
}

export function searchDishSpots(filters: DishSearchFilters): {
  results: EnrichedDishSpot[];
  benchmark: DishBenchmarkStats;
} {
  const baseSpots = getDishSpots(filters.cityId, filters.dishSlug).map((s) =>
    enrichDishSpot(s, filters.userCoords)
  );

  const benchmark = computeDishBenchmark(baseSpots);

  let filtered = baseSpots.filter((spot) => {
    if (filters.zone && filters.zone !== 'all' && spot.zone !== filters.zone) {
      return false;
    }
    const activeVariant = filters.variant;
    if (activeVariant && activeVariant !== 'all') {
      const hasVar = spot.items.some((item) => item.variants.includes(activeVariant));
      if (!hasVar) return false;
    }
    if (typeof filters.maxMad === 'number' && filters.maxMad > 0) {
      if (typeof spot.minMad !== 'number' || spot.minMad > filters.maxMad) return false;
    }
    if (filters.exactPricesOnly && !spot.hasExactDishPrice) {
      return false;
    }
    if (filters.linkedOnly && !spot.placeUrl) {
      return false;
    }
    if (filters.alcoholFreeOnly && spot.alcoholPolicy !== 'dry') {
      return false;
    }
    if (filters.vegetarianOnly && !spot.dietaryTags.includes('vegetarian') && !spot.dietaryTags.includes('vegan')) {
      return false;
    }
    if (filters.queryText && filters.queryText.trim().length > 0) {
      const q = normalizeDishTerm(filters.queryText);
      // Allow canonical dish keyword without rejecting all tagines
      const genericTagineWord = ['tagine', 'tajine', 'tajines', 'tagines', 'طاجين'].includes(q);
      if (!genericTagineWord) {
        const hay = normalizeDishTerm(
          [
            spot.venueName,
            spot.neighborhood,
            spot.address,
            ...spot.items.map((i) => i.label),
          ].join(' ')
        );
        const tokens = q.split(/\s+/).filter(Boolean);
        const ok = tokens.every((tk) => hay.includes(tk));
        if (!ok) return false;
      }
    }
    return true;
  });

  const sortBy = filters.sortBy || 'best';
  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'price_low') {
      const ap = a.minMad ?? 99999;
      const bp = b.minMad ?? 99999;
      if (ap !== bp) return ap - bp;
      return Number(b.hasExactDishPrice) - Number(a.hasExactDishPrice);
    }
    if (sortBy === 'rating') {
      const ar = a.rating ?? -1;
      const br = b.rating ?? -1;
      if (ar !== br) return br - ar;
      return Number(Boolean(b.placeUrl)) - Number(Boolean(a.placeUrl));
    }
    if (sortBy === 'distance') {
      const ad = a.distanceKm ?? 99999;
      const bd = b.distanceKm ?? 99999;
      if (ad !== bd) return ad - bd;
    }
    // 'best': linked & exact-priced spots slightly boosted, then lower price
    const aScore = (a.hasExactDishPrice ? 2 : 0) + (a.placeUrl ? 1 : 0);
    const bScore = (b.hasExactDishPrice ? 2 : 0) + (b.placeUrl ? 1 : 0);
    if (aScore !== bScore) return bScore - aScore;
    return (a.minMad ?? 9999) - (b.minMad ?? 9999);
  });

  return { results: filtered, benchmark };
}

export function logZeroResultDishSearch(query: string, cityId: string, count: number): void {
  if (count > 1 || !query.trim()) return;
  try {
    trackSearchQuery(`${cityId}: ${query.trim()}`, count, 'dish_finder');
  } catch {
    // ignore analytics errors
  }
}
