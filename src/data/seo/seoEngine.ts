import type { EatListing, EatMenu, MenuPhoto } from '../../listings/types';
import { getListingRating } from '../../listings/utils';
import { PLACE_SCHEMA_TYPE, type PlaceUrlCategory } from '../../listings/placeConstants';
import { localizePath, type AppLanguage } from '../../utils/localeRouting';
import {
  CATEGORY_LABELS_I18N,
  FINDER_SEO_I18N,
  HOME_SEO_I18N,
  getBrowseSeoI18n,
  type BrowseSegment,
} from './i18nSeo';
import type { SearchIntent } from './searchIntents';
import { getEatPriceMetrics } from '../../utils/eatPrice';
import { getStayPriceMad } from '../../engine/stayAdapter';
import { buildPlaceFaqs } from './faqEngine';
import {
  getLocalizedSectionTitle,
  getDishDisplayName,
  getDishSecondaryText,
  type MenuLanguage,
} from '../menuTranslations';
import { hasPopulatedReviewsData, type PlaceReviewsData } from '../../types/reviews';
import { cityMap } from '../cities';
import { localizeCityName } from '../placeUiI18n';
import { resolveBlogPublicImagePath } from '../blog/imagePaths';
import {
  findCityTransportProfile,
  getMoveAroundFaqs,
  findRouteEntryBySlug,
  buildMoveAroundRouteRichContent,
  type MoveAroundRouteRichContent,
} from '../../move-around';
import { TOOL_DEFINITIONS, TOOLS_HUB_META, getToolBySlug } from '../tools/toolsCatalog';
import { TOOLS_UI_I18N } from '../tools/toolsUiI18n';
import type { ToolSlug } from '../tools/toolsData';

export const SITE_NAME = 'Moroccan Mate';
export const BASE_URL = 'https://www.moroccanmate.com';
export const DEFAULT_OG_IMAGE_PATH = '/assets/home/backgrounds/homepage_default_image.jpg';
export const DEFAULT_OG_IMAGE = `${BASE_URL}${DEFAULT_OG_IMAGE_PATH}`;
export const SITE_LOGO_URL = `${BASE_URL}/logo192.png`;

export function buildOrganizationRef() {
  return {
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: SITE_NAME,
    url: BASE_URL,
    logo: {
      '@type': 'ImageObject',
      url: SITE_LOGO_URL,
      width: 192,
      height: 192,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Morocco',
    },
  };
}

export interface GeoMeta {
  region: string;
  placename: string;
  lat: number;
  lng: number;
}

export function resolveGeoMeta(params?: {
  coords?: { lat?: number; lng?: number; lon?: number } | null;
  cityKey?: string;
  cityName?: string;
  path?: string;
}): GeoMeta {
  const defaultMeta: GeoMeta = {
    region: 'MA',
    placename: 'Morocco',
    lat: 31.7917,
    lng: -7.0926,
  };
  if (!params) return defaultMeta;

  const rawLat = Number(params.coords?.lat);
  const rawLng = Number(params.coords?.lng ?? params.coords?.lon);

  let citySlug = String(params.cityKey || '').trim().toLowerCase();
  if (!citySlug && params.path) {
    const clean = params.path.replace(/^\/(fr|es|de|ar)(?=\/|$)/, '') || '/';
    const parts = clean.split('/').filter(Boolean);
    if (parts[0] === 'move-around') {
      citySlug = parts[1] ? parts[1].toLowerCase() : '';
    } else if ((parts[0] === 'place' || parts[0] === 'things' || parts[0] === 'finder' || parts[0] === 'dishes') && parts[1]) {
      citySlug = parts[1].toLowerCase();
    } else if (parts[1] === 'near-me' && parts[0]) {
      // /:category/near-me without city -> country fallback
    } else if (parts[2] === 'near-me' && parts[1]) {
      citySlug = parts[1].toLowerCase();
    }
  }

  const normalizedName = String(params.cityName || '').trim().toLowerCase();
  const cityEntry =
    (citySlug && cityMap[citySlug]) ||
    (normalizedName && cityMap[normalizedName]) ||
    undefined;

  const placename = cityEntry
    ? `${cityEntry.name}, Morocco`
    : params.cityName && params.cityName.trim().toLowerCase() !== 'morocco'
      ? `${params.cityName}, Morocco`
      : 'Morocco';

  if (Number.isFinite(rawLat) && Number.isFinite(rawLng) && rawLat !== 0 && rawLng !== 0) {
    return {
      region: 'MA',
      placename,
      lat: Number(rawLat.toFixed(4)),
      lng: Number(rawLng.toFixed(4)),
    };
  }

  if (cityEntry) {
    return {
      region: 'MA',
      placename,
      lat: Number(cityEntry.lat.toFixed(4)),
      lng: Number(cityEntry.lon.toFixed(4)),
    };
  }

  return { ...defaultMeta, placename };
}

export interface BreadcrumbItem {
  name: string;
  item: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SeoBundle {
  title: string;
  description: string;
  canonical: string;
  image: string;
  h1: string;
  schemaType?: string;
  schemaData?: Record<string, any>;
  jsonLd: Record<string, any> | null;
  breadcrumbs?: BreadcrumbItem[];
  faq?: FaqItem[];
}

/**
 * Cleanly trims text at a word boundary without cutting mid-word or leaving
 * dangling punctuation/prepositions.
 */
export function smartTrim(text: string, maxLen: number): string {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;

  const sliced = clean.slice(0, maxLen + 1);
  const lastSpace = sliced.lastIndexOf(' ');
  let cut = lastSpace > Math.floor(maxLen * 0.55) ? sliced.slice(0, lastSpace) : clean.slice(0, maxLen);

  // Remove trailing punctuation or dangling connectors (repeat once in case both appear)
  for (let i = 0; i < 2; i += 1) {
    cut = cut.replace(/[\s,;:\-–—/|&+]+$/, '');
    cut = cut.replace(
      /\s+(in|at|on|for|with|and|or|to|of|by|à|en|de|et|ou|y|con|mit|und|في|من|و|على)$/i,
      ''
    );
  }
  return cut.replace(/[\s,;:\-–—/|&+]+$/, '').trim();
}

/**
 * Composes an SEO title within Google's ~60-character SERP display budget.
 * Dynamically omits the "| Moroccan Mate" brand suffix when the core title is
 * already close to 60 characters so Google does not truncate the snippet.
 */
export function composeTitle(coreTitle: string, siteName = SITE_NAME, maxLen = 60): string {
  const clean = String(coreTitle || '').replace(/\s+/g, ' ').trim();
  if (!clean) return siteName;

  const suffix = ` | ${siteName}`;
  const lower = clean.toLowerCase();
  const brandLower = siteName.toLowerCase();

  // If title already includes brand name
  if (lower.includes(brandLower)) {
    if (clean.length <= maxLen) return clean;
    // Strip trailing "| Moroccan Mate" or "— Moroccan Mate" if present and too long
    const stripped = clean
      .replace(new RegExp(`\\s*[|\\-–—]\\s*${siteName}$`, 'i'), '')
      .trim();
    if (stripped && stripped.length < clean.length) {
      return smartTrim(stripped, maxLen);
    }
    return smartTrim(clean, maxLen);
  }

  if (clean.length + suffix.length <= maxLen) {
    return `${clean}${suffix}`;
  }

  return smartTrim(clean, maxLen);
}

/**
 * Formats a meta description cleanly to fit Google's ~130-155 char snippet window
 * without mid-word truncation.
 */
export function smartDescription(text: string, maxLen = 155): string {
  const clean = String(text || '')
    .replace(/\s+/g, ' ')
    .replace(/\.\s*\./g, '.')
    .trim();
  if (!clean) return '';
  if (clean.length <= maxLen) return clean;

  const candidate = clean.slice(0, maxLen);
  // Prefer ending on a clean sentence boundary when we already have a rich snippet
  const lastPeriod = Math.max(candidate.lastIndexOf('. '), candidate.lastIndexOf('! '), candidate.lastIndexOf('؟ '));
  if (lastPeriod >= 122) {
    return candidate.slice(0, lastPeriod + 1).trim();
  }

  // Otherwise prefer ending cleanly on a comma/clause boundary rather than mid-phrase
  const lastComma = Math.max(candidate.lastIndexOf(', '), candidate.lastIndexOf('، '), candidate.lastIndexOf(' — '));
  if (lastComma >= 115) {
    const clause = candidate.slice(0, lastComma).replace(/[\s,;:\-–—/|]+$/, '').trim();
    if (clause) return `${clause}.`;
  }

  const trimmed = smartTrim(clean, maxLen - 1);
  if (/[.!?؟]$/.test(trimmed)) return trimmed;
  return `${trimmed}.`;
}

export function resolveAbsoluteImageUrl(image?: string): string {
  if (!image || image === 'not-available') return DEFAULT_OG_IMAGE;
  if (/(^|\/)(favicon|logo)([-_.\w]*)\.(svg|png|ico|webp|jpg|jpeg)(\?.*)?$/i.test(image)) {
    return DEFAULT_OG_IMAGE;
  }
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  return `${BASE_URL}${image.startsWith('/') ? '' : '/'}${image}`;
}

/** Computes min/max MAD item prices from an EatMenu */
export function computeMenuPriceRange(menu?: EatMenu | null): { min: number; max: number } | null {
  if (!menu || !Array.isArray(menu.sections)) return null;
  let min = Infinity;
  let max = 0;
  for (const sec of menu.sections) {
    if (!Array.isArray(sec.items)) continue;
    for (const item of sec.items) {
      const p = Number(item?.price);
      if (Number.isFinite(p) && p > 0) {
        if (p < min) min = p;
        if (p > max) max = p;
      }
    }
  }
  if (!Number.isFinite(min) || max <= 0) return null;
  return { min: Math.round(min), max: Math.round(max) };
}

const MONTH_NAMES_I18N: Record<AppLanguage, string[]> = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
};

/** Formats real YYYY-MM or YYYY-MM-DD menu/listing timestamps into localized Month Year copy */
export function formatMenuLastUpdated(raw?: string | null, lang: AppLanguage = 'en'): string {
  const s = String(raw || '').trim();
  if (!s) return '';
  const m = s.match(/^(\d{4})-(\d{2})(?:-\d{2})?$/);
  if (m) {
    const year = m[1];
    const monthIdx = Math.max(0, Math.min(11, Number(m[2]) - 1));
    const monthName = MONTH_NAMES_I18N[lang][monthIdx];
    if (lang === 'de') return `${monthName} ${year}`;
    return `${monthName} ${year}`;
  }
  return s;
}

function normalizeHttpUrl(raw?: string | null): string | null {
  const s = String(raw || '').trim();
  if (!s || s === 'not-available') return null;
  if (/^https?:\/\//i.test(s)) return s;
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(s) && !s.includes(' ')) {
    return `https://${s}`;
  }
  return null;
}

function normalizeInstagramUrl(raw?: string | null): string | null {
  const s = String(raw || '').trim();
  if (!s || s === 'not-available') return null;
  if (/^https?:\/\//i.test(s)) return s;
  const handle = s.replace(/^@/, '').replace(/\/+$/, '');
  if (handle && /^[a-zA-Z0-9._]{2,40}$/.test(handle)) {
    return `https://www.instagram.com/${handle}/`;
  }
  return null;
}

function isPhoneLike(raw?: string | null): string | undefined {
  const s = String(raw || '').trim();
  if (!s || s.includes('@') || /http/i.test(s)) return undefined;
  const digits = s.replace(/\D/g, '');
  if (digits.length >= 7 && digits.length <= 16) return s;
  return undefined;
}

function extractSameAsUrls(listing: any): string[] {
  const urls = new Set<string>();
  const web = normalizeHttpUrl(
    listing?.ui?.website || listing?.website || listing?.booking?.website || listing?.contact?.website
  );
  if (web) urls.add(web);
  const ig = normalizeInstagramUrl(
    listing?.ui?.instagram || listing?.instagram || listing?.contact?.instagram
  );
  if (ig) urls.add(ig);
  const fb = normalizeHttpUrl(listing?.ui?.facebook || listing?.facebook || listing?.contact?.facebook);
  if (fb) urls.add(fb);
  return Array.from(urls);
}

function extractTelephone(listing: any): string | undefined {
  const candidates = [
    listing?.ui?.phone,
    listing?.phone,
    listing?.phoneNumber,
    listing?.ui?.phoneNumber,
    listing?.contact?.phone,
    listing?.contact_whatsapp,
    listing?.ui?.reservationContact,
    listing?.reservationContact,
  ];
  for (const c of candidates) {
    const valid = isPhoneLike(c);
    if (valid) return valid;
  }
  return undefined;
}

const WEEK_DAYS_SCHEMA = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

function normalizeDayName(raw: string): string {
  const lower = String(raw || '').trim().toLowerCase();
  const found = WEEK_DAYS_SCHEMA.find(
    (d) => d.toLowerCase() === lower || d.toLowerCase().startsWith(lower.slice(0, 3))
  );
  return found || raw;
}

function parseTimeRange(str: string): { opens: string; closes: string } | null {
  const m = String(str || '').match(/(\d{1,2}[:h]\d{2})\s*[-–—àto]+\s*(\d{1,2}[:h]\d{2})/i);
  if (!m) return null;
  const fmt = (t: string) => t.replace(/h/i, ':').padStart(5, '0');
  return { opens: fmt(m[1]), closes: fmt(m[2]) };
}

function extractOpeningHoursSpecification(listing: any): Record<string, any>[] | undefined {
  const schedule = listing?.ui?.weeklySchedule || listing?.weeklySchedule;
  if (Array.isArray(schedule) && schedule.length > 0) {
    const specs: Record<string, any>[] = [];
    for (const row of schedule) {
      if (!row || row.closed) continue;
      const day = row.day ? normalizeDayName(row.day) : '';
      const range =
        row.open && row.close
          ? { opens: String(row.open), closes: String(row.close) }
          : row.hours
            ? parseTimeRange(row.hours)
            : null;
      if (day && range) {
        specs.push({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: `https://schema.org/${day}`,
          opens: range.opens,
          closes: range.closes,
        });
      }
    }
    if (specs.length > 0) return specs;
  }

  const openTime = listing?.ui?.openTime || listing?.openTime || listing?.hours?.open;
  const closeTime = listing?.ui?.closeTime || listing?.closeTime || listing?.hours?.close;
  if (openTime && closeTime) {
    return [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: WEEK_DAYS_SCHEMA.map((d) => `https://schema.org/${d}`),
        opens: String(openTime),
        closes: String(closeTime),
      },
    ];
  }
  return undefined;
}

