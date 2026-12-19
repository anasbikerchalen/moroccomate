/**
 * =========================================================================
 * MOROCCAN MATE — CANONICAL SHOPPING & ARTISANS MASTER TEMPLATE & BIBLE
 * =========================================================================
 *
 * SINGLE SOURCE OF TRUTH for every shop listing file under `src/listings/shop/*.shop.ts`.
 * Any AI assistant or human contributor researching/updating shop files MUST use this
 * file as the authoritative specification.
 *
 * =========================================================================
 * AI DATA CONTRIBUTOR RULES (READ CAREFULLY BEFORE EDITING ANY CITY FILE)
 * =========================================================================
 * 1. NEVER INVENT DATA: Only populate phone numbers, WhatsApp, coordinates, prices,
 *    opening hours, seals, reviews, or worries that you have verified via reliable
 *    sources. Leave unconfirmed optional fields omitted (or `worries` pending).
 * 2. NAMING & IDS:
 *    - `id`: `'sh-[city3]-[slug]'` (or keep existing `sh-[city3]-[num]` IDs untouched
 *      so existing bookmarks, translations, and URLs never break!).
 *    - `city`: Must match the canonical `CityId` snake_case key (e.g. `'marrakech'`,
 *      `'el_jadida'`, `'al_hoceima'`, `'ifrane_azrou'`).
 * 3. ARTISAN vs EVERYDAY ESSENTIALS (`type` & `shopDomain`):
 *    - Artisan / Souvenir shops: `'souk_stall' | 'boutique' | 'cooperative' | 'designer_atelier' | 'concept_store' | 'mall_store'`
 *      (`shopDomain: 'artisan'` — derived automatically if omitted).
 *    - Everyday Essentials: `'pharmacy' | 'supermarket'` (`shopDomain: 'essentials'`).
 *      Essentials listings skip craft-only fields (`authenticitySeals`, `workshopVisitable`, `haggleGuide`).
 * 4. PRICING & HAGGLE CLARITY:
 *    - `pricingModel`: `'fixed' | 'negotiable' | 'mixed' | 'market_price'`.
 *    - `whatTheySell`: Populate real benchmark items with `item`, `range`, `priceEstimate`,
 *      optional numeric `minMad` / `maxMad`, `unit`, `carryOnSafe` (boolean: fits cabin bag,
 *      <=100ml liquids), and `fragile` (boolean: ceramics/glass/lanterns needing wrap/shipping).
 *    - `haggleGuide`: For `'negotiable'` or `'mixed'` stalls, specify polite target range
 *      (e.g., `expectedCounterPct: '45-60% of first quote'`).
 * 5. MEDINA WAYFINDING (CRITICAL WHEN GPS FAILS IN ALLEYS):
 *    - Fill `landmark`, `distanceText`, `navSteps` (2–4 clear walking turns from a gate/landmark),
 *      and optional `what3words`.
 * 6. HOURS & FRIDAY/RAMADAN:
 *    - Split hours with midday break can be written as `'09:00 - 12:30, 15:00 - 19:00'`.
 *    - Always specify `fridayHours` when closed or paused for Friday Jummah prayer (`~12:30 - 14:30`).
 *    - Populate `ramadanHours` if verified.
 * 7. CANONICAL SHOP WORRIES (`worries`):
 *    - Exactly 5 IDs: `'shop-scams'`, `'shop-pricing'`, `'shop-quality'`, `'shop-authenticity'`, `'shop-returns'`.
 *    - Each entry needs: `{ id, title, tag (1-2 words max), description (<=2 lines), tone: 'good' | 'caution', state: 'verified' | 'pending' }`.
 *    - Keep `tag: 'not available'` and `state: 'pending'` unless explicitly verified.
 * 8. NO FABRICATED REVIEWS:
 *    - Leave `reviewsData: { sources: [], reviews: [] }` empty unless real verified review excerpts are added.
 * 9. TAG HYGIENE:
 *    - `shopController.ts` auto-injects `'fixed-price'`, `'verified'`, `'local-favorite'`, `'workshop'`,
 *      `'essentials'`, `'supermarket'`, `'pharmacy'`, `'shipping-available'`, `'cards-accepted'`, `'no-pressure'`
 *      at read time, AND you should still keep clean descriptive `tags` & canonical `productCategories`.
 */

