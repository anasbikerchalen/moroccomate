/**
 * STAY ADAPTER — Bridge between collected sleep listings and the new
 * modular Stay template schema (Finder website).
 * -------------------------------------------------------------------
 * Converts every existing SleepListing (hand-collected, real data — never
 * regenerated) into the template's StayListing shape:
 *   location + coordinates, walking_distance (proximity engine),
 *   traditional_spaces (reusable feature library), room_details,
 *   structured amenities, policies & payments, visibility flags.
 *
 * Also exposes small helpers the Finder cards and Quiz use to read the
 * new structured fields in one place.
 */
import type { StayListing, PropertyType, NearbyPlace, PropertyFeature, RoomDetails } from '../types/stay';
import type { PlaceReviewsData, SourceRatingSummary } from '../types/reviews';
import { getWalkingDistancePlaces } from './proximityEngine';
import { cityMap } from '../data/cities';
import type { AppLanguage } from '../utils/localeRouting';
import { getPlaceUiCopy, localizeCityName } from '../data/placeUiI18n';
import { isOtaBookingUrl } from '../utils/stayAffiliate';
import { buildDirectionsUrl } from '../utils/mapsUrls';

// ---------------------------------------------------------------
// Property type mapping (old AccommodationType → template PropertyType)
// ---------------------------------------------------------------
const PROPERTY_TYPE_MAP: Record<string, PropertyType> = {
  riad: 'Riad',
  dar: 'Dar',
  'desert-camp': 'Desert Camp',
  kasbah: 'Kasbah',
  hotel: 'Hotel',
  guesthouse: 'Guesthouse',
  hostel: 'Hostel',
  lodge: 'Lodge',
  resort: 'Resort',
  apartment: 'Apartment',
  villa: 'Villa'
};

export function mapPropertyType(type?: string): PropertyType {
  return PROPERTY_TYPE_MAP[(type || '').toLowerCase()] || 'Guesthouse';
}

/** City display name from the site's own city registry. */
export function getCityName(cityId?: string): string {
  const city = cityId ? cityMap[cityId] : null;
  if (city?.name) return String(city.name);
  if (!cityId) return 'Morocco';
  return cityId.charAt(0).toUpperCase() + cityId.slice(1).replace(/_/g, ' ');
}

/** City center coordinates from the site's own city registry. */
export function getCityCenter(cityId?: string): { lat: number; lng: number } {
  const city = cityId ? cityMap[cityId] : null;
  if (city && typeof city.lat === 'number' && typeof city.lon === 'number') {
    return { lat: city.lat, lng: city.lon };
  }
  return { lat: 31.6295, lng: -7.9811 };
}

// ---------------------------------------------------------------
// Reusable feature library — Traditional Spaces
// ---------------------------------------------------------------
const FEATURE_LIBRARY: Record<string, PropertyFeature> = {
  patio: {
    id: 'feature-patio',
    name: 'Central patio',
    category: 'Traditional Space',
    description: 'A quiet open-air courtyard with traditional zellige tiles and greenery.',
    icon: 'central-patio'
  },
  courtyard: {
    id: 'feature-courtyard',
    name: 'Shaded courtyard',
    category: 'Traditional Space',
    description: 'A cool place to sit during the warmest part of the day.',
    icon: 'shaded-courtyard'
  },
  rooftop: {
    id: 'feature-rooftop',
    name: 'Sunny rooftop terrace',
    category: 'Traditional Space',
    description: 'Open views, morning sunlight and a place to relax after exploring.',
    icon: 'sunny-rooftop'
  },
  pool: {
    id: 'feature-pool',
    name: 'Swimming pool',
    category: 'Wellness & Relaxation',
    description: 'A pool to cool off between explorations.',
    icon: 'swimming-pool'
  },
  hammam: {
    id: 'feature-hammam',
    name: 'Hammam & spa',
    category: 'Wellness & Relaxation',
    description: 'Traditional Moroccan steam bath and scrub on site.',
    icon: 'hammam'
  },
  garden: {
    id: 'feature-garden',
    name: 'Garden grounds',
    category: 'Outdoor & Nature',
    description: 'Landscaped garden areas and outdoor greenery on the property.',
    icon: 'garden'
  },
  campfire: {
    id: 'feature-campfire',
    name: 'Campfire area',
    category: 'Dining & Social',
    description: 'Evening gathering hearth with Berber drumming and storytelling.',
    icon: 'campfire'
  },
  stargazing: {
    id: 'feature-stargazing',
    name: 'Stargazing terrace',
    category: 'Outdoor & Nature',
    description: 'Unpolluted night sky viewing from the property.',
    icon: 'stargazing'
  },
  beach: {
    id: 'feature-beach',
    name: 'Direct beach access',
    category: 'Outdoor & Nature',
    description: 'A short walk takes you straight to the shoreline.',
    icon: 'beach-access'
  },
  salon: {
    id: 'feature-salon',
    name: 'Traditional salon',
    category: 'Common Area',
    description: 'Moroccan seating area with ornate cedar ceilings.',
    icon: 'traditional-salon'
  }
};

const FEATURE_LIBRARY_I18N: Record<
  AppLanguage,
  Record<string, PropertyFeature>