function extractMenuPhotos(menu: EatMenu | undefined, placeName: string): MenuPhoto[] {
  if (!menu) return [];
  if (Array.isArray(menu.menuPhotos) && menu.menuPhotos.length > 0) {
    return menu.menuPhotos.filter((p) => Boolean(p?.url));
  }
  if (Array.isArray(menu.scannedMenuPhotos) && menu.scannedMenuPhotos.length > 0) {
    return menu.scannedMenuPhotos.filter(Boolean).map((url, idx) => ({
      url,
      pageNumber: idx + 1,
      title: `${placeName} Menu Page ${idx + 1}`,
      alt: `${placeName} menu photo page ${idx + 1}`,
      caption: `${placeName} printed menu page ${idx + 1}`,
    }));
  }
  return [];
}

function buildMenuAssociatedMediaSchema(photos: MenuPhoto[], placeName: string) {
  return photos.map((p, idx) => {
    const absUrl = resolveAbsoluteImageUrl(p.url);
    return {
      '@type': 'ImageObject',
      contentUrl: absUrl,
      url: absUrl,
      name: p.title || `${placeName} Menu Page ${p.pageNumber || idx + 1}`,
      description: p.alt,
      caption: p.caption || p.alt,
      encodingFormat: 'image/jpeg',
      ...(p.width ? { width: p.width } : {}),
      ...(p.height ? { height: p.height } : {}),
    };
  });
}

function buildMenuSectionsSchema(menu: EatMenu | undefined, lang: AppLanguage) {
  if (!menu?.sections || !Array.isArray(menu.sections)) return [];
  const menuLang: MenuLanguage = lang;
  return menu.sections.map((sec) => ({
    '@type': 'MenuSection',
    name: getLocalizedSectionTitle(sec, menuLang),
    hasMenuItem: (sec.items || []).map((item) => {
      const displayName = getDishDisplayName(item, menuLang);
      const secText = getDishSecondaryText(item, menuLang);
      return {
        '@type': 'MenuItem',
        name: displayName,
        ...(secText ? { description: secText } : {}),
        offers: {
          '@type': 'Offer',
          price: item.price,
          priceCurrency: 'MAD',
        },
      };
    }),
  }));
}

/** Extracts the PlaceReviewsData object from any listing shape */
export function extractListingReviewsData(listing: any): PlaceReviewsData | undefined {
  const candidates = [
    listing?.reviewsData,
    listing?.ui?.reviewsData,
    listing?.data?.reviewsData,
    !Array.isArray(listing?.reviews) ? listing?.reviews : undefined,
  ];
  for (const candidate of candidates) {
    if (candidate && typeof candidate === 'object') {
      return candidate as PlaceReviewsData;
    }
  }
  return undefined;
}

/** True only when the listing actually has populated reviews/sources */
export function hasListingReviews(listing: any): boolean {
  const data = extractListingReviewsData(listing);
  return hasPopulatedReviewsData(data);
}

/** True only when the listing actually has structured menu items or menu photos */
export function hasListingMenu(listing: any): boolean {
  const menu: EatMenu | undefined = listing?.ui?.menu || listing?.menu;
  if (!menu) return false;
  const hasSections =
    Array.isArray(menu.sections) &&
    menu.sections.some((sec) => Array.isArray(sec?.items) && sec.items.length > 0);
  const hasPhotos =
    (Array.isArray(menu.menuPhotos) && menu.menuPhotos.some((p) => Boolean(p?.url))) ||
    (Array.isArray(menu.scannedMenuPhotos) && menu.scannedMenuPhotos.some(Boolean));
  return hasSections || hasPhotos;
}

/** True only when the listing has a substantial standalone /menu page (>= 3 dishes or menu photos) */
export function hasSubstantialListingMenu(listing: any): boolean {
  if (listing?.ui?.disableStandaloneMenu || listing?.disableStandaloneMenu) return false;
  const menu: EatMenu | undefined = listing?.ui?.menu || listing?.menu;
  if (!menu) return false;
  const totalDishCount = Array.isArray(menu.sections)
    ? menu.sections.reduce(
        (sum, sec) => sum + (Array.isArray(sec?.items) ? sec.items.length : 0),
        0
      )
    : 0;
  const hasPhotos =
    (Array.isArray(menu.menuPhotos) && menu.menuPhotos.some((p) => Boolean(p?.url))) ||
    (Array.isArray(menu.scannedMenuPhotos) && menu.scannedMenuPhotos.some(Boolean));
  return totalDishCount >= 3 || hasPhotos;
}

/** Builds up to 5 Schema.org Review objects from real populated listing reviews */
export function extractReviewSchemaEntries(listing: any, limit = 5): Record<string, any>[] {
  const reviewsData = extractListingReviewsData(listing);
  const rawReviews = Array.isArray(reviewsData?.reviews) ? reviewsData.reviews : [];
  if (rawReviews.length === 0) return [];

  return rawReviews
    .filter((r) => Boolean(r?.text && String(r.text).trim().length >= 20))
    .slice(0, limit)
    .map((r) => {
      const ratingNum = typeof r.rating === 'number' && r.rating > 0 ? r.rating : undefined;
      return {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: String(r.author || 'Traveler').trim(),
        },
        reviewBody: smartTrim(String(r.text), 400),
        ...(r.postedDate ? { datePublished: String(r.postedDate) } : {}),
        ...(ratingNum
          ? {
              reviewRating: {
                '@type': 'Rating',
                ratingValue: ratingNum,
                bestRating: 5,
                worstRating: 1,
              },
            }
          : {}),
        ...(r.source
          ? {
              publisher: {
                '@type': 'Organization',
                name: String(r.source),
              },
            }
          : {}),
      };
    });
}

function pickBestTitle(candidates: string[], fallback: string): string {
  for (const c of candidates) {
    if (c && c.length <= 60) return c;
  }
  return fallback;
}

function buildConditionalPlaceTitle(params: {
  name: string;
  cityLabel: string;
  shortCat: string;
  inWord: string;
  category: PlaceUrlCategory;
  lang: AppLanguage;
  hasMenu: boolean;
  hasReviews: boolean;
}): string {
  const { name, cityLabel, shortCat, inWord, category, lang, hasMenu, hasReviews } = params;
  const baseTitle = `${name} — ${shortCat} ${inWord} ${cityLabel}`;
  const nameHasCity = name.toLowerCase().includes(cityLabel.toLowerCase());
  const nameWithCity = nameHasCity ? name : `${name} ${cityLabel}`;
  const nameDashCity = nameHasCity ? name : `${name} — ${cityLabel}`;

  const localized: Record<AppLanguage, () => string[]> = {
    en: () => {
      if (category === 'food') {
        if (hasMenu && hasReviews) {
          return [
            `${nameWithCity}: Menu, Prices & Reviews`,
            `${nameDashCity} Menu & Reviews`,
            `${name}: Menu & Reviews`,
          ];
        }
        if (hasMenu) {
          return [
            `${nameWithCity}: Menu & Prices`,
            `${nameDashCity} Menu`,
            `${name}: Menu`,
          ];
        }
        if (hasReviews) {
          return [
            `${nameWithCity}: Prices & Reviews`,
            `${nameDashCity} Reviews`,
            `${name}: Reviews`,
          ];
        }
        return [];
      }
      if (hasReviews) {
        if (category === 'sleep') {
          return [
            `${nameWithCity}: Prices, Rooms & Review`,
            `${nameWithCity}: Prices & Reviews`,
            `${nameDashCity}: Prices & Reviews`,
            `${name}: Prices & Reviews`,
          ];
        }
        return [
          `${nameWithCity}: Guide & Reviews`,
          `${nameDashCity} Reviews`,
          `${name}: Reviews`,
        ];
      }
      if (category === 'sleep') {
        return [
          `${nameWithCity}: Prices, Rooms & Guide`,
          `${nameWithCity}: Prices & Rooms`,
          `${nameDashCity}: Stays Guide`,
        ];
      }
      return [];
    },
    fr: () => {
      if (category === 'food') {
        if (hasMenu && hasReviews) {
          return [
            `${nameWithCity} : Carte, Prix & Avis`,
            `${nameDashCity} Carte & Avis`,
            `${name} : Carte & Avis`,
          ];
        }
        if (hasMenu) {
          return [
            `${nameWithCity} : Carte & Prix`,
            `${nameDashCity} Carte`,
            `${name} : Carte`,
          ];
        }
        if (hasReviews) {
          return [
            `${nameWithCity} : Prix & Avis`,
            `${nameDashCity} Avis`,
            `${name} : Avis`,
          ];
        }
        return [];
      }
      if (hasReviews) {
        return [
          `${nameWithCity} : Tarifs & Avis`,
          `${nameDashCity} Avis`,
          `${name} : Avis`,
        ];
      }
      return [];
    },
    es: () => {
      if (category === 'food') {
        if (hasMenu && hasReviews) {
          return [
            `${nameWithCity}: Carta, Precios y Reseñas`,
            `${nameDashCity} Carta y Reseñas`,
            `${name}: Carta y Reseñas`,
          ];
        }
        if (hasMenu) {
          return [
            `${nameWithCity}: Carta y Precios`,
            `${nameDashCity} Carta`,
            `${name}: Carta`,
          ];
        }
        if (hasReviews) {
          return [
            `${nameWithCity}: Precios y Reseñas`,
            `${nameDashCity} Reseñas`,
            `${name}: Reseñas`,
          ];
        }
        return [];
      }
      if (hasReviews) {
        return [
          `${nameWithCity}: Precios y Reseñas`,
          `${nameDashCity} Reseñas`,
          `${name}: Reseñas`,
        ];
      }
      return [];
    },
    de: () => {
      if (category === 'food') {
        if (hasMenu && hasReviews) {
          return [
            `${nameWithCity}: Speisekarte & Bewertungen`,
            `${nameDashCity} Menü & Bewertungen`,
            `${name}: Menü & Bewertungen`,
          ];
        }
        if (hasMenu) {
          return [
            `${nameWithCity}: Speisekarte & Preise`,
            `${nameDashCity} Speisekarte`,
            `${name}: Speisekarte`,
          ];
        }
        if (hasReviews) {
          return [
            `${nameWithCity}: Preise & Bewertungen`,
            `${nameDashCity} Bewertungen`,
            `${name}: Bewertungen`,
          ];
        }
        return [];
      }
      if (hasReviews) {
        return [
          `${nameWithCity}: Preise & Bewertungen`,
          `${nameDashCity} Bewertungen`,
          `${name}: Bewertungen`,
        ];
      }
      return [];
    },
    ar: () => {
      if (category === 'food') {
        if (hasMenu && hasReviews) {
          return [
            `${nameWithCity}: المنيو، الأسعار والتقييمات`,
            `${nameDashCity} منيو وتقييمات`,
            `${name}: منيو وتقييمات`,
          ];
        }
        if (hasMenu) {
          return [
            `${nameWithCity}: المنيو والأسعار`,
            `${nameDashCity} المنيو`,
            `${name}: المنيو`,
          ];
        }
        if (hasReviews) {
          return [
            `${nameWithCity}: الأسعار والتقييمات`,
            `${nameDashCity} التقييمات`,
            `${name}: التقييمات`,
          ];
        }
        return [];
      }
      if (hasReviews) {
        return [
          `${nameWithCity}: الأسعار والتقييمات`,
          `${nameDashCity} التقييمات`,
          `${name}: التقييمات`,
        ];
      }
      return [];
    },
  };

  const candidates = localized[lang]();
  if (candidates.length === 0) return baseTitle;
  return pickBestTitle(candidates, baseTitle);
}

function buildConditionalThingsTitle(params: {
  name: string;
  cityLabel: string;
  lang: AppLanguage;
  hasReviews: boolean;
  defaultTitle: string;
}): string {
  const { name, cityLabel, lang, hasReviews, defaultTitle } = params;
  if (!hasReviews) return defaultTitle;

  const localized: Record<AppLanguage, string[]> = {
    en: [
      `${name} ${cityLabel}: Guide & Reviews`,
      `${name} — ${cityLabel} Reviews`,
      `${name}: Reviews`,
    ],
    fr: [
      `${name} (${cityLabel}) : Avis & Prix`,
      `${name} (${cityLabel}) : Avis`,
      `${name} : Avis`,
    ],
    es: [
      `${name} (${cityLabel}): Precios y Reseñas`,
      `${name} (${cityLabel}): Reseñas`,
      `${name}: Reseñas`,
    ],
    de: [
      `${name} (${cityLabel}): Preise & Bewertungen`,
      `${name} (${cityLabel}): Bewertungen`,
      `${name}: Bewertungen`,
    ],
    ar: [
      `${name} (${cityLabel}): الأسعار والتقييمات`,
      `${name} (${cityLabel}): التقييمات`,
      `${name}: التقييمات`,
    ],
  };

  return pickBestTitle(localized[lang], defaultTitle);
}

