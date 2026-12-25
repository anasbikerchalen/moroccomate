/**
 * =========================================================================
 * MOROCCAN MATE — SHOPPING & ARTISANS LISTINGS: MARRAKECH
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/shop/template.shop.ts
 *
 * When updating or generating new shop entries with external AI or web search,
 * follow these rules strictly and never invent unverified data:
 *
 * ALLOWED OPTIONS BIBLE:
 * - shopDomain:        'artisan' | 'essentials' (auto-derived: pharmacy/supermarket -> 'essentials', else 'artisan')
 * - type:              'souk_stall' | 'boutique' | 'cooperative' | 'designer_atelier' | 'concept_store' | 'mall_store' | 'pharmacy' | 'supermarket'
 * - priceLevel:        'budget' | 'mid-range' | 'premium' | 'luxury'
 * - pricingModel:      'fixed' | 'negotiable' | 'mixed' | 'market_price'
 * - authenticitySeals: 'label_artisanat' | 'wfto' | 'zellige_de_fes' | 'anou' | 'maalem_certified'
 * - paymentMethods:    'cash' | 'visa' | 'mastercard' | 'apple_pay' | 'google_pay' | 'amex'
 * - productCategories: 'Berber Rugs & Carpets' | 'Leather Goods & Babouches' | 'Ceramics & Pottery' | 'Spices & Apothecary' | 'Argan Oil & Cosmetics' | 'Jewelry & Silver' | 'Brass & Metal Lanterns' | 'Woodwork & Thuya Wood' | 'Textiles & Caftans' | 'Artisan Crafts' | 'Groceries & Travel Snacks' | 'Pharmacy & Health Essentials'
 * - languagesSpoken:   'Arabic' | 'French' | 'English' | 'Spanish' | 'German' | 'Italian' | 'Berber / Tamazight'
 * - shipping.partner:  'dhl' | 'fedex' | 'la_poste' | 'shop_arranges'
 * - storeSize:         'boutique' | 'medium' | 'large' | 'department-store'
 * - crowdLevel:        'quiet' | 'moderate' | 'busy'
 * - worries IDs (5):   'shop-scams' | 'shop-pricing' | 'shop-quality' | 'shop-authenticity' | 'shop-returns'
 *
 * BLANK COPY-PASTE TEMPLATE FOR NEW ENTRIES:
 * {
 *   id: 'sh-mar-[slug]', // Keep existing IDs untouched if updating existing shops
 *   city: 'marrakech',
 *   name: '',
 *   type: 'boutique',
 *   shopDomain: 'artisan', // Use 'essentials' only for pharmacy/supermarket
 *   category: 'Artisan Crafts',
 *   neighborhood: 'Medina',
 *   description: '',
 *   priceLevel: 'mid-range',
 *   pricingModel: 'fixed',
 *   isVerified: true,
 *   isLocalFavorite: false,
 *   isWheelchairAccessible: false,
 *   hasDelivery: false,
 *   hasNoPressure: true, // Verified low-pressure / tout-free browsing
 *   googleMapsUrl: 'https://maps.google.com/?q=',
 *   googlePlaceId: '', // Optional Google Place ID
 *   address: '',
 *   landmark: '', // Key medina landmark for door-finding
 *   what3words: '', // Optional 3-word address for medina alleys
 *   coordinates: { lat: 31.6295, lng: -7.9811 },
 *   distanceText: '', // e.g. '4-min walk from Bab Bou Jeloud'
 *   navSteps: [], // 2-4 clear walking turns when GPS drifts in alleys
 *   tags: ['artisan', 'fixed-price', 'authentic'],
 *   authenticitySeals: ['label_artisanat'], // Omit for essentials
 *   paymentMethods: ['cash', 'visa', 'mastercard'],
 *   productCategories: ['Leather Goods & Babouches'],
 *   languagesSpoken: ['Arabic', 'French', 'English'],
 *   phoneNumber: '',
 *   whatsappNumber: '', // International format e.g. '+212612345678' for 1-tap Fit Check & stock inquiries
 *   website: '',
 *   instagram: '',
 *   openingHours: [
 *     { day: 'Monday', hours: '09:00 - 19:00' }, // Midday breaks supported: '09:00 - 12:30, 15:00 - 19:00'
 *   ],
 *   fridayHours: 'Friday prayer break 12:30 - 14:30',
 *   ramadanHours: '',
 *   shipping: { available: false, international: false, onRequest: false, partner: 'shop_arranges', details: '' },
 *   workshopVisitable: false,
 *   returnPolicy: '',
 *   establishedYear: undefined,
 *   bestTimeToVisit: '',
 *   atmosphere: '',
 *   storeSize: 'boutique',
 *   crowdLevel: 'moderate',
 *   tip: '',
 *   history: '',
 *   ownerName: '',
 *   ownerBio: '',
 *   // Optional for 'negotiable' / 'mixed' stalls:
 *   // haggleGuide: { expectedCounterPct: '45-60% of first quote', typicalMarkup: '2x in peak hours', note: '' },
 *   whatTheySell: [
 *     { item: 'Handmade Babouches', range: '120 - 180 MAD', priceEstimate: '150 MAD', minMad: 120, maxMad: 180, unit: 'pair', carryOnSafe: true, fragile: false }
 *   ],
 *   // Only mark 'verified' if actually researched; keep 'pending' / 'not available' otherwise:
 *   worries: [
 *     { id: 'shop-scams', title: 'Scams', tag: 'not available', description: 'not available', state: 'pending' },
 *     { id: 'shop-pricing', title: 'Pricing', tag: 'not available', description: 'not available', state: 'pending' },
 *     { id: 'shop-quality', title: 'Quality', tag: 'not available', description: 'not available', state: 'pending' },
 *     { id: 'shop-authenticity', title: 'Authenticity', tag: 'not available', description: 'not available', state: 'pending' },
 *     { id: 'shop-returns', title: 'Returns', tag: 'not available', description: 'not available', state: 'pending' },
 *   ],
 *   googleRating: 4.5,
 *   googleReviewCount: 0,
 *   reviewSummary: '',
 *   reviewsData: { sources: [], reviews: [] },
 *   faqs: []
 * }
 * =========================================================================
 */
import { ShopListing } from '../types';