> = {
  en: FEATURE_LIBRARY,
  fr: {
    patio: { id: 'feature-patio', name: 'Patio central', category: 'Espace traditionnel', description: 'Un patio calme à ciel ouvert orné de zelliges traditionnels et de verdure.', icon: 'central-patio' },
    courtyard: { id: 'feature-courtyard', name: 'Cour ombragée', category: 'Espace traditionnel', description: 'Un coin frais pour se reposer aux heures les plus chaudes.', icon: 'shaded-courtyard' },
    rooftop: { id: 'feature-rooftop', name: 'Terrasse ensoleillée', category: 'Espace traditionnel', description: 'Vue dégagée, soleil du matin et espace détente en fin de journée.', icon: 'sunny-rooftop' },
    pool: { id: 'feature-pool', name: 'Piscine', category: 'Bien-être & Détente', description: 'Un bassin pour se rafraîchir entre deux découvertes.', icon: 'swimming-pool' },
    hammam: { id: 'feature-hammam', name: 'Hammam & spa', category: 'Bien-être & Détente', description: 'Bain de vapeur marocain traditionnel et gommage sur place.', icon: 'hammam' },
    garden: { id: 'feature-garden', name: 'Jardin', category: 'Extérieur & Nature', description: 'Espaces verts et jardins aménagés au sein de l’établissement.', icon: 'garden' },
    campfire: { id: 'feature-campfire', name: 'Espace feu de camp', category: 'Dîner & Convivialité', description: 'Soirées conviviales autour du feu avec percussions et récits locaux.', icon: 'campfire' },
    stargazing: { id: 'feature-stargazing', name: 'Terrasse d’observation', category: 'Extérieur & Nature', description: 'Observation du ciel étoilé sans pollution lumineuse.', icon: 'stargazing' },
    beach: { id: 'feature-beach', name: 'Accès direct plage', category: 'Extérieur & Nature', description: 'Quelques pas mènent directement au bord de l’océan.', icon: 'beach-access' },
    salon: { id: 'feature-salon', name: 'Salon marocain', category: 'Espace commun', description: 'Salon traditionnel aux plafonds en cèdre sculpté.', icon: 'traditional-salon' },
  },
  es: {
    patio: { id: 'feature-patio', name: 'Patio central', category: 'Espacio tradicional', description: 'Un tranquilo patio abierto con azulejos zellige tradicionales y vegetación.', icon: 'central-patio' },
    courtyard: { id: 'feature-courtyard', name: 'Patio sombreado', category: 'Espacio tradicional', description: 'Un rincón fresco para descansar durante las horas de más calor.', icon: 'shaded-courtyard' },
    rooftop: { id: 'feature-rooftop', name: 'Azotea soleada', category: 'Espacio tradicional', description: 'Vistas abiertas, sol de mañana y lugar perfecto para relajarse.', icon: 'sunny-rooftop' },
    pool: { id: 'feature-pool', name: 'Piscina', category: 'Bienestar y Relax', description: 'Una piscina para refrescarse entre visitas.', icon: 'swimming-pool' },
    hammam: { id: 'feature-hammam', name: 'Hammam y spa', category: 'Bienestar y Relax', description: 'Baño de vapor marroquí tradicional y exfoliación en el alojamiento.', icon: 'hammam' },
    garden: { id: 'feature-garden', name: 'Jardín', category: 'Exterior y Naturaleza', description: 'Zonas ajardinadas y vegetación exterior en la propiedad.', icon: 'garden' },
    campfire: { id: 'feature-campfire', name: 'Zona de hoguera', category: 'Cenas y Ambiente', description: 'Veladas junto al fuego con música tradicional bereber.', icon: 'campfire' },
    stargazing: { id: 'feature-stargazing', name: 'Terraza astronómica', category: 'Exterior y Naturaleza', description: 'Observación de estrellas bajo cielos despejados.', icon: 'stargazing' },
    beach: { id: 'feature-beach', name: 'Acceso directo a la playa', category: 'Exterior y Naturaleza', description: 'Un corto paseo lleva directamente hasta la orilla.', icon: 'beach-access' },
    salon: { id: 'feature-salon', name: 'Salón tradicional', category: 'Zona común', description: 'Salón marroquí con techos artesanales de cedro.', icon: 'traditional-salon' },
  },
  de: {
    patio: { id: 'feature-patio', name: 'Zentraler Patio', category: 'Traditioneller Bereich', description: 'Ruhiger Innenhof unter freiem Himmel mit Zellige-Fliesen und Pflanzen.', icon: 'central-patio' },
    courtyard: { id: 'feature-courtyard', name: 'Schattiger Innenhof', category: 'Traditioneller Bereich', description: 'Ein kühler Rückzugsort für die wärmsten Stunden des Tages.', icon: 'shaded-courtyard' },
    rooftop: { id: 'feature-rooftop', name: 'Sonnige Dachterrasse', category: 'Traditioneller Bereich', description: 'Freier Ausblick, Morgensonne und Entspannung nach dem Stadtbummel.', icon: 'sunny-rooftop' },
    pool: { id: 'feature-pool', name: 'Swimmingpool', category: 'Wellness & Entspannung', description: 'Ein Pool zur Erfrischung zwischen Ihren Ausflügen.', icon: 'swimming-pool' },
    hammam: { id: 'feature-hammam', name: 'Hammam & Spa', category: 'Wellness & Entspannung', description: 'Traditionelles marokkanisches Dampfbad und Peeling vor Ort.', icon: 'hammam' },
    garden: { id: 'feature-garden', name: 'Gartenanlage', category: 'Außenbereich & Natur', description: 'Gepflegte Gartenbereiche und Grünflächen auf dem Gelände.', icon: 'garden' },
    campfire: { id: 'feature-campfire', name: 'Lagerfeuerplatz', category: 'Essen & Geselligkeit', description: 'Abendliche Runde am Feuer mit Berber-Trommeln und Geschichten.', icon: 'campfire' },
    stargazing: { id: 'feature-stargazing', name: 'Sternenterrasse', category: 'Außenbereich & Natur', description: 'Klarer Nachthimmel ohne Lichtverschmutzung direkt vom Haus aus.', icon: 'stargazing' },
    beach: { id: 'feature-beach', name: 'Direkter Strandzugang', category: 'Außenbereich & Natur', description: 'Nur wenige Schritte bis direkt an die Atlantikküste.', icon: 'beach-access' },
    salon: { id: 'feature-salon', name: 'Traditioneller Salon', category: 'Gemeinschaftsbereich', description: 'Marokkanischer Aufenthaltsraum mit kunstvollen Zedernholzdecken.', icon: 'traditional-salon' },
  },
  ar: {
    patio: { id: 'feature-patio', name: 'فناء مركزي', category: 'فضاء تقليدي', description: 'فناء هادئ مفتوح للسماء مزين بالزليج المغربي والنباتات.', icon: 'central-patio' },
    courtyard: { id: 'feature-courtyard', name: 'فناء مظلل', category: 'فضاء تقليدي', description: 'ركن منعش للجلوس والاسترخاء خلال ساعات الظهيرة.', icon: 'shaded-courtyard' },
    rooftop: { id: 'feature-rooftop', name: 'تراس مشمس على السطح', category: 'فضاء تقليدي', description: 'إطلالة مفتوحة وأجواء مثالية للاسترخاء صباحاً ومساءً.', icon: 'sunny-rooftop' },
    pool: { id: 'feature-pool', name: 'مسبح', category: 'الاستجمام والعافية', description: 'مسبح للانتعاش والاسترخاء بين الجولات.', icon: 'swimming-pool' },
    hammam: { id: 'feature-hammam', name: 'حمام تقليدي وسبا', category: 'الاستجمام والعافية', description: 'حمام بخار مغربي أصيل وعلاجات تقشير وتدليك في الموقع.', icon: 'hammam' },
    garden: { id: 'feature-garden', name: 'حديقة', category: 'الطبيعة والفضاء الخارجي', description: 'مساحات خضراء وحديقة خارجية ضمن مرافق الإقامة.', icon: 'garden' },
    campfire: { id: 'feature-campfire', name: 'جلسة نار مسائية', category: 'سهرات وضيافة', description: 'تجمع مسائي دافئ مع الإيقاعات الأمازيغية الأصيلة.', icon: 'campfire' },
    stargazing: { id: 'feature-stargazing', name: 'تراس لمراقبة النجوم', category: 'الطبيعة والفضاء الخارجي', description: 'سماء صافية ومثالية لتأمل النجوم ليلاً.', icon: 'stargazing' },
    beach: { id: 'feature-beach', name: 'وصول مباشر للشاطئ', category: 'الطبيعة والفضاء الخارجي', description: 'خطوات قليلة تفصلك مباشرة عن رمال الشاطئ.', icon: 'beach-access' },
    salon: { id: 'feature-salon', name: 'صالون مغربي تقليدي', category: 'فضاء مشترك', description: 'جلسة مغربية أصيلة بسقف من خشب الأرز المنقوش.', icon: 'traditional-salon' },
  },
};

