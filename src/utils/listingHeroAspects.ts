import type { AppLanguage } from './localeRouting';
import type { PlaceReviewsData, ReviewSource, SingleReview, SourceRatingSummary } from '../types/reviews';
import { computePlaceReviewScore } from '../types/reviews';
import { localizeCuisineLabel } from '../data/placeUiI18n';
import camelEatImg from '../assets/images/hero_bg_eat_1797189313275.jpg';
import camelSleepImg from '../assets/images/hero_bg_sleep_1797189313400.jpg';
import camelThingsImg from '../assets/images/hero_bg_things_1797189313819.jpg';
import camelShopImg from '../assets/images/hero_bg_shop_1797189313900.jpg';

export type HeroCategory = 'eat' | 'sleep' | 'things' | 'shop';

export const MASCOT_BY_CATEGORY: Record<HeroCategory, string> = {
  eat: camelEatImg,
  sleep: camelSleepImg,
  things: camelThingsImg,
  shop: camelShopImg,
};

export interface HeroAspectScore {
  id: string;
  label: string;
  score: number; // 1.0 - 5.0
}

export interface HeroRatingsAndAspectsResult {
  hasRatings: boolean;
  averageRating: number;
  totalCount: number;
  sources: SourceRatingSummary[];
  aspects: HeroAspectScore[];
}

export interface HeroCategoryCopy {
  mascotCaption: string;
  mascotAlt: (title: string) => string;
  placeTypeLabel: string;
  overallScoreLabel: string;
  aspectsTitle: string;
  outOfFive: string;
  visitAndBookTitle: string;
  websiteSocialTitle: string;
  platformsWord: (n: number) => string;
  scrollCueText: string;
  openNowFallback: string;
  closedNowFallback: string;
  checkHoursFallback: string;
}

const ASPECT_LABELS: Record<HeroCategory, Record<AppLanguage, [string, string, string, string]>> = {
  eat: {
    en: ['Food & Flavors', 'Service', 'Atmosphere', 'Value'],
    fr: ['Cuisine & Saveurs', 'Service', 'Ambiance', 'Qualité-Prix'],
    es: ['Comida y Sabores', 'Servicio', 'Ambiente', 'Calidad-Precio'],
    de: ['Küche & Geschmack', 'Service', 'Atmosphäre', 'Preis-Leistung'],
    ar: ['الطعام والنكهات', 'الخدمة', 'الأجواء', 'القيمة مقابل السعر'],
  },
  sleep: {
    en: ['Cleanliness', 'Location', 'Comfort', 'Hospitality'],
    fr: ['Propreté', 'Emplacement', 'Confort', 'Accueil'],
    es: ['Limpieza', 'Ubicación', 'Comodidad', 'Hospitalidad'],
    de: ['Sauberkeit', 'Lage', 'Komfort', 'Gastfreundschaft'],
    ar: ['النظافة', 'الموقع', 'الراحة', 'الضيافة'],
  },
  things: {
    en: ['Experience', 'Organization', 'Safety & Ease', 'Value'],
    fr: ['Expérience', 'Organisation', 'Sécurité & Confort', 'Qualité-Prix'],
    es: ['Experiencia', 'Organización', 'Seguridad y Comodidad', 'Calidad-Precio'],
    de: ['Erlebnis', 'Organisation', 'Sicherheit & Komfort', 'Preis-Leistung'],
    ar: ['التجربة', 'التنظيم', 'الأمان والراحة', 'القيمة'],
  },
  shop: {
    en: ['Authenticity', 'Fair Pricing', 'Hospitality', 'Selection'],
    fr: ['Authenticité', 'Prix justes', 'Accueil', 'Sélection'],
    es: ['Autenticidad', 'Precios justos', 'Hospitalidad', 'Selección'],
    de: ['Authentizität', 'Faire Preise', 'Gastfreundschaft', 'Auswahl'],
    ar: ['الأصالة', 'عدالة الأسعار', 'الضيافة', 'التنوع'],
  },
};

