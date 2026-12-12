/**
 * MOVE AROUND / TRANSPORT TOOL — MASTER SCHEMA
 * ---------------------------------------------------------------------------
 * Standalone schema for tourist transport & "How to get here" guidance.
 * Intentionally NOT connected to the website UI yet.
 * Data files in ./data/ are left empty so they can be populated step by step.
 */

// ---------------------------------------------------------------------------
// 1. Place & Context Types (Eats, Stays, Things to Do, Shops)
// ---------------------------------------------------------------------------

export type PlaceCategory = 'eats' | 'stays' | 'things-to-do' | 'shops';

export type CtaVariant =
  | 'how-to-get-here'
  | 'how-to-go-there'
  | 'get-me-here'
  | 'move-around';

export interface PlaceLocationContext {
  placeId: string;
  placeName: string;
  category: PlaceCategory;
  cityId: string;
  cityName?: string;
  neighborhood: string;
  /** Helpful when a stay/restaurant is inside a car-free medina */
  isCarFreeZone?: boolean;
  /** Nearest taxi/car drop-off gate or landmark (e.g. "Bab Doukkala") */
  nearestDropOffPoint?: string;
  /** Walking minutes from nearest drop-off point to the place door */
  walkFromDropOffMinutes?: number;
}

export interface UserLocationContext {
  cityId: string;
  cityName?: string;
  neighborhood?: string;
  /** Optional arrival hub if user is coming from airport/station/port */
  arrivalHubName?: string;
}

// ---------------------------------------------------------------------------
// 2. Transport Modes, Prices, Guides & Advices
// ---------------------------------------------------------------------------

export type MoveAroundMode =
  | 'walk'
  | 'petit-taxi'
  | 'grand-taxi'
  | 'ride-app'
  | 'tram'
  | 'city-bus'
  | 'train'
  | 'ctm-bus'
  | 'supratours-bus'
  | 'other-bus'
  | 'private-transfer'
  | 'rental-car'
  | 'shuttle'
  | 'caleche'
  | 'ferry';

export type PriceUnit =
  | 'per-ride'
  | 'per-person'
  | 'per-seat'
  | 'per-car'
  | 'per-day'
  | 'estimate';

export type AvailabilityLevel =
  | 'always'
  | 'daytime-only'
  | 'frequent'
  | 'scheduled'
  | 'book-ahead'
  | 'limited';

export type ComfortLevel = 1 | 2 | 3 | 4 | 5;

export interface TransportPrice {
  currency: 'MAD';
  min?: number;
  max?: number;
  fixed?: number;
  unit?: PriceUnit;
  /** Whether a metered fare should be requested (e.g., petit taxi) */
  meterExpected?: boolean;
  /** Extra note on night tariffs, luggage fees, or negotiation */
  priceNote?: string;
  nightSurchargeNote?: string;
}

export interface TransportGuideStep {
  stepNumber: number;
  title: string;
  description: string;
  landmarkOrStop?: string;
}

export interface TransportAdvice {
  id: string;
  type: 'tip' | 'warning' | 'scam-alert' | 'etiquette' | 'luggage' | 'safety' | 'night';
  title: string;
  message: string;
}

export interface TransportOptionItem {
  id: string;
  mode: MoveAroundMode;
  label: string;
  /** Mark the best default choice for tourists */
  recommended?: boolean;
  /** Quick badge like "Fastest", "Cheapest", "Most Comfortable" */
  tag?: string;
  price: TransportPrice;
  durationMinutes?: {
    min?: number;
    max?: number;
  };
  distanceKm?: number;
  comfort?: ComfortLevel;
  availability?: AvailabilityLevel;
  /** General summary / practical info */
  info?: string;
  /** Operator or app names (e.g. ONCF, CTM, InDrive, Careem, Tramway) */
  operatorsOrApps?: string[];
  /** Where to catch it / pickup & dropoff notes */
  pickupPoint?: string;
  dropoffPoint?: string;
  /** Step-by-step tourist guide */
  guideSteps?: TransportGuideStep[];
  /** Practical advice & warnings specific to this option */
  advices?: TransportAdvice[];
  /** Booking or official timetable link if applicable */
  bookingUrl?: string;
}

// ---------------------------------------------------------------------------
// 3. City Transport Profile (General Rules per City)
// ---------------------------------------------------------------------------

