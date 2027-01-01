import type { AppLanguage } from '../../utils/localeRouting';
import { getStayPrice, getStayPriceMad, mapPropertyType } from '../../engine/stayAdapter';
import { getPlaceUiCopy, localizeCityName } from '../placeUiI18n';
import { formatStayDualPrice, getStayAffiliateBookingUrl } from '../../utils/stayAffiliate';
import { slugify } from '../../utils/slugify';
import type { StayListing } from '../../types/stay';
import { STAY_COMPARE_I18N, type StayCompareCopy } from './stayCompareI18n';

export type CompareCriterionGroup = 'default' | 'comfort' | 'logistics' | 'roomDining';
export type CompareValueTone = 'positive' | 'neutral' | 'caution';

export interface CompareFormattedValue {
  display: string;
  secondary?: string;
  tone: CompareValueTone;
}

export interface CompareCriterionDef {
  id: string;
  group: CompareCriterionGroup;
  isDefault: boolean;
  numericMode?: 'min' | 'max';
  getNumeric?: (item: any) => number | null;
  format: (item: any, lang: AppLanguage, copy: StayCompareCopy) => CompareFormattedValue;
}

export const MAX_COMPARE_STAYS = 3;

export const DEFAULT_CRITERIA_IDS: string[] = [
  'price',
  'rating',
  'location',
  'type',
  'breakfast',
  'pool',
];

export const OPTIONAL_CRITERIA_IDS: string[] = [
  'heated_pool',
  'airport_transfer',
  'couple_policy',
  'check_times',
  'parking',
  'free_cancellation',
  'workspace',
  'reception_24h',
  'pet_friendly',
  'serves_alcohol',
  'kids_free',
  'spa_hammam',
  'near_landmark',
  'dietary',
  'room_size',
];

export interface StayStarterPair {
  id: string;
  cityKey: string;
  label: Record<AppLanguage, string>;
  stayIds: [string, string];
}

/** Curated starter pairs referencing verified live sleep listing IDs. */
export const CURATED_STARTER_PAIRS: StayStarterPair[] = [
  {
    id: 'agadir-bay',
    cityKey: 'agadir',
    label: {
      en: 'Agadir: Sofitel Thalassa vs The View',
      fr: 'Agadir : Sofitel Thalassa vs The View',
      es: 'Agadir: Sofitel Thalassa vs The View',
      de: 'Agadir: Sofitel Thalassa vs. The View',
      ar: 'أكادير: سوفيتيل تالاسا أم ذا فيو',
    },
    stayIds: ['a-sleep-1', 'a-sleep-4'],
  },
  {
    id: 'marrakech-riads',
    cityKey: 'marrakech',
    label: {
      en: 'Marrakech: El Fenn vs Riad Kniza',
      fr: 'Marrakech : El Fenn vs Riad Kniza',
      es: 'Marrakech: El Fenn vs Riad Kniza',
      de: 'Marrakesch: El Fenn vs. Riad Kniza',
      ar: 'مراكش: الفن أم رياض كنيزة',
    },
    stayIds: ['m-sleep-4', 'm-sleep-5'],
  },
  {
    id: 'tangier-classics',
    cityKey: 'tangier',
    label: {
      en: 'Tangier: Fairmont Tazi vs Palais Zahia',
      fr: 'Tanger : Fairmont Tazi vs Palais Zahia',
      es: 'Tánger: Fairmont Tazi vs Palais Zahia',
      de: 'Tanger: Fairmont Tazi vs. Palais Zahia',
      ar: 'طنجة: فيرمونت تازي أم قصر زاهية',
    },
    stayIds: ['t-sleep-1', 't-sleep-2'],
  },
  {
    id: 'fes-luxury',
    cityKey: 'fes',
    label: {
      en: 'Fes: Riad Fès vs Riad Laaroussa',
      fr: 'Fès : Riad Fès vs Riad Laaroussa',
      es: 'Fez: Riad Fès vs Riad Laaroussa',
      de: 'Fès: Riad Fès vs. Riad Laaroussa',
      ar: 'فاس: رياض فاس أم رياض العروسة',
    },
    stayIds: ['f-sleep-3', 'f-sleep-4'],
  },
  {
    id: 'essaouira-charm',
    cityKey: 'essaouira',
    label: {
      en: 'Essaouira: Heure Bleue vs Madada Mogador',
      fr: 'Essaouira : Heure Bleue vs Madada Mogador',
      es: 'Esauira: Heure Bleue vs Madada Mogador',
      de: 'Essaouira: Heure Bleue vs. Madada Mogador',
      ar: 'الصويرة: أور بلو أم مادادا موغادور',
    },
    stayIds: ['e-sleep-1', 'e-sleep-3'],
  },
];

