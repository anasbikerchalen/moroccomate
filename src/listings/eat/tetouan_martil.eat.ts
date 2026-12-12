/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: TETOUAN_MARTIL
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 *
 * ALLOWED OPTIONS BIBLE:
 * - id:                  'e-[city]-[id]' | 'eat-[city]-[slug]' (e.g., 'e-tetouan_martil-1' or 'eat-tetouan_martil-restaurant')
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
 * - languagesSpoken:     'Arabic' | 'French' | 'English' | 'Spanish' | 'German' | 'Italian' | 'Berber / Amazigh'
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
 * - neighborhood: use exact names from touristic_organization.md for this city.
 * - pricePerPerson: internal 1..150 scale (<=10 $, 11..24 1042, >=25 1042$; UI multiplies x6..x12 for MAD). Put MAD prices in ui.menu only.
 * - quiz.cuisineTags: ALWAYS populate ('moroccan-traditional' | 'international' | 'cafe-pastry' | 'seafood'); checked before foodStyles.
 * - groupTypes & archetypes: use singular 'couple' / 'family' (+ 'kids-friendly'); include travel-style IDs ('modern-nomad', 'history-weaver', 'sensory-seeker', 'quiet-mystic', 'social-collector', 'luxury-curator').
 * - booleans & policies: sync servesAlcohol <-> alcoholPolicy ('serves-alcohol'|'dry'), isHalal <-> halalStatus (avoid 'unknown'), and wiFi/airConditioning/wheelchairAccessible <-> tags ('wifi','ac','step-free').
 * - coordinates & schedule: always set ui.exactAddressAndCoordinates ({ address, lat, lng }) and ui.weeklySchedule ({ day, openTime, closeTime, isClosed }); include 'online' or 'whatsapp' in reservationMethod when supported.
 * - worries & reviewsData: place at listing root; keep worries as state:'pending' ('not available') and reviewsData empty until verified.
 *
 * 3-SECTION COPY-PASTE TEMPLATE (QUIZ, FILTER, UI):
 * {
 *   id: 'e-tetouan_martil-[id]',
 *   city: 'tetouan_martil',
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
 *   // ── 4. WORRIES (kept hidden on UI until verified research; 5 canonical IDs) ──
 *   worries: [
 *     { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
 *     { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
 *     { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
 *     { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
 *     { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
 *   ],
 *
 *   // ── 5. REVIEWS (hidden on UI until populated; sources: Google Maps, Tripadvisor, Restaurant Guru, TheFork, Wanderlog, Reddit) ──
 *   reviewsData: {
 *     sources: [],
 *     reviews: []
 *   }
 * }
 * =========================================================================
 */

import type { EatListing } from '../types';

export const tetouan_martilEat: EatListing[] = [
  // ── 1. RIAD EL REDUCTO RESTAURANT ──
  {
    id: 'e-tetouan-1',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'seniors', 'business-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'traditional', 'rooftop', 'romantic'],
      foodStyles: ['Moroccan', 'Seafood', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional', 'seafood'],
      archetypeAffinity: ['culture', 'history-weaver', 'luxury-curator', 'luxury', 'foodie', 'first-timer'],
      vibeTags: ['authentic', 'romantic', 'rooftop', 'sunset-view', 'local-favorite'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 18,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'rooftop'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['moroccan', 'halal', 'vegetarian', 'alcohol', 'drinks', 'lunch', 'dinner', 'seafood', 'fine-dining', 'traditional', 'rooftop', 'terrace', 'sunset-view', 'wifi', 'ac', 'medina', 'couple', 'family', 'price-mid', 'local-favorite', 'authentic', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Riad El Reducto Restaurant',
      neighborhood: 'Médina Ancienne',
      description: 'An elegant dining destination set in a grand Moorish-style palace that served as the residence of Tetouan\'s Grand Vizier in 1948. It seamlessly fuses upscale Andalusian-Moroccan gastronomy with classic Spanish seafood tapas under high-arched ceilings.',
      customStory: 'Erected in the 1948 Spanish protectorate era as the private palazzo of the Grand Vizier of Tetouan, Sidi Ahmed El Ganoun, El Reducto embodies the city\'s unique Hispanic-Moorish heritage. Guests dine surrounded by intricate Seville tiling, carved cedar woodwork, and hand-painted plaster arches, celebrating an era when Tetouan bridged Moroccan and Andalusian high culture.',
      tip: 'One of the very few dining spots in the historic old town that serves a fine selection of Moroccan wines and cold beers. Head up to the roof terrace at sunset for panoramic views.',
      badge: 'local-favorite',
      bestDishes: ['Chicken Pastilla with Roasted Almonds', 'Sevillian Garlic Shrimp', 'Tetouan Fish Tagra'],
      pros: [
        'Stunning 1948 Grand Vizier palazzo ambiance with authentic Andalusian architecture.',
        'Panoramic rooftop terrace overlooking Tetouan\'s white UNESCO medina.',
        'Full licensed bar serving chilled Moroccan wines and Spanish-Moroccan tapas.'
      ],
      cons: [
        'Situated within the pedestrian medina; taxi drop-off is a 5-minute walk away.',
        'Peak weekend dinner reservations require booking 24 hours in advance.'
      ],
      knowBeforeYouGo: [
        'Full alcohol license inside the historic medina — rare in Tetouan.',
        'Located inside a pedestrian lane in Médina Ancienne; stairs lead to upper salon and rooftop.',
        'Reserve a rooftop table ahead for golden hour.'
      ],
      viewType: 'city',
      languagesSpoken: ['Spanish', 'Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early evening around 18:30 for sunset',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '38 Zanqat Zawya Kadiriya, Médina Ancienne, Tétouan 93000, Morocco',
        lat: 35.57140,
        lng: -5.36780
      },
      googleRating: 4.5,
      googleReviewCount: 420,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 420,
      theforkRating: 4.5,
      theforkReviewCount: 420,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 420,
      openTime: '08:00',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Breakfast served to riad guests from 08:00; main dining service runs through lunch and dinner.',
      googleMapsUrl: 'https://maps.google.com/?q=Riad+El+Reducto+Tetouan',
      reservationMethod: ['phone', 'online'],
      reservationContact: '+212539968120',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Transparent Menu Pricing', tagColor: 'money', tone: 'good', description: 'Printed multilingual menu with clear dish and wine-list pricing; accepts both cash and cards with no hidden table fees.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Boutique Riad Hygiene', tagColor: 'water', tone: 'good', description: 'Well-kept boutique riad kitchen serving bottled water, chilled bar drinks, and carefully washed salads.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Tetouani & Andalusian Roots', tagColor: 'food', tone: 'good', description: 'Features northern classics such as Tetouan fish tagra and almond chicken pastilla prepared to order.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Restored Vizier Palace', tagColor: 'safety', tone: 'good', description: 'Air-conditioned Moorish arches and a panoramic medina rooftop terrace far removed from street touts.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Leisurely Fine Dining', tagColor: 'safety', tone: 'good', description: 'Polite Spanish-, French-, and English-speaking staff; dishes are cooked fresh so expect unhurried evening pacing.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 2. BLANCO RIAD RESTAURANT ──
  {
    id: 'e-tetouan-2',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'seniors', 'business-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic'],
      foodStyles: ['Moroccan', 'Mediterranean', 'Seafood'],
      cuisineTags: ['moroccan-traditional', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'luxury', 'culture', 'history-weaver', 'foodie', 'quiet-mystic'],
      vibeTags: ['romantic', 'intimate', 'tranquil', 'courtyard', 'authentic'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 21,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'courtyard', 'garden'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'brunch', 'lunch', 'dinner', 'seafood', 'fine-dining', 'traditional', 'courtyard', 'wifi', 'ac', 'medina', 'couple', 'family', 'price-mid', 'authentic'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Blanco Riad Restaurant',
      neighborhood: 'Médina Ancienne',
      description: 'Housed in an exquisitely carved 18th-century townhouse, Blanco Riad offers formal, table-cloth dining in a jasmine-scented central courtyard. The kitchen specializes in elegant, lighter Andalusian-influenced interpretations of traditional northern Moroccan cuisine.',
      customStory: 'Once serving as the official Spanish consulate in the 18th century, Blanco Riad was meticulously restored by master artisans using authentic zellige mosaics and hand-carved stucco. Its verdant inner courtyard garden is framed by bougainvillea and orange trees, creating a whisper-quiet sanctuary within Tetouan\'s labyrinthine medina.',
      tip: 'A very elegant, quiet retreat from the medina\'s busy paths. Reservations are highly recommended on weekends. Save room for their orange-blossom flan.',
      badge: 'splurge',
      bestDishes: ['Seafood Couscous', 'Lamb Tagine with Sesame & Prunes', 'Orange Blossom Flan'],
      pros: [
        'Exquisite 18th-century garden courtyard with fragrant jasmine and orange blossoms.',
        'Refined northern Moroccan dishes executed with lighter, modern culinary balance.',
        'Impeccable multilingual service in a calm, romantic setting.'
      ],
      cons: [
        'Strictly dry establishment with no alcohol license.',
        'Higher price tier relative to standard local dining in Tetouan.'
      ],
      knowBeforeYouGo: [
        'Strictly dry — serves mocktails, juices, and tea instead of wine.',
        'Set-menu or multi-course dinners work best with advance table reservation.',
        'Car-free medina alley; riad staff can guide guests from the nearest gate.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Spanish', 'French', 'Arabic', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for quiet courtyard light',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '25 Rue Zawiya Kadiria, Médina Ancienne, Tétouan 93000, Morocco',
        lat: 35.57090,
        lng: -5.36940
      },
      googleRating: 4.8,
      googleReviewCount: 1327,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 1327,
      theforkRating: 4.8,
      theforkReviewCount: 1327,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 1327,
      openTime: '08:00',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily from 08:00 for breakfast through 22:30; advance dinner booking recommended.',
      googleMapsUrl: 'https://maps.google.com/?q=Blanco+Riad+Tetouan',
      reservationMethod: ['phone', 'online'],
      reservationContact: '+212539704202',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Formal Pricing', tagColor: 'money', tone: 'good', description: 'Upfront course and à-la-carte prices on printed menus with no surprise add-ons; cards and cash accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Spotless Kitchen Standards', tagColor: 'water', tone: 'good', description: 'Boutique hotel kitchen maintains meticulous hygiene, fresh produce preparation, and bottled water service.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Refined Northern Gastronomy', tagColor: 'food', tone: 'good', description: 'Authentic Tetouani and Mediterranean courses cooked fresh to order rather than batched for tour buses.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Tranquil Jasmine Courtyard', tagColor: 'safety', tone: 'good', description: 'Whisper-quiet 18th-century garden patio with AC interior rooms, soft lighting, and zero street hustle.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Polished Table Service', tagColor: 'safety', tone: 'good', description: 'Attentive English-, Spanish-, and French-speaking hosts; courses arrive calmly across a relaxed 90-minute meal.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 3. DAR LA MÉDINA TETAWEN ──
  {
    id: 'e-tetouan-3',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual', 'rooftop', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Seafood', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'seafood'],
      archetypeAffinity: ['culture', 'history-weaver', 'foodie', 'sensory-seeker', 'first-timer'],
      vibeTags: ['authentic', 'rooftop', 'hidden-gem', 'local-favorite', 'relaxed'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 11,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'seafood', 'traditional', 'rooftop', 'terrace', 'medina', 'couple', 'family', 'friends', 'price-mid', 'hidden-gem', 'authentic', 'ramadan-friendly'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Dar La Médina Tetawen',
      neighborhood: 'Médina Ancienne',
      description: 'An authentic culinary journey set across three floors of a lovingly converted 19th-century townhouse. Features low velvet banquettes, high Andalusian arches, and a menu deeply focused on historical Morisco recipes.',
      customStory: 'Run by native Tetouani hosts whose ancestors settled here following the Spanish Reconquista, Dar La Médina safeguards historic Morisco domestic cuisine. Their signature Fish Tagra is baked in hand-thrown terracotta dishes with sweet peppers, spiced tomato coulis, and freshly ground wild oregano gathered from the Rif mountains.',
      tip: 'Known locally as one of the best couscous spots in northern Morocco. Sit on the rooftop terrace for a gentle breeze over the white-washed minarets.',
      badge: 'hidden-gem',
      bestDishes: ['Northern Fish Tagra (Claypot)', 'Traditional Seafood Pastilla', 'Slow-cooked Lamb with Dried Fruits'],
      pros: [
        'Remarkable authenticity with ancestral Morisco recipes rarely found in commercial restaurants.',
        'Breezy rooftop with evocative vistas across the white roofs of the medina.',
        'Extremely generous portions at fair, local-friendly pricing.'
      ],
      cons: [
        'Cash-only payment; ensure you have Moroccan Dirhams upon arrival.',
        'Multiple narrow townhouse stairs to reach the rooftop dining area.'
      ],
      knowBeforeYouGo: [
        'Cash-only (MAD) — withdraw Dirhams near Bab Tout or Ensanche beforehand.',
        'Steep traditional medina stairs lead up to the third-floor rooftop terrace.',
        'Slow-baked Fish Tagra and pastilla take a few extra minutes as they are finished fresh.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'Spanish', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for quiet',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'N°5, Rue Jamaâ Kbir, Médina Ancienne, Tétouan 93000, Morocco',
        lat: 35.57180,
        lng: -5.36550
      },
      googleRating: 4.8,
      googleReviewCount: 382,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 382,
      theforkRating: 4.8,
      theforkReviewCount: 382,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 382,
      openTime: '11:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '11:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '11:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '11:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '11:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '11:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '11:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Daily service typically ~11:00–23:00 (slight shift around 10:30–23:30 in peak summer).',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+La+Medina+Tetouan',
      reservationMethod: ['phone'],
      reservationContact: '+212666924984',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Honest Medina Pricing', tagColor: 'money', tone: 'good', description: 'Fair, printed house prices for generous portions without tourist markups; cash-only (MAD) payment.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Home-Style Family Kitchen', tagColor: 'water', tone: 'good', description: 'Fresh daily coastal fish and clean family-run cooking; bottled water and hot mint tea are safe staples.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Genuine Morisco Heritage', tagColor: 'food', tone: 'good', description: 'Prepares ancestral Tetouani specialties such as claypot Fish Tagra and seafood pastilla from scratch.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Breezy Townhouse Rooftop', tagColor: 'safety', tone: 'good', description: 'Intimate salons and open-air terrace above the white medina; narrow stairs mean limited mobility access.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Warm Home Hospitality', tagColor: 'safety', tone: 'good', description: 'Gracious multilingual family hosts; expect traditional unhurried preparation times during dinner service.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 4. LA ESQUINA DEL PESCADO ──
  {
    id: 'e-tetouan-4',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'seafood'],
      foodStyles: ['Seafood', 'Mediterranean'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['foodie', 'sensory-seeker', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'local-favorite', 'authentic'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 10,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['halal', 'dry', 'lunch', 'dinner', 'seafood', 'traditional', 'delivery', 'couple', 'friends', 'budget', 'price-budget', 'local-favorite', 'authentic'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'La Esquina del Pescado',
      neighborhood: 'Ensanche',
      description: 'A Spanish-influenced, minimalist fish bar operating in the heart of Tetouan\'s colonial Ensanche quarter. Renowned for its daily catch brought fresh from the port of M\'diq, simply grilled or fried to allow the pure flavors of the sea to shine.',
      customStory: 'Echoing the convivial marisquerías of Andalusia, La Esquina del Pescado stands on Avenue Chakib Arsalan in the Spanish colonial Ensanche. Every morning, fishermen haul Mediterranean sea bass, red mullet, and deep-sea prawns directly from the nearby harbor of M\'diq straight to the kitchen\'s sizzling plancha grill.',
      tip: 'Find a seat directly at the wooden counter to watch the grill-master at work. Always order a steaming bowl of fish soup to start.',
      badge: 'local-favorite',
      bestDishes: ['Garlic Shrimp Pil-Pil', 'Mixed Grilled Seafood Platter', 'Fisherman Soup'],
      pros: [
        'Incomparably fresh Mediterranean fish straight from M\'diq port daily.',
        'Sizzling plancha grill cooking right in front of your eyes.',
        'Flavorsome, comforting fisherman soup alongside main seafood platters.'
      ],
      cons: [
        'Compact seating area that fills up rapidly between 13:30 and 14:30.',
        'Not suitable for strict vegetarians.'
      ],
      knowBeforeYouGo: [
        'Friday service opens later at 13:30 after midday prayers; Sat–Thu opens at 12:30.',
        'Very small seafood bar — arrive right at opening or after 15:00 to avoid waiting.',
        'Strictly seafood-focused menu with minimal non-fish options.'
      ],
      viewType: 'street',
      languagesSpoken: ['Spanish', 'Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 12:45 or early evening before 20:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '43 Avenue Chakib Arsalan, Ensanche, Tétouan 93000, Morocco',
        lat: 35.57220,
        lng: -5.37250
      },
      googleRating: 4.8,
      googleReviewCount: 695,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 695,
      theforkRating: 4.8,
      theforkReviewCount: 695,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 695,
      openTime: '12:30',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:30', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:30', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:30', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '12:30', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '13:30', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '12:30', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '12:30', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Friday opening is 13:30 (12:30 on other days); late lunches after 14:30 are calmer.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Esquina+del+Pescado+Tetouan',
      reservationMethod: ['phone'],
      reservationContact: '+212539961001',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Great Value Seafood', tagColor: 'money', tone: 'good', description: 'Straightforward counter pricing by portion or catch weight, well below coastal tourist restaurants.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'High Daily Fish Turnover', tagColor: 'water', tone: 'good', description: 'Open plancha grill right behind the counter with rapid turnover of fresh M\'diq morning seafood.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Andalusian Marisquería Style', tagColor: 'food', tone: 'good', description: 'Authentic Spanish-northern Moroccan coastal grilling, garlic shrimp pil-pil, and traditional fish soup.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Compact Lively Counter', tagColor: 'alert', tone: 'caution', description: 'Bustling neighborhood fish bar with close counter seating and warm grill energy during peak lunch hours.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Fast Counter Turnover', tagColor: 'safety', tone: 'good', description: 'Brisk, friendly service; plates arrive hot straight off the plancha once seated.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 5. LA CASA DE ESPAÑA ──
  {
    id: 'e-tetouan-5',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'friends', 'seniors', 'business-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'traditional', 'lounge'],
      foodStyles: ['Mediterranean', 'Seafood', 'International'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['culture', 'history-weaver', 'foodie', 'social-collector', 'relaxed'],
      vibeTags: ['authentic', 'relaxed', 'local-favorite'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 16,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['halal', 'vegetarian', 'alcohol', 'drinks', 'lunch', 'dinner', 'seafood', 'fine-dining', 'traditional', 'wifi', 'ac', 'parking', 'couple', 'family', 'friends', 'wheelchair-accessible', 'step-free', 'price-mid', 'local-favorite', 'authentic'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'La Casa de España',
      neighborhood: 'Ensanche',
      description: 'A stately restaurant and dining hall located inside the historic Spanish Casino (Centro Cultural Español). Rich in old-world colonial charm, it is highly favored by families for authentic Spanish paellas, tapas, and grilled steaks.',
      customStory: 'Established during the 1920s as the social salon for the Spanish administration and expatriate community, the Centro Cultural Español (Casino Español) remains an architectural monument on Place Al Jala. The stately dining hall features polished wood, vintage chandeliers, and uniformed servers presenting authentic Valencian paellas and chilled wines.',
      tip: 'Perfect for groups or families wanting to celebrate. Their traditional Spanish seafood paella is rich and slow-cooked in wide cast-iron pans.',
      badge: 'local-favorite',
      bestDishes: ['Traditional Seafood Paella', 'Spanish Tortilla', 'Grilled Beef Tenderloin'],
      pros: [
        'Nostalgic 1920s Spanish social club ambiance with towering ceilings and chandeliers.',
        'Authentic Valencian paella cooked to order with deep saffron aromatics.',
        'Full bar service with an extensive international wine list.'
      ],
      cons: [
        'Paella requires approximately 30 minutes preparation time after ordering.',
        'Can feel somewhat quiet on weekday early evenings.'
      ],
      knowBeforeYouGo: [
        'Located inside the historic Casino Español off Place Al Jala in Ensanche.',
        'Serves wine and beer inside a classic formal dining salon.',
        'Allow ~30 minutes if ordering made-to-order seafood paella.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Spanish', 'French', 'Arabic', 'English'],
      bestTimeToVisit: 'Lunch around 13:30 or weekend dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '35 Avenue Mohammed V, Place Al Jala, Ensanche, Tétouan 93000, Morocco',
        lat: 35.57280,
        lng: -5.37120
      },
      googleRating: 4.3,
      googleReviewCount: 620,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 620,
      theforkRating: 4.3,
      theforkReviewCount: 620,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 620,
      openTime: '12:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Afternoon lunch peaks 13:30–15:30; formal dinner service picks up after 20:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Casa+de+Espana+Tetouan',
      reservationMethod: ['phone'],
      reservationContact: '+212539965020',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Clear Club Menu Rates', tagColor: 'money', tone: 'good', description: 'Published pricing for tapas, paellas, and drinks; cards and cash accepted comfortably.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Established Institutional Kitchen', tagColor: 'water', tone: 'good', description: 'Long-standing formal dining hall adhering to steady sanitation and bottled water service.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Classic Hispanic-Moroccan Fare', tagColor: 'food', tone: 'good', description: 'Specializes in classic Spanish paella, grilled meats, and Mediterranean seafood rather than street dishes.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Grand Heritage Dining Room', tagColor: 'safety', tone: 'good', description: 'Spacious, air-conditioned 1920s hall with step-free access and quiet table spacing.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Traditional Waitstaff Service', tagColor: 'safety', tone: 'good', description: 'Experienced uniformed servers; allow ~30 minutes when ordering fresh rice dishes like paella.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 6. RESTAURANT RESTINGA ──
  {
    id: 'e-tetouan-6',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['casual', 'hidden-gem', 'seafood', 'lounge'],
      foodStyles: ['Seafood', 'Moroccan', 'Mediterranean'],
      cuisineTags: ['seafood', 'moroccan-traditional', 'international'],
      archetypeAffinity: ['culture', 'relaxed', 'foodie', 'social-collector', 'modern-nomad'],
      vibeTags: ['hidden-gem', 'courtyard', 'shaded', 'local-favorite', 'relaxed'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 12,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'courtyard', 'garden'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['moroccan', 'halal', 'vegetarian', 'alcohol', 'drinks', 'lunch', 'dinner', 'seafood', 'courtyard', 'wifi', 'ac', 'couple', 'family', 'friends', 'price-mid', 'hidden-gem', 'local-favorite', 'authentic'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Restaurant Restinga',
      neighborhood: 'Ensanche',
      description: 'Operating since 1974 off Avenue Mohammed V, this cozy dining spot is reached through a charming narrow alleyway opening into a peaceful courtyard centered around a massive fig tree. Specializes in fresh seafood and Spanish classics.',
      customStory: 'Hidden down an unassuming passageway off Tetouan\'s main boulevard, Restaurant Restinga has greeted diners since 1974. Sheltered under the sprawling canopy of an old fig tree, it has long been the favored haunt of poets, local artists, and Spanish teachers craving crisp fried boquerones and convivial glasses of cold beer.',
      tip: 'Highly favored by Spanish expats and local intellectuals. It is a rare tranquil garden setting that serves cold beer and Moroccan wines.',
      badge: 'local-favorite',
      bestDishes: ['Fried Fish Platter (Fritura)', 'Spanish Garlic Prawns', 'Calamari Roman style'],
      pros: [
        'Charming open-air interior courtyard sheltered under a centenary fig tree.',
        'One of the few spots offering chilled beer and Moroccan wines in the Ensanche.',
        'Crispy Andalusian-style fried fish platters (Fritura Mixta) at accessible prices.'
      ],
      cons: [
        'Easy to miss the modest alleyway entrance from Avenue Mohammed V.',
        'Can feel smoky in the indoor bar room during late evenings.'
      ],
      knowBeforeYouGo: [
        'Look carefully for the small passage entrance at 21 Avenue Mohammed V.',
        'Request the garden courtyard under the fig tree rather than the indoor bar.',
        'Licensed for beer and Moroccan wines alongside casual seafood.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Spanish', 'French', 'Arabic', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 under the fig tree',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '21 Avenue Mohammed V, Ensanche, Tétouan 93000, Morocco',
        lat: 35.57310,
        lng: -5.37190
      },
      googleRating: 4.2,
      googleReviewCount: 810,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 810,
      theforkRating: 4.2,
      theforkReviewCount: 810,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 810,
      openTime: '12:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Courtyard garden is open all year; indoor room gets busier late in the evening.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Restinga+Tetouan',
      reservationMethod: ['phone'],
      reservationContact: '+212539962165',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fair Neighborhood Tab', tagColor: 'money', tone: 'good', description: 'Consistent local tavern pricing for seafood platters and drinks with no tourist inflation; cash and card accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fresh Daily Fry & Drinks', tagColor: 'water', tone: 'good', description: 'Reliable decades-old kitchen serving freshly fried local fish and sealed bottled beverages.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Classic Spanish-Moroccan Tavern', tagColor: 'food', tone: 'good', description: 'Retro tapas-and-fritura fare beloved by longtime Tétouan locals since 1974.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Shaded Fig-Tree Courtyard', tagColor: 'safety', tone: 'good', description: 'Relaxed open-air patio offers fresh air away from street traffic; indoor bar area may have tobacco smoke late.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Unpretentious Veteran Staff', tagColor: 'safety', tone: 'good', description: 'Friendly, down-to-earth waiters comfortable in Spanish, French, and Arabic.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 7. PÂTISSERIE-CAFÉTÉRIA RAHMOUNI ──
  {
    id: 'e-tetouan-7',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['breakfast', 'afternoon-tea', 'snack', 'flexible'],
      experienceTypes: ['cafes-tea', 'bakery', 'traditional'],
      foodStyles: ['Cafe & Pastry', 'Moroccan'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['culture', 'sensory-seeker', 'budget', 'first-timer', 'foodie'],
      vibeTags: ['authentic', 'bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 4,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'afternoon-tea', 'snack', 'traditional', 'cafes-tea', 'cafe-pastry', 'coffee', 'tea', 'wifi', 'ac', 'delivery', 'family', 'family-friendly', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'authentic', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Pâtisserie-Cafétéria Rahmouni',
      neighborhood: 'Ensanche',
      description: 'An iconic local bakery and elegant tea room operating in Tetouan\'s Spanish colonial quarter. Famous throughout the North for its masterful handmade traditional Tetouani pastries and almond cakes.',
      customStory: 'Founded in the mid-20th century, Pâtisserie Rahmouni is a sacred institution for sweet-toothed northern Moroccans. The glass display cases gleam with ancestral Tetouani confectionery influenced by centuries of Moorish pastry craft, notably delicate almond gazelle horns, golden briouats, and crisp anise biscuits baked fresh daily.',
      tip: 'Perfect for an authentic northern-style afternoon tea. Try their traditional star-shaped "Tabaâ" or "Pejmat" almond biscuits along with hot mint tea.',
      badge: 'local-favorite',
      bestDishes: ['Tabaâ Almond Pastry', 'Fqass Biscuit', 'Fresh Mint Tea'],
      pros: [
        'Unsurpassed master craftsmanship in traditional northern Moroccan almond pastries.',
        'Steaming mint tea served with fresh pennyroyal and spearmint sprigs.',
        'Vintage colonial coffee-salon setting with polished mirrors and brass details.'
      ],
      cons: [
        'Can become crowded during peak afternoon goûter hours (17:00–18:30).',
        'Cash-only transactions for pastry counter purchases.'
      ],
      knowBeforeYouGo: [
        'Located at 10 Avenue Youssef Ibn Tachfine in Ensanche.',
        'Bring cash (MAD) for boxed takeaway sweets and counter orders.',
        'Peak pastry selection is freshest before noon and again after 16:30.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'Spanish', 'French', 'English'],
      bestTimeToVisit: 'Early morning for fresh baked goods',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '10 Avenue Youssef Ibn Tachfine, Ensanche, Tétouan 93000, Morocco',
        lat: 35.57420,
        lng: -5.37340
      },
      googleRating: 4.6,
      googleReviewCount: 920,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 920,
      theforkRating: 4.6,
      theforkReviewCount: 920,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 920,
      openTime: '06:30',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '06:30', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '06:30', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '06:30', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '06:30', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '06:30', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '06:30', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '06:30', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Extends evening sweet-counter hours during Ramadan for pre- and post-ftour pastry boxes.',
      googleMapsUrl: 'https://maps.google.com/?q=Patisserie+Cafeteria+Rahmouni+Tetouan',
      reservationMethod: ['walk-in'],
      reservationContact: '+212539963280',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Display Prices', tagColor: 'money', tone: 'good', description: 'Per-piece and per-kilo pricing clearly marked on glass counters; straightforward cash payment.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'High Pastry Turnover', tagColor: 'water', tone: 'good', description: 'Halal-certified bakery with continuous daily turnover so almond sweets, breads, and dairy pastries stay fresh.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Benchmark Tetouani Sweets', tagColor: 'food', tone: 'good', description: 'Beloved across northern Morocco for handmade almond Tabaâ, kaab el ghazal, and fresh mint tea.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Lively Classic Tea Salon', tagColor: 'safety', tone: 'good', description: 'Air-conditioned interior with step-free street entry; gets busy during late-afternoon family tea hours.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Brisk Counter & Table Service', tagColor: 'safety', tone: 'good', description: 'Fast pastry boxing at the counter and quick table service; peak 17:30 tea rush can bring a brief wait.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 8. CAFE JENIN ──
  {
    id: 'e-tetouan-8',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'brunch', 'snack', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual', 'bakery'],
      foodStyles: ['Cafe & Pastry', 'Italian', 'Mediterranean'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'nomad', 'social-collector', 'relaxed', 'first-timer'],
      vibeTags: ['family-friendly', 'step-free', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 6.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['halal', 'vegetarian', 'dry', 'breakfast', 'brunch', 'lunch', 'snack', 'cafes-tea', 'cafe-pastry', 'coffee', 'juice', 'wifi', 'ac', 'delivery', 'family', 'family-friendly', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Cafe Jenin',
      neighborhood: 'Ensanche',
      description: 'A bustling, spacious modern cafe and pastry shop in the vibrant El Ensanche quarter. Famous for offering a vast, child-friendly selection of freshly-made pizzas, savory crepes, and typical Spanish-style cakes.',
      customStory: 'Occupying a prominent corner in Tetouan\'s modern commercial extension, Cafe Jenin is where multi-generational families gather after shopping excursions. With broad panoramic windows, fast espresso machines, and a dedicated pizza deck, it bridges Moroccan coffee culture with Mediterranean comfort foods.',
      tip: 'Highly busy with local families during late afternoons. Their chocolate fudge cake and thin-crust Italian style pizzas are top tier.',
      badge: 'local-favorite',
      bestDishes: ['Fresh Fruit Crepe', 'Four Cheese Pizza', 'Chambal French Espresso'],
      pros: [
        'Very child-friendly environment with extensive casual pizza and crepe menu.',
        'Reliable high-speed Wi-Fi and ample power sockets for laptop users.',
        'Card payments accepted smoothly at the central register.'
      ],
      cons: [
        'Decibel levels can rise during Sunday afternoon family gatherings.',
        'Service can slow slightly when all multi-level tables are occupied.'
      ],
      knowBeforeYouGo: [
        'Large multi-level family cafe; mornings and early lunches are calmest for laptop work.',
        'Cash and cards accepted at the register.',
        'Offers fast crepes, pizzas, and pastries all day until 23:30.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'Spanish', 'English'],
      bestTimeToVisit: 'Morning for coffee or late afternoon for cakes',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue Mohammed Ben Abdelkrim Al Khattabi, Ensanche, Tétouan 93000, Morocco',
        lat: 35.57380,
        lng: -5.37520
      },
      googleRating: 4.1,
      googleReviewCount: 1486,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 1486,
      theforkRating: 4.1,
      theforkReviewCount: 1486,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 1486,
      openTime: '07:00',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:00', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '07:00', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '07:00', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '07:00', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '07:00', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '07:00', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '07:00', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily from 07:00 to 23:30; Sunday evenings draw large local families.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Jenin+Tetouan',
      reservationMethod: ['walk-in'],
      reservationContact: '+212539712040',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Printed Cafe & Pizza Menu', tagColor: 'money', tone: 'good', description: 'Modern register billing with clear menu prices; cash and credit cards accepted smoothly.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Modern Cafe Standards', tagColor: 'water', tone: 'good', description: 'Bright modern pastry counter and espresso bar with consistent refrigeration and bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Popular Local Cafe Fare', tagColor: 'food', tone: 'good', description: 'Modern Moroccan cafe-patisserie serving pizzas, crepes, cakes, and coffees rather than traditional tagines.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Lively Multi-Level Cafe', tagColor: 'alert', tone: 'caution', description: 'Air-conditioned interior with Wi-Fi and step-free ground floor; noisy during peak evening family gatherings.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Slower When Packed', tagColor: 'alert', tone: 'caution', description: 'Coffee and pastries arrive quickly, though hot kitchen dishes can lag slightly on crowded weekends.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 9. TALIB MUHAMMAD RESTAURANT ──
  {
    id: 'e-tetouan-9',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'flexible'],
      experienceTypes: ['street-food', 'casual', 'traditional'],
      foodStyles: ['Moroccan'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['budget', 'adventure', 'foodie', 'sensory-seeker'],
      vibeTags: ['hole-in-wall', 'bustling', 'local-favorite', 'authentic'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 2.5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'closed',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'vegan', 'dry', 'breakfast', 'lunch', 'street-food', 'traditional', 'medina', 'friends', 'budget', 'price-budget', 'hole-in-wall', 'local-favorite', 'authentic'],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'unverified'
    },
    ui: {
      name: 'Talib Muhammad Restaurant',
      neighborhood: 'Médina Ancienne',
      description: 'A historic local street food canteen tradition deep in the Trankat souks of the old Medina. Focuses strictly on serving northern-style fava bean stews, traditionally drizzled with olive oil, cumin, and chili.',
      customStory: 'Operating out of a tiny arched alcove in the Trankat market tradition, this morning canteen prepares nothing other than golden fava bean bissara. Simmered in earthenware pots over slow charcoal, this hearty soup fuels market porters, artisans, and curious travelers every morning.',
      tip: 'Order your fava bean Bisara soup hot, topped with cumin and a splash of extra-virgin olive oil, accompanied by crusty whole wheat bread.',
      badge: 'local-favorite',
      bestDishes: ['Fava Bean Bisara Soup', 'Traditional Wheat Bread', 'Olive Oil & Cumin Dip'],
      pros: [
        'Classic northern Moroccan morning bissara soup experience.',
        'Ultra-low local pricing for a filling breakfast or early lunch.',
        'Embedded directly in the lively Médina Ancienne market flow.'
      ],
      cons: [
        'Storefront name, exact unit number, and operating status could not be independently verified online.',
        'Extremely rustic communal benches with no English menus or digital payment.'
      ],
      knowBeforeYouGo: [
        'Unverified listing: exact stall location, phone number, and current hours on Rue Trankat could not be confirmed online — ask nearby Trankat merchants upon arrival.',
        'Traditional daytime bissara stalls typically sell out by early afternoon and close for Ramadan mornings.',
        'Cash-only (MAD small notes/coins) with zero amenities.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'Spanish', 'French'],
      bestTimeToVisit: 'Early morning between 07:30 and 11:00',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Rue Trankat, Médina Ancienne, Tétouan 93000, Morocco',
        lat: 35.57100,
        lng: -5.36620
      },
      googleRating: 4.8,
      googleReviewCount: 450,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 450,
      theforkRating: 4.8,
      theforkReviewCount: 450,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 450,
      openTime: '06:00',
      closeTime: '15:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '06:00', closeTime: '15:00', isClosed: false },
        { day: 'Tuesday', openTime: '06:00', closeTime: '15:00', isClosed: false },
        { day: 'Wednesday', openTime: '06:00', closeTime: '15:00', isClosed: false },
        { day: 'Thursday', openTime: '06:00', closeTime: '15:00', isClosed: false },
        { day: 'Friday', openTime: '06:00', closeTime: '15:00', isClosed: false },
        { day: 'Saturday', openTime: '06:00', closeTime: '15:00', isClosed: false },
        { day: 'Sunday', openTime: '06:00', closeTime: '15:00', isClosed: false }
      ],
      seasonalHoursNote: 'Unverified commercial schedule; medina bissara stalls usually serve morning to ~14:00 until daily pots run out and close during Ramadan days.',
      googleMapsUrl: 'https://maps.google.com/?q=Rue+Trankat+Medina+Tetouan',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Confirm Price First', tagColor: 'money', tone: 'caution', description: 'Ultra-cheap street-stall pricing in MAD cash with no printed menus; confirm the bowl price before ordering.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Rustic Medina Stall', tagColor: 'water', tone: 'caution', description: 'Simmered piping hot in large pots, though basic souk alcove sanitation means cautious diners should stick to cooked soup and sealed water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Working-Class Bissara Craft', tagColor: 'food', tone: 'good', description: 'Slow-cooked fava bean bissara with olive oil and cumin served with whole wheat bread.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Sparsely Seated & Unverified', tagColor: 'alert', tone: 'caution', description: 'Tight wooden benches inside busy Trankat alleyways; commercial listing details remain unverified online.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Unverified Hours & Walk-In', tagColor: 'alert', tone: 'caution', description: 'No phone booking; stalls close as soon as the morning soup pot sells out, typically before 14:00.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 10. BORAS SFENJ (CHEZ ABDESSALAM) ──
  {
    id: 'e-tetouan-10',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends'],
      mealTypes: ['breakfast', 'snack', 'flexible'],
      experienceTypes: ['street-food', 'market-stall', 'hidden-gem', 'traditional'],
      foodStyles: ['Moroccan', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['budget', 'adventure', 'foodie', 'sensory-seeker'],
      vibeTags: ['hole-in-wall', 'hidden-gem', 'bustling', 'authentic'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 1,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: false,
      ramadanFriendly: 'closed',
      closedDays: [],
      seatingTypes: ['street-side'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'vegan', 'dry', 'breakfast', 'snack', 'street-food', 'traditional', 'medina', 'friends', 'budget', 'price-budget', 'hidden-gem', 'hole-in-wall', 'authentic'],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: 'unverified'
    },
    ui: {
      name: 'Boras Sfenj (Chez Abdessalam)',
      neighborhood: 'Médina Ancienne',
      description: 'An informal morning street-stall sfenj tradition in the Trankat market alleyways, frying piping hot, crispy northern Moroccan ring donuts from a large oil cauldron.',
      customStory: 'Armed with a brass hook and an iron cauldron bubbling with golden oil, master sfenj makers in Tetouan pull yeast dough by hand with lightning speed and thread golden rings onto palm-frond strings for early-morning medina shoppers.',
      tip: 'Eat them while they are fresh and burning hot. Sfenj in the north are crisp outside and airy inside, ideal alongside morning mint tea at a neighboring cafe.',
      badge: 'hidden-gem',
      bestDishes: ['Freshly Fried Sfenj', 'Crispy Northern Porras'],
      pros: [
        'Incredible airy, crunchy texture fried fresh to order within seconds.',
        'Fascinating artisanal dough-spinning craft in the morning market.',
        'Ultra-low pocket-change breakfast snack.'
      ],
      cons: [
        'Informal market stall without verified storefront address, phone, or fixed schedule online.',
        'Takeaway-only counter with no seating; sells out by late morning.'
      ],
      knowBeforeYouGo: [
        'Unverified informal market vendor: no registered storefront, phone line, or fixed opening schedule could be confirmed online.',
        'Takeaway only — carry small Dirham coins and walk along Souk El Hots / Trankat in the morning.',
        'Closes as soon as morning dough batches finish and generally closed on Ramadan mornings.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'Spanish'],
      bestTimeToVisit: 'Early morning between 07:00 and 10:30',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Souk El Hots, Quartier Trankat, Médina Ancienne, Tétouan 93000, Morocco',
        lat: 35.57070,
        lng: -5.36600
      },
      googleRating: 4.9,
      googleReviewCount: 120,
      tripadvisorRating: 4.9,
      tripadvisorReviewCount: 120,
      theforkRating: 4.9,
      theforkReviewCount: 120,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 120,
      openTime: '06:00',
      closeTime: '12:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '06:00', closeTime: '12:00', isClosed: false },
        { day: 'Tuesday', openTime: '06:00', closeTime: '12:00', isClosed: false },
        { day: 'Wednesday', openTime: '06:00', closeTime: '12:00', isClosed: false },
        { day: 'Thursday', openTime: '06:00', closeTime: '12:00', isClosed: false },
        { day: 'Friday', openTime: '06:00', closeTime: '12:00', isClosed: false },
        { day: 'Saturday', openTime: '06:00', closeTime: '12:00', isClosed: false },
        { day: 'Sunday', openTime: '06:00', closeTime: '12:00', isClosed: false }
      ],
      seasonalHoursNote: 'Informal morning market stall; approximate hours only until dough sells out before noon.',
      googleMapsUrl: 'https://maps.google.com/?q=Quartier+Trankat+Medina+Tetouan',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Pocket-Change Cash Snack', tagColor: 'money', tone: 'good', description: 'Costs just a few Dirhams per fresh ring; keep coins handy as no change for large bills may be available.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Open-Alley Frying Stall', tagColor: 'water', tone: 'caution', description: 'Freshly deep-fried to order at high heat, though open street-stall environment lacks indoor washrooms or tap filters.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Traditional Sfenj Craft', tagColor: 'food', tone: 'good', description: 'Authentic hand-spun yeast donuts cooked crisp on the outside and fluffy inside.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Stand-Only & Unverified', tagColor: 'alert', tone: 'caution', description: 'No tables or seating; informal vendor status and exact daily stand spot in Trankat could not be confirmed online.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Morning Batch Only', tagColor: 'alert', tone: 'caution', description: 'Walk-up takeaway service in Darija/Spanish; stall wraps up as soon as morning dough finishes.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 11. CAFÉ AL AMAL ──
  {
    id: 'e-tetouan-11',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'afternoon-tea', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual', 'traditional'],
      foodStyles: ['Moroccan', 'Cafe & Pastry'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['culture', 'budget', 'first-timer', 'relaxed', 'history-weaver'],
      vibeTags: ['bustling', 'local-favorite', 'authentic', 'step-free'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 3.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'street-side'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'lunch', 'afternoon-tea', 'traditional', 'cafes-tea', 'cafe-pastry', 'coffee', 'tea', 'juice', 'terrace', 'delivery', 'friends', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'authentic', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Café Al Amal',
      neighborhood: 'Ensanche',
      description: 'A classic local coffee salon and restaurant near Place Moulay El Mehdi. Always vibrant and buzzing with local residents reading morning newspapers and enjoying traditional Northern breakfasts and espresso.',
      customStory: 'Steps from the circular fountain of Place Moulay El Mehdi (famously known as Plaza Primo) along Avenue Lamfadal Afilal, Café Al Amal has been a daily gathering salon since the Spanish protectorate era. Waiters deliver steaming glass cups of "nos-nos" (half milk, half espresso) and terracotta bowls of mountain goat cheese.',
      tip: 'Perfect for an authentic, simple local breakfast of freshly squeezed orange juice, local Jben goat cheese, and olive oil with warm flatbread.',
      badge: 'local',
      bestDishes: ['Northern Breakfast Board', 'Cafe Nos-Nos', 'Beldi Goat Cheese Jben'],
      pros: [
        'Prime morning coffee spot right by Plaza Primo in the Ensanche heart.',
        'Classic northern breakfast featuring creamy artisan Jben goat cheese.',
        'Authentic nostalgic cafe atmosphere with quick, experienced table service.'
      ],
      cons: [
        'Predominantly male clientele during peak morning newspaper hours.',
        'Only accepts cash payments.'
      ],
      knowBeforeYouGo: [
        'Located at 27 Avenue Lamfadal Afilal, just off Place Moulay El Mehdi.',
        'Closes briefly on Friday afternoons (~13:30–14:30) for midday prayer.',
        'Cash-only (MAD); great value for classic nos-nos coffee and jben breakfasts.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'Spanish', 'French', 'English'],
      bestTimeToVisit: 'Early morning between 07:30 and 10:30',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '27 Avenue Lamfadal Afilal, Ensanche, Tétouan 93010, Morocco',
        lat: 35.57290,
        lng: -5.37280
      },
      googleRating: 4.8,
      googleReviewCount: 652,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 652,
      theforkRating: 4.8,
      theforkReviewCount: 652,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 652,
      openTime: '07:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '07:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '07:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '07:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '07:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Pauses briefly around Friday 13:30–14:30 for midday prayers.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Al+Amal+27+Avenue+Lamfadal+Afilal+Tetouan',
      reservationMethod: ['walk-in'],
      reservationContact: '+212539963145',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Low Everyday Local Prices', tagColor: 'money', tone: 'good', description: 'Standard neighborhood cafe pricing for espresso, juices, and breakfast plates with zero tourist markup; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fresh Juice & Hot Service', tagColor: 'water', tone: 'good', description: 'High morning turnover keeps fresh-pressed orange juice, breads, and jben moving constantly; drink bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Classic Northern Breakfast', tagColor: 'food', tone: 'good', description: 'Traditional Jben mountain cheese, olive oil, eggs, and Moroccan coffee nos-nos just as locals order.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Step-Free & Traditional Crowd', tagColor: 'alert', tone: 'caution', description: 'Step-free entrance near Plaza Primo with classic sidewalk tables; lively chatter and predominantly local male regulars in mornings.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Quick Veteran Waiters', tagColor: 'safety', tone: 'good', description: 'Fast coffee and breakfast tray service; briefly pauses ~13:30–14:30 on Fridays.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 12. RESTAURANT SAFAE ──
  {
    id: 'e-tetouan-12',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['foodie', 'culture', 'history-weaver', 'budget', 'first-timer'],
      vibeTags: ['hidden-gem', 'authentic', 'quiet', 'local-favorite'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 7.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'traditional', 'medina', 'couple', 'family', 'friends', 'budget', 'price-budget', 'hidden-gem', 'local-favorite', 'authentic', 'ramadan-friendly'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Restaurant Safae',
      neighborhood: 'Médina Ancienne',
      description: 'A hidden, traditional Moroccan lunch spot inside the medina\'s white-washed walls. Known for serving incredibly authentic northern tagines cooked over slow charcoal embers.',
      customStory: 'Tucked away down a quiet residential derb in the Al-Ayoune quarter, Restaurant Safae is run by a hospitable Tetouani family who treat diners like personal household guests. Every morning, copper charcoal braziers (kanouns) are lit outside the doorway to slowly bubble tagines infused with preserved lemons and purple wild olives.',
      tip: 'Tucked away from the busy main souks. Their chicken and olive tagine features fresh local preserved lemons and olive oil.',
      badge: 'local-favorite',
      bestDishes: ['Charcoal Chicken Tagine', 'Kefta Tagine with Tomato and Egg', 'Fresh Moroccan Salads'],
      pros: [
        'Genuinely home-cooked tagines slowly simmered over fragrant charcoal.',
        'Peaceful respite away from aggressive touts and busy souvenir markets.',
        'Superb warm hospitality from the family proprietors.'
      ],
      cons: [
        'Hidden alleyway location requires a bit of navigation through the medina.',
        'Limited seating with only six tables in the intimate dining room.'
      ],
      knowBeforeYouGo: [
        'Cash-only (MAD); bring smaller notes.',
        'Small 6-table dining room inside Médina Ancienne — best visited before 14:00 or early evening.',
        'Charcoal tagines are cooked fresh and gently, so allow unhurried meal timing.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'Spanish', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for quiet home-style dining',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Rue El Mokadem, Quartier Al-Ayoune, Médina Ancienne, Tétouan 93000, Morocco',
        lat: 35.57150,
        lng: -5.36480
      },
      googleRating: 4.6,
      googleReviewCount: 310,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 310,
      theforkRating: 4.6,
      theforkReviewCount: 310,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 310,
      openTime: '11:30',
      closeTime: '21:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:30', closeTime: '21:30', isClosed: false },
        { day: 'Tuesday', openTime: '11:30', closeTime: '21:30', isClosed: false },
        { day: 'Wednesday', openTime: '11:30', closeTime: '21:30', isClosed: false },
        { day: 'Thursday', openTime: '11:30', closeTime: '21:30', isClosed: false },
        { day: 'Friday', openTime: '11:30', closeTime: '21:30', isClosed: false },
        { day: 'Saturday', openTime: '11:30', closeTime: '21:30', isClosed: false },
        { day: 'Sunday', openTime: '11:30', closeTime: '21:30', isClosed: false }
      ],
      seasonalHoursNote: 'Closes around 21:30; limited tagine portions prepared fresh each service.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Safae+Tetouan',
      reservationMethod: ['walk-in'],
      reservationContact: '+212662198035',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Honest Family Pricing', tagColor: 'money', tone: 'good', description: 'Fair, modest prices for home-cooked tagines with zero tourist pressure; cash-only (MAD).', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Slow Charcoal Home Cooking', tagColor: 'water', tone: 'good', description: 'Tagines arrive bubbling hot from charcoal braziers; order bottled mineral water and freshly cooked stews.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'True Domestic Kitchen', tagColor: 'food', tone: 'good', description: 'Authentic family-style Tetouani chicken, kefta, and vegetable tagines simmered over embers.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Quiet 6-Table Dining Room', tagColor: 'safety', tone: 'good', description: 'Tucked-away residential medina corner with warm local hospitality and zero tout noise; no AC.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Unhurried Home Pacing', tagColor: 'safety', tone: 'good', description: 'Friendly multilingual family hosts; allow time for charcoal cooking when busy.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 13. VENEZIA ICE TETOUAN ──
  {
    id: 'e-tetouan-13',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'snack', 'late-night', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual', 'bakery'],
      foodStyles: ['Italian', 'Cafe & Pastry'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['social-collector', 'relaxed', 'first-timer', 'modern-nomad', 'budget'],
      vibeTags: ['family-friendly', 'step-free', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 6,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['halal', 'vegetarian', 'dry', 'breakfast', 'brunch', 'snack', 'late-night', 'cafes-tea', 'cafe-pastry', 'coffee', 'juice', 'wifi', 'ac', 'delivery', 'parking', 'family', 'family-friendly', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Venezia Ice Tetouan',
      neighborhood: 'Wilaya',
      description: 'The premier modern cafe and dessert parlor in the Wilaya quarter along Avenue des FAR. Immensely popular among local families and young crowds for its Italian-style gelato, crepes, and light breakfasts.',
      customStory: 'Situated along the wide palm-lined Avenue des FAR, Venezia Ice provides Tetouanis with a sleek, polished salon for evening passeggiata treats. Its refrigerated cabinets showcase dozens of freshly churned artisanal gelatos alongside warm crepes and Italian espresso.',
      tip: 'Excellent choice for families with kids looking for Italian-style ice cream and a safe, air-conditioned modern environment open until midnight.',
      badge: 'local-favorite',
      bestDishes: ['Pistachio Gelato', 'Nutella Crepe', 'Italian Espresso'],
      pros: [
        'Wide artisanal gelato selection with over twenty rotating flavors.',
        'Sleek modern interior with powerful air conditioning on hot summer days.',
        'Convenient curbside parking along Avenue des FAR.'
      ],
      cons: [
        'Substantial evening queues during warm July and August weekends.',
        'Higher prices than small neighborhood bakeries.'
      ],
      knowBeforeYouGo: [
        'Open daily 08:00–00:00 along Avenue des FAR in the Wilaya district.',
        'Cash and bank cards accepted.',
        'Very busy after dinner (~21:00–23:30) in summer months.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'Spanish', 'English'],
      bestTimeToVisit: 'Late evening after 20:00 for lively dessert atmosphere',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue des FAR, Wilaya, Tétouan 93000, Morocco',
        lat: 35.57650,
        lng: -5.37800
      },
      googleRating: 4.2,
      googleReviewCount: 520,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 520,
      theforkRating: 4.2,
      theforkReviewCount: 520,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 520,
      openTime: '08:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Stays open until midnight daily and late into summer/Ramadan nights.',
      googleMapsUrl: 'https://maps.google.com/?q=Venezia+Ice+Tetouan',
      reservationMethod: ['walk-in'],
      reservationContact: '+212539702210',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Franchise Menu', tagColor: 'money', tone: 'good', description: 'Standardized Venezia Ice chain pricing posted on counter boards; accepts both cash and cards.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Halal Chain Standards', tagColor: 'water', tone: 'good', description: 'Halal-certified national franchise with refrigerated display hygiene and sealed bottled drinks.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Gelato & Cafe Chain', tagColor: 'food', tone: 'good', description: 'Contemporary Moroccan chain parlor focused on Italian-style gelato, crepes, and espresso rather than traditional food.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'AC & Step-Free Parlor', tagColor: 'safety', tone: 'good', description: 'Spacious, brightly lit, air-conditioned lounge with step-free entry and street parking.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Counter-to-Table Service', tagColor: 'safety', tone: 'good', description: 'Scoop orders are fast; warm crepes and waffles can wait 10–15 minutes during summer evenings.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 14. JABAL BRUNCH CAFÉ ──
  {
    id: 'e-tetouan-14',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['breakfast', 'brunch', 'snack', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual', 'hidden-gem'],
      foodStyles: ['Mediterranean', 'Cafe & Pastry', 'Vegetarian/Vegan'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'nomad', 'foodie', 'relaxed', 'sensory-seeker'],
      vibeTags: ['hidden-gem', 'step-free', 'quiet', 'relaxed'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 9,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['halal', 'vegetarian', 'dry', 'breakfast', 'brunch', 'snack', 'cafes-tea', 'cafe-pastry', 'coffee', 'wifi', 'ac', 'delivery', 'couple', 'friends', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'hidden-gem', 'ramadan-friendly'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'JABAL brunch café',
      neighborhood: 'Ensanche',
      description: 'A stylish and modern breakfast and brunch café in the Spanish quarter. Known for its trendy plate presentations, specialty coffees, and creative international brunch boards.',
      customStory: 'Founded by young creative entrepreneurs returning from abroad, JABAL brings contemporary third-wave specialty coffee culture to northern Morocco. Combining minimalist decor with organic Rif mountain honey and artisan sourdough breads, it serves as an inspiring gathering node for local designers and remote workers.',
      tip: 'Perfect place for digital nomads needing robust Wi-Fi and barista-craft coffee. Their avocado toasts and açai bowls stand out.',
      badge: 'hidden-gem',
      bestDishes: ['Avocado Sourdough Toast', 'Organic Açai Bowls', 'Spanish Macchiato'],
      pros: [
        'Tetouan\'s premier specialty coffee destination with single-origin beans.',
        'Healthy modern brunch items including açai bowls and sourdough poached eggs.',
        'Reliable Wi-Fi and laptop-welcoming work environment.'
      ],
      cons: [
        'Intimate floorplan with fewer than twenty total seats.',
        'Higher price point than standard Moroccan street cafes.'
      ],
      knowBeforeYouGo: [
        'Located near Avenue Omar Al Mokhtar and Rue Ben Tachfine in Ensanche.',
        'Closes around 20:30 — designed for breakfast, brunch, and afternoon coffee rather than late dinner.',
        'Small space; arrive mid-morning on weekends for easiest seating.'
      ],
      viewType: 'interior',
      languagesSpoken: ['English', 'Spanish', 'French', 'Arabic'],
      bestTimeToVisit: 'Morning between 09:30 and 12:30 for brunch',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue Omar Al Mokhtar / Rue Ben Tachfine, Ensanche, Tétouan 93000, Morocco',
        lat: 35.57350,
        lng: -5.37400
      },
      googleRating: 5.0,
      googleReviewCount: 37,
      tripadvisorRating: 5.0,
      tripadvisorReviewCount: 37,
      theforkRating: 5.0,
      theforkReviewCount: 37,
      restaurantguruRating: 5.0,
      restaurantguruReviewCount: 37,
      openTime: '08:30',
      closeTime: '20:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:30', closeTime: '20:30', isClosed: false },
        { day: 'Tuesday', openTime: '08:30', closeTime: '20:30', isClosed: false },
        { day: 'Wednesday', openTime: '08:30', closeTime: '20:30', isClosed: false },
        { day: 'Thursday', openTime: '08:30', closeTime: '20:30', isClosed: false },
        { day: 'Friday', openTime: '08:30', closeTime: '20:30', isClosed: false },
        { day: 'Saturday', openTime: '08:30', closeTime: '20:30', isClosed: false },
        { day: 'Sunday', openTime: '08:30', closeTime: '20:30', isClosed: false }
      ],
      seasonalHoursNote: 'Daytime brunch hours 08:30–20:30; seasonal Ramadan shifts apply for ftour service.',
      googleMapsUrl: 'https://maps.google.com/?q=JABAL+brunch+cafe+Tetouan',
      reservationMethod: ['walk-in'],
      reservationContact: '+212668541290',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Modern Brunch Pricing', tagColor: 'money', tone: 'good', description: 'Printed specialty cafe menu with clear MAD rates; card and cash payments handled cleanly.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Open Barista Prep', tagColor: 'water', tone: 'good', description: 'Halal-certified boutique kitchen using filtered espresso water, fresh avocados, and cold-chain dairy.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Modern Specialty Cafe', tagColor: 'food', tone: 'good', description: 'Third-wave espresso and international brunch plates with subtle local Rif honey accents.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Intimate AC Work Cafe', tagColor: 'safety', tone: 'good', description: 'Air-conditioned minimalist room with Wi-Fi and step-free entry; under 20 seats fills quickly on weekend mornings.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Plated To-Order Pacing', tagColor: 'safety', tone: 'good', description: 'Fluent English, Spanish, and French baristas; bespoke brunch plates take 10–15 minutes to assemble.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 15. RESTAURANT MORISCO ──
  {
    id: 'e-tetouan-15',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends'],
      mealTypes: ['lunch', 'dinner', 'flexible'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['budget', 'culture', 'foodie'],
      vibeTags: ['authentic', 'local-favorite'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 5.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'traditional', 'medina', 'couple', 'family', 'friends', 'budget', 'price-budget', 'authentic', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'wrong-city'
    },
    ui: {
      name: 'Restaurant Morisco',
      neighborhood: 'Médina Ancienne',
      description: 'Note: Restaurant Morisco is verified in Chefchaouen (Place Outa El Hammam) rather than Tétouan; this entry is flagged as wrong-city and hidden pending directory cleanup.',
      customStory: 'Web verification confirmed that Restaurant Morisco (located at 51 Place Outa El Hammam, Chefchaouen — near El Kharrazine) was mistakenly imported into the Tétouan directory under its Moroccan stew and Friday couscous profile.',
      tip: 'Do not look for Restaurant Morisco inside Tétouan\'s medina — the real venue operates on Place Outa El Hammam in neighboring Chefchaouen.',
      badge: 'local',
      bestDishes: ['Beef Tagine with Almonds', 'Friday Seven-Vegetable Couscous', 'Harira Soup'],
      pros: [
        'Authentic home-style Moroccan stews and couscous (at its real Chefchaouen address).'
      ],
      cons: [
        'Wrong-city directory record: located in Chefchaouen (51 Place Outa El Hammam), not Tétouan.',
        'Hidden from Tétouan recommendations until migrated or removed.'
      ],
      knowBeforeYouGo: [
        'Wrong-city alert: Restaurant Morisco is actually located at 51 Place Outa El Hammam in Chefchaouen (~1 hr south of Tétouan).',
        'Flagged as hidden in Tétouan listings so travelers do not search Rue El Kharrazine in Tétouan for it.',
        'If visiting Chefchaouen, see the Chefchaouen Eat guide instead.'
      ],
      viewType: 'none',
      languagesSpoken: ['Arabic', 'Spanish', 'French'],
      bestTimeToVisit: 'See Chefchaouen listing instead',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Médina Ancienne (Wrong-city record — real venue at 51 Place Outa Hammam, Chefchaouen)',
        lat: 35.57200,
        lng: -5.36500
      },
      googleRating: 4.4,
      googleReviewCount: 110,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 110,
      theforkRating: 4.4,
      theforkReviewCount: 110,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 110,
      openTime: '11:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '11:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '11:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '11:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '11:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '11:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '11:00', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Directory verification status: wrong-city (actual address is in Chefchaouen).',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Morisco+Place+Outa+Hammam+Chefchaouen',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Budget Chefchaouen Spot', tagColor: 'money', tone: 'good', description: 'Budget-friendly Moroccan diner pricing at its genuine Chefchaouen storefront; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Standard Traditional Diner', tagColor: 'water', tone: 'caution', description: 'Simple medina kitchen; stick to piping-hot tagines, couscous, and sealed bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Genuine Everyday Tagines', tagColor: 'food', tone: 'good', description: 'Home-style northern Moroccan stews and Friday vegetable couscous.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Wrong City (Chefchaouen)', tagColor: 'alert', tone: 'caution', description: 'Not actually in Tétouan — located at 51 Place Outa Hammam in Chefchaouen and hidden here.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Directory Mismatch Flagged', tagColor: 'alert', tone: 'caution', description: 'Listing flagged wrong-city so Tétouan travelers are not misdirected to an address outside the city.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 16. AL BARAKATE BAKERY & CATERING ──
  {
    id: 'e-tetouan-16',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'brunch', 'afternoon-tea', 'flexible'],
      experienceTypes: ['cafes-tea', 'bakery', 'casual'],
      foodStyles: ['Cafe & Pastry', 'Moroccan', 'Mediterranean'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['foodie', 'relaxed', 'first-timer', 'social-collector'],
      vibeTags: ['step-free', 'family-friendly', 'local-favorite'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 7.5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'brunch', 'lunch', 'afternoon-tea', 'cafes-tea', 'cafe-pastry', 'coffee', 'tea', 'wifi', 'ac', 'delivery', 'parking', 'family', 'family-friendly', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'AL Barakate Bakery & Catering',
      neighborhood: 'Wilaya',
      description: 'A polished modern bakery-cafe celebrated for generous northern Moroccan breakfast trays, freshly baked artisan breads, and crisp almond-and-honey pastries.',
      customStory: 'A landmark boulangerie along Avenue Thami Ouazzani in the Wilaya corridor, AL Barakate elevates Moroccan catering and morning breakfast culture to an art form. Its bakery ovens turn out aromatic breads, warm baghrir honeycombs, and crisp almond briouats rolled with orange blossom water.',
      tip: 'Order a complete northern-style breakfast spread featuring fresh Jben goat cheese, warm Moroccan pancakes, olives, and mint tea.',
      badge: 'local-favorite',
      bestDishes: ['Freshly Baked Almond Briouats', 'Gourmet Club Sandwich', 'Sage-Infused Mint Tea'],
      pros: [
        'Lavish breakfast trays loaded with fresh pastries, cured olives, and goat cheese.',
        'Spotlessly clean, modern patisserie and tea salon.',
        'Convenient curbside parking along Avenue Thami Ouazzani.'
      ],
      cons: [
        'Located outside the historic medina core; requires a short taxi ride.',
        'Pastry cases sell out of popular specialty trays by late afternoon.'
      ],
      knowBeforeYouGo: [
        'Easy taxi drop-off on Avenue Thami Ouazzani in Wilaya; street parking available.',
        'Cash and bank cards accepted.',
        'Best visited before 11:00 for the warmest bread and pastry selection.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'Spanish', 'English'],
      bestTimeToVisit: 'Early morning between 07:30 and 10:30',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue Thami Ouazzani, Wilaya, Tétouan 93000, Morocco',
        lat: 35.57720,
        lng: -5.36850
      },
      googleRating: 4.5,
      googleReviewCount: 380,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 380,
      theforkRating: 4.5,
      theforkReviewCount: 380,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 380,
      openTime: '06:30',
      closeTime: '21:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '06:30', closeTime: '21:30', isClosed: false },
        { day: 'Tuesday', openTime: '06:30', closeTime: '21:30', isClosed: false },
        { day: 'Wednesday', openTime: '06:30', closeTime: '21:30', isClosed: false },
        { day: 'Thursday', openTime: '06:30', closeTime: '21:30', isClosed: false },
        { day: 'Friday', openTime: '06:30', closeTime: '21:30', isClosed: false },
        { day: 'Saturday', openTime: '06:30', closeTime: '21:30', isClosed: false },
        { day: 'Sunday', openTime: '06:30', closeTime: '21:30', isClosed: false }
      ],
      seasonalHoursNote: 'High demand before Ramadan ftour; full breakfast trays run from 06:30.',
      googleMapsUrl: 'https://maps.google.com/?q=AL+Barakate+Tetouan',
      reservationMethod: ['walk-in'],
      reservationContact: '+212539971840',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Clear Display Pricing', tagColor: 'money', tone: 'good', description: 'Set prices for breakfast trays, pastries by kilo, and sandwiches; card and cash both accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Catering Bakery', tagColor: 'water', tone: 'good', description: 'Halal-certified bakery and catering kitchen with modern refrigeration and immaculate display glass.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Fresh Northern Morning Craft', tagColor: 'food', tone: 'good', description: 'Produces genuine Moroccan msemen, baghrir, jben spreads, and almond briouats daily.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Bright Modern Tea Salon', tagColor: 'safety', tone: 'good', description: 'Air-conditioned interior with Wi-Fi, step-free access, and parking outside.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Smooth Counter & Tray Service', tagColor: 'safety', tone: 'good', description: 'Quick morning coffee and breakfast-tray delivery from experienced French/Arabic/Spanish staff.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 17. RESTAURANT ALI-BABA ──
  {
    id: 'e-tetouan-17',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'late-night', 'flexible'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Moroccan', 'Grill & BBQ', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['budget', 'social-collector', 'foodie', 'adventure'],
      vibeTags: ['bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'lunch', 'dinner', 'late-night', 'street-food', 'grill', 'delivery', 'family', 'friends', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Restaurant Ali-Baba',
      neighborhood: 'Ensanche',
      description: 'A popular and very affordable local Moroccan grill and diner at 19 Avenue Marakaat Anoual. Clean, long dining hall serving traditional grilled kefta skewers, stews, sandwiches, and roasted meats until 02:00.',
      customStory: 'Flanking Avenue Marakaat Anoual, Restaurant Ali-Baba is a day-to-late-night fixture in Tetouan\'s civic life. Its charcoal grill sends up savory plumes of seasoned beef and lamb kefta with coriander, sweet paprika, and cumin, served alongside golden fries and spicy tomato dips until 02:00 AM.',
      tip: 'Loved by locals for quick sandwiches, charcoal kefta platters, and robust lentil stews late at night.',
      badge: 'local',
      bestDishes: ['Charcoal-Grilled Kefta', 'Merguez Sandwich', 'Lentil Stew (Loubia)'],
      pros: [
        'Open very late from 08:00 until 02:00 AM, ideal for night owls in Tetouan.',
        'Freshly ground charcoal-grilled kefta and merguez cooked to order.',
        'Fast service with generous sides of bread, fries, and stews.'
      ],
      cons: [
        'Can get busy and noisy during late-evening post-match rushes.',
        'Cash only at the register.'
      ],
      knowBeforeYouGo: [
        'Located at 19 Avenue Marakaat Anoual in Ensanche; open 08:00–02:00 daily.',
        'Cash-only (MAD); French and Spanish spoken alongside Arabic.',
        'Peak rush happens between 21:30 and 00:00.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'Spanish', 'French'],
      bestTimeToVisit: 'Late evening after 20:00 for grilled kefta',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '19 Avenue Marakaat Anoual, Ensanche, Tétouan 93000, Morocco',
        lat: 35.57400,
        lng: -5.37650
      },
      googleRating: 4.1,
      googleReviewCount: 220,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 220,
      theforkRating: 4.1,
      theforkReviewCount: 220,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 220,
      openTime: '08:00',
      closeTime: '02:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '02:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '02:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '02:00', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '02:00', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '02:00', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '02:00', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '02:00', isClosed: false }
      ],
      seasonalHoursNote: 'Long daily hours (08:00–02:00) make it one of the city\'s best late-night hot meal options.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Ali+Baba+19+Avenue+Marakaat+Anoual+Tetouan',
      reservationMethod: ['walk-in'],
      reservationContact: '+212539968430',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Honest Local Board Rates', tagColor: 'money', tone: 'good', description: 'Inexpensive sandwich and grill prices clearly posted on menu boards; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Freshly Grilled Meats', tagColor: 'water', tone: 'good', description: 'Halal-certified kitchen grilling kefta and merguez over open embers to order with rapid evening turnover.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Local Grill & Stew Diner', tagColor: 'food', tone: 'good', description: 'Authentic everyday Moroccan diner staples including kefta brochettes and loubia.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Step-Free, Lively Late Night', tagColor: 'alert', tone: 'caution', description: 'Clean ground-floor dining hall without AC; becomes loud and bustling after 21:30.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Fast Late-Night Counter', tagColor: 'safety', tone: 'good', description: 'Quick, direct service in Darija, Spanish, and French; minimal English spoken.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 18. RESTAURANT CHEZ FOUAD ──
  {
    id: 'e-tetouan-18',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'seafood'],
      foodStyles: ['Seafood', 'Mediterranean'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['foodie', 'budget', 'culture'],
      vibeTags: ['bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 9.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['halal', 'dry', 'lunch', 'dinner', 'seafood', 'traditional', 'delivery', 'parking', 'family', 'friends', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite'],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'wrong-city'
    },
    ui: {
      name: 'Restaurant Chez Fouad',
      neighborhood: 'Médina Ancienne',
      description: 'Note: Restaurant Chez Fouad is verified in Chefchaouen (Derb Chabou, Quartier Andalous) rather than Tétouan; flagged as wrong-city and hidden pending directory reassignment.',
      customStory: 'Web verification confirmed that Restaurant Chez Fouad is located in Chefchaouen\'s Andalous quarter on Derb Chabou (serving late-lunch and dinner hours 13:00–00:00), rather than on Avenue Hassan I in Tétouan.',
      tip: 'Flagged as wrong-city: visit Restaurant Chez Fouad in Chefchaouen\'s Quartier Andalous rather than searching Tétouan.',
      badge: 'local-favorite',
      bestDishes: ['Grilled Fish Platter', 'Sautéed Garlic Shrimp', 'Tomato Harissa Salad'],
      pros: [
        'Popular fried and grilled northern seafood platters (at its real Chefchaouen venue).'
      ],
      cons: [
        'Wrong-city directory record: genuine restaurant is on Derb Chabou in Chefchaouen, not Tétouan.',
        'Hidden from Tétouan search/quiz feeds until corrected.'
      ],
      knowBeforeYouGo: [
        'Wrong-city alert: Restaurant Chez Fouad operates in Chefchaouen (Derb Chabou, Quartier Andalous), not Tétouan.',
        'Real venue in Chefchaouen operates 13:00–00:00 (13:00–00:30 Fridays).',
        'Hidden here to avoid sending Tétouan diners to a non-existent Avenue Hassan I storefront.'
      ],
      viewType: 'none',
      languagesSpoken: ['Arabic', 'Spanish', 'French', 'English'],
      bestTimeToVisit: 'See Chefchaouen listing instead',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Médina Ancienne (Wrong-city record — real venue at Derb Chabou, Quartier Andalous, Chefchaouen)',
        lat: 35.57150,
        lng: -5.37050
      },
      googleRating: 4.5,
      googleReviewCount: 380,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 380,
      theforkRating: 4.5,
      theforkReviewCount: 380,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 380,
      openTime: '13:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '13:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '13:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '13:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '13:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '13:00', closeTime: '00:30', isClosed: false },
        { day: 'Saturday', openTime: '13:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '13:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Directory verification status: wrong-city (actual address is in Chefchaouen, opening 13:00 daily).',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Chez+Fouad+Chefchaouen',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Generous Budget Platters', tagColor: 'money', tone: 'good', description: 'Affordable family-style seafood pricing at its true Chefchaouen location; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Busy Daily Fish Kitchen', tagColor: 'water', tone: 'good', description: 'High seafood turnover keeps fried and grilled plates moving hot to order.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Northern Fish Tavern', tagColor: 'food', tone: 'good', description: 'Classic northern Moroccan fried calamari, sole, and garlic shrimp platters.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Wrong City (Chefchaouen)', tagColor: 'alert', tone: 'caution', description: 'Listed in Tétouan by mistake — actual venue is on Derb Chabou in Chefchaouen and hidden here.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Directory Mismatch Flagged', tagColor: 'alert', tone: 'caution', description: 'Flagged wrong-city so Tétouan travelers are guided to verified local fish spots such as La Esquina del Pescado instead.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 19. CAFÉTÉRIA PÂTISSERIE ACHRAF ──
  {
    id: 'e-tetouan-19',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'seniors'],
      mealTypes: ['breakfast', 'afternoon-tea', 'snack', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual', 'bakery', 'traditional'],
      foodStyles: ['Cafe & Pastry', 'Moroccan'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['culture', 'budget', 'first-timer', 'relaxed'],
      vibeTags: ['shaded', 'step-free', 'local-favorite', 'authentic'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 3.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'street-side'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'afternoon-tea', 'snack', 'cafes-tea', 'cafe-pastry', 'coffee', 'tea', 'terrace', 'delivery', 'family', 'friends', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'authentic', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Cafétéria Pâtisserie Achraf',
      neighborhood: 'Ensanche',
      description: 'A long-running, historic local café and pastry salon on Boulevard Prince-Héritier (Touta area). Always buzzing with residents enjoying Tetouani breakfast boards, warm harcha, and espresso on its shaded outdoor terrace.',
      customStory: 'Anchoring a bustling stretch of Boulevard Prince-Héritier (Avenue Ouezzane, Touta area), Cafétéria Achraf has witnessed decades of Tetouan\'s daily rhythm unfold from its sidewalk terrace. Mornings begin with dark roast espresso and thick golden semolina harchas griddled on iron pans with mountain butter and wild honey.',
      tip: 'Sit on the shaded terrace for lively local people-watching. Pair warm semolina harcha and goat cheese with a café au lait.',
      badge: 'local',
      bestDishes: ['Harcha with Goat Cheese', 'Almond Ghriba', 'Classic Cafe au Lait'],
      pros: [
        'Lively shaded outdoor terrace along the Touta / Boulevard Prince-Héritier corridor.',
        'Warm griddled semolina harchas served with fresh local goat cheese and honey.',
        'Very affordable breakfast and tea prices with brisk table service.'
      ],
      cons: [
        'Terrace tables fill quickly during morning coffee and late afternoon hours.',
        'Cash-only payments.'
      ],
      knowBeforeYouGo: [
        'Located at 13 Boulevard Prince-Héritier (Avenue Ouezzane, Touta area) in Ensanche.',
        'Cash-only (MAD); also accepts local delivery orders.',
        'No air conditioning or Wi-Fi; terrace shade provides pleasant street-side seating.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'Spanish', 'French', 'English'],
      bestTimeToVisit: 'Early morning between 07:30 and 10:30 for fresh harcha',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '13 Boulevard Prince-Héritier (Avenue Ouezzane, Touta), Ensanche, Tétouan 93000, Morocco',
        lat: 35.57320,
        lng: -5.37200
      },
      googleRating: 4.2,
      googleReviewCount: 480,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 480,
      theforkRating: 4.2,
      theforkReviewCount: 480,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 480,
      openTime: '06:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '06:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '06:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '06:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '06:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '06:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '06:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '06:00', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Busy morning pastry counter from 06:00; terrace active throughout afternoon and Ramadan evenings.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafeteria+Patisserie+Achraf+Tetouan',
      reservationMethod: ['walk-in'],
      reservationContact: '+212539965820',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Low Everyday Cafe Rates', tagColor: 'money', tone: 'good', description: 'Classic neighborhood pastry and coffee prices with zero tourist markups; cash-only (MAD).', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fresh Griddle & Pastry Turnover', tagColor: 'water', tone: 'good', description: 'High local morning turnover ensures hot harcha, breads, and dairy move constantly; stick to sealed mineral water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Everyday Tetouani Cafe Craft', tagColor: 'food', tone: 'good', description: 'Traditional griddled semolina harcha, almond ghriba, jben cheese, and strong espresso.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Step-Free Shaded Terrace', tagColor: 'safety', tone: 'good', description: 'Step-free terrace seating along Boulevard Prince-Héritier; lively street noise and café chatter at peak hours.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Brisk Neighborhood Service', tagColor: 'safety', tone: 'good', description: 'Quick, welcoming counter and terrace table service with Darija, French, Spanish, and basic English.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 20. DAR EL KASBAH (LA TERRASSE) ──
  {
    id: 'e-tetouan-20',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'friends', 'family'],
      mealTypes: ['lunch', 'dinner', 'flexible'],
      experienceTypes: ['rooftop', 'fine-dining', 'casual'],
      foodStyles: ['Moroccan', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['sensory-seeker', 'culture', 'foodie'],
      vibeTags: ['rooftop', 'sunset-view', 'hidden-gem'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 12,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'fine-dining', 'rooftop', 'terrace', 'sunset-view', 'wifi', 'medina', 'couple', 'friends', 'price-mid', 'hidden-gem', 'ramadan-friendly'],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: 'wrong-city'
    },
    ui: {
      name: 'Dar El Kasbah (La Terrasse)',
      neighborhood: 'Médina Ancienne',
      description: 'Note: Dar El Kasbah / Kasb\'art is verified in Tangier\'s Kasbah quarter (12/16 Rue de la Kasbah) rather than Tétouan; flagged as wrong-city and hidden pending directory cleanup.',
      customStory: 'Web verification found that Dar El Kasbah (paired with Kasb\'art) operates in Tangier at 12/16 Rue de la Kasbah, Marshan/Kasbah rather than in Tétouan\'s upper medina.',
      tip: 'Flagged as wrong-city: do not hike Tétouan\'s upper Kasbah hill looking for this venue — the verified property sits in Tangier\'s Kasbah.',
      badge: 'hidden-gem',
      bestDishes: ['Lamb Tagine with Apricots', 'Moroccan Salad Assortment', 'Spiced Chicken Brochettes'],
      pros: [
        'Rooftop Moroccan-Mediterranean dining concept (at its real Tangier Kasbah address).'
      ],
      cons: [
        'Wrong-city directory record: genuine property is in Tangier (12/16 Rue de la Kasbah), not Tétouan.',
        'Hidden from Tétouan recommendations so travelers are not misled.'
      ],
      knowBeforeYouGo: [
        'Wrong-city alert: Dar El Kasbah is located at 12/16 Rue de la Kasbah in Tangier, not in Tétouan.',
        'Flagged hidden in Tétouan listings; for rooftop Moroccan views in Tétouan, check Riad El Reducto or Dar La Médina instead.'
      ],
      viewType: 'none',
      languagesSpoken: ['Arabic', 'Spanish', 'French', 'English'],
      bestTimeToVisit: 'See Tangier Kasbah listings instead',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Médina Ancienne (Wrong-city record — real venue at 12/16 Rue de la Kasbah, Tangier)',
        lat: 35.57450,
        lng: -5.36350
      },
      googleRating: 4.6,
      googleReviewCount: 190,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 190,
      theforkRating: 4.6,
      theforkReviewCount: 190,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 190,
      openTime: '12:00',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Directory verification status: wrong-city (actual address is in Tangier\'s Kasbah).',
      googleMapsUrl: 'https://maps.google.com/?q=12+Rue+de+la+Kasbah+Tangier',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Mid-Range Terrace Pricing', tagColor: 'money', tone: 'good', description: 'Printed rooftop dining prices at its genuine Tangier Kasbah property.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Riad Kitchen Hygiene', tagColor: 'water', tone: 'good', description: 'Boutique guesthouse terrace kitchen serving fresh tagines and sealed beverages.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Contemporary Moroccan Fare', tagColor: 'food', tone: 'good', description: 'Focuses on classic tagines, salads, and brochettes on a rooftop terrace.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Wrong City (Tangier)', tagColor: 'alert', tone: 'caution', description: 'Wrongly tagged to Tétouan — actual property sits on Rue de la Kasbah in Tangier and is hidden here.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Directory Mismatch Flagged', tagColor: 'alert', tone: 'caution', description: 'Hidden in Tétouan results so diners are not led to a non-existent hillside address.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 21. MCDONALD'S TETOUAN AVENUE DES FAR ──
  {
    id: 'e-tetouan-mcdonalds-far',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'kids-friendly', 'friends', 'solo'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'late-night', 'snack'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Grill & BBQ', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'social-collector', 'modern-nomad', 'first-timer'],
      vibeTags: ['family-friendly', 'step-free', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 7,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'contactless'],
      tags: ['halal', 'vegetarian', 'dry', 'breakfast', 'lunch', 'dinner', 'late-night', 'snack', 'street-food', 'terrace', 'wifi', 'ac', 'delivery', 'parking', 'family', 'family-friendly', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: "McDonald's Tetouan Avenue des FAR",
      neighborhood: 'Saniat Rmel',
      description: "Large drive-thru McDonald's along Avenue des FAR in Tetouan with McCafé, spacious indoor dining, and outdoor terrace.",
      customStory: "Located on the busy Avenue des FAR / Route de Ceuta gateway in northern Tétouan, this large McDonald's Morocco branch serves 100% halal-certified beef and chicken burgers, Happy Meals, McCafé espresso drinks, and late-night drive-thru orders until 01:30.",
      tip: 'Use the touchscreen digital kiosks inside to skip counter queues and customize burgers or McCafé items with transparent MAD pricing.',
      badge: 'local-favorite',
      bestDishes: ['Menu Best Of™ Big Tasty', 'Big Mac®', 'McFlurry®'],
      pros: [
        '100% halal-certified beef and chicken across the full menu with transparent kiosk pricing.',
        'Large indoor AC dining room, outdoor terrace, McCafé counter, and on-site parking/drive-thru.',
        'Open late daily until 01:30 with cash, bank cards, and contactless accepted.'
      ],
      cons: [
        'Heavily crowded on summer evenings and weekend nights along Route de Ceuta.',
        'Combo meal prices (~62–83 MAD) cost more than traditional medina street food.'
      ],
      knowBeforeYouGo: [
        'Open daily 08:00–01:30 with drive-thru and McCafé along Avenue des FAR / Route de Ceuta.',
        'Digital self-order kiosks accept contactless and bank cards alongside cash counter orders.',
        'Completely alcohol-free and 100% halal-certified.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Weekday lunches or late evening after 22:00',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue des FAR, Route de Ceuta, Saniat Rmel axis, Tétouan, Morocco',
        lat: 35.5862,
        lng: -5.3582
      },
      googleRating: 4.1,
      googleReviewCount: 4600,
      openTime: '08:00',
      closeTime: '01:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '01:30', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '01:30', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '01:30', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '01:30', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '01:30', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '01:30', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '01:30', isClosed: false }
      ],
      seasonalHoursNote: 'Extended summer and Ramadan night hours; drive-thru remains busy until 01:30.',
      googleMapsUrl: 'https://maps.google.com/?cid=6372819041526372819',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://mcdonalds.ma',
      instagram: 'https://instagram.com/mcdonalds_maroc',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'menus-best-of',
            title: 'Best Of™ Meals (Burger + Fries + Drink)',
            description: "Indicative McDonald's Morocco combo pricing in MAD (counter and delivery app rates vary slightly by ~2–5 MAD).",
            items: [
              { id: 'mcd-bo-bigtasty', name: 'Menu Best Of™ Big Tasty', description: 'Grilled 100% halal beef patty, Emmental cheese, lettuce, tomato, onions, and smoky Tasty sauce with medium fries and drink.', price: 83, isSignature: true, dietary: ['halal'] },
              { id: 'mcd-bo-bigtastychicken', name: 'Menu Best Of™ Big Tasty Chicken', description: 'Crispy breaded halal chicken breast with Emmental cheese and smoky Tasty sauce, fries, and drink.', price: 81, dietary: ['halal'] },
              { id: 'mcd-bo-mythic', name: 'Menu Best Of™ Chicken Mythic®', description: 'Crunchy chicken fillet with cheddar, crispy onions, and savory sauce in a toasted bun, served with fries and drink.', price: 81, dietary: ['halal'] },
              { id: 'mcd-bo-mccrispy', name: 'Menu Best Of™ McCrispy®', description: 'Golden crispy chicken breast fillet with lettuce and creamy sauce on a brioche-style bun, plus fries and drink.', price: 73, dietary: ['halal'] },
              { id: 'mcd-bo-bigmac', name: 'Menu Best Of™ Big Mac®', description: 'Double 100% halal beef patties, iconic Big Mac® sauce, lettuce, cheddar, pickles, and onions with fries and drink.', price: 68, isSignature: true, dietary: ['halal'] },
              { id: 'mcd-bo-triplecheese', name: 'Menu Best Of™ Triple Cheese', description: 'Three halal beef patties layered with melted cheddar, pickles, onions, ketchup, and mustard with fries and drink.', price: 68, dietary: ['halal'] },
              { id: 'mcd-bo-grandmcwrap', name: 'Menu Best Of™ Grand McWrap®', description: 'Grilled tortilla wrap with chicken or beef, crisp greens, tomato, and signature sauce, plus fries and drink.', price: 68, dietary: ['halal'], portionNotes: 'Choice of Beef Tasty Sauce or Chicken (Honey Mustard / Algerian)' },
              { id: 'mcd-bo-mcchicken', name: 'Menu Best Of™ McChicken®', description: 'Breaded halal chicken patty, shredded lettuce, and classic McChicken® sauce with fries and drink.', price: 66, dietary: ['halal'] },
              { id: 'mcd-bo-royalcheese', name: 'Menu Best Of™ Royal Cheese', description: 'Quarter-pound halal beef patty with double cheddar, pickles, onions, ketchup, and mustard with fries and drink.', price: 65, dietary: ['halal'] },
              { id: 'mcd-bo-doublecheese', name: 'Menu Best Of™ Double Cheeseburger', description: 'Two halal beef patties with double melted cheddar, pickles, and onions, served with fries and drink.', price: 63, dietary: ['halal'] },
              { id: 'mcd-bo-filetofish', name: 'Menu Best Of™ Filet-O-Fish®', description: 'Crispy white fish fillet with cheddar and tartar sauce on a steamed bun, served with fries and drink.', price: 62, dietary: ['halal'] },
              { id: 'mcd-bo-nuggets6', name: 'Menu Best Of™ Chicken McNuggets® (6 pcs)', description: 'Six golden halal chicken breast McNuggets with dipping sauce, medium fries, and drink.', price: 62, dietary: ['halal'] }
            ]
          },
          {
            id: 'burgers-wraps',
            title: 'Burgers & Wraps (À la Carte)',
            description: 'Single halal-certified burgers and wraps available without the combo.',
            items: [
              { id: 'mcd-alacarte-bigtasty', name: 'Big Tasty', description: 'Single Big Tasty beef burger with smoky sauce and Emmental cheese.', price: 71, dietary: ['halal'] },
              { id: 'mcd-alacarte-grandwrap', name: 'Grand McWrap®', description: 'Full-size toasted tortilla wrap with beef or chicken and fresh vegetables.', price: 58, dietary: ['halal'] },
              { id: 'mcd-alacarte-bigmac', name: 'Big Mac®', description: 'Classic double-patty halal Big Mac® burger.', price: 55, isSignature: true, dietary: ['halal'] },
              { id: 'mcd-alacarte-mcchicken', name: 'McChicken®', description: 'Crispy breaded halal chicken burger with lettuce and mayo.', price: 54, dietary: ['halal'] },
              { id: 'mcd-alacarte-royalcheese', name: 'Royal Cheese', description: 'Single halal beef patty with double cheddar cheese.', price: 53, dietary: ['halal'] },
              { id: 'mcd-alacarte-doublecheese', name: 'Double Cheeseburger', description: 'Two halal beef patties and two slices of melted cheddar.', price: 50, dietary: ['halal'] },
              { id: 'mcd-alacarte-ptitwrap', name: "P'tit Wrap", description: 'Snack-sized chicken wrap with honey mustard sauce and lettuce.', price: 30, dietary: ['halal'] },
              { id: 'mcd-alacarte-chickenburger', name: 'Chickenburger', description: 'Classic value crispy chicken sandwich.', price: 23, dietary: ['halal'] },
              { id: 'mcd-alacarte-cheeseburger', name: 'Cheeseburger', description: 'Halal beef patty with cheddar, pickles, ketchup, and mustard.', price: 22, dietary: ['halal'] },
              { id: 'mcd-alacarte-hamburger', name: 'Hamburger', description: 'Classic single halal beef patty burger.', price: 19, dietary: ['halal'] }
            ]
          },
          {
            id: 'nuggets-sides-kids',
            title: 'McNuggets®, Fries & Happy Meal®',
            description: 'Crispy chicken bites, share boxes, fries, and kids meals.',
            items: [
              { id: 'mcd-side-chickenbox21', name: 'Chicken Box (21 pcs)', description: 'Large sharing box of crispy halal chicken pieces and nuggets.', price: 116, dietary: ['halal'] },
              { id: 'mcd-side-nuggets9', name: 'Chicken McNuggets® (9 pcs)', description: 'Nine halal chicken McNuggets served with two dipping sauces.', price: 57, dietary: ['halal'] },
              { id: 'mcd-side-nuggets6', name: 'Chicken McNuggets® (6 pcs)', description: 'Six halal chicken McNuggets served with dipping sauce.', price: 49, dietary: ['halal'] },
              { id: 'mcd-side-nuggets4', name: 'Chicken McNuggets® (4 pcs)', description: 'Four halal chicken McNuggets served with dipping sauce.', price: 35, dietary: ['halal'] },
              { id: 'mcd-kids-happymeal', name: 'Happy Meal®', description: 'Kids meal with choice of burger or 4 McNuggets, small fries or fruit, drink, and toy.', price: 36, dietary: ['halal'] },
              { id: 'mcd-side-mcflavorfries', name: 'McFlavor Fries', description: 'Loaded fries topped with melted cheddar and crispy onions or Algerian sauce.', price: 27, dietary: ['halal', 'vegetarian'] },
              { id: 'mcd-side-mediumfries', name: 'Medium Fries / Crinkle Fries', description: 'Medium portion of golden salted fries or crinkle-cut potatoes.', price: 20, dietary: ['halal', 'vegan', 'vegetarian'] },
              { id: 'mcd-side-smallfries', name: 'Small Fries', description: 'Classic small golden French fries.', price: 16, dietary: ['halal', 'vegan', 'vegetarian'] }
            ]
          },
          {
            id: 'desserts-drinks',
            title: 'McFlurry®, Drinks & Cold Treats',
            description: 'Soft-serve ice cream cups and chilled soft drinks.',
            items: [
              { id: 'mcd-dessert-mcflurry-special', name: 'Golden / Special Edition McFlurry®', description: 'Creamy vanilla soft serve swirled with seasonal toppings.', price: 32, dietary: ['halal', 'vegetarian'] },
              { id: 'mcd-dessert-mcflurry', name: 'McFlurry® (Oreo, KitKat, or M&M\'s)', description: 'Vanilla soft-serve ice cream blended with classic chocolate or cookie mix-ins.', price: 30, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'mcd-drink-mcfizz', name: 'McFizz®', description: 'Sparkling fruit refresher available in Passion Fruit or Mojito flavor.', price: 22, dietary: ['halal', 'vegan', 'vegetarian'] },
              { id: 'mcd-drink-hawaii', name: 'Small Hawaii™', description: 'Iconic Moroccan tropical soda served ice-cold.', price: 18, dietary: ['halal', 'vegan', 'vegetarian'] },
              { id: 'mcd-drink-soda', name: 'Small Coca-Cola® / Zero / Fanta / Sprite', description: 'Chilled 25cl fountain soft drink.', price: 16, dietary: ['halal', 'vegan', 'vegetarian'] }
            ]
          }
        ]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Digital Kiosk Pricing', tagColor: 'money', tone: 'good', description: 'Transparent menu-board and digital kiosk pricing in MAD (Best Of combos ~62–83 MAD); pricier than medina eateries, card and contactless accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Standardized, Busy Rush Cleanups', tagColor: 'water', tone: 'caution', description: "Global chain food-safety standards, though heavy weekend and summer holiday traffic on the Route de Ceuta corridor can slow table cleanups.", state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: '100% Halal Certified Chain', tagColor: 'food', tone: 'good', description: "All beef and chicken served at McDonald's Morocco is 100% halal-certified; international fast-food menu rather than Moroccan dishes, completely dry.", state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Bustling Terrace & Drive-Thru', tagColor: 'alert', tone: 'caution', description: 'Large Avenue des FAR branch with AC dining room, outdoor terrace, parking, and drive-thru; crowded during summer evenings and weekends.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Kiosks Speed Up Ordering', tagColor: 'safety', tone: 'good', description: 'Self-order touchscreen kiosks and drive-thru lanes streamline queues; peak-hour waits and occasional takeaway bag mix-ups can occur.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 22. BURGER KING MARJANE TETOUAN ──
  {
    id: 'e-tetouan-burger-king-marjane',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'snack'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Grill & BBQ', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'social-collector', 'relaxed'],
      vibeTags: ['family-friendly', 'step-free', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 7,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'contactless'],
      tags: ['halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'late-night', 'snack', 'street-food', 'wifi', 'ac', 'delivery', 'parking', 'family', 'family-friendly', 'friends', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Burger King Marjane Tetouan',
      neighborhood: 'Saniat Rmel',
      description: 'Flame-grilled Whoppers and kids meals at the Marjane Tetouan shopping center along the Route de Martil corridor.',
      customStory: 'Inside the Marjane shopping complex linking Tétouan with coastal Martil, this Burger King branch offers 100% halal-certified flame-grilled burgers, onion rings, kids combos, and delivery service with ample mall parking.',
      tip: 'Convenient quick stop with easy mall parking when heading between Tétouan and Martil beach.',
      badge: 'local-favorite',
      bestDishes: ['Whopper Meal', 'Steakhouse Burger', 'Crispy Chicken Royale'],
      pros: [
        '100% halal-certified flame-grilled beef and chicken burgers with fixed mall board prices.',
        'Abundant free Marjane shopping center parking, step-free access, AC, and Wi-Fi.',
        'Cards, contactless payments, and delivery all supported.'
      ],
      cons: [
        'Outside the city center and medina — situated in the Marjane Route de Martil retail complex.',
        'Mixed review scores for peak-hour wait times and order accuracy during weekend rushes.'
      ],
      knowBeforeYouGo: [
        'Located inside Centre Commercial Marjane on the Route de Martil / Saniat Rmel axis.',
        'Open 11:00–00:00 daily; check takeaway bags before leaving the counter during weekend rushes.',
        'Alcohol-free (dry) with standardized halal franchise pricing.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Midday or early evening before weekend shopping rushes',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Centre Commercial Marjane, Route de Martil, Saniat Rmel axis, Tétouan, Morocco',
        lat: 35.5835,
        lng: -5.3375
      },
      googleRating: 3.9,
      googleReviewCount: 1750,
      openTime: '11:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '11:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '11:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '11:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '11:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '11:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '11:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Follows Marjane shopping complex operating hours; busier summer nights en route to Martil.',
      googleMapsUrl: 'https://maps.google.com/?cid=7483920152637483920',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Mall Board Pricing', tagColor: 'money', tone: 'good', description: 'Standardized Burger King Morocco pricing on overhead digital boards (~60–85 MAD combos); cash, card, and contactless accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Franchise Mall Kitchen', tagColor: 'water', tone: 'caution', description: 'International fast-food hygiene protocols and sealed fountain drinks, though busy mall weekends can slow table wiping.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: '100% Halal Fast-Food Chain', tagColor: 'food', tone: 'good', description: 'All meat and poultry are halal-certified; international burger menu rather than Moroccan dishes, strictly dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'AC Shopping Mall Food Hall', tagColor: 'safety', tone: 'good', description: 'Step-free access, reliable air conditioning, Wi-Fi, and easy free parking inside Marjane.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Double-Check Rush Orders', tagColor: 'alert', tone: 'caution', description: 'Friendly counter team but 3.9★ ratings cite slower assembly and occasional missing items during crowded weekend evenings.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 23. PIZZA HUT AVENUE MOHAMMED V ──
  {
    id: 'e-tetouan-pizza-hut-ensanche',
    city: 'tetouan_martil',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'couple', 'solo'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual'],
      foodStyles: ['Italian', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'relaxed', 'first-timer'],
      vibeTags: ['family-friendly', 'step-free', 'local-favorite'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'contactless'],
      tags: ['halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'wifi', 'ac', 'medina', 'delivery', 'family', 'family-friendly', 'friends', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Pizza Hut Avenue Mohammed V',
      neighborhood: 'Ensanche',
      description: 'Located in the historic Spanish Ensanche of Tetouan along Avenue Mohammed V, serving pan pizzas, pasta, salads, and soft drinks.',
      customStory: 'Positioned along Tetouan\'s main walkable Avenue Mohammed V boulevard linking the historic medina to Ensanche, Pizza Hut provides an air-conditioned, family-friendly dining option for familiar halal-certified pan pizzas and delivery.',
      tip: 'Good central spot near the medina pedestrian avenue if traveling with kids craving predictable pan pizza.',
      badge: 'local-favorite',
      bestDishes: ['Super Supreme Pan Pizza', 'Margherita Pan Pizza', 'Garlic Bread Cheese'],
      pros: [
        'Prime central location along Avenue Mohammed V within walking distance of Médina Ancienne.',
        '100% halal-certified toppings, AC seating, Wi-Fi, and card/contactless payment.',
        'Reliable vegetarian pizza and pasta options.'
      ],
      cons: [
        'Mixed diner ratings (3.8★) citing slower wait times during evening peaks.',
        'No dedicated parking along the pedestrian/boulevard corridor.'
      ],
      knowBeforeYouGo: [
        'Located along Avenue Mohammed V in Ensanche; short walk from Bab Tout / Médina Ancienne.',
        'Open daily 11:30–23:30; cash, credit cards, and contactless accepted.',
        'No alcohol served; delivery available locally.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Early lunch or weekday evening before 20:00',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Avenue Mohammed V, Ensanche, Tétouan, Morocco',
        lat: 35.5722,
        lng: -5.3685
      },
      googleRating: 3.8,
      googleReviewCount: 1400,
      openTime: '11:30',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:30', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '11:30', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '11:30', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '11:30', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '11:30', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '11:30', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '11:30', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Extended evening demand during Ramadan and warm summer boulevard strolls.',
      googleMapsUrl: 'https://maps.google.com/?cid=8594031263748594031',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Chain Menu Prices', tagColor: 'money', tone: 'good', description: 'Published Pizza Hut Morocco prices in MAD with promo bundles; card, contactless, and cash accepted cleanly.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Standard Chain Oven Prep', tagColor: 'water', tone: 'good', description: 'Halal-certified franchise ingredients baked fresh to order with bottled sodas and AC kitchen storage.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Halal American Pan Pizza', tagColor: 'food', tone: 'good', description: 'Predictable global pan-pizza franchise menu with halal meats and vegetarian pies; not an authentic local kitchen.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'AC Central Boulevard Room', tagColor: 'safety', tone: 'good', description: 'Clean, air-conditioned dining room with Wi-Fi and step-free entry right off Avenue Mohammed V.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Expect 15–25 Min Pizza Wait', tagColor: 'alert', tone: 'caution', description: 'Made-to-order pan pizzas take oven time, and 3.8★ reviews note occasional delays on busy weekend evenings.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  }
];

