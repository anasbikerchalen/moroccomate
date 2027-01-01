/**
 * =========================================================================
 * MOROCCAN MATE — CANONICAL FOOD (EAT) MASTER TEMPLATE & OPTIONS BIBLE
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file serves as the SINGLE SOURCE OF TRUTH for all food & dining listings.
 * Any new array or allowed option MUST be added here first.
 *
 * Use this file as the master reference when feeding data to external AI models
 * or human contributors for web research and listing creation.
 *
 * ALLOWED OPTIONS BIBLE:
 * - id:                  'e-[city]-[id]' | 'eat-[city]-[slug]' (e.g., 'e-marrakech-1' or 'eat-marrakech-le-jardin')
 * - city:                Valid CityId (e.g. 'marrakech' | 'fes' | 'agadir' | 'tangier' | 'casablanca' | 'essaouira' | 'chefchaouen' | 'rabat')
 * - lifestyle:           'lean' | 'balanced' | 'premium'
 * - groupTypes:          'solo' | 'couple' | 'family' | 'friends' | 'large-groups' | 'seniors' | 'business-friendly' | 'kids-friendly' | 'nature-lover'
 * - mealTypes:           'breakfast' | 'lunch' | 'dinner' | 'late-night' | 'snack' | 'brunch' | 'drinks' | 'afternoon-tea' | 'flexible'
 * - experienceTypes:     'street-food' | 'fine-dining' | 'casual' | 'cafes-tea' | 'hidden-gem' | 'rooftop' | 'traditional' | 'market-stall' | 'beach-club' | 'lounge' | 'romantic' | 'seafood' | 'bistro' | 'bakery'
 * - foodStyles:          'Moroccan' | 'Seafood' | 'Berber' | 'Tagine & Couscous' | 'French-Moroccan' | 'Italian' | 'Mediterranean' | 'Middle Eastern' | 'Cafe & Pastry' | 'Grill & BBQ' | 'Vegetarian/Vegan' | 'International' (UI fallback/i18n also supports 'French' | 'Spanish' | 'European' | 'Asian' | 'Pizza' | 'Fusion' | 'Cafe' | 'Bakery' | 'Patisserie' | 'Healthy' | 'Steakhouse' | 'Grill' | 'Sushi' | 'Tapas' | 'Burger' | 'Dessert')
 * - cuisineTags:         'moroccan-traditional' | 'international' | 'cafe-pastry' | 'seafood'
 * - archetypeAffinity:   'modern-nomad' | 'history-weaver' | 'sensory-seeker' | 'quiet-mystic' | 'social-collector' | 'luxury-curator' | 'first-timer' | 'culture' | 'adventure' | 'relaxed' | 'foodie' | 'budget' | 'luxury' | 'nomad'
 * - vibeTags:            'authentic' | 'romantic' | 'intimate' | 'family-friendly' | 'step-free' | 'rooftop' | 'sunset-view' | 'live-music' | 'hidden-gem' | 'hole-in-wall' | 'quiet' | 'tranquil' | 'relaxed' | 'bustling' | 'local-favorite' | 'courtyard' | 'shaded'
 * - crowdLevel:          'quiet' | 'balanced' | 'bustling'
 * - paymentMethods:      'cash' | 'credit_card' | 'visa' | 'mastercard' | 'cmi' | 'apple_pay' | 'google_pay' | 'contactless'
 * - reservationMethod:   'whatsapp' | 'phone' | 'website' | 'online' | 'walk-in' | 'email'
 * - closedDays:          'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'
 * - seatingTypes:        'indoor' | 'outdoor' | 'rooftop' | 'terrace' | 'courtyard' | 'street-side' | 'garden' | 'beachfront'
 * - viewType:            'ocean' | 'sea' | 'beach' | 'garden' | 'street' | 'city' | 'medina' | 'panoramic' | 'pool' | 'mountain' | 'marina' | 'courtyard' | 'rooftop' | 'interior' | 'none'
 * - languagesSpoken:     'Arabic' | 'French' | 'English' | 'Spanish' | 'German' | 'Italian' | 'Japanese' | 'Berber / Amazigh'
 * - alcoholPolicy:       'serves-alcohol' | 'dry'
 * - halalStatus:         'likely-halal-food' | 'halal-certified' | 'unknown' | 'non-halal'
 * - ramadanFriendly:     'serves-lunch' | 'special-ftour' | 'closed'
 * - badge:               'local' | 'splurge' | 'hidden-gem' | 'local-favorite' | 'tourist-trap'
 * - verificationStatus:  'verified' | 'unverified' | 'possibly-closed' | 'wrong-city'
 * - isTemporarilyHidden: boolean (true when temporarily closed, unverified, or under renovation)
 * - tags:                'moroccan' | 'halal' | 'vegetarian' | 'vegan' | 'gluten-free' | 'alcohol' | 'dry' | 'breakfast' | 'brunch' | 'lunch' | 'dinner' | 'late-night' | 'afternoon-tea' | 'drinks' | 'snack' | 'seafood' | 'street-food' | 'fine-dining' | 'traditional' | 'cafes-tea' | 'cafe-pastry' | 'coffee' | 'tea' | 'juice' | 'cocktails' | 'steakhouse' | 'grill' | 'rooftop' | 'terrace' | 'courtyard' | 'sunset-view' | 'live-music' | 'wifi' | 'ac' | 'medina' | 'beach' | 'delivery' | 'parking' | 'family' | 'family-friendly' | 'couple' | 'friends' | 'wheelchair-accessible' | 'step-free' | 'budget' | 'fine' | 'price-budget' | 'price-mid' | 'price-premium' | 'hidden-gem' | 'hole-in-wall' | 'local-favorite' | 'authentic' | 'ramadan-friendly'
 * - reviews.sources:     'Google Maps' | 'Tripadvisor' | 'Restaurant Guru' | 'TheFork' | 'Wanderlog' | 'Reddit'
 *
 * FIT CHECK & FOOD PAGE CONSISTENCY RULES:
 * 1. `neighborhood` must use exact names from `touristic_organization.md` for that city.
 * 2. `pricePerPerson` uses the internal `1..150` scale (<=10 = $, 11..24 = $$, >=25 or lifestyle:'premium' = $$$;
 *    UI multiplies by 6..12 for MAD estimates). Never put raw MAD here — menu item prices ARE in MAD.
 * 3. Always set `quiz.cuisineTags` ('moroccan-traditional' | 'international' | 'cafe-pastry' | 'seafood');
 *    the food quiz and filter scorer check `cuisineTags` FIRST before falling back to `foodStyles`.
 * 4. Always use singular `'couple'` and `'family'` in `groupTypes` (plus `'kids-friendly'` when suitable);
 *    include applicable travel-style IDs (`'modern-nomad' | 'history-weaver' | 'sensory-seeker' | 'quiet-mystic' | 'social-collector' | 'luxury-curator'`)
 *    in `archetypeAffinity` alongside `'first-timer' | 'culture' | 'adventure' | 'relaxed' | 'foodie' | 'budget' | 'luxury'`.
 * 5. Keep booleans synced with policies & tags: `servesAlcohol: false` <-> `alcoholPolicy: 'dry'` (Bars quiz rejects `dry`);
 *    `servesAlcohol: true` <-> `alcoholPolicy: 'serves-alcohol'` + `'alcohol'`/`'drinks'` tags; avoid `halalStatus: 'unknown'`.
 *    Sync `wiFi`, `airConditioning`, `wheelchairAccessible` with `'wifi'`, `'ac'`, `'wheelchair-accessible'`/`'step-free'` in `tags`/`vibeTags`.
 * 6. Always populate `ui.exactAddressAndCoordinates` (`{ address, lat, lng }`) for GPS distance sorting and controller health checks.
 * 7. Inside `ui.weeklySchedule`, use `{ day, openTime, closeTime, isClosed }` synced with `openTime`/`closeTime` and `filter.closedDays`.
 *    Include `'online'` in `reservationMethod` when `bookingUrl`/`website` allows web reservations, or `'whatsapp'` with `whatsappNumber`.
 * 8. `worries` (5 canonical IDs) and `reviewsData` belong at the root of each listing; leave `worries` as `state: 'pending'`
 *    (`tag: 'not available'`) and `reviewsData` empty (`{ sources: [], reviews: [] }`) until verified so UI sections remain hidden.
 *
 * 3-SECTION COPY-PASTE TEMPLATE (QUIZ, FILTER, UI):
 * {
 *   id: 'e-[city]-[id]',
 *   city: '[city]',
 *
 *   // ── 1. QUIZ (personalization, mood & matching) ──
 *   quiz: {
 *     lifestyle: 'balanced',
 *     groupTypes: ['solo', 'couple', 'family', 'friends'],
 *     mealTypes: ['lunch', 'dinner'],
 *     experienceTypes: ['casual', 'traditional'],
 *     foodStyles: ['Moroccan'],
 *     cuisineTags: ['moroccan-traditional'],
 *     archetypeAffinity: ['first-timer', 'history-weaver', 'sensory-seeker'],
 *     vibeTags: ['authentic'],
 *     crowdLevel: 'balanced'
 *   },
 *
 *   // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
 *   filter: {
 *     pricePerPerson: 15,
 *     isHalal: true,
 *     halalStatus: 'likely-halal-food',
 *     isVegetarianFriendly: false,
 *     servesAlcohol: false,
 *     alcoholPolicy: 'dry',
 *     wiFi: false,
 *     airConditioning: false,
 *     wheelchairAccessible: false,
 *     hasDelivery: false,
 *     hasParking: false,
 *     nearMedina: true,
 *     nearBeach: false,
 *     nearCenter: true,
 *     hasEnglishStaff: true,
 *     hasFrenchStaff: true,
 *     ramadanFriendly: 'serves-lunch',
 *     closedDays: [],
 *     seatingTypes: ['indoor'],
 *     paymentMethods: ['cash'],
 *     tags: ['moroccan', 'halal', 'dry', 'lunch', 'dinner', 'medina'],
 *     isHiddenGem: false,
 *     isTemporarilyHidden: false,
 *     verificationStatus: 'verified'
 *   },
 *
 *   // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
 *   ui: {
 *     name: '',
 *     neighborhood: '',
 *     description: '',
 *     customStory: '',
 *     tip: '',
 *     badge: 'local-favorite',
 *     bestDishes: [],
 *     pros: [],
 *     cons: [],
 *     knowBeforeYouGo: [],
 *     viewType: 'none',
 *     languagesSpoken: ['Arabic', 'French', 'English'],
 *     bestTimeToVisit: '',
 *     averageWaitMinutes: 10,
 *     exactAddressAndCoordinates: {
 *       address: '',
 *       lat: 0,
 *       lng: 0
 *     },
 *     googleRating: 4.5,
 *     googleReviewCount: 100,
 *     tripadvisorRating: 4.5,
 *     tripadvisorReviewCount: 100,
 *     theforkRating: 4.5,
 *     theforkReviewCount: 50,
 *     restaurantguruRating: 4.5,
 *     restaurantguruReviewCount: 100,
 *     openTime: '11:00',
 *     closeTime: '23:00',
 *     weeklySchedule: [
 *       { day: 'Monday', openTime: '11:00', closeTime: '23:00', isClosed: false },
 *       { day: 'Tuesday', openTime: '11:00', closeTime: '23:00', isClosed: false },
 *       { day: 'Wednesday', openTime: '11:00', closeTime: '23:00', isClosed: false },
 *       { day: 'Thursday', openTime: '11:00', closeTime: '23:00', isClosed: false },
 *       { day: 'Friday', openTime: '11:00', closeTime: '23:00', isClosed: false },
 *       { day: 'Saturday', openTime: '11:00', closeTime: '23:00', isClosed: false },
 *       { day: 'Sunday', openTime: '11:00', closeTime: '23:00', isClosed: false }
 *     ],
 *     seasonalHoursNote: '',
 *     googleMapsUrl: 'https://maps.google.com/?q=',
 *     reservationMethod: ['walk-in'],
 *     reservationContact: '',
 *     bookingUrl: '',
 *     whatsappNumber: '',
 *     website: 'not-available',
 *     instagram: 'not-available',
 *     menu: {
 *       currency: 'MAD',
 *       lastUpdated: '2026-01-01',
 *       serviceChargeIncluded: true,
 *       sections: []
 *     }
 *   },
 *
 *   // ── 4. WORRIES ("Things You're Worried About!") ──
 *   // 5 universal dining worries. Keep tag/description 'not available' with state: 'pending' if unverified.
 *   // The UI only displays this section if verified research is present in code.
 *   worries: [
 *     {
 *       id: 'financial-trust',
 *       title: 'Financial Trust',
 *       icon: 'receipt',
 *       tag: 'Clear Pricing',
 *       tagColor: 'money',
 *       tone: 'good',
 *       description: 'All dishes and beverages are clearly priced on the printed menu with tax included; no hidden table covers.',
 *       state: 'verified'
 *     },
 *     {
 *       id: 'health-safety',
 *       title: 'Health & Safety',
 *       icon: 'droplets',
 *       tag: 'Filtered Water',
 *       tagColor: 'water',
 *       tone: 'good',
 *       description: 'Uses commercial filtered water for ice, juices, and salad washing; clean hygiene standards.',
 *       state: 'verified'
 *     },
 *     {
 *       id: 'culinary-authenticity',
 *       title: 'Culinary Authenticity',
 *       icon: 'chef',
 *       tag: 'Authentic Prep',
 *       tagColor: 'food',
 *       tone: 'good',
 *       description: 'Traditional slow-cooked recipes prepared fresh daily without microwave shortcuts.',
 *       state: 'verified'
 *     },
 *     {
 *       id: 'comfort-environment',
 *       title: 'Comfort & Atmosphere',
 *       icon: 'megaphone',
 *       tag: 'Calm Dining',
 *       tagColor: 'safety',
 *       tone: 'good',
 *       description: 'Peaceful dining environment free from street touts or pressure to enter.',
 *       state: 'verified'
 *     },
 *     {
 *       id: 'service-expectations',
 *       title: 'Service Expectations',
 *       icon: 'clock',
 *       tag: 'Attentive Staff',
 *       tagColor: 'safety',
 *       tone: 'good',
 *       description: 'Staff is warm and responsive; relaxed pace standard for Moroccan dining culture.',
 *       state: 'verified'
 *     }
 *   ],
 *
 *   // ── 5. REVIEWS (multi-platform aggregated traveler reviews) ──
 *   // Visible on UI only when populated; hidden when empty or undefined.
 *   reviewsData: {
 *     sources: [
 *       { source: 'Google Maps', rating: 4.5, maxRating: 5, reviewCount: 500, url: 'https://maps.google.com/?q=...' },
 *       { source: 'Tripadvisor', rating: 4.5, maxRating: 5, reviewCount: 300, url: 'https://www.tripadvisor.com/...' }
 *     ],
 *     reviews: [
 *       {
 *         id: 'rev-1',
 *         author: 'Traveler Name',
 *         gender: 'woman', // 'man' | 'woman' | 'other'
 *         postedDate: '2026-09-15', // ISO date compared to today for relative age
 *         source: 'Google Maps', // 'Google Maps' | 'Tripadvisor' | 'Restaurant Guru' | 'TheFork' | 'Wanderlog' | 'Reddit'
 *         rating: 5, // 1..5
 *         sentiment: 'good', // 'good' | 'bad' | 'neutral'
 *         tags: ['Service', 'Tagine'],
 *         text: 'Verbatim review excerpt...'
 *       }
 *     ]
 *   }
 * }
 * =========================================================================
 */

