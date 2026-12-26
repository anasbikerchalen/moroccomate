export * from './schema';
export * from './resolver';
export { CITY_TRANSPORT_PROFILES } from './data/cities.data';
export { NEIGHBORHOOD_ZONES, NEIGHBORHOOD_ROUTES } from './data/neighborhoodRoutes.data';
export { CITY_TO_CITY_ROUTES } from './data/cityToCityRoutes.data';
export { PLACE_TRANSPORT_CTA_PRESETS } from './data/placeCtaPresets.data';
export {
  MOVE_AROUND_MOROCCO_FAQS,
  MOVE_AROUND_CITY_FAQS,
  UPCOMING_MOROCCO_CITIES,
  getMoveAroundFaqs,
  type MoveAroundFaqItem,
  type UpcomingMoveAroundCity,
} from './data/faqs.data';
export {
  toRouteSegmentSlug,
  shortPlaceName,
  buildMoveAroundRouteSlug,
  getCanonicalRoutePath,
  isSelfNeighborhoodRoute,
  isRouteIndexable,
  getIndexableRoutesForCity,
  findRouteEntryBySlug,
  findCanonicalRoutePathForPair,
  buildMoveAroundRouteRichContent,
  type MoveAroundRouteEntry,
  type MoveAroundRouteComparisonRow,
  type MoveAroundRouteFaq,
  type MoveAroundRelatedRouteLink,
  type MoveAroundRouteRichContent,
} from './routeSeo';
