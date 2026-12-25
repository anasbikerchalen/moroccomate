/**
 * SHOP TEMPLATE ADAPTER — Bridge between collected shop listings and the
 * modular ShopTemplateView schema (Finder website).
 * ---------------------------------------------------------------
 * Converts every existing ShopListing (hand-collected, real data — never
 * regenerated) into the template's ShopListing shape:
 *   shop_domain, shop_type, medina_nav, product_categories, price_guide,
 *   highlights, authenticity_seals, maker_details, nearby_places, pricing,
 *   payment, opening_hours schedule, languages, shipping, visibility.
 */
import { buildDirectionsUrl } from '../utils/mapsUrls';
import type {
  ShopListing,
  ShopType,
  ProductCategory,
  ShopHighlight,
  ShopNearbyPlace,
  ShopMedia,
  ShopPayment,
  ShopPricing,
  ShopPricingType,
  ShopOpeningHours,
  ShopOpeningHourDay,
  Language,
  ShopShipping,
  ShopSectionVisibility,
  ShopMedinaNavigation,
  ShopMakerDetails,
  ShopPriceGuideItem,
} from '../types/shop';
import type { AuthenticitySeal, ShopDomain } from '../listings/types';
import { computePoiNearbyPlaces } from './proximityEngine';
import { cityMap } from '../data/cities';
import { resolveShopWorries } from '../utils/shopWorriesResolver';
import { getPlaceUiCopy, localizeCityName, localizeDayName, localizeLanguageSpoken } from '../data/placeUiI18n';
import type { AppLanguage } from '../utils/localeRouting';

const SHOP_TYPE_ICON_MAP: Record<string, string> = {
  souk_stall: 'souk',
  boutique: 'shopping-bag',
  cooperative: 'artisan-hands',
  mall_store: 'shopping-bag',
  pharmacy: 'shopping-bag',
  supermarket: 'shopping-bag',
  designer_atelier: 'traditional-craft',
  concept_store: 'handmade',
};

export function resolveShopDomain(listing: any): ShopDomain {
  if (listing?.shopDomain === 'essentials' || listing?.shopDomain === 'artisan') {
    return listing.shopDomain;
  }
  const type = String(listing?.type || '').toLowerCase();
  return type === 'pharmacy' || type === 'supermarket' ? 'essentials' : 'artisan';
}

function mapShopType(type?: string, lang: AppLanguage = 'en'): ShopType {
  const ui = getPlaceUiCopy(lang);
  const key = (type || '').toLowerCase();
  return {
    id: key || 'boutique',
    name: ui.shop.shopTypes[key] || ui.shop.shopTypes.default,
    icon: SHOP_TYPE_ICON_MAP[key] || 'traditional-craft',
  };
}

/** City display name from the site's own city registry. */
export function getShopCityName(cityId?: string, lang: AppLanguage = 'en'): string {
  const city = cityId ? cityMap[cityId] : null;
  const rawName = city?.name
    ? String(city.name)
    : !cityId
      ? 'Morocco'
      : cityId.charAt(0).toUpperCase() + cityId.slice(1).replace(/_/g, ' ');
  return lang === 'en' ? rawName : localizeCityName(cityId || rawName, rawName, lang);
}

/** City center coordinates from the site's own city registry. */
export function getShopCityCenter(cityId?: string): { lat: number; lng: number } {
  const city = cityId ? cityMap[cityId] : null;
  if (city && typeof city.lat === 'number' && typeof city.lon === 'number') {
    return { lat: city.lat, lng: city.lon };
  }
  return { lat: 31.6295, lng: -7.9811 };
}

function deriveMedia(_listing: any): ShopMedia[] {
  return [];
}

