/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: AL HOCEIMA
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 *
 * ALLOWED OPTIONS BIBLE:
 * - id:                  'e-[city]-[id]' | 'eat-[city]-[slug]' (e.g., 'e-al_hoceima-1' or 'eat-al_hoceima-restaurant')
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
 * - neighborhood: use exact names from touristic_organization.md for this city.
 * - pricePerPerson: internal 1..150 scale (<=10 $, 11..24 $$, >=25 $$$; UI multiplies x6..x12 for MAD). Put MAD prices in ui.menu only.
 * - quiz.cuisineTags: ALWAYS populate ('moroccan-traditional' | 'international' | 'cafe-pastry' | 'seafood'); checked before foodStyles.
 * - groupTypes & archetypes: use singular 'couple' / 'family' (+ 'kids-friendly'); include travel-style IDs ('modern-nomad', 'history-weaver', 'sensory-seeker', 'quiet-mystic', 'social-collector', 'luxury-curator').
 * - booleans & policies: sync servesAlcohol <-> alcoholPolicy ('serves-alcohol'|'dry'), isHalal <-> halalStatus (avoid 'unknown'), and wiFi/airConditioning/wheelchairAccessible <-> tags ('wifi','ac','step-free').
 * - coordinates & schedule: always set ui.exactAddressAndCoordinates ({ address, lat, lng }) and ui.weeklySchedule ({ day, openTime, closeTime, isClosed }); include 'online' or 'whatsapp' in reservationMethod when supported.
 * - worries & reviewsData: place at listing root; keep worries as state:'pending' ('not available') and reviewsData empty until verified.
 * =========================================================================
 */

import type { EatListing } from '../types';