// ---------------------------------------------------------------------------
// Localized copy dictionaries for Place, Menu, Things-to-Do, Near Me
// ---------------------------------------------------------------------------

const PLACE_CATEGORY_SHORT: Record<AppLanguage, Record<PlaceUrlCategory, string>> = {
  en: { food: 'Dining', sleep: 'Stays', shopping: 'Shopping' },
  fr: { food: 'Restaurant', sleep: 'Hébergement', shopping: 'Boutique' },
  es: { food: 'Restaurante', sleep: 'Alojamiento', shopping: 'Tienda' },
  de: { food: 'Restaurant', sleep: 'Unterkunft', shopping: 'Geschäft' },
  ar: { food: 'مطعم', sleep: 'إقامة', shopping: 'تسوق' },
};

const PLACE_COPY: Record<
  AppLanguage,
  {
    home: string;
    dining: string;
    menuWord: string;
    inWord: string;
    fromNight: (p: number) => string;
    avgPerson: (p: number) => string;
    verifiedIn: (cat: string, loc: string) => string;
    exploreCta: (opts: { category: PlaceUrlCategory; hasMenu: boolean; hasReviews: boolean }) => string;
    ownerFaqQ: (name: string) => string;
  }
> = {
  en: {
    home: 'Home',
    dining: 'Dining',
    menuWord: 'Menu',
    inWord: 'in',
    fromNight: (p) => `From ${p} MAD/night`,
    avgPerson: (p) => `Avg ${p} MAD/person`,
    verifiedIn: (cat, loc) => `${cat} in ${loc}`,
    exploreCta: ({ category, hasMenu, hasReviews }) => {
      if (category === 'food') {
        if (hasMenu && hasReviews) return 'See menu, reviews & local tips.';
        if (hasMenu) return 'See menu, MAD prices & local tips.';
        if (hasReviews) return 'See prices, reviews & local tips.';
        return 'See MAD prices, hours & local tips.';
      }
      if (category === 'sleep') {
        return hasReviews
          ? 'Check rooms, amenities & honest reviews.'
          : 'Check rooms, amenities & MAD rates.';
      }
      return hasReviews
        ? 'Browse crafts, prices, reviews & directions.'
        : 'Browse crafts, prices & directions.';
    },
    ownerFaqQ: (name) => `What kind of property is ${name}?`,
  },
  fr: {
    home: 'Accueil',
    dining: 'Restaurants',
    menuWord: 'Carte',
    inWord: 'à',
    fromNight: (p) => `Dès ${p} MAD/nuit`,
    avgPerson: (p) => `Env. ${p} MAD/pers.`,
    verifiedIn: (cat, loc) => `${cat} à ${loc}`,
    exploreCta: ({ category, hasMenu, hasReviews }) => {
      if (category === 'food') {
        if (hasMenu && hasReviews) return 'Consultez la carte, tarifs en MAD, avis vérifiés et conseils locaux sur Moroccan Mate.';
        if (hasMenu) return 'Consultez la carte, tarifs en MAD, horaires et conseils locaux sur Moroccan Mate.';
        if (hasReviews) return 'Consultez tarifs en MAD, avis vérifiés et conseils locaux sur Moroccan Mate.';
        return 'Consultez tarifs en MAD, horaires et conseils locaux sur Moroccan Mate.';
      }
      if (category === 'sleep') {
        return hasReviews
          ? 'Découvrez chambres, équipements, tarifs en MAD et avis vérifiés sur Moroccan Mate.'
          : 'Découvrez chambres, équipements, tarifs en MAD et conseils sur Moroccan Mate.';
      }
      return hasReviews
        ? 'Explorez artisanat, prix en MAD, avis vérifiés et accès sur Moroccan Mate.'
        : 'Explorez artisanat, prix justes en MAD, horaires et accès sur Moroccan Mate.';
    },
    ownerFaqQ: (name) => `Quel type d’établissement est ${name} ?`,
  },
  es: {
    home: 'Inicio',
    dining: 'Restaurantes',
    menuWord: 'Carta',
    inWord: 'en',
    fromNight: (p) => `Desde ${p} MAD/noche`,
    avgPerson: (p) => `Media ${p} MAD/pers.`,
    verifiedIn: (cat, loc) => `${cat} en ${loc}`,
    exploreCta: ({ category, hasMenu, hasReviews }) => {
      if (category === 'food') {
        if (hasMenu && hasReviews) return 'Consulta la carta, precios en MAD, reseñas verificadas y consejos en Moroccan Mate.';
        if (hasMenu) return 'Consulta la carta, precios en MAD, horarios y consejos en Moroccan Mate.';
        if (hasReviews) return 'Consulta precios en MAD, reseñas verificadas y consejos en Moroccan Mate.';
        return 'Consulta precios en MAD, horarios y consejos en Moroccan Mate.';
      }
      if (category === 'sleep') {
        return hasReviews
          ? 'Descubre habitaciones, servicios, tarifas en MAD y reseñas en Moroccan Mate.'
          : 'Descubre habitaciones, servicios, tarifas en MAD y consejos en Moroccan Mate.';
      }
      return hasReviews
        ? 'Explora artesanía, precios en MAD, reseñas y ubicación en Moroccan Mate.'
        : 'Explora artesanía, precios en MAD, horarios y ubicación en Moroccan Mate.';
    },
    ownerFaqQ: (name) => `¿Qué tipo de alojamiento es ${name}?`,
  },
  de: {
    home: 'Startseite',
    dining: 'Restaurants',
    menuWord: 'Speisekarte',
    inWord: 'in',
    fromNight: (p) => `Ab ${p} MAD/Nacht`,
    avgPerson: (p) => `Ca. ${p} MAD/Pers.`,
    verifiedIn: (cat, loc) => `${cat} in ${loc}`,
    exploreCta: ({ category, hasMenu, hasReviews }) => {
      if (category === 'food') {
        if (hasMenu && hasReviews) return 'Speisekarte, MAD-Preise, geprüfte Bewertungen & Geheimtipps auf Moroccan Mate.';
        if (hasMenu) return 'Speisekarte, MAD-Preise, Öffnungszeiten & Geheimtipps auf Moroccan Mate.';
        if (hasReviews) return 'MAD-Preise, geprüfte Bewertungen & Geheimtipps auf Moroccan Mate.';
        return 'MAD-Preise, Öffnungszeiten & Geheimtipps auf Moroccan Mate.';
      }
      if (category === 'sleep') {
        return hasReviews
          ? 'Zimmer, Ausstattung, MAD-Preise & geprüfte Bewertungen auf Moroccan Mate.'
          : 'Zimmer, Ausstattung, MAD-Preise & Tipps auf Moroccan Mate.';
      }
      return hasReviews
        ? 'Handwerk, faire MAD-Preise, Bewertungen & Route auf Moroccan Mate.'
        : 'Handwerk, faire MAD-Preise, Öffnungszeiten & Route auf Moroccan Mate.';
    },
    ownerFaqQ: (name) => `Was für eine Unterkunft ist ${name}?`,
  },
  ar: {
    home: 'الرئيسية',
    dining: 'المطاعم',
    menuWord: 'القائمة',
    inWord: 'في',
    fromNight: (p) => `ابتداءً من ${p} درهم/ليلة`,
    avgPerson: (p) => `متوسط ${p} درهم/شخص`,
    verifiedIn: (cat, loc) => `${cat} في ${loc}`,
    exploreCta: ({ category, hasMenu, hasReviews }) => {
      if (category === 'food') {
        if (hasMenu && hasReviews) return 'تصفح قائمة الطعام والأسعار بالدرهم، التقييمات الموثوقة ونصائح المحليين على Moroccan Mate.';
        if (hasMenu) return 'تصفح قائمة الطعام والأسعار بالدرهم، أوقات العمل ونصائح المحليين على Moroccan Mate.';
        if (hasReviews) return 'شاهد الأسعار بالدرهم، التقييمات الموثوقة ونصائح المحليين على Moroccan Mate.';
        return 'شاهد الأسعار بالدرهم، أوقات العمل ونصائح المحليين على Moroccan Mate.';
      }
      if (category === 'sleep') {
        return hasReviews
          ? 'شاهد الغرف، المرافق، الأسعار بالدرهم والتقييمات الموثوقة على Moroccan Mate.'
          : 'شاهد الغرف، المرافق، الأسعار بالدرهم ونصائح المحليين على Moroccan Mate.';
      }
      return hasReviews
        ? 'اكتشف الحرف التقليدية، الأسعار بالدرهم، التقييمات والاتجاهات على Moroccan Mate.'
        : 'اكتشف الحرف التقليدية، الأسعار بالدرهم، أوقات العمل والاتجاهات على Moroccan Mate.';
    },
    ownerFaqQ: (name) => `ما طبيعة الإقامة في ${name}؟`,
  },
};

const MENU_COPY: Record<
  AppLanguage,
  {
    title: (name: string, city: string) => string;
    h1: (name: string) => string;
    desc: (p: {
      name: string;
      loc: string;
      cuisine: string;
      priceText: string;
      dishes: string[];
    }) => string;
    faqPriceQ: (name: string, city: string) => string;
    faqPriceA: (name: string, min: number, max: number) => string;
    faqAlcoholQ: (name: string) => string;
    faqAlcoholYes: (name: string) => string;
    faqAlcoholNo: (name: string) => string;
  }
> = {
  en: {
    title: (name, city) => (city ? `${name} ${city}: Menu & Prices` : `${name}: Menu & Prices`),
    h1: (name) => `${name} Menu`,
    desc: ({ name, loc, cuisine, priceText, dishes }) => {
      const dishPart = dishes.length > 0 ? ` Try ${dishes.join(', ')}.` : '';
      return `${name} menu in ${loc}${priceText ? ` (${priceText})` : ''}. ${cuisine} cuisine.${dishPart} View prices & hours.`;
    },
    faqPriceQ: (name, city) => `What are the average prices at ${name} in ${city}?`,
    faqPriceA: (name, min, max) =>
      `Dishes at ${name} typically range from ${min} to ${max} MAD across starters, mains, and house specialties.`,
    faqAlcoholQ: (name) => `Does ${name} serve alcohol?`,
    faqAlcoholYes: (name) => `${name} serves wine, beer, and cocktails alongside its dining menu.`,
    faqAlcoholNo: (name) => `${name} is a strictly alcohol-free (dry) dining venue.`,
  },
  fr: {
    title: (name, city) => (city ? `${name} ${city} : Carte & Prix` : `${name} : Carte & Prix`),
    h1: (name) => `Carte de ${name}`,
    desc: ({ name, loc, cuisine, priceText, dishes }) => {
      const dishPart = dishes.length > 0 ? ` Plats : ${dishes.join(', ')}.` : '';
      return `Carte ${name}, ${loc}${priceText ? ` (${priceText})` : ''}. Cuisine ${cuisine}.${dishPart} Prix et horaires.`;
    },
    faqPriceQ: (name, city) => `Quels sont les prix moyens chez ${name} à ${city} ?`,
    faqPriceA: (name, min, max) =>
      `Les plats chez ${name} varient généralement entre ${min} et ${max} MAD selon les entrées, plats et spécialités.`,
    faqAlcoholQ: (name) => `${name} sert-il de l'alcool ?`,
    faqAlcoholYes: (name) => `${name} propose vins, bières et boissons avec sa carte de restauration.`,
    faqAlcoholNo: (name) => `${name} est un établissement sans alcool.`,
  },
  es: {
    title: (name, city) => (city ? `${name} ${city}: Carta y Precios` : `${name}: Carta y Precios`),
    h1: (name) => `Carta de ${name}`,
    desc: ({ name, loc, cuisine, priceText, dishes }) => {
      const dishPart = dishes.length > 0 ? ` Platos: ${dishes.join(', ')}.` : '';
      return `Carta ${name}, ${loc}${priceText ? ` (${priceText})` : ''}. Cocina ${cuisine}.${dishPart} Ver precios y horario.`;
    },
    faqPriceQ: (name, city) => `¿Cuáles son los precios medios en ${name} en ${city}?`,
    faqPriceA: (name, min, max) =>
      `Los platos en ${name} oscilan normalmente entre ${min} y ${max} MAD entre entrantes, principales y especialidades.`,
    faqAlcoholQ: (name) => `¿Sirve alcohol ${name}?`,
    faqAlcoholYes: (name) => `${name} sirve vinos, cervezas y cócteles junto con su carta.`,
    faqAlcoholNo: (name) => `${name} es un restaurante estrictamente sin alcohol.`,
  },
  de: {
    title: (name, city) => (city ? `${name} ${city}: Speisekarte & Preise` : `${name}: Speisekarte & Preise`),
    h1: (name) => `${name} Speisekarte`,
    desc: ({ name, loc, cuisine, priceText, dishes }) => {
      const dishPart = dishes.length > 0 ? ` Tipps: ${dishes.join(', ')}.` : '';
      return `Menü ${name}, ${loc}${priceText ? ` (${priceText})` : ''}. ${cuisine}.${dishPart} Preise & Zeiten ansehen.`;
    },
    faqPriceQ: (name, city) => `Wie sind die Preise im ${name} in ${city}?`,
    faqPriceA: (name, min, max) =>
      `Die Gerichte im ${name} kosten je nach Vorspeise, Hauptgericht und Spezialität meist zwischen ${min} und ${max} MAD.`,
    faqAlcoholQ: (name) => `Wird im ${name} Alkohol ausgeschenkt?`,
    faqAlcoholYes: (name) => `${name} bietet Weine, Biere und Drinks zur Speisekarte an.`,
    faqAlcoholNo: (name) => `${name} ist ein strikt alkoholfreies Restaurant.`,
  },
  ar: {
    title: (name, city) => (city ? `منيو وأسعار ${name} ${city}` : `منيو وأسعار ${name}`),
    h1: (name) => `قائمة طعام ${name}`,
    desc: ({ name, loc, cuisine, priceText, dishes }) => {
      const dishPart = dishes.length > 0 ? ` أطباق: ${dishes.join('، ')}.` : '';
      return `منيو ${name} في ${loc}${priceText ? ` (${priceText})` : ''}. مطبخ ${cuisine}.${dishPart} الأسعار والمواعيد.`;
    },
    faqPriceQ: (name, city) => `ما هي متوسط الأسعار في ${name} في ${city}؟`,
    faqPriceA: (name, min, max) =>
      `تتراوح أسعار الأطباق في ${name} عادةً بين ${min} و ${max} درهم مغربي حسب المقبلات والأطباق الرئيسية.`,
    faqAlcoholQ: (name) => `هل يقدم ${name} المشروبات الكحولية؟`,
    faqAlcoholYes: (name) => `يقدم ${name} مشروبات متنوعة إلى جانب قائمة الطعام.`,
    faqAlcoholNo: (name) => `${name} مطعم خالٍ تماماً من المشروبات الكحولية.`,
  },
};

