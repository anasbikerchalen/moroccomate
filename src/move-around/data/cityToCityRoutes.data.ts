import type { CityToCityRoute } from '../schema';

/**
 * CITY-TO-CITY ROUTES (INTER-CITY)
 * ---------------------------------------------------------------------------
 * Defines transport options, prices, info, guides, and advices between cities.
 * Intentionally empty — we will populate this route by route.
 *
 * Example entry:
 * {
 *   id: 'casablanca->marrakech',
 *   fromCityId: 'casablanca',
 *   toCityId: 'marrakech',
 *   bidirectional: true,
 *   distanceKm: 0,
 *   summary: '',
 *   bestChoiceSummary: '',
 *   options: [
 *     {
 *       id: 'oncf-train',
 *       mode: 'train',
 *       label: '',
 *       recommended: true,
 *       price: { currency: 'MAD', min: 0, max: 0, unit: 'per-person' },
 *       durationMinutes: { min: 0, max: 0 },
 *       info: '',
 *       guideSteps: [],
 *       advices: [],
 *     },
 *   ],
 *   guides: [],
 *   advices: [],
 *   onArrivalTips: [],
 * }
 */
export const CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];