// ---------------------------------------------------------------
// Product categories — from collected strings, icons from the library
// ---------------------------------------------------------------
const PRODUCT_ICON_MAP: [RegExp, string][] = [
  [/leather|babouche|slipper|shoe|wallet|belt|bag|cuir|maroquinerie/i, 'leather'],
  [/rug|carpet|tapis|alfombra|teppich/i, 'rug'],
  [/ceramic|pottery|tagine|zellige|céramique|cerámica|keramik/i, 'pottery'],
  [/spice|herb|ras el hanout|épice|especia|gewürz/i, 'spices'],
  [/argan|oil|cosmetic|huile|aceite|öl/i, 'argan-oil'],
  [/jewel|bijou|joyer|schmuck/i, 'jewelry'],
  [/souvenir|gift|cadeau|regalo|geschenk/i, 'souvenirs'],
  [/wood|cedar|thuya|bois|madera|holz/i, 'traditional-craft'],
  [/textile|fabric|wool|tissu|tejido|stoff/i, 'rug'],
  [/lantern|lamp|brass|metal|lanterne|lámpara|laterne/i, 'traditional-craft'],
];

function deriveProductCategories(listing: any): ProductCategory[] {
  const cats: string[] = Array.isArray(listing?.productCategories) ? listing.productCategories : [];
  return cats.slice(0, 10).map((name, i) => {
    const matched = PRODUCT_ICON_MAP.find(([re]) => re.test(String(name)));
    return {
      id: `pc-${i}`,
      name: String(name),
      icon: matched ? matched[1] : 'handmade',
      display_order: i + 1,
    };
  });
}

// ---------------------------------------------------------------
// Price Guide — structured dirham items & packing metadata
// ---------------------------------------------------------------
function derivePriceGuide(listing: any): ShopPriceGuideItem[] {
  if (!Array.isArray(listing?.whatTheySell)) return [];
  return listing.whatTheySell
    .filter((entry: any) => entry && typeof entry.item === 'string' && entry.item.trim().length > 0)
    .map((entry: any) => ({
      item: String(entry.item),
      range: entry.range ? String(entry.range) : undefined,
      priceEstimate: entry.priceEstimate ? String(entry.priceEstimate) : undefined,
      minMad: typeof entry.minMad === 'number' ? entry.minMad : undefined,
      maxMad: typeof entry.maxMad === 'number' ? entry.maxMad : undefined,
      unit: entry.unit ? String(entry.unit) : undefined,
      carryOnSafe: typeof entry.carryOnSafe === 'boolean' ? entry.carryOnSafe : undefined,
      fragile: typeof entry.fragile === 'boolean' ? entry.fragile : undefined,
    }));
}

// ---------------------------------------------------------------
// Highlights — domain-aware & localized
// ---------------------------------------------------------------
function deriveHighlights(listing: any, domain: ShopDomain, lang: AppLanguage): ShopHighlight[] {
  const ui = getPlaceUiCopy(lang).shop.sections;
  const highlights: ShopHighlight[] = [];

  if (domain === 'essentials') {
    highlights.push({
      id: 'hl-essentials',
      name: ui.essentialsQuickName,
      icon: 'payment',
      description: ui.essentialsQuickDesc,
      display_order: 1,
    });
    if (listing?.isVerified) {
      highlights.push({
        id: 'hl-verified',
        name: ui.verifiedName,
        icon: 'payment',
        description: ui.verifiedDesc,
        display_order: 2,
      });
    }
    if (listing?.bestTimeToVisit) {
      highlights.push({
        id: 'hl-besttime',
        name: ui.bestTimeName,
        icon: 'clock',
        description: String(listing.bestTimeToVisit),
        display_order: 3,
      });
    }
    return highlights.slice(0, 4);
  }

  if (listing?.isLocalFavorite) {
    highlights.push({
      id: 'hl-local',
      name: ui.localFavoriteName,
      icon: 'traditional-craft',
      description: ui.localFavoriteDesc,
      display_order: 1,
    });
  }
  if (listing?.workshopVisitable) {
    highlights.push({
      id: 'hl-workshop',
      name: ui.liveWorkshopName,
      icon: 'artisan-hands',
      description: ui.liveWorkshopDesc,
      display_order: 2,
    });
  }
  if (listing?.hasNoPressure || listing?.pricingModel === 'fixed') {
    highlights.push({
      id: 'hl-no-pressure',
      name: ui.noPressureName,
      icon: 'unique-souvenirs',
      description: ui.noPressureDesc,
      display_order: 3,
    });
  }
  if (listing?.isVerified) {
    highlights.push({
      id: 'hl-verified',
      name: ui.verifiedName,
      icon: 'payment',
      description: ui.verifiedDesc,
      display_order: 4,
    });
  }
  if (listing?.bestTimeToVisit && highlights.length < 4) {
    highlights.push({
      id: 'hl-besttime',
      name: ui.bestTimeName,
      icon: 'clock',
      description: String(listing.bestTimeToVisit),
      display_order: 5,
    });
  }
  return highlights.slice(0, 4);
}

