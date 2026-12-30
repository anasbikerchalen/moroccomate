import { getShopDomain } from '../../engine/shopTagRules';
import { isListingHiddenOrUnverified } from '../../listings/utils';

export interface SearchIntent {
  slug: string;
  label: string;
  icon: string;
  category: 'sleep' | 'things-to-do' | 'food' | 'shopping';
  matchTags: string[];
  seoTitle: (cityLabel: string) => string;
  seoDescription: (cityLabel: string) => string;
  headerTitle: (cityLabel: string) => string;
}

export const SLEEP_SEARCH_INTENTS: Record<string, SearchIntent> = {
  'on-the-beach': {
    slug: 'on-the-beach',
    label: 'On the Beach',
    icon: '🏖️',
    category: 'sleep',
    matchTags: ['beachfront', 'beach', 'private-beach', 'direct beach access'],
    seoTitle: (city) => `Best Hotels on the Beach in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Explore handpicked beachfront hotels and oceanfront resorts in ${city}. Verified reviews, private beach spots, and live availability.`,
    headerTitle: (city) => `Hotels on the Beach in ${city}`
  },
  'all-inclusive': {
    slug: 'all-inclusive',
    label: 'All Inclusive',
    icon: '🍹',
    category: 'sleep',
    matchTags: ['all-inclusive', 'all inclusive'],
    seoTitle: (city) => `Top All-Inclusive Resorts in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Discover the best all-inclusive resorts in ${city}. Full dining, drinks, family activities, and relaxing amenities handpicked for you.`,
    headerTitle: (city) => `All-Inclusive Hotels in ${city}`
  },
  'waterslides': {
    slug: 'waterslides',
    label: 'With Waterslides',
    icon: '💦',
    category: 'sleep',
    matchTags: ['waterslides', 'water-park', 'slides', 'aqua park', 'water park'],
    seoTitle: (city) => `Hotels with Waterslides & Water Parks in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Fun family resorts with water slides and aqua parks in ${city}. Splash zones, heated pools, and verified kid-friendly facilities.`,
    headerTitle: (city) => `Hotels with Waterslides in ${city}`
  },
  'heated-pools': {
    slug: 'heated-pools',
    label: 'Heated Pools',
    icon: '🏊',
    category: 'sleep',
    matchTags: ['heated-pool', 'heated pool', 'saltwater pool', 'heated outdoor pool'],
    seoTitle: (city) => `Hotels with Heated Pools in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Find year-round swimming comfort at the top hotels with heated pools in ${city}. Tested and confirmed by real guest feedback.`,
    headerTitle: (city) => `Hotels with Heated Pools in ${city}`
  },
  '5-star': {
    slug: '5-star',
    label: '5-Star Luxury',
    icon: '👑',
    category: 'sleep',
    matchTags: ['5-star', '5 star', 'luxury', 'palace'],
    seoTitle: (city) => `Best 5-Star Luxury Hotels in ${city} | Moroccan Mate`,
    seoDescription: (city) => `The finest 5-star hotels and luxury retreats in ${city}. World-class spas, fine dining, and elite Moroccan hospitality.`,
    headerTitle: (city) => `5-Star Luxury Hotels in ${city}`
  },
  'private-beach': {
    slug: 'private-beach',
    label: 'Private Beach',
    icon: '🏝️',
    category: 'sleep',
    matchTags: ['private-beach', 'private beach'],
    seoTitle: (city) => `Hotels with Private Beach in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Relax on secluded sands with exclusive private beach hotels in ${city}. Sun loungers, ocean service, and serene views.`,
    headerTitle: (city) => `Hotels with Private Beach in ${city}`
  },
  'kids-club': {
    slug: 'kids-club',
    label: 'With Kids Club',
    icon: '👶',
    category: 'sleep',
    matchTags: ['kids-club', 'kids club', 'family-friendly', 'kids-friendly'],
    seoTitle: (city) => `Family Hotels with Kids Clubs in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Family-tested resorts in ${city} featuring supervised kids clubs, creative activities, and spacious family suites.`,
    headerTitle: (city) => `Hotels with Kids Club in ${city}`
  },
  'swim-up-rooms': {
    slug: 'swim-up-rooms',
    label: 'Swim-Up Rooms',
    icon: '🌊',
    category: 'sleep',
    matchTags: ['swim-up-rooms', 'swim-up', 'direct pool access', 'swim up'],
    seoTitle: (city) => `Hotels with Swim-Up Rooms & Pool Access in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Step straight from your terrace into the water. Discover premier resorts in ${city} offering swim-up rooms and direct pool suites.`,
    headerTitle: (city) => `Hotels with Swim-Up Rooms in ${city}`
  },
  'nightclubs': {
    slug: 'nightclubs',
    label: 'With Nightclub',
    icon: '🪩',
    category: 'sleep',
    matchTags: ['nightclub', 'nightclubs', 'nightlife', 'evening entertainment'],
    seoTitle: (city) => `Hotels with Nightclubs & Nightlife in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Lively resorts and hotels in ${city} with on-site nightclubs, DJ lounges, and vibrant evening entertainment.`,
    headerTitle: (city) => `Hotels with Nightclubs in ${city}`
  },
  'indoor-pool': {
    slug: 'indoor-pool',
    label: 'Indoor Pool',
    icon: '🏛️',
    category: 'sleep',
    matchTags: ['indoor-pool', 'indoor pool', 'thalasso pool'],
    seoTitle: (city) => `Hotels with Indoor Pools in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Unwind indoors with serene indoor pool and thalassotherapy wellness hotels in ${city}.`,
    headerTitle: (city) => `Hotels with Indoor Pools in ${city}`
  },
  'private-pool': {
    slug: 'private-pool',
    label: 'Private Pool',
    icon: '🏊',
    category: 'sleep',
    matchTags: ['private-pool', 'private pool', 'private plunge pool', 'private-rooftop-pool', 'private heated pool', 'pool villa'],
    seoTitle: (city) => `Hotels & Riads with Private Pool in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Experience supreme intimacy in ${city} with luxury villas and private riads featuring their own secluded pools.`,
    headerTitle: (city) => `Hotels & Riads with Private Pool in ${city}`
  },
  'golf-course': {
    slug: 'golf-course',
    label: 'Golf Course',
    icon: '⛳',
    category: 'sleep',
    matchTags: ['golf', 'golf-course', 'golf course', 'championship golf', 'amelkis golf', 'golf resort'],
    seoTitle: (city) => `Best Golf Resorts & Hotels in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Tee off at premier golf resorts in ${city}. Championship courses, Atlas Mountain fairways, and luxury clubhouse suites.`,
    headerTitle: (city) => `Hotels with Golf Course in ${city}`
  },
  'spa': {
    slug: 'spa',
    label: 'Luxury Spa',
    icon: '🌿',
    category: 'sleep',
    matchTags: ['spa', 'hammam', 'wellness', 'massage', 'thalasso', 'chenot spa', 'luxury spa'],
    seoTitle: (city) => `Best Luxury Spa & Hammam Hotels in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Recharge at the finest luxury spa and traditional hammam hotels in ${city}. Argan oil rituals, wellness suites, and world-class treatments.`,
    headerTitle: (city) => `Hotels with Luxury Spa in ${city}`
  },
  'airport-shuttle': {
    slug: 'airport-shuttle',
    label: 'Airport Shuttle',
    icon: '🚐',
    category: 'sleep',
    matchTags: ['airport-shuttle', 'airport shuttle', 'airport transfer', 'shuttle', 'free airport shuttle', 'airport transit'],
    seoTitle: (city) => `Hotels with Airport Shuttle in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Convenient hotels in ${city} offering direct airport shuttle and transfer services. Ideal for business, early flights, and hassle-free transit.`,
    headerTitle: (city) => `Hotels with Airport Shuttle in ${city}`
  },
  'ocean-view': {
    slug: 'ocean-view',
    label: 'Ocean View',
    icon: '🌊',
    category: 'sleep',
    matchTags: ['ocean-view', 'ocean view', 'sea view', 'corniche', 'atlantic view', 'oceanfront', 'coastline view'],
    seoTitle: (city) => `Hotels with Ocean & Sea Views in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Wake up to stunning Atlantic ocean views in ${city}. Curated coastal hotels, seaside balconies, and scenic Corniche suites.`,
    headerTitle: (city) => `Hotels with Ocean View in ${city}`
  },
  'rooftop-bar': {
    slug: 'rooftop-bar',
    label: 'Rooftop Bar',
    icon: '🍸',
    category: 'sleep',
    matchTags: ['rooftop-bar', 'rooftop bar', 'sky bar', 'skybar', 'rooftop lounge', 'panoramic bar', 'sky 28'],
    seoTitle: (city) => `Hotels with Rooftop Bars in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Sip cocktails above the city skyline. Handpicked hotels in ${city} featuring panoramic rooftop bars, lounges, and sunset terraces.`,
    headerTitle: (city) => `Hotels with Rooftop Bar in ${city}`
  },
  'pool': {
    slug: 'pool',
    label: 'With Pool',
    icon: '🏊',
    category: 'sleep',
    matchTags: ['pool', 'swimming pool', 'outdoor pool', 'swimming-pool', 'lap pool', 'heated pool'],
    seoTitle: (city) => `Hotels with Swimming Pools in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Discover top-rated hotels in ${city} with swimming pools, outdoor sun decks, and relaxing plunge pools.`,
    headerTitle: (city) => `Hotels with Pool in ${city}`
  },
  'rooftop-terrace': {
    slug: 'rooftop-terrace',
    label: 'Rooftop Terrace',
    icon: '🌇',
    category: 'sleep',
    matchTags: ['rooftop-terrace', 'rooftop terrace', 'rooftop', 'panoramic terrace', 'rooftop view', 'terrace view', 'roof terrace', 'sunset terrace'],
    seoTitle: (city) => `Hotels & Riads with Rooftop Terrace in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Enjoy panoramic views across ${city} from stunning rooftop terraces. Sunset drinks, medina vistas, and open-air lounges.`,
    headerTitle: (city) => `Hotels & Riads with Rooftop Terrace in ${city}`
  },
  'in-medina': {
    slug: 'in-medina',
    label: 'In Old Medina',
    icon: '🕌',
    category: 'sleep',
    matchTags: ['medina', 'old medina', 'fes el-bali', 'in-medina', 'medina riad', 'historic medina', 'inside medina', 'medina-heart'],
    seoTitle: (city) => `Best Hotels & Riads in the Medina of ${city} | Moroccan Mate`,
    seoDescription: (city) => `Immerse yourself in authentic Moroccan culture with top riads and hotels located inside the UNESCO-listed Medina of ${city}.`,
    headerTitle: (city) => `Hotels & Riads in Old Medina ${city}`
  },
  'mountain-view': {
    slug: 'mountain-view',
    label: 'Mountain View',
    icon: '🏔️',
    category: 'sleep',
    matchTags: ['mountain-view', 'mountain view', 'rif mountains', 'mountain vista', 'panoramic view', 'valley view', 'mountain'],
    seoTitle: (city) => `Hotels with Mountain Views in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Wake up to breathtaking Rif and Atlas mountain vistas in ${city}. Panoramic valley terraces, hillside boutique riads, and serene scenic retreats.`,
    headerTitle: (city) => `Hotels with Mountain Views in ${city}`
  },
  'surf-hotels': {
    slug: 'surf-hotels',
    label: 'Surf Hotels & Camps',
    icon: '🏄‍♂️',
    category: 'sleep',
    matchTags: ['surf', 'surf-camp', 'surf-hotel', 'surf camp', 'surfing', 'surf school', 'surf lodge', 'surf resort'],
    seoTitle: (city) => `Best Surf Hotels & Camps in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Catch world-class Atlantic waves with top-rated surf hotels, beachfront surf camps, and surf & yoga lodges in ${city}.`,
    headerTitle: (city) => `Surf Hotels & Camps in ${city}`
  },
  'lagoon-view': {
    slug: 'lagoon-view',
    label: 'Lagoon View',
    icon: '🌊',
    category: 'sleep',
    matchTags: ['lagoon-view', 'lagoon view', 'dakhla lagoon', 'lagoon front', 'lagoon', 'bay view', 'lagoon-front'],
    seoTitle: (city) => `Hotels & Eco-Lodges with Lagoon Views in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Wake up to crystal-clear turquoise waters in ${city}. Handpicked bungalows, waterfront eco-lodges, and luxury camps overlooking the lagoon.`,
    headerTitle: (city) => `Hotels & Lodges with Lagoon View in ${city}`
  },
  'kitesurf-hotels': {
    slug: 'kitesurf-hotels',
    label: 'Kitesurf Hotels & Camps',
    icon: '🪁',
    category: 'sleep',
    matchTags: ['kitesurf', 'kite camp', 'kite hotel', 'kitesurfing', 'kite school', 'kite spot', 'kitesurf hotel', 'kite-hotel', 'kite-camp'],
    seoTitle: (city) => `Best Kitesurf Hotels & Camps in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Ride world-class wind in ${city}. Top-rated kitesurfing resorts, lagoon camps, gear storage, rescue boat services, and certified IKO schools.`,
    headerTitle: (city) => `Kitesurf Hotels & Camps in ${city}`
  },
  'desert-camps': {
    slug: 'desert-camps',
    label: 'Luxury Desert Camps',
    icon: '⛺',
    category: 'sleep',
    matchTags: ['desert-camp', 'desert camp', 'luxury camp', 'glamping', 'bivouac', 'desert tent', 'canyon camp', 'desert-camps', 'luxury desert camp'],
    seoTitle: (city) => `Luxury Desert Camps & Glamping in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Sleep under the Saharan stars in ${city}. Curated luxury desert camps with private en-suite tents, dune panoramas, and traditional campfires.`,
    headerTitle: (city) => `Luxury Desert Camps in ${city}`
  },
  'dune-view': {
    slug: 'dune-view',
    label: 'Dune Views',
    icon: '🏜️',
    category: 'sleep',
    matchTags: ['dune-view', 'dune view', 'dunes view', 'erg chebbi view', 'dune views', 'sand dunes', 'desert panorama', 'dune front', 'dune-front'],
    seoTitle: (city) => `Hotels & Desert Camps with Dune Views in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Wake up to breathtaking golden Erg Chebbi sand dunes in ${city}. Kasbahs and desert camps right on the edge of the desert.`,
    headerTitle: (city) => `Hotels & Camps with Dune Views in ${city}`
  },
  'private-bathroom': {
    slug: 'private-bathroom',
    label: 'Private Bathroom',
    icon: '🚿',
    category: 'sleep',
    matchTags: ['private-bathroom', 'private bathroom', 'ensuite', 'en-suite', 'private shower', 'flush toilet', 'ensuite bathroom', 'en-suite bathroom', 'private wc'],
    seoTitle: (city) => `Desert Camps with Private En-Suite Bathrooms in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Enjoy Sahara glamping in luxury with private en-suite flush toilets and hot running showers in ${city}.`,
    headerTitle: (city) => `Desert Camps with Private Bathrooms in ${city}`
  },
  'camel-ride': {
    slug: 'camel-ride',
    label: 'Camel Trek & Tours',
    icon: '🐪',
    category: 'sleep',
    matchTags: ['camel-ride', 'camel ride', 'camel trek', 'sunset camel', 'camel safari', 'camel trekking', 'dromedary'],
    seoTitle: (city) => `Desert Camps with Camel Rides & Sunset Treks in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Experience iconic Saharan camel treks across the Erg Chebbi dunes departing directly from your luxury camp or kasbah in ${city}.`,
    headerTitle: (city) => `Desert Camps & Hotels with Camel Rides in ${city}`
  },
  'air-conditioning': {
    slug: 'air-conditioning',
    label: 'Air Conditioning',
    icon: '❄️',
    category: 'sleep',
    matchTags: ['air conditioning', 'air-conditioning', 'a/c', 'ac', 'climate control', 'heated tent', 'cooling'],
    seoTitle: (city) => `Hotels & Desert Camps with Air Conditioning in ${city} | Moroccan Mate`,
    seoDescription: (city) => `Stay cool in the Sahara heat with climate-controlled luxury desert tents and air-conditioned kasbah rooms in ${city}.`,
    headerTitle: (city) => `Hotels & Desert Camps with Air Conditioning in ${city}`
  }
};