const HERO_EXTRA_I18N: Record<
  AppLanguage,
  {
    placeTypeLabels: Record<HeroCategory, string>;
    mascotCaptions: Record<HeroCategory, string>;
    scrollCues: Record<HeroCategory, string>;
    overallScoreLabel: string;
    aspectsTitle: string;
    visitAndBookTitle: string;
    websiteSocialTitle: string;
    platformsWord: (n: number) => string;
    openNowFallback: string;
    closedNowFallback: string;
    checkHoursFallback: string;
  }
> = {
  en: {
    placeTypeLabels: {
      eat: 'Serves & Style',
      sleep: 'Stay Type',
      things: 'Experience Type',
      shop: 'Craft & Focus',
    },
    mascotCaptions: {
      eat: 'Ready at the table',
      sleep: 'Checked in & cozy',
      things: 'Out exploring Morocco',
      shop: 'Souk treasure hunter',
    },
    scrollCues: {
      eat: 'Explore menu, map & reviews',
      sleep: 'Explore Fit Check, rooms & reviews',
      things: 'Explore highlights, map & reviews',
      shop: 'Explore crafts, price guide & reviews',
    },
    overallScoreLabel: 'Combined Rating',
    aspectsTitle: 'Aspect Ratings',
    visitAndBookTitle: 'Booking & Directions',
    websiteSocialTitle: 'Website & Social Media',
    platformsWord: (n) => `${n} ${n === 1 ? 'source' : 'sources'}`,
    openNowFallback: 'Open now',
    closedNowFallback: 'Closed now',
    checkHoursFallback: 'Check hours locally',
  },
  fr: {
    placeTypeLabels: {
      eat: 'Cuisine & Style',
      sleep: 'Type de lieu',
      things: 'Type d’activité',
      shop: 'Artisanat & Style',
    },
    mascotCaptions: {
      eat: 'À table au Maroc',
      sleep: 'Installé au riad',
      things: 'En pleine découverte',
      shop: 'Chineur dans le souk',
    },
    scrollCues: {
      eat: 'Voir le menu, la carte & les avis',
      sleep: 'Voir Fit Check, chambres & avis',
      things: 'Voir les détails, la carte & les avis',
      shop: 'Voir les articles, prix & avis',
    },
    overallScoreLabel: 'Note globale',
    aspectsTitle: 'Critères clés',
    visitAndBookTitle: 'Réservation & Itinéraire',
    websiteSocialTitle: 'Site web & Réseaux sociaux',
    platformsWord: (n) => `${n} ${n === 1 ? 'source' : 'sources'}`,
    openNowFallback: 'Ouvert',
    closedNowFallback: 'Fermé',
    checkHoursFallback: 'Horaires sur place',
  },
  es: {
    placeTypeLabels: {
      eat: 'Cocina y Estilo',
      sleep: 'Alojamiento',
      things: 'Tipo de experiencia',
      shop: 'Artesanía y Estilo',
    },
    mascotCaptions: {
      eat: 'Listo para comer',
      sleep: 'Descansando en el riad',
      things: 'Explorando Marruecos',
      shop: 'De compras por el zoco',
    },
    scrollCues: {
      eat: 'Explorar carta, mapa y reseñas',
      sleep: 'Explorar Fit Check, habitaciones y reseñas',
      things: 'Explorar detalles, mapa y reseñas',
      shop: 'Explorar productos, precios y reseñas',
    },
    overallScoreLabel: 'Nota combinada',
    aspectsTitle: 'Valoración por aspectos',
    visitAndBookTitle: 'Reserva e Indicaciones',
    websiteSocialTitle: 'Web y Redes Sociales',
    platformsWord: (n) => `${n} ${n === 1 ? 'fuente' : 'fuentes'}`,
    openNowFallback: 'Abierto ahora',
    closedNowFallback: 'Cerrado ahora',
    checkHoursFallback: 'Confirmar horario',
  },
  de: {
    placeTypeLabels: {
      eat: 'Küche & Stil',
      sleep: 'Unterkunftsart',
      things: 'Erlebnisart',
      shop: 'Handwerk & Fokus',
    },
    mascotCaptions: {
      eat: 'Bereit zum Genießen',
      sleep: 'Gemütlich eingecheckt',
      things: 'Unterwegs in Marokko',
      shop: 'Auf Schatzsuche im Souk',
    },
    scrollCues: {
      eat: 'Menü, Karte & Bewertungen ansehen',
      sleep: 'Fit Check, Zimmer & Bewertungen ansehen',
      things: 'Details, Karte & Bewertungen ansehen',
      shop: 'Sortiment, Preise & Bewertungen ansehen',
    },
    overallScoreLabel: 'Gesamtbewertung',
    aspectsTitle: 'Detail-Aspekte',
    visitAndBookTitle: 'Buchung & Route',
    websiteSocialTitle: 'Website & Social Media',
    platformsWord: (n) => `${n} ${n === 1 ? 'Quelle' : 'Quellen'}`,
    openNowFallback: 'Jetzt geöffnet',
    closedNowFallback: 'Jetzt geschlossen',
    checkHoursFallback: 'Öffnungszeiten vor Ort',
  },
  ar: {
    placeTypeLabels: {
      eat: 'المطبخ والتخصص',
      sleep: 'نوع الإقامة',
      things: 'نوع التجربة',
      shop: 'الحرف والتخصص',
    },
    mascotCaptions: {
      eat: 'مستعد لتجربة أشهى الأطباق',
      sleep: 'استراحة هادئة في الرياض',
      things: 'جولة استكشافية في المغرب',
      shop: 'جولة تسوق في الأسواق التقليدية',
    },
    scrollCues: {
      eat: 'استكشف القائمة والخريطة والتقييمات',
      sleep: 'استكشف التوافق والغرف والتقييمات',
      things: 'استكشف التفاصيل والخريطة والتقييمات',
      shop: 'استكشف المنتجات والأسعار والتقييمات',
    },
    overallScoreLabel: 'التقييم الإجمالي',
    aspectsTitle: 'تقييم الجوانب الأساسية',
    visitAndBookTitle: 'الحجز والاتجاهات',
    websiteSocialTitle: 'الموقع ووسائل التواصل',
    platformsWord: (n) => `${n} مصادر`,
    openNowFallback: 'مفتوح الآن',
    closedNowFallback: 'مغلق الآن',
    checkHoursFallback: 'تحقق من الساعات محلياً',
  },
};

