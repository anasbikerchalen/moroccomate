import { CITY_TO_LISTING_KEY_MAP } from '../data/touristicHierarchy';
import { isListingHiddenOrUnverified } from './utils';

const CITY_HIERARCHY: Record<string, string[]> = {
  marrakech: ['ourika', 'ouzoud', 'imlil_toubkal'],
  agadir: ['taghazout', 'paradise_valley', 'imsouane'],
  casablanca: ['el_jadida', 'oualidia'],
  el_jadida: ['oualidia'],
  tangier: ['asilah', 'tetouan_martil'],
  ouarzazate: ['todra_dades', 'skoura_draa', 'zagora'],
  merzouga: ['mhamid', 'zagora'],
  mhamid: ['zagora'],
};

const SHOP_FILE_ALIASES: Record<string, string> = {
  ifrane_azrou: 'ifrane',
  tetouan_martil: 'tetouan',
  taroudant_tafraoute: 'taroudant',
};

// Lazy Vite glob maps — each city + category compiles into its own small chunk
// instead of bundling all ~1,868 Morocco listings into the initial quiz load.
const eatModules = import.meta.glob('./eat/*.eat.ts') as Record<string, () => Promise<Record<string, any>>>;
const sleepModules = import.meta.glob('./sleep/*.sleep.ts') as Record<string, () => Promise<Record<string, any>>>;
const shopModules = import.meta.glob('./shop/*.shop.ts') as Record<string, () => Promise<Record<string, any>>>;
const thingsModules = import.meta.glob('./things/*/index.ts') as Record<string, () => Promise<Record<string, any>>>;

const cache = new Map<string, any[]>();
const inflight = new Map<string, Promise<any[]>>();

function normalizeFocus(focus?: string | null): 'eat' | 'sleep' | 'shop' | 'things' {
  const f = (focus || 'things').toLowerCase();
  if (f === 'food' || f === 'eat') return 'eat';
  if (f === 'sleep' || f === 'stay') return 'sleep';
  if (f === 'shopping' || f === 'shop') return 'shop';
  return 'things';
}

function getLoader(cityKey: string, focus: 'eat' | 'sleep' | 'shop' | 'things') {
  if (focus === 'eat') return eatModules[`./eat/${cityKey}.eat.ts`];
  if (focus === 'sleep') return sleepModules[`./sleep/${cityKey}.sleep.ts`];
  if (focus === 'shop') {
    const shopKey = SHOP_FILE_ALIASES[cityKey] || cityKey;
    return shopModules[`./shop/${shopKey}.shop.ts`];
  }
  return thingsModules[`./things/${cityKey}/index.ts`];
}

function extractArray(mod: Record<string, any>): any[] {
  for (const [key, val] of Object.entries(mod)) {
    if (
      Array.isArray(val) &&
      !key.endsWith('_NEIGHBORHOODS') &&
      !key.endsWith('_TAG_INVENTORY') &&
      (val.length === 0 ||
        (typeof val[0] === 'object' &&
          val[0] !== null &&
          ('id' in val[0] || 'name' in val[0] || 'title' in val[0])))
    ) {
      return val;
    }
  }
  return [];
}

function getCacheKey(city: string, focus?: string | null) {
  const raw = (city || 'marrakech').toLowerCase();
  const mapped = CITY_TO_LISTING_KEY_MAP[raw] || raw;
  return `${mapped}:${normalizeFocus(focus)}`;
}

/** Instant synchronous lookup when a city + category was already prefetched. */
export function getCachedCityListings(city: string, focus?: string | null): any[] | null {
  return cache.get(getCacheKey(city, focus)) ?? null;
}

/** Loads and enriches listings for ONLY the requested city (+ sub-destinations) and category. */
export async function loadCityListings(city: string, focus?: string | null): Promise<any[]> {
  const key = getCacheKey(city, focus);
  const cached = cache.get(key);
  if (cached) return cached;

  const existingPromise = inflight.get(key);
  if (existingPromise) return existingPromise;

  const normFocus = normalizeFocus(focus);
  const cityKey = (city || 'marrakech').toLowerCase();
  const mappedKey = CITY_TO_LISTING_KEY_MAP[cityKey] || cityKey;
  const subDestinations = CITY_HIERARCHY[mappedKey] || CITY_HIERARCHY[cityKey] || [];
  const citiesToFetch = Array.from(new Set([cityKey, mappedKey, ...subDestinations]));

  const promise = (async () => {
    const loaders = citiesToFetch
      .map((c) => getLoader(c, normFocus))
      .filter((fn): fn is () => Promise<Record<string, any>> => typeof fn === 'function');

    const [{ enrichListingTags }, ...modules] = await Promise.all([
      import('../data/controllers'),
      ...loaders.map((fn) => fn().catch(() => ({}))),
    ]);
    const raw = modules.flatMap((mod) => extractArray(mod));

    const seen = new Set<string>();
    const enriched: any[] = [];
    for (const item of raw) {
      if (!item || isListingHiddenOrUnverified(item)) continue;
      const dedupeKey = String(item.id || item.title || item.name || '');
      if (dedupeKey && seen.has(dedupeKey)) continue;
      if (dedupeKey) seen.add(dedupeKey);
      enriched.push(
        enrichListingTags({
          ...item,
          title: item.title || item.name,
        })
      );
    }

    cache.set(key, enriched);
    inflight.delete(key);
    return enriched;
  })();

  inflight.set(key, promise);
  return promise;
}

/** Fire-and-forget warm-up used on homepage hover/tap before navigation completes. */
export function prefetchCityListings(city: string, focus?: string | null): void {
  if (!city) return;
  loadCityListings(city, focus).catch(() => {
    // Ignore speculative prefetch errors
  });
}

let allSleepCache: any[] | null = null;
let allSleepInflight: Promise<any[]> | null = null;

/**
 * Lazily loads, enriches, and deduplicates all Morocco sleep listings across
 * every city file. Only invoked on demand (e.g., when switching the stay
 * comparison picker to "All Morocco" or resolving shared ?stays= links).
 */
export async function loadAllSleepListings(): Promise<any[]> {
  if (allSleepCache) return allSleepCache;
  if (allSleepInflight) return allSleepInflight;

  allSleepInflight = (async () => {
    const loaders = Object.values(sleepModules);
    const [{ enrichListingTags }, ...modules] = await Promise.all([
      import('../data/controllers'),
      ...loaders.map((fn) => fn().catch(() => ({}))),
    ]);

    const seen = new Set<string>();
    const enriched: any[] = [];
    for (const mod of modules) {
      const arr = extractArray(mod);
      for (const item of arr) {
        if (!item || isListingHiddenOrUnverified(item)) continue;
        const dedupeKey = String(item.id || item.name || item.title || '');
        if (dedupeKey && seen.has(dedupeKey)) continue;
        if (dedupeKey) seen.add(dedupeKey);
        enriched.push(
          enrichListingTags({
            ...item,
            title: item.title || item.name,
          })
        );
      }
    }

    allSleepCache = enriched;
    allSleepInflight = null;
    return enriched;
  })();

  return allSleepInflight;
}