export function resolveStayCompareRating(item: any): {
  score: number | null;
  reviewCount: number | null;
  source: string | null;
} {
  if (!item) return { score: null, reviewCount: null, source: null };
  const candidates: Array<{ score: unknown; count: unknown; source: string }> = [
    { score: item.googleRating, count: item.googleReviewCount, source: 'Google' },
    { score: item.bookingRating, count: item.bookingReviewCount, source: 'Booking.com' },
    { score: item.tripadvisorRating, count: item.tripadvisorReviewCount, source: 'Tripadvisor' },
    { score: item.rating, count: item.reviewCount, source: '' },
  ];
  for (const c of candidates) {
    const n = Number(c.score);
    if (Number.isFinite(n) && n > 0 && n <= 5) {
      const cnt = Number(c.count);
      return {
        score: Math.round(n * 10) / 10,
        reviewCount: Number.isFinite(cnt) && cnt > 0 ? Math.round(cnt) : null,
        source: c.source || null,
      };
    }
  }
  return { score: null, reviewCount: null, source: null };
}

function getAmenityText(item: any): string {
  const arr = Array.isArray(item?.amenities) ? item.amenities : [];
  const tags = Array.isArray(item?.tags) ? item.tags : [];
  return [...arr, ...tags].map((x) => String(x || '').toLowerCase()).join(' ');
}

function formatBooleanField(
  val: unknown,
  copy: StayCompareCopy,
  trueLabel?: string,
  falseLabel?: string,
  unknownLabel?: string
): CompareFormattedValue {
  if (val === true) {
    return { display: trueLabel || copy.values.yes, tone: 'positive' };
  }
  if (val === false) {
    return { display: falseLabel || copy.values.no, tone: 'neutral' };
  }
  return { display: unknownLabel || copy.values.askHost, tone: 'caution' };
}

function formatRoomSize(item: any, copy: StayCompareCopy): CompareFormattedValue {
  const rooms = Array.isArray(item?.roomTypes) ? item.roomTypes : [];
  const sizes: string[] = rooms
    .map((r: any) => String(r?.size || '').trim())
    .filter(Boolean);
  if (sizes.length === 0) {
    return { display: copy.values.notListed, tone: 'neutral' };
  }
  const nums: number[] = sizes
    .map((s: string) => {
      const m = s.match(/(\d+(?:\.\d+)?)/);
      return m ? Number(m[1]) : NaN;
    })
    .filter((n: number) => Number.isFinite(n) && n > 0);
  if (nums.length > 1) {
    const min = Math.min(...nums);
    const max = Math.max(...nums);
    return {
      display: min === max ? `${min} m²` : `${min}–${max} m²`,
      tone: 'neutral',
    };
  }
  return { display: sizes[0].replace(/m2$/i, ' m²'), tone: 'neutral' };
}

function formatDietary(item: any, copy: StayCompareCopy): CompareFormattedValue {
  const raw: string[] = Array.isArray(item?.dietaryOptions)
    ? item.dietaryOptions.map((d: any) => String(d || '').toLowerCase()).filter(Boolean)
    : [];
  const amenityTxt = getAmenityText(item);
  const found = new Set<string>(raw);
  if (amenityTxt.includes('halal')) found.add('halal');
  if (amenityTxt.includes('vegetarian')) found.add('vegetarian');
  if (amenityTxt.includes('vegan')) found.add('vegan');
  if (amenityTxt.includes('gluten-free')) found.add('gluten-free');

  if (found.size === 0) {
    return { display: copy.values.askHost, tone: 'caution' };
  }
  const labelMap: Record<string, string> = {
    halal: 'Halal',
    vegetarian: 'Veg',
    vegan: 'Vegan',
    'gluten-free': 'GF',
  };
  const labels = Array.from(found).map((k) => labelMap[k] || k);
  return { display: labels.join(' · '), tone: 'positive' };
}

