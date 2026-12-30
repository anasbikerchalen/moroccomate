/**
 * Lightweight lookup for which (city, category) pairs have curated full-page
 * translations in `src/listings/translations/index.ts`.
 *
 * Kept separate from `translations/index.ts` (~3 MB of prose) so routing and
 * card-link components can safely decide whether a `/place/...` link has a
 * localized `/fr|es|de|ar` page without bloating initial JS bundles.
 */
const TRANSLATED_PLACE_CATEGORIES: Record<string, ReadonlySet<string>> = {
  food: new Set(['agadir']),
  sleep: new Set(['agadir', 'marrakech', 'casablanca', 'chefchaouen', 'fes', 'tangier']),
  shopping: new Set<string>(),
};

function normalizeAvailabilityCity(city?: string | null): string {
  const key = String(city || '').toLowerCase().trim();
  return key === 'tanger' ? 'tangier' : key;
}

function normalizeAvailabilityCategory(
  category?: string | null
): 'food' | 'sleep' | 'shopping' | null {
  const key = String(category || '').toLowerCase().trim();
  if (key === 'food' || key === 'eat') return 'food';
  if (key === 'sleep' || key === 'stay') return 'sleep';
  if (key === 'shopping' || key === 'shop') return 'shopping';
  return null;
}

/**
 * True when `/place/:city/:category/:slug` (and any `/menu` subpage) has curated
 * translations and pre-rendered HTML across `fr`, `es`, `de`, and `ar`.
 */
export function hasPlaceRouteTranslations(
  city?: string | null,
  category?: string | null
): boolean {
  const normCat = normalizeAvailabilityCategory(category);
  if (!normCat) return false;
  const normCity = normalizeAvailabilityCity(city);
  if (!normCity) return false;
  return Boolean(TRANSLATED_PLACE_CATEGORIES[normCat]?.has(normCity));
}