export const FOOD_SEARCH_INTENTS: Record<string, SearchIntent> = {
  'halal-fine-dining': {
    slug: 'halal-fine-dining',
    label: 'Halal Fine Dining',
    icon: '✨',
    category: 'food',
    matchTags: ['halal', 'halal-certified', 'fine-dining', 'fine dining', 'luxury', 'upscale'],
    seoTitle: (city) => `Best Halal Fine Dining Restaurants in ${city}`,
    seoDescription: (city) =>
      `Discover fine dining restaurants in ${city}, Morocco serving halal meat dishes—compare MAD menu prices, ratings, dress codes, and note that licensed bar or wine service varies by venue.`,
    headerTitle: (city) => `Halal Fine Dining Restaurants in ${city}`,
  },
  steakhouses: {
    slug: 'steakhouses',
    label: 'Steakhouses & Grill',
    icon: '🥩',
    category: 'food',
    matchTags: ['steakhouse', 'steak', 'wagyu', 'grill', 'bbq', 'chophouse', 'ribeye', 'tomahawk'],
    seoTitle: (city) => `Best Steakhouses & Grill Restaurants in ${city}`,
    seoDescription: (city) =>
      `Find top halal steakhouses, dry-aged cuts, wagyu dining, and wood-fired grills in ${city} with menu prices in MAD and guest reviews.`,
    headerTitle: (city) => `Steakhouses & Grill Restaurants in ${city}`,
  },
  'dinner-shows-romantic': {
    slug: 'dinner-shows-romantic',
    label: 'Dinner Shows & Romantic',
    icon: '🎻',
    category: 'food',
    matchTags: ['live-music', 'live music', 'dinner-show', 'violin', 'romantic', 'sunset', 'theatrical', 'intimate'],
    seoTitle: (city) => `Romantic & Dinner Show Restaurants in ${city}`,
    seoDescription: (city) =>
      `Explore romantic evening restaurants and live-music dinner shows in ${city}—compare atmospheres, music schedules, menus, and MAD budgets.`,
    headerTitle: (city) => `Romantic & Dinner Show Restaurants in ${city}`,
  },
  'breakfast-brunch': {
    slug: 'breakfast-brunch',
    label: 'Breakfast & Brunch',
    icon: '☕',
    category: 'food',
    matchTags: ['breakfast', 'brunch', 'cafe', 'pastry', 'bakery', 'morning'],
    seoTitle: (city) => `Best Breakfast & Brunch Spots in ${city}`,
    seoDescription: (city) =>
      `Wake up to top-rated Moroccan breakfasts, specialty coffee houses, and oceanfront brunch terraces in ${city} with hours and MAD menus.`,
    headerTitle: (city) => `Breakfast & Brunch Spots in ${city}`,
  },
  seafood: {
    slug: 'seafood',
    label: 'Seafood & Oceanfront',
    icon: '🦞',
    category: 'food',
    matchTags: ['seafood', 'fish', 'oysters', 'calamari', 'marina', 'oceanfront'],
    seoTitle: (city) => `Best Seafood Restaurants in ${city}`,
    seoDescription: (city) =>
      `Enjoy fresh Atlantic grilled fish, seafood platters, and marina restaurants in ${city} with verified menus, prices in MAD, and hours.`,
    headerTitle: (city) => `Seafood Restaurants in ${city}`,
  },
  'rooftop-dining': {
    slug: 'rooftop-dining',
    label: 'Rooftop & Terrace Dining',
    icon: '🌇',
    category: 'food',
    matchTags: ['rooftop', 'terrace', 'panoramic', 'sea-view', 'sunset'],
    seoTitle: (city) => `Best Rooftop Restaurants in ${city}`,
    seoDescription: (city) =>
      `Dine above the skyline at the finest rooftop and sunset terrace restaurants in ${city}—menus, MAD prices, and local reservations advice.`,
    headerTitle: (city) => `Rooftop & Terrace Restaurants in ${city}`,
  },
};

