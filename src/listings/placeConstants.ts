import { slugify } from '../utils/slugify';

/** URL categories for place pages (URL segment names) */
export type PlaceUrlCategory = 'food' | 'sleep' | 'shopping';

export const PLACE_URL_CATEGORIES: PlaceUrlCategory[] = ['food', 'sleep', 'shopping'];

/** Human labels used in page titles */
export const PLACE_CATEGORY_LABEL: Record<PlaceUrlCategory, string> = {
  food: 'Where to Eat',
  sleep: 'Where to Sleep',
  shopping: 'Shopping',
};

/** Schema.org type for structured data */
export const PLACE_SCHEMA_TYPE: Record<PlaceUrlCategory, string> = {
  food: 'Restaurant',
  sleep: 'Hotel',
  shopping: 'Store',
};

/** Accept 'eat'/'food', 'sleep'/'stay', 'shop'/'shopping' and common aliases, returning the canonical URL category */
export function normalizePlaceCategory(input: string | null | undefined): PlaceUrlCategory | null {
  const lower = String(input || '').toLowerCase().trim();
  if (['food', 'eat', 'restaurant', 'restaurants', 'dining', 'drinks', 'cafes'].includes(lower)) return 'food';
  if (['sleep', 'stay', 'stays', 'hotel', 'hotels', 'riad', 'riads', 'accommodation'].includes(lower)) return 'sleep';
  if (['shopping', 'shop', 'shops', 'souk', 'souks', 'stores'].includes(lower)) return 'shopping';
  return null;
}

/** Build the place page URL for a known city + category + slug */
export function buildPlaceUrl(city: string, category: PlaceUrlCategory, slug: string): string {
  return `/place/${String(city || '').toLowerCase()}/${category}/${slug}`;
}

/**
 * Compute collision-safe `id -> slug` lookup matching `placeRoutes.getPlaceIndex`
 * strictly from the already-loaded per-city listings array (zero global registry import).
 */
export function buildCitySlugMap(listings: any[], fallbackCity = ''): Map<string, { city: string; slug: string }> {
  const usedByCity = new Map<string, Set<string>>();
  const idMap = new Map<string, { city: string; slug: string }>();

  for (const item of listings) {
    if (!item) continue;
    const cityKey = String(item.city || fallbackCity || '').toLowerCase();
    let used = usedByCity.get(cityKey);
    if (!used) {
      used = new Set<string>();
      usedByCity.set(cityKey, used);
    }
    const base = slugify(item.name || item.title || '') || slugify(String(item.id || 'place'));
    let slug = base;
    let n = 2;
    while (used.has(slug)) slug = `${base}-${n++}`;
    used.add(slug);
    if (item.id) {
      idMap.set(String(item.id), { city: cityKey, slug });
    }
  }

  return idMap;
}