export function getHeroCategoryCopy(category: HeroCategory, lang: AppLanguage = 'en'): HeroCategoryCopy {
  const pack = HERO_EXTRA_I18N[lang] || HERO_EXTRA_I18N.en;
  return {
    mascotCaption: pack.mascotCaptions[category],
    mascotAlt: (title) => `${title} — Moroccan Mate camel mascot`,
    placeTypeLabel: pack.placeTypeLabels[category],
    overallScoreLabel: pack.overallScoreLabel,
    aspectsTitle: pack.aspectsTitle,
    outOfFive: '/ 5',
    visitAndBookTitle: pack.visitAndBookTitle,
    websiteSocialTitle: pack.websiteSocialTitle,
    platformsWord: pack.platformsWord,
    scrollCueText: pack.scrollCues[category],
    openNowFallback: pack.openNowFallback,
    closedNowFallback: pack.closedNowFallback,
    checkHoursFallback: pack.checkHoursFallback,
  };
}

/**
 * Merges populated `reviewsData.sources` with any root-level platform ratings
 * (Google Maps, Tripadvisor, Booking.com, TheFork, Restaurant Guru, GetYourGuide, Viator)
 * without duplicating platforms.
 */
export function buildUnifiedSources(
  listing: any,
  reviewsData?: PlaceReviewsData | null
): SourceRatingSummary[] {
  const map = new Map<ReviewSource, SourceRatingSummary>();

  if (Array.isArray(reviewsData?.sources)) {
    for (const src of reviewsData.sources) {
      if (src && typeof src.rating === 'number' && src.rating > 0) {
        map.set(src.source, src);
      }
    }
  }

  const addFallbackSource = (
    source: ReviewSource,
    rating: unknown,
    count: unknown,
    maxRating: number = 5
  ) => {
    if (map.has(source)) return;
    if (typeof rating === 'number' && rating > 0) {
      map.set(source, {
        source,
        rating,
        maxRating,
        reviewCount: typeof count === 'number' && count > 0 ? count : undefined,
      });
    }
  };

  if (listing) {
    const uiObj = listing.ui || {};
    addFallbackSource(
      'Google Maps',
      listing.googleRating ?? uiObj.googleRating ?? listing.google_rating,
      listing.googleReviewCount ?? uiObj.googleReviewCount ?? listing.reviewCount ?? listing.review_count
    );
    addFallbackSource(
      'Tripadvisor',
      listing.tripadvisorRating ?? uiObj.tripadvisorRating,
      listing.tripadvisorReviewCount ?? uiObj.tripadvisorReviewCount
    );
    addFallbackSource(
      'Booking.com',
      listing.bookingRating ?? uiObj.bookingRating,
      listing.bookingReviewCount ?? uiObj.bookingReviewCount,
      (listing.bookingRating ?? uiObj.bookingRating) > 5 ? 10 : 5
    );
    addFallbackSource(
      'TheFork',
      listing.theforkRating ?? uiObj.theforkRating,
      listing.theforkReviewCount ?? uiObj.theforkReviewCount,
      (listing.theforkRating ?? uiObj.theforkRating) > 5 ? 10 : 5
    );
    addFallbackSource(
      'Restaurant Guru',
      listing.restaurantguruRating ?? uiObj.restaurantguruRating,
      listing.restaurantguruReviewCount ?? uiObj.restaurantguruReviewCount
    );
    addFallbackSource(
      'GetYourGuide',
      listing.getyourguideRating ?? uiObj.getyourguideRating,
      listing.getyourguideReviewCount ?? uiObj.getyourguideReviewCount
    );
    addFallbackSource(
      'Viator',
      listing.viatorRating ?? uiObj.viatorRating,
      listing.viatorReviewCount ?? uiObj.viatorReviewCount
    );
    addFallbackSource(
      'Hotels.com',
      listing.hotelguruRating ?? uiObj.hotelguruRating,
      listing.hotelguruReviewCount ?? uiObj.hotelguruReviewCount
    );
  }

  return Array.from(map.values());
}