export const SHOPPING_SEARCH_INTENTS: Record<string, SearchIntent> = {
  'fixed-price-shops': {
    slug: 'fixed-price-shops',
    label: 'Fixed-Price Shops',
    icon: '🏷️',
    category: 'shopping',
    matchTags: ['fixed-price', 'no-haggling', 'no-pressure', 'cooperative'],
    seoTitle: (city) => `Best Fixed-Price Shops in ${city} | Moroccan Mate`,
    seoDescription: (city) =>
      `Browse trusted fixed-price boutiques, cooperatives, and transparent stores in ${city} with no haggling required.`,
    headerTitle: (city) => `Fixed-Price Shops in ${city}`,
  },
  'live-workshops': {
    slug: 'live-workshops',
    label: 'Live Artisan Workshops',
    icon: '🛠️',
    category: 'shopping',
    matchTags: ['workshop', 'artisan', 'live-demo', 'maker'],
    seoTitle: (city) => `Artisan Workshops You Can Visit in ${city} | Moroccan Mate`,
    seoDescription: (city) =>
      `Watch master weavers, potters, woodworkers, and metal smiths at work in verified studios across ${city}.`,
    headerTitle: (city) => `Artisan Workshops in ${city}`,
  },
  'berber-rugs': {
    slug: 'berber-rugs',
    label: 'Berber Rugs & Carpets',
    icon: '🧶',
    category: 'shopping',
    matchTags: ['carpets_rugs', 'rug', 'carpet', 'kilim', 'beni ourain'],
    seoTitle: (city) => `Authentic Berber Rugs & Carpets in ${city} | Moroccan Mate`,
    seoDescription: (city) =>
      `Trusted rug cooperatives, certified weave galleries, and worldwide-shipping carpet dealers in ${city}.`,
    headerTitle: (city) => `Berber Rugs & Carpets in ${city}`,
  },
  'leather-babouches': {
    slug: 'leather-babouches',
    label: 'Leather & Babouches',
    icon: '👞',
    category: 'shopping',
    matchTags: ['leather_goods', 'leather', 'babouche', 'tannery'],
    seoTitle: (city) => `Handmade Leather & Babouches in ${city} | Moroccan Mate`,
    seoDescription: (city) =>
      `Discover vegetable-tanned leather bags, belts, and traditional Moroccan babouches from verified makers in ${city}.`,
    headerTitle: (city) => `Leather Goods & Babouches in ${city}`,
  },
  'argan-cooperatives': {
    slug: 'argan-cooperatives',
    label: 'Argan & Cooperatives',
    icon: '🫒',
    category: 'shopping',
    matchTags: ['argan_cosmetics', 'cooperative', 'argan', 'saffron'],
    seoTitle: (city) => `Certified Argan Oil & Women's Cooperatives in ${city} | Moroccan Mate`,
    seoDescription: (city) =>
      `Buy lab-tested cold-pressed argan oil, black soap, and botanicals directly from ethical cooperatives in ${city}.`,
    headerTitle: (city) => `Argan Oil & Cooperatives in ${city}`,
  },
  'ceramics-pottery': {
    slug: 'ceramics-pottery',
    label: 'Ceramics & Pottery',
    icon: '🏺',
    category: 'shopping',
    matchTags: ['ceramics_pottery', 'ceramic', 'pottery', 'zellige', 'tagine'],
    seoTitle: (city) => `Hand-Painted Ceramics & Pottery in ${city} | Moroccan Mate`,
    seoDescription: (city) =>
      `Find hand-painted bowls, zellige mosaic trays, and artisanal pottery studios in ${city} with safe packing.`,
    headerTitle: (city) => `Ceramics & Pottery in ${city}`,
  },
  'spices-apothecary': {
    slug: 'spices-apothecary',
    label: 'Spices & Apothecary',
    icon: '🌿',
    category: 'shopping',
    matchTags: ['spices_herbs', 'tea_coffee', 'spice', 'herbal', 'apothecary'],
    seoTitle: (city) => `Best Spice Shops & Herbalists in ${city} | Moroccan Mate`,
    seoDescription: (city) =>
      `Explore ras el hanout blends, Taliouine saffron, loose mint teas, and traditional herbalists in ${city}.`,
    headerTitle: (city) => `Spice Shops & Apothecary in ${city}`,
  },
  'worldwide-shipping': {
    slug: 'worldwide-shipping',
    label: 'Worldwide Shipping',
    icon: '📦',
    category: 'shopping',
    matchTags: ['shipping-available', 'worldwide-shipping', 'dhl', 'fedex'],
    seoTitle: (city) => `Shops with Worldwide Shipping in ${city} | Moroccan Mate`,
    seoDescription: (city) =>
      `Shop rugs, ceramics, brass lanterns, and furniture in ${city} with verified insured DHL/FedEx shipping home.`,
    headerTitle: (city) => `Shops with Worldwide Shipping in ${city}`,
  },
  'everyday-essentials': {
    slug: 'everyday-essentials',
    label: 'Pharmacies & Supermarkets',
    icon: '🛒',
    category: 'shopping',
    matchTags: ['essentials', 'pharmacy', 'supermarket'],
    seoTitle: (city) => `Pharmacies & Supermarkets in ${city} | Moroccan Mate`,
    seoDescription: (city) =>
      `Locate trusted supermarkets, neighborhood pharmacies, and travel-essential stops in ${city} with hours and cards info.`,
    headerTitle: (city) => `Pharmacies & Supermarkets in ${city}`,
  },
};

