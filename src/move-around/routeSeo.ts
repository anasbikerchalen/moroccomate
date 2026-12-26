import { NEIGHBORHOOD_ROUTES } from './data/neighborhoodRoutes.data';
import { normalizeKey } from './resolver';
import type { MoveAroundMode, NeighborhoodRoute, TransportOptionItem } from './schema';

export interface MoveAroundRouteEntry {
  cityId: string;
  routeSlug: string;
  reverseSlug: string;
  path: string;
  indexable: boolean;
  route: NeighborhoodRoute;
}

export interface MoveAroundRouteComparisonRow {
  mode: MoveAroundMode;
  modeLabel: string;
  label: string;
  tag?: string;
  recommended: boolean;
  dayPriceText: string;
  nightPriceText: string;
  durationText: string;
  distanceText: string;
  luggageText: string;
  maxPassengersText: string;
  availabilityText: string;
  pickupPoint?: string;
  dropoffPoint?: string;
  info?: string;
}

export interface MoveAroundRouteFaq {
  question: string;
  answer: string;
}

export interface MoveAroundRelatedRouteLink {
  label: string;
  path: string;
  distanceText: string;
}

export interface MoveAroundRouteRichContent {
  canonicalSlug: string;
  canonicalPath: string;
  fromLabel: string;
  toLabel: string;
  shortFrom: string;
  shortTo: string;
  cityName: string;
  title: string;
  description: string;
  h1: string;
  summary: string;
  isHubRoute: boolean;
  hubType?: string;
  indexable: boolean;
  estimatedDistanceKm?: number;
  quickStats: Array<{ label: string; value: string }>;
  comparisonRows: MoveAroundRouteComparisonRow[];
  taxiFareCheck?: NeighborhoodRoute['taxiFareCheck'];
  driverCard?: NeighborhoodRoute['driverCard'];
  privateTransferRecommendedWhen?: string;
  guides: Array<{ stepNumber: number; title: string; description: string; landmarkOrStop?: string }>;
  advices: Array<{ type: string; title: string; message: string }>;
  categoryNotes?: NeighborhoodRoute['categoryNotes'];
  faq: MoveAroundRouteFaq[];
  relatedRoutes: MoveAroundRelatedRouteLink[];
}

const MODE_DISPLAY_LABELS: Record<MoveAroundMode, string> = {
  walk: 'Walking',
  'petit-taxi': 'Petit Taxi',
  'grand-taxi': 'Grand Taxi',
  'ride-app': 'Ride App',
  tram: 'Tramway',
  'city-bus': 'City Bus',
  train: 'Train',
  'ctm-bus': 'CTM Coach',
  'supratours-bus': 'Supratours',
  'other-bus': 'Bus',
  'private-transfer': 'Private Transfer',
  'rental-car': 'Rental Car',
  shuttle: 'Shuttle Bus',
  caleche: 'Calèche',
  ferry: 'Ferry',
};

const AVAILABILITY_LABELS: Record<string, string> = {
  always: '24/7',
  'daytime-only': 'Daytime only',
  frequent: 'Frequent',
  scheduled: 'Scheduled',
  'book-ahead': 'Book ahead',
  limited: 'Limited',
};

const LUGGAGE_LABELS: Record<string, string> = {
  'hand-bag': 'Light / hand bag',
  cabin: 'Cabin suitcases',
  'large-suitcases': 'Large suitcases',
};