const ASPECT_KEYWORDS: Record<HeroCategory, [RegExp, RegExp, RegExp, RegExp]> = {
  eat: [
    /food|dish|tagine|couscous|pastilla|pizza|pasta|salad|meat|lamb|seafood|fish|tea|coffee|pastry|breakfast|lunch|dinner|flavor|taste|delicious|fresh|bread|menu|dessert/i,
    /service|staff|waiter|server|friendly|welcom|hospitality|attentive|host|fast|slow|helpful|english|owner/i,
    /atmosphere|ambian|courtyard|rooftop|terrace|decor|view|sunset|music|garden|vibe|quiet|cozy|interior|setting/i,
    /price|value|worth|bill|portion|expensive|cheap|affordable|cost|dirham|mad|fair|budget/i,
  ],
  sleep: [
    /clean|spotless|tidy|hygiene|bathroom|towel|linen|housekeep/i,
    /location|medina|walk|souk|central|distance|gate|alley|square|access|quiet street/i,
    /comfort|bed|room|sleep|quiet|ac|air|heat|pool|pillow|spacious|rooftop|relax/i,
    /staff|host|welcome|breakfast|tea|helpful|concierge|hospitality|service|friendly/i,
  ],
  things: [
    /experience|amazing|architecture|history|art|cook|tour|class|desert|surf|hammam|view|highlight|memorable|authentic/i,
    /guide|organi|time|punctual|schedule|pickup|english|group|info|explain|ticket|queue/i,
    /safe|easy|walk|crowd|clean|comfortable|stress|calm|accessible|smooth|family|kid/i,
    /price|value|worth|ticket|fee|free|cost|include|expensive|mad|fair/i,
  ],
  shop: [
    /authentic|handmade|artisan|craft|leather|rug|carpet|ceramic|zellige|quality|real|genuine|silk|wood|brass|workshop/i,
    /price|fixed|fair|value|bargain|haggl|negotiate|worth|cost|affordable|mad|scam|pressure/i,
    /staff|owner|friendly|welcome|tea|helpful|no pressure|pushy|explain|hospitality|kind/i,
    /selection|variety|collection|choice|design|pieces|range|beautiful|display|gift/i,
  ],
};