// ---------------------------------------------------------------
// Medina Wayfinder & Maker Story
// ---------------------------------------------------------------
function deriveMedinaNav(listing: any): ShopMedinaNavigation | undefined {
  const landmark = listing?.landmark ? String(listing.landmark).trim() : undefined;
  const distanceText = listing?.distanceText ? String(listing.distanceText).trim() : undefined;
  const what3words = listing?.what3words ? String(listing.what3words).trim() : undefined;
  const navSteps = Array.isArray(listing?.navSteps)
    ? listing.navSteps.map((s: any) => String(s || '').trim()).filter(Boolean)
    : [];
  const nearbyLandmarks = Array.isArray(listing?.nearbyLandmarks)
    ? listing.nearbyLandmarks.map((s: any) => String(s || '').trim()).filter(Boolean)
    : [];

  if (!landmark && !distanceText && !what3words && navSteps.length === 0 && nearbyLandmarks.length === 0) {
    return undefined;
  }

  return {
    landmark,
    distance_text: distanceText,
    what3words,
    nav_steps: navSteps,
    nearby_landmarks: nearbyLandmarks.length > 0 ? nearbyLandmarks : undefined,
  };
}

function deriveMakerDetails(listing: any): ShopMakerDetails | undefined {
  const details: ShopMakerDetails = {
    owner_name: listing?.ownerName ? String(listing.ownerName).trim() : undefined,
    owner_bio: listing?.ownerBio ? String(listing.ownerBio).trim() : undefined,
    established_year:
      typeof listing?.establishedYear === 'number' && listing.establishedYear > 1700
        ? listing.establishedYear
        : undefined,
    history: listing?.history ? String(listing.history).trim() : undefined,
    return_policy: listing?.returnPolicy ? String(listing.returnPolicy).trim() : undefined,
    tip: listing?.tip ? String(listing.tip).trim() : undefined,
    atmosphere: listing?.atmosphere ? String(listing.atmosphere).trim() : undefined,
    crowd_level: listing?.crowdLevel,
    store_size: listing?.storeSize,
    best_time_to_visit: listing?.bestTimeToVisit ? String(listing.bestTimeToVisit).trim() : undefined,
    has_no_pressure: typeof listing?.hasNoPressure === 'boolean' ? listing.hasNoPressure : undefined,
    workshop_visitable: typeof listing?.workshopVisitable === 'boolean' ? listing.workshopVisitable : undefined,
    whatsapp_number: listing?.whatsappNumber ? String(listing.whatsappNumber).trim() : undefined,
  };

  const hasAny = Object.values(details).some((v) => v !== undefined && v !== '');
  return hasAny ? details : undefined;
}

