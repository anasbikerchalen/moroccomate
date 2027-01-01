/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: TODRA DADES
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 *
 * ALLOWED OPTIONS BIBLE:
 * - id:                  'e-[city]-[id]' | 'eat-[city]-[slug]' (e.g., 'e-todra_dades-1' or 'eat-todra_dades-restaurant')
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
 * - pricePerPerson: internal 1..150 scale (<=10 $, 11..24 1042, >=25 1042$; UI multiplies x6..x12 for MAD). Put MAD prices in ui.menu only.
 * - quiz.cuisineTags: ALWAYS populate ('moroccan-traditional' | 'international' | 'cafe-pastry' | 'seafood'); checked before foodStyles.
 * - groupTypes & archetypes: use singular 'couple' / 'family' (+ 'kids-friendly'); include travel-style IDs ('modern-nomad', 'history-weaver', 'sensory-seeker', 'quiet-mystic', 'social-collector', 'luxury-curator').
 * - booleans & policies: sync servesAlcohol <-> alcoholPolicy ('serves-alcohol'|'dry'), isHalal <-> halalStatus (avoid 'unknown'), and wiFi/airConditioning/wheelchairAccessible <-> tags ('wifi','ac','step-free').
 * - coordinates & schedule: always set ui.exactAddressAndCoordinates ({ address, lat, lng }) and ui.weeklySchedule ({ day, openTime, closeTime, isClosed }); include 'online' or 'whatsapp' in reservationMethod when supported.
 * - worries & reviewsData: place at listing root; keep worries as state:'pending' ('not available') and reviewsData empty until verified.
 *
 * 3-SECTION COPY-PASTE TEMPLATE (QUIZ, FILTER, UI):
 * {
 *   id: 'e-todra_dades-[id]',
 *   city: 'todra_dades',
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

export const todra_dadesEat: EatListing[] = [
  {
    id: 'e-todra_dades-1',
    city: 'todra_dades',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['casual', 'traditional', 'cafes-tea'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['budget', 'adventure', 'culture', 'sensory-seeker', 'quiet-mystic', 'modern-nomad'],
      vibeTags: ['authentic', 'tranquil', 'shaded', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'budget',
        'breakfast',
        'lunch',
        'dinner',
        'afternoon-tea',
        'traditional',
        'authentic',
        'terrace',
        'parking',
        'family',
        'couple',
        'local-favorite'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false
    },

    // ── 3. UI (presentation, stories, ratings, contacts & plates) ──
    ui: {
      name: 'Café Restaurant Source des Poissons Sacrés',
      neighborhood: 'Todgha (Todgha Gorges)',
      description:
        "Shaded oasis cafe and restaurant right beside the Sacred Fish Spring along the R703 road toward Todgha Gorge, serving freshly grilled skewers, clay-pot tagines, breakfast, date juice, and mint tea by the palm grove.",
      tip: 'Pair lunch or mint tea with a walk straight from the spring into the shaded Tinghir palmery paths.',
      badge: 'local-favorite',
      bestDishes: [
        'Traditional Moroccan Tagines',
        'Grilled Lamb & Chicken Skewers',
        'Berber Breakfast & Fresh Khobz',
        'Mint Tea & Local Date Juice'
      ],
      pros: [
        'Unique oasis setting right next to the historic Sacred Fish Spring',
        'Very affordable pricing and early 08:00 opening for Todgha Gorge visitors',
        'Roadside parking access along the R703 palmery edge'
      ],
      cons: [
        'Cash only and no Wi-Fi',
        'Simple outdoor/terrace setup without air conditioning'
      ],
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      googleRating: 4.9,
      googleReviewCount: 600,
      openTime: '08:00',
      closeTime: '21:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '21:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '21:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '21:00', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '21:00', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '21:00', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '21:00', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '21:00', isClosed: false }
      ],
      exactAddressAndCoordinates: {
        address: 'Route R703, Toudgha El Oulia, Tinghir 45800, Morocco',
        lat: 31.55458,
        lng: -5.58513
      },
      googleMapsUrl: 'https://maps.google.com/?q=31.55458,-5.58513',
      reservationMethod: ['phone', 'whatsapp', 'walk-in'],
      reservationContact: '+212 667 465 790',
      bookingUrl: '',
      whatsappNumber: '+212667465790',
      website: 'not-available',
      instagram: 'not-available',
      viewType: 'garden',
      bestTimeToVisit: 'Morning coffee or relaxed midday lunch before entering Todgha Gorge',
      averageWaitMinutes: 15,
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'e-todra_dades-1-sec-1',
            title: 'Oasis Tagines, Grills & Drinks',
            items: [
              { id: 'e-todra_dades-1-item-1-1', name: 'Traditional Moroccan Tagine', price: 85, description: 'Slow-cooked chicken, beef, or vegetable clay-pot tagine with fresh khobz bread.' },
              { id: 'e-todra_dades-1-item-1-2', name: 'Grilled Lamb & Chicken Skewers', price: 95, description: 'Charcoal-grilled brochettes served with Moroccan salad and fries.' },
              { id: 'e-todra_dades-1-item-1-3', name: 'Local Date Juice & Mint Tea', price: 25, description: 'Freshly blended Tinghir palmery date smoothie or classic mint tea pot.' }
            ]
          }
        ]
      }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: '~70–120 MAD, Great Value',
        tagColor: 'money',
        tone: 'good',
        description:
          'Low-cost ~70–120 MAD tagines and skewers with generous portions and often complimentary bread, olives, dates, and mint tea; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Cooked Fresh, Bottled Water',
        tagColor: 'water',
        tone: 'good',
        description:
          'Rustic open-air oasis café where meals are cooked fresh to order; stick to sealed bottled water or tea rather than natural spring water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Home-Style Oasis Kitchen',
        tagColor: 'food',
        tone: 'good',
        description:
          'Authentic southern Moroccan tagines, Berber omelettes, brochettes, and local date juice served right beside the Tinghir palm grove.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Shaded Palm Pond Tables',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Peaceful, rustic tables shaded by palms beside the sacred fish pond without tout pressure (open-air setting with no A/C).',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Warm, Non-Pushy Host',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Host Abdell is widely praised for kind, attentive, unhurried hospitality without any sales pressure.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-todra_dades-2',
    city: 'todra_dades',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'seniors', 'kids-friendly', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['rooftop', 'casual', 'traditional'],
      foodStyles: ['Moroccan', 'Tagine & Couscous', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['first-timer', 'adventure', 'culture', 'sensory-seeker', 'modern-nomad'],
      vibeTags: ['rooftop', 'sunset-view', 'relaxed', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 10,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'traditional',
        'breakfast',
        'lunch',
        'dinner',
        'afternoon-tea',
        'rooftop',
        'terrace',
        'sunset-view',
        'parking',
        'family',
        'couple',
        'local-favorite',
        'wifi'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false
    },

    // ── 3. UI (presentation, stories, ratings, contacts & plates) ──
    ui: {
      name: 'Restaurant Rooftop Atlas Dades',
      neighborhood: 'Vallée de Dadès',
      description:
        "Panoramic rooftop cafe and restaurant along Avenue Mohammed V (N10) in Boumalne Dadès, offering sweeping views across the Dades Valley and High Atlas peaks alongside Moroccan tagines, couscous, soups, and light café fare.",
      tip: 'Head up to the upper rooftop terrace in the late afternoon for clear valley light and sunset views.',
      badge: 'local-favorite',
      bestDishes: [
        'Slow-Cooked Moroccan Tagine',
        'Vegetable & Meat Couscous',
        'Traditional Moroccan Harira Soup',
        'Fresh Mint Tea & Crêpes'
      ],
      pros: [
        'Wide panoramic rooftop views over Boumalne Dadès and the valley',
        'Early 06:30 opening until 23:00 for road-trip departures',
        'Convenient central stop right on the N10 route'
      ],
      cons: [
        'Service can slow down during midday tour stops',
        'Rooftop stairs mean limited accessibility'
      ],
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      googleRating: 4.6,
      googleReviewCount: 800,
      openTime: '06:30',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '06:30', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '06:30', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '06:30', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '06:30', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '06:30', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '06:30', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '06:30', closeTime: '23:00', isClosed: false }
      ],
      exactAddressAndCoordinates: {
        address: 'Avenue Mohammed V (N10), No. 10, Boumalne Dadès 45150, Morocco',
        lat: 31.3620,
        lng: -5.9890
      },
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Rooftop+Atlas+Dades+Boumalne+Dades',
      reservationMethod: ['phone', 'whatsapp', 'walk-in'],
      reservationContact: '+212 658 669 292',
      bookingUrl: '',
      whatsappNumber: '+212658669292',
      website: 'not-available',
      instagram: 'not-available',
      viewType: 'mountain',
      bestTimeToVisit: 'Late afternoon for rooftop sunset views over the Dades Valley',
      averageWaitMinutes: 20,
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'e-todra_dades-2-sec-1',
            title: 'Moroccan Classics & Rooftop Café',
            items: [
              { id: 'e-todra_dades-2-item-1-1', name: 'Slow-Cooked Moroccan Tagine', price: 85, description: 'Beef, chicken, or vegetable clay-pot tagine with freshly baked bread.' },
              { id: 'e-todra_dades-2-item-1-2', name: 'Couscous Royal', price: 95, description: 'Steamed semolina topped with seasonal Dades vegetables and braised meats.' },
              { id: 'e-todra_dades-2-item-1-3', name: 'Harira Soup & Mint Tea', price: 35, description: 'Spiced lentil-tomato soup or fresh mint tea served on the terrace.' }
            ]
          }
        ]
      }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Budget Regional Stop (Cash)',
        tagColor: 'money',
        tone: 'good',
        description:
          'Affordable Boumalne Dadès pricing for Moroccan mains and café snacks; carry cash (MAD) since card terminals can be unavailable.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Spaces, Bottled Water',
        tagColor: 'alert',
        tone: 'caution',
        description:
          'Terrace and guesthouse spaces score well for cleanliness, though a few diners note rushed peak-time prep; drink bottled water rather than tap.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Tagines & Roadside Café',
        tagColor: 'food',
        tone: 'good',
        description:
          'Serves classic Moroccan tagines, couscous, and harira soup alongside quick traveler snacks like paninis, fries, and crêpes.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Panoramic N10 Rooftop',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Wide Dades Valley views from the open rooftop above Avenue Mohammed V; rooftop stair access limits accessibility.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Can Slow at Peak/Early Hours',
        tagColor: 'alert',
        tone: 'caution',
        description:
          'Friendly multilingual staff, though group stops or early-morning breakfasts before CTM bus departures can bring slight waits.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  }
];