const THINGS_COPY: Record<
  AppLanguage,
  {
    thingsIn: (c: string) => string;
    title: (name: string, city: string) => string;
    free: string;
    minutesUnit: string;
    cta: (hasReviews: boolean) => string;
  }
> = {
  en: {
    thingsIn: (c) => `Things to Do in ${c}`,
    title: (name, city) => {
      const withGuide = `${name} — ${city} Guide`;
      return withGuide.length + 16 <= 60 ? withGuide : `${name} — ${city}`;
    },
    free: 'Free Entry',
    minutesUnit: 'min',
    cta: (hasReviews: boolean) =>
      hasReviews
        ? 'Check hours, tips, prices & reviews on Moroccan Mate.'
        : 'Check hours, tips & prices on Moroccan Mate.',
  },
  fr: {
    thingsIn: (c) => `Choses à Faire à ${c}`,
    title: (name, city) => {
      const withSuffix = `${name} (${city}) : Prix & Infos`;
      return withSuffix.length <= 60 ? withSuffix : `${name} (${city})`;
    },
    free: 'Entrée gratuite',
    minutesUnit: 'min',
    cta: (hasReviews: boolean) =>
      hasReviews
        ? 'Horaires, tarifs en MAD, conseils pratiques et avis vérifiés sur Moroccan Mate.'
        : 'Horaires, tarifs en MAD et conseils pratiques sur Moroccan Mate.',
  },
  es: {
    thingsIn: (c) => `Qué Hacer en ${c}`,
    title: (name, city) => {
      const withSuffix = `${name} (${city}): Guía y Precios`;
      return withSuffix.length <= 60 ? withSuffix : `${name} (${city})`;
    },
    free: 'Entrada gratis',
    minutesUnit: 'min',
    cta: (hasReviews: boolean) =>
      hasReviews
        ? 'Horarios, precios en MAD, consejos prácticos y reseñas en Moroccan Mate.'
        : 'Horarios, precios en MAD y consejos prácticos en Moroccan Mate.',
  },
  de: {
    thingsIn: (c) => `Aktivitäten in ${c}`,
    title: (name, city) => {
      const withSuffix = `${name} (${city}): Tipps & Preise`;
      return withSuffix.length <= 60 ? withSuffix : `${name} (${city})`;
    },
    free: 'Eintritt frei',
    minutesUnit: 'Min.',
    cta: (hasReviews: boolean) =>
      hasReviews
        ? 'Öffnungszeiten, MAD-Preise, Insidertipps & Bewertungen auf Moroccan Mate.'
        : 'Öffnungszeiten, MAD-Preise & Insidertipps auf Moroccan Mate.',
  },
  ar: {
    thingsIn: (c) => `أنشطة في ${c}`,
    title: (name, city) => {
      const withSuffix = `${name} (${city}): دليل وأسعار`;
      return withSuffix.length <= 60 ? withSuffix : `${name} (${city})`;
    },
    free: 'دخول مجاني',
    minutesUnit: 'دقيقة',
    cta: (hasReviews: boolean) =>
      hasReviews
        ? 'اكتشف أوقات العمل، الأسعار بالدرهم، نصائح المحليين والتقييمات على Moroccan Mate.'
        : 'اكتشف أوقات العمل، الأسعار بالدرهم ونصائح المحليين على Moroccan Mate.',
  },
};

const INTENT_DESC_SUFFIX: Record<AppLanguage, string> = {
  en: 'Compare verified ratings, MAD prices, and local tips on Moroccan Mate.',
  fr: 'Comparez avis vérifiés, tarifs en MAD et conseils locaux sur Moroccan Mate.',
  es: 'Compara reseñas verificadas, precios en MAD y consejos locales en Moroccan Mate.',
  de: 'Vergleiche geprüfte Bewertungen, MAD-Preise und Insidertipps auf Moroccan Mate.',
  ar: 'قارن التقييمات الموثوقة والأسعار بالدرهم ونصائح المحليين عبر Moroccan Mate.',
};

// ---------------------------------------------------------------------------
// Public SEO Builders (shared by React views & Node build scripts)
// ---------------------------------------------------------------------------

export function buildHomeSeo(lang: AppLanguage): SeoBundle {
  const home = HOME_SEO_I18N[lang];
  const canonical = '/';
  const localized = localizePath(canonical, lang);
  const fullUrl = `${BASE_URL}${localized === '/' ? '' : localized}`;
  const title = composeTitle(home.title, SITE_NAME, 60);
  const description = smartDescription(home.description, 155);
  const publisher = buildOrganizationRef();

  const canonicalUrl = fullUrl || BASE_URL;
  const searchTargetBase = localized === '/' ? `${BASE_URL}/` : canonicalUrl;
  const potentialAction = {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${searchTargetBase}?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  };

  return {
    title,
    description,
    canonical,
    image: DEFAULT_OG_IMAGE,
    h1: home.h1,
    schemaType: 'WebSite',
    schemaData: {
      '@id': `${BASE_URL}/#website`,
      name: SITE_NAME,
      alternateName: ['MoroccanMate'],
      inLanguage: lang,
      publisher,
      potentialAction,
      about: {
        '@type': 'Country',
        name: 'Morocco',
      },
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      name: SITE_NAME,
      alternateName: ['MoroccanMate'],
      url: canonicalUrl,
      inLanguage: lang,
      description,
      publisher,
      potentialAction,
      about: {
        '@type': 'Country',
        name: 'Morocco',
      },
    },
  };
}

export function buildFinderHubSeo(lang: AppLanguage): SeoBundle {
  const finder = FINDER_SEO_I18N[lang];
  const canonical = '/finder';
  const title = composeTitle(finder.title, SITE_NAME, 60);
  const description = smartDescription(finder.description, 155);
  const publisher = buildOrganizationRef();
  return {
    title,
    description,
    canonical,
    image: DEFAULT_OG_IMAGE,
    h1: finder.h1,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title,
      description,
      url: `${BASE_URL}${localizePath(canonical, lang)}`,
      inLanguage: lang,
      publisher,
    },
  };
}

export function buildBrowseSeo(params: {
  cityLabel: string;
  cityKey: string;
  segment: BrowseSegment;
  lang: AppLanguage;
  matchedPlaces?: Array<{ name: string; url: string }>;
}): SeoBundle {
  const { cityLabel: rawCityLabel, cityKey, segment, lang, matchedPlaces = [] } = params;
  const cityLabel = localizeCityName(cityKey, rawCityLabel, lang);
  const browse = getBrowseSeoI18n(cityLabel, segment, lang);
  const canonical = `/finder/${cityKey}/${segment}`;
  const title = composeTitle(browse.title, SITE_NAME, 60);
  const description = smartDescription(browse.description, 155);
  const pageUrl = `${BASE_URL}${localizePath(canonical, lang)}`;

  const itemListElements = matchedPlaces.slice(0, 12).map((p, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: p.name,
    url: `${BASE_URL}${p.url}`,
  }));

  const cityGeo = resolveGeoMeta({ cityKey, cityName: rawCityLabel });
  const publisher = buildOrganizationRef();
  const mainEntity =
    itemListElements.length > 0
      ? {
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: matchedPlaces.length,
            itemListElement: itemListElements,
          },
        }
      : {};

  const schemaData: Record<string, any> = {
    name: browse.h1,
    inLanguage: lang,
    publisher,
    about: {
      '@type': 'City',
      name: cityLabel,
      addressCountry: 'MA',
      geo: {
        '@type': 'GeoCoordinates',
        latitude: cityGeo.lat,
        longitude: cityGeo.lng,
      },
    },
    ...mainEntity,
  };

  const jsonLd: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    description,
    url: pageUrl,
    ...schemaData,
  };

  const homeLabel =
    lang === 'fr' ? 'Accueil' : lang === 'es' ? 'Inicio' : lang === 'de' ? 'Startseite' : lang === 'ar' ? 'الرئيسية' : 'Home';
  const breadcrumbs: BreadcrumbItem[] = [
    { name: homeLabel, item: '/' },
    { name: browse.h1, item: canonical },
  ];

  return {
    title,
    description,
    canonical,
    image: DEFAULT_OG_IMAGE,
    h1: browse.h1,
    schemaType: 'CollectionPage',
    schemaData,
    jsonLd,
    breadcrumbs,
  };
}

export function buildSearchIntentSeo(params: {
  intent: SearchIntent;
  cityLabel: string;
  cityKey: string;
  category: string;
  lang: AppLanguage;
  matchedPlaces?: Array<{ name: string; url: string }>;
}): SeoBundle {
  const { intent, cityLabel: rawCityLabel, cityKey, category, lang, matchedPlaces = [] } = params;
  const cityLabel = localizeCityName(cityKey, rawCityLabel, lang);
  const canonical = `/finder/${cityKey}/${category}/${intent.slug}`;
  const rawTitle = intent.seoTitle(cityLabel);
  const title = composeTitle(rawTitle, SITE_NAME, 60);

  let rawDesc = String(intent.seoDescription(cityLabel) || '').trim();
  if (rawDesc.length < 115) {
    rawDesc = `${rawDesc.replace(/\.+$/, '')}. ${INTENT_DESC_SUFFIX[lang]}`;
  }
  const description = smartDescription(rawDesc, 155);
  const h1 = intent.headerTitle(cityLabel);
  const pageUrl = `${BASE_URL}${localizePath(canonical, lang)}`;

  const itemListElements = matchedPlaces.slice(0, 12).map((p, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: p.name,
    url: `${BASE_URL}${p.url}`,
  }));

  const cityGeo = resolveGeoMeta({ cityKey, cityName: rawCityLabel });
  const publisher = buildOrganizationRef();
  const mainEntity =
    itemListElements.length > 0
      ? {
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: matchedPlaces.length,
            itemListElement: itemListElements,
          },
        }
      : {};

  const schemaData: Record<string, any> = {
    name: h1,
    inLanguage: lang,
    publisher,
    about: {
      '@type': 'City',
      name: cityLabel,
      addressCountry: 'MA',
      geo: {
        '@type': 'GeoCoordinates',
        latitude: cityGeo.lat,
        longitude: cityGeo.lng,
      },
    },
    ...mainEntity,
  };

  const jsonLd: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    description,
    url: pageUrl,
    ...schemaData,
  };

  const normSegment: BrowseSegment =
    category === 'food' || category === 'eat'
      ? 'food'
      : category === 'shopping' || category === 'shop'
        ? 'shopping'
        : category === 'things-to-do' || category === 'things'
          ? 'things-to-do'
          : 'sleep';
  const browse = getBrowseSeoI18n(cityLabel, normSegment, lang);
  const homeLabel =
    lang === 'fr' ? 'Accueil' : lang === 'es' ? 'Inicio' : lang === 'de' ? 'Startseite' : lang === 'ar' ? 'الرئيسية' : 'Home';
  const breadcrumbs: BreadcrumbItem[] = [
    { name: homeLabel, item: '/' },
    { name: browse.h1, item: `/finder/${cityKey}/${normSegment}` },
    { name: h1, item: canonical },
  ];

  return {
    title,
    description,
    canonical,
    image: DEFAULT_OG_IMAGE,
    h1,
    schemaType: 'CollectionPage',
    schemaData,
    jsonLd,
    breadcrumbs,
  };
}