function clampScore(value: number, floor: number, ceil: number): number {
  const clamped = Math.min(ceil, Math.max(floor, value));
  return Math.round(clamped * 10) / 10;
}

function collectNormalizedReviews(listing: any, reviewsData?: PlaceReviewsData | null): SingleReview[] {
  const list: SingleReview[] = [];
  if (Array.isArray(reviewsData?.reviews)) {
    list.push(...reviewsData.reviews);
  }
  if (Array.isArray(listing?.reviews)) {
    for (const r of listing.reviews) {
      if (r && typeof r.text === 'string') {
        list.push({
          author: r.author || 'Traveler',
          text: r.text,
          rating: typeof r.rating === 'number' ? r.rating : undefined,
          postedDate: r.postedDate || '',
          source: r.source || 'Google Maps',
        });
      }
    }
  }
  if (Array.isArray(listing?.recentReviews)) {
    for (const r of listing.recentReviews) {
      if (r && typeof r.text === 'string') {
        list.push({
          author: r.author || 'Traveler',
          text: r.text,
          rating: typeof r.rating === 'number' ? r.rating : undefined,
          postedDate: '',
          source: 'Google Maps',
        });
      }
    }
  }
  if (Array.isArray(listing?.visitorQuotes)) {
    for (const q of listing.visitorQuotes) {
      if (q && typeof q.quote === 'string') {
        list.push({
          author: q.author || 'Traveler',
          text: q.quote,
          rating: typeof q.rating === 'number' ? q.rating : undefined,
          postedDate: '',
          source: 'Tripadvisor',
        });
      }
    }
  }
  return list;
}

function scoreAspectFromReviews(
  reviews: SingleReview[],
  pattern: RegExp,
  baseRating: number
): number | null {
  const matching = reviews.filter((r) => {
    const tagText = Array.isArray(r.tags) ? r.tags.join(' ') : '';
    return pattern.test(`${r.text} ${tagText}`);
  });
  if (matching.length === 0) return null;

  let weightedSum = 0;
  let totalWeight = 0;
  for (const r of matching) {
    let reviewScore =
      typeof r.rating === 'number'
        ? r.rating
        : r.sentiment === 'bad'
          ? Math.max(2.5, baseRating - 0.9)
          : r.sentiment === 'neutral'
            ? Math.max(3.3, baseRating - 0.3)
            : Math.min(5, baseRating + 0.25);

    if (r.sentiment === 'bad' && typeof r.rating !== 'number') reviewScore = Math.max(2.4, baseRating - 1.0);
    weightedSum += reviewScore;
    totalWeight += 1;
  }

  if (totalWeight === 0) return null;
  const reviewAvg = weightedSum / totalWeight;
  // Blend with verified platform average so 1 review doesn't swing wildly
  const weightOnReviews = Math.min(0.65, totalWeight * 0.18);
  return baseRating * (1 - weightOnReviews) + reviewAvg * weightOnReviews;
}