// ---------------------------------------------------------------
// Nearby places — proximity engine minimap
// ---------------------------------------------------------------
const NEARBY_CATEGORY_MAP: Record<string, 'landmark' | 'square' | 'souk' | 'transport' | 'attraction'> = {
  Landmark: 'landmark',
  Square: 'square',
  Museum: 'landmark',
  Attraction: 'attraction',
  'Souk / Market': 'souk',
  'Train Station': 'transport',
  'Bus Station': 'transport',
  Airport: 'transport',
  Taxi: 'transport',
};

const NEARBY_ICON_MAP: Record<string, string> = {
  square: 'square',
  minaret: 'landmark',
  landmark: 'landmark',
  souk: 'souk',
  train: 'train',
  garden: 'garden',
  museum: 'landmark',
  plane: 'airport-shuttle',
  beach: 'beach',
};

function deriveNearbyPlaces(listing: any): ShopNearbyPlace[] {
  const hasCoords =
    listing?.coordinates &&
    typeof listing.coordinates.lat === 'number' &&
    typeof listing.coordinates.lng === 'number';
  if (!hasCoords) return [];

  const computed = computePoiNearbyPlaces(String(listing.city), listing.coordinates, 4);
  return computed.map((poi, i) => ({
    id: poi.id,
    name: poi.name,
    category: NEARBY_CATEGORY_MAP[poi.category] || 'landmark',
    icon: NEARBY_ICON_MAP[poi.icon || 'landmark'] || 'landmark',
    latitude: poi.latitude ?? listing.coordinates.lat,
    longitude: poi.longitude ?? listing.coordinates.lng,
    walking_minutes: poi.walking_time_minutes,
    travel_mode: poi.travel_mode,
    travel_time_minutes: poi.travel_time_minutes,
    display_order: i + 1,
  }));
}

// ---------------------------------------------------------------
// Pricing & payment
// ---------------------------------------------------------------
function derivePricing(listing: any, lang: AppLanguage): ShopPricing {
  const ui = getPlaceUiCopy(lang).shop;
  const rawModel = String(listing?.pricingModel || 'fixed').toLowerCase();
  const pricingType: ShopPricingType =
    rawModel === 'negotiable' || rawModel === 'mixed' || rawModel === 'market_price'
      ? rawModel
      : 'fixed';

  return {
    pricing_type: pricingType,
    title: ui.pricingModels[pricingType],
    note: ui.pricingNotes[pricingType],
    price_level: listing?.priceLevel,
    haggle_guide: listing?.haggleGuide,
  };
}

function derivePayment(listing: any, lang: AppLanguage): ShopPayment {
  const ui = getPlaceUiCopy(lang).shop.paymentNames;
  const methods: string[] = Array.isArray(listing?.paymentMethods) ? listing.paymentMethods : ['cash'];
  const cardLike = methods.some((m) =>
    ['visa', 'mastercard', 'amex', 'credit_card', 'card', 'apple_pay', 'google_pay'].includes(
      String(m).toLowerCase()
    )
  );
  const mapped = methods.slice(0, 5).map((m) => {
    const pm = String(m).toLowerCase();
    if (pm === 'visa') return { id: 'visa', name: ui.visa, icon: 'visa' as const };
    if (pm === 'mastercard') return { id: 'mastercard', name: ui.mastercard, icon: 'mastercard' as const };
    if (pm === 'apple_pay' || pm === 'google_pay') {
      return { id: 'contactless', name: ui.contactless, icon: 'contactless' as const };
    }
    if (pm === 'cash') return { id: 'cash', name: ui.cash, icon: 'cash' as const };
    return { id: 'credit-card', name: ui.card, icon: 'credit-card' as const };
  });
  return {
    cash_currency: 'MAD',
    cards_accepted: cardLike,
    methods: mapped.length ? mapped : [{ id: 'cash', name: ui.cash, icon: 'cash' as const }],
  };
}

// ---------------------------------------------------------------
// Opening hours, languages, shipping
// ---------------------------------------------------------------
const DAY_ORDER = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;