import type { ShopListing, CityId } from '../types';

export const SHOP_ALLOWED_OPTIONS = {
  shopDomains: ['artisan', 'essentials'] as const,
  types: [
    'souk_stall',
    'boutique',
    'cooperative',
    'mall_store',
    'pharmacy',
    'supermarket',
    'designer_atelier',
    'concept_store',
  ] as const,
  priceLevels: ['budget', 'mid-range', 'premium', 'luxury'] as const,
  pricingModels: ['fixed', 'negotiable', 'mixed', 'market_price'] as const,
  authenticitySeals: [
    'label_artisanat',
    'wfto',
    'zellige_de_fes',
    'anou',
    'maalem_certified',
  ] as const,
  paymentMethods: [
    'cash',
    'visa',
    'mastercard',
    'apple_pay',
    'google_pay',
    'amex',
  ] as const,
  productCategories: [
    'Berber Rugs & Carpets',
    'Leather Goods & Babouches',
    'Ceramics & Pottery',
    'Spices & Apothecary',
    'Argan Oil & Cosmetics',
    'Jewelry & Silver',
    'Brass & Metal Lanterns',
    'Woodwork & Thuya Wood',
    'Textiles & Caftans',
    'Artisan Crafts',
    'Groceries & Travel Snacks',
    'Pharmacy & Health Essentials',
  ] as const,
  languagesSpoken: [
    'Arabic',
    'French',
    'English',
    'Spanish',
    'German',
    'Italian',
    'Berber / Tamazight',
  ] as const,
  shippingPartners: ['dhl', 'fedex', 'la_poste', 'shop_arranges'] as const,
  storeSize: ['boutique', 'medium', 'large', 'department-store'] as const,
  crowdLevel: ['quiet', 'moderate', 'busy'] as const,
  worryIds: [
    'shop-scams',
    'shop-pricing',
    'shop-quality',
    'shop-authenticity',
    'shop-returns',
  ] as const,
};

/**
 * COPY-PASTE BLANK TEMPLATE FOR SHOPPING & ARTISANS
 */
export const EMPTY_SHOP_TEMPLATE: ShopListing = {
  id: 'sh-[city]-[slug]',
  city: 'marrakech',
  name: '',
  type: 'boutique',
  shopDomain: 'artisan',
  category: 'Artisan Crafts',
  neighborhood: 'Medina',
  description: '',
  priceLevel: 'mid-range',
  pricingModel: 'fixed',
  isVerified: true,
  isLocalFavorite: false,
  isWheelchairAccessible: false,
  hasDelivery: false,
  hasNoPressure: true,

  // Geolocation & Medina Wayfinding
  googleMapsUrl: 'https://maps.google.com/?q=',
  address: '',
  landmark: '',
  what3words: '',
  coordinates: {
    lat: 31.6295,
    lng: -7.9811,
  },
  distanceText: '',
  navSteps: [],

  // Badges, Crafts & Payments
  tags: ['artisan', 'fixed-price', 'authentic'],
  authenticitySeals: ['label_artisanat'],
  paymentMethods: ['cash', 'visa', 'mastercard'],
  productCategories: ['Leather Goods & Babouches'],
  languagesSpoken: ['Arabic', 'French', 'English'],

  // Contact & Hours
  phoneNumber: '',
  whatsappNumber: '',
  website: '',
  instagram: '',
  openingHours: [
    { day: 'Monday', hours: '09:00 - 19:00' },
    { day: 'Tuesday', hours: '09:00 - 19:00' },
    { day: 'Wednesday', hours: '09:00 - 19:00' },
    { day: 'Thursday', hours: '09:00 - 19:00' },
    { day: 'Friday', hours: '09:00 - 19:00' },
    { day: 'Saturday', hours: '09:00 - 19:00' },
    { day: 'Sunday', hours: '10:00 - 18:00' },
  ],
  fridayHours: 'Friday prayer break 12:30 - 14:30',
  ramadanHours: '',

  // Shipping, Workshop & Policy
  shipping: {
    available: false,
    international: false,
    onRequest: false,
    partner: 'shop_arranges',
    details: '',
  },
  workshopVisitable: false,
  returnPolicy: '',
  establishedYear: undefined,
  bestTimeToVisit: '',
  atmosphere: '',
  storeSize: 'boutique',
  crowdLevel: 'moderate',
  tip: '',
  history: '',
  ownerName: '',
  ownerBio: '',

  // Benchmark Pricing & Carry-On / Shipping Safety
  whatTheySell: [
    {
      item: 'Handmade Leather Babouches',
      range: '120 - 180 MAD',
      priceEstimate: '150 MAD',
      minMad: 120,
      maxMad: 180,
      unit: 'pair',
      carryOnSafe: true,
      fragile: false,
    },
  ],

  // Traveler Worries (populate only when verified)
  worries: [
    { id: 'shop-scams', title: 'Scams', tag: 'not available', description: 'not available', state: 'pending' },
    { id: 'shop-pricing', title: 'Pricing', tag: 'not available', description: 'not available', state: 'pending' },
    { id: 'shop-quality', title: 'Quality', tag: 'not available', description: 'not available', state: 'pending' },
    { id: 'shop-authenticity', title: 'Authenticity', tag: 'not available', description: 'not available', state: 'pending' },
    { id: 'shop-returns', title: 'Returns', tag: 'not available', description: 'not available', state: 'pending' },
  ],

  // Trust & Multi-platform Reviews (keep empty until verified reviews exist)
  googleRating: 4.5,
  googleReviewCount: 0,
  reviewSummary: '',
  reviewsData: {
    sources: [],
    reviews: [],
  },
  faqs: [],
};