/**
 * Top high-intent search queries per city in priority order.
 * Grounded in the search volume documented in /people_search_for.md
 */
export const CITY_SEARCH_INTENTS: Record<string, Record<string, string[]>> = {
  agadir: {
    sleep: [
      'on-the-beach',
      'waterslides',
      'heated-pools',
      'all-inclusive',
      '5-star',
      'private-beach',
      'kids-club',
      'swim-up-rooms',
      'nightclubs'
    ],
    food: [
      'halal-fine-dining',
      'steakhouses',
      'dinner-shows-romantic',
      'breakfast-brunch',
      'seafood',
      'rooftop-dining'
    ],
    shopping: [
      'fixed-price-shops',
      'argan-cooperatives',
      'spices-apothecary',
      'everyday-essentials'
    ]
  },
  marrakech: {
    sleep: [
      'heated-pools',
      'private-pool',
      'waterslides',
      'all-inclusive',
      '5-star',
      'golf-course',
      'kids-club',
      'spa',
      'swim-up-rooms'
    ],
    food: ['halal-fine-dining', 'breakfast-brunch', 'rooftop-dining', 'dinner-shows-romantic'],
    shopping: [
      'fixed-price-shops',
      'berber-rugs',
      'leather-babouches',
      'ceramics-pottery',
      'live-workshops',
      'worldwide-shipping'
    ]
  },
  casablanca: {
    sleep: [
      'airport-shuttle',
      'ocean-view',
      '5-star',
      'pool',
      'rooftop-bar',
      'spa'
    ],
    food: ['halal-fine-dining', 'breakfast-brunch', 'seafood', 'rooftop-dining'],
    shopping: ['fixed-price-shops', 'everyday-essentials', 'worldwide-shipping']
  },
  fes: {
    sleep: [
      'pool',
      'rooftop-terrace',
      '5-star',
      'in-medina',
      'spa',
      'heated-pools',
      'airport-shuttle'
    ],
    food: ['halal-fine-dining', 'breakfast-brunch', 'rooftop-dining'],
    shopping: [
      'live-workshops',
      'leather-babouches',
      'ceramics-pottery',
      'berber-rugs',
      'worldwide-shipping'
    ]
  },
  essaouira: {
    sleep: [
      'ocean-view',
      'heated-pools',
      'on-the-beach',
      'pool',
      'rooftop-terrace',
      'in-medina',
      'spa',
      '5-star'
    ],
    food: ['seafood', 'breakfast-brunch', 'rooftop-dining'],
    shopping: ['argan-cooperatives', 'live-workshops', 'fixed-price-shops']
  },
  tangier: {
    sleep: [
      'ocean-view',
      'on-the-beach',
      'pool',
      '5-star',
      'spa',
      'rooftop-terrace',
      'in-medina',
      'airport-shuttle'
    ],
    food: ['halal-fine-dining', 'breakfast-brunch', 'seafood', 'rooftop-dining'],
    shopping: ['fixed-price-shops', 'berber-rugs', 'everyday-essentials']
  },
  chefchaouen: {
    sleep: [
      'mountain-view',
      'pool',
      'rooftop-terrace',
      'in-medina',
      'spa',
      '5-star',
      'airport-shuttle'
    ],
    shopping: ['live-workshops', 'berber-rugs', 'spices-apothecary']
  },
  taghazout: {
    sleep: [
      'on-the-beach',
      'surf-hotels',
      'pool',
      'ocean-view',
      'all-inclusive',
      '5-star',
      'spa',
      'heated-pools',
      'private-beach',
      'swim-up-rooms'
    ]
  },
  dakhla: {
    sleep: [
      'on-the-beach',
      'lagoon-view',
      'kitesurf-hotels',
      'all-inclusive',
      'pool',
      'desert-camps',
      '5-star',
      'private-beach',
      'airport-shuttle',
      'spa'
    ]
  },
  merzouga: {
    sleep: [
      'desert-camps',
      'pool',
      'dune-view',
      'private-bathroom',
      'camel-ride',
      'air-conditioning',
      '5-star',
      'airport-shuttle',
      'spa',
      'family-friendly'
    ]
  }
};