export interface CityTransportProfile {
  cityId: string;
  cityName: string;
  /** Local petit taxi color & meter basics */
  petitTaxi?: {
    colorName?: string;
    colorHex?: string;
    hasMeter?: boolean;
    meterStartMad?: number;
    minFareDayMad?: number;
    minFareNightMad?: number;
    nightSurchargePercent?: number;
    maxPassengers?: number;
    notes?: string;
  };
  /** Ride-hailing apps status in this city */
  rideApps?: {
    available: boolean;
    apps: string[];
    statusNote?: string;
  };
  /** Public transit availability (tram, city bus, etc.) */
  publicTransit?: {
    hasTram?: boolean;
    hasCityBus?: boolean;
    ticketPriceMad?: number;
    notes?: string;
  };
  /** Main transport hubs in this city (airport, train station, CTM, grand taxi) */
  hubs?: Array<{
    id: string;
    name: string;
    type: 'airport' | 'train-station' | 'bus-terminal' | 'grand-taxi-stand' | 'port';
    neighborhood?: string;
    info?: string;
  }>;
  /** General city-wide moving around guides & advices */
  generalGuides?: TransportGuideStep[];
  generalAdvices?: TransportAdvice[];
}

// ---------------------------------------------------------------------------
// 4. Neighborhood-to-Neighborhood Schema (Intra-City)
// ---------------------------------------------------------------------------

export interface NeighborhoodZoneGroup {
  id: string;
  cityId: string;
  zoneName: string;
  /** Neighborhood names belonging to this zone (e.g. Medina gates, Ville Nouvelle) */
  neighborhoods: string[];
  carAccess?: 'full' | 'partial' | 'pedestrian-only';
  nearestDropOffGates?: string[];
  zoneNotes?: string;
}

export interface NeighborhoodRoute {
  id: string;
  cityId: string;
  /** Specific neighborhood name or '*' / zone id for broader matching */
  fromNeighborhood: string;
  toNeighborhood: string;
  /** If true, options apply in reverse (to -> from) as well */
  bidirectional?: boolean;
  summary?: string;
  estimatedDistanceKm?: number;
  options: TransportOptionItem[];
  guides?: TransportGuideStep[];
  advices?: TransportAdvice[];
  /** Extra notes tailored by destination category if needed */
  categoryNotes?: Partial<Record<PlaceCategory, string>>;
}

// ---------------------------------------------------------------------------
// 5. City-to-City Schema (Inter-City)
// ---------------------------------------------------------------------------

export interface CityToCityRoute {
  id: string;
  fromCityId: string;
  toCityId: string;
  bidirectional?: boolean;
  distanceKm?: number;
  summary?: string;
  /** Recommended overall option mode or label */
  bestChoiceSummary?: string;
  options: TransportOptionItem[];
  guides?: TransportGuideStep[];
  advices?: TransportAdvice[];
  /** Arrival last-mile advice when reaching the destination city */
  onArrivalTips?: string[];
}

// ---------------------------------------------------------------------------
// 6. Place UI Call-to-Action & Resolved Output Schema
// ---------------------------------------------------------------------------

export interface PlaceTransportCtaConfig {
  category: PlaceCategory;
  defaultLabel: string;
  alternateLabels: string[];
  subtitleTemplate?: string;
}

export type RouteResolutionScope =
  | 'same-neighborhood'
  | 'intra-city'
  | 'city-to-city'
  | 'unfilled';

export interface MoveAroundResolution {
  scope: RouteResolutionScope;
  origin: UserLocationContext;
  destination: PlaceLocationContext;
  ctaLabel: string;
  headline: string;
  summary?: string;
  /** Tailored practical note for stays / eats / things-to-do / shops */
  categoryNote?: string;
  /** Nearest car-access / drop-off gate profile for destination neighborhood */
  zone?: NeighborhoodZoneGroup;
  /** Primary options (intra-city or city-to-city) */
  options: TransportOptionItem[];
  /** Optional last-mile options after arriving in destination city */
  arrivalLastMileOptions?: TransportOptionItem[];
  guides: TransportGuideStep[];
  advices: TransportAdvice[];
  cityProfile?: CityTransportProfile;
  /** True when the route has no filled entries yet */
  isEmptyDraft: boolean;
}