function formatParking(item: any, copy: StayCompareCopy): CompareFormattedValue {
  const raw = String(item?.logistics?.parking || '').trim();
  if (raw) {
    if (/^none$/i.test(raw) || /no parking/i.test(raw)) {
      return { display: copy.values.notAvailable, tone: 'neutral' };
    }
    return { display: raw, tone: 'positive' };
  }
  if (item?.hasParking === true || getAmenityText(item).includes('parking')) {
    return { display: copy.values.available, tone: 'positive' };
  }
  if (item?.hasParking === false) {
    return { display: copy.values.notAvailable, tone: 'neutral' };
  }
  return { display: copy.values.askHost, tone: 'caution' };
}

function formatCheckTimes(item: any, copy: StayCompareCopy): CompareFormattedValue {
  const ci = String(item?.logistics?.checkIn || '').trim();
  const co = String(item?.logistics?.checkOut || '').replace(/^before\s+/i, '').trim();
  if (!ci && !co) {
    return { display: copy.values.notListed, tone: 'neutral' };
  }
  const shortCi = ci ? ci.split('-')[0].trim() : '—';
  const shortCo = co || '—';
  return {
    display: `${copy.values.checkInPrefix} ${shortCi} · ${copy.values.checkOutPrefix} ${shortCo}`,
    tone: 'neutral',
  };
}

function formatAirportTransfer(item: any, copy: StayCompareCopy): CompareFormattedValue {
  if (item?.hasAirportTransfer === true) {
    const note = String(item?.logistics?.airportTransfer || '').trim();
    if (/free|complimentary/i.test(note)) {
      return { display: copy.values.included, tone: 'positive' };
    }
    if (/paid|fee|charge|surcharge/i.test(note)) {
      return { display: copy.values.paidAvailable, tone: 'positive' };
    }
    return { display: copy.values.available, tone: 'positive' };
  }
  if (item?.hasAirportTransfer === false) {
    return { display: copy.values.no, tone: 'neutral' };
  }
  const note = String(item?.logistics?.airportTransfer || '').trim();
  if (note && /not available/i.test(note)) {
    return { display: copy.values.no, tone: 'neutral' };
  }
  return { display: copy.values.askHost, tone: 'caution' };
}

function formatCouplePolicy(item: any, copy: StayCompareCopy): CompareFormattedValue {
  const p = item?.coupleIdPolicy;
  if (p === 'marriage-cert-for-moroccans') {
    return { display: copy.values.marriageCert, tone: 'caution' };
  }
  if (p === 'all-welcome-id-required') {
    return { display: copy.values.allWelcomeId, tone: 'positive' };
  }
  return { display: copy.values.askHost, tone: 'caution' };
}

function formatSpaHammam(item: any, copy: StayCompareCopy): CompareFormattedValue {
  const txt = getAmenityText(item);
  const hasSpa = txt.includes('spa');
  const hasHammam = txt.includes('hammam');
  if (hasSpa && hasHammam) return { display: copy.values.spaAndHammam, tone: 'positive' };
  if (hasSpa) return { display: copy.values.spaOnly, tone: 'positive' };
  if (hasHammam) return { display: copy.values.hammamOnly, tone: 'positive' };
  return { display: copy.values.notListed, tone: 'neutral' };
}