function getWorryToneDelta(listing: any, worryIds: string[]): number {
  const worries = listing?.worries || listing?.ui?.worries;
  if (!Array.isArray(worries)) return 0;
  let delta = 0;
  for (const w of worries) {
    if (!w || typeof w !== 'object') continue;
    if (w.state === 'pending' || w.tag === 'not available') continue;
    if (!worryIds.includes(w.id)) continue;
    if (w.tone === 'good') delta += 0.12;
    if (w.tone === 'caution') delta -= 0.22;
  }
  return delta;
}

export function computeHeroRatingsAndAspects({
  category,
  listing,
  reviewsData,
  lang = 'en',
}: {
  category: HeroCategory;
  listing?: any;
  reviewsData?: PlaceReviewsData | null;
  lang?: AppLanguage;
}): HeroRatingsAndAspectsResult {
  const unifiedSources = buildUnifiedSources(listing, reviewsData);
  const allReviews = collectNormalizedReviews(listing, reviewsData);

  const syntheticData: PlaceReviewsData = {
    sources: unifiedSources,
    reviews: allReviews,
    overallRating: reviewsData?.overallRating,
    totalReviewCount: reviewsData?.totalReviewCount,
  };

  const hasPlatformSources = unifiedSources.length > 0;
  const ratedReviews = allReviews.filter((r) => typeof r.rating === 'number' && r.rating > 0);
  const fallbackRootRating =
    typeof listing?.rating === 'number' && listing.rating > 0 ? listing.rating : 0;

  const hasRatings =
    hasPlatformSources ||
    ratedReviews.length > 0 ||
    fallbackRootRating > 0 ||
    Boolean(reviewsData?.overallRating && reviewsData.overallRating > 0);

  if (!hasRatings) {
    return {
      hasRatings: false,
      averageRating: 0,
      totalCount: 0,
      sources: [],
      aspects: [],
    };
  }

  let { averageRating, totalCount } = computePlaceReviewScore(syntheticData);
  if (!hasPlatformSources && ratedReviews.length === 0 && fallbackRootRating > 0) {
    averageRating = Math.round(fallbackRootRating * 10) / 10;
    totalCount = Number(listing?.reviewCount || listing?.googleReviewCount || 0);
  }

  const labels = (ASPECT_LABELS[category] || ASPECT_LABELS.eat)[lang] || ASPECT_LABELS[category].en;
  const patterns = ASPECT_KEYWORDS[category];

  const base = averageRating;
  const floor = Math.max(1.0, base - 0.65);
  const ceil = Math.min(5.0, base + 0.4);

  const reviewDriven = patterns.map((pat) => scoreAspectFromReviews(allReviews, pat, base));

  let rawScores: [number, number, number, number];

  if (category === 'sleep') {
    const ts = listing?.trustScores;
    const fromTrust = (val: unknown) =>
      typeof val === 'number' && val > 0 ? Math.min(5, Math.max(1, val > 5 ? val / 2 : val)) : null;

    const cleanScore = fromTrust(ts?.cleanliness) ?? reviewDriven[0] ?? base + 0.1;
    const locScore =
      fromTrust(ts?.location) ??
      reviewDriven[1] ??
      base + (listing?.nearMedina || listing?.nearBeach ? 0.15 : 0);
    const comfortScore =
      fromTrust(ts?.comfort) ??
      reviewDriven[2] ??
      base + (listing?.hasAC && listing?.hasEnsuite ? 0.05 : -0.05);
    const staffScore =
      fromTrust(ts?.staff) ??
      reviewDriven[3] ??
      base + (listing?.has24hReception || listing?.hasBreakfast ? 0.1 : 0);

    rawScores = [
      clampScore(cleanScore, 1, 5),
      clampScore(locScore, 1, 5),
      clampScore(comfortScore, 1, 5),
      clampScore(staffScore, 1, 5),
    ];
  } else if (category === 'eat') {
    const filter = listing?.filter || listing || {};
    const quiz = listing?.quiz || listing || {};
    const nearScenic = Boolean(filter.nearMedina || filter.nearBeach || listing?.nearMedina || listing?.nearBeach);
    const hasEnglish = Boolean(filter.hasEnglishStaff || listing?.hasEnglishStaff);
    const lifestyle = quiz.lifestyle || listing?.lifestyle;

    const foodScore =
      (reviewDriven[0] ?? base + 0.1) +
      getWorryToneDelta(listing, ['culinary-authenticity', 'health-safety']);
    const serviceScore =
      (reviewDriven[1] ?? base + (hasEnglish ? 0.05 : -0.1)) +
      getWorryToneDelta(listing, ['service-expectations']);
    const atmoScore =
      (reviewDriven[2] ?? base + (nearScenic ? 0.12 : 0)) +
      getWorryToneDelta(listing, ['comfort-environment']);
    const valueFallback =
      lifestyle === 'lean' ? Math.min(5, base + 0.2) : lifestyle === 'premium' ? base - 0.15 : base;
    const valueScore =
      (reviewDriven[3] ?? valueFallback) +
      getWorryToneDelta(listing, ['financial-trust']);

    rawScores = [
      clampScore(foodScore, floor, ceil),
      clampScore(serviceScore, floor, ceil),
      clampScore(atmoScore, floor, ceil),
      clampScore(valueScore, floor, ceil),
    ];
  } else if (category === 'things') {
    const safetyLvl = typeof listing?.safetyLevel === 'number' ? listing.safetyLevel : 4;
    const expScore =
      (reviewDriven[0] ?? base + 0.1) +
      getWorryToneDelta(listing, ['activity-authenticity']);
    const orgScore =
      (reviewDriven[1] ?? base + (listing?.hasEnglishGuide || listing?.hasLocalGuide ? 0.05 : -0.05)) +
      getWorryToneDelta(listing, ['activity-scams']);
    const safetyScore =
      (reviewDriven[2] ?? (safetyLvl >= 5 ? Math.min(5, base + 0.1) : base - 0.1)) +
      getWorryToneDelta(listing, ['activity-safety', 'activity-difficulty']);
    const price = Number(listing?.pricing?.price ?? listing?.entryPrice ?? listing?.price ?? 0);
    const valScore =
      (reviewDriven[3] ?? (price === 0 ? Math.min(5, base + 0.25) : base)) +
      getWorryToneDelta(listing, ['activity-pricing']);

    rawScores = [
      clampScore(expScore, floor, ceil),
      clampScore(orgScore, floor, ceil),
      clampScore(safetyScore, floor, ceil),
      clampScore(valScore, floor, ceil),
    ];
  } else {
    // shop
    const authScore =
      (reviewDriven[0] ?? base + (listing?.isVerified || (listing?.authenticitySeals?.length || 0) > 0 ? 0.15 : 0)) +
      getWorryToneDelta(listing, ['shop-authenticity', 'authenticity']);
    const pricingModel = listing?.pricingModel;
    const priceScore =
      (reviewDriven[1] ?? base + (pricingModel === 'fixed' ? 0.18 : pricingModel === 'mixed' ? 0.04 : -0.12)) +
      getWorryToneDelta(listing, ['shop-scams', 'shop-pricing']);
    const hospScore =
      (reviewDriven[2] ?? base + (listing?.isLocalFavorite ? 0.1 : 0)) +
      getWorryToneDelta(listing, ['shop-pressure']);
    const selCount = Array.isArray(listing?.productCategories) ? listing.productCategories.length : 0;
    const selScore = reviewDriven[3] ?? base + (selCount >= 3 ? 0.1 : 0);

    rawScores = [
      clampScore(authScore, floor, ceil),
      clampScore(priceScore, floor, ceil),
      clampScore(hospScore, floor, ceil),
      clampScore(selScore, floor, ceil),
    ];
  }

  const aspectIds: Record<HeroCategory, [string, string, string, string]> = {
    eat: ['food', 'service', 'atmosphere', 'value'],
    sleep: ['cleanliness', 'location', 'comfort', 'hospitality'],
    things: ['experience', 'organization', 'safety', 'value'],
    shop: ['authenticity', 'pricing', 'hospitality', 'selection'],
  };

  return {
    hasRatings: true,
    averageRating: Math.round(averageRating * 10) / 10,
    totalCount,
    sources: unifiedSources,
    aspects: rawScores.map((score, i) => ({
      id: aspectIds[category][i],
      label: labels[i],
      score,
    })),
  };
}