/**
 * Derive the stay's traditional spaces from what the property really has
 * (booleans + collected room features + property type). No invented features.
 */
function deriveTraditionalSpaces(listing: any, lang: AppLanguage = 'en'): PropertyFeature[] {
  const lib = FEATURE_LIBRARY_I18N[lang] || FEATURE_LIBRARY;
  const spaces: PropertyFeature[] = [];
  const haystack: string = [
    ...(listing.amenities || []),
    ...(listing.roomFeatures || []),
    ...(listing.vibeTags || [])
  ].join(' ').toLowerCase();

  const type = String(listing.type || '').toLowerCase();

  if (type === 'riad' || type === 'dar') {
    spaces.push(lib.patio, lib.courtyard);
  } else if (type === 'kasbah') {
    spaces.push(lib.courtyard);
  } else if (type === 'desert-camp') {
    spaces.push(lib.campfire, lib.stargazing);
  }
  if (listing.hasRooftop) spaces.push(lib.rooftop);
  if (listing.hasPool || haystack.includes('pool')) spaces.push(lib.pool);
  if (haystack.includes('hammam') || haystack.includes('spa')) spaces.push(lib.hammam);
  if (haystack.includes('garden')) spaces.push(lib.garden);
  if (listing.nearBeach) spaces.push(lib.beach);
  if (haystack.includes('salon')) spaces.push(lib.salon);

  // Deduplicate and cap for a clean, minimal grid
  const seen = new Set<string>();
  return spaces
    .filter((s) => (seen.has(s.id) ? false : (seen.add(s.id), true)))
    .slice(0, 6);
}

// ---------------------------------------------------------------
// Room details (beds, bathroom, view, sleeps)
// ---------------------------------------------------------------
const BED_TYPE_MAP: Record<string, string> = {
  'king-size': 'King',
  kings: 'King',
  king: 'King',
  'queen-size': 'Queen',
  queens: 'Queen',
  queen: 'Queen',
  doubles: 'Double',
  double: 'Double',
  singles: 'Single',
  single: 'Single',
  bunks: 'Bunk',
  bunk: 'Bunk',
  twins: 'Twin',
  twin: 'Twin',
  'sofa beds': 'Sofa Bed',
  'sofa bed': 'Sofa Bed',
  sofas: 'Sofa Bed',
  sofa: 'Sofa Bed',
  'canapés-lits': 'Sofa Bed',
  'canapé-lit': 'Sofa Bed',
  'sofás cama': 'Sofa Bed',
  'sofá cama': 'Sofa Bed',
  schlafsofas: 'Sofa Bed',
  schlafsofa: 'Sofa Bed',
  'lits double': 'Double',
  'lit double': 'Double',
  'lits simples': 'Single',
  'lit simple': 'Single',
  'lits jumeaux': 'Twin',
  jumeaux: 'Twin',
  superposés: 'Bunk',
  superposé: 'Bunk',
  dobles: 'Double',
  doble: 'Double',
  individuales: 'Single',
  individual: 'Single',
  simples: 'Single',
  simple: 'Single',
  literas: 'Bunk',
  litera: 'Bunk',
  doppelbetten: 'Double',
  doppelbett: 'Double',
  doppel: 'Double',
  einzelbetten: 'Single',
  einzelbett: 'Single',
  einzel: 'Single',
  etagenbetten: 'Bunk',
  etagenbett: 'Bunk',
  'أسرّة أريكة': 'Sofa Bed',
  'أريكة سرير': 'Sofa Bed',
  أرائك: 'Sofa Bed',
  أريكة: 'Sofa Bed',
  كينغ: 'King',
  كوين: 'Queen',
  مزدوجة: 'Double',
  مزدوج: 'Double',
  توأم: 'Twin',
  طابقين: 'Bunk',
  بطابقين: 'Bunk',
  فردية: 'Single',
  فردي: 'Single',
};

function parseBeds(bedsString?: string): { bed_type: any; quantity: number }[] {
  if (!bedsString) return [{ bed_type: 'Double', quantity: 1 }];
  const beds: { bed_type: any; quantity: number }[] = [];
  const matches = bedsString.matchAll(
    /(\d+)?\s*[x×]?\s*(?:(?:lits?|camas?|سرير|أسرة|أسرّة)\s+)?(king-size|queen-size|sofa beds|sofa bed|canapés-lits|canapé-lit|sofás cama|sofá cama|schlafsofas|schlafsofa|lits double|lit double|lits simples|lit simple|lits jumeaux|doppelbetten|doppelbett|einzelbetten|einzelbett|etagenbetten|etagenbett|individuales|أسرّة أريكة|أريكة سرير|kings|king|queens|queen|doubles|double|singles|single|bunks|bunk|twins|twin|sofas|sofa|dobles|doble|doppel|einzel|individual|simples|simple|jumeaux|superposés|superposé|literas|litera|أرائك|أريكة|كينغ|كوين|مزدوجة|مزدوج|توأم|طابقين|بطابقين|فردية|فردي)/gi
  );
  for (const m of matches) {
    const bedType = BED_TYPE_MAP[m[2].toLowerCase()] || 'Double';
    const quantity = m[1] ? parseInt(m[1], 10) : 1;
    const existing = beds.find((b) => b.bed_type === bedType);
    if (existing) existing.quantity += quantity;
    else beds.push({ bed_type: bedType, quantity });
  }
  return beds.length ? beds : [{ bed_type: 'Double', quantity: 1 }];
}