function formatNearLandmark(item: any, copy: StayCompareCopy): CompareFormattedValue {
  const beach = item?.nearBeach === true;
  const medina = item?.nearMedina === true;
  if (beach && medina) return { display: copy.values.beachAndMedina, tone: 'positive' };
  if (beach) return { display: copy.values.beach, tone: 'positive' };
  if (medina) return { display: copy.values.medina, tone: 'positive' };
  if (item?.nearBeach === false && item?.nearMedina === false) {
    return { display: copy.values.neitherLandmark, tone: 'neutral' };
  }
  return { display: copy.values.notListed, tone: 'neutral' };
}

function formatLocalizedType(item: any, lang: AppLanguage): string {
  const rawType = String(item?.type || 'hotel').toLowerCase();
  const ui = getPlaceUiCopy(lang);
  return ui.stay.propertyTypes[rawType] || mapPropertyType(rawType);
}

function formatLocalizedCity(item: any, lang: AppLanguage): string {
  const raw = String(item?.city || '');
  const fallback = raw ? raw.charAt(0).toUpperCase() + raw.slice(1).replace(/_/g, ' ') : 'Morocco';
  return localizeCityName(raw, fallback, lang);
}

export const COMPARE_CRITERIA: CompareCriterionDef[] = [
  // ── 6 Default Essential Rows ──
  {
    id: 'price',
    group: 'default',
    isDefault: true,
    numericMode: 'min',
    getNumeric: (item) => {
      const eur = getStayPrice(item);
      const mad = getStayPriceMad(eur, item?.city);
      return mad > 0 ? mad : null;
    },
    format: (item, _lang, copy) => {
      const eur = getStayPrice(item);
      const mad = getStayPriceMad(eur, item?.city);
      if (!mad) return { display: copy.values.notListed, tone: 'neutral' };
      const dual = formatStayDualPrice(eur, mad);
      return {
        display: dual.primaryMad,
        secondary: dual.secondaryEur || undefined,
        tone: 'neutral',
      };
    },
  },
  {
    id: 'rating',
    group: 'default',
    isDefault: true,
    numericMode: 'max',
    getNumeric: (item) => resolveStayCompareRating(item).score,
    format: (item, _lang, copy) => {
      const r = resolveStayCompareRating(item);
      if (!r.score) return { display: copy.values.notListed, tone: 'neutral' };
      const parts: string[] = [];
      if (r.reviewCount) parts.push(copy.reviewsLabel(r.reviewCount));
      else if (r.source) parts.push(r.source);
      return {
        display: `${r.score.toFixed(1)} / 5`,
        secondary: parts.length ? parts.join(' · ') : undefined,
        tone: 'positive',
      };
    },
  },
  {
    id: 'location',
    group: 'default',
    isDefault: true,
    format: (item, lang, copy) => {
      const city = formatLocalizedCity(item, lang);
      const area = String(item?.neighborhood || '').trim();
      if (!area && !city) return { display: copy.values.notListed, tone: 'neutral' };
      return {
        display: area || city,
        secondary: area ? city : undefined,
        tone: 'neutral',
      };
    },
  },
  {
    id: 'type',
    group: 'default',
    isDefault: true,
    format: (item, lang) => ({
      display: formatLocalizedType(item, lang),
      tone: 'neutral',
    }),
  },
  {
    id: 'breakfast',
    group: 'default',
    isDefault: true,
    format: (item, _lang, copy) =>
      formatBooleanField(item?.hasBreakfast, copy, copy.values.yes, copy.values.no, copy.values.notListed),
  },
  {
    id: 'pool',
    group: 'default',
    isDefault: true,
    format: (item, _lang, copy) =>
      formatBooleanField(item?.hasPool, copy, copy.values.yes, copy.values.no, copy.values.notListed),
  },

  // ── 15 Optional Add-On Criteria ──
  {
    id: 'heated_pool',
    group: 'comfort',
    isDefault: false,
    format: (item, _lang, copy) => formatBooleanField(item?.hasHeatedPool, copy),
  },
  {
    id: 'spa_hammam',
    group: 'comfort',
    isDefault: false,
    format: (item, _lang, copy) => formatSpaHammam(item, copy),
  },
  {
    id: 'near_landmark',
    group: 'comfort',
    isDefault: false,
    format: (item, _lang, copy) => formatNearLandmark(item, copy),
  },
  {
    id: 'workspace',
    group: 'comfort',
    isDefault: false,
    format: (item, _lang, copy) => {
      if (item?.hasWorkspace === true) return { display: copy.values.yes, tone: 'positive' };
      if (item?.hasWorkspace === false) return { display: copy.values.no, tone: 'neutral' };
      const features = Array.isArray(item?.roomFeatures) ? item.roomFeatures : [];
      if (features.some((f: any) => /workspace/i.test(String(f)))) {
        return { display: copy.values.yes, tone: 'positive' };
      }
      return { display: copy.values.askHost, tone: 'caution' };
    },
  },
  {
    id: 'pet_friendly',
    group: 'comfort',
    isDefault: false,
    format: (item, _lang, copy) => formatBooleanField(item?.petFriendly, copy),
  },
  {
    id: 'airport_transfer',
    group: 'logistics',
    isDefault: false,
    format: (item, _lang, copy) => formatAirportTransfer(item, copy),
  },
  {
    id: 'couple_policy',
    group: 'logistics',
    isDefault: false,
    format: (item, _lang, copy) => formatCouplePolicy(item, copy),
  },
  {
    id: 'check_times',
    group: 'logistics',
    isDefault: false,
    format: (item, _lang, copy) => formatCheckTimes(item, copy),
  },
  {
    id: 'parking',
    group: 'logistics',
    isDefault: false,
    format: (item, _lang, copy) => formatParking(item, copy),
  },
  {
    id: 'free_cancellation',
    group: 'logistics',
    isDefault: false,
    format: (item, _lang, copy) =>
      formatBooleanField(
        item?.freeCancellation,
        copy,
        copy.values.freeCancel,
        copy.values.nonRefundable,
        copy.values.checkPolicy
      ),
  },
  {
    id: 'reception_24h',
    group: 'logistics',
    isDefault: false,
    format: (item, _lang, copy) => formatBooleanField(item?.has24hReception, copy),
  },
  {
    id: 'serves_alcohol',
    group: 'roomDining',
    isDefault: false,
    format: (item, _lang, copy) => formatBooleanField(item?.servesAlcohol, copy),
  },
  {
    id: 'kids_free',
    group: 'roomDining',
    isDefault: false,
    format: (item, _lang, copy) =>
      formatBooleanField(item?.kidsStayFree, copy, copy.values.yes, copy.values.no, copy.values.askHost),
  },
  {
    id: 'dietary',
    group: 'roomDining',
    isDefault: false,
    format: (item, _lang, copy) => formatDietary(item, copy),
  },
  {
    id: 'room_size',
    group: 'roomDining',
    isDefault: false,
    format: (item, _lang, copy) => formatRoomSize(item, copy),
  },
];