export function buildPlaceSeo(params: {
  listing: any;
  category: PlaceUrlCategory;
  cityKey: string;
  cityLabel: string;
  slug: string;
  lang: AppLanguage;
  ownerAnswer?: string;
}): SeoBundle {
  const { listing, category, cityKey, cityLabel: rawCityLabel, slug, lang, ownerAnswer } = params;
  const cityLabel = localizeCityName(cityKey, rawCityLabel, lang);
  const copy = PLACE_COPY[lang];
  const rawName = String(listing?.ui?.name || listing?.name || listing?.title || 'Place');
  const name = rawName.replace(/\s*\(unverified\)\s*$/i, '').trim() || rawName;
  const shortCat = PLACE_CATEGORY_SHORT[lang][category];
  const fullCatLabel = CATEGORY_LABELS_I18N[lang][category];
  const neighborhood = listing?.ui?.neighborhood || listing?.neighborhood;
  const isSleep = category === 'sleep';
  const isEat = category === 'food';
  const isShopping = category === 'shopping';

  const eatMetrics = isEat ? getEatPriceMetrics(listing) : null;
  const price = isSleep
    ? getStayPriceMad(listing, cityKey)
    : isEat
      ? (eatMetrics?.avgPersonMad ?? 0)
      : Number(listing?.pricePerPerson ?? listing?.filter?.pricePerPerson ?? 0);

  const rating = getListingRating(listing);
  const rawDesc = String(listing?.ui?.description || listing?.description || listing?.short_description || '');
  const hasMenu = (isEat || isSleep) && hasListingMenu(listing);
  const hasSubstantialMenu = (isEat || isSleep) && hasSubstantialListingMenu(listing);
  const hasReviews = hasListingReviews(listing);
  const reviewSchemas = hasReviews ? extractReviewSchemaEntries(listing, 5) : [];

  // Conditional SERP title (<= 60 chars): NEVER add "Menu" or "Reviews" unless actually populated
  const customSeoTitle =
    lang === 'en'
      ? typeof listing?.ui?.seoTitle === 'string'
        ? listing.ui.seoTitle.trim()
        : typeof listing?.seoTitle === 'string'
          ? listing.seoTitle.trim()
          : ''
      : '';
  const coreTitle =
    customSeoTitle ||
    buildConditionalPlaceTitle({
      name,
      cityLabel,
      shortCat,
      inWord: copy.inWord,
      category,
      lang,
      hasMenu,
      hasReviews,
    });
  const title = composeTitle(coreTitle, SITE_NAME, 60);

  // Description: pack concrete SERP hooks (rating, realistic MAD price, location, summary/CTA)
  const factParts: string[] = [];
  if (rating && rating.averageRating > 0) {
    factParts.push(`★ ${rating.averageRating.toFixed(1)}`);
  }
  if (isSleep && price > 0) {
    factParts.push(copy.fromNight(price));
  } else if (isEat && eatMetrics) {
    if (eatMetrics.perPersonRangeText) {
      factParts.push(
        lang === 'en'
          ? `${eatMetrics.perPersonRangeText}/person`
          : copy.avgPerson(eatMetrics.avgPersonMad)
      );
    } else if (eatMetrics.avgPersonMad > 0) {
      factParts.push(copy.avgPerson(eatMetrics.avgPersonMad));
    }
  }
  const locText = neighborhood && neighborhood.toLowerCase() !== cityLabel.toLowerCase()
    ? `${neighborhood}, ${cityLabel}`
    : cityLabel;

  const ctaLine = copy.exploreCta({ category, hasMenu, hasReviews });
  const isLocalizedDesc = lang === 'en' || listing?._localizedLang === lang;
  let composedDesc = '';
  if (isLocalizedDesc && rawDesc) {
    const prefix =
      lang === 'en'
        ? (factParts.length > 0 ? `${factParts.join(' · ')} in ${locText}. ` : `${locText}. `)
        : (factParts.length > 0 ? `${name} · ${factParts.join(' · ')} (${locText}). ` : `${name} (${locText}). `);
    composedDesc = `${prefix}${rawDesc}`;
    if (composedDesc.length < 115) {
      composedDesc = `${composedDesc.replace(/\.+$/, '')}. ${ctaLine}`;
    }
  } else {
    const lead = `${name} (${copy.verifiedIn(shortCat, locText)})`;
    const metrics = factParts.length > 0 ? ` · ${factParts.join(' · ')}.` : '.';
    composedDesc = `${lead}${metrics} ${ctaLine}`;
  }
  const description = smartDescription(composedDesc, 155);

  const canonical = `/place/${cityKey}/${category}/${slug}`;
  const localizedCanonicalUrl = `${BASE_URL}${localizePath(canonical, lang)}`;
  const eatMenu: EatMenu | undefined = isEat || isSleep ? (listing?.ui?.menu || listing?.menu) : undefined;
  const eatMenuPhotos = isEat || isSleep ? extractMenuPhotos(eatMenu, name) : [];
  const rawImage =
    listing?.ui?.nonCopyrightImage ||
    listing?.nonCopyrightImage ||
    (Array.isArray(listing?.images) && listing.images[0]) ||
    eatMenuPhotos[0]?.url ||
    undefined;
  const image = resolveAbsoluteImageUrl(rawImage);
  const schemaImages =
    eatMenuPhotos.length > 0
      ? Array.from(new Set([image, ...eatMenuPhotos.map((p) => resolveAbsoluteImageUrl(p.url))]))
      : image;

  const addressText =
    listing?.ui?.exactAddressAndCoordinates?.address ||
    listing?.ui?.address ||
    listing?.address ||
    `${neighborhood || cityLabel}, Morocco`;
  const coords =
    listing?.ui?.exactAddressAndCoordinates?.coordinates ||
    listing?.ui?.coordinates ||
    listing?.coordinates;
  const telephone = extractTelephone(listing);
  const sameAs = extractSameAsUrls(listing);
  const openingHoursSpecification = extractOpeningHoursSpecification(listing);
  const eatMenuSections = isEat || isSleep ? buildMenuSectionsSchema(eatMenu, lang) : [];
  const eatMenuMediaSchema = isEat || isSleep ? buildMenuAssociatedMediaSchema(eatMenuPhotos, name) : [];

  const postalCodeMatch = addressText ? String(addressText).match(/\b(\d{5})\b/) : null;
  const postalCode = postalCodeMatch ? postalCodeMatch[1] : undefined;

  const schemaData: Record<string, any> = {
    name,
    description,
    url: localizedCanonicalUrl,
    image: schemaImages,
    inLanguage: lang,
    ...(telephone ? { telephone } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(openingHoursSpecification ? { openingHoursSpecification } : {}),
    address: {
      '@type': 'PostalAddress',
      ...(addressText ? { streetAddress: addressText } : {}),
      addressLocality: cityLabel,
      ...(postalCode ? { postalCode } : {}),
      addressCountry: 'MA',
    },
    ...(coords?.lat && coords?.lng
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: coords.lat,
            longitude: coords.lng,
          },
        }
      : {}),
    ...(rating && rating.averageRating > 0 && rating.totalReviews > 0 && reviewSchemas.length > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: rating.averageRating,
            reviewCount: rating.totalReviews,
          },
        }
      : {}),
    ...(reviewSchemas.length > 0 ? { review: reviewSchemas } : {}),
    ...(isSleep && price > 0
      ? {
          priceRange: `${price} MAD`,
          offers: {
            '@type': 'Offer',
            price,
            priceCurrency: 'MAD',
            availability: 'https://schema.org/InStock',
          },
          ...(Array.isArray(listing?.amenities) && listing.amenities.length > 0
            ? {
                amenityFeature: listing.amenities.slice(0, 10).map((a: string) => ({
                  '@type': 'LocationFeatureSpecification',
                  name: a,
                  value: true,
                })),
              }
            : {}),
          ...(hasMenu
            ? {
                hasMenu: {
                  '@type': 'Menu',
                  name: `${name} ${copy.menuWord}`,
                  ...(hasSubstantialMenu
                    ? { url: `${BASE_URL}${localizePath(`${canonical}/menu`, lang)}` }
                    : {}),
                  inLanguage: lang,
                  ...(eatMenuSections.length > 0 ? { hasMenuSection: eatMenuSections } : {}),
                  ...(eatMenuMediaSchema.length > 0 ? { associatedMedia: eatMenuMediaSchema } : {}),
                },
              }
            : {}),
        }
      : {}),
    ...(isEat
      ? {
          ...(eatMetrics?.perPersonRangeText
            ? { priceRange: eatMetrics.perPersonRangeText }
            : price > 0
              ? { priceRange: `${price} MAD` }
              : {}),
          ...((listing?.foodStyles || listing?.quiz?.foodStyles || listing?.cuisineTags)
            ? { servesCuisine: listing.foodStyles || listing.quiz?.foodStyles || listing.cuisineTags }
            : {}),
          ...((listing?.ui?.reservationMethod || listing?.reservationMethod)?.length > 0
            ? { acceptsReservations: true }
            : {}),
          ...(hasMenu
            ? {
                hasMenu: {
                  '@type': 'Menu',
                  name: `${name} ${copy.menuWord}`,
                  ...(hasSubstantialMenu
                    ? { url: `${BASE_URL}${localizePath(`${canonical}/menu`, lang)}` }
                    : {}),
                  inLanguage: lang,
                  ...(eatMenuSections.length > 0 ? { hasMenuSection: eatMenuSections } : {}),
                  ...(eatMenuMediaSchema.length > 0 ? { associatedMedia: eatMenuMediaSchema } : {}),
                },
              }
            : {}),
        }
      : {}),
    ...(isShopping
      ? {
          currenciesAccepted: listing?.shipping?.international ? 'MAD, EUR, USD' : 'MAD',
          ...(Array.isArray(listing?.paymentMethods) && listing.paymentMethods.length > 0
            ? {
                paymentAccepted: listing.paymentMethods
                  .map((m: string) =>
                    String(m)
                      .replace(/_/g, ' ')
                      .replace(/\b\w/g, (c) => c.toUpperCase())
                  )
                  .join(', '),
              }
            : { paymentAccepted: 'Cash' }),
          ...(listing?.priceLevel
            ? {
                priceRange:
                  listing.priceLevel === 'budget'
                    ? '$'
                    : listing.priceLevel === 'mid-range'
                      ? '$$'
                      : listing.priceLevel === 'premium'
                        ? '$$$'
                        : '$$$$',
              }
            : {}),
        }
      : {}),
  };

  const resolvedSchemaType = (() => {
    if (!isSleep) return PLACE_SCHEMA_TYPE[category];
    const stayType = String(listing?.type || '').toLowerCase();
    if (stayType === 'hostel') return 'Hostel';
    if (stayType === 'riad' || stayType === 'dar' || stayType === 'guesthouse') return 'BedAndBreakfast';
    if (stayType === 'desert-camp' || stayType === 'camp') return 'Campground';
    if (stayType === 'apartment' || stayType === 'villa' || stayType === 'lodge' || stayType === 'kasbah') {
      return 'LodgingBusiness';
    }
    return 'Hotel';
  })();

  const jsonLd: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': resolvedSchemaType,
    ...schemaData,
  };

  const breadcrumbs: BreadcrumbItem[] = [
    { name: copy.home, item: '/' },
    { name: `${fullCatLabel} · ${cityLabel}`, item: `/finder/${cityKey}/${category}` },
    { name, item: canonical },
  ];

  const computedFaqs = buildPlaceFaqs({
    listing,
    category,
    cityLabel,
    lang,
    ownerAnswer,
  });
  const faq: FaqItem[] | undefined = computedFaqs.length > 0 ? computedFaqs : undefined;

  return {
    title,
    description,
    canonical,
    image,
    h1: name,
    schemaType: resolvedSchemaType,
    schemaData,
    jsonLd,
    breadcrumbs,
    faq,
  };
}