function parseViewType(view?: string, listing?: any): { view_type: any; view_label?: string } {
  if (view) {
    const v = view.toLowerCase();
    if (/sea|ocean|mer|mar\b|meer|atlant|بحر|محيط/.test(v)) return { view_type: 'sea', view_label: view };
    if (/mountain|montagne|montaña|berg|جبل/.test(v)) return { view_type: 'mountain', view_label: view };
    if (/desert|dune|désert|desierto|wüste|صحراء/.test(v)) return { view_type: 'desert', view_label: view };
    if (/pool|piscine|piscina|مسبح/.test(v)) return { view_type: 'pool', view_label: view };
    if (/garden|jardin|jardín|garten|حديقة/.test(v)) return { view_type: 'garden', view_label: view };
    if (/city|skyline|ville|ciudad|stadt|مدينة/.test(v)) return { view_type: 'city', view_label: view };
    if (/street|rue|calle|straße|شارع/.test(v)) return { view_type: 'street', view_label: view };
    if (/courtyard|patio|innen|فناء/.test(v)) return { view_type: 'courtyard', view_label: view };
    return { view_type: 'courtyard', view_label: view };
  }

  // Sensible fallback inference from verified listing attributes instead of forcing 'courtyard' on beachfront resorts
  const features = [
    ...(Array.isArray(listing?.roomFeatures) ? listing.roomFeatures : []),
    ...(Array.isArray(listing?.amenities) ? listing.amenities : []),
  ]
    .join(' ')
    .toLowerCase();

  if (listing?.nearBeach || features.includes('sea-view') || features.includes('ocean-view')) {
    return { view_type: 'sea', view_label: undefined };
  }
  if (features.includes('mountain-view')) return { view_type: 'mountain', view_label: undefined };
  if (String(listing?.type || '').toLowerCase() === 'desert-camp') return { view_type: 'desert', view_label: undefined };
  if (features.includes('garden-view') || features.includes('garden')) return { view_type: 'garden', view_label: undefined };
  if (listing?.hasPool || features.includes('pool-view')) return { view_type: 'pool', view_label: undefined };
  if (features.includes('courtyard-view') || listing?.nearMedina) return { view_type: 'courtyard', view_label: undefined };

  const propType = String(listing?.type || '').toLowerCase();
  if (propType === 'hotel' || propType === 'apartment' || propType === 'hostel') {
    return { view_type: 'city', view_label: undefined };
  }
  return { view_type: 'courtyard', view_label: undefined };
}

function estimateBedGuestCapacity(
  beds: { bed_type: string; quantity: number }[],
  rawBedsString?: string
): number {
  const capacityBeds =
    rawBedsString && /\s*(?:\bor\b|\bou\b|\boder\b|\bo\b|أو|\/)\s*/i.test(rawBedsString)
      ? parseBeds(rawBedsString.split(/\s*(?:\bor\b|\bou\b|\boder\b|\bo\b|أو|\/)\s*/i)[0]?.trim() || rawBedsString)
      : beds;
  let total = 0;
  for (const b of capacityBeds) {
    const qty = Math.max(1, Number(b.quantity) || 1);
    const bt = String(b.bed_type || 'Double');
    if (bt === 'King' || bt === 'Queen' || bt === 'Double' || bt === 'Bunk') {
      total += 2 * qty;
    } else {
      // Twin, Single, and Sofa Bed sleep 1 person each
      total += qty;
    }
  }
  return Math.max(1, total);
}

const DEFAULT_ROOM_NAME_I18N: Record<AppLanguage, string> = {
  en: 'Standard Double Room',
  fr: 'Chambre Double Standard',
  es: 'Habitación Doble Estándar',
  de: 'Standard-Doppelzimmer',
  ar: 'غرفة مزدوجة قياسية',
};

const MAD_STORED_SLEEP_CITIES = new Set([
  'dakhla',
  'el_jadida',
  'merzouga',
  'mhamid',
  'ouzoud',
  'taghazout',
  'taroudant_tafraoute',
  'tetouan_martil',
  'todra_dades',
]);

/**
 * True when a sleep listing city stores `pricePerNight` and `roomTypes[].price`
 * directly in Moroccan Dirhams (MAD) rather than EUR.
 * Values < 120 in mixed cities (e.g. Riad Salt River Martil at 55) are treated as EUR.
 */
export function isMadStoredSleepPrice(rawPrice: unknown, city?: string): boolean {
  const n = Number(rawPrice);
  if (!Number.isFinite(n) || n <= 0) return false;
  const c = String(city || '').toLowerCase();
  if (!MAD_STORED_SLEEP_CITIES.has(c)) return false;
  return n >= 120;
}

function sanitizeStayPriceEur(rawPrice: unknown, city?: string): number | undefined {
  const n = Number(rawPrice);
  if (!Number.isFinite(n) || n <= 0) return undefined;
  if (isMadStoredSleepPrice(n, city)) {
    return Math.round(n / 10.8);
  }
  if (n < 12) {
    return Math.round(n * 10);
  }
  return Math.round(n);
}

function mapSingleRoom(listing: any, roomType: any, lang: AppLanguage): RoomDetails {
  const ui = getPlaceUiCopy(lang);
  const beds = parseBeds(roomType?.beds);
  const bedCapacity = estimateBedGuestCapacity(beds, roomType?.beds);
  const roomNameStr = String(roomType?.name || DEFAULT_ROOM_NAME_I18N[lang]);
  const isFamilyOrSuite = /family|famil|suite|villa|apartment|apartement|appartement|triple|quad|dorm|2[- ]?bed|two[- ]?bed|duplex|bungalow/i.test(roomNameStr);
  const isStandardDoubleOrTwin = /double|twin|standard|superior|classic|deluxe/i.test(roomNameStr) && !isFamilyOrSuite;
  const isStrictlySingle = /\bsingle\b/i.test(roomNameStr) && !/double|twin|family|suite|triple|quad/i.test(roomNameStr);
  const groupTypes: string[] = Array.isArray(listing?.groupTypes) ? listing.groupTypes : [];
  const groupCap = groupTypes.includes('large-groups') ? 6 : groupTypes.includes('family') || groupTypes.includes('families') ? 4 : 2;
  const inferredCap = isStrictlySingle
    ? 1
    : isStandardDoubleOrTwin
      ? Math.min(Math.max(bedCapacity, 2), 2)
      : isFamilyOrSuite
        ? Math.max(bedCapacity, /triple/i.test(roomNameStr) ? 3 : /quad/i.test(roomNameStr) ? 4 : groupCap)
        : bedCapacity;

  const view = parseViewType(roomType?.view, listing);
  const ensuite = listing?.hasEnsuite !== undefined ? listing.hasEnsuite : String(listing?.type || '').toLowerCase() !== 'hostel';

  return {
    room_name: roomNameStr,
    beds,
    bathroom_type: (ensuite ? 'private' : 'shared') as 'private' | 'shared',
    bathroom_label: ensuite ? ui.stay.rooms.privateBathroom : ui.stay.rooms.sharedBathroom,
    view_type: view.view_type,
    view_label: view.view_label,
    max_guests: roomType?.max_guests || inferredCap,
    room_size_sqm: roomType?.size ? parseInt(String(roomType.size)) || undefined : undefined,
    room_price_eur: sanitizeStayPriceEur(roomType?.price, listing?.city),
    urgent_text: typeof roomType?.urgentText === 'string' && roomType.urgentText.trim() ? roomType.urgentText.trim() : undefined,
  };
}