export const COMPARE_CRITERIA_MAP: Record<string, CompareCriterionDef> = Object.fromEntries(
  COMPARE_CRITERIA.map((c) => [c.id, c])
);

/**
 * Returns the indices of filled stays that win a numeric criterion
 * (lowest price or highest rating), only when at least 2 distinct values exist.
 */
export function getBestValueIndices(
  stays: Array<any | null>,
  criterionId: string
): Set<number> {
  const def = COMPARE_CRITERIA_MAP[criterionId];
  const winners = new Set<number>();
  if (!def || !def.numericMode || !def.getNumeric) return winners;

  const entries: Array<{ idx: number; val: number }> = [];
  stays.forEach((s, idx) => {
    if (!s) return;
    const val = def.getNumeric!(s);
    if (val !== null && Number.isFinite(val)) {
      entries.push({ idx, val });
    }
  });
  if (entries.length < 2) return winners;

  const vals = entries.map((e) => e.val);
  const minVal = Math.min(...vals);
  const maxVal = Math.max(...vals);
  if (minVal === maxVal) return winners;

  const target = def.numericMode === 'min' ? minVal : maxVal;
  for (const e of entries) {
    if (e.val === target) winners.add(e.idx);
  }
  return winners;
}

/**
 * Builds the canonical place page path for a stay listing without importing
 * the full listings registry bundle.
 */