import { getSearchIntentTranslation } from './i18nSeo';
import type { AppLanguage } from '../../utils/localeRouting';

/**
 * Resolves a search intent for a given category & slug
 */
export function getSearchIntent(category: string, slug: string, lang: AppLanguage = 'en'): SearchIntent | undefined {
  let base: SearchIntent | undefined;
  if (category === 'sleep' || category === 'stay') {
    base = SLEEP_SEARCH_INTENTS[slug];
  } else if (category === 'food' || category === 'eat') {
    base = FOOD_SEARCH_INTENTS[slug];
  } else if (category === 'shopping' || category === 'shop') {
    base = SHOPPING_SEARCH_INTENTS[slug];
  }
  if (!base) return undefined;
  const tr = getSearchIntentTranslation(slug, lang);
  if (!tr) return base;
  return {
    ...base,
    label: tr.label,
    seoTitle: tr.seoTitle,
    seoDescription: tr.seoDescription,
    headerTitle: tr.headerTitle,
  };
}

/**
 * Retrieves the curated list of popular search intents for a city & category
 */
export function getCityPopularIntents(cityId: string, category: string, lang: AppLanguage = 'en'): SearchIntent[] {
  const normCity = cityId.toLowerCase();
  const normCat =
    category === 'sleep' || category === 'stay'
      ? 'sleep'
      : category === 'food' || category === 'eat'
        ? 'food'
        : category === 'shopping' || category === 'shop'
          ? 'shopping'
          : category;

  const slugs = CITY_SEARCH_INTENTS[normCity]?.[normCat] || (
    normCat === 'sleep'
      ? Object.keys(SLEEP_SEARCH_INTENTS).slice(0, 7)
      : normCat === 'food'
        ? Object.keys(FOOD_SEARCH_INTENTS).slice(0, 6)
        : normCat === 'shopping'
          ? Object.keys(SHOPPING_SEARCH_INTENTS).slice(0, 7)
          : []
  );

  return slugs
    .map(slug => getSearchIntent(normCat, slug, lang))
    .filter((intent): intent is SearchIntent => !!intent);
}