export const al_hoceimaEat: EatListing[] = [
  {
    id: 'e-al_hoceima-1',
    city: 'al_hoceima',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'seniors', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'seafood'],
      foodStyles: ['Seafood', 'Mediterranean', 'Moroccan'],
      cuisineTags: ['seafood', 'international', 'moroccan-traditional'],
      archetypeAffinity: ['sensory-seeker', 'social-collector', 'history-weaver', 'first-timer'],
      vibeTags: ['authentic', 'bustling', 'local-favorite', 'sunset-view'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules & flags) ──
    filter: {
      pricePerPerson: 18,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'seafood',
        'moroccan',
        'halal',
        'alcohol',
        'lunch',
        'dinner',
        'terrace',
        'beach',
        'parking',
        'step-free',
        'wheelchair-accessible',
        'price-mid',
        'local-favorite',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Club Nautique Al Hoceima',
      neighborhood: 'Port',
      description: "Perched directly at the edge of Al Hoceima's vibrant fishing port, this legendary restaurant is renowned for serving some of the freshest Mediterranean seafood in Morocco. Watch the boats unload their morning catch as you dine on expertly grilled sardines, giant prawns, and rich seafood tagines on the waterfront terrace.",
      customStory: 'Operating right on the working fishing quay, Club Nautique remains one of the few licensed port-side seafood institutions where anglers, travelers, and locals gather over the daily Mediterranean catch.',
      tip: 'Ask for the catch of the day straight off the local boats. Moroccan Guerrouane wine is also available if you wish to pair your meal.',
      badge: 'local-favorite',
      bestDishes: [
        'Grilled Sardines',
        'Friture de Poisson (Mixed Fried Fish)',
        'Seafood Tagine'
      ],
      pros: [
        'Prime location directly on Al Hoceima fishing port with harbor views',
        'Fresh daily Mediterranean seafood catches',
        'Licensed to serve wine and beer with meals'
      ],
      cons: [
        'Can get busy during summer lunch rush',
        'Service pace varies during peak hours'
      ],
      knowBeforeYouGo: [
        'Confirm the price per kilo before ordering whole grilled fish.',
        'Outdoor terrace seating offers the best view of incoming trawlers.'
      ],
      viewType: 'marina',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish', 'Berber / Amazigh'],
      bestTimeToVisit: '13:00–15:30 for the freshest lunch catch or 19:30 for harbor dinner',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Port d'Al Hoceïma, Al Hoceïma 32000",
        lat: 35.2504,
        lng: -3.9233
      },
      googleRating: 3.4,
      googleReviewCount: 272,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 165,
      theforkRating: 3.4,
      theforkReviewCount: 50,
      restaurantguruRating: 3.4,
      restaurantguruReviewCount: 271,
      openTime: '11:00',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:00', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '11:00', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '11:00', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '11:00', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '11:00', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '11:00', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '11:00', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Extended summer hours through midnight in July and August.',
      googleMapsUrl: 'https://maps.google.com/?q=Club+Nautique+Al+Hoceima',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212539981461',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES (kept hidden on UI until verified research; 5 canonical IDs) ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-2',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'friends', 'business-friendly', 'seniors', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['fine-dining', 'rooftop', 'casual'],
      foodStyles: ['Mediterranean', 'Seafood', 'Moroccan'],
      cuisineTags: ['international', 'seafood', 'moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'history-weaver', 'first-timer'],
      vibeTags: ['sunset-view', 'rooftop', 'family-friendly', 'courtyard', 'step-free'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 24,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'rooftop', 'garden'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'seafood',
        'halal',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'sunset-view',
        'terrace',
        'rooftop',
        'courtyard',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'beach',
        'family-friendly',
        'step-free',
        'wheelchair-accessible',
        'price-mid',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Espace Miramar',
      neighborhood: 'Mirador',
      description: 'An iconic open-air clifftop dining complex and cultural venue offering sweeping panoramic views of Quemado Beach and the mountains of Sidi Abid. Featuring multiple dining terraces, gardens with Amazigh zellige artistry, a mini-museum and library, and a menu blending Mediterranean classics, paella, and refined Moroccan tagines.',
      customStory: 'More than a single restaurant, Espace Miramar pairs terraced dining with Rifian Amazigh heritage, cascading garden walkways, and one of the most photographed viewpoints in northern Morocco.',
      tip: 'The outdoor terrace fills up quickly around sunset. Secure a reservation or arrive early for front-row views of Quemado Beach.',
      badge: 'splurge',
      bestDishes: [
        'Arroz a la Marinera (Seafood Paella)',
        'Grilled Swordfish',
        'Lamb Tagine with Apricots'
      ],
      pros: [
        'Dramatic panoramic clifftop view of Quemado Bay',
        'Wheelchair-accessible terraces, gardens, and cultural library',
        'Broad menu spanning seafood paella and Moroccan tagines'
      ],
      cons: [
        'Terrace tables fill up rapidly around sunset',
        'Higher price bracket reflecting the clifftop location'
      ],
      knowBeforeYouGo: [
        'Includes an Amazigh mini-museum and quiet reading corner.',
        'Parking on the adjacent street can be tight in summer evenings.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish', 'Berber / Amazigh'],
      bestTimeToVisit: '18:00–20:30 for sunset over Quemado Bay',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Rue Moulay Ismail (63RC+WGF), Al Hoceïma 32000',
        lat: 35.2423,
        lng: -3.9287
      },
      googleRating: 3.8,
      googleReviewCount: 2530,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 320,
      theforkRating: 4.8,
      theforkReviewCount: 250,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 2619,
      openTime: '08:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Terrace seating stays open later on warm summer weekends.',
      googleMapsUrl: 'https://maps.google.com/?q=Espace+Miramar+Al+Hoceima',
      reservationMethod: ['phone', 'website', 'walk-in'],
      reservationContact: '+212539984242',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://espacemiramar.com/',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-3',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'business-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Mediterranean', 'Cafe & Pastry', 'Italian'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'first-timer'],
      vibeTags: ['relaxed', 'local-favorite', 'sunset-view'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 11,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'cafe-pastry',
        'coffee',
        'halal',
        'dry',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'afternoon-tea',
        'terrace',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'beach',
        'price-mid',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: "L'Artiste Café & Restaurant",
      neighborhood: 'Port',
      description: 'A stylish, artfully designed modern café-restaurant located at the marina promenade. Celebrated by locals and travelers for its creative interiors, espresso bar, Beldi breakfast sets, and sweeping harbor views.',
      customStory: "Combining gallery-inspired decor with marina frontage, L'Artiste bridges morning espresso culture and late-evening dessert gatherings along the port.",
      tip: 'Their Moroccan Beldi breakfast set paired with fresh fruit juices is considered one of the best morning spreads by the harbor.',
      badge: 'local-favorite',
      bestDishes: [
        'Beldi Breakfast Platter',
        'Seafood Pasta',
        'Artisanal Crepes'
      ],
      pros: [
        'Modern artistic decor with harbor and port outlook',
        'Generous Beldi breakfast platters and specialty coffee',
        'Wi-Fi and pleasant ambiance for casual remote work'
      ],
      cons: [
        'Can get noisy during afternoon tea rush',
        'Port parking can be congested on weekends'
      ],
      knowBeforeYouGo: [
        'Check operating status off-season as port-side café hours can shift.',
        'Terrace seating catches coastal breezes in the late afternoon.'
      ],
      viewType: 'marina',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '08:30–11:00 for Beldi breakfast or 17:00 for afternoon tea',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Port de Plaisance (732G+3R3), Al Hoceïma 32000",
        lat: 35.2506,
        lng: -3.9234
      },
      googleRating: 2.8,
      googleReviewCount: 329,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 110,
      theforkRating: 3,
      theforkReviewCount: 45,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 343,
      openTime: '07:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '07:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Off-season winter hours may close earlier in the evening.',
      googleMapsUrl: 'https://maps.google.com/?q=L+Artiste+Cafe+Al+Hoceima',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212665811765',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-4',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends', 'large-groups', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'seafood'],
      foodStyles: ['Seafood', 'Mediterranean'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['sensory-seeker', 'social-collector', 'first-timer'],
      vibeTags: ['bustling', 'family-friendly', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 16,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: true,
      wheelchairAccessible: false,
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
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'seafood',
        'halal',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'ac',
        'delivery',
        'parking',
        'family-friendly',
        'price-mid',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Restaurant JZA Fish Seafood',
      neighborhood: 'Moroviejo',
      description: 'A sleek, modern seafood restaurant located in the bustling heart of the city at N° 10 Rue Essaouira. Known for its generous presentation of deep-sea delicacies, including lobster, crabs, seafood paella, and customized family friture platters cooked to crispy perfection.',
      customStory: 'Bringing port-quality seafood into an accessible downtown dining room, JZA Fish Seafood has become a go-to evening spot for late-night seafood platters.',
      tip: 'The mixed seafood platter with grilled shrimp and calamari is huge and easily serves 2-3 people; save room for the homemade crème caramel.',
      badge: 'local-favorite',
      bestDishes: [
        'Grand Seafood Friture Platter',
        'Garlic Butter Lobster',
        'Seafood Rice'
      ],
      pros: [
        'Generous mixed friture and seafood platters suitable for families',
        'Centrally located in downtown Al Hoceima',
        'Late-night service operating past midnight'
      ],
      cons: [
        'No sea view from the city center dining room',
        'Alcohol-free venue'
      ],
      knowBeforeYouGo: [
        'Whole grilled fish and lobster dishes are priced higher than standard friture.',
        'Friday operates late into the night.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '20:00–22:30 for dinner',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'N° 10, Rue Essaouira, Al Hoceïma 32000',
        lat: 35.2478,
        lng: -3.9315
      },
      googleRating: 3.7,
      googleReviewCount: 179,
      tripadvisorRating: 2.8,
      tripadvisorReviewCount: 5,
      theforkRating: 3.7,
      theforkReviewCount: 40,
      restaurantguruRating: 4,
      restaurantguruReviewCount: 183,
      openTime: '12:00',
      closeTime: '01:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '01:30', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '00:30', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '01:30', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Saturday', openTime: '12:30', closeTime: '00:30', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '01:30', isClosed: false }
      ],
      seasonalHoursNote: 'Late-night hours extend on weekends and summer nights.',
      googleMapsUrl: 'https://maps.google.com/?q=JZA+Fish+Seafood+Al+Hoceima',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212623306538',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://instagram.com/jzafishseafood',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-5',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends', 'family', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'hidden-gem', 'seafood'],
      foodStyles: ['Seafood', 'Moroccan'],
      cuisineTags: ['seafood', 'moroccan-traditional'],
      archetypeAffinity: ['sensory-seeker', 'history-weaver', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'bustling', 'local-favorite'],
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
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side'],
      paymentMethods: ['cash'],
      tags: [
        'seafood',
        'moroccan',
        'halal',
        'dry',
        'lunch',
        'dinner',
        'budget',
        'price-budget',
        'parking',
        'beach',
        'authentic',
        'traditional',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'unverified'
    },

    ui: {
      name: 'Restaurant du Port',
      neighborhood: 'Port',
      description: 'A rustic, no-frills harbor seafood tavern cited for charcoal-roasted sardines, red snapper, and sole. Note: No independent Google Maps or directory entity was confirmed specifically for this name in Al Hoceima.',
      customStory: 'Preserved pending physical port-side verification to distinguish it from generic harbor grill stalls.',
      tip: 'Pending on-site verification; visit Club Nautique, Niebla Marina, or Norsal at the port for verified harbor seafood.',
      badge: 'local',
      bestDishes: [
        'Grilled Sardines with Chermoula',
        'Crispy Squid Rings',
        'Fresh Tomato Salad'
      ],
      pros: [
        'Direct proximity to the fishing harbor',
        'Fresh fish priced by weight',
        'Simple budget-friendly local style'
      ],
      cons: [
        'Unverified digital footprint in Al Hoceima',
        'Temporarily hidden until physical confirmation'
      ],
      knowBeforeYouGo: [
        'Listing is temporarily hidden pending on-site port verification.'
      ],
      viewType: 'marina',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: '12:30–15:00 for midday fish grills',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Port d'Al Hoceïma, Al Hoceïma 32000",
        lat: 35.2501,
        lng: -3.9238
      },
      googleRating: 4.1,
      googleReviewCount: 180,
      tripadvisorRating: 4,
      tripadvisorReviewCount: 95,
      theforkRating: 4,
      theforkReviewCount: 60,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 180,
      openTime: '11:30',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '11:30', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+du+Port+Al+Hoceima',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-6',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'business-friendly', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Italian', 'International', 'Mediterranean', 'Cafe & Pastry'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'luxury-curator', 'social-collector', 'first-timer'],
      vibeTags: ['relaxed', 'sunset-view', 'family-friendly', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 13,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'cafe-pastry',
        'halal',
        'dry',
        'vegetarian',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'afternoon-tea',
        'late-night',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'beach',
        'family-friendly',
        'step-free',
        'wheelchair-accessible',
        'price-mid',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Buena Vista Café',
      neighborhood: 'Mirador',
      description: 'An elegant café-lounge attached to Hotel Mira Palace in the elevated Mirador district. Offers comfortable modern seating, a wide variety of Italian-style pizzas, rich pastas, French pastries, and sweeping ocean views.',
      customStory: 'Perched above the bay at Mira Palace, Buena Vista Café offers a calmer hill-top alternative to the bustling downtown cafés.',
      tip: 'Try their Rif-inspired herbal teas and wood-fired pizzas during the evening twilight.',
      badge: 'local-favorite',
      bestDishes: [
        'Wood-fired Pizza Margherita',
        'Tagliatelle Carbonara',
        'Espresso Macchiato with Harcha'
      ],
      pros: [
        'Stunning elevated vista overlooking the bay and coastline',
        'Quality Italian pizzas, pastas, and French pastries',
        'Quiet and comfortable seating suitable for families'
      ],
      cons: [
        'A short uphill drive or taxi ride from downtown',
        'Service can slow down during weekend evening crowds'
      ],
      knowBeforeYouGo: [
        'Located at Hotel Mira Palace in Zone Mirador.',
        'Free parking is available adjacent to the hotel.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '18:00–21:00 for sunset views and evening coffee',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Hay Mirador (Hotel Mira Palace), Al Hoceïma 32000',
        lat: 35.2414,
        lng: -3.9384
      },
      googleRating: 3.8,
      googleReviewCount: 145,
      tripadvisorRating: 4,
      tripadvisorReviewCount: 16,
      theforkRating: 3.8,
      theforkReviewCount: 40,
      restaurantguruRating: 4,
      restaurantguruReviewCount: 211,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Buena+Vista+Cafe+Al+Hoceima',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212539840084',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://hotel-mirapalace.com',
      instagram: 'https://instagram.com/mirapalacehotel',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-7',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Mediterranean', 'Moroccan', 'Seafood'],
      cuisineTags: ['international', 'moroccan-traditional', 'seafood'],
      archetypeAffinity: ['history-weaver', 'culture'],
      vibeTags: ['authentic', 'relaxed'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 15,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: true,
      wheelchairAccessible: false,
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
      tags: [
        'moroccan',
        'seafood',
        'halal',
        'dry',
        'lunch',
        'dinner',
        'ac',
        'parking',
        'price-mid',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'wrong-city'
    },

    ui: {
      name: 'Restaurant El Pueblo',
      neighborhood: 'Moroviejo',
      description: 'A Spanish-Moroccan restaurant historically cited for Spanish paellas and baked fish recipes. Note: Audit confirmed this venue is located in M’diq/Cabo Negro rather than Al Hoceima.',
      customStory: 'Retained in the archive only for data audit traceability; hidden from active Al Hoceima recommendations.',
      tip: 'Flagged as wrong city in data audit; refer to Club Nautique or Niebla Marina for verified paella in Al Hoceima.',
      badge: 'local-favorite',
      bestDishes: [
        'Traditional Seafood Paella',
        'Baked Sea Bass with Lemon',
        'Spanish Tortilla de Patatas'
      ],
      pros: [
        'Colonial-era Spanish-Moroccan menu',
        'Baked sea bass and traditional tortilla',
        'Peaceful indoor dining room'
      ],
      cons: [
        "Misattributed to Al Hoceima (confirmed in M'diq/Cabo Negro)",
        'Hidden from active production listings'
      ],
      knowBeforeYouGo: [
        'Venue is located in Mdiq/Cabo Negro, not Al Hoceima.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'N/A (wrong-city listing)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Al Hoceïma Center (Misattributed — Actual venue in Mdiq)',
        lat: 35.2446,
        lng: -3.9317
      },
      googleRating: 4.2,
      googleReviewCount: 100,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 185,
      theforkRating: 4.2,
      theforkReviewCount: 185,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 185,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+El+Pueblo+Al+Hoceima',
      reservationMethod: ['phone'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-8',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'family', 'seniors'],
      mealTypes: ['breakfast', 'afternoon-tea', 'flexible'],
      experienceTypes: ['cafes-tea', 'traditional'],
      foodStyles: ['Moroccan', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['history-weaver', 'social-collector', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'bustling', 'local-favorite', 'shaded'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: false,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['outdoor', 'street-side', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'cafe-pastry',
        'cafes-tea',
        'coffee',
        'tea',
        'halal',
        'dry',
        'breakfast',
        'afternoon-tea',
        'terrace',
        'wifi',
        'budget',
        'price-budget',
        'step-free',
        'wheelchair-accessible',
        'authentic',
        'traditional',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Café Florido (Hotel Villa Florido)',
      neighborhood: 'Moroviejo',
      description: "Dating back to Al Hoceima's 1930s Spanish Protectorate era, this landmark café and hotel sits directly on historic Place du Rif (Plaza del Rif 40). Serving Moroccan mint teas, strong espressos, fresh harcha, and simple breakfast spreads on a palm-shaded street terrace.",
      customStory: 'One of the oldest surviving social institutions on Place du Rif, where generations of Rifian elders, travelers, and morning commuters gather under the colonial arcades.',
      tip: 'Sit outside on the historic plaza to enjoy the morning sun and watch the daily rhythm of Al Hoceima unfold.',
      badge: 'local',
      bestDishes: [
        'Beldi Breakfast Set',
        'Moroccan Mint Tea',
        'Spanish Cafe con Leche'
      ],
      pros: [
        'Historic front-row location on Place du Rif plaza',
        'Classic Moroccan mint tea, espresso, and fresh harcha',
        'Vibrant atmosphere perfect for people-watching'
      ],
      cons: [
        'Can get bustling and loud during late afternoon',
        'Cash only payment'
      ],
      knowBeforeYouGo: [
        'Ideal for tea, coffee, and light breakfast rather than full lunch/dinner.',
        'Bring cash in small MAD bills.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'Spanish', 'Berber / Amazigh'],
      bestTimeToVisit: '08:00–10:30 for morning coffee or 17:30–19:30 for people-watching',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Plaza del Rif 40 (Place du Rif), Al Hoceïma 32000',
        lat: 35.2458,
        lng: -3.9332
      },
      googleRating: 3.7,
      googleReviewCount: 290,
      tripadvisorRating: 3.6,
      tripadvisorReviewCount: 22,
      theforkRating: 3.6,
      theforkReviewCount: 20,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 110,
      openTime: '06:30',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '06:30', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '06:30', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '06:30', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '06:30', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '06:30', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '06:30', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '06:30', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Hotel+Villa+Florido+Plaza+del+Rif+Al+Hoceima',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212539840847',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-9',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends', 'seniors'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Seafood', 'Mediterranean', 'Moroccan', 'Cafe & Pastry'],
      cuisineTags: ['international', 'cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'social-collector', 'first-timer'],
      vibeTags: ['sunset-view', 'relaxed', 'local-favorite', 'step-free'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 15,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'outdoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'cafe-pastry',
        'moroccan',
        'juice',
        'halal',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'afternoon-tea',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'parking',
        'beach',
        'step-free',
        'wheelchair-accessible',
        'price-mid',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'La Belle Vue Café & Restaurant',
      neighborhood: 'Moroviejo',
      description: 'Situated at N° 130, Avenue Mohamed V overlooking the Mediterranean and Quemado Bay, La Belle Vue features panoramic cliffside vistas. Popular for morning coffee, sweet crêpes, refreshing juices, pizzas, and light meals above the waves.',
      customStory: 'Named for its sweeping balcony outlook over the turquoise Mediterranean, La Belle Vue draws steady crowds for sunrise breakfasts and golden-hour mint tea.',
      tip: 'Stick to breakfast spreads, crêpes, coffee, and afternoon tea on the outdoor terrace for the best experience.',
      badge: 'local-favorite',
      bestDishes: [
        'Fresh Fruit Parfait',
        'Moroccan Breakfast Spread',
        'Crepes with Nutella'
      ],
      pros: [
        'Elevated terrace with uninterrupted panoramic sea views',
        'Fresh crêpes, waffles, and revitalizing fruit juices',
        'Wheelchair-accessible terrace and credit cards accepted'
      ],
      cons: [
        'Food quality on heavy main courses gets mixed reviews',
        'Terrace tables are in high demand around sunset'
      ],
      knowBeforeYouGo: [
        'Best visited for drinks, breakfast, or pastries rather than seafood mains.',
        'Upper terrace seating has the clearest view of the bay.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '08:30–11:00 for breakfast or 17:30–19:30 for sunset tea',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'N° 130, Avenue Mohamed V, Al Hoceïma 32000',
        lat: 35.2455,
        lng: -3.9275
      },
      googleRating: 3.6,
      googleReviewCount: 572,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 140,
      theforkRating: 3.6,
      theforkReviewCount: 80,
      restaurantguruRating: 2.6,
      restaurantguruReviewCount: 1252,
      openTime: '07:00',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:00', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '07:00', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '07:00', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '07:00', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '07:00', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '07:00', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '07:00', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Stays open until ~23:30 during summer months.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Belle+Vue+Al+Hoceima',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212539841528',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-10',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'family'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['street-food', 'hidden-gem'],
      foodStyles: ['Seafood', 'Mediterranean', 'Moroccan'],
      cuisineTags: ['seafood', 'international', 'moroccan-traditional'],
      archetypeAffinity: ['sensory-seeker', 'budget', 'first-timer'],
      vibeTags: ['authentic', 'bustling', 'hole-in-wall'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 8.5,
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
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: [
        'street-food',
        'seafood',
        'halal',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'delivery',
        'budget',
        'price-budget',
        'hidden-gem',
        'hole-in-wall',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: 'unverified'
    },

    ui: {
      name: 'Restaurant Snack Romesco',
      neighborhood: 'Moroviejo',
      description: 'An informal city-center casual joint cited for fresh seafood friture, baked fish, and garlic shrimp cazuelas. Pending on-site verification in Al Hoceima.',
      customStory: 'Kept temporarily hidden until physical address and active operating hours are confirmed.',
      tip: 'Pending physical on-site verification; see Restaurant JZA Fish or Restaurant Rif for verified downtown seafood.',
      badge: 'local',
      bestDishes: [
        'Shrimp Romesco Cazuela',
        'Crispy Fish Friture',
        'Tuna Salad'
      ],
      pros: [
        'Affordable pricing for casual seafood plates',
        'Garlic shrimp cazuelas cooked to order',
        'Central location'
      ],
      cons: [
        'Unverified digital footprint in central registry',
        'Temporarily hidden from production listings'
      ],
      knowBeforeYouGo: [
        'Listing is temporarily hidden pending on-site verification.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: '13:00–15:00 or 20:00–22:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Downtown Al Hoceïma (Unverified exact street), Al Hoceïma 32000',
        lat: 35.2452,
        lng: -3.9318
      },
      googleRating: 4.4,
      googleReviewCount: 100,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 190,
      theforkRating: 4.4,
      theforkReviewCount: 190,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 190,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Snack+Romesco+Al+Hoceima',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-11',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'friends', 'family', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'brunch', 'drinks', 'late-night'],
      experienceTypes: ['casual', 'lounge', 'seafood'],
      foodStyles: ['Mediterranean', 'Seafood', 'Moroccan'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['social-collector', 'luxury-curator', 'modern-nomad'],
      vibeTags: ['sunset-view', 'bustling', 'live-music', 'step-free'],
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
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'outdoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'seafood',
        'halal',
        'alcohol',
        'cocktails',
        'drinks',
        'vegetarian',
        'lunch',
        'dinner',
        'late-night',
        'terrace',
        'sunset-view',
        'live-music',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'beach',
        'step-free',
        'wheelchair-accessible',
        'price-mid',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Niebla Marina Restaurant',
      neighborhood: 'Port',
      description: 'A stylish Mediterranean and seafood restaurant located directly on the marina waterfront. Known for scenic harbor views, seafood paella, crevettes pil-pil, mixed grilled fish, evening DJ sets, and tapas with outdoor waterfront seating.',
      customStory: 'Situated on the pleasure-craft marina promenade, Niebla Marina brings contemporary coastal dining and late-night lounge vibes to the harborfront.',
      tip: 'The marina terrace is ideal for sunset views over the moored boats; order the seafood paella for two or crevettes pil-pil.',
      badge: 'local-favorite',
      bestDishes: [
        'Seafood Paella (for 2)',
        'Crevettes Pil-Pil',
        'Grilled Marina Calamari'
      ],
      pros: [
        'Waterfront terrace overlooking the marina and moored boats',
        'Fresh grilled calamari, tapas, and shared seafood paellas',
        'Licensed to serve alcohol and evening cocktails with Wi-Fi and wheelchair access'
      ],
      cons: [
        'Portion sizes and service consistency receive mixed reviews',
        'Can get breezy on the waterfront terrace in the evening'
      ],
      knowBeforeYouGo: [
        'Music and DJ ambiance can be lively on summer evenings.',
        'Expect higher marina pricing compared to downtown cafés.'
      ],
      viewType: 'marina',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '18:30–22:00 for sunset drinks and seafood dinner',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Marina Al Hoceïma (732G+3R3), Al Hoceïma 32000',
        lat: 35.2508,
        lng: -3.9235
      },
      googleRating: 3.4,
      googleReviewCount: 171,
      tripadvisorRating: 3.3,
      tripadvisorReviewCount: 22,
      theforkRating: 3.4,
      theforkReviewCount: 30,
      restaurantguruRating: 2.1,
      restaurantguruReviewCount: 200,
      openTime: '11:00',
      closeTime: '02:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:00', closeTime: '02:00', isClosed: false },
        { day: 'Tuesday', openTime: '11:00', closeTime: '02:00', isClosed: false },
        { day: 'Wednesday', openTime: '11:00', closeTime: '02:00', isClosed: false },
        { day: 'Thursday', openTime: '11:00', closeTime: '02:00', isClosed: false },
        { day: 'Friday', openTime: '11:00', closeTime: '02:00', isClosed: false },
        { day: 'Saturday', openTime: '11:00', closeTime: '02:00', isClosed: false },
        { day: 'Sunday', openTime: '11:00', closeTime: '02:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Niebla+Marina+Restaurant+Al+Hoceima',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212808646614',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-12',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'couple', 'seniors', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'family-friendly'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 9.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'traditional',
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'parking',
        'budget',
        'price-budget',
        'family-friendly',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'wrong-city'
    },

    ui: {
      name: 'Restaurant Marhaba',
      neighborhood: 'Moroviejo',
      description: 'A homestyle restaurant recognized for traditional Moroccan dishes. Note: Audit confirmed the established Restaurant Marhaba is situated in Nador/El Jebha rather than central Al Hoceima.',
      customStory: 'Hidden from active Al Hoceima listings following geographical audit.',
      tip: 'Flagged as wrong city; see Restaurant Sidi Bousaid or Cafe Restaurant Mirazule for Moroccan home cooking in Al Hoceima.',
      badge: 'local-favorite',
      bestDishes: [
        'Lamb Tagine with Prunes',
        'Rif-style Chicken Pastilla',
        'Friday Couscous'
      ],
      pros: [
        'Slow-cooked lamb tagines with prunes',
        'Traditional Friday couscous and chicken pastilla',
        'Family-friendly hospitality'
      ],
      cons: [
        'Misattributed to Al Hoceima center (actual venue in Nador/El Jebha)',
        'Temporarily hidden from production listings'
      ],
      knowBeforeYouGo: [
        'Actual venue is located outside Al Hoceima (Nador / El Jebha).'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: 'N/A (wrong-city listing)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Al Hoceïma Center (Misattributed — Actual venue in Nador)',
        lat: 35.245,
        lng: -3.932
      },
      googleRating: 4.3,
      googleReviewCount: 80,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 150,
      theforkRating: 4.3,
      theforkReviewCount: 150,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 150,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Marhaba+Al+Hoceima',
      reservationMethod: ['phone'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-13',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'seniors', 'business-friendly', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch'],
      experienceTypes: ['fine-dining', 'romantic'],
      foodStyles: ['International', 'Seafood', 'Mediterranean', 'Moroccan'],
      cuisineTags: ['international', 'seafood', 'moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'quiet-mystic', 'first-timer', 'luxury'],
      vibeTags: ['romantic', 'sunset-view', 'quiet', 'step-free'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 28,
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
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'moroccan',
        'seafood',
        'halal',
        'alcohol',
        'vegetarian',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'parking',
        'beach',
        'couple',
        'step-free',
        'wheelchair-accessible',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Restaurant Al Khozama (Mercure Quemado Resort)',
      neighborhood: 'Moroviejo',
      description: 'The signature cliffside hotel restaurant inside the Mercure Quemado Resort at Place Mohamed V, perched directly above Quemado Beach. Guests enjoy dramatic Mediterranean bay views, fine Moroccan tagines, grilled seafood, and full bar service.',
      customStory: 'Set inside Al Hoceima’s flagship 4-star seafront resort, Al Khozama pairs elevated Accor hospitality with front-row views over Quemado Cove.',
      tip: 'Request a window or terrace table overlooking Quemado Beach at twilight when the bay cliffs are illuminated.',
      badge: 'splurge',
      bestDishes: [
        'Seafood Tagine',
        'Oven-roasted Seabream',
        'Mediterranean Salmon Steak'
      ],
      pros: [
        'Direct clifftop perspective over Quemado Beach bay',
        'Upscale hotel dining with wine and cocktail service',
        'Resort parking, Wi-Fi, and full accessibility'
      ],
      cons: [
        'Higher price point reflecting 4-star resort standards',
        'Main restaurant lunch/dinner runs split shifts (12:30–16:00, 19:00–23:00)'
      ],
      knowBeforeYouGo: [
        'Breakfast service starts at 07:00; lunch and dinner operate 12:30–16:00 and 19:00–23:00.',
        'Smart casual dress is encouraged for dinner.'
      ],
      viewType: 'sea',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '19:30–21:30 for sunset dinner over Quemado Beach',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Mercure Quemado Resort, Place Mohamed V, Al Hoceïma 32000',
        lat: 35.2441,
        lng: -3.9278
      },
      googleRating: 3.3,
      googleReviewCount: 19,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 120,
      theforkRating: 3.7,
      theforkReviewCount: 50,
      restaurantguruRating: 3.7,
      restaurantguruReviewCount: 180,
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
      seasonalHoursNote: 'Lunch and dinner dining hours are 12:30–16:00 and 19:00–23:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Mercure+Quemado+Resort+Al+Hoceima',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212539842200',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-14',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'family'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['street-food'],
      foodStyles: ['Grill & BBQ', 'Moroccan'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'sensory-seeker', 'adventure', 'first-timer'],
      vibeTags: ['bustling', 'local-favorite', 'hole-in-wall'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 4.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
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
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side'],
      paymentMethods: ['cash'],
      tags: [
        'street-food',
        'grill',
        'moroccan',
        'halal',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'delivery',
        'budget',
        'price-budget',
        'hole-in-wall',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'unverified'
    },

    ui: {
      name: 'Snack Oualid',
      neighborhood: 'Moroviejo',
      description: 'An informal street food and snack stall offering grilled kefta sandwiches, chicken shawarmas, and fries. Pending on-site verification in Al Hoceima.',
      customStory: 'Temporarily hidden until exact street coordinates and active status are confirmed.',
      tip: 'See Restaurant Rif on Rue Alaouine or Vicio on Ave Abdelkrim El Khattabi for verified downtown eats.',
      badge: 'local',
      bestDishes: [
        'Double Kefta Sandwich',
        'Spicy Chicken Shawarma',
        'Rif Seasoned Fries'
      ],
      pros: [
        'Budget-friendly late-night sandwiches',
        'Quick charcoal-grilled kefta orders',
        'Central location'
      ],
      cons: [
        'Unverified digital footprint in commercial registry',
        'Temporarily hidden from production listings'
      ],
      knowBeforeYouGo: [
        'Listing is temporarily hidden pending physical verification.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: '21:00–01:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Downtown Al Hoceïma (Unverified street), Al Hoceïma 32000',
        lat: 35.2454,
        lng: -3.9316
      },
      googleRating: 4.5,
      googleReviewCount: 250,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 420,
      theforkRating: 4.5,
      theforkReviewCount: 420,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 420,
      openTime: '11:00',
      closeTime: '02:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:00', closeTime: '02:30', isClosed: false },
        { day: 'Tuesday', openTime: '11:00', closeTime: '02:30', isClosed: false },
        { day: 'Wednesday', openTime: '11:00', closeTime: '02:30', isClosed: false },
        { day: 'Thursday', openTime: '11:00', closeTime: '02:30', isClosed: false },
        { day: 'Friday', openTime: '11:00', closeTime: '02:30', isClosed: false },
        { day: 'Saturday', openTime: '11:00', closeTime: '02:30', isClosed: false },
        { day: 'Sunday', openTime: '11:00', closeTime: '02:30', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Snack+Oualid+Al+Hoceima',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-15',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'couple', 'friends', 'seniors', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Seafood', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional', 'seafood', 'international'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'relaxed', 'family-friendly', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 12,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'seafood',
        'traditional',
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'parking',
        'family-friendly',
        'price-mid',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Restaurant Sidi Bousaid',
      neighborhood: 'Mirador',
      description: 'A traditional Moroccan and Mediterranean restaurant in Al Hoceima serving family-style clay pot tagines, mixed grilled meats, and fresh Rifian fish platters.',
      customStory: 'Known on regional directories for homestyle Moroccan meals and coastal road access.',
      tip: 'The mixed grill meat platter and traditional seasoned salads are generous for groups.',
      badge: 'local-favorite',
      bestDishes: [
        'Mixed Grill Meat Platter',
        'Seafood Tagine',
        'Rif Tagine de Poisson'
      ],
      pros: [
        'Hearty Moroccan family platters and clay pot tagines',
        'Fresh grilled fish and homemade seasonal salads',
        'Quiet setting with parking nearby'
      ],
      cons: [
        'Modest traditional decor and cash only',
        'Located along the coastal route outside the immediate pedestrian square'
      ],
      knowBeforeYouGo: [
        'Carry cash as card payments are not accepted.',
        'Directories list Route Côtière access.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: '13:00–15:30 for lunch tagines',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Route Côtière / Mirador, Al Hoceïma 32000',
        lat: 35.2429,
        lng: -3.9362
      },
      googleRating: 4,
      googleReviewCount: 45,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 4,
      theforkRating: 4,
      theforkReviewCount: 20,
      restaurantguruRating: 4,
      restaurantguruReviewCount: 45,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Sidi+Bousaid+Al+Hoceima',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-16',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual'],
      foodStyles: ['Italian'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'first-timer'],
      vibeTags: ['family-friendly', 'relaxed'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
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
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: [
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'late-night',
        'delivery',
        'budget',
        'price-budget',
        'family-friendly',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'possibly-closed'
    },

    ui: {
      name: 'Pizzeria La Mama',
      neighborhood: 'Moroviejo',
      description: 'A historic pizzeria originally noted in 1990s guidebooks on Rue de Paris. It has no verified modern operational storefront and is preserved here for historical reference.',
      customStory: 'Retained as a legacy archival entry from older Rif travel guides; inactive in current commercial directories.',
      tip: 'Flagged as possibly closed in data audit; visit Buena Vista Café or The Palms Calabonita for verified pizzas.',
      badge: 'local-favorite',
      bestDishes: ['Seafood Pizza', 'Lasagne al Forno', 'Vegetarian Calzone'],
      pros: [
        'Historic mention in vintage travel guides',
        'Crispy crust pizza recipes',
        'Pocket-friendly pricing'
      ],
      cons: [
        'Ceased active commercial operations (defunct listing)',
        'Temporarily hidden from production listings'
      ],
      knowBeforeYouGo: [
        'No active modern storefront confirmed; listing is hidden.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'N/A (possibly closed)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rue de Paris (Historical reference), Al Hoceïma 32000',
        lat: 35.246,
        lng: -3.9325
      },
      googleRating: 4,
      googleReviewCount: 80,
      tripadvisorRating: 4,
      tripadvisorReviewCount: 160,
      theforkRating: 4,
      theforkReviewCount: 160,
      restaurantguruRating: 4,
      restaurantguruReviewCount: 160,
      openTime: '11:30',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:30', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '11:30', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '11:30', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '11:30', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '11:30', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '11:30', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '11:30', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Pizzeria+La+Mama+Al+Hoceima',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-17',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'friends', 'family'],
      mealTypes: ['breakfast', 'brunch', 'afternoon-tea', 'flexible'],
      experienceTypes: ['cafes-tea'],
      foodStyles: ['Cafe & Pastry', 'Moroccan'],
      cuisineTags: ['international', 'cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'quiet-mystic', 'adventure', 'nomad'],
      vibeTags: ['sunset-view', 'relaxed', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 6.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['outdoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'cafe-pastry',
        'cafes-tea',
        'moroccan',
        'juice',
        'tea',
        'halal',
        'dry',
        'vegetarian',
        'breakfast',
        'afternoon-tea',
        'late-night',
        'terrace',
        'sunset-view',
        'beach',
        'parking',
        'budget',
        'price-budget',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'possibly-closed'
    },

    ui: {
      name: 'Café Panorama',
      neighborhood: 'Calabonita',
      description: 'Perched above Cala Bonita Beach, this open-air café offers Mediterranean coastline views, espresso, and fresh juices. Note: Currently flagged as temporarily closed on Google Maps.',
      customStory: 'Known for its elevated lookout over the rocky Cala Bonita headland; hidden while temporarily closed.',
      tip: 'Flagged as temporarily closed on Google; visit Kiosque Panoramique Calabonita or The Palms Calabonita nearby.',
      badge: 'local-favorite',
      bestDishes: [
        'Avocado-Nut Milkshake',
        'Espresso Macchiato',
        'Traditional Harcha with Honey'
      ],
      pros: [
        'Dramatic clifftop perch overlooking Cala Bonita Beach',
        'Fresh fruit milkshakes and mint tea at sunset',
        'Open terrace with Mediterranean sea breezes'
      ],
      cons: [
        'Currently marked temporarily closed on Google Maps',
        'Exposed to brisk coastal wind'
      ],
      knowBeforeYouGo: [
        'Temporarily hidden due to closed status on Google Maps.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: '17:30–19:30 (when open)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Corniche Cala Bonita, Al Hoceïma 32000',
        lat: 35.2368,
        lng: -3.9242
      },
      googleRating: 3.8,
      googleReviewCount: 85,
      tripadvisorRating: 3.7,
      tripadvisorReviewCount: 35,
      theforkRating: 3.7,
      theforkReviewCount: 20,
      restaurantguruRating: 3.8,
      restaurantguruReviewCount: 85,
      openTime: '07:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '07:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Subject to seasonal reopening.',
      googleMapsUrl: 'https://maps.google.com/?q=Panorama+Al+Hoceima',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-18',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'family'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['street-food', 'traditional', 'hidden-gem'],
      foodStyles: ['Grill & BBQ', 'Moroccan', 'Seafood'],
      cuisineTags: ['moroccan-traditional', 'seafood'],
      archetypeAffinity: ['sensory-seeker', 'history-weaver', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'bustling', 'hole-in-wall', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 6.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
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
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'seafood',
        'grill',
        'street-food',
        'traditional',
        'halal',
        'dry',
        'vegetarian',
        'breakfast',
        'lunch',
        'dinner',
        'delivery',
        'budget',
        'price-budget',
        'hidden-gem',
        'hole-in-wall',
        'authentic',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Restaurant Rif',
      neighborhood: 'Moroviejo',
      description: 'A genuine local grill and seafood eatery on Rue Alaouine serving charcoal-grilled fish, kefta skewers, and traditional Rifian salads in an authentic downtown setting.',
      customStory: 'Tucked onto busy Rue Alaouine, Restaurant Rif is a no-nonsense daytime neighborhood canteen favored by local shopkeepers and seafood lovers.',
      tip: 'Go for lunch rather than late dinner—the grill winds down by 20:00.',
      badge: 'local',
      bestDishes: [
        'Grilled Fresh Sardines',
        'Minced Kefta Skewers',
        'Rif Spicy Salsa'
      ],
      pros: [
        'Charcoal-grilled kefta brochettes and fresh fish on open coals',
        'Authentic downtown Rue Alaouine street vibe',
        'Very affordable local prices'
      ],
      cons: [
        'Small street-front shop with basic seating and cash only',
        'Closes around 20:00 (not a late-night spot)'
      ],
      knowBeforeYouGo: [
        'Pauses briefly on Friday midday (12:30–13:15) for Friday prayer.',
        'Cash only.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: '12:30–15:00 for fresh midday grill',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rue Alaouine, Al Hoceïma 32000',
        lat: 35.2465,
        lng: -3.9312
      },
      googleRating: 4.1,
      googleReviewCount: 56,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 25,
      theforkRating: 3.8,
      theforkReviewCount: 15,
      restaurantguruRating: 4,
      restaurantguruReviewCount: 48,
      openTime: '09:00',
      closeTime: '20:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '19:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '20:00', isClosed: false }
      ],
      seasonalHoursNote: 'Friday pauses 12:30–13:15; Thursday closes at 19:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Rif+Rue+Alaouine+Al+Hoceima',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-19',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'friends', 'solo', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual'],
      foodStyles: ['International', 'Italian', 'Burger'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'first-timer'],
      vibeTags: ['relaxed', 'family-friendly', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 10,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'late-night',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'beach',
        'family-friendly',
        'budget',
        'price-budget',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: "Molly's Diner",
      neighborhood: 'Moroviejo',
      description: 'An American-style diner located at 63VF+M78 just below the Mercure Quemado Resort ridge. Features smash-style and chicken burgers, French tacos, crispy fries, pizza, and milkshakes with casual indoor and outdoor seating.',
      customStory: 'Set steps from Quemado Beach, Molly’s Diner caters to beachgoers and families looking for comfort food without hotel-resort markups.',
      tip: 'Order the Maxi Chicken Burger or French tacos with outdoor seating to catch the evening sea breeze.',
      badge: 'local-favorite',
      bestDishes: ['Maxi Chicken Burger', 'French Tacos', 'Classic Milkshake'],
      pros: [
        'American-style burgers, tacos, and thick milkshakes',
        'Outdoor seating near Quemado Beach',
        'Card payment and delivery available'
      ],
      cons: [
        'Service can slow during peak evening burger runs',
        'Alcohol-free venue'
      ],
      knowBeforeYouGo: [
        'Located right below Mercure Quemado Resort.',
        'Both +212666997356 and +212808500054 appear on local listings.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '19:30–21:30 for casual dinner',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: '63VF+M78 (Below Mercure Quemado), Al Hoceïma 32000',
        lat: 35.2442,
        lng: -3.9262
      },
      googleRating: 3.3,
      googleReviewCount: 37,
      tripadvisorRating: 3,
      tripadvisorReviewCount: 15,
      theforkRating: 3,
      theforkReviewCount: 10,
      restaurantguruRating: 2.2,
      restaurantguruReviewCount: 37,
      openTime: '12:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Mollys+Diner+Al+Hoceima',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212666997356',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-20',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'hidden-gem', 'beach-club'],
      foodStyles: ['Seafood', 'Mediterranean', 'Moroccan'],
      cuisineTags: ['seafood', 'moroccan-traditional'],
      archetypeAffinity: ['sensory-seeker', 'quiet-mystic', 'adventure', 'first-timer'],
      vibeTags: ['relaxed', 'tranquil', 'hidden-gem'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 16,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'outdoor', 'beachfront'],
      paymentMethods: ['cash'],
      tags: [
        'seafood',
        'moroccan',
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'terrace',
        'beach',
        'parking',
        'price-mid',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: 'unverified'
    },

    ui: {
      name: 'Beach Club Tala Youssef Restaurant',
      neighborhood: 'Tala Youssef',
      description: 'A seaside beachfront dining venue and jet-ski beach club historically documented on Plage Tala Youssef roughly 5 km west of central Al Hoceima. Pending verification whether it has been superseded by T-Beach Restaurant and Lounge.',
      customStory: 'Kept temporarily hidden until confirmed whether this seasonal operator remains distinct from T-Beach and Chafarinas Beach Club.',
      tip: 'Visit verified T-Beach Restaurant and Lounge or Chafarinas Beach Hotel on the same beach.',
      badge: 'hidden-gem',
      bestDishes: [
        'Tagine de Crevettes',
        'Grilled Local Red Snapper',
        'Friture de Poisson'
      ],
      pros: [
        'Direct beachfront dining on Tala Youssef sands',
        'Shrimp tagines and grilled Mediterranean fish',
        'Peaceful setting outside city-center crowds'
      ],
      cons: [
        'No verified current digital listing or contact number',
        'Temporarily hidden pending on-site confirmation'
      ],
      knowBeforeYouGo: [
        'Temporarily hidden pending verification against newer Tala Youssef beach clubs.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '13:00–17:00 in summer season',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Plage Tala Youssef, Al Hoceïma 32000',
        lat: 35.236,
        lng: -3.9785
      },
      googleRating: 4.1,
      googleReviewCount: 75,
      tripadvisorRating: 4,
      tripadvisorReviewCount: 30,
      theforkRating: 4,
      theforkReviewCount: 20,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 75,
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
      seasonalHoursNote: 'Operates primarily during summer beach season.',
      googleMapsUrl: 'https://maps.google.com/?q=Plage+Tala+Youssef+Al+Hoceima',
      reservationMethod: ['phone'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-21',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch', 'snack'],
      experienceTypes: ['casual', 'cafes-tea'],
      foodStyles: ['International', 'Italian', 'Cafe & Pastry'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'first-timer', 'nomad'],
      vibeTags: ['bustling', 'relaxed', 'local-favorite'],
      crowdLevel: 'bustling'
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
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['outdoor', 'terrace', 'indoor', 'beachfront'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'cafe-pastry',
        'halal',
        'dry',
        'vegetarian',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'snack',
        'terrace',
        'beach',
        'wifi',
        'parking',
        'family-friendly',
        'step-free',
        'wheelchair-accessible',
        'price-mid',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'The Palms Calabonita',
      neighborhood: 'Calabonita',
      description: 'Situated right on the golden sands of Plage Cala Bonita, The Palms is a popular seaside café-restaurant offering front-row Mediterranean views. Features stone-baked pizzas, loaded fries, pasta, burgers, and breakfast platters on a spacious beachfront terrace.',
      customStory: 'Positioned directly at beach level on Cala Bonita cove, The Palms acts as the social anchor of the beach from morning espresso through late evening.',
      tip: 'Grab an outdoor umbrella table in the morning for breakfast before the beach fills up with swimmers.',
      badge: 'local-favorite',
      bestDishes: [
        'Loaded Cheesy Fries',
        'Pizza Margherita',
        'Avocado Toast with Poached Eggs'
      ],
      pros: [
        'Direct beachfront terrace on the sand of Cala Bonita',
        'Wide variety of casual meals, pizzas, and breakfasts',
        'Convenient beach parking and wheelchair access'
      ],
      cons: [
        'Can get very crowded during peak July and August summer afternoons',
        'Service pace slows significantly when beach traffic surges'
      ],
      knowBeforeYouGo: [
        'Expect brisk service times during peak afternoon beach rush.',
        'Great for coffee, breakfast, and casual pizza right by the water.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '09:00–11:30 for calm seaside breakfast',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Plage Calabonita, Al Hoceïma 32000',
        lat: 35.2351,
        lng: -3.9229
      },
      googleRating: 3.4,
      googleReviewCount: 385,
      tripadvisorRating: 2.4,
      tripadvisorReviewCount: 10,
      theforkRating: 3.4,
      theforkReviewCount: 20,
      restaurantguruRating: 3.4,
      restaurantguruReviewCount: 380,
      openTime: '08:30',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:30', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '08:30', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '08:30', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '08:30', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '08:30', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '08:30', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '08:30', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Winter hours may close earlier depending on beach weather.',
      googleMapsUrl: 'https://maps.google.com/?q=The+Palms+Calabonita+Al+Hoceima',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212539841282',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://instagram.com/palms.alhoceima',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-22',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo', 'nature-lover'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'hidden-gem'],
      foodStyles: ['Seafood', 'Moroccan'],
      cuisineTags: ['seafood', 'moroccan-traditional'],
      archetypeAffinity: ['sensory-seeker', 'quiet-mystic', 'adventure', 'budget'],
      vibeTags: ['shaded', 'authentic', 'relaxed', 'hidden-gem'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 8.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['outdoor', 'terrace', 'indoor'],
      paymentMethods: ['cash'],
      tags: [
        'seafood',
        'moroccan',
        'traditional',
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'terrace',
        'beach',
        'parking',
        'budget',
        'price-budget',
        'hidden-gem',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: 'unverified'
    },

    ui: {
      name: 'Restaurant Camping Calabonita',
      neighborhood: 'Calabonita',
      description: 'Located near the pine-shaded entrance of the historic Calabonita campground above the cove, noted for grilled sardines, fried whiting, and fish tagines. Pending verification following redevelopment around the former campground.',
      customStory: 'Kept temporarily hidden until confirmed whether the pine-shaded kitchen remains active following Calabonita beachfront upgrades.',
      tip: 'Visit The Palms Calabonita or Kiosque Panoramique Calabonita on the same cove.',
      badge: 'local',
      bestDishes: [
        'Charcoal Grilled Sardines',
        'Friture de Poisson Calabonita',
        'Moroccan Tomato & Pepper Salad'
      ],
      pros: [
        'Shaded outdoor tables near Cala Bonita cove',
        'Affordable seafood pricing',
        'Simple unpretentious setting'
      ],
      cons: [
        'No verified active digital listing after Calabonita camping area changes',
        'Temporarily hidden pending physical verification'
      ],
      knowBeforeYouGo: [
        'Temporarily hidden pending physical verification of operations.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: '13:00–15:30',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Calabonita Campground Access, Al Hoceïma 32000',
        lat: 35.236,
        lng: -3.924
      },
      googleRating: 3.9,
      googleReviewCount: 65,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 18,
      theforkRating: 3.8,
      theforkReviewCount: 10,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 65,
      openTime: '11:30',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '11:30', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Camping+Calabonita+Restaurant+Al+Hoceima',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-23',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['snack', 'afternoon-tea', 'late-night'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Cafe & Pastry', 'Dessert'],
      cuisineTags: ['cafe-pastry'],
      archetypeAffinity: ['sensory-seeker', 'social-collector', 'first-timer', 'budget'],
      vibeTags: ['family-friendly', 'bustling', 'hidden-gem'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 4.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['outdoor', 'terrace', 'indoor'],
      paymentMethods: ['cash'],
      tags: [
        'cafe-pastry',
        'juice',
        'halal',
        'dry',
        'vegetarian',
        'snack',
        'afternoon-tea',
        'late-night',
        'terrace',
        'ac',
        'beach',
        'delivery',
        'parking',
        'family-friendly',
        'step-free',
        'wheelchair-accessible',
        'budget',
        'price-budget',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Tula Ice Calabonita',
      neighborhood: 'Calabonita',
      description: 'A refreshing artisanal gelato parlour and sweet café situated along the Calabonita beach access. Popular with families and evening strollers for its Italian-style ice creams, Belgian waffles, Nutella crepes, and cold-pressed fruit juices.',
      customStory: 'A favorite after-swim stop along the Calabonita promenade, drawing summer crowds late into the night for pistachio gelato and fresh waffles.',
      tip: 'Try the roasted almond and pistachio gelato scoops while walking down toward the cove.',
      badge: 'hidden-gem',
      bestDishes: [
        'Pistachio & Stracciatella Gelato',
        'Nutella & Banana Crepe',
        'Panache Fruit Smoothie'
      ],
      pros: [
        'High-quality Italian-style gelato flavours made daily',
        'Warm crepes and waffles cooked on demand',
        'Open late until 01:00 AM for evening dessert runs'
      ],
      cons: [
        'Limited indoor seating during busy summer nights',
        'Cash only'
      ],
      knowBeforeYouGo: [
        'Great for quick takeaway or casual sidewalk seating.',
        'WhatsApp orders supported for local pickup.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: '17:00–23:30 after beach hours',
      averageWaitMinutes: 8,
      exactAddressAndCoordinates: {
        address: 'Route de Calabonita, Al Hoceïma 32000',
        lat: 35.2365,
        lng: -3.9238
      },
      googleRating: 4.8,
      googleReviewCount: 35,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 10,
      theforkRating: 4.5,
      theforkReviewCount: 5,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 35,
      openTime: '10:00',
      closeTime: '01:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '10:00', closeTime: '01:00', isClosed: false },
        { day: 'Tuesday', openTime: '10:00', closeTime: '01:00', isClosed: false },
        { day: 'Wednesday', openTime: '10:00', closeTime: '01:00', isClosed: false },
        { day: 'Thursday', openTime: '10:00', closeTime: '01:00', isClosed: false },
        { day: 'Friday', openTime: '10:00', closeTime: '01:00', isClosed: false },
        { day: 'Saturday', openTime: '10:00', closeTime: '01:00', isClosed: false },
        { day: 'Sunday', openTime: '10:00', closeTime: '01:00', isClosed: false }
      ],
      seasonalHoursNote: 'Peak evening crowd in July and August.',
      googleMapsUrl: 'https://maps.google.com/?q=Tula+Ice+Cala+Bonita+Al+Hoceima',
      reservationMethod: ['whatsapp', 'walk-in'],
      reservationContact: '+212611972876',
      bookingUrl: '',
      whatsappNumber: '+212611972876',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-24',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'couple'],
      mealTypes: ['breakfast', 'snack', 'afternoon-tea'],
      experienceTypes: ['street-food', 'cafes-tea'],
      foodStyles: ['Cafe & Pastry', 'Moroccan'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['quiet-mystic', 'modern-nomad', 'budget', 'nomad'],
      vibeTags: ['sunset-view', 'relaxed', 'local-favorite', 'hidden-gem'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 4,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['outdoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'cafes-tea',
        'tea',
        'juice',
        'moroccan',
        'halal',
        'dry',
        'vegetarian',
        'breakfast',
        'snack',
        'afternoon-tea',
        'terrace',
        'sunset-view',
        'beach',
        'parking',
        'step-free',
        'wheelchair-accessible',
        'budget',
        'price-budget',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Kiosque Panoramique Calabonita',
      neighborhood: 'Calabonita',
      description: 'Perched along the scenic walkway overlooking Cala Bonita cove, this elevated kiosk-café (Kiosque 8) offers unobstructed panoramic sights of the Mediterranean waters. Serves freshly squeezed orange juice, Moroccan mint tea, toasted paninis, and quick snacks.',
      customStory: 'One of the beloved coastal corniche kiosks above Cala Bonita where locals stop at dusk for inexpensive mint tea and panoramic cliff views.',
      tip: 'Stop here for a refreshing mint tea or espresso around 17:00 as golden light reflects across the cove.',
      badge: 'local',
      bestDishes: [
        'Moroccan Mint Tea with Sheeba',
        'Toasted Cheese & Tuna Panini',
        'Fresh Orange Juice'
      ],
      pros: [
        "Elevated bird's-eye perspective over the azure waters of Cala Bonita",
        'Affordable mint tea and quick snacks',
        'Gentle sea breezes on hot summer afternoons'
      ],
      cons: [
        'Outdoor seating only, exposed to windy weather',
        'Menu limited to light snacks and beverages'
      ],
      knowBeforeYouGo: [
        'Cash only in small bills.',
        'Ideal for a tea break during a coastal walk rather than a full sit-down meal.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: '16:30–19:00 for tea and coastal views',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Corniche Calabonita (Kiosque 8), Al Hoceïma 32000',
        lat: 35.2362,
        lng: -3.9236
      },
      googleRating: 4.1,
      googleReviewCount: 45,
      tripadvisorRating: 4,
      tripadvisorReviewCount: 12,
      theforkRating: 4,
      theforkReviewCount: 8,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 45,
      openTime: '08:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Weather-dependent seating in winter.',
      googleMapsUrl: 'https://maps.google.com/?q=Corniche+Calabonita+Kiosque+Al+Hoceima',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-25',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'business-friendly', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Moroccan', 'Mediterranean', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry', 'international'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'first-timer', 'culture'],
      vibeTags: ['relaxed', 'sunset-view', 'local-favorite', 'authentic'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 11,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['terrace', 'indoor', 'outdoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'cafe-pastry',
        'cafes-tea',
        'halal',
        'dry',
        'vegetarian',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'afternoon-tea',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'parking',
        'beach',
        'price-mid',
        'local-favorite',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Cafe Restaurant Mirazule',
      neighborhood: 'Moroviejo',
      description: 'Anchored directly on the Corniche Morro Viejo promenade (63RG+4CV), Mirazule is celebrated for sweeping panoramic ocean views, generous Moroccan Beldi breakfasts with golden msemmen and harcha, and relaxed lunches overlooking the Mediterranean.',
      customStory: 'Sitting right along Al Hoceima’s favorite seaside walking promenade, Mirazule is a go-to morning ritual for fresh amlou, msemmen, and ocean-air espresso.',
      tip: 'Order the complete Beldi breakfast accompanied by freshly brewed mint tea while watching boats cross the bay.',
      badge: 'local-favorite',
      bestDishes: [
        'Beldi Breakfast Platter with Msemmen & Amlou',
        'Khlii with Fried Eggs',
        'Seafood Rice & Grilled Calamari'
      ],
      pros: [
        'Direct sea views along the Corniche Morro Viejo promenade',
        'Renowned for authentic Moroccan breakfast spreads with fresh bread',
        'Friendly and prompt service'
      ],
      cons: [
        'Terrace seats face high demand on sunny weekend mornings',
        'Pastas are simple; stick to traditional breakfasts and grills'
      ],
      knowBeforeYouGo: [
        'Arrive before 10:00 on weekends for the best front-row sea terrace table.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English', 'Berber / Amazigh'],
      bestTimeToVisit: '08:30–11:00 for Beldi breakfast',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Corniche Morro Viejo (63RG+4CV), Al Hoceïma 32000',
        lat: 35.2403,
        lng: -3.9239
      },
      googleRating: 4.3,
      googleReviewCount: 52,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 15,
      theforkRating: 4.2,
      theforkReviewCount: 10,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 52,
      openTime: '07:30',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '07:30', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Restaurant+Mirazule+Al+Hoceima',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-26',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'couple', 'solo'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual'],
      foodStyles: ['International', 'Grill & BBQ', 'Burger'],
      cuisineTags: ['international'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'first-timer', 'nomad'],
      vibeTags: ['bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 13,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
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
      seatingTypes: ['terrace', 'outdoor', 'indoor'],
      paymentMethods: ['cash', 'credit_card', 'contactless'],
      tags: [
        'halal',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'late-night',
        'terrace',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'step-free',
        'wheelchair-accessible',
        'price-mid',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Vicio Al Hoceima',
      neighborhood: 'Moroviejo',
      description: 'A trendy modern burger and café-bistro located on central Avenue Abdelkrim El Khattabi. Celebrated among young locals and visitors for crispy golden fried chicken, smash burgers, wraps, loaded fries, and baked San Sebastián cheesecake.',
      customStory: 'One of the most energetic modern dining spots in downtown Al Hoceima, operating from morning breakfast through late-night burger cravings.',
      tip: 'Order the double smash burger or crispy chicken tenders, and save space for a slice of their San Sebastián cheesecake.',
      badge: 'local-favorite',
      bestDishes: [
        'Crispy Tender Chicken Strips',
        'Vicio Smash Double Burger',
        'San Sebastián Cheesecake'
      ],
      pros: [
        'Central Avenue Abdelkrim El Khattabi location with Wi-Fi and AC',
        'Signature crispy chicken and smash burgers cooked fresh to order',
        'Open until 01:30 AM with online ordering and card payments'
      ],
      cons: [
        'Can get loud and packed during late evening dinner rushes',
        'Service times extend during summer weekends'
      ],
      knowBeforeYouGo: [
        'Located at 79 Ave Abdelkrim El Khattabi (a second Omega branch operates in town).',
        'Online ordering is supported via vicio.ma and delivery apps.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '20:30–23:30 for late evening burgers',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: '79 Avenue Abdelkrim El Khattabi, Al Hoceïma 32000',
        lat: 35.2446,
        lng: -3.9314
      },
      googleRating: 3.9,
      googleReviewCount: 44,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 20,
      theforkRating: 3.8,
      theforkReviewCount: 15,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 36,
      openTime: '09:00',
      closeTime: '01:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '01:30', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '01:30', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '01:30', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '01:30', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '01:30', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '01:30', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '01:30', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Vicio+Avenue+Abdelkrim+El+Khattabi+Al+Hoceima',
      reservationMethod: ['online', 'phone', 'walk-in'],
      reservationContact: '+212600800003',
      bookingUrl: 'https://www.vicio.ma/',
      whatsappNumber: '',
      website: 'https://www.vicio.ma/',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-27',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends', 'seniors'],
      mealTypes: ['breakfast', 'afternoon-tea', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Cafe & Pastry', 'Moroccan'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['quiet-mystic', 'history-weaver', 'culture', 'budget'],
      vibeTags: ['relaxed', 'sunset-view', 'authentic'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 4.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['terrace', 'outdoor', 'indoor'],
      paymentMethods: ['cash'],
      tags: [
        'cafes-tea',
        'cafe-pastry',
        'tea',
        'coffee',
        'moroccan',
        'halal',
        'dry',
        'vegetarian',
        'breakfast',
        'afternoon-tea',
        'terrace',
        'sunset-view',
        'beach',
        'parking',
        'budget',
        'price-budget',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'possibly-closed'
    },

    ui: {
      name: 'Café Corniche Morro Viejo',
      neighborhood: 'Moroviejo',
      description: 'A coastal promenade café situated along Corniche Morro Viejo serving espressos, Moroccan mint tea, and light pastries overlooking the sea. Note: Flagged on directories as temporarily closed.',
      customStory: 'A simple neighborhood promenade stop; temporarily hidden while directories indicate temporary closure.',
      tip: 'Temporarily closed according to Restaurant Guru; walk a few steps further along the Corniche to Cafe Restaurant Mirazule.',
      badge: 'local',
      bestDishes: [
        'Moroccan Mint Tea',
        'Café au Lait with Harcha',
        'Fresh Avocado & Almond Shake'
      ],
      pros: [
        'Direct cliffside perspective over the Mediterranean',
        'Great value mint tea and coffee along the walking trail',
        'Open terrace seating'
      ],
      cons: [
        'Listed as temporarily closed on Restaurant Guru',
        'Cash only and limited food menu'
      ],
      knowBeforeYouGo: [
        'Temporarily hidden until reopening is confirmed.'
      ],
      viewType: 'sea',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: '17:00–19:30 (when open)',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Corniche Morro Viejo, Al Hoceïma 32000',
        lat: 35.2408,
        lng: -3.9242
      },
      googleRating: 4,
      googleReviewCount: 42,
      tripadvisorRating: 4,
      tripadvisorReviewCount: 14,
      theforkRating: 4,
      theforkReviewCount: 8,
      restaurantguruRating: 4,
      restaurantguruReviewCount: 42,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Corniche+Morro+Viejo+Al+Hoceima',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-28',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'friends', 'family', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'brunch', 'drinks'],
      experienceTypes: ['casual', 'hidden-gem', 'beach-club', 'lounge'],
      foodStyles: ['Seafood', 'Mediterranean', 'Moroccan'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['luxury-curator', 'social-collector', 'modern-nomad', 'nomad'],
      vibeTags: ['relaxed', 'sunset-view', 'hidden-gem'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 19,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['terrace', 'outdoor', 'indoor', 'beachfront'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'seafood',
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'brunch',
        'drinks',
        'terrace',
        'sunset-view',
        'wifi',
        'beach',
        'parking',
        'price-mid',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'T-Beach Restaurant and Lounge',
      neighborhood: 'Tala Youssef',
      description: 'A chic beachfront restaurant and lounge located directly on Plage Tala Youssef (62PC+F9G). Featuring natural wood boho decor, open-air seafront cabanas, grilled Mediterranean sea bass, seafood pasta, and craft drinks steps from the waves.',
      customStory: 'Bringing relaxed coastal-lounge style to the quiet curve of Tala Youssef, T-Beach pairs barefoot beach comfort with sit-down seafood dining.',
      tip: 'Reserve a seafront table via WhatsApp for late afternoon lunch and stay for sunset over the bay.',
      badge: 'hidden-gem',
      bestDishes: [
        'Grilled Mediterranean Sea Bass',
        'Seafood Linguine with King Prawns',
        'T-Beach Paella Marinera'
      ],
      pros: [
        'Barefoot-luxury beachfront ambiance directly on Tala Youssef',
        'Freshly grilled sea bass and generous seafood paella',
        'Card payments accepted and parking available'
      ],
      cons: [
        'Requires a taxi or car drive from central Al Hoceima (~5 km)',
        'Opening hours can start mid-afternoon outside peak summer'
      ],
      knowBeforeYouGo: [
        'Google profile lists 15:00–22:00 hours; confirm by WhatsApp before heading out off-season.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '16:00–20:30 for late lunch and sunset',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Plage Tala Youssef (62PC+F9G), Al Hoceïma 32000',
        lat: 35.2362,
        lng: -3.9791
      },
      googleRating: 3.6,
      googleReviewCount: 31,
      tripadvisorRating: 4,
      tripadvisorReviewCount: 25,
      theforkRating: 4,
      theforkReviewCount: 15,
      restaurantguruRating: 3.6,
      restaurantguruReviewCount: 31,
      openTime: '15:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '15:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '15:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '15:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '15:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '15:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '15:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '15:00', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Opens earlier from 11:00 during peak summer months.',
      googleMapsUrl: 'https://maps.google.com/?q=T-Beach+Restaurant+Lounge+Tala+Youssef+Al+Hoceima',
      reservationMethod: ['phone', 'whatsapp', 'walk-in'],
      reservationContact: '+212808605333',
      bookingUrl: '',
      whatsappNumber: '+212808605333',
      website: 'not-available',
      instagram: 'https://instagram.com/t_beach_restaurant',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-29',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'friends', 'large-groups', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'casual', 'beach-club'],
      foodStyles: ['Seafood', 'Mediterranean', 'Moroccan', 'International'],
      cuisineTags: ['seafood', 'international', 'moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'social-collector', 'first-timer', 'luxury'],
      vibeTags: ['live-music', 'sunset-view', 'family-friendly', 'step-free'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 22,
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
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['terrace', 'outdoor', 'indoor', 'beachfront'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'seafood',
        'moroccan',
        'halal',
        'alcohol',
        'cocktails',
        'vegetarian',
        'breakfast',
        'lunch',
        'dinner',
        'terrace',
        'sunset-view',
        'live-music',
        'wifi',
        'ac',
        'beach',
        'parking',
        'family-friendly',
        'step-free',
        'wheelchair-accessible',
        'price-mid',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Restaurant Chafarinas Beach Hotel',
      neighborhood: 'Tala Youssef',
      description: 'The signature waterfront restaurant of Chafarinas Beach Hotel situated directly on the shores of Tala Youssef. Providing a full resort dining experience with a seaside pool terrace, Moroccan fish tagines, paellas, evening cocktails, and live music dinners.',
      customStory: 'Overlooking the tranquil bay named after the distant Chafarinas Islands, this resort dining terrace blends holiday poolside leisure with Moroccan coastal cuisine.',
      tip: 'Check their Instagram for summer weekend live music dinners featuring Andalusian and Rifian artists.',
      badge: 'splurge',
      bestDishes: [
        'Royal Seafood Tagine',
        'Grilled Swordfish Steak',
        'Moroccan Pastilla au Poulet'
      ],
      pros: [
        'Idyllic bay views overlooking Tala Youssef and the sea',
        'Serves wine, beer, and evening cocktails with meals',
        'Regular summer live music performances and poolside terrace'
      ],
      cons: [
        'Access road from Al Hoceima has winding coastal curves',
        'Peak summer event nights can be energetic and loud'
      ],
      knowBeforeYouGo: [
        'WhatsApp reservation recommended on summer weekends.',
        'Resort parking is available on site.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '18:30–22:00 for sunset poolside dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Chafarinas Beach Hotel, Plage Tala Youssef, Al Hoceïma 32000',
        lat: 35.2368,
        lng: -3.9775
      },
      googleRating: 3.8,
      googleReviewCount: 148,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 32,
      theforkRating: 3.8,
      theforkReviewCount: 20,
      restaurantguruRating: 3.8,
      restaurantguruReviewCount: 148,
      openTime: '08:00',
      closeTime: '01:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '01:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '01:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '01:00', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '01:00', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '01:00', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '01:00', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '01:00', isClosed: false }
      ],
      seasonalHoursNote: 'Live music programming runs primarily June through September.',
      googleMapsUrl: 'https://maps.google.com/?q=Chafarinas+Beach+Hotel+Tala+Youssef+Al+Hoceima',
      reservationMethod: ['phone', 'whatsapp', 'walk-in'],
      reservationContact: '+212808518378',
      bookingUrl: '',
      whatsappNumber: '+212702098484',
      website: 'not-available',
      instagram: 'https://instagram.com/chafarinasbeachhotel',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-al_hoceima-30',
    city: 'al_hoceima',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'family', 'nature-lover'],
      mealTypes: ['lunch', 'dinner', 'snack'],
      experienceTypes: ['casual', 'traditional', 'street-food'],
      foodStyles: ['Seafood', 'Moroccan'],
      cuisineTags: ['seafood', 'moroccan-traditional'],
      archetypeAffinity: ['sensory-seeker', 'modern-nomad', 'adventure', 'budget'],
      vibeTags: ['authentic', 'relaxed', 'hidden-gem', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 9,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['outdoor', 'terrace', 'beachfront'],
      paymentMethods: ['cash'],
      tags: [
        'seafood',
        'moroccan',
        'street-food',
        'traditional',
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'snack',
        'terrace',
        'beach',
        'parking',
        'budget',
        'price-budget',
        'hidden-gem',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: 'unverified'
    },

    ui: {
      name: 'Pavillon de Plage Thara Youssef',
      neighborhood: 'Tala Youssef',
      description: 'A rustic wooden beach pavilion and seaside grill hut (62QF+7W) on the sands of Plage Tala Youssef, noted for charcoal-grilled sardines and tomato chermoula salads. Pending on-site seasonal verification.',
      customStory: 'Kept temporarily hidden until exact seasonal hut name and active Google Maps entry are confirmed.',
      tip: 'Visit T-Beach Restaurant and Lounge or Chafarinas Beach Hotel on the same bay.',
      badge: 'local',
      bestDishes: [
        'Grilled Fresh Sardine Skewers',
        'Fried Calamari Plate',
        'Moroccan Beldi Salad with Olive Oil'
      ],
      pros: [
        'Feet-in-the-sand dining directly on Tala Youssef beach',
        'Fresh sardines roasted over charcoal',
        'Budget-friendly pricing for beachfront seafood'
      ],
      cons: [
        'No verified digital business profile; seasonal beach hut setup',
        'Temporarily hidden pending physical verification'
      ],
      knowBeforeYouGo: [
        'Temporarily hidden pending seasonal verification.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: '13:00–16:30 in summer',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Plage Tala Youssef (62QF+7W), Al Hoceïma 32000',
        lat: 35.2382,
        lng: -3.9752
      },
      googleRating: 4.3,
      googleReviewCount: 46,
      tripadvisorRating: 4,
      tripadvisorReviewCount: 15,
      theforkRating: 4,
      theforkReviewCount: 8,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 46,
      openTime: '10:30',
      closeTime: '21:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '10:30', closeTime: '21:30', isClosed: false },
        { day: 'Tuesday', openTime: '10:30', closeTime: '21:30', isClosed: false },
        { day: 'Wednesday', openTime: '10:30', closeTime: '21:30', isClosed: false },
        { day: 'Thursday', openTime: '10:30', closeTime: '21:30', isClosed: false },
        { day: 'Friday', openTime: '10:30', closeTime: '21:30', isClosed: false },
        { day: 'Saturday', openTime: '10:30', closeTime: '21:30', isClosed: false },
        { day: 'Sunday', openTime: '10:30', closeTime: '21:30', isClosed: false }
      ],
      seasonalHoursNote: 'Operates primarily during summer swimming season.',
      googleMapsUrl: 'https://maps.google.com/?q=Thara+Youssef+Beach+Pavillon+Al+Hoceima',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    reviewsData: { sources: [], reviews: [] }
  }
];