import type { CanonicalDishDef, DishCityId, TagineVariant, AgadirDishZone } from './types';

export const CANONICAL_DISHES: CanonicalDishDef[] = [
  {
    slug: 'tagine',
    name: 'Tagine',
    icon: '🍲',
    cityIds: ['agadir'],
    aliases: [
      'tagine',
      'tajine',
      'tajines',
      'tagines',
      'tanjia',
      'tangia',
      'طاجين',
      'طواجين',
      'طنجية',
      'kefta tagine',
      'chicken tagine',
      'fish tagine',
      'lamb tagine',
      'berber tagine',
    ],
    shortSubtitle: 'Compare real MAD prices from Souk stalls to Corniche kitchens',
  },
];

export interface CityCravingChip {
  dishSlug: string;
  cityId: DishCityId;
  label: string;
  emoji: string;
  countHint?: string;
  isPrototypeReady: boolean;
}

export const CITY_CRAVING_CHIPS: Record<DishCityId, CityCravingChip[]> = {
  agadir: [
    {
      dishSlug: 'tagine',
      cityId: 'agadir',
      label: 'Tagine',
      emoji: '🍲',
      countHint: '41 spots · from 38 MAD',
      isPrototypeReady: true,
    },
  ],
  marrakech: [
    {
      dishSlug: 'tagine',
      cityId: 'agadir',
      label: 'Tagine in Agadir',
      emoji: '🍲',
      countHint: 'Live prototype',
      isPrototypeReady: true,
    },
  ],
  casablanca: [
    {
      dishSlug: 'tagine',
      cityId: 'agadir',
      label: 'Tagine in Agadir',
      emoji: '🍲',
      countHint: 'Live prototype',
      isPrototypeReady: true,
    },
  ],
};

export const TAGINE_VARIANT_FILTERS: Array<{ id: 'all' | TagineVariant; label: string }> = [
  { id: 'all', label: 'All Tagines' },
  { id: 'chicken', label: 'Chicken' },
  { id: 'beef-lamb', label: 'Beef & Lamb' },
  { id: 'kefta', label: 'Kefta & Egg' },
  { id: 'seafood', label: 'Fish & Seafood' },
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'goat-camel', label: 'Goat & Camel' },
  { id: 'tanjia', label: 'Tanjia' },
];

export const AGADIR_ZONE_FILTERS: Array<{ id: 'all' | AgadirDishZone; label: string }> = [
  { id: 'all', label: 'All Areas' },
  { id: 'center-talborjt', label: 'Center, Talborjt & Souk' },
  { id: 'beachfront-founty', label: 'Beachfront, Bay & Founty' },
  { id: 'port-outskirts', label: 'Port, Anza & Tamraght' },
];

export function normalizeDishTerm(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Resolve a user's dish query to a canonical dish definition using our
 * multilingual typo & alias dictionary (no sloppy substring guesswork).
 */
export function resolveCanonicalDish(query: string): CanonicalDishDef | null {
  const clean = normalizeDishTerm(query);
  if (!clean) return null;

  for (const def of CANONICAL_DISHES) {
    if (normalizeDishTerm(def.slug) === clean || normalizeDishTerm(def.name) === clean) {
      return def;
    }
    for (const alias of def.aliases) {
      const normAlias = normalizeDishTerm(alias);
      if (clean === normAlias || clean.includes(normAlias) || (clean.length >= 4 && normAlias.startsWith(clean))) {
        return def;
      }
    }
  }
  return null;
}

/**
 * Detect if a user search query mentions both a city and a canonical dish,
 * e.g. "tagine agadir", "tajine in agadir", or just "tagine".
 */
export function parseDishAndCityQuery(rawQuery: string): {
  dish: CanonicalDishDef | null;
  cityId: DishCityId | null;
  variantHint: TagineVariant | null;
} {
  const clean = normalizeDishTerm(rawQuery);
  let cityId: DishCityId | null = null;
  if (clean.includes('agadir')) cityId = 'agadir';
  else if (clean.includes('marrakech')) cityId = 'marrakech';
  else if (clean.includes('casablanca') || clean.includes('casa')) cityId = 'casablanca';

  let variantHint: TagineVariant | null = null;
  if (/\b(kefta|kofta|meatball)\b/.test(clean)) variantHint = 'kefta';
  else if (/\b(chicken|poulet|beldi)\b/.test(clean)) variantHint = 'chicken';
  else if (/\b(fish|seafood|poisson|sardine|shrimp|prawns|monkfish|lotte|eel|conger|daurade|sole|octopus)\b/.test(clean)) variantHint = 'seafood';
  else if (/\b(veg|vegetarian|vegan|legumes)\b/.test(clean)) variantHint = 'vegetarian';
  else if (/\b(goat|chevreau|camel|chameau)\b/.test(clean)) variantHint = 'goat-camel';
  else if (/\b(beef|boeuf|lamb|agneau|prune)\b/.test(clean)) variantHint = 'beef-lamb';
  else if (/\b(tanjia|tangia)\b/.test(clean)) variantHint = 'tanjia';

  // Strip city words to test dish alias cleanly
  const dishQuery = clean
    .replace(/\b(agadir|marrakech|casablanca|in|best|price|mad|where to eat)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const dish = resolveCanonicalDish(dishQuery || clean);
  return { dish, cityId, variantHint };
}