function deriveRoomTypes(listing: any, lang: AppLanguage = 'en'): RoomDetails[] {
  const roomTypesList = Array.isArray(listing?.roomTypes) ? listing.roomTypes : [];
  if (roomTypesList.length === 0) {
    return [];
  }
  return roomTypesList.map((rt: any) => mapSingleRoom(listing, rt, lang));
}

function deriveRoomDetails(listing: any, lang: AppLanguage = 'en'): RoomDetails {
  const roomTypesList = Array.isArray(listing?.roomTypes) ? listing.roomTypes : [];
  return mapSingleRoom(listing, roomTypesList[0] || {}, lang);
}



// ---------------------------------------------------------------
// Structured amenities, policies & visibility
// ---------------------------------------------------------------
const EXTRA_SERVICE_NAMES_I18N: Record<
  AppLanguage,
  { airport: string; luggage: string; laundry: string; roomService: string; extraBlankets: string; wifiNone: string }
> = {
  en: { airport: 'Airport transfer', luggage: 'Luggage storage', laundry: 'Laundry service', roomService: 'Room service', extraBlankets: 'Extra blankets', wifiNone: 'Wi-Fi not confirmed' },
  fr: { airport: 'Transfert aéroport', luggage: 'Bagagerie', laundry: 'Blanchisserie', roomService: 'Service en chambre', extraBlankets: 'Couvertures supplémentaires', wifiNone: 'Wi-Fi non confirmé' },
  es: { airport: 'Traslado al aeropuerto', luggage: 'Consigna de equipaje', laundry: 'Servicio de lavandería', roomService: 'Servicio de habitaciones', extraBlankets: 'Mantas adicionales', wifiNone: 'Wi-Fi no confirmado' },
  de: { airport: 'Flughafentransfer', luggage: 'Gepäckaufbewahrung', laundry: 'Wäscheservice', roomService: 'Zimmerservice', extraBlankets: 'Zusätzliche Decken', wifiNone: 'WLAN nicht bestätigt' },
  ar: { airport: 'نقل من وإلى المطار', luggage: 'حفظ الأمتعة', laundry: 'خدمة غسيل الملابس', roomService: 'خدمة الغرف', extraBlankets: 'أغطية إضافية', wifiNone: 'توفر الواي فاي غير مؤكد' },
};