export function buildMenuSeo(params: {
  listing: EatListing | any;
  category?: 'food' | 'sleep';
  cityKey: string;
  cityLabel: string;
  slug: string;
  lang: AppLanguage;
}): SeoBundle & { placeProfileUrl: string; priceRangeText: string } {
  const { listing, category = 'food', cityKey, cityLabel: rawCityLabel, slug, lang } = params;
  const cityLabel = localizeCityName(cityKey, rawCityLabel, lang);
  const isSleepMenu = category === 'sleep';
  const copy = MENU_COPY[lang];
  const pCopy = PLACE_COPY[lang];

  const rawName = String(listing.ui?.name || listing.name || (isSleepMenu ? 'Hotel' : 'Restaurant'));
  const name = rawName.replace(/\s*\(unverified\)\s*$/i, '').trim() || rawName;
  const neighborhood = listing.ui?.neighborhood || listing.neighborhood || '';
  const loc = neighborhood && neighborhood.toLowerCase() !== cityLabel.toLowerCase()
    ? `${neighborhood}, ${cityLabel}`
    : cityLabel;

  const menu = listing.ui?.menu || listing.menu;
  const bestDishesRaw: string[] = listing.ui?.bestDishes || listing.bestDishes || [];
  // Keep 1-2 clean dishes so full menu highlight fits within 155-char description across all languages
  const dishes = bestDishesRaw
    .map((d) => String(d || '').replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .slice(0, 2);
  const defaultCuisine = isSleepMenu
    ? lang === 'fr'
      ? 'Marocaine & Internationale'
      : lang === 'es'
        ? 'Marroquí e Internacional'
        : lang === 'de'
          ? 'Marokkanisch & International'
          : lang === 'ar'
            ? 'مغربي وعالمي'
            : 'Moroccan & International'
    : lang === 'fr'
      ? 'Marocaine'
      : lang === 'es'
        ? 'Marroquí'
        : lang === 'de'
          ? 'Marokkanisch'
          : lang === 'ar'
            ? 'مغربي'
            : 'Moroccan';
  const primaryCuisine =
    listing.foodStyles?.[0] || listing.quiz?.foodStyles?.[0] || defaultCuisine;
  const avgPrice = Number(listing.filter?.pricePerPerson ?? listing.pricePerPerson ?? 20);
  const computedRange = computeMenuPriceRange(menu);
  const minPrice = computedRange?.min ?? (isSleepMenu ? 0 : Math.round(avgPrice * 6));
  const maxPrice = computedRange?.max ?? (isSleepMenu ? 0 : Math.round(avgPrice * 14));
  const fallbackIncludedText =
    lang === 'fr'
      ? 'Inclus / À la carte'
      : lang === 'es'
        ? 'Incluido / A la carta'
        : lang === 'de'
          ? 'Inklusive / À la carte'
          : lang === 'ar'
            ? 'مشمول / حسب الطلب'
            : 'Included / À la carte';
  const priceRangeText = minPrice > 0 && maxPrice > 0 ? `${minPrice}–${maxPrice} MAD` : fallbackIncludedText;

  const nameHasCity = name.toLowerCase().includes(cityLabel.toLowerCase());
  const customMenuTitle =
    lang === 'en' && typeof listing?.ui?.menuSeoTitle === 'string'
      ? listing.ui.menuSeoTitle.trim()
      : '';
  const defaultMenuTitle = nameHasCity
    ? copy.title(name, '').replace(/\s*[—–\-]\s*$/, '').trim()
    : copy.title(name, cityLabel);
  const title = composeTitle(customMenuTitle || defaultMenuTitle, SITE_NAME, 60);
  const description = smartDescription(
    copy.desc({
      name,
      loc,
      cuisine: primaryCuisine,
      priceText: minPrice > 0 ? priceRangeText : '',
      dishes,
    }),
    155
  );

  const canonical = `/place/${cityKey}/${category}/${slug}/menu`;
  const placeProfileUrl = `/place/${cityKey}/${category}/${slug}`;
  const localizedCanonicalUrl = `${BASE_URL}${localizePath(canonical, lang)}`;

  const menuPhotos = extractMenuPhotos(menu, name);
  const rawImage =
    listing.ui?.nonCopyrightImage ||
    listing.nonCopyrightImage ||
    (Array.isArray(listing.images) && listing.images[0]) ||
    menuPhotos[0]?.url ||
    undefined;
  const image = resolveAbsoluteImageUrl(rawImage);
  const schemaImages =
    menuPhotos.length > 0
      ? Array.from(new Set([image, ...menuPhotos.map((p) => resolveAbsoluteImageUrl(p.url))]))
      : image;

  const servesAlcohol = Boolean(
    listing.filter?.servesAlcohol ||
      listing.servesAlcohol ||
      listing.hasBar ||
      listing.filter?.alcoholPolicy === 'serves-alcohol' ||
      listing.alcoholPolicy === 'serves-alcohol'
  );

  const fallbackSleepMenuAnswer =
    lang === 'fr'
      ? `${name} propose une restauration sur place et des formules bar (tout compris ou à la carte selon le séjour).`
      : lang === 'es'
        ? `${name} ofrece restaurante y bar en el alojamiento (todo incluido o a la carta según la estancia).`
        : lang === 'de'
          ? `${name} bietet hauseigene Restaurants und Bars (All-Inclusive oder À la carte je nach Buchung).`
          : lang === 'ar'
            ? `يوفر ${name} مطاعم وخدمات ضيافة في الموقع (إقامة شاملة أو حسب الطلب وفق الباقة).`
            : `${name} offers on-site restaurant and bar dining (all-inclusive or à la carte depending on package).`;

  const faq: FaqItem[] = [
    {
      question: copy.faqPriceQ(name, cityLabel),
      answer:
        minPrice > 0 && maxPrice > 0
          ? copy.faqPriceA(name, minPrice, maxPrice)
          : fallbackSleepMenuAnswer,
    },
    {
      question: copy.faqAlcoholQ(name),
      answer: servesAlcohol ? copy.faqAlcoholYes(name) : copy.faqAlcoholNo(name),
    },
  ];

  const menuSectionsForSchema = buildMenuSectionsSchema(menu, lang);
  const menuMediaSchema = buildMenuAssociatedMediaSchema(menuPhotos, name);

  const coords =
    listing.ui?.exactAddressAndCoordinates?.lat && listing.ui?.exactAddressAndCoordinates?.lng
      ? listing.ui.exactAddressAndCoordinates
      : listing.ui?.coordinates || (listing as any).coordinates;
  const addressText =
    listing.ui?.exactAddressAndCoordinates?.address || listing.ui?.address || listing.address || `${loc}, Morocco`;
  const menuPostalCodeMatch = addressText ? String(addressText).match(/\b(\d{5})\b/) : null;
  const menuPostalCode = menuPostalCodeMatch ? menuPostalCodeMatch[1] : undefined;
  const telephone = extractTelephone(listing);
  const sameAs = extractSameAsUrls(listing);
  const openingHoursSpecification = extractOpeningHoursSpecification(listing);

  const schemaData: Record<string, any> = {
    name,
    url: localizedCanonicalUrl,
    image: schemaImages,
    inLanguage: lang,
    ...(telephone ? { telephone } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(openingHoursSpecification ? { openingHoursSpecification } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: addressText,
      addressLocality: cityLabel,
      ...(menuPostalCode ? { postalCode: menuPostalCode } : {}),
      addressCountry: 'MA',
    },
    ...(coords?.lat && coords?.lng
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: coords.lat,
            longitude: coords.lng,
          },
        }
      : {}),
    ...(isSleepMenu ? {} : { servesCuisine: listing.foodStyles || listing.quiz?.foodStyles || [primaryCuisine] }),
    ...(!isSleepMenu && (listing?.ui?.reservationMethod || listing?.reservationMethod)?.length > 0
      ? { acceptsReservations: true }
      : {}),
    priceRange: priceRangeText,
    hasMenu: {
      '@type': 'Menu',
      name: copy.h1(name),
      url: localizedCanonicalUrl,
      inLanguage: lang,
      ...(menuSectionsForSchema.length > 0 ? { hasMenuSection: menuSectionsForSchema } : {}),
      ...(menuMediaSchema.length > 0 ? { associatedMedia: menuMediaSchema } : {}),
    },
  };

  const schemaType = isSleepMenu ? 'Hotel' : 'Restaurant';
  const jsonLd: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': schemaType,
    ...schemaData,
  };

  const breadcrumbs: BreadcrumbItem[] = [
    { name: pCopy.home, item: '/' },
    { name: cityLabel, item: `/finder/${cityKey}` },
    { name: isSleepMenu ? CATEGORY_LABELS_I18N[lang].sleep : pCopy.dining, item: `/finder/${cityKey}/${category}` },
    { name, item: placeProfileUrl },
    { name: pCopy.menuWord, item: canonical },
  ];

  return {
    title,
    description,
    canonical,
    placeProfileUrl,
    priceRangeText,
    image,
    h1: copy.h1(name),
    schemaType,
    schemaData,
    jsonLd,
    breadcrumbs,
    faq,
  };
}

export function buildThingsSeo(params: {
  activity: any;
  cityKey: string;
  cityLabel: string;
  lang: AppLanguage;
}): SeoBundle {
  const { activity, cityKey, cityLabel: rawCityLabel, lang } = params;
  const cityLabel = localizeCityName(cityKey, rawCityLabel, lang);
  const copy = THINGS_COPY[lang];
  const pCopy = PLACE_COPY[lang];
  const name = activity?.name || 'Experience';
  const slug = activity?.slug || activity?.id || '';
  const canonical = `/things/${cityKey}/${slug}`;
  const localizedUrl = `${BASE_URL}${localizePath(canonical, lang)}`;

  const hasReviews = hasListingReviews(activity);
  const reviewSchemas = hasReviews ? extractReviewSchemaEntries(activity, 5) : [];

  const coreTitle = buildConditionalThingsTitle({
    name,
    cityLabel,
    lang,
    hasReviews,
    defaultTitle: copy.title(name, cityLabel),
  });
  const title = composeTitle(coreTitle, SITE_NAME, 60);

  const price = Number(activity?.pricing?.price ?? activity?.price ?? 0);
  const durationMin = Number(activity?.duration_minutes ?? activity?.durationMinutes ?? 0);
  const actType = activity?.activity_type || activity?.category || '';
  const rawDesc = String(activity?.short_description || activity?.description || '');

  const metaBits: string[] = [];
  if (actType) metaBits.push(actType);
  if (durationMin > 0) {
    metaBits.push(durationMin >= 60 ? `${Math.round((durationMin / 60) * 10) / 10}h` : `${durationMin} ${copy.minutesUnit}`);
  }
  if (price > 0) metaBits.push(`${price} MAD`);
  else if (activity?.pricing?.pricing_type === 'free') metaBits.push(copy.free);

  const ctaLine = copy.cta(hasReviews);
  let rawComposed = '';
  if (lang === 'en' && rawDesc) {
    const prefix = metaBits.length > 0 ? `${metaBits.join(' · ')} in ${cityLabel}. ` : `${cityLabel}. `;
    rawComposed = `${prefix}${rawDesc}`;
    if (rawComposed.length < 115) {
      rawComposed = `${rawComposed.replace(/\.+$/, '')}. ${ctaLine}`;
    }
  } else {
    const prefix = metaBits.length > 0 ? `${name} (${cityLabel}) · ${metaBits.join(' · ')}. ` : `${name} (${cityLabel}). `;
    rawComposed = `${prefix}${ctaLine}`;
  }
  const description = smartDescription(rawComposed, 155);

  const hero = activity?.media?.find((m: any) => m.media_type === 'hero') || activity?.media?.[0];
  const rawImage = hero?.file_url || hero?.url || activity?.nonCopyrightImage || activity?.images?.[0];
  const image = resolveAbsoluteImageUrl(rawImage);

  const coords = activity?.coordinates || (activity?.latitude && activity?.longitude
    ? { lat: activity.latitude, lng: activity.longitude }
    : undefined);
  const ratingVal = Number(activity?.google_rating ?? activity?.googleRating ?? 0);
  const reviewCount = Number(activity?.review_count ?? activity?.googleReviewCount ?? activity?.reviewCount ?? 0);

  const telephone = extractTelephone(activity);
  const sameAs = extractSameAsUrls(activity);

  const activityAddress = activity?.address ? String(activity.address) : '';
  const activityPostalMatch = activityAddress ? activityAddress.match(/\b(\d{5})\b/) : null;
  const activityPostalCode = activityPostalMatch ? activityPostalMatch[1] : undefined;

  const schemaData: Record<string, any> = {
    name,
    description,
    url: localizedUrl,
    image,
    inLanguage: lang,
    ...(telephone ? { telephone } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    address: {
      '@type': 'PostalAddress',
      ...(activityAddress ? { streetAddress: activityAddress } : {}),
      addressLocality: cityLabel,
      ...(activityPostalCode ? { postalCode: activityPostalCode } : {}),
      addressCountry: 'MA',
    },
    ...(coords?.lat && coords?.lng
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: coords.lat,
            longitude: coords.lng,
          },
        }
      : {}),
    ...(price > 0
      ? {
          offers: {
            '@type': 'Offer',
            price,
            priceCurrency: 'MAD',
            availability: 'https://schema.org/InStock',
          },
        }
      : {}),
    ...(ratingVal > 0 && reviewCount > 0 && reviewSchemas.length > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: ratingVal,
            reviewCount,
          },
        }
      : {}),
    ...(reviewSchemas.length > 0 ? { review: reviewSchemas } : {}),
  };

  const jsonLd: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    ...schemaData,
  };

  const breadcrumbs: BreadcrumbItem[] = [
    { name: pCopy.home, item: '/' },
    { name: copy.thingsIn(cityLabel), item: `/finder/${cityKey}/things-to-do` },
    { name, item: canonical },
  ];

  const computedFaqs = buildPlaceFaqs({
    listing: activity,
    category: 'things-to-do',
    cityLabel,
    lang,
  });

  return {
    title,
    description,
    canonical,
    image,
    h1: name,
    schemaType: 'TouristAttraction',
    schemaData,
    jsonLd,
    breadcrumbs,
    ...(computedFaqs.length > 0 ? { faq: computedFaqs } : {}),
  };
}

export function buildNearMeSeo(params: {
  categorySegment: string;
  categoryTitle: string;
  cityKey: string;
  cityLabel: string;
  spotCount: number;
  lang: AppLanguage;
}): { title: string; description: string; canonical: string } {
  const { categorySegment, categoryTitle, cityKey, cityLabel, spotCount, lang } = params;
  const canonical = `/${categorySegment}/${cityKey}/near-me`;

  const templates: Record<AppLanguage, { title: string; desc: string }> = {
    en: {
      title: `${categoryTitle} Near You in ${cityLabel}`,
      desc: `Find ${spotCount > 0 ? `${spotCount} ` : ''}verified ${categoryTitle.toLowerCase()} near your location in ${cityLabel}, Morocco—live hours, ratings, and walking directions.`,
    },
    fr: {
      title: `${categoryTitle} près de vous à ${cityLabel}`,
      desc: `Trouvez ${spotCount > 0 ? `${spotCount} ` : ''}adresses vérifiées (${categoryTitle.toLowerCase()}) près de vous à ${cityLabel}, Maroc : horaires, avis et itinéraire.`,
    },
    es: {
      title: `${categoryTitle} cerca de ti en ${cityLabel}`,
      desc: `Encuentra ${spotCount > 0 ? `${spotCount} ` : ''}sitios verificados (${categoryTitle.toLowerCase()}) cerca de ti en ${cityLabel}, Marruecos: horarios, reseñas y mapa.`,
    },
    de: {
      title: `${categoryTitle} in deiner Nähe in ${cityLabel}`,
      desc: `Finde ${spotCount > 0 ? `${spotCount} ` : ''}geprüfte Orte (${categoryTitle}) in deiner Nähe in ${cityLabel}, Marokko – Öffnungszeiten, Bewertungen & Route.`,
    },
    ar: {
      title: `${categoryTitle} بالقرب منك في ${cityLabel}`,
      desc: `اكتشف ${spotCount > 0 ? `${spotCount} ` : ''}أماكن موثوقة (${categoryTitle}) بالقرب من موقعك في ${cityLabel}، المغرب مع أوقات العمل والتقييمات والاتجاهات.`,
    },
  };

  const t = templates[lang];
  return {
    title: composeTitle(t.title, SITE_NAME, 60),
    description: smartDescription(t.desc, 155),
    canonical,
  };
}

