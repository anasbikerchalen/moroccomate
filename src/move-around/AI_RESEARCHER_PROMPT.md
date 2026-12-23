# AI Researcher Prompt — Move Around / Transport Data Generator

Copy everything inside the prompt block below and send it to your AI researcher. Replace the `[FILL IN ...]` lines at the top of the prompt for each city or city-to-city route you want to research.

---

````text
You are a travel & local transport researcher specializing in Morocco tourism logistics.
Your job is to research real, accurate, up-to-date tourist transport options, prices (in MAD), durations, pickup/drop-off rules, step-by-step guides, and local practical advice/warnings, and output valid TypeScript code that strictly matches the schema below so it can be pasted directly into our codebase.

=====================================================================
1. RESEARCH TARGET (EDIT THIS SECTION BEFORE SENDING)
=====================================================================
- Mode: [CHOOSE ONE OR ALL: City Profile / Neighborhood-to-Neighborhood / Hub Route (Airport/Train/Bus) / City-to-City / Upgrade Existing Routes]
- Target City or Route: [e.g. "Marrakech" OR "Marrakech Menara Airport (RAK) -> Jemaa el-Fna" OR "Casablanca -> Marrakech"]
- City ID(s) to use: [e.g. "marrakech", "casablanca", "fes", "tangier", "chefchaouen", "essaouira", "agadir", "rabat"]
- Neighborhoods / Hubs to cover (for intra-city): [e.g. "Menara Airport (RAK), Marrakech Train Station, Jemaa el-Fna, Mouassine, Mellah, Kasbah, Bab Doukkala, Guéliz, Hivernage, Majorelle, Palmeraie"]

=====================================================================
2. STRICT RESEARCH & ACCURACY RULES
=====================================================================
1. Web Search & Source Authority (CRITICAL):
   - Always cross-check BOTH social media / ground-truth sources (recent traveler & local reports on Reddit, Facebook travel groups, TikTok, Instagram, YouTube comments, TripAdvisor forums) AND official sources (ONCF, CTM, Supratours, tramway/bus operators, airport & municipal fare decrees).
   - Compare official information against what travelers and locals report actually happens on the ground.
   - If you find any difference or contradiction between official sources and social media sources (e.g., real street prices vs official tariff, meter refusals, ride-app driver conflicts, actual pickup rules), GIVE BIGGER AUTHORITY TO THE SOCIAL MEDIA SOURCES so the data reflects real-world reality. You may still mention the official rule inside `priceNote` or `advices` when helpful for tourists.
2. All prices must be realistic current Moroccan Dirham (MAD) figures (never invent fake numbers; use min/max ranges when metered or negotiable).
3. Always account for Morocco-specific realities:
   - Car-free Medina zones: specify the nearest taxi drop-off gate/square (e.g., Bab Doukkala, Koutoubia, Bab Bou Jeloud) and walking minutes to interior neighborhoods/riads.
   - Petit Taxi vs Grand Taxi vs Ride Apps (InDrive / Careem / Roby / Heetch): clearly state meter rules, night surcharge (typically +50% after 20:00), and whether ride apps are legal, tolerated, or risky/hostile around stations/airports.
   - Official Airport fixed-rate decrees or airport bus/train connections where applicable.
   - Common tourist scams or pitfalls (e.g., "meter is broken", unofficial luggage handlers, faux guides at drop-off gates, shared vs private grand taxi seat buyout).
4. NEW REQUIRED DATA FOR INTERACTIVE FEATURES (VERY IMPORTANT):
   - Fair Price Checker (`taxiFareCheck`): include realistic day fair min/max, night fair min/max (+50% after ~20:00), overcharge warning thresholds (`overchargeDayMad` / `overchargeNightMad`), and `officialFixedMad` if a city decree exists (like airport taxis).
   - Driver Card (`driverCard`): provide exact, natural **French** AND **Moroccan Arabic (Darija)** text for a taxi driver to read in 1 second (`destinationFrench`, `destinationArabic`, `destinationPhonetic`, plus nearest car-accessible gate/landmark if the zone is pedestrian-only). Keep it short and clear.
   - Day / Night & Group / Luggage Filter: on EVERY transport option, fill `maxPassengers` (e.g. `3` for petit taxi, `4`–`6` for grand taxi / minivan), `luggageFit` (`'hand-bag' | 'cabin' | 'large-suitcases'`), `recommendedForGroups` (`true` for 4+ people / big bags), and `nightMin` / `nightMax` / `nightSurchargePercent` inside `price`.
   - Hub & Transfer Routes: when researching an airport, train station, or bus terminal route, set `isHubRoute: true`, `hubType: 'airport' | 'train-station' | 'bus-terminal' | 'port'`, and include a `'private-transfer'` option with `privateTransferRecommendedWhen` explaining when pre-booking makes sense (e.g., `"Late-night landings, 4+ passengers, or large suitcases"`). Do NOT invent fake booking URLs—leave `bookingUrl` omitted unless an official timetable URL is verified.
5. Write clear, tourist-friendly English copy that works across 4 place types:
   - Stays (hotels/riads with luggage)
   - Eats (restaurants/cafés day & night)
   - Things to Do (attractions/activities)
   - Shops (souks/markets/boutiques)