export function getStayDetailPath(item: any, sameCityList?: any[]): string {
  const city = String(item?.city || 'marrakech').toLowerCase();
  const targetId = String(item?.id || '');
  const fallbackSlug = slugify(item?.slug || item?.name || item?.title || targetId || 'stay');

  if (Array.isArray(sameCityList) && sameCityList.length > 0 && targetId) {
    const used = new Set<string>();
    for (const s of sameCityList) {
      if (String(s?.city || '').toLowerCase() !== city) continue;
      const base = slugify(s?.slug || s?.name || s?.title || '') || slugify(String(s?.id || 'stay'));
      let slug = base;
      let n = 2;
      while (used.has(slug)) slug = `${base}-${n++}`;
      used.add(slug);
      if (String(s?.id || '') === targetId) {
        return `/place/${city}/sleep/${slug}`;
      }
    }
  }
  return `/place/${city}/sleep/${fallbackSlug}`;
}

/**
 * Resolves a Stay22-compatible Booking.com URL for a raw sleep listing without
 * running the heavy full stayAdapter conversion on every card.
 */
export function getCompareStayBookingUrl(item: any): string {
  const city = String(item?.city || 'Morocco');
  const stubStay = {
    id: String(item?.id || ''),
    name: String(item?.name || item?.title || 'Stay'),
    type: mapPropertyType(item?.type),
    hero_image_url: '',
    location: {
      city: city.charAt(0).toUpperCase() + city.slice(1).replace(/_/g, ' '),
      neighborhood: String(item?.neighborhood || ''),
      exact_address: String(item?.address || ''),
      latitude: Number(item?.coordinates?.lat || 0),
      longitude: Number(item?.coordinates?.lng || 0),
    },
    reviewsData: item?.reviewsData,
    affiliate_links: item?.affiliateLinks,
  } as StayListing;
  return getStayAffiliateBookingUrl(item, stubStay);
}

/** Parses ?stays=id1,id2,id3&rows=opt1,opt2 cleanly with dedupe & 3-stay cap. */
export function parseCompareParams(search: string): {
  stayIds: string[];
  criteriaIds: string[];
} {
  const params = new URLSearchParams(search || '');
  const rawStays = params.get('stays') || '';
  const stayIds = Array.from(
    new Set(
      rawStays
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    )
  ).slice(0, MAX_COMPARE_STAYS);

  const rawRows = params.get('rows') || '';
  const extraRows = Array.from(
    new Set(
      rawRows
        .split(',')
        .map((r) => r.trim())
        .filter((r) => r && OPTIONAL_CRITERIA_IDS.includes(r))
    )
  );

  return {
    stayIds,
    criteriaIds: [...DEFAULT_CRITERIA_IDS, ...extraRows],
  };
}

/** Serializes filled stay IDs and optional rows back to a clean query string. */
export function serializeCompareParams(
  stayIds: Array<string | null | undefined>,
  activeCriteriaIds: string[]
): string {
  const params = new URLSearchParams();
  const cleanIds = Array.from(
    new Set(
      stayIds
        .map((id) => String(id || '').trim())
        .filter(Boolean)
    )
  ).slice(0, MAX_COMPARE_STAYS);
  if (cleanIds.length > 0) {
    params.set('stays', cleanIds.join(','));
  }
  const extraRows = Array.from(
    new Set(activeCriteriaIds.filter((id) => OPTIONAL_CRITERIA_IDS.includes(id)))
  );
  if (extraRows.length > 0) {
    params.set('rows', extraRows.join(','));
  }
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export function getCompareCriteriaLabel(criterionId: string, lang: AppLanguage): string {
  return STAY_COMPARE_I18N[lang].criteria[criterionId] || criterionId;
}

export function getCompareCityDisplay(cityKey: string, lang: AppLanguage): string {
  const fallback = cityKey ? cityKey.charAt(0).toUpperCase() + cityKey.slice(1).replace(/_/g, ' ') : 'Morocco';
  return localizeCityName(cityKey, fallback, lang);
}