export function buildBlogIndexSeo(
  lang: AppLanguage,
  articles?: Array<{ title: string; url: string }>
): SeoBundle {
  const copy: Record<AppLanguage, { title: string; desc: string; h1: string; home: string; blog: string }> = {
    en: {
      title: 'Moroccan Mate Blog — Morocco Travel Guides & Tips',
      desc: 'Local travel guides, food essays, riad comparisons, and craft tips across Morocco—linked directly to verified local places.',
      h1: 'Moroccan Mate Blog',
      home: 'Home',
      blog: 'Blog',
    },
    fr: {
      title: 'Blog Moroccan Mate — Guides de Voyage au Maroc',
      desc: 'Guides locaux, gastronomie, choix de riads et artisanat au Maroc reliés aux adresses vérifiées.',
      h1: 'Blog Moroccan Mate',
      home: 'Accueil',
      blog: 'Blog',
    },
    es: {
      title: 'Blog de Moroccan Mate — Guías de Viaje en Marruecos',
      desc: 'Guías locales, gastronomía, riads y artesanía en Marruecos conectados a lugares verificados.',
      h1: 'Blog de Moroccan Mate',
      home: 'Inicio',
      blog: 'Blog',
    },
    de: {
      title: 'Moroccan Mate Blog — Marokko Reise-Guides & Tipps',
      desc: 'Lokale Reise-Guides, Kulinarik, Riad-Tipps und Handwerk aus Marokko – direkt verknüpft mit geprüften Orten.',
      h1: 'Moroccan Mate Blog',
      home: 'Startseite',
      blog: 'Blog',
    },
    ar: {
      title: 'مدونة Moroccan Mate — أدلة السفر في المغرب',
      desc: 'أدلة سفر محلية، مقالات مطبخ، ونصائح اختيار الرياضات والحرف في المغرب مرتبطة بأماكن موثوقة.',
      h1: 'مدونة Moroccan Mate',
      home: 'الرئيسية',
      blog: 'المدونة',
    },
  };

  const c = copy[lang];
  const canonical = '/blog';
  const fullUrl = `${BASE_URL}${localizePath(canonical, lang)}`;
  const image = `${BASE_URL}/images/blog/marrakech-courtyard.webp`;

  const mainEntity =
    articles && articles.length > 0
      ? {
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: articles.length,
            itemListElement: articles.slice(0, 30).map((a, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: a.title,
              url: a.url.startsWith('http') ? a.url : `${BASE_URL}${a.url}`,
            })),
          },
        }
      : {};

  const schemaData: Record<string, any> = {
    name: c.h1,
    inLanguage: lang,
    publisher: buildOrganizationRef(),
    ...mainEntity,
  };

  return {
    title: composeTitle(c.title, SITE_NAME, 60),
    description: smartDescription(c.desc, 155),
    canonical,
    image,
    h1: c.h1,
    schemaType: 'CollectionPage',
    schemaData,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      ...schemaData,
      description: smartDescription(c.desc, 155),
      url: fullUrl,
    },
    breadcrumbs: [
      { name: c.home, item: '/' },
      { name: c.blog, item: canonical },
    ],
  };
}

export function buildBlogArticleSeo(params: {
  slug: string;
  heroImageKey: string;
  publishedAt: string;
  seoTitle: string;
  seoDescription: string;
  title: string;
  authorName: string;
  lang: AppLanguage;
  keywords?: string[];
  aboutCity?: string;
  mentions?: Array<{ name: string; url?: string; type?: string }>;
  faqs?: FaqItem[];
}): SeoBundle {
  const {
    slug,
    heroImageKey,
    publishedAt,
    seoTitle,
    seoDescription,
    title,
    authorName,
    lang,
    keywords,
    aboutCity,
    mentions,
    faqs,
  } = params;
  const canonical = `/blog/${slug}`;
  const fullUrl = `${BASE_URL}${localizePath(canonical, lang)}`;
  const image = `${BASE_URL}${resolveBlogPublicImagePath(heroImageKey)}`;
  const description = smartDescription(seoDescription, 155);
  const publisher = buildOrganizationRef();

  const navLabels: Record<AppLanguage, { home: string; blog: string }> = {
    en: { home: 'Home', blog: 'Blog' },
    fr: { home: 'Accueil', blog: 'Blog' },
    es: { home: 'Inicio', blog: 'Blog' },
    de: { home: 'Startseite', blog: 'Blog' },
    ar: { home: 'الرئيسية', blog: 'المدونة' },
  };

  const schemaData: Record<string, any> = {
    headline: title,
    description,
    image,
    datePublished: publishedAt,
    dateModified: publishedAt,
    inLanguage: lang,
    isAccessibleForFree: true,
    ...(keywords && keywords.length > 0 ? { keywords: keywords.join(', ') } : {}),
    ...(aboutCity
      ? {
          about: {
            '@type': 'City',
            name: aboutCity,
            addressCountry: 'MA',
          },
        }
      : {}),
    ...(mentions && mentions.length > 0
      ? {
          mentions: mentions.slice(0, 15).map((m) => ({
            '@type': m.type || 'Place',
            name: m.name,
            ...(m.url
              ? { url: m.url.startsWith('http') ? m.url : `${BASE_URL}${m.url}` }
              : {}),
          })),
        }
      : {}),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'article header p'],
    },
    author: {
      '@type': 'Person',
      name: authorName || CREATOR_PROFILE.name,
      url: `${BASE_URL}${localizePath('/about', lang)}`,
      sameAs: [CREATOR_PROFILE.instagramUrl],
    },
    publisher,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': fullUrl,
    },
  };

  return {
    title: composeTitle(seoTitle || title, SITE_NAME, 60),
    description,
    canonical,
    image,
    h1: title,
    schemaType: 'BlogPosting',
    schemaData,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      ...schemaData,
      url: fullUrl,
    },
    breadcrumbs: [
      { name: navLabels[lang].home, item: '/' },
      { name: navLabels[lang].blog, item: '/blog' },
      { name: title, item: canonical },
    ],
    ...(faqs && faqs.length > 0 ? { faq: faqs } : {}),
  };
}

import { TRUST_PAGES_I18N } from '../trustPagesI18n';
import { SITEMAP_PAGE_I18N } from '../sitemapI18n';
import { CREATOR_PROFILE } from '../creatorProfile';

export type TrustPageKey = 'about' | 'contact' | 'privacy' | 'terms';

export function buildTrustPageSeo(pageKey: TrustPageKey, lang: AppLanguage): SeoBundle {
  const bundle = TRUST_PAGES_I18N[lang];
  const pageCopy = bundle[pageKey];
  const canonical = `/${pageKey}`;
  const fullUrl = `${BASE_URL}${localizePath(canonical, lang)}`;
  const publisher = buildOrganizationRef();

  const homeLabel: Record<AppLanguage, string> = {
    en: 'Home',
    fr: 'Accueil',
    es: 'Inicio',
    de: 'Startseite',
    ar: 'الرئيسية',
  };

  const schemaType =
    pageKey === 'about'
      ? 'AboutPage'
      : pageKey === 'contact'
        ? 'ContactPage'
        : 'WebPage';

  const creatorEntity = {
    '@type': 'Person',
    name: CREATOR_PROFILE.name,
    url: `${BASE_URL}${localizePath('/about', lang)}`,
    sameAs: [CREATOR_PROFILE.instagramUrl],
    nationality: {
      '@type': 'Country',
      name: CREATOR_PROFILE.country,
    },
    ...(CREATOR_PROFILE.publicEmail ? { email: `mailto:${CREATOR_PROFILE.publicEmail}` } : {}),
  };

  const schemaData = {
    name: pageCopy.title,
    description: smartDescription(pageCopy.seoDescription, 155),
    url: fullUrl,
    inLanguage: lang,
    publisher: {
      ...publisher,
      sameAs: [CREATOR_PROFILE.instagramUrl],
      founder: creatorEntity,
    },
    ...(pageKey === 'about'
      ? {
          mainEntity: creatorEntity,
        }
      : {}),
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      name: SITE_NAME,
      url: BASE_URL,
    },
  };

  return {
    title: composeTitle(pageCopy.seoTitle, SITE_NAME, 60),
    description: smartDescription(pageCopy.seoDescription, 155),
    canonical,
    image: DEFAULT_OG_IMAGE,
    h1: pageCopy.title,
    schemaType,
    schemaData,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': schemaType,
      ...schemaData,
    },
    breadcrumbs: [
      { name: homeLabel[lang], item: '/' },
      { name: pageCopy.title, item: canonical },
    ],
  };
}

export function buildSitemapPageSeo(lang: AppLanguage): SeoBundle {
  const copy = SITEMAP_PAGE_I18N[lang];
  const canonical = '/sitemap';
  const fullUrl = `${BASE_URL}${localizePath(canonical, lang)}`;

  const homeLabel: Record<AppLanguage, string> = {
    en: 'Home',
    fr: 'Accueil',
    es: 'Inicio',
    de: 'Startseite',
    ar: 'الرئيسية',
  };

  const schemaData = {
    name: copy.title,
    description: smartDescription(copy.seoDescription, 155),
    url: fullUrl,
    inLanguage: lang,
    publisher: buildOrganizationRef(),
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      name: SITE_NAME,
      url: BASE_URL,
    },
  };

  return {
    title: composeTitle(copy.seoTitle, SITE_NAME, 60),
    description: smartDescription(copy.seoDescription, 155),
    canonical,
    image: DEFAULT_OG_IMAGE,
    h1: copy.title,
    schemaType: 'CollectionPage',
    schemaData,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      ...schemaData,
    },
    breadcrumbs: [
      { name: homeLabel[lang], item: '/' },
      { name: copy.title, item: canonical },
    ],
  };
}

export function buildMoveAroundSeo(citySlug?: string): SeoBundle {
  const normalizedCity = citySlug ? citySlug.trim().toLowerCase() : '';
  const cityProfile = normalizedCity ? findCityTransportProfile(normalizedCity) : undefined;

  if (cityProfile) {
    const slug = cityProfile.cityId.toLowerCase();
    const cityName = cityProfile.cityName;
    const canonical = `/move-around/${slug}`;
    const fullUrl = `${BASE_URL}${canonical}`;
    const rawTitle = `Move Around ${cityName} — Taxis, Apps & Buses`;
    const title = composeTitle(rawTitle, SITE_NAME, 60);

    const cityDesc =
      slug === 'marrakech'
        ? 'Marrakech transport guide: 85 featured airport, train station & tourist route pages plus 240 local pairs with taxi fares, apps & buses.'
        : slug === 'agadir'
          ? 'Agadir transport guide: 48 featured AGA Airport, Bus Station & tourist route pages plus 105 local pairs with orange taxis, BHNS & AE Aerobus.'
          : `${cityName} transport planner: compare petit taxi fares, ride apps, city transit routes, main stations, and neighborhood pickup tips in ${cityName}.`;
    const description = smartDescription(cityDesc, 155);
    const cityGeo = resolveGeoMeta({ cityKey: slug, cityName });
    const faq = getMoveAroundFaqs(slug);

    const schemaData = {
      name: `Move Around ${cityName}`,
      applicationCategory: 'TravelApplication',
      operatingSystem: 'All',
      inLanguage: 'en',
      description,
      url: fullUrl,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'MAD',
      },
      publisher: buildOrganizationRef(),
      about: {
        '@type': 'City',
        name: cityName,
        addressCountry: 'MA',
        geo: {
          '@type': 'GeoCoordinates',
          latitude: cityGeo.lat,
          longitude: cityGeo.lng,
        },
      },
      areaServed: {
        '@type': 'City',
        name: cityName,
        addressCountry: 'MA',
      },
    };

    return {
      title,
      description,
      canonical,
      image: DEFAULT_OG_IMAGE,
      h1: `How to Move Around ${cityName} — Taxi Prices, Ride Apps & Neighborhood Routes`,
      schemaType: 'WebApplication',
      schemaData,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        ...schemaData,
      },
      breadcrumbs: [
        { name: 'Home', item: '/' },
        { name: 'Move Around Morocco', item: '/move-around' },
        { name: cityName, item: canonical },
      ],
      faq,
    };
  }

  const canonical = '/move-around';
  const fullUrl = `${BASE_URL}${canonical}`;
  const rawTitle = 'Move Around Morocco — Trains, Buses & Taxis';
  const title = composeTitle(rawTitle, SITE_NAME, 60);
  const description = smartDescription(
    'Compare ONCF trains, Al Boraq, CTM/Supratours buses & Grand Taxis between cities, plus petit taxi meters & ride apps in Marrakech and Agadir.',
    155
  );
  const moroccoGeo = resolveGeoMeta({ path: canonical });
  const faq = getMoveAroundFaqs();

  const schemaData = {
    name: 'Move Around Morocco',
    applicationCategory: 'TravelApplication',
    operatingSystem: 'All',
    inLanguage: 'en',
    description,
    url: fullUrl,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'MAD',
    },
    publisher: buildOrganizationRef(),
    about: {
      '@type': 'Country',
      name: 'Morocco',
      geo: {
        '@type': 'GeoCoordinates',
        latitude: moroccoGeo.lat,
        longitude: moroccoGeo.lng,
      },
    },
    areaServed: {
      '@type': 'Country',
      name: 'Morocco',
    },
  };

  return {
    title,
    description,
    canonical,
    image: DEFAULT_OG_IMAGE,
    h1: 'How to Move Around Morocco — Taxi Prices, Ride Apps & City Transit',
    schemaType: 'WebApplication',
    schemaData,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      ...schemaData,
    },
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Move Around Morocco', item: canonical },
    ],
    faq,
  };
}