const DAY_MAP: Record<string, { dow: ShopOpeningHourDay['day_of_week']; label: string; short: string }> = {
  mon: { dow: 'monday', label: 'Monday', short: 'Mon' },
  tue: { dow: 'tuesday', label: 'Tuesday', short: 'Tue' },
  wed: { dow: 'wednesday', label: 'Wednesday', short: 'Wed' },
  thu: { dow: 'thursday', label: 'Thursday', short: 'Thu' },
  fri: { dow: 'friday', label: 'Friday', short: 'Fri' },
  sat: { dow: 'saturday', label: 'Saturday', short: 'Sat' },
  sun: { dow: 'sunday', label: 'Sunday', short: 'Sun' },
};

function expandDayKeys(dayStr: string): string[] {
  const lower = String(dayStr || '').toLowerCase().trim();
  if (!lower) return [];
  if (lower.includes('daily') || lower.includes('every day') || lower === 'all week') {
    return [...DAY_ORDER];
  }
  const rangeMatch = lower.match(/^([a-z]{3})[a-z]*\s*(?:-|–|to)\s*([a-z]{3})[a-z]*$/);
  if (rangeMatch) {
    const startIdx = DAY_ORDER.indexOf(rangeMatch[1] as typeof DAY_ORDER[number]);
    const endIdx = DAY_ORDER.indexOf(rangeMatch[2] as typeof DAY_ORDER[number]);
    if (startIdx !== -1 && endIdx !== -1) {
      const keys: string[] = [];
      let idx = startIdx;
      for (let count = 0; count < 7; count++) {
        keys.push(DAY_ORDER[idx]);
        if (idx === endIdx) break;
        idx = (idx + 1) % 7;
      }
      return keys;
    }
  }
  const singleKey = lower.slice(0, 3);
  if (DAY_MAP[singleKey]) return [singleKey];
  return [singleKey];
}

export function deriveOpeningHours(listing: any, lang: AppLanguage = 'en'): ShopOpeningHours {
  const ui = getPlaceUiCopy(lang).shop.sections;
  const rows: { day: string; hours: string }[] = Array.isArray(listing?.openingHours) ? listing.openingHours : [];
  const byDow = new Map<string, ShopOpeningHourDay>();
  let detectedSplitRange: string | undefined;

  for (const row of rows) {
    const rawHours = String(row?.hours || '').trim();
    const isClosed = /closed|fermé|ferme/i.test(rawHours);
    const times = rawHours.match(/(\d{1,2}:\d{2})/g) || [];
    const openTime = times[0] || '09:00';
    const closeTime = times.length >= 2 ? times[times.length - 1] : '19:00';
    if (times.length >= 4 && !detectedSplitRange) {
      detectedSplitRange = `${times[1]}–${times[2]}`;
    }

    const keys = expandDayKeys(row?.day || '');
    for (const key of keys) {
      const dayInfo = DAY_MAP[key];
      if (dayInfo) {
        const localizedFull = localizeDayName(dayInfo.label, lang);
        byDow.set(dayInfo.dow, {
          day_of_week: dayInfo.dow,
          day_label: localizedFull,
          short_label: lang === 'ar' ? localizedFull : localizedFull.slice(0, 3),
          is_closed: isClosed,
          open_time: openTime,
          close_time: closeTime,
          raw_hours: rawHours || undefined,
        });
      } else {
        const rawLabel = String(row?.day || 'Day');
        const localized = localizeDayName(rawLabel, lang);
        byDow.set(rawLabel, {
          day_of_week: 'monday',
          day_label: localized,
          short_label: lang === 'ar' ? localized : localized.slice(0, 3),
          is_closed: isClosed,
          open_time: openTime,
          close_time: closeTime,
          raw_hours: rawHours || undefined,
        });
      }
    }
  }

  const hasCanonicalDays = DAY_ORDER.some((k) => byDow.has(DAY_MAP[k].dow));
  const schedule: ShopOpeningHourDay[] = hasCanonicalDays
    ? DAY_ORDER.map((k) => {
        const info = DAY_MAP[k];
        const localizedFull = localizeDayName(info.label, lang);
        return (
          byDow.get(info.dow) || {
            day_of_week: info.dow,
            day_label: localizedFull,
            short_label: lang === 'ar' ? localizedFull : localizedFull.slice(0, 3),
            is_closed: true,
            open_time: '09:00',
            close_time: '19:00',
          }
        );
      })
    : Array.from(byDow.values());

  const rawFriday = listing?.fridayHours ? String(listing.fridayHours).trim() : '';
  const rawRamadan = listing?.ramadanHours ? String(listing.ramadanHours).trim() : '';
  const normalizeNote = (s: string) => s.toLowerCase().replace(/\s*[–—-]\s*/g, '-').replace(/\s+/g, ' ').trim();
  const isDuplicateSplitNote = Boolean(
    detectedSplitRange &&
      rawFriday &&
      (normalizeNote(rawFriday).includes(normalizeNote(detectedSplitRange)) ||
        normalizeNote(detectedSplitRange) === normalizeNote(rawFriday))
  );

  const notes = [
    detectedSplitRange ? ui.middayClosure(detectedSplitRange) : undefined,
    rawFriday && !isDuplicateSplitNote ? ui.fridayNote(rawFriday) : undefined,
    rawRamadan ? ui.ramadanNote(rawRamadan) : undefined,
  ].filter(Boolean);

  return {
    schedule,
    note: notes.length > 0 ? notes.join(' · ') : undefined,
    friday_hours: rawFriday || undefined,
    ramadan_hours: rawRamadan || undefined,
  };
}

