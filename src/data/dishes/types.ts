export type DishCityId = 'agadir' | 'marrakech' | 'casablanca';

export type AgadirDishZone =
  | 'center-talborjt'
  | 'beachfront-founty'
  | 'port-outskirts';

export type MarrakechDishZone =
  | 'jemaa-kennaria-rahba'
  | 'souks-mouassine-benyoussef'
  | 'mellah-kasbah-hivernage'
  | 'gueliz-mhamid-outskirts';

export type DishZone = AgadirDishZone | MarrakechDishZone;

export type TagineVariant =
  | 'chicken'
  | 'beef-lamb'
  | 'kefta'
  | 'seafood'
  | 'vegetarian'
  | 'goat-camel'
  | 'tanjia';

export type DishDietaryTag = 'halal' | 'vegetarian' | 'vegan' | 'gluten-free';

export type VenueAlcoholPolicy = 'dry' | 'licensed' | 'unknown';

export type DishTimingTag =
  | 'always'
  | 'closed-mondays'
  | 'closed-tuesdays'
  | 'daytime-only'
  | 'on-order'
  | 'by-weight';

export type DishPriceKind = 'exact' | 'range' | 'typical-band' | 'varies';

export interface DishVariantItem {
  label: string;
  priceText: string;
  minMad?: number;
  maxMad?: number;
  priceKind: DishPriceKind;
  variants: TagineVariant[];
  note?: string;
}

export interface DishSpot {
  id: string;
  dishSlug: string;
  cityId: DishCityId;
  zone: DishZone;
  zoneLabel: string;
  venueName: string;
  neighborhood: string;
  address: string;
  /** Exact dish variations & MAD prices for this venue */
  items: DishVariantItem[];
  /** Lowest numeric MAD price for quick sorting & "From X MAD" badge */
  minMad?: number;
  /** Highest numeric MAD price (for range display) */
  maxMad?: number;
  /** True if at least one exact single dish price (not just restaurant price band) is verified */
  hasExactDishPrice: boolean;
  /** Summary price badge shown prominently on the card */
  headlinePriceText: string;
  dietaryTags: DishDietaryTag[];
  alcoholPolicy: VenueAlcoholPolicy;
  timingTag: DishTimingTag;
  timingNote?: string;
  lat?: number;
  lng?: number;
  googleMapsUrl?: string;
  /** ONLY set when the restaurant exists on Moroccan Mate AND has dishes (`menu` or `bestDishes`) */
  linkedPlaceId?: string;
  linkedSlug?: string;
  hasFullMenuPage?: boolean;
  isVerified: boolean;
  lastChecked: string;
}

export interface CanonicalDishDef {
  slug: string;
  name: string;
  icon: string;
  cityIds: DishCityId[];
  aliases: string[];
  shortSubtitle: string;
}

export interface DishBenchmarkStats {
  totalVenues: number;
  exactPricedVenues: number;
  lowestMad: number | null;
  averageMad: number | null;
  highestMad: number | null;
  linkedWebsiteVenues: number;
}