import type { EatListing } from '../types';

/**
 * THE BIBLE OF ALLOWED VALUES & ARRAY OPTIONS FOR FOOD (EAT)
 * Every string in listing arrays MUST be one of these valid values.
 */
export const EAT_ALLOWED_OPTIONS = {
  lifestyle: ['lean', 'balanced', 'premium'] as const,
  groupTypes: [
    'solo',
    'couple',
    'family',
    'friends',
    'large-groups',
    'seniors',
    'business-friendly',
    'kids-friendly',
    'nature-lover'
  ] as const,
  mealTypes: [
    'breakfast',
    'lunch',
    'dinner',
    'late-night',
    'snack',
    'brunch',
    'drinks',
    'afternoon-tea',
    'flexible'
  ] as const,
  experienceTypes: [
    'street-food',
    'fine-dining',
    'casual',
    'cafes-tea',
    'hidden-gem',
    'rooftop',
    'traditional',
    'market-stall',
    'beach-club',
    'lounge',
    'romantic',
    'seafood',
    'bistro',
    'bakery'
  ] as const,
  foodStyles: [
    'Moroccan',
    'Seafood',
    'Berber',
    'Tagine & Couscous',
    'French-Moroccan',
    'Italian',
    'Mediterranean',
    'Middle Eastern',
    'Cafe & Pastry',
    'Grill & BBQ',
    'Vegetarian/Vegan',
    'International'
  ] as const,
  cuisineTags: [
    'moroccan-traditional',
    'international',
    'cafe-pastry',
    'seafood'
  ] as const,
  archetypeAffinity: [
    'modern-nomad',
    'history-weaver',
    'sensory-seeker',
    'quiet-mystic',
    'social-collector',
    'luxury-curator',
    'first-timer',
    'culture',
    'adventure',
    'relaxed',
    'foodie',
    'budget',
    'luxury',
    'nomad'
  ] as const,
  vibeTags: [
    'authentic',
    'romantic',
    'intimate',
    'family-friendly',
    'step-free',
    'rooftop',
    'sunset-view',
    'live-music',
    'hidden-gem',
    'hole-in-wall',
    'quiet',
    'tranquil',
    'relaxed',
    'bustling',
    'local-favorite',
    'courtyard',
    'shaded'
  ] as const,
  paymentMethods: [
    'cash',
    'credit_card',
    'visa',
    'mastercard',
    'cmi',
    'apple_pay',
    'google_pay',
    'contactless'
  ] as const,
  reservationMethod: [
    'whatsapp',
    'phone',
    'website',
    'online',
    'walk-in',
    'email'
  ] as const,
  closedDays: [
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday'
  ] as const,
  seatingTypes: [
    'indoor',
    'outdoor',
    'rooftop',
    'terrace',
    'courtyard',
    'street-side',
    'garden',
    'beachfront'
  ] as const,
  viewType: [
    'ocean',
    'sea',
    'beach',
    'garden',
    'street',
    'city',
    'medina',
    'panoramic',
    'pool',
    'mountain',
    'marina',
    'courtyard',
    'rooftop',
    'interior',
    'none'
  ] as const,
  languagesSpoken: [
    'Arabic',
    'French',
    'English',
    'Spanish',
    'German',
    'Italian',
    'Japanese',
    'Berber / Amazigh'
  ] as const,
  alcoholPolicy: ['serves-alcohol', 'dry'] as const,
  halalStatus: [
    'likely-halal-food',
    'halal-certified',
    'unknown',
    'non-halal'
  ] as const,
  verificationStatus: [
    'verified',
    'unverified',
    'possibly-closed',
    'wrong-city'
  ] as const,
  ramadanFriendly: [
    'serves-lunch',
    'special-ftour',
    'closed'
  ] as const,
  crowdLevel: ['quiet', 'balanced', 'bustling'] as const,
  badges: ['local', 'splurge', 'hidden-gem', 'local-favorite', 'tourist-trap'] as const,
  tags: [
    'moroccan',
    'halal',
    'vegetarian',
    'vegan',
    'gluten-free',
    'alcohol',
    'dry',
    'breakfast',
    'brunch',
    'lunch',
    'dinner',
    'late-night',
    'afternoon-tea',
    'drinks',
    'snack',
    'seafood',
    'street-food',
    'fine-dining',
    'traditional',
    'cafes-tea',
    'cafe-pastry',
    'coffee',
    'tea',
    'juice',
    'cocktails',
    'steakhouse',
    'grill',
    'rooftop',
    'terrace',
    'courtyard',
    'sunset-view',
    'live-music',
    'wifi',
    'ac',
    'medina',
    'beach',
    'delivery',
    'parking',
    'family',
    'family-friendly',
    'couple',
    'friends',
    'wheelchair-accessible',
    'step-free',
    'budget',
    'fine',
    'price-budget',
    'price-mid',
    'price-premium',
    'hidden-gem',
    'hole-in-wall',
    'local-favorite',
    'authentic',
    'ramadan-friendly'
  ] as const,
  reviewSources: [
    'Google Maps',
    'Tripadvisor',
    'Restaurant Guru',
    'TheFork',
    'Wanderlog',
    'Reddit'
  ] as const,
};

