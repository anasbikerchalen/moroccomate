import type {
  CityToCityRoute,
  CityTransportProfile,
  MoveAroundResolution,
  NeighborhoodRoute,
  NeighborhoodZoneGroup,
  PlaceLocationContext,
  UserLocationContext,
} from './schema';
import { CITY_TRANSPORT_PROFILES } from './data/cities.data';
import { NEIGHBORHOOD_ROUTES, NEIGHBORHOOD_ZONES } from './data/neighborhoodRoutes.data';
import { CITY_TO_CITY_ROUTES } from './data/cityToCityRoutes.data';
import { PLACE_TRANSPORT_CTA_PRESETS } from './data/placeCtaPresets.data';
import { findNeighborhoodDriverHint } from './driverCardPhrases';

const JEMAA_EL_FNA_ALIASES = new Set([
  'jemaa el fna',
  'jemaa el fnaa',
  'djemaa el fna',
  'djemaa el fnaa',
  'jamaa lafna',
  'jamaa el fna',
  'jemaa lafna',
]);

export function normalizeKey(value?: string): string {
  return (value ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`]/g, '')
    .replace(/[-–—_/()]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeNeighborhoodForMatch(value?: string): string {
  const norm = normalizeKey(value);
  if (JEMAA_EL_FNA_ALIASES.has(norm)) {
    return 'jemaa el fna';
  }
  return norm;
}

/**
 * Strict check used to show the Move Around CTA button ONLY on listings
 * located in Jemaa el-Fna, Marrakech.
 */
export function isJemaaElFnaListing(city?: string, neighborhood?: string): boolean {
  if (!city || !neighborhood) return false;
  if (normalizeKey(city) !== 'marrakech') return false;
  return JEMAA_EL_FNA_ALIASES.has(normalizeKey(neighborhood));
}

export function findCityTransportProfile(cityId: string): CityTransportProfile | undefined {
  return CITY_TRANSPORT_PROFILES[normalizeKey(cityId)] ?? CITY_TRANSPORT_PROFILES[cityId];
}

export function getAvailableCitiesWithTransport(): CityTransportProfile[] {
  return Object.values(CITY_TRANSPORT_PROFILES);
}

export function findNeighborhoodZone(
  cityId: string,
  neighborhood: string
): NeighborhoodZoneGroup | undefined {
  const normCity = normalizeKey(cityId);
  const normNeighborhood = normalizeNeighborhoodForMatch(neighborhood);
  return NEIGHBORHOOD_ZONES.find(
    (zone) =>
      normalizeKey(zone.cityId) === normCity &&
      zone.neighborhoods.some((n) => normalizeNeighborhoodForMatch(n) === normNeighborhood)
  );
}

export function getNeighborhoodsForCity(cityId: string): string[] {
  const normCity = normalizeKey(cityId);
  const seen = new Map<string, string>();

  for (const route of NEIGHBORHOOD_ROUTES) {
    if (normalizeKey(route.cityId) !== normCity) continue;
    for (const n of [route.fromNeighborhood, route.toNeighborhood]) {
      if (!n || n === '*') continue;
      const key = normalizeNeighborhoodForMatch(n);
      if (!seen.has(key)) {
        seen.set(key, n);
      }
    }
  }

  for (const zone of NEIGHBORHOOD_ZONES) {
    if (normalizeKey(zone.cityId) !== normCity) continue;
    for (const n of zone.neighborhoods) {
      const key = normalizeNeighborhoodForMatch(n);
      if (!seen.has(key)) {
        seen.set(key, n);
      }
    }
  }

  return Array.from(seen.values());
}

export function getAvailableOriginNeighborhoods(
  cityId: string,
  destinationNeighborhood: string
): string[] {
  const normCity = normalizeKey(cityId);
  const normDest = normalizeNeighborhoodForMatch(destinationNeighborhood);
  const seen = new Map<string, string>();

  for (const route of NEIGHBORHOOD_ROUTES) {
    if (normalizeKey(route.cityId) !== normCity) continue;
    const rFrom = normalizeNeighborhoodForMatch(route.fromNeighborhood);
    const rTo = normalizeNeighborhoodForMatch(route.toNeighborhood);

    if (rTo === normDest && route.fromNeighborhood !== '*') {
      seen.set(rFrom, route.fromNeighborhood);
    }
    if (route.bidirectional && rFrom === normDest && route.toNeighborhood !== '*') {
      seen.set(rTo, route.toNeighborhood);
    }
  }

  return Array.from(seen.values());
}

export function findNeighborhoodRoute(
  cityId: string,
  fromNeighborhood: string,
  toNeighborhood: string
): NeighborhoodRoute | undefined {
  const normCity = normalizeKey(cityId);
  const normFrom = normalizeNeighborhoodForMatch(fromNeighborhood);
  const normTo = normalizeNeighborhoodForMatch(toNeighborhood);

  return NEIGHBORHOOD_ROUTES.find((route) => {
    if (normalizeKey(route.cityId) !== normCity) return false;
    const rFrom = normalizeNeighborhoodForMatch(route.fromNeighborhood);
    const rTo = normalizeNeighborhoodForMatch(route.toNeighborhood);

    const directMatch = (rFrom === normFrom || rFrom === '*') && (rTo === normTo || rTo === '*');
    if (directMatch) return true;

    if (route.bidirectional) {
      return (rTo === normFrom || rTo === '*') && (rFrom === normTo || rFrom === '*');
    }
    return false;
  });
}

export function findCityToCityRoute(
  fromCityId: string,
  toCityId: string
): CityToCityRoute | undefined {
  const normFrom = normalizeKey(fromCityId);
  const normTo = normalizeKey(toCityId);

  return CITY_TO_CITY_ROUTES.find((route) => {
    const rFrom = normalizeKey(route.fromCityId);
    const rTo = normalizeKey(route.toCityId);

    if (rFrom === normFrom && rTo === normTo) return true;
    if (route.bidirectional && rTo === normFrom && rFrom === normTo) return true;
    return false;
  });
}

/**
 * Pure resolver that computes transport options given the user's current
 * city/neighborhood and the target place's city/neighborhood.
 */
export function resolveMoveAroundForPlace(
  origin: UserLocationContext,
  destination: PlaceLocationContext
): MoveAroundResolution {
  const ctaPreset = PLACE_TRANSPORT_CTA_PRESETS[destination.category];
  const cityProfile = findCityTransportProfile(destination.cityId);
  const zone = findNeighborhoodZone(destination.cityId, destination.neighborhood);

  const sameCity = normalizeKey(origin.cityId) === normalizeKey(destination.cityId);
  const originNeighborhood = origin.neighborhood ?? '';
  const sameNeighborhood =
    sameCity &&
    Boolean(originNeighborhood) &&
    normalizeNeighborhoodForMatch(originNeighborhood) ===
      normalizeNeighborhoodForMatch(destination.neighborhood);

  if (sameNeighborhood) {
    const localRoute = findNeighborhoodRoute(
      destination.cityId,
      originNeighborhood,
      destination.neighborhood
    );

    const hasOptions = Boolean(localRoute && localRoute.options.length > 0);

    return {
      scope: hasOptions ? 'same-neighborhood' : 'unfilled',
      origin,
      destination,
      ctaLabel: ctaPreset.defaultLabel,
      headline: `Moving within ${destination.neighborhood}`,
      summary: localRoute?.summary,
      categoryNote: localRoute?.categoryNotes?.[destination.category],
      zone,
      options: localRoute?.options ?? [],
      guides: localRoute?.guides ?? cityProfile?.generalGuides ?? [],
      advices: localRoute?.advices ?? cityProfile?.generalAdvices ?? [],
      cityProfile,
      taxiFareCheck: localRoute?.taxiFareCheck,
      driverCard: localRoute?.driverCard,
      isEmptyDraft: !hasOptions,
    };
  }

  if (sameCity) {
    const intraRoute = originNeighborhood
      ? findNeighborhoodRoute(destination.cityId, originNeighborhood, destination.neighborhood)
      : undefined;

    const hasOptions = Boolean(intraRoute && intraRoute.options.length > 0);
    const isReversed = Boolean(
      intraRoute &&
        originNeighborhood &&
        intraRoute.fromNeighborhood !== '*' &&
        intraRoute.toNeighborhood !== '*' &&
        normalizeNeighborhoodForMatch(originNeighborhood) ===
          normalizeNeighborhoodForMatch(intraRoute.toNeighborhood) &&
        normalizeNeighborhoodForMatch(destination.neighborhood) ===
          normalizeNeighborhoodForMatch(intraRoute.fromNeighborhood)
    );

    // Never return a forward-direction driverCard when the user travels in reverse
    // (otherwise the card tells the driver to go to the user's starting neighborhood).
    let resolvedDriverCard = intraRoute?.driverCard;
    if (isReversed && intraRoute) {
      const reverseHint = findNeighborhoodDriverHint(
        destination.cityId,
        destination.neighborhood
      );
      if (reverseHint) {
        resolvedDriverCard = {
          destinationFrench: reverseHint.fr,
          destinationArabic: reverseHint.ar,
          destinationPhonetic: reverseHint.phonetic,
          nearestGateFrench: reverseHint.gateFr,
          nearestGateArabic: reverseHint.gateAr,
          meterPhraseFrench: intraRoute.driverCard?.meterPhraseFrench,
          meterPhraseArabic: intraRoute.driverCard?.meterPhraseArabic,
          landmarkTipFrench: reverseHint.landmarkTipFrench,
        };
      } else {
        // Let DriverCardDialog fall back to the actual destination label/phrases
        resolvedDriverCard = undefined;
      }
    }

    return {
      scope: hasOptions ? 'intra-city' : 'unfilled',
      origin,
      destination,
      ctaLabel: ctaPreset.defaultLabel,
      headline: originNeighborhood
        ? `${originNeighborhood} → ${destination.neighborhood}`
        : `Getting to ${destination.neighborhood}`,
      summary: intraRoute?.summary,
      categoryNote: intraRoute?.categoryNotes?.[destination.category],
      zone,
      options: intraRoute?.options ?? [],
      guides: intraRoute?.guides ?? cityProfile?.generalGuides ?? [],
      advices: intraRoute?.advices ?? cityProfile?.generalAdvices ?? [],
      cityProfile,
      taxiFareCheck: intraRoute?.taxiFareCheck,
      driverCard: resolvedDriverCard,
      isEmptyDraft: !hasOptions,
    };
  }

  // Different city -> Inter-city route + optional last-mile neighborhood transfer
  const intercityRoute = findCityToCityRoute(origin.cityId, destination.cityId);
  const arrivalRoute = destination.neighborhood
    ? findNeighborhoodRoute(destination.cityId, '*', destination.neighborhood)
    : undefined;

  const hasOptions = Boolean(intercityRoute && intercityRoute.options.length > 0);

  return {
    scope: hasOptions ? 'city-to-city' : 'unfilled',
    origin,
    destination,
    ctaLabel: ctaPreset.defaultLabel,
    headline: `${origin.cityName || origin.cityId} → ${destination.cityName || destination.cityId}`,
    summary: intercityRoute?.summary,
    categoryNote: arrivalRoute?.categoryNotes?.[destination.category],
    zone,
    options: intercityRoute?.options ?? [],
    arrivalLastMileOptions: arrivalRoute?.options ?? [],
    guides: intercityRoute?.guides ?? [],
    advices: intercityRoute?.advices ?? [],
    cityProfile,
    isEmptyDraft: !hasOptions,
  };
}