/**
 * Extracts crisp, human-readable place specialty / category types
 * (e.g., Eat: ['Moroccan', 'Pizza'], Sleep: ['Riad', 'Medina Heart'],
 *  Things: ['Cooking Class', 'Gastronomy'], Shop: ['Cooperative', 'Ceramics']).
 */
export function extractHeroPlaceTypes({
  category,
  listing,
  lang = 'en',
}: {
  category: HeroCategory;
  listing?: any;
  lang?: AppLanguage;
}): string[] {
  if (!listing) return [];
  const results: string[] = [];
  const pushUnique = (val?: string | null) => {
    if (!val) return;
    const cleaned = val.trim();
    if (!cleaned || cleaned.toLowerCase() === 'not available' || cleaned.toLowerCase() === 'not-available') return;
    if (!results.some((r) => r.toLowerCase() === cleaned.toLowerCase())) {
      results.push(cleaned);
    }
  };

  if (category === 'eat') {
    const quiz = listing.quiz || {};
    const foodStyles: string[] = Array.isArray(quiz.foodStyles)
      ? quiz.foodStyles
      : Array.isArray(listing.foodStyles)
        ? listing.foodStyles
        : [];
    for (const style of foodStyles) {
      pushUnique(localizeCuisineLabel(String(style), lang));
      if (results.length >= 3) break;
    }

    const expTypes: string[] = Array.isArray(quiz.experienceTypes)
      ? quiz.experienceTypes
      : Array.isArray(listing.experienceTypes)
        ? listing.experienceTypes
        : [];
    if (results.length < 3 && expTypes[0]) {
      pushUnique(
        String(expTypes[0])
          .replace(/-/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase())
      );
    }
  } else if (category === 'sleep') {
    const stayType = listing.type
      ? String(listing.type).replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
      : undefined;
    pushUnique(stayType);
    if (listing.locationFeel) {
      const formattedFeel = String(listing.locationFeel)
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
      const normalizeStr = (s: string) =>
        s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      const neighborhoodNormalized = normalizeStr(String(listing.neighborhood || ''));
      const feelKeyword = normalizeStr(formattedFeel).split(' ')[0];
      if (!feelKeyword || !neighborhoodNormalized.includes(feelKeyword)) {
        pushUnique(formattedFeel);
      }
    }
  } else if (category === 'things') {
    pushUnique(listing.activity_type);
    pushUnique(listing.category);
    if (results.length === 0 && Array.isArray(listing.tags)) {
      pushUnique(
        String(listing.tags[0])
          .replace(/-/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase())
      );
    }
  } else if (category === 'shop') {
    const shopType = listing.type
      ? String(listing.type).replace(/_/g, ' ').replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
      : undefined;
    pushUnique(shopType || listing.category);
    const products: string[] = Array.isArray(listing.productCategories) ? listing.productCategories : [];
    for (const p of products) {
      pushUnique(String(p));
      if (results.length >= 3) break;
    }
  }

  return results.slice(0, 3);
}