/**
 * COPY-PASTE BLANK TEMPLATE FOR FOOD (EAT)
 * External AIs and contributors should copy this exact structure when generating new entries.
 */
export const EMPTY_EAT_TEMPLATE: EatListing = {
  id: 'e-[city]-[id]',
  city: 'marrakech', // Valid CityId (e.g. 'marrakech', 'fes', 'tangier', 'agadir', 'al_hoceima')

  // ── 1. QUIZ (personalization, mood & matching) ──
  quiz: {
    lifestyle: 'balanced', // Options: 'lean' | 'balanced' | 'premium'
    groupTypes: ['solo', 'couple', 'family', 'friends'], // Always singular 'couple' / 'family'
    mealTypes: ['lunch', 'dinner'], // Options from EAT_ALLOWED_OPTIONS.mealTypes
    experienceTypes: ['casual', 'traditional'], // Options from EAT_ALLOWED_OPTIONS.experienceTypes
    foodStyles: ['Moroccan'], // Options from EAT_ALLOWED_OPTIONS.foodStyles
    cuisineTags: ['moroccan-traditional'], // Required: 'moroccan-traditional' | 'international' | 'cafe-pastry' | 'seafood'
    archetypeAffinity: ['first-timer', 'history-weaver', 'sensory-seeker'], // Options from EAT_ALLOWED_OPTIONS.archetypeAffinity
    vibeTags: ['authentic'], // Lowercase kebab-case ambiance tags from EAT_ALLOWED_OPTIONS.vibeTags
    crowdLevel: 'balanced', // Options: 'quiet' | 'balanced' | 'bustling'
  },

  // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
  filter: {
    pricePerPerson: 15, // Internal 1..150 scale (<=10 $, 11..24 $$, >=25 $$$; UI multiplies x6..x12 for MAD)
    isHalal: true,
    halalStatus: 'likely-halal-food', // Options: 'likely-halal-food' | 'halal-certified' | 'unknown' | 'non-halal'
    isVegetarianFriendly: false,
    servesAlcohol: false,
    alcoholPolicy: 'dry', // Keep synced with servesAlcohol ('serves-alcohol' | 'dry')
    wiFi: false,
    airConditioning: false,
    wheelchairAccessible: false,
    hasDelivery: false,
    hasParking: false,
    nearMedina: true,
    nearBeach: false,
    nearCenter: true,
    hasEnglishStaff: true,
    hasFrenchStaff: true,
    ramadanFriendly: 'serves-lunch', // Options: 'serves-lunch' | 'special-ftour' | 'closed'
    closedDays: [], // e.g. ['monday'] or empty if open 7 days
    seatingTypes: ['indoor'], // Options from EAT_ALLOWED_OPTIONS.seatingTypes
    paymentMethods: ['cash'], // Options from EAT_ALLOWED_OPTIONS.paymentMethods
    tags: ['moroccan', 'halal', 'dry', 'lunch', 'dinner', 'medina'], // Options from EAT_ALLOWED_OPTIONS.tags
    isHiddenGem: false,
    isTemporarilyHidden: false,
    verificationStatus: 'verified', // Options: 'verified' | 'unverified' | 'possibly-closed' | 'wrong-city'
  },

  // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
  ui: {
    name: '',
    neighborhood: '', // Exact neighborhood name from touristic_organization.md
    description: '', // Informative, factual description (min 20 chars, no promo hype)
    customStory: '',
    tip: '', // Factual insider tip for travelers
    badge: 'local-favorite', // Options: 'local' | 'splurge' | 'hidden-gem' | 'local-favorite' | 'tourist-trap'
    bestDishes: [], // 2-4 verified authentic dish names
    pros: [], // 2-3 verified highlights
    cons: [], // 1-2 honest drawbacks
    knowBeforeYouGo: [],
    viewType: 'none', // Options from EAT_ALLOWED_OPTIONS.viewType
    languagesSpoken: ['Arabic', 'French', 'English'], // Options from EAT_ALLOWED_OPTIONS.languagesSpoken
    bestTimeToVisit: '',
    averageWaitMinutes: 10,
    exactAddressAndCoordinates: {
      address: '',
      lat: 0,
      lng: 0,
    },
    googleRating: 4.5, // 1.0 to 5.0
    googleReviewCount: 100,
    tripadvisorRating: 4.5,
    tripadvisorReviewCount: 100,
    theforkRating: 4.5,
    theforkReviewCount: 50,
    restaurantguruRating: 4.5,
    restaurantguruReviewCount: 100,
    openTime: '11:00', // "HH:MM" 24h format
    closeTime: '23:00', // "HH:MM" 24h format
    weeklySchedule: [
      { day: 'Monday', openTime: '11:00', closeTime: '23:00', isClosed: false },
      { day: 'Tuesday', openTime: '11:00', closeTime: '23:00', isClosed: false },
      { day: 'Wednesday', openTime: '11:00', closeTime: '23:00', isClosed: false },
      { day: 'Thursday', openTime: '11:00', closeTime: '23:00', isClosed: false },
      { day: 'Friday', openTime: '11:00', closeTime: '23:00', isClosed: false },
      { day: 'Saturday', openTime: '11:00', closeTime: '23:00', isClosed: false },
      { day: 'Sunday', openTime: '11:00', closeTime: '23:00', isClosed: false },
    ],
    seasonalHoursNote: '',
    googleMapsUrl: 'https://maps.google.com/?q=', // Valid Google Maps link
    reservationMethod: ['walk-in'], // Options: 'whatsapp' | 'phone' | 'website' | 'online' | 'walk-in' | 'email'
    reservationContact: '', // Formatted phone with country code (e.g. '+212 524 000000')
    bookingUrl: '', // Direct booking URL if verified
    whatsappNumber: '', // WhatsApp number (e.g. '+212600000000')
    website: 'not-available', // Official website URL or 'not-available'
    instagram: 'not-available', // Instagram URL or 'not-available'
    menu: {
      currency: 'MAD',
      lastUpdated: '2026-01-01',
      serviceChargeIncluded: true,
      sections: [],
    },
  },

  // ── 4. WORRIES ("Things You're Worried About!") ──
  // Default unverified / pending state (kept hidden on UI until verified research)
  worries: [
    { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', description: 'not available', state: 'pending' },
    { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', description: 'not available', state: 'pending' },
    { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', description: 'not available', state: 'pending' },
    { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', description: 'not available', state: 'pending' },
    { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', description: 'not available', state: 'pending' }
  ],

  // ── 5. REVIEWS (multi-platform aggregated traveler reviews) ──
  // Hidden on UI until populated
  reviewsData: {
    sources: [],
    reviews: []
  }
};

/**
 * REALISTIC SAMPLE ENTRY FOR FOOD (EAT)
 */
export const SAMPLE_EAT_LISTING: EatListing = {
  id: 'eat-marrakech-le-jardin',
  city: 'marrakech',
  name: 'Le Jardin',
  neighborhood: 'Medina',
  description: 'An idyllic 1960s riad turned lush garden restaurant in the heart of Marrakech medina. Features shaded outdoor dining under orange trees, serving traditional tagines and light Mediterranean dishes.',
  pricePerPerson: 22,
  lifestyle: 'balanced',
  groupTypes: ['couple', 'family', 'friends'],
  mealTypes: ['lunch', 'dinner'],
  experienceTypes: ['casual', 'traditional', 'hidden-gem'],
  foodStyles: ['Moroccan', 'Mediterranean'],
  cuisineTags: ['moroccan-traditional'],
  bestDishes: ['Slow-Cooked Lamb Tagine with Prunes', 'Vegetarian Couscous', 'Moroccan Pastilla'],
  isHalal: true,
  halalStatus: 'likely-halal-food',
  isVegetarianFriendly: true,
  servesAlcohol: false,
  alcoholPolicy: 'dry',
  wiFi: true,
  airConditioning: false,
  wheelchairAccessible: false,
  hasDelivery: false,
  nearMedina: true,
  nearBeach: false,
  nearCenter: true,
  hasEnglishStaff: true,
  hasFrenchStaff: true,
  hasParking: false,
  crowdLevel: 'bustling',
  openTime: '11:00',
  closeTime: '23:00',
  closedDays: [],
  ramadanFriendly: 'serves-lunch',
  seatingTypes: ['courtyard', 'garden', 'terrace', 'rooftop'],
  viewType: 'garden',
  languagesSpoken: ['Arabic', 'French', 'English'],
  bestTimeToVisit: '12:30–14:30 for shaded courtyard lunch',
  averageWaitMinutes: 10,
  exactAddressAndCoordinates: {
    address: '32 Souk Jeld Sidi Abdelaziz, Medina, Marrakech',
    lat: 31.6322,
    lng: -7.9892
  },
  paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
  reservationMethod: ['whatsapp', 'website', 'online', 'phone'],
  reservationContact: '+212 524 378295',
  bookingUrl: 'https://lejardinmarrakech.com',
  whatsappNumber: '+212661555555',
  googleRating: 4.3,
  googleReviewCount: 4850,
  tripadvisorRating: 4.5,
  tripadvisorReviewCount: 2100,
  theforkRating: 4.4,
  theforkReviewCount: 650,
  restaurantguruRating: 4.5,
  restaurantguruReviewCount: 4850,
  googleMapsUrl: 'https://maps.google.com/?q=31.6322,-7.9892',
  website: 'https://lejardinmarrakech.com',
  instagram: 'https://instagram.com/lejardinmarrakech',
  tags: ['moroccan', 'halal', 'dry', 'vegetarian', 'lunch', 'dinner', 'courtyard', 'rooftop', 'terrace', 'wifi', 'medina', 'hidden-gem'],
  vibeTags: ['authentic', 'romantic', 'tranquil', 'courtyard', 'shaded'],
  archetypeAffinity: ['first-timer', 'sensory-seeker', 'history-weaver', 'luxury'],
  isHiddenGem: false,
  isTemporarilyHidden: false,
  pros: [
    'Shaded peaceful garden courtyard sheltered from medina commotion',
    'Extensive vegetarian menu options made with fresh produce'
  ],
  cons: [
    'Dinner reservations are essential during high tourist season',
    'Does not serve alcohol'
  ],
  tip: 'Reserve a courtyard table on the ground floor during hot midday hours to enjoy the coolest shade.',
  badge: 'local-favorite',
  verificationStatus: 'verified',
  // ── 4. WORRIES ("Things You're Worried About!") ──
  worries: [
    {
      id: 'financial-trust',
      title: 'Financial Trust',
      icon: 'receipt',
      tag: 'Clear Pricing',
      tagColor: 'money',
      tone: 'good',
      description: 'All dishes and drinks clearly priced on the printed menu with tax included; no hidden table covers.',
      state: 'verified'
    },
    {
      id: 'health-safety',
      title: 'Health & Safety',
      icon: 'droplets',
      tag: 'Filtered Water',
      tagColor: 'water',
      tone: 'good',
      description: 'Uses commercial filtered water for kitchen preparations, juices, and ice; produce thoroughly washed.',
      state: 'verified'
    },
    {
      id: 'culinary-authenticity',
      title: 'Culinary Authenticity',
      icon: 'chef',
      tag: 'Real Tanjia',
      tagColor: 'food',
      tone: 'good',
      description: 'Authentic 7-hour beef tanjia slow-cooked in traditional clay amphorae with preserved Beldi lemons.',
      state: 'verified'
    },
    {
      id: 'comfort-environment',
      title: 'Comfort & Atmosphere',
      icon: 'megaphone',
      tag: 'Tucked In Medina',
      tagColor: 'alert',
      tone: 'caution',
      description: 'Lush shaded riad courtyard away from street bustle; keep an eye out for faux guides in outer alleys.',
      state: 'verified'
    },
    {
      id: 'service-expectations',
      title: 'Service Expectations',
      icon: 'clock',
      tag: 'Leisurely Pace',
      tagColor: 'safety',
      tone: 'good',
      description: 'Service follows an unhurried, relaxed pace during peak dinner rush; reservation advised.',
      state: 'verified'
    }
  ]
};