function deriveAmenities(listing: any, lang: AppLanguage = 'en') {
  const ui = getPlaceUiCopy(lang);
  const svcI18n = EXTRA_SERVICE_NAMES_I18N[lang];
  const amenitiesList: string[] = Array.isArray(listing?.amenities) ? listing.amenities : [];
  const tagsList: string[] = Array.isArray(listing?.tags) ? listing.tags : [];
  const haystack = [...amenitiesList, ...tagsList].join(' ').toLowerCase();
  const highlightsText = [
    listing?.reviewHighlights?.business,
    listing?.reviewHighlights?.nomad,
    listing?.description,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  const hasAC = !!listing.hasAC || haystack.includes('air conditioning') || /\bac\b/.test(haystack);
  const hasHeating = !!listing.hasHeating || haystack.includes('heating');
  const hasWifi =
    Boolean(listing?.hasWifi || listing?.hasWiFi) ||
    haystack.includes('wifi') ||
    haystack.includes('wi-fi') ||
    (/(wi-?fi|internet)/i.test(highlightsText) && !/(no|without|poor|spotty)\s+(wi-?fi|internet)/i.test(highlightsText));

  const climateDetails: string[] = [];
  if (hasAC) climateDetails.push(ui.stay.amenities.airConditioning);
  if (hasHeating) climateDetails.push(ui.stay.amenities.heating);
  if (listing.hasExtraBlankets) climateDetails.push(svcI18n.extraBlankets);

  const logistics = listing.logistics || {};
  const services: { id: string; name: string; available: boolean; is_free?: boolean }[] = [];
  if (logistics.airportTransfer && !/^(no|none|not|non|aucun|nein|لا)\b/i.test(String(logistics.airportTransfer))) {
    services.push({ id: 'srv-airport', name: svcI18n.airport, available: true });
  }
  if (logistics.luggageStorage && !/^(none|no|aucun|ninguno|keine|لا)\b/i.test(String(logistics.luggageStorage))) {
    services.push({ id: 'srv-luggage', name: svcI18n.luggage, available: true });
  }
  if (listing.hasLaundryService) services.push({ id: 'srv-laundry', name: svcI18n.laundry, available: true });
  if (listing.hasRoomService) services.push({ id: 'srv-roomservice', name: svcI18n.roomService, available: true });

  return {
    climate: {
      available: hasAC || hasHeating,
      working: true,
      has_ac: hasAC,
      has_heating: hasHeating,
      has_extra_blankets: !!listing.hasExtraBlankets,
      details: climateDetails
    },
    breakfast: {
      available: !!listing.hasBreakfast,
      included: !!listing.hasBreakfast,
      type: listing.hasBreakfast && listing.breakfastType ? String(listing.breakfastType) : '',
      start_time: listing.breakfastStartTime ? String(listing.breakfastStartTime) : undefined,
      end_time: listing.breakfastEndTime ? String(listing.breakfastEndTime) : undefined,
      notes: listing.hasBreakfast ? ui.stay.amenities.included : undefined
    },
    wifi: {
      available: hasWifi,
      location: hasWifi ? ui.stay.amenities.defaultWifiLocation : '',
      quality: hasWifi ? ui.stay.amenities.defaultWifiQuality : ''
    },
    extra_services: { services }
  };
}

const POLICY_I18N: Record<
  AppLanguage,
  {
    hostAvailable: string;
    onNotice: string;
    reception24h: string;
    lateCheckInSecondary: string;
    cardCash: string;
    freeCancelDefault: string;
    customCancelDefault: string;
    penaltyDefault: string;
    inWord: string;
  }
> = {
  en: {
    hostAvailable: 'Host available',
    onNotice: '( on notice )',
    reception24h: '24-hour front desk',
    lateCheckInSecondary: '(late check-in supported)',
    cardCash: 'Credit card & Cash accepted',
    freeCancelDefault: 'Free cancellation up to 48 hours before arrival.',
    customCancelDefault: 'Cancellation terms apply — confirm with the property before booking.',
    penaltyDefault: 'After that, the first night is charged.',
    inWord: 'in',
  },
  fr: {
    hostAvailable: 'Accueil assuré',
    onNotice: '( sur préavis )',
    reception24h: 'Réception 24h/24',
    lateCheckInSecondary: '(arrivée tardive possible)',
    cardCash: 'Carte bancaire et espèces acceptées',
    freeCancelDefault: "Annulation gratuite jusqu'à 48 heures avant l'arrivée.",
    customCancelDefault: "Conditions d'annulation applicables — à confirmer avant réservation.",
    penaltyDefault: 'Passé ce délai, la première nuit est facturée.',
    inWord: 'à',
  },
  es: {
    hostAvailable: 'Anfitrión disponible',
    onNotice: '( previo aviso )',
    reception24h: 'Recepción 24 horas',
    lateCheckInSecondary: '(check-in tardío disponible)',
    cardCash: 'Se acepta tarjeta y efectivo',
    freeCancelDefault: 'Cancelación gratuita hasta 48 horas antes de la llegada.',
    customCancelDefault: 'Aplican condiciones de cancelación — confirmar antes de reservar.',
    penaltyDefault: 'Pasado ese plazo, se cobrará la primera noche.',
    inWord: 'en',
  },
  de: {
    hostAvailable: 'Gastgeber erreichbar',
    onNotice: '( nach Voranmeldung )',
    reception24h: '24-Stunden-Rezeption',
    lateCheckInSecondary: '(später Check-in möglich)',
    cardCash: 'Kreditkarte & Barzahlung akzeptiert',
    freeCancelDefault: 'Kostenlose Stornierung bis zu 48 Stunden vor Anreise.',
    customCancelDefault: 'Es gelten Stornierungsbedingungen — vor Buchung prüfen.',
    penaltyDefault: 'Danach wird die erste Nacht berechnet.',
    inWord: 'in',
  },
  ar: {
    hostAvailable: 'المضيف متاح للاستقبال',
    onNotice: '( بإشعار مسبق )',
    reception24h: 'استقبال على مدار 24 ساعة',
    lateCheckInSecondary: '(إمكانية تسجيل الوصول المتأخر)',
    cardCash: 'يُقبل الدفع بالبطاقة والنقد',
    freeCancelDefault: 'إلغاء مجاني حتى 48 ساعة قبل الوصول.',
    customCancelDefault: 'تُطبق شروط الإلغاء — يُرجى التأكد عند الحجز.',
    penaltyDefault: 'بعد ذلك تُحتسب تكلفة الليلة الأولى.',
    inWord: 'في',
  },
};

function derivePolicies(listing: any, lang: AppLanguage = 'en') {
  const pI18n = POLICY_I18N[lang];
  const logistics = listing.logistics || {};
  const checkIn = String(logistics.checkIn || '14:00');
  const times = checkIn.match(/(\d{1,2}:\d{2})/g) || [];
  const checkInStart = times[0] || '14:00';
  const checkInEnd = times[1] || '23:00';
  const checkOut = String(logistics.checkOut || '11:00').replace(/^(until|before|avant|antes de (?:las\s+)?|vor|قبل)\s*/i, '') || '11:00';

  const paymentMethods: string[] = (Array.isArray(listing?.paymentMethods) ? listing.paymentMethods : []).map((m: string) => {
    const pm = String(m).toLowerCase();
    if (pm === 'cash') return 'cash';
    if (pm === 'apple_pay' || pm === 'google_pay') return 'mobile_payment';
    if (pm === 'bank_transfer') return 'bank_transfer';
    return 'credit_card';
  });
  const methods = paymentMethods.length ? paymentMethods : ['credit_card', 'cash'];
  const acceptsCard = methods.includes('credit_card');
  const cashOnlyOrPreferred = (!acceptsCard && methods.includes('cash')) || Boolean(listing?.cashPreferred);

  const propType = String(listing?.type || '').toLowerCase();
  const isFrontDeskStay =
    listing?.has24hReception === true ||
    ((propType === 'hotel' || propType === 'resort' || propType === 'hostel' || propType === 'apartment') &&
      listing?.has24hReception !== false);

  const freeCancellation = !!listing?.freeCancellation;
  return {
    check_in_start: checkInStart,
    check_in_end: checkInEnd,
    check_out_time: checkOut,
    late_arrivals: isFrontDeskStay
      ? {
          type: '24_hour_front_desk' as const,
          primary_text: pI18n.reception24h,
          secondary_text: pI18n.lateCheckInSecondary,
        }
      : {
          type: 'host_available' as const,
          primary_text: pI18n.hostAvailable,
          secondary_text: pI18n.onNotice,
        },
    payment: {
      methods: methods as any[],
      currencies: ['MAD', 'EUR'] as any[],
      cash_preferred: cashOnlyOrPreferred,
      notes: acceptsCard && methods.includes('cash') ? pI18n.cardCash : undefined
    },
    cancellation: {
      type: (freeCancellation ? 'free_cancellation' : 'custom') as any,
      deadline_hours: 48,
      policy_summary:
        listing?.cancellationPolicy ||
        (freeCancellation
          ? pI18n.freeCancelDefault
          : pI18n.customCancelDefault),
      penalty_summary: freeCancellation ? pI18n.penaltyDefault : undefined
    }
  };
}

function deriveVisibility(
  walking: NearbyPlace[],
  spaces: PropertyFeature[],
  amenities: any,
  hasRealRooms = true
) {
  const services = amenities?.extra_services?.services;
  return {
    show_walking_distance: Array.isArray(walking) && walking.length > 0,
    show_traditional_spaces: Array.isArray(spaces) && spaces.length > 0,
    show_room_details: hasRealRooms,
    show_comfort_amenities: true,
    show_breakfast: amenities?.breakfast?.available !== false,
    show_extra_services: Array.isArray(services) && services.length > 0,
    show_policies: true,
    show_exact_location: true
  };
}


/**
 * Synthesizes multi-platform SourceRatingSummary entries from collected
 * googleRating, tripadvisorRating, and bookingRating fields when `reviewsData`
 * lacks populated `sources` (without fabricating review quote prose).
 */
function deriveReviewsData(listing: any): PlaceReviewsData | undefined {
  const existing = listing?.reviewsData || listing?.ui?.reviewsData;
  if (
    existing &&
    ((Array.isArray(existing.sources) && existing.sources.length > 0) ||
      (Array.isArray(existing.reviews) && existing.reviews.length > 0))
  ) {
    return existing;
  }

  const sources: SourceRatingSummary[] = [];
  const addSource = (
    source: SourceRatingSummary['source'],
    ratingRaw: unknown,
    countRaw: unknown,
    url?: string
  ) => {
    const rating = Number(ratingRaw);
    if (!Number.isFinite(rating) || rating <= 0) return;
    const count = Number(countRaw);
    const maxRating = source === 'Booking.com' && rating > 5 ? 10 : 5;
    sources.push({
      source,
      rating: Number(rating.toFixed(1)),
      maxRating,
      reviewCount: Number.isFinite(count) && count > 0 ? Math.round(count) : undefined,
      url: url && url.startsWith('http') ? url : undefined,
    });
  };

  const bookingUrl =
    listing?.affiliateLinks?.bookingCom ||
    (isOtaBookingUrl(listing?.bookingUrl) ? listing.bookingUrl : undefined);

  addSource('Booking.com', listing?.bookingRating, listing?.bookingReviewCount, bookingUrl);
  addSource('Tripadvisor', listing?.tripadvisorRating, listing?.tripadvisorReviewCount);
  addSource('Google Maps', listing?.googleRating, listing?.googleReviewCount, listing?.googleMapsUrl);

  if (sources.length === 0) {
    return existing || undefined;
  }

  return {
    sources,
    reviews: Array.isArray(existing?.reviews) ? existing.reviews : [],
  };
}

// ---------------------------------------------------------------
// MAIN ADAPTER — SleepListing → template StayListing
// ---------------------------------------------------------------
export function adaptToStayListing(listing: any, lang: AppLanguage = 'en'): StayListing {
  const ui = getPlaceUiCopy(lang);
  const pI18n = POLICY_I18N[lang];
  const type = mapPropertyType(listing?.type);
  const localizedType =
    ui.stay.propertyTypes[String(listing?.type || '').toLowerCase()] || type;
  const rawCityName = getCityName(listing?.city);
  const cityName = localizeCityName(String(listing?.city || ''), rawCityName, lang);
  const coordinates = listing?.coordinates
    ? { lat: listing.coordinates.lat, lng: listing.coordinates.lng }
    : getCityCenter(listing?.city);

  const walking = getWalkingDistancePlaces(listing);
  const spaces = deriveTraditionalSpaces(listing, lang);
  const amenities = deriveAmenities(listing, lang);
  const policies = derivePolicies(listing, lang);
  const roomList = deriveRoomTypes(listing, lang);
  const visibility = deriveVisibility(walking, spaces, amenities, roomList.length > 0);
  const reviewsData = deriveReviewsData(listing);

  return {
    id: String(listing?.id || 'stay-unknown'),
    name: String(listing?.name || ui.stay.defaultStayType),
    type,
    tagline: listing?.locationSummary || `${localizedType} ${pI18n.inWord} ${listing?.neighborhood || cityName}`,
    // No hosted hero image — StayHeader renders a decorative gradient panel instead
    hero_image_url: '',
    hero_image_alt: `${listing?.name || ui.stay.defaultStayType} — ${listing?.neighborhood || ''} ${cityName}`.trim(),
    gallery: (listing?.images || []).slice(0, 5),
    location: {
      city: cityName,
      neighborhood: String(listing?.neighborhood || 'Medina'),
      exact_address: listing?.address || `${listing?.neighborhood || 'Medina'}, ${cityName}`,
      latitude: coordinates.lat,
      longitude: coordinates.lng,
      directions_url: buildDirectionsUrl({
        googleMapsUrl: listing?.googleMapsUrl,
        lat: coordinates.lat,
        lng: coordinates.lng,
        googlePlaceId: listing?.googlePlaceId,
        query: `${listing?.name || ''} ${cityName} Morocco`,
      }),
      directions_label: ui.hero.getDirections
    },
    walking_distance: walking,
    traditional_spaces: spaces,
    room_details: roomList[0] || deriveRoomDetails(listing, lang),
    room_types: roomList,
    amenities,
    policies,
    visibility,
    reviewsData,
    contact_whatsapp: listing?.contactWhatsApp || listing?.whatsappNumber || undefined,
    booking_url: listing?.bookingUrl || listing?.officialWebsite || undefined,
    phone: listing?.logistics?.contact || undefined,
    affiliate_links: listing?.affiliateLinks || undefined
  };
}

// ---------------------------------------------------------------
// SHARED HELPERS — used by Finder cards & Quiz to read the new fields
// ---------------------------------------------------------------
/** Display price for a stay (per night, EUR benchmark stored in sleep listings, normalized for Merzouga outliers). */
export function getStayPrice(listing: any): number {
  return sanitizeStayPriceEur(listing?.pricePerNight, listing?.city) ?? 0;
}

/** Approximate nightly price in Moroccan Dirhams (MAD), handling both EUR-stored and MAD-stored sleep cities. */
export function getStayPriceMad(listingOrPrice: any, city?: string): number {
  if (listingOrPrice && typeof listingOrPrice === 'object') {
    const rawMad = Number(listingOrPrice?.pricePerNight ?? 0);
    const cityKey = listingOrPrice?.city ?? city;
    if (isMadStoredSleepPrice(rawMad, cityKey)) {
      return Math.round(rawMad / 10) * 10;
    }
    const eur = sanitizeStayPriceEur(rawMad, cityKey) ?? 0;
    if (!eur || eur <= 0) return 0;
    return Math.round((eur * 10.8) / 10) * 10;
  }
  const num = Number(listingOrPrice);
  if (!Number.isFinite(num) || num <= 0) return 0;
  if (isMadStoredSleepPrice(num, city)) {
    return Math.round(num / 10) * 10;
  }
  const raw = sanitizeStayPriceEur(num, city) ?? 0;
  if (!raw || raw <= 0) return 0;
  return Math.round((raw * 10.8) / 10) * 10;
}

/** Whether the stay has a pool (structured amenities, with legacy fallback). */
export function stayHasPool(listing: any): boolean {
  return !!listing?.hasPool;
}

/** Whether the stay includes breakfast (structured, with legacy fallback). */
export function stayHasBreakfast(listing: any): boolean {
  return listing?.amenities?.breakfast
    ? listing.amenities.breakfast.available !== false
    : !!listing?.hasBreakfast;
}

/** Whether the stay has AC (structured, with legacy fallback). */
export function stayHasAC(listing: any): boolean {
  return listing?.amenities?.climate ? listing.amenities.climate.has_ac === true : !!listing?.hasAC;
}

/** Comfort tier of the stay ('lean' | 'balanced' | 'premium'). */
export function getStayLifestyle(listing: any): string {
  return listing?.lifestyle || 'balanced';
}

/** The stay's traditional spaces via the reusable feature library. */
export function getStaySpaces(listing: any): PropertyFeature[] {
  return deriveTraditionalSpaces(listing);
}

const CHAIN_HOTEL_RE = /barcel[oó]|hilton|fairmont|sofitel|accor|\briu\b|marriott|hyatt|pickalbatros|\bibis\b|novotel|m[oö]venpick|radisson|four seasons|oberoi|amanjena|royal mansour|robinson|club med|kenzi|pestana|golden tulip|mazagan|banyan tree|st\.?\s*regis|sheraton|westin|doubletree|holiday inn|pullman|mercure|mgallery|b&b hotel|moxy|mandarin oriental|nobu|badrutt|operated by|managed by|hotel group|hotel chain|groupe hôtelier|cadena hotelera|hotelkette/i;

/**
 * Factual owner/operator information answer for a sleep listing.
 * Avoids calling major chain hotels "privately owned" or 100-suite apart-hotels "an apartment".
 */
export function getStayOwnerAnswer(listing: any, lang: AppLanguage = 'en'): string {
  if (listing?.ownerAnswer && lang !== 'en') {
    return String(listing.ownerAnswer);
  }
  const ui = getPlaceUiCopy(lang);
  const name = listing?.name || ui.stay.defaultStayType;
  const rawType = String(listing?.type || 'stay').toLowerCase();
  const story = String(listing?.customStory || '');
  const isApartHotel =
    rawType === 'apartment' && /hotel|suites?|residence|résidence|palm beach|apart/i.test(`${name} ${story}`);
  const displayTypeEn = isApartHotel ? 'apart-hotel' : rawType;
  const localizedType = isApartHotel
    ? lang === 'fr'
      ? 'appart-hôtel'
      : lang === 'es'
        ? 'apartahotel'
        : lang === 'de'
          ? 'Aparthotel'
          : lang === 'ar'
            ? 'شقق فندقية'
            : 'apart-hotel'
    : (ui.stay.propertyTypes[rawType] || rawType).toLowerCase();
  const rawCity = listing?.city
    ? listing.city.charAt(0).toUpperCase() + listing.city.slice(1).replace(/_/g, ' ')
    : ui.stay.moroccoCountry;
  const city = localizeCityName(String(listing?.city || ''), rawCity, lang);
  const isChain = CHAIN_HOTEL_RE.test(`${name} ${story} ${listing?.owner || ''}`);

  if (lang === 'fr') {
    const loc = listing?.neighborhood ? `dans le quartier ${listing.neighborhood} à ${city}` : `à ${city}`;
    if (listing?.owner) return `${name} appartient à ${listing.owner}.`;
    if (isChain) return story ? `${name} est un ${localizedType} géré par un groupe hôtelier, situé ${loc}. ${story}` : `${name} est un ${localizedType} géré par un groupe hôtelier, situé ${loc}.`;
    if (story) return `${name} est un établissement (${localizedType}) situé ${loc}. ${story}`;
    return `${name} est un établissement (${localizedType}) situé ${loc}.`;
  }
  if (lang === 'es') {
    const loc = listing?.neighborhood ? `en ${listing.neighborhood}, ${city}` : `en ${city}`;
    if (listing?.owner) return `${name} pertenece a ${listing.owner}.`;
    if (isChain) return story ? `${name} es un ${localizedType} operado por un grupo hotelero, ubicado ${loc}. ${story}` : `${name} es un ${localizedType} operado por un grupo hotelero, ubicado ${loc}.`;
    if (story) return `${name} es un alojamiento (${localizedType}) ubicado ${loc}. ${story}`;
    return `${name} es un alojamiento (${localizedType}) ubicado ${loc}.`;
  }
  if (lang === 'de') {
    const loc = listing?.neighborhood ? `im Viertel ${listing.neighborhood} in ${city}` : `in ${city}`;
    if (listing?.owner) return `${name} gehört ${listing.owner}.`;
    if (isChain) return story ? `${name} ist ein von einer Hotelgruppe betriebenes ${localizedType} ${loc}. ${story}` : `${name} ist ein von einer Hotelgruppe betriebenes ${localizedType} ${loc}.`;
    if (story) return `${name} ist eine Unterkunft (${localizedType}) ${loc}. ${story}`;
    return `${name} ist eine Unterkunft (${localizedType}) ${loc}.`;
  }
  if (lang === 'ar') {
    const loc = listing?.neighborhood ? `في حي ${listing.neighborhood} بمدينة ${city}` : `في ${city}`;
    if (listing?.owner) return `يمتلك ${name} ${listing.owner}.`;
    if (isChain) return story ? `${name} (${localizedType}) تديره مجموعة فندقية، ويقع ${loc}. ${story}` : `${name} (${localizedType}) تديره مجموعة فندقية، ويقع ${loc}.`;
    if (story) return `يُعد ${name} (${localizedType}) مكان إقامة يقع ${loc}. ${story}`;
    return `${name} هو مكان إقامة (${localizedType}) يقع ${loc}.`;
  }

  const neighborhood = listing?.neighborhood ? `in ${listing.neighborhood}, ${city}` : `in ${city}`;
  if (listing?.owner) {
    return `${name} is owned/operated by ${listing.owner}.`;
  }
  if (isChain) {
    return story
      ? `${name} is a chain-operated ${displayTypeEn} ${neighborhood}. ${story}`
      : `${name} is a chain-operated ${displayTypeEn} ${neighborhood}.`;
  }
  if (/owner|founder|designed by|restored by|family|created by|labor of love/i.test(story)) {
    return `${name} is an independently owned ${displayTypeEn} ${neighborhood}. ${story}`;
  }
  if (story) {
    return `${name} is a ${displayTypeEn} ${neighborhood}. ${story}`;
  }
  return `${name} is a ${displayTypeEn} ${neighborhood}.`;
}