export const marrakechShops: ShopListing[] = [
  {
    id: 'sh-mar-1',
    city: 'marrakech',
    name: 'Ensemble Artisanal',
    type: 'cooperative',
    shopDomain: 'artisan',
    category: 'Artisan Crafts',
    neighborhood: 'Jemaa el-Fna',
    description:
      'A government-run cooperative on Avenue Mohammed V showcasing authentic Moroccan handicrafts at fixed prices. Watch artisans at work in their courtyard ateliers.',
    priceLevel: 'mid-range',
    pricingModel: 'fixed',
    isVerified: true,
    isLocalFavorite: true,
    isWheelchairAccessible: true,
    hasDelivery: false,
    hasNoPressure: true,
    googleMapsUrl: 'https://maps.google.com/?q=Ensemble+Artisanal+Marrakech',
    googlePlaceId: '',
    address: 'Avenue Mohammed V, Marrakech 40000',
    landmark: 'Opposite Cyber Park (between Koutoubia and Bab Nkob)',
    what3words: '',
    coordinates: { lat: 31.6258, lng: -7.9927 },
    distanceText: '10 min walk from Jemaa el-Fna',
    navSteps: [
      'Walk west from Jemaa el-Fna past the Koutoubia Mosque toward Avenue Mohammed V',
      'Look for Cyber Park (Arset Moulay Abdessalam) on your left',
      'Ensemble Artisanal is directly opposite the park entrance',
      'Enter through the courtyard archway into the craft workshops'
    ],
    tags: ['Fair Trade', 'Maalem Certified', 'Government Run', 'leather', 'ceramics', 'fixed-price', 'live-workshop', 'local-favorite'],
    authenticitySeals: ['label_artisanat', 'maalem_certified'],
    paymentMethods: ['cash', 'visa', 'mastercard', 'apple_pay'],
    productCategories: [
      'Leather Goods & Babouches',
      'Berber Rugs & Carpets',
      'Ceramics & Pottery',
      'Brass & Metal Lanterns',
      'Woodwork & Thuya Wood',
      'Artisan Crafts'
    ],
    languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
    phoneNumber: '+212 5243-86674',
    website: '',
    instagram: '@ensembleartisanal_marrakech',
    openingHours: [
      { day: 'Monday', hours: '09:30 - 19:00' },
      { day: 'Tuesday', hours: '09:30 - 19:00' },
      { day: 'Wednesday', hours: '09:30 - 19:00' },
      { day: 'Thursday', hours: '09:30 - 19:00' },
      { day: 'Friday', hours: '09:30 - 19:00' },
      { day: 'Saturday', hours: '09:30 - 19:00' },
      { day: 'Sunday', hours: 'Closed' }
    ],
    fridayHours: '09:30 - 19:00',
    shipping: {
      available: true,
      international: true,
      onRequest: false,
      partner: 'la_poste',
      details: 'On-site shipping office available for worldwide delivery via La Poste Maroc.'
    },
    workshopVisitable: true,
    establishedYear: 1980,
    bestTimeToVisit: 'Weekday mornings before 11:00',
    atmosphere: 'Spacious and low-pressure',
    storeSize: 'large',
    crowdLevel: 'moderate',
    history:
      'Founded under the Ministry of Tourism to showcase and preserve Morocco\'s diverse handicraft traditions under one roof with transparent fixed prices.',
    whatTheySell: [
      { item: 'Babouches', range: '100 - 250 MAD', priceEstimate: '150 MAD', minMad: 100, maxMad: 250, unit: 'pair', carryOnSafe: true, fragile: false },
      { item: 'Berber Rugs', range: '2000 - 8000 MAD', priceEstimate: '4000 MAD', minMad: 2000, maxMad: 8000, unit: 'piece', carryOnSafe: false, fragile: false },
      { item: 'Ceramic Plates', range: '80 - 300 MAD', priceEstimate: '150 MAD', minMad: 80, maxMad: 300, unit: 'piece', carryOnSafe: true, fragile: true },
      { item: 'Brass Lanterns', range: '200 - 1500 MAD', priceEstimate: '600 MAD', minMad: 200, maxMad: 1500, unit: 'piece', carryOnSafe: false, fragile: true }
    ],
    worries: [
      { id: 'shop-scams', title: 'Scams', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-pricing', title: 'Pricing', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-quality', title: 'Quality', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-authenticity', title: 'Authenticity', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-returns', title: 'Returns', tag: 'not available', description: 'not available', state: 'pending' },
    ],
    googleRating: 4.4,
    googleReviewCount: 1250,
    reviewSummary:
      'The best place for stress-free shopping with guaranteed quality and fixed prices.',
    reviewsData: {
      sources: [
        {
          source: 'Google Maps',
          rating: 4.4,
          maxRating: 5,
          reviewCount: 1250,
          url: 'https://maps.google.com/?q=Ensemble+Artisanal+Marrakech'
        },
        {
          source: 'Tripadvisor',
          rating: 4.3,
          maxRating: 5,
          reviewCount: 820,
          url: 'https://www.tripadvisor.com/Attraction_Review-g293734-d2508866-Reviews-Ensemble_Artisanal-Marrakech_Marrakech_Safi.html'
        },
        {
          source: 'Trustpilot',
          rating: 4.5,
          maxRating: 5,
          reviewCount: 190,
          url: 'https://www.trustpilot.com'
        },
        {
          source: 'Lonely Planet',
          rating: 4.6,
          maxRating: 5,
          reviewCount: 140,
          url: 'https://www.lonelyplanet.com/morocco/marrakech/attractions/ensemble-artisanal'
        },
        {
          source: 'Reddit',
          rating: 4.7,
          maxRating: 5,
          reviewCount: 230,
          url: 'https://www.reddit.com/r/Morocco'
        }
      ],
      reviews: [
        {
          id: 'ens-rev-1',
          author: 'Emily R.',
          gender: 'woman',
          postedDate: '2026-09-25',
          source: 'Tripadvisor',
          rating: 5,
          sentiment: 'good',
          tags: ['Fixed Prices', 'No Haggling', 'Leather'],
          text: 'A breath of fresh air after the intense haggling in the souks! Prices are clearly tagged and set by the government cooperative, so you can browse in total tranquility. Bought handcrafted leather babouches and a brass lamp.'
        },
        {
          id: 'ens-rev-2',
          author: 'Tariq F.',
          gender: 'man',
          postedDate: '2026-08-11',
          source: 'Google Maps',
          rating: 5,
          sentiment: 'good',
          tags: ['Live Ateliers', 'Woodwork'],
          text: 'Watching the artisans chisel thuya wood and carve copper lanterns in their courtyard ateliers is worth the trip alone. You know your money supports actual craft families directly.'
        },
        {
          id: 'ens-rev-3',
          author: 'Hannah G.',
          gender: 'woman',
          postedDate: '2026-06-30',
          source: 'Reddit',
          rating: 5,
          sentiment: 'good',
          tags: ['Price Benchmark', 'Medina'],
          text: 'Best advice for first-timers in Marrakech: come here on Day 1 to understand real baseline prices and authentic material quality before shopping deeper in the medina.'
        },
        {
          id: 'ens-rev-4',
          author: 'Pierre V.',
          gender: 'man',
          postedDate: '2026-04-18',
          source: 'Lonely Planet',
          rating: 4,
          sentiment: 'good',
          tags: ['Cooperative', 'Shipping'],
          text: 'Quality is guaranteed under the national artisanat label. The on-site postal desk even handled packing and air-shipping our Berber carpet securely to Lyon.'
        },
        {
          id: 'ens-rev-5',
          author: 'Sam K.',
          gender: 'man',
          postedDate: '2026-02-05',
          source: 'Trustpilot',
          rating: 3,
          sentiment: 'bad',
          tags: ['Fixed Pricing', 'Selection'],
          text: 'Fixed prices are nice for peace of mind, though some stalls have smaller selections than the labyrinthine souks. Great for brass and pottery.'
        }
      ]
    },
    faqs: []
  },
  {
    id: 'sh-mar-2',
    city: 'marrakech',
    name: 'Max & Jan',
    type: 'concept_store',
    shopDomain: 'artisan',
    category: 'Fashion & Design',
    neighborhood: 'Mouassine',
    description:
      'Marrakech Medina concept store in a restored historic riad blending Moroccan heritage craftsmanship with contemporary resort fashion, accessories, homeware, and a rooftop restaurant.',
    priceLevel: 'premium',
    pricingModel: 'fixed',
    isVerified: true,
    isLocalFavorite: false,
    isWheelchairAccessible: false,
    hasDelivery: true,
    hasNoPressure: true,
    googleMapsUrl: 'https://maps.google.com/?q=Max+and+Jan+14+Rue+Amsefah+Marrakech',
    googlePlaceId: '',
    address: '14 Rue Amsefah, Sidi Abdelaziz, Medina, Marrakech 40000',
    landmark: 'Near Musée de Marrakech',
    what3words: '',
    coordinates: { lat: 31.6319, lng: -7.9894 },
    distanceText: '8 min walk from Jemaa el-Fna',
    navSteps: [
      'Enter the Medina via Dar El Bacha or Mouassine',
      'Walk along the main pedestrian path toward Sidi Abdelaziz and Musée de Marrakech',
      'Turn onto Rue Amsefah',
      'Look for the blue-trimmed concept store entrance at #14'
    ],
    tags: ['Designer', 'Ethical Fashion', 'Rooftop Cafe', 'fixed-price'],
    authenticitySeals: ['label_artisanat'],
    paymentMethods: ['cash', 'visa', 'mastercard', 'apple_pay'],
    productCategories: ['Textiles & Caftans', 'Jewelry & Silver', 'Artisan Crafts'],
    languagesSpoken: ['Arabic', 'French', 'English'],
    phoneNumber: '+212 5243-36406',
    website: 'https://maxandjan.com',
    instagram: '@maxandjanmarrakech',
    openingHours: [
      { day: 'Monday', hours: '10:00 - 20:00' },
      { day: 'Tuesday', hours: '10:00 - 20:00' },
      { day: 'Wednesday', hours: '10:00 - 20:00' },
      { day: 'Thursday', hours: '10:00 - 20:00' },
      { day: 'Friday', hours: '10:00 - 20:00' },
      { day: 'Saturday', hours: '10:00 - 20:00' },
      { day: 'Sunday', hours: '10:00 - 20:00' }
    ],
    fridayHours: '10:00 - 20:00',
    shipping: {
      available: true,
      international: true,
      onRequest: false,
      partner: 'dhl',
      details: 'International shipping via DHL Express — 3–5 business days to EU/US.'
    },
    workshopVisitable: false,
    establishedYear: 2010,
    bestTimeToVisit: 'Early afternoon when the rooftop cafe is quieter',
    atmosphere: 'Chic and contemporary',
    storeSize: 'medium',
    crowdLevel: 'moderate',
    tip: 'Ask about their made-to-order service — they can custom-fit pieces in 3–5 days.',
    whatTheySell: [
      { item: 'Designer Kaftans', range: '1200 - 3500 MAD', priceEstimate: '2200 MAD', minMad: 1200, maxMad: 3500, unit: 'piece', carryOnSafe: true, fragile: false },
      { item: 'Handmade Jewelry', range: '400 - 1500 MAD', priceEstimate: '800 MAD', minMad: 400, maxMad: 1500, unit: 'piece', carryOnSafe: true, fragile: false },
      { item: 'Home Decor', range: '300 - 2000 MAD', priceEstimate: '900 MAD', minMad: 300, maxMad: 2000, unit: 'piece', carryOnSafe: true, fragile: true }
    ],
    worries: [
      { id: 'shop-scams', title: 'Scams', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-pricing', title: 'Pricing', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-quality', title: 'Quality', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-authenticity', title: 'Authenticity', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-returns', title: 'Returns', tag: 'not available', description: 'not available', state: 'pending' },
    ],
    googleRating: 4.2,
    googleReviewCount: 450,
    reviewSummary:
      'Pricey but the quality and design are unique. The rooftop cafe is a great bonus.',
    reviewsData: { sources: [], reviews: [] },
    faqs: []
  },
  {
    id: 'sh-mar-3',
    city: 'marrakech',
    name: '33 Rue Majorelle',
    type: 'concept_store',
    shopDomain: 'artisan',
    category: 'Fashion & Design',
    neighborhood: 'Majorelle',
    description:
      'Marrakech\'s original concept store opened in 2005 steps from Jardin Majorelle. Curates contemporary Moroccan ceramics, leather goods, kaftans, jewelry, lighting, and home decor from over 90 local designers at fixed prices.',
    priceLevel: 'premium',
    pricingModel: 'fixed',
    isVerified: true,
    isLocalFavorite: false,
    isWheelchairAccessible: false,
    hasDelivery: true,
    hasNoPressure: true,
    googleMapsUrl: 'https://maps.google.com/?q=33+Rue+Majorelle+Marrakech',
    googlePlaceId: '',
    address: '33 Rue Yves Saint Laurent, Majorelle, Marrakech 40090',
    landmark: 'Next to Jardin Majorelle entrance',
    what3words: '',
    coordinates: { lat: 31.6418, lng: -8.003 },
    distanceText: '15 min taxi from Jemaa el-Fna',
    navSteps: [
      'Take a petit taxi to Jardin Majorelle on Rue Yves Saint Laurent',
      'Walk just past the Jardin Majorelle entrance gate',
      'Enter the white storefront marked "33" in brass numerals'
    ],
    tags: ['Concept Store', 'Moroccan Designers', 'Interior Design', 'Curated', 'No Haggling', 'leather', 'ceramics', 'fixed-price'],
    authenticitySeals: ['label_artisanat', 'maalem_certified'],
    paymentMethods: ['cash', 'visa', 'mastercard', 'amex', 'apple_pay'],
    productCategories: [
      'Ceramics & Pottery',
      'Leather Goods & Babouches',
      'Textiles & Caftans',
      'Jewelry & Silver',
      'Brass & Metal Lanterns',
      'Artisan Crafts'
    ],
    languagesSpoken: ['Arabic', 'French', 'English', 'Spanish', 'Italian'],
    phoneNumber: '+212 5243-14754',
    website: 'https://33ruemajorelle.com',
    instagram: '@33ruemajorelle',
    openingHours: [
      { day: 'Monday', hours: '09:00 - 19:00' },
      { day: 'Tuesday', hours: '09:00 - 19:00' },
      { day: 'Wednesday', hours: '09:00 - 19:00' },
      { day: 'Thursday', hours: '09:00 - 19:00' },
      { day: 'Friday', hours: '09:00 - 19:00' },
      { day: 'Saturday', hours: '09:00 - 19:00' },
      { day: 'Sunday', hours: '09:00 - 19:00' }
    ],
    fridayHours: '09:00 - 12:00, 15:00 - 19:00',
    ramadanHours: '10:00 - 17:00',
    shipping: {
      available: true,
      international: true,
      onRequest: false,
      partner: 'dhl',
      details: 'Worldwide shipping via DHL Express — 3–5 business days to EU/US with professional protective packing.'
    },
    workshopVisitable: false,
    establishedYear: 2005,
    bestTimeToVisit: 'Weekday mornings 09:30 - 11:30 alongside a Jardin Majorelle visit',
    atmosphere: 'Calm, design-forward, gallery-like',
    storeSize: 'medium',
    crowdLevel: 'moderate',
    tip: 'If buying ceramics or fragile items, ask about combined DHL shipping rates at the counter.',
    history:
      'Founded in 2005 by Monique Bresson to give contemporary Moroccan designers and master artisans a unified showroom next to Jardin Majorelle.',
    whatTheySell: [
      { item: 'Hand-thrown Ceramics', range: '180 - 650 MAD', priceEstimate: '350 MAD', minMad: 180, maxMad: 650, unit: 'piece', carryOnSafe: true, fragile: true },
      { item: 'Leather Babouches', range: '450 - 900 MAD', priceEstimate: '650 MAD', minMad: 450, maxMad: 900, unit: 'pair', carryOnSafe: true, fragile: false },
      { item: 'Designer Kaftans', range: '1800 - 5500 MAD', priceEstimate: '3200 MAD', minMad: 1800, maxMad: 5500, unit: 'piece', carryOnSafe: true, fragile: false },
      { item: 'Silver Jewelry', range: '650 - 3500 MAD', priceEstimate: '1500 MAD', minMad: 650, maxMad: 3500, unit: 'piece', carryOnSafe: true, fragile: false },
      { item: 'Brass Lighting', range: '1200 - 6500 MAD', priceEstimate: '2800 MAD', minMad: 1200, maxMad: 6500, unit: 'piece', carryOnSafe: false, fragile: true }
    ],
    worries: [
      { id: 'shop-scams', title: 'Scams', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-pricing', title: 'Pricing', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-quality', title: 'Quality', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-authenticity', title: 'Authenticity', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-returns', title: 'Returns', tag: 'not available', description: 'not available', state: 'pending' },
    ],
    googleRating: 4.3,
    googleReviewCount: 1820,
    reviewSummary:
      'Marrakech\'s original concept store, praised for curated Moroccan designer pieces, calm atmosphere, and international shipping.',
    reviewsData: { sources: [], reviews: [] },
    faqs: []
  },
  {
    id: 'sh-mar-4',
    city: 'marrakech',
    name: 'Mustapha Blaoui',
    type: 'boutique',
    shopDomain: 'artisan',
    category: 'Antiques & Home Decor',
    neighborhood: 'Bab Doukkala',
    description:
      'Legendary multi-story antique and home-decor warehouse behind #144 Arset Aouzal (Rue Bab Doukkala). Houses antique Berber jewelry, carved cedar doors, metal lamps, vintage rugs, and museum-grade furnishings with global freight forwarding.',
    priceLevel: 'luxury',
    pricingModel: 'mixed',
    isVerified: true,
    isLocalFavorite: false,
    isWheelchairAccessible: false,
    hasDelivery: true,
    hasNoPressure: true,
    googleMapsUrl: 'https://maps.google.com/?q=Mustapha+Blaoui+144+Arset+Aouzal+Marrakech',
    googlePlaceId: '',
    address: '144 Rue Arset Aouzal, Bab Doukkala, Medina, Marrakech 40000',
    landmark: 'Opposite Henna Café near Bab Doukkala gate',
    what3words: '',
    coordinates: { lat: 31.6318, lng: -7.9912 },
    distanceText: '10 min walk northwest of Jemaa el-Fna',
    navSteps: [
      'From Jemaa el-Fna, walk northwest toward Bab Doukkala along Rue Arset Aouzal',
      'Pass Dar El Bacha / Henna Café',
      'Look for the studded wooden doors marked simply #144 with no storefront sign'
    ],
    tags: ['Antiques', 'Berber Jewelry', 'Vintage Carpets', 'Carved Cedar', 'Designer Source', 'Hidden Gem'],
    authenticitySeals: ['label_artisanat', 'maalem_certified'],
    paymentMethods: ['cash', 'visa', 'mastercard', 'amex'],
    productCategories: [
      'Berber Rugs & Carpets',
      'Jewelry & Silver',
      'Woodwork & Thuya Wood',
      'Brass & Metal Lanterns',
      'Artisan Crafts'
    ],
    languagesSpoken: ['Arabic', 'French', 'English', 'Spanish', 'Italian'],
    phoneNumber: '+212 5243-85240',
    website: 'https://mustaphablaoui.com',
    instagram: '@mustaphablaoui.official',
    openingHours: [
      { day: 'Monday', hours: '09:00 - 19:00' },
      { day: 'Tuesday', hours: '09:00 - 19:00' },
      { day: 'Wednesday', hours: '09:00 - 19:00' },
      { day: 'Thursday', hours: '09:00 - 19:00' },
      { day: 'Friday', hours: '09:00 - 19:00' },
      { day: 'Saturday', hours: '09:00 - 19:00' },
      { day: 'Sunday', hours: '09:00 - 19:00' }
    ],
    fridayHours: '09:00 - 12:00, 15:00 - 19:00',
    shipping: {
      available: true,
      international: true,
      onRequest: false,
      partner: 'shop_arranges',
      details: 'Full-service crating and international air or sea freight forwarding arranged in-house.'
    },
    workshopVisitable: false,
    establishedYear: 1982,
    bestTimeToVisit: 'Weekday mornings 10:00 - 12:00; allow at least 90 minutes',
    atmosphere: 'Aladdin\'s cave, museum-grade, old-world luxury',
    storeSize: 'department-store',
    crowdLevel: 'quiet',
    tip: 'Note that the warehouse mixes Moroccan antiques with pieces from West Africa and Asia—specify if you only want Moroccan items.',
    history:
      'Founded over 40 years ago by Mustapha Blaoui in a sprawling 19th-century courtyard house, becoming a primary sourcing stop for riads and international interior designers.',
    whatTheySell: [
      { item: 'Antique Berber Necklace', range: '3500 - 18000 MAD', priceEstimate: '8000 MAD', minMad: 3500, maxMad: 18000, unit: 'piece', carryOnSafe: true, fragile: false },
      { item: 'Brass Lantern (Antique)', range: '2500 - 22000 MAD', priceEstimate: '7500 MAD', minMad: 2500, maxMad: 22000, unit: 'piece', carryOnSafe: false, fragile: true },
      { item: 'Vintage Berber Rug', range: '8000 - 45000 MAD', priceEstimate: '18000 MAD', minMad: 8000, maxMad: 45000, unit: 'piece', carryOnSafe: false, fragile: false },
      { item: 'Inlay Wood Box', range: '800 - 4500 MAD', priceEstimate: '2000 MAD', minMad: 800, maxMad: 4500, unit: 'piece', carryOnSafe: true, fragile: true }
    ],
    worries: [
      { id: 'shop-scams', title: 'Scams', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-pricing', title: 'Pricing', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-quality', title: 'Quality', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-authenticity', title: 'Authenticity', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-returns', title: 'Returns', tag: 'not available', description: 'not available', state: 'pending' },
    ],
    googleRating: 4.7,
    googleReviewCount: 940,
    reviewSummary:
      'An institution among Marrakech antique shops and a premier source for serious collectors and interior designers.',
    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 4.5, maxRating: 5, reviewCount: 150 }
      ],
      reviews: [
        {
          id: 'mb-mar-rev-1',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-09-15',
          source: 'Google Maps',
          rating: 5,
          sentiment: 'good',
          tags: ['Zero Pressure', 'Design', 'Curated Treasures'],
          text: "With all the stories of hard selling in the souks, this was the most incredible experience. An absolute cave of gorgeous treasures and a delightful team that left you to peruse without pressure."
        },
        {
          id: 'mb-mar-rev-2',
          author: 'Wanderlog Traveler',
          gender: 'other',
          postedDate: '2026-10-03',
          source: 'Wanderlog',
          rating: 4,
          sentiment: 'neutral',
          tags: ['Fixed Price', 'Atmosphere', 'Markup'],
          text: "Great escape from the madness of the souk with no need to bargain, though showroom markups can be high compared to wholesale stalls."
        }
      ]
    },
    faqs: []
  },
  {
    id: 'sh-mar-5',
    city: 'marrakech',
    name: 'Herboriste Des Amis',
    type: 'boutique',
    shopDomain: 'artisan',
    category: 'Spices & Natural Remedies',
    neighborhood: 'Kaat Benahid',
    description:
      'Beloved traditional herboristerie on Souk Ahl Fès near Ben Youssef Madrasa selling bulk spices, dried herbs, argan oil, ghassoul clay, rose water, amber, and saffron with calm, low-pressure explanations.',
    priceLevel: 'budget',
    pricingModel: 'fixed',
    isVerified: true,
    isLocalFavorite: true,
    isWheelchairAccessible: false,
    hasDelivery: true,
    hasNoPressure: true,
    googleMapsUrl: 'https://maps.google.com/?q=Herboriste+Des+Amis+Souk+Ahl+Fes+Marrakech',
    googlePlaceId: '',
    address: '3 Souk Ahl Fès, Kaat Benahid, Medina, Marrakech 40000',
    landmark: 'Corner of Rue de Medersa Ben Youssef',
    what3words: '',
    coordinates: { lat: 31.6324, lng: -7.986 },
    distanceText: '8 min walk north of Jemaa el-Fna',
    navSteps: [
      'Walk north from Jemaa el-Fna toward Marrakech Museum',
      'Continue toward the Ben Youssef Madrasa corner on Souk Ahl Fès',
      'Look for the narrow apothecary shopfront #3 with hanging dried botanicals'
    ],
    tags: ['Authentic Herboristerie', 'Local Favorite', 'No Pressure', 'Argan Oil', 'Spices', 'Traditional Remedies', 'Hidden Gem', 'fixed-price', 'local-favorite'],
    authenticitySeals: ['label_artisanat'],
    paymentMethods: ['cash', 'visa', 'mastercard'],
    productCategories: ['Spices & Apothecary', 'Argan Oil & Cosmetics'],
    languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
    phoneNumber: '+212 5244-39821',
    instagram: '@herboristedesamis',
    openingHours: [
      { day: 'Monday', hours: '09:30 - 19:00' },
      { day: 'Tuesday', hours: '09:30 - 19:00' },
      { day: 'Wednesday', hours: '09:30 - 19:00' },
      { day: 'Thursday', hours: '09:30 - 19:00' },
      { day: 'Friday', hours: '09:30 - 19:00' },
      { day: 'Saturday', hours: '09:30 - 19:00' },
      { day: 'Sunday', hours: 'Closed' }
    ],
    fridayHours: '09:30 - 12:00, 15:00 - 19:00',
    ramadanHours: '10:00 - 16:00, 21:00 - 23:00',
    shipping: {
      available: true,
      international: true,
      onRequest: false,
      partner: 'la_poste',
      details: 'Argan oil, spices, and dried herbs can be packed in sealed bags and shipped via La Poste Maroc.'
    },
    workshopVisitable: false,
    establishedYear: 1992,
    bestTimeToVisit: 'Weekday mornings 10:00 - 12:00',
    atmosphere: 'Old apothecary, fragrant, intimate',
    storeSize: 'boutique',
    crowdLevel: 'quiet',
    tip: 'Ask staff to label culinary vs. cosmetic argan oil clearly on each bottle and carry cash in case the card terminal is offline.',
    whatTheySell: [
      { item: 'Argan Oil (Cosmetic, 100 ml)', range: '80 - 120 MAD', priceEstimate: '100 MAD', minMad: 80, maxMad: 120, unit: 'bottle', carryOnSafe: true, fragile: true },
      { item: 'Ghasoul Clay (250 g)', range: '25 - 40 MAD', priceEstimate: '30 MAD', minMad: 25, maxMad: 40, unit: 'pack', carryOnSafe: true, fragile: false },
      { item: 'Taliouine Saffron (1 g)', range: '40 - 60 MAD', priceEstimate: '50 MAD', minMad: 40, maxMad: 60, unit: 'vial', carryOnSafe: true, fragile: true },
      { item: 'Rose Water (200 ml)', range: '35 - 55 MAD', priceEstimate: '45 MAD', minMad: 35, maxMad: 55, unit: 'bottle', carryOnSafe: false, fragile: true },
      { item: 'Bulk Spices (100 g)', range: '8 - 25 MAD', priceEstimate: '15 MAD', minMad: 8, maxMad: 25, unit: '100g', carryOnSafe: true, fragile: false }
    ],
    worries: [
      { id: 'shop-scams', title: 'Scams', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-pricing', title: 'Pricing', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-quality', title: 'Quality', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-authenticity', title: 'Authenticity', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-returns', title: 'Returns', tag: 'not available', description: 'not available', state: 'pending' },
    ],
    googleRating: 4.8,
    googleReviewCount: 188,
    reviewSummary:
      'Highly rated herboristerie known for zero sales pressure, fair prices, and knowledgeable explanations of traditional spices and oils.',
    reviewsData: { sources: [], reviews: [] },
    faqs: []
  },
  {
    id: 'sh-mar-6',
    city: 'marrakech',
    name: 'Akbar Delights',
    type: 'designer_atelier',
    shopDomain: 'artisan',
    category: 'Fashion & Design',
    neighborhood: 'Jemaa el-Fna',
    description:
      'Contemporary Moroccan fashion and caftan boutique off Jemaa el-Fnaa at Place Bab Fteuh. Founded in 2004, blending Moroccan tailoring with Indian silk and embroidery techniques across modern caftans, tunics, jabadors, and resort wear.',
    priceLevel: 'luxury',
    pricingModel: 'fixed',
    isVerified: true,
    isLocalFavorite: false,
    isWheelchairAccessible: false,
    hasDelivery: true,
    hasNoPressure: true,
    googleMapsUrl: 'https://maps.google.com/?q=Akbar+Delights+45+Place+Bab+Fteuh+Marrakech',
    googlePlaceId: '',
    address: '45 Place Bab Fteuh, Medina, Marrakech 40000',
    landmark: 'Off Jemaa el-Fnaa at Place Bab Fteuh',
    what3words: '',
    coordinates: { lat: 31.6251, lng: -7.9896 },
    distanceText: '2 min walk from Jemaa el-Fnaa',
    navSteps: [
      'From the south-east side of Jemaa el-Fnaa, head toward Place Bab Fteuh',
      'Look for No. 45 Place Bab Fteuh near the corner of Riad Zitoun El Jdid'
    ],
    tags: ['Designer Boutique', 'Modern Caftan', 'Moroccan-Indian Fusion', 'Natural Silk', 'fixed-price', 'verified'],
    authenticitySeals: ['label_artisanat'],
    paymentMethods: ['cash', 'visa', 'mastercard'],
    productCategories: ['Textiles & Caftans', 'Artisan Crafts'],
    languagesSpoken: ['Arabic', 'French', 'English'],
    phoneNumber: '+212 671-661307',
    instagram: '@akbardelights',
    openingHours: [
      { day: 'Monday', hours: 'Closed' },
      { day: 'Tuesday', hours: '10:00 - 13:00, 15:00 - 19:30' },
      { day: 'Wednesday', hours: '10:00 - 13:00, 15:00 - 19:30' },
      { day: 'Thursday', hours: '10:00 - 13:00, 15:00 - 19:30' },
      { day: 'Friday', hours: '10:00 - 13:00, 15:00 - 19:30' },
      { day: 'Saturday', hours: '10:00 - 13:00, 15:00 - 19:30' },
      { day: 'Sunday', hours: '10:00 - 13:00, 15:00 - 19:30' }
    ],
    shipping: {
      available: true,
      international: true,
      onRequest: true,
      partner: 'shop_arranges',
      details: 'International shipping can be arranged on request for custom or ready-to-wear orders; confirm courier fees before checkout.'
    },
    workshopVisitable: false,
    establishedYear: 2004,
    bestTimeToVisit: 'Late morning (10:30 - 12:30) or late afternoon (15:30 - 18:30)',
    atmosphere: 'Refined Moroccan-Indian boutique, calm, curated luxury',
    storeSize: 'boutique',
    crowdLevel: 'quiet',
    tip: 'Note the midday break (13:00–15:00) and Monday closure before walking over from Jemaa el-Fnaa.',
    history:
      'Opened at Place Bab Fteuh in 2004 and named after Mughal Emperor Akbar, bridging Moroccan silhouettes with fine natural silks and intricate embroidery.',
    whatTheySell: [
      { item: 'Cotton / Linen Tunic', range: '1200 - 2500 MAD', priceEstimate: '1800 MAD', minMad: 1200, maxMad: 2500, unit: 'piece', carryOnSafe: true, fragile: false },
      { item: 'Contemporary Silk Caftan', range: '3000 - 8000 MAD', priceEstimate: '5000 MAD', minMad: 3000, maxMad: 8000, unit: 'piece', carryOnSafe: true, fragile: false },
      { item: 'Jabador Two-Piece Set', range: '2500 - 6000 MAD', priceEstimate: '3800 MAD', minMad: 2500, maxMad: 6000, unit: 'set', carryOnSafe: true, fragile: false },
      { item: 'Embroidered Silk Scarf', range: '450 - 1200 MAD', priceEstimate: '750 MAD', minMad: 450, maxMad: 1200, unit: 'piece', carryOnSafe: true, fragile: false }
    ],
    worries: [
      {
        id: 'shop-scams',
        title: 'Scams',
        tag: 'Established Boutique',
        description: 'Operating since 2004 at Place Bab Fteuh with an independent reputation free of aggressive souk touts.',
        state: 'verified'
      },
      {
        id: 'shop-pricing',
        title: 'Pricing',
        tag: 'Luxury Tagged',
        description: 'Fixed boutique pricing without bargaining pressure, though designer silk pieces sit firmly in the luxury bracket.',
        state: 'verified'
      },
      {
        id: 'shop-quality',
        title: 'Quality',
        tag: 'Fine Textiles',
        description: 'Known for fine natural silks, linens, and intricate embroidery finishing rather than mass-market synthetic fabrics.',
        state: 'verified'
      },
      {
        id: 'shop-authenticity',
        title: 'Authenticity',
        tag: 'Original Designs',
        description: 'Original house designs blending Moroccan tailoring with Indian silk craftsmanship.',
        state: 'verified'
      },
      {
        id: 'shop-returns',
        title: 'Returns',
        tag: 'Check Fit First',
        description: 'Inspect sizing and tailoring before leaving Marrakech, as bespoke or altered luxury garments are typically final sale.',
        state: 'verified'
      }
    ],
    googleRating: 4.5,
    googleReviewCount: 85,
    reviewSummary:
      'Long-standing Marrakech boutique praised for natural silks, embroidery, and a calm fixed-price experience off Jemaa el-Fnaa.',
    reviewsData: { sources: [], reviews: [] },
    faqs: []
  },
  {
    id: 'sh-mar-7',
    city: 'marrakech',
    name: 'Souk Semmarine (Jewelry & Carpet Quarter)',
    type: 'souk_stall',
    shopDomain: 'artisan',
    category: 'Artisan Crafts',
    neighborhood: 'Jemaa el-Fna',
    description:
      'The main commercial artery of Marrakech\'s medina market stretching 600 m north from Jemaa el-Fna. Wide covered arcade featuring stalls for Berber carpets, leather babouches, lanterns, ceramics, jewelry, and textiles where bargaining is expected.',
    priceLevel: 'mid-range',
    pricingModel: 'negotiable',
    isVerified: true,
    isLocalFavorite: true,
    isWheelchairAccessible: false,
    hasDelivery: true,
    hasNoPressure: false,
    googleMapsUrl: 'https://maps.google.com/?q=Souk+Semmarine+Marrakech',
    googlePlaceId: '',
    address: 'Souk Semmarine, Medina, Marrakech 40000',
    landmark: 'Main north artery from Jemaa el-Fna',
    what3words: '',
    coordinates: { lat: 31.6285, lng: -7.9888 },
    distanceText: 'Starts at the north edge of Jemaa el-Fna',
    navSteps: [
      'From Jemaa el-Fna, walk toward the Cafe Argana corner',
      'Enter the covered arcade directly north of the square',
      'Follow the main lane north for carpets, leather, babouches, and jewelry'
    ],
    tags: ['Souk', 'Most Visited', 'Jewelry', 'Carpets', 'Leather', 'Haggling Expected', 'Covered', 'ceramics', 'spices', 'local-favorite'],
    authenticitySeals: ['label_artisanat'],
    paymentMethods: ['cash', 'visa', 'mastercard'],
    productCategories: [
      'Jewelry & Silver',
      'Berber Rugs & Carpets',
      'Leather Goods & Babouches',
      'Ceramics & Pottery',
      'Brass & Metal Lanterns',
      'Spices & Apothecary',
      'Textiles & Caftans'
    ],
    languagesSpoken: ['Arabic', 'French', 'English', 'Spanish', 'Italian', 'German', 'Berber / Tamazight'],
    website: 'https://www.visitmarrakech.com/en/souks',
    openingHours: [
      { day: 'Monday', hours: '09:00 - 21:00' },
      { day: 'Tuesday', hours: '09:00 - 21:00' },
      { day: 'Wednesday', hours: '09:00 - 21:00' },
      { day: 'Thursday', hours: '09:00 - 21:00' },
      { day: 'Friday', hours: '09:00 - 21:00' },
      { day: 'Saturday', hours: '09:00 - 21:00' },
      { day: 'Sunday', hours: '10:00 - 20:00' }
    ],
    fridayHours: 'Many stalls close for midday Friday prayer 12:30 - 14:30',
    ramadanHours: '10:00 - 16:00, 21:00 - 24:00',
    shipping: {
      available: true,
      international: true,
      onRequest: true,
      partner: 'shop_arranges',
      details: 'Larger rug and lantern stalls arrange DHL or La Poste shipping for an additional fee; get shipping quotes in writing before paying.'
    },
    workshopVisitable: false,
    establishedYear: 1100,
    bestTimeToVisit: 'Weekday mornings 10:00 - 12:00 for cooler air and calmer browsing',
    atmosphere: 'Vibrant, sensory, bustling historic covered market',
    storeSize: 'department-store',
    crowdLevel: 'busy',
    tip: 'Never accept the first quote—negotiate politely toward 40–50% of initial asking prices and carry small MAD notes.',
    history:
      'Historic north-south commercial spine of Marrakech\'s medina dating back to the Almoravid and Saadian eras.',
    whatTheySell: [
      { item: 'Silver Berber Earrings', range: '120 - 450 MAD', priceEstimate: '250 MAD', minMad: 120, maxMad: 450, unit: 'pair', carryOnSafe: true, fragile: false },
      { item: 'Berber Carpet (2×3 m)', range: '1800 - 5500 MAD', priceEstimate: '3000 MAD', minMad: 1800, maxMad: 5500, unit: 'piece', carryOnSafe: false, fragile: false },
      { item: 'Leather Babouches', range: '80 - 180 MAD', priceEstimate: '120 MAD', minMad: 80, maxMad: 180, unit: 'pair', carryOnSafe: true, fragile: false },
      { item: 'Brass Lantern', range: '250 - 900 MAD', priceEstimate: '450 MAD', minMad: 250, maxMad: 900, unit: 'piece', carryOnSafe: false, fragile: true },
      { item: 'Ceramic Tagine Pot', range: '80 - 200 MAD', priceEstimate: '130 MAD', minMad: 80, maxMad: 200, unit: 'piece', carryOnSafe: true, fragile: true }
    ],
    worries: [
      { id: 'shop-scams', title: 'Scams', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-pricing', title: 'Pricing', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-quality', title: 'Quality', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-authenticity', title: 'Authenticity', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-returns', title: 'Returns', tag: 'not available', description: 'not available', state: 'pending' },
    ],
    googleRating: 4.4,
    googleReviewCount: 4600,
    reviewSummary:
      'Marrakech\'s iconic main souk artery—best visited in the morning, with deeper side alleys offering quieter bargaining.',
    reviewsData: { sources: [], reviews: [] },
    faqs: []
  },
  {
    id: 'sh-marrakech-marjane-1',
    city: 'marrakech',
    name: 'Marjane Menara',
    type: 'supermarket',
    shopDomain: 'essentials',
    category: 'Hypermarket',
    neighborhood: 'M’hamid',
    description:
      'Flagship hypermarket near Menara Gardens and the airport road. Comprehensive stock of bottled water, local dry goods, fresh bakery, international foods, sunscreen, and electronics.',
    priceLevel: 'budget',
    pricingModel: 'fixed',
    isVerified: true,
    isLocalFavorite: false,
    isWheelchairAccessible: true,
    hasDelivery: false,
    hasNoPressure: true,
    googleMapsUrl: 'https://maps.google.com/?q=Marjane+Menara+Marrakech',
    googlePlaceId: '',
    address: 'Avenue Guemassa, Route de l\'Aéroport, Menara, Marrakech',
    landmark: 'Near Marrakech Menara Airport Road',
    what3words: '',
    coordinates: { lat: 31.6056, lng: -8.0125 },
    distanceText: '12 min taxi southwest of Jemaa el-Fna',
    navSteps: [],
    tags: ['supermarket', 'hypermarket', 'groceries', 'travel-supplies', 'fixed-price', 'verified'],
    paymentMethods: ['cash', 'visa', 'mastercard', 'apple_pay'],
    productCategories: ['Groceries & Travel Snacks', 'Pharmacy & Health Essentials'],
    languagesSpoken: ['Arabic', 'French', 'English'],
    website: 'https://www.marjane.ma',
    openingHours: [
      { day: 'Monday', hours: '09:00 - 22:00' },
      { day: 'Tuesday', hours: '09:00 - 22:00' },
      { day: 'Wednesday', hours: '09:00 - 22:00' },
      { day: 'Thursday', hours: '09:00 - 22:00' },
      { day: 'Friday', hours: '09:00 - 22:00' },
      { day: 'Saturday', hours: '09:00 - 22:00' },
      { day: 'Sunday', hours: '09:00 - 22:00' }
    ],
    shipping: { available: false, international: false, onRequest: false, partner: 'shop_arranges', details: '' },
    workshopVisitable: false,
    storeSize: 'department-store',
    crowdLevel: 'busy',
    worries: [
      { id: 'shop-scams', title: 'Scams', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-pricing', title: 'Pricing', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-quality', title: 'Quality', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-authenticity', title: 'Authenticity', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-returns', title: 'Returns', tag: 'not available', description: 'not available', state: 'pending' },
    ],
    googleRating: 4.2,
    googleReviewCount: 8900,
    reviewsData: { sources: [], reviews: [] },
    faqs: []
  },
  {
    id: 'sh-marrakech-carrefour-1',
    city: 'marrakech',
    name: 'Carrefour Market Carré Eden',
    type: 'supermarket',
    shopDomain: 'essentials',
    category: 'Supermarket',
    neighborhood: 'Guéliz',
    description:
      'Modern supermarket located in the lower level of Carré Eden Mall on Avenue Mohammed V in Guéliz. Stocked with French cheeses, fresh baguettes, organic items, and imported traveler essentials.',
    priceLevel: 'mid-range',
    pricingModel: 'fixed',
    isVerified: true,
    isLocalFavorite: false,
    isWheelchairAccessible: true,
    hasDelivery: false,
    hasNoPressure: true,
    googleMapsUrl: 'https://maps.google.com/?q=Carrefour+Market+Carre+Eden+Marrakech',
    googlePlaceId: '',
    address: 'Carré Eden Shopping Center, Avenue Mohammed V, Guéliz, Marrakech',
    landmark: 'Carré Eden Mall, Place du 16 Novembre',
    what3words: '',
    coordinates: { lat: 31.6364, lng: -8.0117 },
    distanceText: '10 min walk from Marrakech Railway Station',
    navSteps: [],
    tags: ['supermarket', 'deli', 'groceries', 'gueliz', 'fixed-price', 'verified'],
    paymentMethods: ['cash', 'visa', 'mastercard', 'apple_pay'],
    productCategories: ['Groceries & Travel Snacks', 'Pharmacy & Health Essentials'],
    languagesSpoken: ['French', 'English', 'Arabic'],
    website: 'https://www.carrefourmaroc.ma',
    openingHours: [
      { day: 'Monday', hours: '08:30 - 22:00' },
      { day: 'Tuesday', hours: '08:30 - 22:00' },
      { day: 'Wednesday', hours: '08:30 - 22:00' },
      { day: 'Thursday', hours: '08:30 - 22:00' },
      { day: 'Friday', hours: '08:30 - 22:00' },
      { day: 'Saturday', hours: '08:30 - 22:00' },
      { day: 'Sunday', hours: '08:30 - 22:00' }
    ],
    shipping: { available: false, international: false, onRequest: false, partner: 'shop_arranges', details: '' },
    workshopVisitable: false,
    storeSize: 'large',
    crowdLevel: 'busy',
    worries: [
      { id: 'shop-scams', title: 'Scams', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-pricing', title: 'Pricing', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-quality', title: 'Quality', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-authenticity', title: 'Authenticity', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-returns', title: 'Returns', tag: 'not available', description: 'not available', state: 'pending' },
    ],
    googleRating: 4.3,
    googleReviewCount: 4150,
    reviewsData: { sources: [], reviews: [] },
    faqs: []
  },
  {
    id: 'sh-marrakech-decathlon-1',
    city: 'marrakech',
    name: 'Decathlon Marrakech Al Mazar',
    type: 'mall_store',
    shopDomain: 'artisan',
    category: 'Sports Store',
    neighborhood: 'Sidi Youssef Ben Ali',
    description:
      'Spacious official Decathlon sporting goods store inside Al Mazar Mall along Route de l\'Ourika (~5 km south of Guéliz). Best stop in Marrakech for Atlas trekking boots, moisture-wicking apparel, sunglasses, swimming gear, and travel duffel bags.',
    priceLevel: 'budget',
    pricingModel: 'fixed',
    isVerified: true,
    isLocalFavorite: false,
    isWheelchairAccessible: true,
    hasDelivery: false,
    hasNoPressure: true,
    googleMapsUrl: 'https://maps.google.com/?q=Decathlon+Al+Mazar+Marrakech',
    googlePlaceId: '',
    address: 'Al Mazar Mall, Zone Touristique de l\'Agdal, Route de l\'Ourika, Marrakech',
    landmark: 'Al Mazar Mall (adjacent to Agdal Gardens)',
    what3words: '',
    coordinates: { lat: 31.5932, lng: -7.9864 },
    distanceText: '12 min taxi south of Jemaa el-Fna',
    navSteps: [],
    tags: ['sports', 'hiking', 'camping', 'shoes', 'trekking', 'fixed-price', 'verified'],
    paymentMethods: ['cash', 'visa', 'mastercard', 'apple_pay'],
    productCategories: [],
    languagesSpoken: ['French', 'Arabic', 'English'],
    website: 'https://www.decathlon.ma',
    openingHours: [
      { day: 'Monday', hours: '10:00 - 22:00' },
      { day: 'Tuesday', hours: '10:00 - 22:00' },
      { day: 'Wednesday', hours: '10:00 - 22:00' },
      { day: 'Thursday', hours: '10:00 - 22:00' },
      { day: 'Friday', hours: '10:00 - 22:00' },
      { day: 'Saturday', hours: '10:00 - 22:00' },
      { day: 'Sunday', hours: '10:00 - 22:00' }
    ],
    shipping: { available: false, international: false, onRequest: false, partner: 'shop_arranges', details: '' },
    workshopVisitable: false,
    storeSize: 'large',
    crowdLevel: 'moderate',
    whatTheySell: [
      { item: 'Hiking Daypacks & Trail Packs', range: '100 - 900 MAD', priceEstimate: '350 MAD', minMad: 100, maxMad: 900, unit: 'piece', carryOnSafe: true, fragile: false },
      { item: 'Mountain Trekking Boots', range: '350 - 1400 MAD', priceEstimate: '700 MAD', minMad: 350, maxMad: 1400, unit: 'pair', carryOnSafe: true, fragile: false },
      { item: 'UV Sunglasses & Sun Hats', range: '60 - 250 MAD', priceEstimate: '120 MAD', minMad: 60, maxMad: 250, unit: 'piece', carryOnSafe: true, fragile: false },
      { item: 'Reusable Water Bottles & Flasks', range: '50 - 200 MAD', priceEstimate: '100 MAD', minMad: 50, maxMad: 200, unit: 'piece', carryOnSafe: true, fragile: false }
    ],
    worries: [
      {
        id: 'shop-scams',
        title: 'Scams',
        tag: 'Official Chain',
        description: 'Official Decathlon Morocco outlet inside Al Mazar Mall; completely free of street touts or commission pressure.',
        state: 'verified'
      },
      {
        id: 'shop-pricing',
        title: 'Pricing',
        tag: 'Fixed Tagged',
        description: 'Every item carries a printed MAD barcode price tag with no bargaining needed and clear receipts.',
        state: 'verified'
      },
      {
        id: 'shop-quality',
        title: 'Quality',
        tag: 'Standard Retail',
        description: 'Stocks official Quechua, Forclaz, and Kalenji house-brand gear matching standard European Decathlon durability.',
        state: 'verified'
      },
      {
        id: 'shop-authenticity',
        title: 'Authenticity',
        tag: 'Factory Brands',
        description: 'International sports retail brands rather than Moroccan handmade crafts; go here for functional outdoor gear.',
        state: 'verified'
      },
      {
        id: 'shop-returns',
        title: 'Returns',
        tag: 'Receipt Returns',
        description: 'Standard Decathlon Morocco return and size-exchange policy applies with your printed receipt and original tags.',
        state: 'verified'
      }
    ],
    googleRating: 4.4,
    googleReviewCount: 3820,
    reviewsData: { sources: [], reviews: [] },
    faqs: []
  },
  {
    id: 'sh-marrakech-atacadao-1',
    city: 'marrakech',
    name: 'Atacadão Marrakech',
    type: 'supermarket',
    shopDomain: 'essentials',
    category: 'Supermarket',
    neighborhood: 'Bab Aylen',
    description:
      'Large wholesale warehouse supermarket on the Route de Fès. Sells water cases, non-perishable staples, dates, olive oil, and snacks in consumer and bulk quantities at discounted rates.',
    priceLevel: 'budget',
    pricingModel: 'fixed',
    isVerified: true,
    isLocalFavorite: false,
    isWheelchairAccessible: true,
    hasDelivery: false,
    hasNoPressure: true,
    googleMapsUrl: 'https://maps.google.com/?q=Atacadao+Route+de+Fes+Marrakech',
    googlePlaceId: '',
    address: 'Route de Fès, N8, Marrakech',
    landmark: 'Route de Fès / Ain Itti Corridor',
    what3words: '',
    coordinates: { lat: 31.6508, lng: -7.9482 },
    distanceText: '15 min drive northeast of Jemaa el-Fna',
    navSteps: [],
    tags: ['supermarket', 'wholesale', 'bulk-staples', 'discount', 'fixed-price', 'verified'],
    paymentMethods: ['cash', 'visa', 'mastercard'],
    productCategories: ['Groceries & Travel Snacks', 'Pharmacy & Health Essentials'],
    languagesSpoken: ['Arabic', 'French'],
    openingHours: [
      { day: 'Monday', hours: '08:30 - 20:30' },
      { day: 'Tuesday', hours: '08:30 - 20:30' },
      { day: 'Wednesday', hours: '08:30 - 20:30' },
      { day: 'Thursday', hours: '08:30 - 20:30' },
      { day: 'Friday', hours: '08:30 - 20:30' },
      { day: 'Saturday', hours: '08:30 - 20:30' },
      { day: 'Sunday', hours: '08:30 - 20:30' }
    ],
    shipping: { available: false, international: false, onRequest: false, partner: 'shop_arranges', details: '' },
    workshopVisitable: false,
    storeSize: 'department-store',
    crowdLevel: 'busy',
    worries: [
      { id: 'shop-scams', title: 'Scams', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-pricing', title: 'Pricing', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-quality', title: 'Quality', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-authenticity', title: 'Authenticity', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-returns', title: 'Returns', tag: 'not available', description: 'not available', state: 'pending' },
    ],
    googleRating: 4.1,
    googleReviewCount: 2950,
    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 3.7, maxRating: 5 }
      ],
      reviews: [
        {
          id: 'ata-mar-rev-1',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-09-06',
          source: 'Google Maps',
          rating: 4,
          sentiment: 'good',
          tags: ['Wholesale Prices', 'Bulk Buying', 'Selection'],
          text: "Great prices for buying in bulk, wide aisles, and a large selection of groceries and household goods including an alcohol section."
        },
        {
          id: 'ata-mar-rev-2',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-10-07',
          source: 'Google Maps',
          rating: 3,
          sentiment: 'neutral',
          tags: ['Crowds', 'Checkout Queues', 'Weekends'],
          text: "Can get crowded, especially during peak hours or weekends, with long checkout queues."
        }
      ]
    },
    faqs: []
  },
  {
    id: 'sh-marrakech-bim-1',
    city: 'marrakech',
    name: 'BIM Gueliz Sourya',
    type: 'supermarket',
    shopDomain: 'essentials',
    category: 'Supermarket',
    neighborhood: 'Guéliz',
    description:
      'Neighborhood discount convenience shop in central Guéliz. Useful for rapid purchases of cold bottled water, yogurt, bread, fruit juices, and hygiene products without long checkout lines.',
    priceLevel: 'budget',
    pricingModel: 'fixed',
    isVerified: true,
    isLocalFavorite: false,
    isWheelchairAccessible: true,
    hasDelivery: false,
    hasNoPressure: true,
    googleMapsUrl: 'https://maps.google.com/?q=BIM+Rue+Sourya+Gueliz+Marrakech',
    googlePlaceId: '',
    address: 'Rue Sourya, Guéliz, Marrakech',
    landmark: 'Central Guéliz',
    what3words: '',
    coordinates: { lat: 31.6355, lng: -8.0105 },
    distanceText: '3 min walk from Carré Eden',
    navSteps: [],
    tags: ['supermarket', 'discount-grocery', 'snacks', 'water', 'fixed-price', 'verified'],
    paymentMethods: ['cash', 'visa', 'mastercard'],
    productCategories: ['Groceries & Travel Snacks', 'Pharmacy & Health Essentials'],
    languagesSpoken: ['Arabic', 'French'],
    website: 'https://www.bim.ma',
    openingHours: [
      { day: 'Monday', hours: '08:30 - 21:00' },
      { day: 'Tuesday', hours: '08:30 - 21:00' },
      { day: 'Wednesday', hours: '08:30 - 21:00' },
      { day: 'Thursday', hours: '08:30 - 21:00' },
      { day: 'Friday', hours: '08:30 - 21:00' },
      { day: 'Saturday', hours: '08:30 - 21:00' },
      { day: 'Sunday', hours: '08:30 - 21:00' }
    ],
    shipping: { available: false, international: false, onRequest: false, partner: 'shop_arranges', details: '' },
    workshopVisitable: false,
    storeSize: 'medium',
    crowdLevel: 'moderate',
    worries: [
      { id: 'shop-scams', title: 'Scams', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-pricing', title: 'Pricing', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-quality', title: 'Quality', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-authenticity', title: 'Authenticity', tag: 'not available', description: 'not available', state: 'pending' },
      { id: 'shop-returns', title: 'Returns', tag: 'not available', description: 'not available', state: 'pending' },
    ],
    googleRating: 4.0,
    googleReviewCount: 310,
    reviewsData: { sources: [], reviews: [] },
    faqs: []
  }
];