function deriveLanguages(listing: any, lang: AppLanguage): Language[] {
  const spoken: string[] = Array.isArray(listing?.languagesSpoken) ? listing.languagesSpoken : [];
  return spoken.map((name, i) => ({
    id: `lang-${i}`,
    name: localizeLanguageSpoken(String(name), lang) || String(name),
  }));
}

function deriveShipping(listing: any, lang: AppLanguage): ShopShipping {
  const ui = getPlaceUiCopy(lang).shop.sections;
  const shipping = listing?.shipping;
  const partnerRaw = shipping?.partner ? String(shipping.partner).toLowerCase() : undefined;
  const partnerLabelMap: Record<string, string> = {
    dhl: 'DHL',
    fedex: 'FedEx',
    la_poste: 'Poste Maroc',
    shop_arranges: ui.shippingOnRequest,
  };
  const onRequest = Boolean(shipping?.onRequest || partnerRaw === 'shop_arranges');
  const international =
    shipping?.available === true &&
    Boolean(shipping?.international || ['dhl', 'fedex', 'international', 'la_poste'].includes(partnerRaw || ''));

  const partnerNote =
    partnerRaw && partnerLabelMap[partnerRaw] && partnerRaw !== 'shop_arranges'
      ? ui.partnerPrefix(partnerLabelMap[partnerRaw])
      : undefined;

  return {
    available: shipping?.available === true,
    international,
    on_request: onRequest,
    partner: shipping?.partner,
    label:
      shipping?.details ||
      (shipping?.available
        ? onRequest
          ? ui.shippingOnRequest
          : ui.shippingDefault
        : ui.noShipping),
    note: partnerNote,
  };
}