/**
 * REALISTIC SAMPLE ENTRY — ARTISAN COOPERATIVE
 */
export const SAMPLE_SHOP_LISTING: ShopListing = {
  id: 'sh-marrakech-ensemble-artisanal',
  city: 'marrakech',
  name: 'Ensemble Artisanal Marrakech',
  type: 'cooperative',
  shopDomain: 'artisan',
  category: 'Artisan Crafts',
  neighborhood: 'Medina Border',
  description:
    'Government-sponsored artisan complex showcasing master craftsmen at work. Features fixed, government-regulated prices across wood carving, zellige, leatherwork, silver jewelry, and embroidery with zero aggressive haggling.',
  priceLevel: 'mid-range',
  pricingModel: 'fixed',
  isVerified: true,
  isLocalFavorite: true,
  isWheelchairAccessible: true,
  hasDelivery: false,
  hasNoPressure: true,
  googleMapsUrl: 'https://maps.google.com/?q=31.6267,-7.9961',
  address: 'Avenue Mohammed V, Marrakech 40000',
  landmark: 'Near Koutoubia Mosque gardens',
  what3words: 'crafts.courtyard.koutoubia',
  coordinates: {
    lat: 31.6267,
    lng: -7.9961,
  },
  distanceText: '5-min walk west of Koutoubia Mosque',
  navSteps: [
    'Walk west from Jemaa el-Fna toward Avenue Mohammed V',
    'Pass Koutoubia gardens; entrance is on the left opposite the park',
  ],
  tags: ['cooperative', 'fixed-price', 'workshop', 'authentic', 'wheelchair-accessible'],
  authenticitySeals: ['label_artisanat', 'maalem_certified'],
  paymentMethods: ['cash', 'visa', 'mastercard', 'apple_pay'],
  productCategories: [
    'Leather Goods & Babouches',
    'Ceramics & Pottery',
    'Brass & Metal Lanterns',
    'Woodwork & Thuya Wood',
    'Jewelry & Silver',
  ],
  languagesSpoken: ['Arabic', 'French', 'English'],
  phoneNumber: '+212 524 443422',
  openingHours: [
    { day: 'Monday', hours: '09:00 - 19:00' },
    { day: 'Tuesday', hours: '09:00 - 19:00' },
    { day: 'Wednesday', hours: '09:00 - 19:00' },
    { day: 'Thursday', hours: '09:00 - 19:00' },
    { day: 'Friday', hours: '09:00 - 19:00' },
    { day: 'Saturday', hours: '09:00 - 19:00' },
    { day: 'Sunday', hours: '09:00 - 18:00' },
  ],
  fridayHours: 'Friday prayer break 12:30 - 14:30',
  ramadanHours: '10:00 - 17:00',
  shipping: {
    available: true,
    international: true,
    onRequest: true,
    partner: 'shop_arranges',
    details: 'International shipping arranged for large carpets and wooden chests.',
  },
  workshopVisitable: true,
  returnPolicy: 'In-person exchange within 48 hours with stamped artisan receipt.',
  bestTimeToVisit: 'Morning between 10:00 and 12:00 when craftsmen are actively carving and weaving.',
  atmosphere: 'Quiet, garden-surrounded courtyard complex with zero sales pressure.',
  storeSize: 'large',
  crowdLevel: 'moderate',
  tip: 'Use this spot on your first morning to calibrate fair MAD benchmark prices before entering the main souks.',
  whatTheySell: [
    {
      item: 'Inlaid Thuya Wood Jewelry Box',
      range: '150 - 300 MAD',
      priceEstimate: '200 MAD',
      minMad: 150,
      maxMad: 300,
      carryOnSafe: true,
      fragile: false,
    },
    {
      item: 'Hand-hammered Brass Lantern',
      range: '250 - 600 MAD',
      priceEstimate: '380 MAD',
      minMad: 250,
      maxMad: 600,
      carryOnSafe: false,
      fragile: true,
    },
    {
      item: 'Pure Leather Babouches',
      range: '100 - 160 MAD',
      priceEstimate: '130 MAD',
      minMad: 100,
      maxMad: 160,
      unit: 'pair',
      carryOnSafe: true,
      fragile: false,
    },
  ],
  googleRating: 4.4,
  googleReviewCount: 2850,
  reviewSummary: 'Best spot for first-timers to gauge true artisan benchmark prices without pressure.',
};