export function buildMoveAroundRouteSeo(
  citySlug: string,
  routeSlug: string
): (SeoBundle & { routeContent: MoveAroundRouteRichContent; isReverse: boolean }) | null {
  const normalizedCity = citySlug.trim().toLowerCase();
  const cityProfile = findCityTransportProfile(normalizedCity);
  if (!cityProfile) return null;

  const match = findRouteEntryBySlug(cityProfile.cityId, routeSlug);
  if (!match) return null;

  const cityName = cityProfile.cityName;
  const content = buildMoveAroundRouteRichContent(match.entry, cityName);
  const fullUrl = `${BASE_URL}${content.canonicalPath}`;
  const cityGeo = resolveGeoMeta({ cityKey: cityProfile.cityId, cityName });

  const hasSteps = content.guides.length > 0;
  const schemaType = hasSteps ? 'HowTo' : 'WebPage';
  const schemaData = hasSteps
    ? {
        name: content.h1,
        description: content.description,
        inLanguage: 'en',
        url: fullUrl,
        ...(content.comparisonRows[0]
          ? {
              estimatedCost: {
                '@type': 'MonetaryAmount',
                currency: 'MAD',
                value: content.comparisonRows[0].dayPriceText,
              },
            }
          : {}),
        step: content.guides.map((s) => ({
          '@type': 'HowToStep',
          position: s.stepNumber,
          name: s.title,
          text: s.description,
        })),
        publisher: buildOrganizationRef(),
      }
    : {
        name: content.h1,
        description: content.description,
        inLanguage: 'en',
        url: fullUrl,
        about: {
          '@type': 'City',
          name: cityName,
          addressCountry: 'MA',
          geo: {
            '@type': 'GeoCoordinates',
            latitude: cityGeo.lat,
            longitude: cityGeo.lng,
          },
        },
        publisher: buildOrganizationRef(),
      };

  return {
    title: content.title,
    description: content.description,
    canonical: content.canonicalPath,
    image: DEFAULT_OG_IMAGE,
    h1: content.h1,
    schemaType,
    schemaData,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': schemaType,
      ...schemaData,
    },
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Move Around Morocco', item: '/move-around' },
      { name: cityName, item: `/move-around/${cityProfile.cityId.toLowerCase()}` },
      { name: `${content.shortFrom} to ${content.shortTo}`, item: content.canonicalPath },
    ],
    faq: content.faq,
    routeContent: content,
    isReverse: match.isReverse,
  };
}

export function buildToolsHubSeo(lang: AppLanguage): SeoBundle {
  const hub = TOOLS_HUB_META[lang];
  const canonical = localizePath('/tools', lang);
  const schemaData = {
    name: hub.title,
    description: hub.seoDescription,
    url: `${BASE_URL}${canonical}`,
    inLanguage: lang,
    publisher: buildOrganizationRef(),
    hasPart: TOOL_DEFINITIONS.map((t) => ({
      '@type': 'WebApplication',
      name: t.meta[lang].title,
      url: `${BASE_URL}${localizePath(t.path, lang)}`,
      applicationCategory: 'TravelApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    })),
  };
  return {
    title: hub.seoTitle,
    description: hub.seoDescription,
    canonical,
    image: DEFAULT_OG_IMAGE,
    h1: hub.title,
    schemaType: 'CollectionPage',
    schemaData,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      ...schemaData,
    },
    breadcrumbs: [
      { name: TOOLS_UI_I18N[lang].home, item: localizePath('/', lang) },
      { name: hub.shortLabel, item: canonical },
    ],
    faq: hub.faqs,
  };
}

export function buildToolPageSeo(slug: ToolSlug, lang: AppLanguage): SeoBundle {
  const tool = getToolBySlug(slug)!;
  const loc = tool.meta[lang];
  const hub = TOOLS_HUB_META[lang];
  const canonical = localizePath(tool.path, lang);
  const schemaData = {
    name: loc.title,
    description: loc.seoDescription,
    url: `${BASE_URL}${canonical}`,
    inLanguage: lang,
    applicationCategory: 'TravelApplication',
    operatingSystem: 'All',
    browserRequirements: 'Requires JavaScript',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    publisher: buildOrganizationRef(),
  };
  return {
    title: loc.seoTitle,
    description: loc.seoDescription,
    canonical,
    image: DEFAULT_OG_IMAGE,
    h1: loc.title,
    schemaType: 'WebApplication',
    schemaData,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      ...schemaData,
    },
    breadcrumbs: [
      { name: TOOLS_UI_I18N[lang].home, item: localizePath('/', lang) },
      { name: hub.shortLabel, item: localizePath('/tools', lang) },
      { name: loc.shortLabel, item: canonical },
    ],
    faq: loc.faqs,
  };
}

export function buildDishFinderSeo(params?: {
  citySlug?: string;
  dishSlug?: string;
  totalVenues?: number;
  lowestMad?: number | null;
  averageMad?: number | null;
  linkedWebsiteVenues?: number;
}): SeoBundle {
  const citySlug = params?.citySlug?.trim().toLowerCase();
  const dishSlug = params?.dishSlug?.trim().toLowerCase();
  const totalVenues = params?.totalVenues ?? 41;
  const lowestMad = params?.lowestMad ?? 38;
  const averageMad = params?.averageMad ?? 89;
  const linkedWebsiteVenues = params?.linkedWebsiteVenues ?? 16;

  if (citySlug === 'agadir' && dishSlug === 'tagine') {
    const canonical = '/dishes/agadir/tagine';
    const fullUrl = `${BASE_URL}${canonical}`;
    const geo = resolveGeoMeta({ cityKey: 'agadir', cityName: 'Agadir' });
    const title = composeTitle(`Tagine in Agadir — ${totalVenues} Spots & MAD Prices`, SITE_NAME, 60);
    const description = smartDescription(
      `Compare ${totalVenues} tagine restaurants and local stalls across Agadir from ${lowestMad} MAD with neighborhoods, chicken, fish & kefta variants, and verified menu links.`,
      155
    );
    const faq: FaqItem[] = [
      {
        question: 'How much does a tagine cost in Agadir?',
        answer: `In Agadir, verified tagine prices start at ${lowestMad} MAD at local seafood kitchens like Mini Pêcheur and 40–60 MAD at Souk El Had food stalls, while the average lowest price across sit-down restaurants is around ${averageMad} MAD.`,
      },
      {
        question: 'Which neighborhoods are best for tagine in Agadir?',
        answer: 'Budget-friendly traditional tagines cluster in City Center, Talborjt, and Souk El Had (closed Mondays), while sea-view fish and lamb tagines line the Beachfront promenade, Marina, Founty, Anza, and Tamraght.',
      },
      {
        question: 'Can I view full menus and alcohol-free tagine spots?',
        answer: `Yes. ${linkedWebsiteVenues} of the ${totalVenues} listed Agadir tagine venues link directly to their Moroccan Mate restaurant guide and full MAD menu, and you can filter specifically for alcohol-free local kitchens.`,
      },
    ];

    const schemaData = {
      name: `Best Tagines in Agadir — Compare ${totalVenues} Places & Real MAD Prices`,
      description,
      url: fullUrl,
      inLanguage: 'en',
      publisher: buildOrganizationRef(),
      about: {
        '@type': 'City',
        name: 'Agadir',
        addressCountry: 'MA',
        geo: {
          '@type': 'GeoCoordinates',
          latitude: geo.lat,
          longitude: geo.lng,
        },
      },
      areaServed: {
        '@type': 'City',
        name: 'Agadir',
        addressCountry: 'MA',
      },
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        name: SITE_NAME,
        url: BASE_URL,
      },
    };

    return {
      title,
      description,
      canonical,
      image: DEFAULT_OG_IMAGE,
      h1: 'Best Tagines in Agadir — Compare MAD Prices',
      schemaType: 'CollectionPage',
      schemaData,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        ...schemaData,
      },
      breadcrumbs: [
        { name: 'Home', item: '/' },
        { name: 'Dish Finder', item: '/dishes' },
        { name: 'Tagine in Agadir', item: canonical },
      ],
      faq,
    };
  }

  if (citySlug === 'marrakech' && dishSlug === 'tagine') {
    const mTotal = params?.totalVenues ?? 46;
    const mLowest = params?.lowestMad ?? 30;
    const mLowestText = Number.isInteger(mLowest) ? String(mLowest) : mLowest.toFixed(2);
    const canonical = '/dishes/marrakech/tagine';
    const fullUrl = `${BASE_URL}${canonical}`;
    const geo = resolveGeoMeta({ cityKey: 'marrakech', cityName: 'Marrakech' });
    const title = composeTitle(`Tagine & Tanjia in Marrakech — ${mTotal} Spots`, SITE_NAME, 60);
    const description = smartDescription(
      `Compare ${mTotal} tagine and tanjia spots across Marrakech from ${mLowestText} MAD with addresses, Google Maps links, budget picks under 60 MAD, and menus.`,
      155
    );
    const faq: FaqItem[] = [
      {
        question: 'How much does a tagine or tanjia cost in Marrakech?',
        answer: `In Marrakech, verified single-dish prices start at ${mLowestText} MAD at budget spots like Chez Ouazzani (Guéliz) and Best Tanjia (Medina), 31–60 MAD across 16 local budget kitchens, 95–140 MAD in Rue Kennaria and Rahba Kedima, and from 100 MAD per 500g for traditional clay-urn tanjia at Chez Lamine.`,
      },
      {
        question: 'What is the difference between tagine and tanjia in Marrakech?',
        answer: 'Tagine is slow-cooked in a wide conical clay dish with vegetables, olives, prunes, or kefta. Tanjia is Marrakech’s signature dish: beef or lamb sealed inside a narrow clay urn with preserved lemon, saffron, and garlic, cooked in hammam embers.',
      },
      {
        question: 'Which neighborhoods are best for tagine in Marrakech?',
        answer: 'Skip tout-heavy Jemaa el-Fnaa square rooftops and walk a few minutes to Rue Kennaria, Rahba Kedima, Kasbah, or Guéliz for better quality and fair prices.',
      },
    ];

    const schemaData = {
      name: `Best Tagines & Tanjia in Marrakech — Compare ${mTotal} Places & MAD Prices`,
      description,
      url: fullUrl,
      inLanguage: 'en',
      publisher: buildOrganizationRef(),
      about: {
        '@type': 'City',
        name: 'Marrakech',
        addressCountry: 'MA',
        geo: {
          '@type': 'GeoCoordinates',
          latitude: geo.lat,
          longitude: geo.lng,
        },
      },
      areaServed: {
        '@type': 'City',
        name: 'Marrakech',
        addressCountry: 'MA',
      },
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        name: SITE_NAME,
        url: BASE_URL,
      },
    };

    return {
      title,
      description,
      canonical,
      image: DEFAULT_OG_IMAGE,
      h1: 'Best Tagines & Tanjia in Marrakech — Compare MAD Prices',
      schemaType: 'CollectionPage',
      schemaData,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        ...schemaData,
      },
      breadcrumbs: [
        { name: 'Home', item: '/' },
        { name: 'Dish Finder', item: '/dishes' },
        { name: 'Tagine & Tanjia in Marrakech', item: canonical },
      ],
      faq,
    };
  }

  const canonical = '/dishes';
  const fullUrl = `${BASE_URL}${canonical}`;
  const title = composeTitle('Dish Finder — Compare Morocco MAD Prices', SITE_NAME, 60);
  const description = smartDescription(
    `Compare real Moroccan dish prices in MAD by city, neighborhood, and budget. Live guides cover Agadir (${totalVenues} tagine spots) and Marrakech (46 spots).`,
    155
  );
  const moroccoGeo = resolveGeoMeta({ path: canonical });
  const faq: FaqItem[] = [
    {
      question: 'What can I compare in Moroccan Mate Dish Finder?',
      answer: `Dish Finder compares real dish prices in Moroccan Dirhams (MAD) by neighborhood, ingredient style, budget cap, alcohol policy, Google Maps links, and full menus. Live guides cover ${totalVenues} tagine spots in Agadir and 46 tagine & tanjia spots in Marrakech.`,
    },
    {
      question: 'Are Dish Finder prices verified from real menus?',
      answer: 'Yes. Each venue shows either verified menu prices in MAD or realistic local estimates, plus direct links to Google Maps and full Moroccan Mate restaurant guides when available.',
    },
  ];

  const schemaData = {
    name: 'Moroccan Dish Finder — Compare Real MAD Prices',
    description,
    url: fullUrl,
    inLanguage: 'en',
    publisher: buildOrganizationRef(),
    about: {
      '@type': 'Country',
      name: 'Morocco',
      geo: {
        '@type': 'GeoCoordinates',
        latitude: moroccoGeo.lat,
        longitude: moroccoGeo.lng,
      },
    },
    hasPart: [
      {
        '@type': 'CollectionPage',
        name: `Tagine in Agadir — ${totalVenues} Spots & MAD Prices`,
        url: `${BASE_URL}/dishes/agadir/tagine`,
      },
      {
        '@type': 'CollectionPage',
        name: 'Tagine & Tanjia in Marrakech — 46 Spots & MAD Prices',
        url: `${BASE_URL}/dishes/marrakech/tagine`,
      },
    ],
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      name: SITE_NAME,
      url: BASE_URL,
    },
  };

  return {
    title,
    description,
    canonical,
    image: DEFAULT_OG_IMAGE,
    h1: 'Moroccan Dish Finder — Compare Real MAD Prices',
    schemaType: 'CollectionPage',
    schemaData,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      ...schemaData,
    },
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Dish Finder', item: canonical },
    ],
    faq,
  };
}