/**
 * Evaluates whether a listing matches a search intent
 */
export function doesListingMatchIntent(item: any, intent: SearchIntent): boolean {
  if (!item || !intent || isListingHiddenOrUnverified(item)) return false;

  if (intent.category === 'shopping') {
    const domain = getShopDomain(item);
    const type = String(item.type || '').toLowerCase();
    const cats: string[] = Array.isArray(item.productCategories)
      ? item.productCategories.map((c: string) => String(c).toLowerCase())
      : [];
    const tags: string[] = Array.isArray(item.tags)
      ? item.tags.map((t: string) => String(t).toLowerCase())
      : [];
    const seals: string[] = Array.isArray(item.authenticitySeals)
      ? item.authenticitySeals.map((s: string) => String(s).toLowerCase())
      : [];
    const soldNames: string = Array.isArray(item.whatTheySell)
      ? item.whatTheySell.map((w: any) => `${w?.name || ''} ${w?.craftNote || ''}`).join(' ')
      : '';
    const textBlob = [
      item.name || '',
      item.description || '',
      item.craftOrigin || '',
      item.neighborhood || '',
      soldNames,
      ...cats,
      ...tags,
      ...seals,
    ]
      .join(' ')
      .toLowerCase();

    if (intent.slug === 'everyday-essentials') {
      return domain === 'essentials' || type === 'pharmacy' || type === 'supermarket';
    }

    // Craft & shopping guides intentionally exclude supermarkets and pharmacies
    if (domain === 'essentials') {
      return false;
    }

    if (intent.slug === 'fixed-price-shops') {
      return item.pricingModel === 'fixed' || item.hasNoPressure === true;
    }

    if (intent.slug === 'live-workshops') {
      return (
        item.workshopVisitable === true ||
        type === 'artisan_workshop' ||
        tags.some((t) => ['workshop', 'artisan', 'live-demo'].includes(t)) ||
        textBlob.includes('workshop') ||
        textBlob.includes('atelier')
      );
    }

    if (intent.slug === 'berber-rugs') {
      return (
        cats.includes('carpets_rugs') ||
        tags.some((t) => t.includes('rug') || t.includes('carpet') || t.includes('kilim')) ||
        textBlob.includes('rug') ||
        textBlob.includes('carpet') ||
        textBlob.includes('kilim') ||
        textBlob.includes('beni ourain')
      );
    }

    if (intent.slug === 'leather-babouches') {
      return (
        cats.includes('leather_goods') ||
        tags.some((t) => t.includes('leather') || t.includes('babouche')) ||
        textBlob.includes('leather') ||
        textBlob.includes('babouche') ||
        textBlob.includes('tannery')
      );
    }

    if (intent.slug === 'argan-cooperatives') {
      return (
        type === 'cooperative' ||
        cats.includes('argan_cosmetics') ||
        tags.some((t) => t.includes('argan') || t.includes('cooperative')) ||
        textBlob.includes('argan') ||
        textBlob.includes('cooperative')
      );
    }

    if (intent.slug === 'ceramics-pottery') {
      return (
        cats.includes('ceramics_pottery') ||
        tags.some((t) => t.includes('ceramic') || t.includes('pottery') || t.includes('zellige')) ||
        textBlob.includes('ceramic') ||
        textBlob.includes('pottery') ||
        textBlob.includes('zellige') ||
        textBlob.includes('tagine')
      );
    }

    if (intent.slug === 'spices-apothecary') {
      return (
        cats.includes('spices_herbs') ||
        cats.includes('tea_coffee') ||
        tags.some((t) => t.includes('spice') || t.includes('herb') || t.includes('tea')) ||
        textBlob.includes('spice') ||
        textBlob.includes('herbal') ||
        textBlob.includes('saffron') ||
        textBlob.includes('apothecary') ||
        textBlob.includes('ras el hanout')
      );
    }

    if (intent.slug === 'worldwide-shipping') {
      return Boolean(
        item.shipping?.available ||
          item.shipping?.international ||
          tags.some((t) => ['shipping-available', 'worldwide-shipping'].includes(t))
      );
    }
  }

  if (intent.category === 'food') {
    const foodStyles: string[] = Array.isArray(item.quiz?.foodStyles)
      ? item.quiz.foodStyles
      : Array.isArray(item.foodStyles)
        ? item.foodStyles
        : [];
    const mealTypes: string[] = Array.isArray(item.quiz?.mealTypes)
      ? item.quiz.mealTypes
      : Array.isArray(item.mealTypes)
        ? item.mealTypes
        : [];
    const expTypes: string[] = Array.isArray(item.quiz?.experienceTypes)
      ? item.quiz.experienceTypes
      : Array.isArray(item.experienceTypes)
        ? item.experienceTypes
        : [];
    const cuisineTags: string[] = Array.isArray(item.filter?.cuisineTags)
      ? item.filter.cuisineTags
      : Array.isArray(item.cuisineTags)
        ? item.cuisineTags
        : [];
    const seatingTypes: string[] = Array.isArray(item.filter?.seatingTypes)
      ? item.filter.seatingTypes
      : Array.isArray(item.seatingTypes)
        ? item.seatingTypes
        : [];
    const tags: string[] = Array.isArray(item.filter?.tags)
      ? item.filter.tags
      : Array.isArray(item.tags)
        ? item.tags
        : [];
    const vibeTags: string[] = Array.isArray(item.vibeTags) ? item.vibeTags : [];
    const lifestyle: string[] = Array.isArray(item.quiz?.lifestyle) ? item.quiz.lifestyle : [];
    const isHalal = item.filter?.isHalal ?? item.isHalal;
    const halalStatus = item.filter?.halalStatus ?? item.halalStatus;
    const priceTier = item.filter?.priceTier ?? item.priceTier;
    const textBlob = [
      item.ui?.name || item.name || '',
      item.ui?.description || item.description || '',
      item.ui?.neighborhood || item.neighborhood || '',
      ...(Array.isArray(item.ui?.bestDishes) ? item.ui.bestDishes : []),
      ...foodStyles,
      ...cuisineTags,
      ...tags,
      ...vibeTags,
      ...expTypes,
      ...seatingTypes,
    ]
      .join(' ')
      .toLowerCase();

    if (intent.slug === 'halal-fine-dining') {
      const halalOk = isHalal === true || halalStatus === 'halal-certified' || lifestyle.includes('halal-dining');
      const upscaleOk =
        expTypes.includes('fine-dining') ||
        priceTier === 'luxury' ||
        priceTier === 'mid-upscale' ||
        tags.some((t) => ['fine-dining', 'gourmet', 'upscale', 'luxury'].includes(t.toLowerCase())) ||
        textBlob.includes('fine dining');
      return Boolean(halalOk && upscaleOk);
    }

    if (intent.slug === 'steakhouses') {
      return (
        textBlob.includes('steak') ||
        textBlob.includes('wagyu') ||
        textBlob.includes('ribeye') ||
        textBlob.includes('tomahawk') ||
        textBlob.includes('entrecote') ||
        textBlob.includes('entrecôte') ||
        textBlob.includes('grill') ||
        tags.some((t) => ['steakhouse', 'grill', 'steak'].includes(t.toLowerCase()))
      );
    }

    if (intent.slug === 'dinner-shows-romantic') {
      const liveEntertainment =
        item.filter?.hasLiveEntertainment ||
        tags.some((t) => ['live-music', 'dinner-show', 'romantic', 'violin', 'sunset', 'theatrical'].includes(t.toLowerCase())) ||
        vibeTags.some((v) => ['romantic', 'theatrical', 'intimate', 'energetic'].includes(v.toLowerCase())) ||
        expTypes.some((e) => ['romantic', 'theatrical'].includes(e.toLowerCase()));
      return Boolean(liveEntertainment || textBlob.includes('live music') || textBlob.includes('violin') || textBlob.includes('romantic') || textBlob.includes('dinner show'));
    }

    if (intent.slug === 'breakfast-brunch') {
      const identityText = `${item.id || ''} ${item.name || item.ui?.name || ''}`.toLowerCase();
      const isFastFoodChain =
        /\b(mcdonald'?s?|kfc|burger king|pizza hut|domino'?s?|subway|o'?tacos|quick)\b/i.test(identityText) ||
        (cuisineTags.some((c) => c.toLowerCase() === 'fast-food' || c.toLowerCase() === 'fast food') &&
          !expTypes.some((e) => ['cafe', 'cafes-tea', 'bakery', 'pastry'].includes(e.toLowerCase())));
      if (isFastFoodChain) return false;

      const rawOpen = String(item.ui?.openTime || item.openTime || '').trim();
      const openMatch = rawOpen.match(/^(\d{1,2}):(\d{2})/);
      if (openMatch) {
        const openHour = parseInt(openMatch[1], 10);
        // Exclude lunch/dinner-only venues opening at 12:00 or later (allow 00:00 / 24h cafés and 11:00 brunch spots)
        if (openHour >= 12) return false;
      }

      return (
        mealTypes.some((m) => ['breakfast', 'brunch'].includes(m.toLowerCase())) ||
        expTypes.some((e) => ['cafe', 'cafes-tea'].includes(e.toLowerCase())) ||
        tags.some((t) => ['breakfast', 'brunch'].includes(t.toLowerCase())) ||
        textBlob.includes('breakfast') ||
        textBlob.includes('brunch')
      );
    }

    if (intent.slug === 'seafood') {
      return (
        foodStyles.some((f) => f.toLowerCase().includes('seafood')) ||
        cuisineTags.some((c) => c.toLowerCase().includes('seafood')) ||
        tags.some((t) => t.toLowerCase().includes('seafood')) ||
        textBlob.includes('seafood') ||
        textBlob.includes('calamari') ||
        textBlob.includes('oyster')
      );
    }

    if (intent.slug === 'rooftop-dining') {
      return (
        expTypes.some((e) => ['rooftop', 'beachfront'].includes(e.toLowerCase())) ||
        seatingTypes.some((s) => ['rooftop', 'terrace', 'oceanfront'].includes(s.toLowerCase())) ||
        tags.some((t) => ['rooftop', 'terrace', 'sea-view'].includes(t.toLowerCase())) ||
        textBlob.includes('rooftop') ||
        textBlob.includes('terrace')
      );
    }
  }

  // Direct boolean amenity matching
  if (intent.slug === 'pool' && item.hasPool) return true;
  if (intent.slug === 'rooftop-terrace' && (item.hasRooftop || item.hasBar || item.amenities?.some((a: string) => a.toLowerCase().includes('rooftop')))) return true;
  if (intent.slug === 'in-medina' && (item.nearMedina || item.locationFeel === 'medina-heart' || item.neighborhood?.toLowerCase().includes('medina') || item.locationSummary?.toLowerCase().includes('medina') || item.type === 'riad')) return true;
  if (intent.slug === 'on-the-beach' && (item.nearBeach || item.locationSummary?.toLowerCase().includes('beach') || item.neighborhood?.toLowerCase().includes('beach'))) return true;
  if (intent.slug === 'ocean-view' && (item.vibeTags?.some((v: string) => v.toLowerCase().includes('ocean') || v.toLowerCase().includes('scenic')) || item.amenities?.some((a: string) => a.toLowerCase().includes('ocean') || a.toLowerCase().includes('sea view')))) return true;
  if (intent.slug === 'mountain-view' && (item.vibeTags?.some((v: string) => v.toLowerCase().includes('mountain') || v.toLowerCase().includes('rif') || v.toLowerCase().includes('scenic')) || item.amenities?.some((a: string) => a.toLowerCase().includes('mountain')) || item.description?.toLowerCase().includes('mountain view') || item.locationSummary?.toLowerCase().includes('mountain'))) return true;
  if (intent.slug === 'surf-hotels' && (item.vibeTags?.some((v: string) => v.toLowerCase().includes('surf')) || item.amenities?.some((a: string) => a.toLowerCase().includes('surf')) || item.tags?.some((t: string) => t.toLowerCase().includes('surf')) || item.name?.toLowerCase().includes('surf') || item.description?.toLowerCase().includes('surf'))) return true;
  if (intent.slug === 'private-beach' && (item.amenities?.some((a: string) => a.toLowerCase().includes('private beach')) || item.tags?.some((t: string) => t.toLowerCase().includes('private-beach')) || item.description?.toLowerCase().includes('private beach'))) return true;
  if (intent.slug === 'all-inclusive' && (item.amenities?.some((a: string) => a.toLowerCase().includes('all-inclusive') || a.toLowerCase().includes('all inclusive')) || item.tags?.some((t: string) => t.toLowerCase().includes('all-inclusive')) || item.name?.toLowerCase().includes('all inclusive'))) return true;
  if (intent.slug === 'swim-up-rooms' && (item.amenities?.some((a: string) => a.toLowerCase().includes('swim-up') || a.toLowerCase().includes('swim up')) || item.tags?.some((t: string) => t.toLowerCase().includes('swim-up')))) return true;
  if (intent.slug === 'lagoon-view' && (item.roomFeatures?.some((r: string) => r.toLowerCase().includes('lagoon')) || item.vibeTags?.some((v: string) => v.toLowerCase().includes('lagoon')) || item.amenities?.some((a: string) => a.toLowerCase().includes('lagoon')) || item.description?.toLowerCase().includes('lagoon') || item.neighborhood?.toLowerCase().includes('lagoon') || item.tags?.some((t: string) => t.toLowerCase().includes('lagoon')))) return true;
  if (intent.slug === 'kitesurf-hotels' && (item.vibeTags?.some((v: string) => v.toLowerCase().includes('kite')) || item.amenities?.some((a: string) => a.toLowerCase().includes('kite')) || item.tags?.some((t: string) => t.toLowerCase().includes('kite')) || item.name?.toLowerCase().includes('kite') || item.description?.toLowerCase().includes('kite') || item.description?.toLowerCase().includes('windhunter'))) return true;
  if (intent.slug === 'desert-camps' && (item.type === 'desert-camp' || item.type === 'camp' || item.vibeTags?.some((v: string) => v.toLowerCase().includes('camp') || v.toLowerCase().includes('tent') || v.toLowerCase().includes('desert')) || item.amenities?.some((a: string) => a.toLowerCase().includes('tent') || a.toLowerCase().includes('camp')) || item.tags?.some((t: string) => t.toLowerCase().includes('camp') || t.toLowerCase().includes('desert-camp')) || item.name?.toLowerCase().includes('camp') || item.description?.toLowerCase().includes('camp') || item.description?.toLowerCase().includes('glamping'))) return true;
  if (intent.slug === 'dune-view' && (item.roomFeatures?.some((r: string) => r.toLowerCase().includes('dune')) || item.vibeTags?.some((v: string) => v.toLowerCase().includes('dune') || v.toLowerCase().includes('erg chebbi')) || item.amenities?.some((a: string) => a.toLowerCase().includes('dune')) || item.description?.toLowerCase().includes('dune') || item.locationSummary?.toLowerCase().includes('dune') || item.tags?.some((t: string) => t.toLowerCase().includes('dune')))) return true;
  if (intent.slug === 'private-bathroom' && (item.hasEnsuite || item.amenities?.some((a: string) => a.toLowerCase().includes('private bathroom') || a.toLowerCase().includes('ensuite') || a.toLowerCase().includes('en-suite') || a.toLowerCase().includes('private shower')) || item.tags?.some((t: string) => t.toLowerCase().includes('private-bathroom') || t.toLowerCase().includes('ensuite')) || item.description?.toLowerCase().includes('private bathroom') || item.description?.toLowerCase().includes('en-suite'))) return true;
  if (intent.slug === 'camel-ride' && (item.amenities?.some((a: string) => a.toLowerCase().includes('camel') || a.toLowerCase().includes('trek')) || item.tags?.some((t: string) => t.toLowerCase().includes('camel')) || item.description?.toLowerCase().includes('camel') || item.vibeTags?.some((v: string) => v.toLowerCase().includes('camel')))) return true;
  if (intent.slug === 'air-conditioning' && (item.hasAC || item.amenities?.some((a: string) => a.toLowerCase().includes('air conditioning') || a.toLowerCase().includes('a/c') || a.toLowerCase().includes('ac ') || a.toLowerCase().includes('climate control')) || item.tags?.some((t: string) => t.toLowerCase().includes('air-conditioning') || t.toLowerCase().includes('ac')) || item.description?.toLowerCase().includes('air conditioning') || item.description?.toLowerCase().includes('air-conditioned'))) return true;

  const pool: string[] = [
    ...(Array.isArray(item.vibeTags) ? item.vibeTags : []),
    ...(Array.isArray(item.tags) ? item.tags : []),
    ...(Array.isArray(item.amenities) ? item.amenities : []),
    String(item.name || ''),
    String(item.description || ''),
    String(item.locationSummary || ''),
    String(item.neighborhood || '')
  ].map(s => String(s).toLowerCase());

  // Check if any match tag exists in the listing data
  return intent.matchTags.some(tag => {
    const normTag = tag.toLowerCase();
    // Direct or substring match
    return pool.some(entry => entry === normTag || entry.includes(normTag));
  });
}