function deriveVisibility(
  listing: any,
  nearby: ShopNearbyPlace[],
  highlights: ShopHighlight[],
  products: ProductCategory[],
  languages: Language[],
  hasWorries: boolean,
  hasPriceGuide: boolean,
  medinaNav?: ShopMedinaNavigation,
  makerDetails?: ShopMakerDetails,
  seals?: AuthenticitySeal[],
): ShopSectionVisibility {
  return {
    show_worries: hasWorries,
    show_wayfinder: Boolean(medinaNav),
    show_products: Array.isArray(products) && products.length > 0,
    show_price_guide: hasPriceGuide,
    show_highlights: Array.isArray(highlights) && highlights.length > 0,
    show_seals: Array.isArray(seals) && seals.length > 0,
    show_maker_story: Boolean(
      makerDetails &&
        (makerDetails.history ||
          makerDetails.owner_name ||
          makerDetails.owner_bio ||
          makerDetails.established_year ||
          makerDetails.return_policy ||
          makerDetails.tip ||
          makerDetails.atmosphere)
    ),
    show_nearby: Array.isArray(nearby) && nearby.length > 0,
    show_pricing: true,
    show_payment: true,
    show_opening_hours: Array.isArray(listing?.openingHours) && listing.openingHours.length > 0,
    show_languages: Array.isArray(languages) && languages.length > 0,
    show_shipping: listing?.shipping?.available === true,
  };
}

// ---------------------------------------------------------------
// MAIN ADAPTER — collected shop listing → template ShopListing
// ---------------------------------------------------------------
export function adaptToTemplateShop(listing: any, lang: AppLanguage = 'en'): ShopListing {
  const domain = resolveShopDomain(listing);
  const shopType = mapShopType(listing?.type, lang);
  const cityName = getShopCityName(listing?.city, lang);
  const center = getShopCityCenter(listing?.city);
  const coordinates = listing?.coordinates
    ? { lat: listing.coordinates.lat, lng: listing.coordinates.lng }
    : center;

  const products = deriveProductCategories(listing);
  const priceGuide = derivePriceGuide(listing);
  const highlights = deriveHighlights(listing, domain, lang);
  const nearby = deriveNearbyPlaces(listing);
  const languages = deriveLanguages(listing, lang);
  const medinaNav = deriveMedinaNav(listing);
  const makerDetails = deriveMakerDetails(listing);
  const authenticitySeals: AuthenticitySeal[] | undefined =
    domain !== 'essentials' && Array.isArray(listing?.authenticitySeals) && listing.authenticitySeals.length > 0
      ? listing.authenticitySeals
      : undefined;
  const worries = resolveShopWorries(listing?.worries || listing?.ui?.worries || listing?.data?.worries);
  const visibility = deriveVisibility(
    listing,
    nearby,
    highlights,
    products,
    languages,
    Boolean(worries && worries.length > 0),
    priceGuide.length > 0,
    medinaNav,
    makerDetails,
    authenticitySeals
  );

  return {
    id: String(listing?.id || 'shop-unknown'),
    name: String(listing?.name || 'Moroccan Shop'),
    slug: String(listing?.id || 'shop-unknown'),
    shop_domain: domain,
    shop_type: shopType,
    short_description: String(listing?.description || ''),
    city: cityName,
    neighborhood: String(listing?.neighborhood || 'Medina'),
    address: String(listing?.address || `${listing?.neighborhood || 'Medina'}, ${cityName}`),
    latitude: coordinates.lat,
    longitude: coordinates.lng,
    directions_url: buildDirectionsUrl({
      googleMapsUrl: listing?.googleMapsUrl,
      lat: coordinates.lat,
      lng: coordinates.lng,
      googlePlaceId: listing?.googlePlaceId,
      query: `${listing?.name || ''} ${cityName} Morocco`,
    }),
    medina_nav: medinaNav,
    media: deriveMedia(listing),
    product_categories: products,
    price_guide: priceGuide,
    highlights,
    authenticity_seals: authenticitySeals,
    maker_details: makerDetails,
    nearby_places: nearby,
    pricing: derivePricing(listing, lang),
    payment: derivePayment(listing, lang),
    opening_hours: deriveOpeningHours(listing, lang),
    languages,
    shipping: deriveShipping(listing, lang),
    worries,
    review_summary: listing?.reviewSummary ? String(listing.reviewSummary) : undefined,
    reviewsData: listing?.reviewsData || listing?.ui?.reviewsData || undefined,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    visibility,
  };
}