export function toRouteSegmentSlug(name: string): string {
  return name
    .trim()
    .replace(/\s*\(RAK\)\s*/gi, '')
    .replace(/\s*\(Gare ONCF\)\s*/gi, '')
    .replace(/\s*\(AGA\)\s*/gi, '')
    .replace(/\s*\(Gare Routière \/ Al Massira\)\s*/gi, '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`]/g, '')
    .replace(/[()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function shortPlaceName(name: string): string {
  return name
    .replace('Menara Airport (RAK)', 'Menara Airport')
    .replace('Marrakech Train Station (Gare ONCF)', 'Train Station')
    .replace('Agadir Al Massira Airport (AGA)', 'AGA Airport')
    .replace('Agadir Bus Station (Gare Routière / Al Massira)', 'Agadir Bus Station')
    .replace('Founty (Baie des Palmiers)', 'Founty')
    .replace('Secteur Résidentiel (Suisse)', 'Quartier Suisse')
    .replace('Sidi Youssef Ben Ali', 'SYBA')
    .replace(' (1-3)', '')
    .trim();
}

export function buildMoveAroundRouteSlug(from: string, to: string): string {
  return `${toRouteSegmentSlug(from)}-to-${toRouteSegmentSlug(to)}`;
}

export function getCanonicalRoutePath(cityId: string, route: NeighborhoodRoute): string {
  const slug = buildMoveAroundRouteSlug(route.fromNeighborhood, route.toNeighborhood);
  return `/move-around/${cityId.toLowerCase()}/${slug}`;
}

export function isSelfNeighborhoodRoute(route: NeighborhoodRoute): boolean {
  return normalizeKey(route.fromNeighborhood) === normalizeKey(route.toNeighborhood);
}

const MARRAKECH_CORE_INDEXABLE_NEIGHBORHOODS = new Set([
  'jemaa el fna',
  'mouassine',
  'mellah',
  'kasbah',
  'bab doukkala',
  'gueliz',
  'hivernage',
  'majorelle',
  'palmeraie',
]);

const AGADIR_CORE_INDEXABLE_NEIGHBORHOODS = new Set([
  'secteur balneaire',
  'marina agadir',
  'founty baie des palmiers',
  'secteur residentiel suisse',
  'nouveau talborjt',
  'talborjt',
]);

/**
 * Keep indexing focused on high-demand routes to protect site quality:
 * - Marrakech: 49 Airport/Train hub transfers + 36 core tourist pairs (85 indexed)
 * - Agadir:    33 AGA Airport/Bus Station hub transfers + 15 core tourist pairs (48 indexed)
 * All other niche residential pairs remain live for users with `noindex, follow`.
 */
export function isRouteIndexable(route: NeighborhoodRoute): boolean {
  if (route.isHubRoute) return true;
  const cityKey = normalizeKey(route.cityId);
  const fromNorm = normalizeKey(route.fromNeighborhood);
  const toNorm = normalizeKey(route.toNeighborhood);
  if (cityKey === 'marrakech') {
    return (
      MARRAKECH_CORE_INDEXABLE_NEIGHBORHOODS.has(fromNorm) &&
      MARRAKECH_CORE_INDEXABLE_NEIGHBORHOODS.has(toNorm)
    );
  }
  if (cityKey === 'agadir') {
    return (
      AGADIR_CORE_INDEXABLE_NEIGHBORHOODS.has(fromNorm) &&
      AGADIR_CORE_INDEXABLE_NEIGHBORHOODS.has(toNorm)
    );
  }
  return false;
}

const CITY_ROUTE_ENTRIES_CACHE = new Map<string, MoveAroundRouteEntry[]>();

export function getIndexableRoutesForCity(cityId: string): MoveAroundRouteEntry[] {
  const key = normalizeKey(cityId);
  const cached = CITY_ROUTE_ENTRIES_CACHE.get(key);
  if (cached) return cached;

  const seenSlugs = new Set<string>();
  const entries: MoveAroundRouteEntry[] = [];

  for (const route of NEIGHBORHOOD_ROUTES) {
    if (normalizeKey(route.cityId) !== key) continue;
    if (isSelfNeighborhoodRoute(route)) continue;
    const routeSlug = buildMoveAroundRouteSlug(route.fromNeighborhood, route.toNeighborhood);
    if (seenSlugs.has(routeSlug)) continue;
    seenSlugs.add(routeSlug);
    const reverseSlug = buildMoveAroundRouteSlug(route.toNeighborhood, route.fromNeighborhood);
    entries.push({
      cityId: key,
      routeSlug,
      reverseSlug,
      path: `/move-around/${key}/${routeSlug}`,
      indexable: isRouteIndexable(route),
      route,
    });
  }

  CITY_ROUTE_ENTRIES_CACHE.set(key, entries);
  return entries;
}

export function findRouteEntryBySlug(
  cityId: string,
  routeSlug: string
): { entry: MoveAroundRouteEntry; isReverse: boolean } | undefined {
  const cleanSlug = routeSlug.trim().toLowerCase();
  const entries = getIndexableRoutesForCity(cityId);
  const forward = entries.find((e) => e.routeSlug === cleanSlug);
  if (forward) return { entry: forward, isReverse: false };
  const reverse = entries.find((e) => e.reverseSlug === cleanSlug);
  if (reverse) return { entry: reverse, isReverse: true };
  return undefined;
}

export function findCanonicalRoutePathForPair(
  cityId: string,
  fromNeighborhood: string,
  toNeighborhood: string
): string | undefined {
  const normFrom = normalizeKey(fromNeighborhood);
  const normTo = normalizeKey(toNeighborhood);
  if (!normFrom || !normTo || normFrom === normTo) return undefined;

  const entries = getIndexableRoutesForCity(cityId);
  const match = entries.find((e) => {
    const rFrom = normalizeKey(e.route.fromNeighborhood);
    const rTo = normalizeKey(e.route.toNeighborhood);
    return (rFrom === normFrom && rTo === normTo) || (rFrom === normTo && rTo === normFrom);
  });
  return match?.path;
}

function formatPriceRange(min?: number, max?: number, fixed?: number): string {
  if (typeof fixed === 'number') {
    return fixed === 0 ? 'Free (0 MAD)' : `${fixed} MAD`;
  }
  if (typeof min === 'number' && typeof max === 'number') {
    return min === max ? `${min} MAD` : `${min}–${max} MAD`;
  }
  if (typeof min === 'number') return `From ${min} MAD`;
  if (typeof max === 'number') return `Up to ${max} MAD`;
  return 'Check locally';
}

function formatNightPrice(opt: TransportOptionItem): string {
  const p = opt.price;
  if (typeof p.nightMin === 'number' && typeof p.nightMax === 'number') {
    if (p.nightMin === 0 && p.nightMax === 0) return 'Free (0 MAD)';
    return p.nightMin === p.nightMax
      ? `${p.nightMin} MAD`
      : `${p.nightMin}–${p.nightMax} MAD`;
  }
  if (typeof p.fixed === 'number') {
    if (p.fixed === 0) return 'Free (0 MAD)';
    if (p.nightSurchargePercent === 0) return `${p.fixed} MAD`;
  }
  if (p.nightSurchargeNote) {
    return p.nightSurchargePercent ? `+${p.nightSurchargePercent}% after 20:00` : p.nightSurchargeNote;
  }
  if (opt.mode === 'petit-taxi') return '+50% after 20:00';
  return 'Same / varies';
}

function formatDuration(opt: TransportOptionItem): string {
  const d = opt.durationMinutes;
  if (!d) return 'Varies';
  if (typeof d.min === 'number' && typeof d.max === 'number') {
    return d.min === d.max ? `${d.min} min` : `${d.min}–${d.max} min`;
  }
  if (typeof d.min === 'number') return `${d.min}+ min`;
  if (typeof d.max === 'number') return `Up to ${d.max} min`;
  return 'Varies';
}

function clampLength(text: string, max: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;—–-]+$/, '').trim() + '…';
}

function buildRouteTitle(shortFrom: string, shortTo: string, route: NeighborhoodRoute): string {
  const hasBus = route.options.some((o) => o.mode === 'city-bus' || o.mode === 'shuttle');
  const hasWalk = route.options.some((o) => o.mode === 'walk');
  const suffix = route.isHubRoute
    ? 'Taxi, Bus & Transfer'
    : hasWalk
      ? 'Walk, Taxi & App'
      : hasBus
        ? 'Taxi, Bus & App'
        : 'Taxi & Ride App';

  const candidates = [
    `${shortFrom} to ${shortTo}: ${suffix} | Moroccan Mate`,
    `${shortFrom} to ${shortTo}: ${suffix}`,
    `${shortFrom} to ${shortTo}: Taxi & Prices`,
    `${shortFrom} to ${shortTo} | Moroccan Mate`,
    `${shortFrom} to ${shortTo}`,
  ];
  for (const c of candidates) {
    if (c.length >= 30 && c.length <= 60) return c;
  }
  return clampLength(candidates[1], 60);
}

function buildRouteDescription(
  from: string,
  to: string,
  cityName: string,
  route: NeighborhoodRoute
): string {
  const taxi = route.options.find((o) => o.mode === 'petit-taxi' || o.mode === 'grand-taxi');
  const bus = route.options.find((o) => o.mode === 'city-bus' || o.mode === 'shuttle');
  const distPart = route.estimatedDistanceKm ? `${route.estimatedDistanceKm} km` : '';
  const timePart = taxi?.durationMinutes?.min && taxi?.durationMinutes?.max
    ? `${taxi.durationMinutes.min}–${taxi.durationMinutes.max} min`
    : '';
  const pricePart = taxi
    ? formatPriceRange(taxi.price.min, taxi.price.max, taxi.price.fixed)
    : '';
  const nightLabel = taxi?.mode === 'grand-taxi' ? 'after 20:00' : '+50% night';
  const busLabel = bus?.mode === 'shuttle' ? 'Shuttle' : 'Bus';
  const busPart = bus ? ` ${busLabel} from ${formatPriceRange(bus.price.min, bus.price.max, bus.price.fixed)}.` : '';

  const full = `How to get from ${from} to ${to} in ${cityName}${distPart || timePart ? ` (${[distPart, timePart].filter(Boolean).join(', ')})` : ''}. ${
    pricePart ? `Taxi fare ~${pricePart} by day (${nightLabel}).` : 'Compare taxis, ride apps & buses.'
  }${busPart}`;

  if (full.length <= 155) return full;
  const shorter = `Get from ${shortPlaceName(from)} to ${shortPlaceName(to)} (${[distPart, timePart].filter(Boolean).join(', ') || cityName}). ${
    pricePart ? `Taxi ~${pricePart} day.` : ''
  } Compare taxis, ride apps, buses & tips.`;
  return clampLength(shorter, 155);
}

function pickRelatedRoutes(entry: MoveAroundRouteEntry, limit = 10): MoveAroundRelatedRouteLink[] {
  const entries = getIndexableRoutesForCity(entry.cityId);
  const fromNorm = normalizeKey(entry.route.fromNeighborhood);
  const toNorm = normalizeKey(entry.route.toNeighborhood);

  const scored: Array<{ score: number; link: MoveAroundRelatedRouteLink }> = [];
  for (const other of entries) {
    if (other.routeSlug === entry.routeSlug) continue;
    const oFrom = normalizeKey(other.route.fromNeighborhood);
    const oTo = normalizeKey(other.route.toNeighborhood);
    const sharesFrom = oFrom === fromNorm || oTo === fromNorm;
    const sharesTo = oFrom === toNorm || oTo === toNorm;
    if (!sharesFrom && !sharesTo) continue;

    let score = 1;
    if (other.indexable) score += 10;
    if (other.route.isHubRoute) score += 3;
    if (oFrom === 'jemaa el fna' || oTo === 'jemaa el fna') score += 2;
    if (oFrom === 'gueliz' || oTo === 'gueliz') score += 1;
    if (oFrom === 'secteur balneaire' || oTo === 'secteur balneaire') score += 2;
    if (oFrom === 'marina agadir' || oTo === 'marina agadir') score += 1;
    if (sharesFrom && sharesTo) score += 1;

    scored.push({
      score,
      link: {
        label: `${shortPlaceName(other.route.fromNeighborhood)} ↔ ${shortPlaceName(other.route.toNeighborhood)}`,
        path: other.path,
        distanceText: other.route.estimatedDistanceKm
          ? `${other.route.estimatedDistanceKm} km`
          : '',
      },
    });
  }

  scored.sort((a, b) => b.score - a.score || a.link.label.localeCompare(b.link.label));
  return scored.slice(0, limit).map((s) => s.link);
}

function buildRouteFaqs(
  from: string,
  to: string,
  cityName: string,
  route: NeighborhoodRoute
): MoveAroundRouteFaq[] {
  const isAgadir = normalizeKey(route.cityId) === 'agadir';
  const taxiColor = isAgadir ? 'orange' : 'beige';
  const faqs: MoveAroundRouteFaq[] = [];
  const taxi = route.options.find((o) => o.mode === 'petit-taxi' || o.mode === 'grand-taxi');
  const walk = route.options.find((o) => o.mode === 'walk');
  const bus = route.options.find((o) => o.mode === 'city-bus' || o.mode === 'shuttle');
  const app = route.options.find((o) => o.mode === 'ride-app');
  const priv = route.options.find((o) => o.mode === 'private-transfer');
  const best = route.options.find((o) => o.recommended) ?? route.options[0];

  if (taxi) {
    const dayPrice = formatPriceRange(taxi.price.min, taxi.price.max, taxi.price.fixed);
    const nightRange = route.taxiFareCheck
      ? `${route.taxiFareCheck.nightFairMinMad}–${route.taxiFareCheck.nightFairMaxMad} MAD`
      : formatNightPrice(taxi);
    const duration = formatDuration(taxi);
    faqs.push({
      question: `How much is a taxi from ${from} to ${to}?`,
      answer: route.isHubRoute && route.hubType === 'airport'
        ? isAgadir
          ? `Orange petit taxis cannot pick up at AGA Airport. An official fixed-rate white/cream grand taxi between ${from} and ${to} costs about ${dayPrice} per whole car by day (${nightRange} after 20:00), taking roughly ${duration}. Confirm the price covers the entire vehicle before loading bags.`
          : `An official fixed-rate airport taxi between ${from} and ${to} costs about ${dayPrice} by day (${nightRange} after 20:00), taking roughly ${duration}. Pay at the official desk inside Arrivals to avoid overcharging.`
        : `An ${taxiColor} petit taxi between ${from} and ${to} typically costs ${dayPrice} during the day (06:00–20:00) and ${nightRange} at night (+50% legal tariff from 20:00 to 06:00). Travel time is around ${duration}.`,
    });
  }

  if (best) {
    faqs.push({
      question: `What is the best way to get from ${from} to ${to} in ${cityName}?`,
      answer: `The best overall option is ${best.label} (${formatPriceRange(best.price.min, best.price.max, best.price.fixed)}, about ${formatDuration(best)}). ${
        route.estimatedDistanceKm ? `The trip covers roughly ${route.estimatedDistanceKm} km.` : ''
      }`.trim(),
    });
  }

  if (bus) {
    faqs.push({
      question: bus.mode === 'shuttle' ? `Is there an airport shuttle between ${from} and ${to}?` : `Is there a bus between ${from} and ${to}?`,
      answer: `Yes—${bus.label} runs for about ${formatPriceRange(bus.price.min, bus.price.max, bus.price.fixed)} per person and takes around ${formatDuration(bus)}. ${bus.price.priceNote || ''}`.trim(),
    });
  } else if (walk) {
    faqs.push({
      question: `Can you walk from ${from} to ${to}?`,
      answer: isAgadir
        ? `Yes, it is a walkable ${route.estimatedDistanceKm ?? ''} km route taking about ${formatDuration(walk)} along wide city boulevards or the beachfront promenade.`.replace(/\s+/g, ' ').trim()
        : `Yes, it is a walkable ${route.estimatedDistanceKm ?? ''} km route taking about ${formatDuration(walk)}. Walking is free and often easier than dealing with Medina perimeter traffic.`.replace(/\s+/g, ' ').trim(),
    });
  } else if (app) {
    faqs.push({
      question: `Do ride apps like inDrive, Roby, or Uber work from ${from} to ${to}?`,
      answer: `Yes—${(app.operatorsOrApps ?? ['inDrive', 'Roby', 'Uber']).join(', ')} typically run ${formatPriceRange(app.price.min, app.price.max, app.price.fixed)} by day (${formatNightPrice(app)} at night). Set your pickup pin 1–2 blocks away from official taxi ranks when calling inDrive.`,
    });
  }

  if (priv || route.categoryNotes?.stays) {
    faqs.push({
      question: `What is the easiest option with large luggage or 4+ travelers?`,
      answer: priv
        ? `${taxiColor[0].toUpperCase() + taxiColor.slice(1)} petit taxis hold up to 3 passengers only. For 4+ guests, families, or large suitcases, book ${priv.label} (${formatPriceRange(priv.price.min, priv.price.max, priv.price.fixed)} per car, about ${formatDuration(priv)}).`
        : route.categoryNotes?.stays ||
          `Petit taxis carry up to 3 passengers with light cabin bags. For 4+ guests or bulky suitcases, book two taxis or a private van.`,
    });
  }

  return faqs.slice(0, 4);
}

export function buildMoveAroundRouteRichContent(
  entry: MoveAroundRouteEntry,
  cityName: string
): MoveAroundRouteRichContent {
  const { route } = entry;
  const from = route.fromNeighborhood;
  const to = route.toNeighborhood;
  const shortFrom = shortPlaceName(from);
  const shortTo = shortPlaceName(to);

  const comparisonRows: MoveAroundRouteComparisonRow[] = route.options.map((opt) => ({
    mode: opt.mode,
    modeLabel: MODE_DISPLAY_LABELS[opt.mode] ?? opt.mode,
    label: opt.label,
    tag: opt.tag,
    recommended: Boolean(opt.recommended),
    dayPriceText: formatPriceRange(opt.price.min, opt.price.max, opt.price.fixed),
    nightPriceText: formatNightPrice(opt),
    durationText: formatDuration(opt),
    distanceText: typeof opt.distanceKm === 'number' ? `${opt.distanceKm} km` : route.estimatedDistanceKm ? `${route.estimatedDistanceKm} km` : '—',
    luggageText: opt.luggageFit ? (LUGGAGE_LABELS[opt.luggageFit] ?? opt.luggageFit) : 'Varies',
    maxPassengersText: typeof opt.maxPassengers === 'number' ? `Up to ${opt.maxPassengers}` : opt.mode === 'petit-taxi' ? 'Up to 3' : 'Varies',
    availabilityText: opt.availability ? (AVAILABILITY_LABELS[opt.availability] ?? opt.availability) : 'Daily',
    pickupPoint: opt.pickupPoint,
    dropoffPoint: opt.dropoffPoint,
    info: opt.info,
  }));

  const taxi = route.options.find((o) => o.mode === 'petit-taxi');
  const cheapest = [...route.options].sort((a, b) => {
    const av = a.price.fixed ?? a.price.min ?? 9999;
    const bv = b.price.fixed ?? b.price.min ?? 9999;
    return av - bv;
  })[0];
  const best = route.options.find((o) => o.recommended) ?? route.options[0];

  const quickStats: Array<{ label: string; value: string }> = [
    ...(route.estimatedDistanceKm
      ? [{ label: 'Distance', value: `${route.estimatedDistanceKm} km` }]
      : []),
    { label: 'Typical Time', value: taxi ? formatDuration(taxi) : formatDuration(best) },
    {
      label: 'Cheapest Option',
      value: cheapest
        ? `${MODE_DISPLAY_LABELS[cheapest.mode]} · ${formatPriceRange(cheapest.price.min, cheapest.price.max, cheapest.price.fixed)}`
        : '—',
    },
    ...(route.taxiFareCheck
      ? [
          {
            label: 'Fair Taxi (Day / Night)',
            value: `${route.taxiFareCheck.dayFairMinMad}–${route.taxiFareCheck.dayFairMaxMad} / ${route.taxiFareCheck.nightFairMinMad}–${route.taxiFareCheck.nightFairMaxMad} MAD`,
          },
        ]
      : taxi
        ? [
            {
              label: 'Day Taxi Fare',
              value: formatPriceRange(taxi.price.min, taxi.price.max, taxi.price.fixed),
            },
          ]
        : []),
  ];

  // Collect guides from route level or first option with steps
  const guides =
    route.guides && route.guides.length > 0
      ? route.guides
      : route.options.find((o) => o.guideSteps && o.guideSteps.length > 0)?.guideSteps ?? [];

  // Deduplicate advices across route level + options
  const seenAdvice = new Set<string>();
  const advices: Array<{ type: string; title: string; message: string }> = [];
  for (const a of [
    ...(route.advices ?? []),
    ...route.options.flatMap((o) => o.advices ?? []),
  ]) {
    if (seenAdvice.has(a.title)) continue;
    seenAdvice.add(a.title);
    advices.push({ type: a.type, title: a.title, message: a.message });
  }

  return {
    canonicalSlug: entry.routeSlug,
    canonicalPath: entry.path,
    fromLabel: from,
    toLabel: to,
    shortFrom,
    shortTo,
    cityName,
    title: buildRouteTitle(shortFrom, shortTo, route),
    description: buildRouteDescription(from, to, cityName, route),
    h1: `How to Get from ${from} to ${to} in ${cityName}`,
    summary: route.summary ?? `Compare taxis, ride apps, buses, and transfers between ${from} and ${to} in ${cityName}.`,
    isHubRoute: Boolean(route.isHubRoute),
    hubType: route.hubType,
    indexable: entry.indexable,
    estimatedDistanceKm: route.estimatedDistanceKm,
    quickStats,
    comparisonRows,
    taxiFareCheck: route.taxiFareCheck,
    driverCard: route.driverCard,
    privateTransferRecommendedWhen: route.privateTransferRecommendedWhen,
    guides,
    advices: advices.slice(0, 6),
    categoryNotes: route.categoryNotes,
    faq: buildRouteFaqs(from, to, cityName, route),
    relatedRoutes: pickRelatedRoutes(entry, 10),
  };
}
