import type {
  CanonicalDishDef,
  DishCityId,
  TagineVariant,
  AgadirDishZone,
  MarrakechDishZone,
  DishZone,
} from './types';

export const CANONICAL_DISHES: CanonicalDishDef[] = [
  {
    slug: 'tagine',
    name: 'Tagine',
    icon: '🍲',
    cityIds: ['agadir', 'marrakech'],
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
    shortSubtitle: 'Compare real MAD prices from Souk stalls to local kitchens',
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
      cityId: 'marrakech',
      label: 'Tagine & Tanjia',
      emoji: '🍲',
      countHint: '46 spots · from 30 MAD',
      isPrototypeReady: true,
    },
  ],
  casablanca: [
    {
      dishSlug: 'tagine',
      cityId: 'agadir',
      label: 'Tagine in Agadir',
      emoji: '🍲',
      countHint: 'Live guide',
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

export const MARRAKECH_ZONE_FILTERS: Array<{ id: 'all' | MarrakechDishZone; label: string }> = [
  { id: 'all', label: 'All Areas' },
  { id: 'jemaa-kennaria-rahba', label: 'Jemaa el-Fnaa & Rahba' },
  { id: 'souks-mouassine-benyoussef', label: 'Souks & Mouassine' },
  { id: 'mellah-kasbah-hivernage', label: 'Mellah, Kasbah & Hivernage' },
  { id: 'gueliz-mhamid-outskirts', label: "Guéliz & Outskirts" },
];

export const CITY_ZONE_FILTERS: Record<'agadir' | 'marrakech', Array<{ id: 'all' | DishZone; label: string }>> = {
  agadir: AGADIR_ZONE_FILTERS,
  marrakech: MARRAKECH_ZONE_FILTERS,
};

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
 * e.g. "tagine agadir", "tajine in marrakech", or just "tagine".
 */
export function parseDishAndCityQuery(rawQuery: string): {
  dish: CanonicalDishDef | null;
  cityId: DishCityId | null;
  variantHint: TagineVariant | null;
} {
  const clean = normalizeDishTerm(rawQuery);
  let cityId: DishCityId | null = null;
  if (clean.includes('agadir')) cityId = 'agadir';
  else if (clean.includes('marrakech') || clean.includes('marrakesh')) cityId = 'marrakech';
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
    .replace(/\b(agadir|marrakech|marrakesh|casablanca|in|best|price|mad|where to eat)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const dish = resolveCanonicalDish(dishQuery || clean);
  return { dish, cityId, variantHint };
}

export interface DishPickerCityOption {
  id: string;
  finderSlug: string;
  name: string;
  isLive: boolean;
  spotCount?: number;
  minMad?: number;
  minMadText?: string;
}

export const DISH_PICKER_CITIES: DishPickerCityOption[] = [
  { id: 'agadir', finderSlug: 'agadir', name: 'Agadir', isLive: true, spotCount: 41, minMad: 38, minMadText: '38 MAD' },
  { id: 'marrakech', finderSlug: 'marrakech', name: 'Marrakech', isLive: true, spotCount: 46, minMad: 30, minMadText: '30 MAD' },
  { id: 'casablanca', finderSlug: 'casablanca', name: 'Casablanca', isLive: false },
  { id: 'essaouira', finderSlug: 'essaouira', name: 'Essaouira', isLive: false },
  { id: 'fes', finderSlug: 'fes', name: 'Fès', isLive: false },
  { id: 'tanger', finderSlug: 'tangier', name: 'Tangier', isLive: false },
  { id: 'rabat', finderSlug: 'rabat', name: 'Rabat', isLive: false },
];

const EXTRA_CITY_ALIASES: Array<{ keywords: string[]; option: DishPickerCityOption }> = [
  { keywords: ['agadir'], option: DISH_PICKER_CITIES[0] },
  { keywords: ['marrakech', 'marrakesh'], option: DISH_PICKER_CITIES[1] },
  { keywords: ['casablanca', 'casa'], option: DISH_PICKER_CITIES[2] },
  { keywords: ['essaouira', 'mogador'], option: DISH_PICKER_CITIES[3] },
  { keywords: ['fes', 'fez'], option: DISH_PICKER_CITIES[4] },
  { keywords: ['tangier', 'tanger'], option: DISH_PICKER_CITIES[5] },
  { keywords: ['rabat'], option: DISH_PICKER_CITIES[6] },
];

export function resolveDishPickerCityById(cityId?: string | null): DishPickerCityOption | null {
  if (!cityId) return null;
  const clean = normalizeDishTerm(cityId);
  return (
    DISH_PICKER_CITIES.find(
      (c) => c.id === clean || c.finderSlug === clean || normalizeDishTerm(c.name) === clean
    ) || null
  );
}

export function detectCityInDishQuery(rawQuery: string): {
  city: DishPickerCityOption | null;
  dishPart: string;
} {
  const clean = normalizeDishTerm(rawQuery);
  if (!clean) return { city: null, dishPart: '' };

  for (const entry of EXTRA_CITY_ALIASES) {
    for (const kw of entry.keywords) {
      const rx = new RegExp(`\\b${kw}\\b`, 'i');
      if (rx.test(clean)) {
        const dishPart = clean
          .replace(rx, ' ')
          .replace(/\b(in|at|near|for|best|price|mad)\b/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        return { city: entry.option, dishPart };
      }
    }
  }
  return { city: null, dishPart: clean };
}

export interface DishAutocompleteSuggestion {
  id: string;
  label: string;
  subtitle: string;
  dishSlug: string;
  variantHint?: TagineVariant;
  searchQuery: string;
  isLiveCatalog: boolean;
  aliases: string[];
}

export const DISH_AUTOCOMPLETE_ITEMS: DishAutocompleteSuggestion[] = [
  {
    id: 'tagine',
    label: 'Tagine',
    subtitle: 'Traditional clay-pot stew · Compare MAD prices',
    dishSlug: 'tagine',
    searchQuery: 'tagine',
    isLiveCatalog: true,
    aliases: ['tagine', 'tajine', 'tajines', 'tagines', 'berber tagine', 'طاجين', 'طواجين'],
  },
  {
    id: 'chicken-tagine',
    label: 'Chicken Tagine',
    subtitle: 'Tagine variety · preserved lemon & olives',
    dishSlug: 'tagine',
    variantHint: 'chicken',
    searchQuery: 'chicken tagine',
    isLiveCatalog: true,
    aliases: ['chicken tagine', 'chicken', 'poulet', 'beldi', 'djaj'],
  },
  {
    id: 'kefta-tagine',
    label: 'Kefta & Egg Tagine',
    subtitle: 'Tagine variety · spiced meatballs & tomato',
    dishSlug: 'tagine',
    variantHint: 'kefta',
    searchQuery: 'kefta tagine',
    isLiveCatalog: true,
    aliases: ['kefta', 'kofta', 'meatball', 'kafta', 'kefta tagine'],
  },
  {
    id: 'seafood-tagine',
    label: 'Fish & Seafood Tagine',
    subtitle: 'Tagine variety · Atlantic catch & chermoula',
    dishSlug: 'tagine',
    variantHint: 'seafood',
    searchQuery: 'fish tagine',
    isLiveCatalog: true,
    aliases: ['fish', 'seafood', 'poisson', 'sardine', 'shrimp', 'monkfish', 'fish tagine'],
  },
  {
    id: 'beef-lamb-tagine',
    label: 'Beef & Lamb Tagine',
    subtitle: 'Tagine variety · tender meat, prunes & almonds',
    dishSlug: 'tagine',
    variantHint: 'beef-lamb',
    searchQuery: 'beef lamb tagine',
    isLiveCatalog: true,
    aliases: ['beef', 'lamb', 'boeuf', 'agneau', 'prune', 'beef tagine', 'lamb tagine'],
  },
  {
    id: 'vegetarian-tagine',
    label: 'Vegetarian Tagine',
    subtitle: 'Tagine variety · slow-cooked seasonal vegetables',
    dishSlug: 'tagine',
    variantHint: 'vegetarian',
    searchQuery: 'vegetarian tagine',
    isLiveCatalog: true,
    aliases: ['vegetarian', 'veg', 'vegan', 'legumes', 'vegetable tagine'],
  },
  {
    id: 'goat-camel-tagine',
    label: 'Goat & Camel Tagine',
    subtitle: 'Tagine variety · Souss & southern specialty',
    dishSlug: 'tagine',
    variantHint: 'goat-camel',
    searchQuery: 'goat tagine',
    isLiveCatalog: true,
    aliases: ['goat', 'camel', 'chevreau', 'chameau'],
  },
  {
    id: 'tanjia',
    label: 'Tanjia',
    subtitle: 'Slow-cooked clay urn specialty',
    dishSlug: 'tagine',
    variantHint: 'tanjia',
    searchQuery: 'tanjia',
    isLiveCatalog: true,
    aliases: ['tanjia', 'tangia', 'طنجية'],
  },
  {
    id: 'couscous',
    label: 'Couscous',
    subtitle: 'Seven-vegetable & meat Friday classic',
    dishSlug: 'couscous',
    searchQuery: 'couscous',
    isLiveCatalog: false,
    aliases: ['couscous', 'kuskus', 'كسكس'],
  },
  {
    id: 'pastilla',
    label: 'Pastilla (Bastilla)',
    subtitle: 'Crisp layered pastry · chicken or seafood',
    dishSlug: 'pastilla',
    searchQuery: 'pastilla',
    isLiveCatalog: false,
    aliases: ['pastilla', 'bastilla', 'bisteeya', 'بسطيلة'],
  },
  {
    id: 'harira',
    label: 'Harira Soup',
    subtitle: 'Hearty tomato, lentil & chickpea soup',
    dishSlug: 'harira',
    searchQuery: 'harira',
    isLiveCatalog: false,
    aliases: ['harira', 'soup', 'حريرة'],
  },
  {
    id: 'rfissa',
    label: 'Rfissa',
    subtitle: 'Shredded msemen, lentils & spiced chicken',
    dishSlug: 'rfissa',
    searchQuery: 'rfissa',
    isLiveCatalog: false,
    aliases: ['rfissa', 'trid', 'رفيسة'],
  },
];

export function getDishSuggestions(rawQuery: string, limit = 6): DishAutocompleteSuggestion[] {
  const { dishPart } = detectCityInDishQuery(rawQuery);
  if (!dishPart) {
    return DISH_AUTOCOMPLETE_ITEMS.slice(0, limit);
  }

  const tokens = dishPart.split(/\s+/).filter(Boolean);
  const scored: Array<{ item: DishAutocompleteSuggestion; score: number }> = [];

  for (const item of DISH_AUTOCOMPLETE_ITEMS) {
    const normLabel = normalizeDishTerm(item.label);
    const normAliases = item.aliases.map((a) => normalizeDishTerm(a));

    let score = 0;
    if (normLabel === dishPart || normAliases.some((a) => a === dishPart)) {
      score = 120;
    } else if (normLabel.startsWith(dishPart) || normAliases.some((a) => a.startsWith(dishPart))) {
      score = 100;
    } else if (tokens.every((t) => normLabel.includes(t) || normAliases.some((a) => a.includes(t)))) {
      score = 80;
    } else if (normLabel.includes(dishPart) || normAliases.some((a) => a.includes(dishPart))) {
      score = 60;
    }

    if (score > 0) {
      if (item.isLiveCatalog) score += 5;
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}