/**
 * Generates a compact, up-to-date top-of-file reference string for city files.
 */
export function createShopTemplate(city: CityId, name: string = ''): ShopListing {
  return {
    ...EMPTY_SHOP_TEMPLATE,
    id: `sh-${city.substring(0, 3)}-new`,
    city,
    name,
  };
}

/**
 * Validates a candidate ShopListing against required canonical fields & enums.
 */
export function validateShopListing(data: Partial<ShopListing>): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.id || typeof data.id !== 'string') errors.push('Missing or invalid "id"');
  if (!data.city || typeof data.city !== 'string') errors.push('Missing or invalid "city"');
  if (!data.name || typeof data.name !== 'string') errors.push('Missing or invalid "name"');
  if (!data.type || !(SHOP_ALLOWED_OPTIONS.types as readonly string[]).includes(data.type)) {
    errors.push(`Invalid or missing "type": ${String(data.type)}`);
  }
  if (!data.category) errors.push('Missing "category"');
  if (!data.neighborhood) errors.push('Missing "neighborhood"');
  if (!data.description || String(data.description).trim().length < 20) {
    errors.push('Missing or too short "description" (min 20 chars)');
  }
  if (!data.priceLevel || !(SHOP_ALLOWED_OPTIONS.priceLevels as readonly string[]).includes(data.priceLevel)) {
    errors.push(`Invalid or missing "priceLevel": ${String(data.priceLevel)}`);
  }
  if (!data.pricingModel || !(SHOP_ALLOWED_OPTIONS.pricingModels as readonly string[]).includes(data.pricingModel)) {
    errors.push(`Invalid or missing "pricingModel": ${String(data.pricingModel)}`);
  }
  if (!data.googleMapsUrl) errors.push('Missing "googleMapsUrl"');
  if (!data.address) errors.push('Missing "address"');
  if (!Array.isArray(data.tags)) errors.push('"tags" must be an array');
  if (!Array.isArray(data.paymentMethods)) errors.push('"paymentMethods" must be an array');
  if (!Array.isArray(data.productCategories)) errors.push('"productCategories" must be an array');
  if (!Array.isArray(data.languagesSpoken)) errors.push('"languagesSpoken" must be an array');

  return {
    valid: errors.length === 0,
    errors,
  };
}