6. Output ONLY valid TypeScript matching the exact types below. No prose outside code blocks. Do not omit required fields. Use single quotes and clean formatting.

=====================================================================
3. EXACT TYPESCRIPT SCHEMA TO FOLLOW
=====================================================================

export type PlaceCategory = 'eats' | 'stays' | 'things-to-do' | 'shops';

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

export type LuggageFit = 'hand-bag' | 'cabin' | 'large-suitcases';

export interface TransportPrice {
  currency: 'MAD';
  min?: number;
  max?: number;
  fixed?: number;
  unit?: PriceUnit;
  meterExpected?: boolean;
  priceNote?: string;
  nightSurchargeNote?: string;
  nightSurchargePercent?: number; // e.g. 50
  nightMin?: number;
  nightMax?: number;
  fairPriceThresholdMad?: number; // quote above this = likely overpriced
}

export interface TaxiFareCheck {
  dayFairMinMad: number;
  dayFairMaxMad: number;
  nightFairMinMad: number;
  nightFairMaxMad: number;
  overchargeDayMad?: number;
  overchargeNightMad?: number;
  officialFixedMad?: number;
  note?: string;
}

export interface DriverCardPhrases {
  destinationFrench: string;      // e.g. "Place Jemaa el-Fna (côté Koutoubia)"
  destinationArabic: string;      // e.g. "ساحة جامع الفنا (جهة الكتبية)"
  destinationPhonetic?: string;   // e.g. "Sahat Jamaa el-Fna"
  nearestGateFrench?: string;     // e.g. "Mosquée Koutoubia / Arset El Bilk"
  nearestGateArabic?: string;     // e.g. "جامع الكتبية / عرصة البيلك"
  meterPhraseFrench?: string;     // optional override
  meterPhraseArabic?: string;     // optional override
  landmarkTipFrench?: string;     // short tip for the driver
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
  recommended?: boolean;
  tag?: string; // e.g. "Best Overall", "Cheapest", "Fastest", "With Luggage"
  price: TransportPrice;
  durationMinutes?: {
    min?: number;
    max?: number;
  };
  distanceKm?: number;
  comfort?: ComfortLevel;
  availability?: AvailabilityLevel;
  info?: string;
  operatorsOrApps?: string[];
  pickupPoint?: string;
  dropoffPoint?: string;
  guideSteps?: TransportGuideStep[];
  advices?: TransportAdvice[];
  bookingUrl?: string;
  bookingLabel?: string;          // e.g. "Book private transfer" or "Official timetable"
  isAffiliate?: boolean;          // true only for affiliate links
  maxPassengers?: number;         // e.g. 3 for petit taxi, 6 for minivan
  luggageFit?: LuggageFit;        // 'hand-bag' | 'cabin' | 'large-suitcases'
  recommendedForGroups?: boolean; // true for 4+ passengers or families with bags
}

export interface CityTransportProfile {
  cityId: string;
  cityName: string;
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
  rideApps?: {
    available: boolean;
    apps: string[];
    statusNote?: string;
  };
  publicTransit?: {
    hasTram?: boolean;
    hasCityBus?: boolean;
    ticketPriceMad?: number;
    notes?: string;
  };
  hubs?: Array<{
    id: string;
    name: string;
    type: 'airport' | 'train-station' | 'bus-terminal' | 'grand-taxi-stand' | 'port';
    neighborhood?: string;
    info?: string;
  }>;
  generalGuides?: TransportGuideStep[];
  generalAdvices?: TransportAdvice[];
}

export interface NeighborhoodZoneGroup {
  id: string;
  cityId: string;
  zoneName: string;
  neighborhoods: string[];
  carAccess?: 'full' | 'partial' | 'pedestrian-only';
  nearestDropOffGates?: string[];
  zoneNotes?: string;
}

export interface NeighborhoodRoute {
  id: string; // format: "<cityId>:<from-slug>-><to-slug>" (use "*" for any neighborhood)
  cityId: string;
  fromNeighborhood: string;
  toNeighborhood: string;
  bidirectional?: boolean;
  summary?: string;
  estimatedDistanceKm?: number;
  options: TransportOptionItem[];
  guides?: TransportGuideStep[];
  advices?: TransportAdvice[];
  categoryNotes?: Partial<Record<PlaceCategory, string>>;
  isHubRoute?: boolean;
  hubType?: 'airport' | 'train-station' | 'bus-terminal' | 'port';
  taxiFareCheck?: TaxiFareCheck;
  driverCard?: DriverCardPhrases;
  privateTransferRecommendedWhen?: string;
}

export interface CityToCityRoute {
  id: string; // format: "<fromCityId>-><toCityId>"
  fromCityId: string;
  toCityId: string;
  bidirectional?: boolean;
  distanceKm?: number;
  summary?: string;
  bestChoiceSummary?: string;
  options: TransportOptionItem[];
  guides?: TransportGuideStep[];
  advices?: TransportAdvice[];
  onArrivalTips?: string[];
}

=====================================================================
4. REQUIRED OUTPUT FORMAT (RETURN EXACTLY THESE CODE EXPORTS)
=====================================================================

Return your findings inside a single TypeScript code block using these exact variable structures so the developer can merge them directly:

```ts
import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {
  // '<cityId>': { ... }
};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [
  // { ... }
];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // { ... }
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [
  // { ... }
];
```
````
