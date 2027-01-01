/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: CASABLANCA
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 *
 * ALLOWED OPTIONS BIBLE:
 * - id:                  'e-[city]-[id]' | 'eat-[city]-[slug]' (e.g., 'e-casablanca-1' or 'eat-casablanca-restaurant')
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
 * - worries & reviewsData: place at listing root; keep worries populated with verified research and reviewsData empty until populated.
 * =========================================================================
 */

import type { EatListing } from '../types';

export const casablancaEat: EatListing[] = [
  {
    id: 'e-casablanca-1',
    city: 'casablanca',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'business-friendly', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'sensory-seeker', 'luxury', 'culture'],
      vibeTags: ['romantic', 'quiet', 'sunset-view', 'authentic', 'step-free'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 110,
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
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'moroccan',
        'traditional',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'sunset-view',
        'wifi',
        'ac',
        'medina',
        'parking',
        'couple',
        'step-free',
        'wheelchair-accessible',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'La Grande Table Marocaine',
      neighborhood: 'Centre-Ville',
      description: 'Signature 23rd-floor Moroccan gastronomic palace inside Royal Mansour Casablanca, celebrating historic royal recipes with 360-degree ocean and city views.',
      customStory: 'Perched atop the landmark Royal Mansour Casablanca skyscraper, the dining room pairs palace-level Moroccan craftsmanship with panoramic views over the Atlantic and Hassan II Mosque.',
      tip: 'Reserve early for sunset and request a window table facing the Hassan II Mosque to watch the Atlantic horizon light up.',
      badge: 'splurge',
      bestDishes: [
        'Pastilla royale de pigeon aux amandes',
        'Homard bleu de Oualidia cuit en carapace',
        "M'choui d'epaule d'agneau au beurre fume"
      ],
      pros: [
        'Exceptional 23rd-floor ocean and mosque panoramas',
        'Flawless palace-grade service and wine cellar',
        'Refined traditional Moroccan terroir recipes'
      ],
      cons: ['Very high price tier', 'Dress code strictly enforced'],
      knowBeforeYouGo: [
        'Operates split shifts daily: 12:00–14:30 and 19:00–23:00.',
        'Formal/smart-elegant dress code is strictly enforced.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '19:00–21:00 for sunset over the Atlantic',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Royal Mansour Casablanca, 27 Avenue des FAR, Casablanca 20000',
        lat: 33.5976,
        lng: -7.6147
      },
      googleRating: 4.6,
      googleReviewCount: 117,
      tripadvisorRating: 4.9,
      tripadvisorReviewCount: 95,
      theforkRating: 4.8,
      theforkReviewCount: 85,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 140,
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
      seasonalHoursNote: 'Lunch 12:00–14:30; Dinner 19:00–23:00.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Grande+Table+Marocaine+Royal+Mansour+Casablanca',
      reservationMethod: ['phone', 'email', 'website', 'whatsapp'],
      reservationContact: '+212529900500',
      bookingUrl: 'https://www.royalmansour.com/casablanca/restauration/la-grande-table-marocaine/',
      whatsappNumber: '+212630004499',
      website: 'https://www.royalmansour.com/casablanca/restauration/la-grande-table-marocaine/',
      instagram: 'https://instagram.com/royalmansourcasablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Palace Transparency',
        tagColor: 'money',
        tone: 'good',
        description: 'Official palace fine-dining menu with fixed pricing and all taxes included; itemized billing with zero unexpected surcharges.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Royal Standards',
        tagColor: 'water',
        tone: 'good',
        description: 'Impeccable palace kitchen hygiene; fresh coastal blue lobster, purified water, and strict culinary standards.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Imperial Moroccan',
        tagColor: 'food',
        tone: 'good',
        description: 'Authentic royal heritage recipes, royal pigeon pastilla, and slow-braised Atlas mountain lamb shoulder.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: '23rd Floor Haven',
        tagColor: 'safety',
        tone: 'good',
        description: 'Luxury 23rd-floor ocean views overlooking the Atlantic and Hassan II Mosque; tranquil, dignified, and completely private.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'White Glove Service',
        tagColor: 'safety',
        tone: 'good',
        description: 'World-class anticipatory service by seasoned sommeliers and waitstaff; smart elegant dress code strictly requested.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-2',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'drinks'],
      experienceTypes: ['fine-dining', 'casual', 'lounge', 'seafood'],
      foodStyles: ['Mediterranean', 'Seafood', 'French-Moroccan'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['luxury-curator', 'social-collector', 'sensory-seeker', 'luxury', 'first-timer'],
      vibeTags: ['sunset-view', 'bustling', 'live-music', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 60,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: true,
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
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'seafood',
        'halal',
        'vegetarian',
        'alcohol',
        'cocktails',
        'lunch',
        'dinner',
        'late-night',
        'drinks',
        'terrace',
        'sunset-view',
        'live-music',
        'wifi',
        'ac',
        'beach',
        'parking',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Le Cabestan',
      neighborhood: 'Ain Diab',
      description: 'Legendary oceanfront institution perched beside the El Hank Lighthouse over crashing Atlantic waves since 1926, offering prime seafood, Mediterranean cuisine, and a lively late-night lounge.',
      customStory: 'A Casablanca landmark for a century, renovated into three sleek spaces suspended over the Atlantic rocks next to Phare d’El Hank.',
      tip: 'Book an outdoor terrace table for 18:30 to catch golden hour over the ocean before the late-night DJ sets kick off.',
      badge: 'splurge',
      bestDishes: [
        'Dakhla Oysters on Ice',
        'Wood-oven Caramelized Octopus',
        'Salt-crusted Wild Sea Bass'
      ],
      pros: [
        'Dramatic clifftop Atlantic ocean panorama',
        'Vibrant evening lounge energy with DJs',
        'Extensive seafood raw bar and wine list'
      ],
      cons: [
        'Can get noisy during weekend DJ sets',
        'Terrace requires advance booking in summer'
      ],
      knowBeforeYouGo: [
        'Smart-casual dress code applies for evening dinner and lounge access.',
        'Valet parking is available at the lighthouse entrance.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '18:30–21:30 for sunset dinner or 22:30+ for lounge',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Phare d'El Hank, 90 Boulevard de la Corniche, Casablanca 20000",
        lat: 33.6095,
        lng: -7.6552
      },
      googleRating: 4.1,
      googleReviewCount: 3987,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 1860,
      theforkRating: 4.1,
      theforkReviewCount: 450,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 3680,
      openTime: '12:00',
      closeTime: '02:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '03:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '03:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '03:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '02:00', isClosed: false }
      ],
      seasonalHoursNote: 'Thu–Sat open until 03:00 AM.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Cabestan+Casablanca',
      reservationMethod: ['phone', 'whatsapp', 'website'],
      reservationContact: '+212522391190',
      bookingUrl: 'https://www.le-cabestan.com',
      whatsappNumber: '+212661448822',
      website: 'https://www.le-cabestan.com',
      instagram: 'https://instagram.com/lecabestanoceanview',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Upscale Corniche Pricing',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Printed MAD menu with card acceptance; expect premium Corniche pricing (~450–700+ MAD/person with cocktails or wine).',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Atlantic Raw Bar',
        tagColor: 'water',
        tone: 'good',
        description: 'High-turnover oceanfront kitchen trusted for fresh Dakhla oysters, line-caught fish, and clean lounge bar ice.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Franco-Mediterranean Seafood',
        tagColor: 'food',
        tone: 'good',
        description: 'Cosmopolitan Franco-Mediterranean seafood and lounge menu rather than traditional Moroccan tagines; serves alcohol.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Scenic Cliff, Loud Late DJ',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Iconic clifftop ocean terrace at sunset; turns lively and loud after 22:00 with DJ sets and nightlife crowds.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Dress Code & Reservations',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Smart-casual dress code enforced at the door; weekend terrace tables require booking ahead and service gets brisk at peak hours.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-3',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'drinks'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic', 'lounge'],
      foodStyles: ['French-Moroccan', 'International', 'Seafood'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'luxury-curator', 'social-collector', 'first-timer', 'culture'],
      vibeTags: ['romantic', 'live-music', 'authentic', 'courtyard', 'bustling'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 50,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: true,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'courtyard'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'live-music',
        'cocktails',
        'drinks',
        'medina',
        'courtyard',
        'dinner',
        'lunch',
        'late-night',
        'alcohol',
        'halal',
        'vegetarian',
        'wifi',
        'ac',
        'parking',
        'couple',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: "Rick's Café",
      seoTitle: "Rick's Café Casablanca: Menu & Prices",
      disableStandaloneMenu: true,
      neighborhood: 'Ancienne Médina',
      description: 'Iconic dining salon, courtyard restaurant, and piano bar set inside a restored 1930s riad along Casablanca’s Old Medina walls. Inspired by—but not used to film—the 1942 movie classic, it serves French-Moroccan seafood, prime steaks, and cocktails with typical dinner spend around 300–600 MAD per person (400–700+ MAD with drinks) and nightly live grand piano jazz.',
      customStory: 'Opened in 2004 by former diplomat Kathy Kriger inside a restored 1930s courtyard mansion on Boulevard Sour Jdid, Rick’s Café recreates the atmosphere of the movie saloon. Note for film fans: the 1942 movie Casablanca was shot entirely on a Hollywood studio soundstage, not here.',
      tip: "Book dinner 1–2 weeks ahead—especially for the 21:00 seating to hear resident pianist Issam Chabaa perform 'As Time Goes By' on the Pleyel grand piano. Strict smart-casual dress code is enforced at the door (no flip-flops, beachwear, or athletic shorts).",
      badge: 'splurge',
      bestDishes: [
        'Grilled Sea Bass with Curry Sauce',
        "Rick's Char-Grilled Ribeye",
        'Champagne Oysters',
        "Original Rick's Cheesecake"
      ],
      pros: [
        'Atmospheric live acoustic piano jazz every evening in a restored 1930s riad',
        'Faithful 1940s cinema-inspired decor with alcoves, brass lamps, and working fireplaces',
        'Full licensed bar, wine cellar, and complimentary valet parking outside the medina ramparts'
      ],
      cons: [
        'Strict smart-casual dress code enforced (entry may be refused in shorts, flip-flops, or sportswear)',
        'Upscale international prices (300–600 MAD/person typical meal; 400–700+ MAD with drinks); advance booking essential'
      ],
      knowBeforeYouGo: [
        'Lunch runs 12:00–15:00; dinner runs 18:30–00:30 daily.',
        'Typical spend is 300–600 MAD per person (400–700+ MAD with starters and cocktails/wine).',
        'Smart-casual dress code is strictly enforced—no flip-flops, beachwear, athletic shorts, tank tops, or graphic tees.',
        'The 1942 film Casablanca was NOT filmed here; it was shot on a Hollywood soundstage. This café opened in 2004.'
      ],
      quickFacts: [
        { label: 'Typical Spend', value: '300–600 MAD/person (400–700+ MAD with drinks)' },
        { label: 'Dress Code', value: 'Strict smart-casual (no flip-flops, shorts, tank tops, or beachwear)' },
        { label: 'Live Piano', value: 'Nightly Pleyel grand piano jazz (~18:30–00:00, no cover charge)' },
        { label: 'Reservations', value: 'Book 1–2 weeks ahead via rickscafe.ma or +212 522 27 42 07' },
        { label: 'Alcohol & Bar', value: 'Full licensed bar, cocktails & wine cellar' },
        { label: '1942 Movie Fact', value: 'Inspired by the film (opened 2004); movie was filmed in Hollywood' }
      ],
      faqs: [
        {
          question: "What is the dress code at Rick's Café Casablanca?",
          answer: "Rick's Café enforces a strict smart-casual dress code. Guests should wear collared shirts, tailored trousers, dresses, or smart shoes. Flip-flops, slides, beachwear, athletic shorts, tank tops, and graphic logo tees are not allowed, and entry can be refused at the door."
        },
        {
          question: "How far in advance should I book Rick's Café?",
          answer: "Reserve at least 1–2 weeks ahead for dinner—especially for prime 20:30–21:00 tables near the grand piano. Lunch (12:00–15:00) is easier to book, but advance reservations via rickscafe.ma or +212 522 27 42 07 are still strongly recommended."
        },
        {
          question: "How much does dinner at Rick's Café Casablanca cost?",
          answer: "Expect around 300–600 MAD per person for food, or 400–700+ MAD with starters, dessert, and cocktails or wine. Starters range from 130–185 MAD, mains from 190–490 MAD, and cheesecake is 70 MAD."
        },
        {
          question: "Does Rick's Café have live piano music and serve alcohol?",
          answer: "Yes. A resident pianist plays classic jazz and movie favorites nightly on the Pleyel grand piano from around 18:30 until midnight with no cover charge (plus Sunday Moroccan acoustic sets). Rick's Café has a full licensed bar serving classic cocktails, spirits, beer, and wine."
        },
        {
          question: "Was the 1942 movie Casablanca filmed at Rick's Café?",
          answer: "No. The 1942 film Casablanca was shot entirely on a Hollywood studio soundstage. This real-life Rick's Café opened in 2004 inside a restored 1930s riad along Casablanca's Old Medina walls."
        }
      ],
      viewType: 'courtyard',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: '20:30–22:30 for live grand piano sets',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '248 Boulevard Sour Jdid, Ancienne Médina, Casablanca 20110, Morocco',
        lat: 33.60523,
        lng: -7.62037
      },
      googleRating: 4.2,
      googleReviewCount: 6500,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 3820,
      theforkRating: 4.1,
      theforkReviewCount: 650,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 6500,
      openTime: '12:00',
      closeTime: '00:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '00:30', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '00:30', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '00:30', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '00:30', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '00:30', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '00:30', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '00:30', isClosed: false }
      ],
      seasonalHoursNote: 'Lunch 12:00–15:00; Dinner 18:30–00:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Rick%27s+Cafe+Casablanca',
      reservationMethod: ['phone', 'email', 'website'],
      reservationContact: '+212522274207',
      bookingUrl: 'https://www.rickscafe.ma',
      whatsappNumber: '',
      website: 'https://www.rickscafe.ma',
      instagram: 'https://instagram.com/rickscafe_casablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'starters-salads',
            title: 'Starters & Crisp Salads (Entrées)',
            titleEn: 'Starters & Crisp Salads',
            description: 'Fresh Atlantic oysters and bistro-inspired salads prepared daily',
            descriptionEn: 'Fresh Atlantic oysters and bistro-inspired salads prepared daily',
            items: [
              {
                id: 'ricks-oysters',
                name: 'Champagne Oysters (Gratinated)',
                localName: 'محار مغربي غراتان بصلصة السابايون والبارميزان',
                translations: {
                  ar: 'محار مغربي غراتان بصلصة السابايون والبارميزان',
                  en: 'Dakhla oysters gratinated with creamy champagne sabayon and aged parmesan',
                  es: 'Ostras gratinadas con crema sabayón y queso parmesano',
                  de: 'Gratinierte Austern mit cremiger Sabayon und Parmesan'
                },
                price: 185,
                isSignature: true,
                dietary: ['gluten-free']
              },
              {
                id: 'ricks-goat-cheese-figs',
                name: 'Goat Cheese with Figs & Arugula',
                localName: 'جبن الماعز الطازج مع التين والجرجير وصلصة البلسميك',
                translations: {
                  ar: 'جبن الماعز الطازج مع التين والجرجير وصلصة البلسميك',
                  en: 'Warm goat cheese served over fresh figs, wild arugula, and aged balsamic vinaigrette',
                  es: 'Queso de cabra tibio con higos frescos, rúcula y vinagreta balsámica',
                  de: 'Ziegenkäse mit frischen Feigen, Rucola und Balsamico-Vinaigrette'
                },
                price: 130,
                dietary: ['vegetarian', 'gluten-free', 'halal']
              },
              {
                id: 'ricks-burrata',
                name: 'Creamy Burrata Salad',
                localName: 'سلطة جبنة بوراتا الإيطالية مع الطماطم الكرزية',
                translations: {
                  ar: 'سلطة جبنة بوراتا الإيطالية مع الطماطم الكرزية',
                  en: 'Fresh Italian burrata paired with vine-ripened tomatoes, basil oil, and sea salt',
                  es: 'Burrata italiana cremosa con tomates maduros y aceite de albahaca',
                  de: 'Cremige Burrata mit reifen Tomaten und Basilikumöl'
                },
                price: 140,
                dietary: ['vegetarian', 'gluten-free', 'halal']
              },
              {
                id: 'ricks-prawn-tropicana',
                name: 'Prawn Salad Tropicana',
                localName: 'سلطة القريدس الاستوائية بالأفوكادو والبابايا وزيت الأركان',
                translations: {
                  ar: 'سلطة القريدس الاستوائية بالأفوكادو والبابايا وزيت الأركان',
                  en: 'Atlantic prawns tossed with papaya, avocado, and culinary argan-curry dressing',
                  es: 'Ensalada de gambas con papaya, aguacate y aderezo de argán al curry',
                  de: 'Garnelensalat mit Papaya, Avocado und Arganöl-Curry-Dressing'
                },
                price: 145,
                dietary: ['gluten-free', 'halal']
              },
              {
                id: 'ricks-smoked-salmon',
                name: 'Smoked Salmon Salad',
                localName: 'سلطة السلمون المدخن مع الأعشاب الطازجة',
                translations: {
                  ar: 'سلطة السلمون المدخن مع الأعشاب الطازجة',
                  en: 'Delicate smoked salmon ribbons over crisp greens, capers, and lemon-dill emulsion',
                  es: 'Ensalada de salmón ahumado con alcaparras y emulsión de limón y eneldo',
                  de: 'Räucherlachssalat mit Kapern und Zitronen-Dill-Dressing'
                },
                price: 145,
                dietary: ['gluten-free', 'halal']
              }
            ]
          },
          {
            id: 'mains-steaks-seafood',
            title: 'Atlantic Seafood & Prime Cuts (Plats)',
            titleEn: 'Atlantic Seafood & Prime Cuts',
            description: 'Fresh daily port catches and signature char-grilled steaks',
            descriptionEn: 'Fresh daily port catches and signature char-grilled steaks',
            items: [
              {
                id: 'ricks-seabass-curry',
                name: 'Grilled Sea Bass with Curry Sauce',
                localName: 'سمك القاروص المشوي بصلصة الكاري والزعفران مع الأرز',
                translations: {
                  ar: 'سمك القاروص المشوي بصلصة الكاري والزعفران مع الأرز',
                  en: 'Atlantic sea bass fillets grilled with basmati and black rice in creamy saffron-curry sauce',
                  es: 'Filetes de lubina atlántica a la parrilla con arroz y salsa cremosa de azafrán al curry',
                  de: 'Gegrilltes Wolfsbarschfilet mit Basmati- und schwarzem Reis in Safran-Currysauce'
                },
                price: 215,
                isSignature: true,
                dietary: ['gluten-free', 'halal']
              },
              {
                id: 'ricks-stroganoff',
                name: 'Crown of Stroganoff',
                localName: 'شرائح لحم ستروغانوف بالكريمة والفطر والطرخون',
                translations: {
                  ar: 'شرائح لحم ستروغانوف بالكريمة والفطر والطرخون',
                  en: 'Tender beef fillet strips and wild mushrooms simmered in tarragon cream sauce',
                  es: 'Tiras de solomillo de ternera y champiñones en salsa cremosa al estragón',
                  de: 'Zarte Rinderfiletstreifen mit Waldpilzen in Estragon-Rahmsauce'
                },
                price: 190,
                dietary: ['halal']
              },
              {
                id: 'ricks-ny-strip',
                name: 'New York Strip Grilled Steak',
                localName: 'شريحة لحم نيويورك ستريب مشوية',
                translations: {
                  ar: 'شريحة لحم نيويورك ستريب مشوية',
                  en: 'Prime char-grilled New York strip steak with roasted vegetables and herb butter',
                  es: 'Entrecot New York Strip a la parrilla con verduras asadas y mantequilla de hierbas',
                  de: 'Gegrilltes New-York-Strip-Steak mit Röstgemüse und Kräuterbutter'
                },
                price: 225,
                dietary: ['gluten-free', 'halal']
              },
              {
                id: 'ricks-surf-turf',
                name: 'Beef Steak Surf & Turf',
                localName: 'ستيك اللحم البقري مع القريدس الكبير المشوي',
                translations: {
                  ar: 'ستيك اللحم البقري مع القريدس الكبير المشوي',
                  en: 'Tender beef medallion paired with grilled Atlantic jumbo shrimp',
                  es: 'Medallón de ternera acompañado de langostinos a la parrilla',
                  de: 'Zartes Rindermedaillon serviert mit gegrillten Riesengarnelen'
                },
                price: 235,
                dietary: ['gluten-free', 'halal']
              },
              {
                id: 'ricks-ribeye',
                name: "Rick's Char-Grilled Ribeye (Chef's Special)",
                localName: 'ستيك ريب آي مشوي على الفحم مع زبدة الأعشاب',
                translations: {
                  ar: 'ستيك ريب آي مشوي على الفحم مع زبدة الأعشاب',
                  en: 'Bone-in prime ribeye grilled over charcoal with herb compound butter and bistro sides',
                  es: 'Chuletón ribeye a la brasa con mantequilla de hierbas y guarnición',
                  de: 'Am Knochen gegrilltes Ribeye-Steak mit Kräuterbutter und Beilagen'
                },
                price: 490,
                isSignature: true,
                dietary: ['gluten-free', 'halal']
              }
            ]
          },
          {
            id: 'desserts-classic',
            title: 'Classic Bistro Desserts (Desserts)',
            titleEn: 'Classic Bistro Desserts',
            description: 'Signature house-made sweets enjoyed alongside evening piano jazz',
            descriptionEn: 'Signature house-made sweets enjoyed alongside evening piano jazz',
            items: [
              {
                id: 'ricks-cheesecake',
                name: "Original Rick's Cheesecake",
                localName: 'تشيز كيك ريكس كافيه الكلاسيكي الأصلي',
                translations: {
                  ar: 'تشيز كيك ريكس كافيه الكلاسيكي الأصلي',
                  en: "Rick's signature New York-style baked cheesecake served with seasonal berry coulis",
                  es: "Tarta de queso horneada clásica de Rick's con coulis de frutos rojos",
                  de: "Klassischer gebackener Rick's Cheesecake mit Beeren-Coulis"
                },
                price: 70,
                isSignature: true,
                dietary: ['vegetarian', 'halal']
              }
            ]
          }
        ]
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Tourist-Tier Pricing',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Printed menu in MAD with transparent pricing; expect upscale international prices (215–490 MAD mains) and cocktail markups.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Spotless Riad Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Strict international hospitality hygiene standards; fresh Casablanca port fish, bottled water, and clean bar ice.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Franco-Bistro & Seafood',
        tagColor: 'food',
        tone: 'good',
        description: 'Focuses on cosmopolitan bistro steaks, Atlantic seafood, and cocktails rather than traditional tagines or couscous.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Strict Dress Code',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Iconic 1940s jazz ambiance inside a restored riad with valet parking; smart-casual dress code strictly enforced at the door.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Book Ahead',
        tagColor: 'safety',
        tone: 'good',
        description: 'Polite, professional staff; advance reservations are strongly recommended for evening dinner seatings near the grand piano.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-4',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'business-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'seafood', 'romantic'],
      foodStyles: ['International', 'Seafood', 'Sushi'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'modern-nomad', 'luxury', 'nomad'],
      vibeTags: ['intimate', 'quiet', 'courtyard', 'romantic'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 75,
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
      closedDays: ['sunday'],
      seatingTypes: ['indoor', 'terrace', 'courtyard'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'seafood',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'terrace',
        'courtyard',
        'wifi',
        'ac',
        'couple',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Iloli',
      neighborhood: 'Gauthier',
      description: "Morocco's premier Japanese culinary sanctuary on Rue Najib Mahfoud, pairing authentic omakase technique and Robata grill with pristine Atlantic seafood and local produce.",
      customStory: 'Led by Japanese-trained mastery in Gauthier, Iloli transforms wild Moroccan catches—from Dakhla oysters to bluefin tuna—into refined kaiseki and robatayaki plates.',
      tip: 'Request seating directly at the open kitchen sushi counter to watch the master chefs slice sashimi with surgical precision.',
      badge: 'splurge',
      bestDishes: [
        'Dakhla Oysters with Yuzu Ponzu',
        'Truffled Robata Sea Bream',
        'Wagyu Beef Tataki'
      ],
      pros: [
        'Pinnacle of fine Asian dining in North Africa',
        'Exceptional Japanese sake and whisky cellar',
        'Serene patio retreat in Gauthier'
      ],
      cons: ['High price point', 'Closed on Sundays; Monday open dinner only'],
      knowBeforeYouGo: [
        'Monday dinner only (19:00–00:00); Tue–Sat 12:30–15:00 & 19:00–00:00; closed Sundays.',
        'Reserve counter seats ahead of time.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '20:00–22:00 for counter omakase dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '33 Rue Najib Mahfoud, Gauthier, Casablanca 20100',
        lat: 33.5882,
        lng: -7.6305
      },
      googleRating: 4.4,
      googleReviewCount: 750,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 460,
      theforkRating: 4.4,
      theforkReviewCount: 220,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 750,
      openTime: '12:30',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '19:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:30', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:30', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '12:30', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '12:30', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '12:30', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '12:30', closeTime: '00:00', isClosed: true }
      ],
      seasonalHoursNote: 'Closed Sundays; Tue–Sat midday break 15:00–19:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Iloli+Casablanca',
      reservationMethod: ['phone', 'whatsapp', 'website'],
      reservationContact: '+212522223006',
      bookingUrl: 'https://www.iloli-restaurant.com',
      whatsappNumber: '+212608866633',
      website: 'https://www.iloli-restaurant.com',
      instagram: 'https://instagram.com/iloli.casablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'High-End Omakase Pricing',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Gastronomic Japanese pricing (~700–1,000+ MAD/person, higher with sake/wine pairings); printed menu and credit cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Surgical Sashimi Hygiene',
        tagColor: 'water',
        tone: 'good',
        description: 'Strict Japanese raw-fish cold-chain handling using fresh wild Atlantic catches, Dakhla oysters, and clean prep standards.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Authentic Omakase & Robata',
        tagColor: 'food',
        tone: 'good',
        description: 'True Tokyo-style omakase, robatayaki charcoal grill, and sake cellar rather than Moroccan food; serves alcohol.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Serene Gauthier Sanctuary',
        tagColor: 'safety',
        tone: 'good',
        description: 'Calm, minimalist Gauthier dining room and tranquil leafy courtyard free of street noise.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Precision Counter Service',
        tagColor: 'safety',
        tone: 'good',
        description: 'Attentive, knowledgeable staff; closed Sundays and lunch-closed Mondays, so reserve sushi counter seats ahead.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-5',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'friends', 'solo', 'seniors', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Tagine & Couscous', 'Seafood'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'social-collector', 'first-timer', 'culture'],
      vibeTags: ['authentic', 'courtyard', 'shaded', 'family-friendly', 'relaxed'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 18,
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
      nearMedina: true,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'courtyard', 'terrace', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'traditional',
        'halal',
        'dry',
        'vegetarian',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'courtyard',
        'terrace',
        'wifi',
        'medina',
        'family-friendly',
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

    ui: {
      name: 'La Sqala',
      neighborhood: 'Ancienne Médina',
      description: 'Picturesque garden café and restaurant situated inside an 18th-century fortified Portuguese bastion along Boulevard des Almohades, famous for traditional Moroccan breakfasts and courtyard tagines.',
      customStory: 'Set behind historic stone cannons and crenellated ramparts facing the port, La Sqala turns an 18th-century coastal fortress into a lush Andalusian-style garden patio.',
      tip: 'Arrive right around 08:30–10:00 on weekends to secure a fountain-side table for the Ftour Sqala breakfast without a 30-minute wait.',
      badge: 'local-favorite',
      bestDishes: [
        'Ftour Sqala Traditional Breakfast Platter',
        'Tagine of Fresh Atlantic Sea Bass',
        'Sweet and Savory Pigeon Pastilla'
      ],
      pros: [
        'Stunning open-air garden courtyard surrounded by historic bastion walls',
        'Generous traditional Moroccan breakfast platters',
        'Alcohol-free, family-friendly and wheelchair-accessible garden'
      ],
      cons: [
        'Long weekend wait times and rushed lunch service during tour rushes',
        'Higher pricing than typical neighborhood medina cafés'
      ],
      knowBeforeYouGo: [
        'Best visited right at 08:00 opening for breakfast.',
        'Very popular with tour groups at peak lunch hours (13:00–15:00).'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '08:00–10:30 for garden breakfast',
      averageWaitMinutes: 20,
      exactAddressAndCoordinates: {
        address: 'Boulevard des Almohades, Ancienne Médina, Casablanca 20250',
        lat: 33.6029,
        lng: -7.6194
      },
      googleRating: 4.2,
      googleReviewCount: 11600,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 3060,
      theforkRating: 4.4,
      theforkReviewCount: 1200,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 11600,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=La+Sqala+Casablanca',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212522260960',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://sqala.ma',
      instagram: 'https://instagram.com/lasqala',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Fair Printed Menu',
        tagColor: 'money',
        tone: 'good',
        description: 'Clearly printed MAD menu (~140–220 MAD/person); pricier than tiny street cafés due to the bastion setting, with credit cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Garden Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'High breakfast and lunch turnover keeps fresh juices, breads, and cooked Moroccan tagines consistently fresh and reliable.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Classic Fassi & Bastion Fare',
        tagColor: 'food',
        tone: 'good',
        description: 'Authentic Moroccan Ftour breakfast spreads, pastilla, and fish tagines; 100% halal and strictly alcohol-free.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Lush Fortress Courtyard',
        tagColor: 'safety',
        tone: 'good',
        description: 'Peaceful open-air Andalusian garden inside historic 18th-century stone walls, shaded from traffic and accessible.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Weekend Brunch Waits',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Expect 15–30 minute queues and slower pacing during peak weekend breakfast and tour-group lunch hours.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-6',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'fine-dining', 'romantic'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'luxury-curator', 'culture', 'luxury'],
      vibeTags: ['authentic', 'courtyard', 'romantic', 'live-music'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 42,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: ['sunday'],
      seatingTypes: ['indoor', 'courtyard'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'moroccan',
        'traditional',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'courtyard',
        'live-music',
        'wifi',
        'ac',
        'medina',
        'couple',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Dar Dada',
      neighborhood: 'Ancienne Médina',
      description: 'Enchanting traditional riad tucked within the old medina walls, blending refined Moroccan comfort food—mechoui, pastilla, and cooked salads—with ceremonial hospitality.',
      customStory: 'Set inside a richly tiled medina mansion, Dar Dada pairs classic family recipes with warm lantern-lit courtyard ambiance for both midday lunches and festive evenings.',
      tip: 'Order the slow-cooked lamb shoulder mechoui; braised until fork-tender and served with roasted almonds.',
      badge: 'splurge',
      bestDishes: [
        'Slow-Cooked Lamb Shoulder Mechoui',
        'Zaalouk and Cooked Medina Salads',
        'Pastilla au Lait with Almonds'
      ],
      pros: [
        'Gorgeous zellige courtyard architecture',
        'Warm ceremonial Moroccan hospitality',
        'Open for both lunch and dinner (Mon–Sat) with Moroccan wines'
      ],
      cons: [
        'Tucked inside pedestrian medina alleys (ask the staff to meet you if arriving at night)',
        'Closed on Sundays'
      ],
      knowBeforeYouGo: [
        'Open Mon–Sat for lunch (12:00–15:30) and dinner (19:00–23:30); closed Sundays.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '20:00–22:00 for candlelit courtyard dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '108 Rue de la Marine, Ancienne Médina, Casablanca 20250',
        lat: 33.6038,
        lng: -7.6199
      },
      googleRating: 4.1,
      googleReviewCount: 2400,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 850,
      theforkRating: 4.2,
      theforkReviewCount: 400,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 3791,
      openTime: '12:00',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:30', isClosed: true }
      ],
      seasonalHoursNote: 'Closed Sundays; Mon–Sat midday break ~15:30–19:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+Dada+Casablanca',
      reservationMethod: ['phone', 'whatsapp', 'website'],
      reservationContact: '+212522262525',
      bookingUrl: 'https://dardada.com',
      whatsappNumber: '+212661602602',
      website: 'https://dardada.com',
      instagram: 'https://instagram.com/dardada_casa',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Upscale Riad Pricing',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Clearly printed MAD menu at tourist-riad tier (~350–550 MAD/person with wine); cards accepted with no street-tout markups.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Riad Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Well-kept upscale medina kitchen trusted for slow-braised mechoui, cooked Moroccan salads, and bottled beverages.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Classic Moroccan Banquet',
        tagColor: 'food',
        tone: 'good',
        description: 'Authentic Moroccan pastilla, cooked salads, and tagines served alongside a selection of Moroccan wines.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Zellige Riad, Medina Alley',
        tagColor: 'safety',
        tone: 'good',
        description: 'Ornate tiled courtyard inside quiet pedestrian medina lanes; call staff to meet you at the entrance if arriving late.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Warm Ceremonial Service',
        tagColor: 'safety',
        tone: 'good',
        description: 'Attentive, theatrical hospitality; closed on Sundays, with advance booking advised for evening dinner.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-7',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'business-friendly', 'seniors'],
      mealTypes: ['dinner', 'brunch'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'quiet-mystic', 'history-weaver', 'luxury', 'culture'],
      vibeTags: ['intimate', 'quiet', 'romantic', 'authentic'],
      crowdLevel: 'quiet'
    },

    filter: {
      pricePerPerson: 50,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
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
      closedDays: ['sunday'],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'moroccan',
        'traditional',
        'halal',
        'vegetarian',
        'alcohol',
        'dinner',
        'wifi',
        'ac',
        'parking',
        'couple',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Le Jasmine',
      neighborhood: 'Gauthier',
      description: 'Intimate gourmet Moroccan dining room inside the Relais & Châteaux Hôtel Le Doge, serving heritage Fassi imperial recipes under stained-glass Art Deco ceilings.',
      customStory: 'Housed inside a lovingly restored 1930s Art Deco mansion in Gauthier, Le Jasmine offers one of Casablanca’s quietest luxury Moroccan dinners.',
      tip: "Pair your dinner with an aperitif on Le Doge's rooftop bar before descending to the candlelit dining room.",
      badge: 'splurge',
      bestDishes: [
        'Kebab Maghdour Tagine with Poached Quail Egg',
        'Imperial Fassi Lamb Couscous',
        'Traditional Harira with Zagora Dates'
      ],
      pros: [
        'Extremely quiet and discreet Art Deco ambiance',
        'Refined table settings with handcrafted silver',
        'Exemplary Relais & Châteaux service'
      ],
      cons: [
        'Limited indoor seating capacity',
        'Advance reservation mandatory; closed Sundays'
      ],
      knowBeforeYouGo: [
        'Dinner service only (19:00–23:00); closed Sundays.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '20:00–22:00 for intimate candlelit dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Hôtel Le Doge, 9 Rue Dr Veyre, Gauthier, Casablanca 20000',
        lat: 33.5919,
        lng: -7.6242
      },
      googleRating: 4.8,
      googleReviewCount: 160,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 230,
      theforkRating: 4.6,
      theforkReviewCount: 125,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 160,
      openTime: '19:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '19:00', closeTime: '23:00', isClosed: true }
      ],
      seasonalHoursNote: 'Closed on Sundays.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Jasmine+Hotel+Le+Doge+Casablanca',
      reservationMethod: ['phone', 'email', 'website'],
      reservationContact: '+212522467800',
      bookingUrl: 'https://www.hotelledoge.com',
      whatsappNumber: '',
      website: 'https://www.hotelledoge.com',
      instagram: 'https://instagram.com/hotelledogecasablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Relais & Châteaux Tier',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Boutique luxury hotel pricing (~500–700 MAD/person) with transparent printed menus and credit card acceptance.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: '5-Star Boutique Standards',
        tagColor: 'water',
        tone: 'good',
        description: 'Immaculate Relais & Châteaux kitchen standards using fresh local market ingredients and bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Imperial Fassi Heritage',
        tagColor: 'food',
        tone: 'good',
        description: 'Refined heirloom Fassi recipes (Kebab Maghdour, couscous, harira) paired with fine Moroccan and French wines.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Whisper-Quiet Art Deco',
        tagColor: 'safety',
        tone: 'good',
        description: 'Intimate 1930s stained-glass salon in Gauthier offering rare quiet and privacy for couples or business guests.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Mandatory Reservation',
        tagColor: 'safety',
        tone: 'good',
        description: 'White-glove silver service in a small dining room; dinner-only schedule and closed Sundays, so advance booking is essential.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-8',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'friends', 'solo', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'seafood', 'bistro'],
      foodStyles: ['Seafood', 'Mediterranean', 'Spanish'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'first-timer', 'culture'],
      vibeTags: ['authentic', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 24,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: false,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: ['sunday'],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'seafood',
        'traditional',
        'halal',
        'alcohol',
        'lunch',
        'dinner',
        'terrace',
        'ac',
        'medina',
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

    ui: {
      name: 'Taverne du Dauphin',
      neighborhood: 'Centre-Ville',
      description: 'Endearing mid-century portside maritime tavern (est. 1957) on Boulevard Félix Houphouët-Boigny, beloved by locals for fresh Atlantic catches, cold beers, and Spanish seafood paella.',
      customStory: 'Still run by the Kerinec family between the port and the Old Medina, this tiled brasserie preserves the straightforward maritime soul of 1950s Casablanca.',
      tip: 'Arrive around 12:15 for weekday lunch or try their 120–150 MAD express lunch formulas; closed on Sundays.',
      badge: 'local',
      bestDishes: [
        'Crispy Fried Squid Beignets',
        'Spanish Seafood Paella for Two',
        'Grilled Atlantic Sole Meuniere'
      ],
      pros: [
        'Ultra-fresh daily port catch with honest brasserie pricing',
        'Old Casablanca mid-century tavern charm and valet parking',
        'Continuous service from 12:00 to 23:00 (Mon–Sat)'
      ],
      cons: ['Closed on Sundays', 'No-frills maritime decor'],
      knowBeforeYouGo: [
        'Closed Sundays and occasionally during Ramadan.',
        'Credit cards accepted (except Amex).'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: '12:15–14:30 for lively portside lunch',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: '115 Boulevard Félix Houphouët-Boigny, Casablanca 20100',
        lat: 33.6004,
        lng: -7.6152
      },
      googleRating: 4.2,
      googleReviewCount: 1390,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 755,
      theforkRating: 4.2,
      theforkReviewCount: 300,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 1390,
      openTime: '12:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:00', isClosed: true }
      ],
      seasonalHoursNote: 'Closed on Sundays.',
      googleMapsUrl: 'https://maps.google.com/?q=Taverne+du+Dauphin+Casablanca',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212522221200',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://www.tavernedudauphin.com',
      instagram: 'https://instagram.com/latavernedudauphin',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Honest Tavern Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Fair, printed portside pricing (lunch formulas ~120–150 MAD, mains ~150–280 MAD); Visa and Mastercard accepted (no Amex).',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Daily Port Seafood',
        tagColor: 'water',
        tone: 'good',
        description: 'High weekday lunch turnover right near the fishing port ensures ultra-fresh Atlantic sole, squid, and shellfish.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: '1957 Franco-Spanish Tavern',
        tagColor: 'food',
        tone: 'good',
        description: 'Authentic Casablanca maritime bistro heritage serving fried calamari, paella, and cold beer rather than tagines.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Bustling Mid-Century Room',
        tagColor: 'safety',
        tone: 'good',
        description: 'Lively, unpretentious tiled dining room filled with local regulars; valet parking available outside.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'French/Arabic, Busy Lunch',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Tables fill quickly around 12:30 on weekdays; staff mainly speak French and Arabic, and venue is closed Sundays.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-9',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['friends', 'couple', 'large-groups'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'drinks'],
      experienceTypes: ['fine-dining', 'casual', 'lounge'],
      foodStyles: ['Middle Eastern', 'Mediterranean'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'luxury-curator', 'modern-nomad', 'luxury', 'nomad'],
      vibeTags: ['sunset-view', 'bustling', 'live-music', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 48,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: true,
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
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'halal',
        'vegetarian',
        'alcohol',
        'cocktails',
        'lunch',
        'dinner',
        'late-night',
        'drinks',
        'terrace',
        'sunset-view',
        'live-music',
        'wifi',
        'ac',
        'beach',
        'parking',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Umayya',
      neighborhood: 'Ain Diab',
      description: 'Chic Levantine and Mediterranean oceanfront restaurant overlooking the Atlantic at Phare El Hank, known for stylish mezze spreads, cocktails, and sunset DJ sessions.',
      customStory: 'Sister venue to Le Cabestan along the Corniche headland, Umayya pairs Levantine sharing plates with upbeat Casablanca coastal lounge culture.',
      tip: 'Order several cold and hot mezze to share among friends while enjoying the sea breeze from the outdoor deck.',
      badge: 'local-favorite',
      bestDishes: [
        'Smoked Baba Ganoush with Pomegranate',
        'Shrimp and Herb Falafel',
        'Slow-Roasted Lamb Shank with Spiced Rice'
      ],
      pros: [
        'Prime sunset terrace facing the Atlantic',
        'Lively social crowd and music',
        'Exceptional shareable Levantine mezze'
      ],
      cons: [
        'Valet queue can be busy on weekend evenings',
        'Music gets louder after 22:00'
      ],
      knowBeforeYouGo: [
        'Reservations recommended for outdoor terrace tables around sunset.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '18:30–22:30 for sunset mezze and drinks',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Phare d'El Hank, 90 Boulevard de la Corniche, Casablanca 20000",
        lat: 33.6096,
        lng: -7.6554
      },
      googleRating: 4.1,
      googleReviewCount: 550,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 190,
      theforkRating: 4.0,
      theforkReviewCount: 120,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 550,
      openTime: '12:00',
      closeTime: '01:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '01:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '01:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '01:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '01:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '01:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '01:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '01:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Umayya+Casablanca',
      reservationMethod: ['phone', 'whatsapp'],
      reservationContact: '+212522363030',
      bookingUrl: 'https://www.le-cabestan.com',
      whatsappNumber: '+212661448822',
      website: 'https://www.le-cabestan.com',
      instagram: 'https://instagram.com/umayyacasablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Upscale Lounge Pricing',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Oceanfront lounge pricing (~400–650 MAD/person with mezze sharing and cocktails); cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Modern Corniche Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Clean upscale kitchen prep across cold dips, grilled meats, and fresh seafood bites.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Contemporary Levantine',
        tagColor: 'food',
        tone: 'good',
        description: 'Modern Lebanese-Mediterranean mezze and charcoal grills paired with craft cocktails and wines.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Sunset Deck, Loud After 22:00',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Breezy Atlantic terrace ideal at sunset; turns into a high-energy loud DJ lounge late at night.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Book Sunset Tables',
        tagColor: 'safety',
        tone: 'good',
        description: 'Attentive lounge staff; reserve ahead for sunset terrace tables and allow time for weekend valet drop-off.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-10',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'romantic', 'seafood'],
      foodStyles: ['International', 'Seafood', 'Asian', 'Sushi'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'luxury', 'first-timer'],
      vibeTags: ['romantic', 'sunset-view', 'relaxed'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 52,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: true,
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
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'seafood',
        'halal',
        'vegetarian',
        'alcohol',
        'cocktails',
        'lunch',
        'dinner',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'beach',
        'parking',
        'couple',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: "Lily's",
      neighborhood: 'Ain Diab',
      description: 'Sophisticated Pan-Asian dining pavilion set high on the cliffs of Phare El Hank, featuring sushi, Thai curries, and floor-to-ceiling glass windows over the Atlantic Ocean.',
      customStory: 'Framed by lush indoor botanicals and wide glass walls overlooking the ocean swell, Lily’s offers a serene Asian alternative to Casablanca’s classic French-Moroccan tables.',
      tip: 'Request an edge-of-terrace table for an unobstructed view of waves breaking against the rocky shore.',
      badge: 'splurge',
      bestDishes: [
        'Tom Kha Gai Lobster Soup',
        'Crispy Duck with Steamed Pancakes',
        "Chef's Signature Dragon Maki Roll"
      ],
      pros: [
        'Dramatic clifftop Atlantic perspective',
        'Extensive pan-Asian menu variety',
        'Contemporary botanical interiors with valet parking'
      ],
      cons: [
        'Weekend dinner reservations are essential',
        'Premium pricing on cocktails and sushi'
      ],
      knowBeforeYouGo: [
        'Smart-casual dress code advised in the evening.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '19:30–21:30 for sunset dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Phare d'El Hank, Boulevard de la Corniche, Ain Diab, Casablanca 20000",
        lat: 33.6094,
        lng: -7.6556
      },
      googleRating: 4.2,
      googleReviewCount: 1220,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 460,
      theforkRating: 4.1,
      theforkReviewCount: 185,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 1220,
      openTime: '12:00',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Lily%27s+Casablanca',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212522361212',
      bookingUrl: 'https://lilys.ma',
      whatsappNumber: '',
      website: 'https://lilys.ma',
      instagram: 'https://instagram.com/lilys_casablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Upscale Pan-Asian Pricing',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Premium Corniche pricing (~450–700 MAD/person with sushi platters and cocktails); clearly priced menu with card acceptance.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Sushi & Raw Bar',
        tagColor: 'water',
        tone: 'good',
        description: 'Clean upscale kitchen handling fresh Atlantic fish for sushi, sashimi, and Thai soups.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Pan-Asian & Cocktails',
        tagColor: 'food',
        tone: 'good',
        description: 'Broad Thai, Japanese, and Chinese fusion menu tailored to cosmopolitan diners; serves alcohol.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Glass Cliff Ocean Views',
        tagColor: 'safety',
        tone: 'good',
        description: 'Chic botanical interior and Atlantic cliffside windows with valet parking at the door.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Book Weekends Ahead',
        tagColor: 'safety',
        tone: 'good',
        description: 'Polished table service; weekend dinner reservations are essential for oceanfront window tables.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-11',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'flexible'],
      experienceTypes: ['fine-dining', 'rooftop', 'seafood'],
      foodStyles: ['Seafood', 'Mediterranean', 'French-Moroccan'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'luxury', 'culture'],
      vibeTags: ['rooftop', 'sunset-view', 'authentic'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 50,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: true,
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
      seatingTypes: ['indoor', 'outdoor', 'terrace', 'rooftop'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'seafood',
        'halal',
        'alcohol',
        'lunch',
        'dinner',
        'rooftop',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'beach',
        'parking',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'possibly-closed'
    },

    ui: {
      name: 'Le Petit Rocher',
      neighborhood: 'Ain Diab',
      description: 'Historic 1932 lighthouse-adjacent seafood bistro touching the Atlantic rocks near Phare d’El Hank, with a rooftop cocktail terrace. NOTE: Wanderlog reports the Casablanca location as permanently closed (distinct from Le Petit Rocher in Rabat).',
      customStory: 'Flagged for closure verification following reports that the Casablanca Corniche venue ceased operations.',
      tip: 'Temporarily hidden pending verification; visit nearby Le Cabestan or Umayya on the same El Hank promontory.',
      badge: 'splurge',
      bestDishes: [
        'Sole Meuniere with Roasted Baby Potatoes',
        'Atlantic Lobster Gratine',
        'Citrus Tart Meringuee'
      ],
      pros: [
        'Direct shoreline location with ocean spray',
        'Rooftop terrace overlooking the coastline'
      ],
      cons: [
        'Reported permanently closed on Wanderlog (distinct from Rabat branch)',
        'Temporarily hidden from active listings'
      ],
      knowBeforeYouGo: [
        'Hidden pending verification of Casablanca operations.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'N/A (possibly closed)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Phare d'El Hank, Boulevard de la Corniche, Casablanca 20000",
        lat: 33.6092,
        lng: -7.6548
      },
      googleRating: 4.3,
      googleReviewCount: 1530,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 525,
      theforkRating: 4.2,
      theforkReviewCount: 255,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 1530,
      openTime: '12:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Petit+Rocher+Casablanca',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212522362626',
      bookingUrl: 'http://lepetitrochercasa.com',
      whatsappNumber: '',
      website: 'http://lepetitrochercasa.com',
      instagram: 'https://instagram.com/lepetitrocher_casa',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Upscale Pricing (Verify Status)',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Historically priced in the upscale ~450–650 MAD Corniche bracket; confirm active status before visiting.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Closure Verification Pending',
        tagColor: 'water',
        tone: 'caution',
        description: 'Casablanca venue is flagged possibly closed on Wanderlog (distinct from the active Le Petit Rocher in Rabat).',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French Coastal Seafood',
        tagColor: 'food',
        tone: 'good',
        description: 'Historically a French-Mediterranean seafood bistro and rooftop bar serving alcohol.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Possibly Closed Venue',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Scenic rocky lighthouse setting, but hidden from active UI results while closure reports are verified.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Call Ahead to Confirm',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Do not travel here without calling +212 522 36 26 26 first; Le Cabestan and Umayya are open right next door.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-12',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'solo', 'friends', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'first-timer', 'culture', 'budget'],
      vibeTags: ['authentic', 'bustling', 'local-favorite', 'family-friendly'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 14,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'traditional',
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'terrace',
        'family-friendly',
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

    ui: {
      name: 'Zayna Moroccan Taste',
      neighborhood: 'Mers Sultan',
      description: 'Heartwarming family-run eatery nestled beneath the stone arcades of the Habous quarter (Mers Sultan), celebrating home-style Rfissa, Friday couscous, and slow-braised tagines.',
      customStory: 'Just steps from the Habous olive market and Mahkama du Pacha, Zayna serves comforting Moroccan home cooking in a welcoming arcade dining room.',
      tip: 'Pair your visit with an afternoon exploration of the Habous olive market and pastry shopping at Pâtisserie Bennis Habous.',
      badge: 'local-favorite',
      bestDishes: [
        'Traditional Chicken Rfissa with Fenugreek',
        'Friday Royal Couscous with Seven Vegetables',
        'Zaalouk and Taktouka Salad Sampler'
      ],
      pros: [
        'Authentic home-cooked Moroccan flavors',
        'Very fair and accessible pricing (~85–150 MAD)',
        'Charming Habous arcade neighborhood setting'
      ],
      cons: [
        'Small dining room that fills up quickly at peak lunch hours',
        'Alcohol-free'
      ],
      knowBeforeYouGo: [
        'Friday lunchtime is busiest for traditional couscous.',
        'Arrive before 13:00 for a quiet table.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '12:30–14:30 for lunch',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '44 Rue Ibnou Khaldoun, Quartier Habous, Mers Sultan, Casablanca 20490',
        lat: 33.5778,
        lng: -7.6061
      },
      googleRating: 4.2,
      googleReviewCount: 1330,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 710,
      theforkRating: 4.3,
      theforkReviewCount: 200,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 1330,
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
      googleMapsUrl: 'https://maps.google.com/?q=Zayna+Moroccan+Taste+Casablanca',
      reservationMethod: ['phone', 'whatsapp', 'walk-in'],
      reservationContact: '+212522452020',
      bookingUrl: '',
      whatsappNumber: '+212663877715',
      website: 'not-available',
      instagram: 'https://instagram.com/zaynamoroccantaste',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Honest Habous Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Accessible local pricing (~85–160 MAD/person) with clearly marked bills and Visa/Mastercard accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Trusted Family Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Clean, busy Habous family dining room with high lunch turnover on freshly stewed tagines and couscous.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Home-Style Rfissa & Couscous',
        tagColor: 'food',
        tone: 'good',
        description: 'Genuinely local home-style Moroccan cooking—chicken rfissa, seven-veg Friday couscous, and zaalouk; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Cozy Arcade Setting',
        tagColor: 'safety',
        tone: 'good',
        description: 'Charming Habous stone-arcade terrace and indoor room; compact seating fills quickly around 13:30 lunch.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Warm Family Hosts',
        tagColor: 'safety',
        tone: 'good',
        description: 'Welcoming multilingual staff; arrive before 13:00 on Fridays to avoid waiting for a couscous table.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-13',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'friends', 'couple'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'hidden-gem'],
      foodStyles: ['International', 'Vegetarian/Vegan', 'Fusion'],
      cuisineTags: ['international'],
      archetypeAffinity: ['sensory-seeker', 'modern-nomad', 'nomad', 'culture'],
      vibeTags: ['hidden-gem', 'relaxed'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 20,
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
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'closed',
      closedDays: ['sunday'],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'wifi',
        'ac',
        'price-mid',
        'hidden-gem'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: 'possibly-closed'
    },

    ui: {
      name: 'NKOA',
      neighborhood: 'Gauthier',
      description: 'Pioneering Afro-Asian-Latin fusion bistro in Gauthier that blended cross-continental street cuisines in an art-filled setting. Permanently closed.',
      customStory: 'Preserved in archival records only for historical reference following permanent closure.',
      tip: 'NOTE: This restaurant has permanently ceased operations.',
      badge: 'hidden-gem',
      bestDishes: [
        'Korean Gochujang Glazed Wings',
        'Senegalese Dibi Spiced Beef',
        'Peruvian Corvina Ceviche'
      ],
      pros: [
        'Trailblazing cross-continental flavors when open',
        'Creative presentation and dining room art'
      ],
      cons: ['Permanently closed', 'Hidden from active listings'],
      knowBeforeYouGo: ['Permanently closed.'],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'N/A (permanently closed)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '11 Rue Moussa Ibnou Noussair, Gauthier, Casablanca 20000',
        lat: 33.5902,
        lng: -7.6288
      },
      googleRating: 4.5,
      googleReviewCount: 530,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 465,
      theforkRating: 4.6,
      theforkReviewCount: 180,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 530,
      openTime: '12:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:00', isClosed: true }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=NKOA+Casablanca',
      reservationMethod: ['phone'],
      reservationContact: '+212522255050',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://instagram.com/nkoarestaurant',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Permanently Closed',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Historically mid-range fusion pricing (~180–260 MAD); venue is permanently closed and retained only for archive routing.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Venue Closed',
        tagColor: 'water',
        tone: 'caution',
        description: 'No longer operating in Gauthier; kept hidden from public search results.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Former Afro-Asian Fusion',
        tagColor: 'food',
        tone: 'good',
        description: 'Previously celebrated for creative Korean, Senegalese, and Peruvian street-fusion dishes.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Inactive Storefront',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Original Gauthier space is closed; explore active Gauthier options like Bondi Coffee Kitchen or Blend instead.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Ceased Operations',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Permanently closed—do not attempt to visit.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-14',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'large-groups'],
      mealTypes: ['dinner', 'late-night'],
      experienceTypes: ['traditional', 'fine-dining'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'luxury-curator', 'first-timer', 'culture', 'luxury'],
      vibeTags: ['authentic', 'live-music', 'romantic', 'step-free'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 48,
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'moroccan',
        'traditional',
        'halal',
        'vegetarian',
        'alcohol',
        'dinner',
        'late-night',
        'live-music',
        'wifi',
        'ac',
        'beach',
        'parking',
        'step-free',
        'wheelchair-accessible',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Le Basmane',
      neighborhood: 'Ain Diab',
      description: "Sumptuous Moroccan dinner salon inside Hôtel Val d'Anfa, featuring intricately carved cedarwood ceilings, live Andalusian musicians, and imperial banquets.",
      customStory: 'Designed with traditional Andalusian plasterwork and carved cedar panels, Le Basmane offers a classic Moroccan dinner-and-music experience along the Corniche.',
      tip: 'Book for 20:30 to enjoy your pastilla and tagine right as the acoustic oud and traditional violin performance begins.',
      badge: 'splurge',
      bestDishes: [
        'Crispy Seafood Pastilla with Calamari and Shrimp',
        'Slow-Braised Lamb Tagine with Prunes and Roasted Almonds',
        'Mechoui-Style Braised Shoulder of Lamb'
      ],
      pros: [
        'Authentic live Andalusian music performance',
        'Exquisite sculpted Arabo-Andalusian woodwork',
        'Free hotel valet parking and full accessibility'
      ],
      cons: [
        'Evening dinner service only',
        'Formal atmosphere suited to celebratory dinners'
      ],
      knowBeforeYouGo: [
        'Dinner only (19:30–01:00).',
        'Smart casual dress recommended.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '20:30–23:00 for live Andalusian music',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Hôtel Val d'Anfa, Angle Boulevard Océan Atlantique & Corniche, Ain Diab, Casablanca 20000",
        lat: 33.5978,
        lng: -7.6689
      },
      googleRating: 4.2,
      googleReviewCount: 1080,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 510,
      theforkRating: 4.2,
      theforkReviewCount: 200,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 1080,
      openTime: '19:30',
      closeTime: '01:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '19:30', closeTime: '01:00', isClosed: false },
        { day: 'Tuesday', openTime: '19:30', closeTime: '01:00', isClosed: false },
        { day: 'Wednesday', openTime: '19:30', closeTime: '01:00', isClosed: false },
        { day: 'Thursday', openTime: '19:30', closeTime: '01:00', isClosed: false },
        { day: 'Friday', openTime: '19:30', closeTime: '01:00', isClosed: false },
        { day: 'Saturday', openTime: '19:30', closeTime: '01:00', isClosed: false },
        { day: 'Sunday', openTime: '19:30', closeTime: '01:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Basmane+Hotel+Val+d+Anfa+Casablanca',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212522797070',
      bookingUrl: 'https://hotel-val-danfa.com/le-basmane',
      whatsappNumber: '',
      website: 'https://hotel-val-danfa.com/le-basmane',
      instagram: 'https://instagram.com/lebasmane_casa',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Upscale Hotel Banquet Pricing',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Fixed five-star hotel menu in MAD (~450–650 MAD/person with wine); credit cards and hotel billing accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: '5-Star Hotel Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: "Strict international hospitality kitchen standards inside Hôtel Val d'Anfa with freshly prepared pastillas and tagines.",
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Imperial Moroccan & Oud',
        tagColor: 'food',
        tone: 'good',
        description: 'Classic Moroccan feast dishes paired with live acoustic Andalusian music; serves alcohol.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Carved Cedar Salon',
        tagColor: 'safety',
        tone: 'good',
        description: 'Ornate Arabo-Andalusian woodwork, air-conditioned comfort, wheelchair access, and valet parking.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Dinner Only (19:30+)',
        tagColor: 'safety',
        tone: 'good',
        description: 'Polite ceremonial service; arrives alive around 20:30 when musicians start, smart casual dress advised.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-15',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['business-friendly', 'couple', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'bistro'],
      foodStyles: ['French-Moroccan', 'Grill & BBQ', 'Seafood', 'Steakhouse'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'luxury', 'culture'],
      vibeTags: ['authentic', 'quiet', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 50,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: false,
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
      closedDays: ['sunday'],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'steakhouse',
        'grill',
        'seafood',
        'halal',
        'alcohol',
        'lunch',
        'dinner',
        'ac',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'La Bavaroise',
      neighborhood: 'Centre-Ville',
      description: 'Historic 1968 Parisian brasserie and steakhouse institution in downtown Casablanca, revered for prime dry-aged steaks, fresh oysters, and classic business lunches.',
      customStory: 'With its wood-paneled walls and crisp white tablecloths, La Bavaroise has hosted Casablanca executives and steak lovers for over five decades.',
      tip: "Ask the head server for the day's dry-aged beef cuts display and pair it with their homemade gratin dauphinois.",
      badge: 'splurge',
      bestDishes: [
        'Aged Charolais Ribeye with Homemade Béarnaise',
        'Classic Hand-Cut Beef Tartare',
        'Pan-Seared Atlantic Dover Sole Meuniere'
      ],
      pros: [
        'Premier steakhouse in downtown Casablanca',
        'Impeccable old-school French brasserie service',
        'Outstanding wine cellar selection'
      ],
      cons: [
        'Closed on Sundays',
        'Meat-centric with very limited vegetarian options'
      ],
      knowBeforeYouGo: [
        'Mon–Fri split shifts (12:00–15:00 & 19:00–23:00); Sat continuous (12:00–23:00); closed Sundays.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '12:30–14:30 for business lunch',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '133 Rue Allal Ben Abdellah, Centre-Ville, Casablanca 20000',
        lat: 33.5914,
        lng: -7.6122
      },
      googleRating: 4.4,
      googleReviewCount: 840,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 715,
      theforkRating: 4.5,
      theforkReviewCount: 350,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 840,
      openTime: '12:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:00', isClosed: true }
      ],
      seasonalHoursNote: 'Mon–Fri midday break 15:00–19:00; closed Sundays.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Bavaroise+Casablanca',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212522311760',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://instagram.com/labavaroise_casa',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Upscale Steakhouse Pricing',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Classic fine-brasserie pricing (~450–650 MAD/person with dry-aged beef and wine); transparent itemized billing.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Trusted 1968 Butcher Standards',
        tagColor: 'water',
        tone: 'good',
        description: 'Renowned since 1968 for top-grade aged halal beef cuts, hand-cut tartare, and chilled Atlantic shellfish.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Classic Parisian Brasserie',
        tagColor: 'food',
        tone: 'good',
        description: 'Old-school French steakhouse and seafood brasserie (béarnaise, sole meunière, grand cru wines); few vegetarian options.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet White-Tablecloth Room',
        tagColor: 'safety',
        tone: 'good',
        description: 'Refined, wood-paneled downtown room ideal for quiet business lunches or classic French dinners; street parking only.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Seasoned Career Waiters',
        tagColor: 'safety',
        tone: 'good',
        description: 'Professional, prompt career brasserie service; closed Sundays and observes a midday break 15:00–19:00 Mon–Fri.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-16',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual', 'romantic'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'first-timer', 'culture'],
      vibeTags: ['courtyard', 'shaded', 'authentic', 'romantic'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 35,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: false,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'courtyard', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'traditional',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'courtyard',
        'ac',
        'step-free',
        'wheelchair-accessible',
        'fine',
        'price-premium',
        'authentic',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Al Mounia',
      neighborhood: 'Centre-Ville',
      description: 'Iconic downtown garden restaurant on Rue du Prince Moulay Abdellah since 1958, set inside an authentic Fassi-style salon and a courtyard shaded by a 130-year-old pepper tree.',
      customStory: 'Run by the same Casablanca family since 1958, Al Mounia preserves carved cedarwood salons and custom-stamped tableware in the heart of downtown.',
      tip: 'Request an outdoor courtyard table under the century-old tree beside the fountain for a peaceful garden lunch.',
      badge: 'local-favorite',
      bestDishes: [
        'Crisp Fassi Pigeon Pastilla with Cinnamon',
        'Friday Seven-Vegetable Couscous',
        'Slow-Cooked Beef Shank Tagine with Artichokes'
      ],
      pros: [
        'Enchanting leafy outdoor garden hidden in the city center',
        'Time-tested authentic Moroccan recipes since 1958',
        'Open daily including Sundays with full Moroccan wine menu'
      ],
      cons: [
        'Service can slow down during busy peak tour hours',
        'Mid-to-upper pricing compared to local snacks'
      ],
      knowBeforeYouGo: [
        'Open daily 12:00–23:30.',
        'Book courtyard tables ahead on Fridays and weekends.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '13:00–15:00 for shaded garden lunch',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '95 Rue du Prince Moulay Abdellah, Centre-Ville, Casablanca 20000',
        lat: 33.5906,
        lng: -7.6177
      },
      googleRating: 4.1,
      googleReviewCount: 1620,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 1120,
      theforkRating: 4.1,
      theforkReviewCount: 350,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 1620,
      openTime: '12:00',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Al+Mounia+Casablanca',
      reservationMethod: ['phone', 'website', 'walk-in'],
      reservationContact: '+212522222669',
      bookingUrl: 'https://almouniacasablanca.com',
      whatsappNumber: '+212702231111',
      website: 'https://almouniacasablanca.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Mid-Upper Heritage Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Printed MAD menu (~280–450 MAD/person with starters and wine); cards accepted with clear itemized billing.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Long-Standing Family Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Operating under the same family since 1958 with dependable cooked Moroccan classics and bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Authentic 1958 Fassi Salon',
        tagColor: 'food',
        tone: 'good',
        description: 'Classic pigeon pastilla, seven-veg Friday couscous, and beef tagines served alongside Moroccan wines.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Shaded 130-Year-Old Courtyard',
        tagColor: 'safety',
        tone: 'good',
        description: 'Lush downtown courtyard shaded by a giant century-old tree and fountain, step-free and serene.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Slower Tour-Lunch Rush',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Warm traditional hospitality, though lunch service can slow down when tour groups arrive between 13:00 and 14:30.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-17',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'business-friendly', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'seafood', 'romantic'],
      foodStyles: ['Seafood', 'French-Moroccan', 'French'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'luxury', 'culture'],
      vibeTags: ['quiet', 'romantic', 'sunset-view'],
      crowdLevel: 'quiet'
    },

    filter: {
      pricePerPerson: 75,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: ['monday'],
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'seafood',
        'halal',
        'alcohol',
        'lunch',
        'dinner',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'beach',
        'parking',
        'couple',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'A Ma Bretagne',
      neighborhood: 'Ain Diab',
      description: 'Illustrious seafront gastronomic benchmark helmed by Maître Cuisinier de France André Halbert, renowned since 1957 for grand French seafood along the rocky Ain Diab coast.',
      customStory: 'Perched directly above the Atlantic surf at Sidi Abderrahmane, A Ma Bretagne remains a rite of passage for classic haute-cuisine seafood in Morocco.',
      tip: 'Come for a long lunch around 13:00 to watch Atlantic waves crash directly below your sunlit table.',
      badge: 'splurge',
      bestDishes: [
        'Atlantic Blue Lobster Thermidor',
        'Oysters in Warm Champagne Sabayon',
        'Oven-Roasted Turbot with Beurre Blanc'
      ],
      pros: [
        'Unmatched fine-dining French culinary technique',
        'Front-row Atlantic Ocean panorama',
        'Extensive international grand cru wine cellar'
      ],
      cons: ['High price tier', 'Closed on Mondays'],
      knowBeforeYouGo: [
        'Closed Mondays; Tue–Sun operates split lunch and dinner shifts.',
        'Valet parking available on site.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '13:00–15:00 for sunlit ocean lunch',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Boulevard de Sidi Abderrahmane, Ain Diab, Casablanca 20180',
        lat: 33.5831,
        lng: -7.6948
      },
      googleRating: 4.0,
      googleReviewCount: 273,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 335,
      theforkRating: 4.3,
      theforkReviewCount: 150,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 390,
      openTime: '12:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '00:00', isClosed: true },
        { day: 'Tuesday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Mondays; midday break 15:30–19:00.',
      googleMapsUrl: 'https://maps.google.com/?q=A+Ma+Bretagne+Casablanca',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212522397979',
      bookingUrl: 'https://amabretagne.com',
      whatsappNumber: '',
      website: 'https://amabretagne.com',
      instagram: 'https://instagram.com/amabretagne_casa',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Haute-Cuisine Pricing',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Luxury French gastronomic pricing (~700–1,000+ MAD/person with lobster or grand cru wine); itemized billing.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Maître Cuisinier Standards',
        tagColor: 'water',
        tone: 'good',
        description: 'Strict French haute-cuisine hygiene standards with live Atlantic lobster tanks and fresh daily catch.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Classic French Haute Seafood',
        tagColor: 'food',
        tone: 'good',
        description: 'Benchmark French coastal gastronomy (thermidor, beurre blanc, sabayon) since 1957; serves fine wines.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Oceanfront Terrace',
        tagColor: 'safety',
        tone: 'good',
        description: 'Tranquil clifftop Atlantic vista at Sidi Abderrahmane with valet parking and formal dining poise.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Formal Pace, Closed Mondays',
        tagColor: 'safety',
        tone: 'good',
        description: 'Polished white-glove service suited to unhurried two-hour lunches; closed Mondays, reserve ahead.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-18',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'couple', 'solo', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['traditional', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'hidden-gem', 'family-friendly', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 22,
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
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: ['sunday'],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'traditional',
        'halal',
        'dry',
        'vegetarian',
        'breakfast',
        'lunch',
        'dinner',
        'wifi',
        'ac',
        'family-friendly',
        'price-mid',
        'hidden-gem',
        'authentic',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Le Cuistot Traditionnel',
      neighborhood: 'Gauthier',
      description: 'Warm, family-run Moroccan gem by Parc de la Ligue Arabe (City Park) where Chef Aziz personally welcomes guests to savor slow-braised clay pot tagines and artisanal pastillas.',
      customStory: 'Nestled at Rue Abderrahman Sahraoui beside Arab League Park, Chef Aziz’s kitchen draws travelers and locals for authentic Moroccan cooking without tourist pretension.',
      tip: "The caramelized fig and walnut lamb tagine is an extraordinary house specialty—ask if it's cooking on the day of your visit.",
      badge: 'hidden-gem',
      bestDishes: [
        'Slow-Cooked Lamb Tagine with Caramelized Figs and Walnuts',
        'Traditional Veau aux Pruneaux',
        'Crispy Seafood Pastilla'
      ],
      pros: [
        "Chef Aziz's personal and welcoming hospitality",
        'Deeply authentic home-style clay pot cooking',
        'Warm zellige decor with dry, family-friendly ambiance'
      ],
      cons: ['Compact dining room fills up fast', 'Closed on Sundays; no alcohol served'],
      knowBeforeYouGo: [
        'Open Mon–Sat from 09:00 to 23:00; confirm Sunday availability before visiting.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '13:00–15:00 or 20:00–22:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'N° 3 Rue Abderrahman Sahraoui (City Park), Casablanca 20000',
        lat: 33.5888,
        lng: -7.6214
      },
      googleRating: 4.6,
      googleReviewCount: 2500,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 650,
      theforkRating: 4.4,
      theforkReviewCount: 150,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 3300,
      openTime: '09:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '23:00', isClosed: true }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Cuistot+Traditionnel+Casablanca',
      reservationMethod: ['phone', 'whatsapp', 'website'],
      reservationContact: '+212522273911',
      bookingUrl: 'https://lecuistot-traditionnel.com',
      whatsappNumber: '+212661624306',
      website: 'https://lecuistot-traditionnel.com',
      instagram: 'https://instagram.com/lecuistottraditionnel',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Transparent Mid-Range Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Clearly printed MAD menu (~160–260 MAD/person) with cards accepted and zero tourist surcharge traps.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Spotless Family Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Consistently praised across 2,500+ reviews for clean clay-pot preparation and fresh daily ingredients.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Home-Style Clay Pot Tagines',
        tagColor: 'food',
        tone: 'good',
        description: 'Genuine Moroccan home recipes (caramelized fig lamb tagine, seafood pastilla); 100% halal and completely dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Cozy Compact Room',
        tagColor: 'safety',
        tone: 'good',
        description: 'Warm, intimate zellige dining room by Arab League Park with AC and Wi-Fi; compact footprint fills fast.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Chef-Led Warmth',
        tagColor: 'safety',
        tone: 'good',
        description: 'Chef Aziz often greets tables personally; reserve via WhatsApp for dinner and note Sunday closure.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-19',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['business-friendly', 'couple', 'friends'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['fine-dining', 'bistro'],
      foodStyles: ['French-Moroccan', 'International', 'Seafood'],
      cuisineTags: ['international'],
      archetypeAffinity: ['luxury-curator', 'modern-nomad', 'luxury', 'nomad'],
      vibeTags: ['quiet', 'step-free', 'intimate'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 55,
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
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'wifi',
        'ac',
        'medina',
        'parking',
        'step-free',
        'wheelchair-accessible',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Café M',
      neighborhood: 'Centre-Ville',
      description: 'Sophisticated contemporary French brasserie inside the Hyatt Regency overlooking Place des Nations Unies, renowned for curated wine pairings and refined continental fare.',
      customStory: 'Modeled after grand international hotel brasseries right beside the Old Medina clock tower, Café M serves Casablanca’s corporate and diplomatic circle.',
      tip: 'Ideal for discreet corporate lunches or private dinners; book one of the high-backed banquettes in the rear dining area.',
      badge: 'splurge',
      bestDishes: [
        'Pan-Seared Duck Breast with Cherry Glaze',
        'Char-Grilled Tournedos with Truffled Jus',
        'Madagascar Bourbon Vanilla Crème Brûlée'
      ],
      pros: [
        'Quiet, soundproofed room ideal for meetings',
        'Prime central Hyatt Regency location with valet parking',
        'Sommelier-guided international wine list'
      ],
      cons: [
        'Hotel brasserie atmosphere can feel formal',
        'Premium luxury hotel pricing'
      ],
      knowBeforeYouGo: [
        'Operates split shifts: 12:00–15:00 and 19:00–00:00.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '12:30–14:30 for business lunch',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Hyatt Regency Casablanca, Place des Nations Unies, Casablanca 20000',
        lat: 33.5951,
        lng: -7.6188
      },
      googleRating: 4.5,
      googleReviewCount: 75,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 180,
      theforkRating: 4.3,
      theforkReviewCount: 90,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 230,
      openTime: '12:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Midday break 15:00–19:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+M+Hyatt+Regency+Casablanca',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212522431234',
      bookingUrl: 'https://www.hyatt.com/en-US/hotel/morocco/hyatt-regency-casablanca/casar/dining/cafe-m',
      whatsappNumber: '',
      website: 'https://www.hyatt.com/en-US/hotel/morocco/hyatt-regency-casablanca/casar/dining/cafe-m',
      instagram: 'https://instagram.com/hyattregencycasablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: '5-Star Hotel Pricing',
        tagColor: 'alert',
        tone: 'caution',
        description: 'International Hyatt Regency pricing (~500–700 MAD/person with wine); transparent itemized hotel billing.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'International Hyatt Standards',
        tagColor: 'water',
        tone: 'good',
        description: 'Strict international chain food-safety protocols, purified water, and clean bar/kitchen prep.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French Hotel Brasserie',
        tagColor: 'food',
        tone: 'good',
        description: 'Classic French-continental brasserie fare and wine pairings rather than traditional Moroccan dining; serves alcohol.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Corporate Lounge',
        tagColor: 'safety',
        tone: 'good',
        description: 'Sound-insulated, wheelchair-accessible hotel salon overlooking Place des Nations Unies with valet parking.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Polished Hotel Service',
        tagColor: 'safety',
        tone: 'good',
        description: 'Consistent, discreet service suited for business meetings; note 15:00–19:00 midday closure.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-casablanca-20',
    city: 'casablanca',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'couple'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'hidden-gem', 'casual'],
      foodStyles: ['Vegetarian/Vegan', 'Cafe & Pastry', 'Healthy'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'quiet-mystic', 'sensory-seeker', 'nomad', 'culture', 'budget'],
      vibeTags: ['tranquil', 'quiet', 'hidden-gem', 'relaxed'],
      crowdLevel: 'quiet'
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
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: ['monday'],
      seatingTypes: ['indoor', 'street-side', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'vegetarian',
        'vegan',
        'gluten-free',
        'halal',
        'dry',
        'breakfast',
        'brunch',
        'lunch',
        'afternoon-tea',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'terrace',
        'wifi',
        'ac',
        'delivery',
        'price-mid',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Niya',
      neighborhood: 'Gauthier',
      description: "Casablanca's pioneering 100% plant-based sanctuary and book café at 34 Rue Sebou in Gauthier (plus a sister CIL branch), crafting organic seasonal Moroccan dishes, vegan cheeses, and gluten-free pastries.",
      customStory: 'Born in Gauthier as Morocco’s first dedicated vegan book-café, Niya pairs mindful whole-food cooking with a tranquil shelf-lined reading room.',
      tip: 'Closed on Mondays. Try their Friday plant-based Couscous Vert or cold-pressed juice infusions made with fresh Moroccan herbs.',
      badge: 'hidden-gem',
      bestDishes: [
        'Sprouted Lentil Falafel with Herbed Tahini',
        'Seasonal Quinoa and Charmoula Tofu Bowl',
        'Raw Chocolate and Almond Ganache Cake'
      ],
      pros: [
        '100% organic, plant-based menu with gluten-free options',
        'Peaceful book-filled atmosphere with Wi-Fi',
        'Free filtered water carafe for every guest'
      ],
      cons: ['Closed on Mondays', 'Sunday closes early at 17:00; no alcohol'],
      knowBeforeYouGo: [
        'Closed Mondays; Tue–Fri 12:00–20:00/22:00; Sat 10:00–22:00; Sun 10:00–17:00.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '12:30–16:00 for a quiet plant-based lunch',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '34 Rue Sebou, Gauthier, Casablanca 20000',
        lat: 33.591,
        lng: -7.6285
      },
      googleRating: 4.6,
      googleReviewCount: 684,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 85,
      theforkRating: 4.6,
      theforkReviewCount: 50,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 220,
      openTime: '10:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '10:00', closeTime: '22:00', isClosed: true },
        { day: 'Tuesday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '10:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '10:00', closeTime: '17:00', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Mondays; Sunday closes at 17:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Niya+Casablanca+Gauthier',
      reservationMethod: ['phone', 'whatsapp', 'walk-in'],
      reservationContact: '+212611189390',
      bookingUrl: 'https://niya-casablanca.com',
      whatsappNumber: '+212611189390',
      website: 'https://niya-casablanca.com',
      instagram: 'https://instagram.com/niya_casablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Fair Organic Café Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Clearly priced organic menu (~120–190 MAD/person) with cards accepted and complimentary filtered water.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: '100% Organic & Filtered Water',
        tagColor: 'water',
        tone: 'good',
        description: 'Very clean plant-based kitchen prized by health-conscious travelers for fresh organic produce and filtered water carafes.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Vegan Moroccan & Bowls',
        tagColor: 'food',
        tone: 'good',
        description: 'Creative 100% plant-based and gluten-free takes on Moroccan bowls (Friday Couscous Vert, charmoula tofu); completely dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Book-Café Oasis',
        tagColor: 'safety',
        tone: 'good',
        description: 'Calm, cozy Gauthier reading café with secondhand books, Wi-Fi, and shaded sidewalk terrace.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Closed Mondays',
        tagColor: 'safety',
        tone: 'good',
        description: 'Warm, unhurried hospitality; closed on Mondays and closes early at 17:00 on Sundays.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },
  {
    id: 'eat-casablanca-mcdonalds-ain-diab',
    city: 'casablanca',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo', 'large-groups', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Grill & BBQ', 'International', 'Burger'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'family-friendly', 'sunset-view', 'step-free'],
      crowdLevel: 'bustling'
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
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard', 'contactless'],
      tags: [
        'grill',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'late-night',
        'coffee',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'beach',
        'delivery',
        'parking',
        'family-friendly',
        'step-free',
        'wheelchair-accessible',
        'budget',
        'price-budget',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: "McDonald's Ain Diab",
      neighborhood: 'Ain Diab',
      description: "Flagship beachfront McDonald's along the Ain Diab Corniche with an ocean-view terrace, McCafé, McDrive, play area, and late-night service until 03:00.",
      customStory: 'One of Casablanca’s busiest seafront fast-food landmarks, pairing an upstairs Atlantic viewing deck with 24-hour-adjacent drive-thru convenience.',
      tip: 'Head up to the upper outdoor terrace to enjoy your coffee or burger with fresh sea air looking out over the Atlantic breakers.',
      badge: 'local-favorite',
      bestDishes: [
        'Big Mac Combo Meal',
        'McSpicy Chicken Burger',
        'McCafé Salted Caramel Frappé'
      ],
      pros: [
        'Oceanfront seating with panoramic beach views',
        'Open until 03:00 AM with McDrive drive-thru',
        "Children's play area, McCafé, and full accessibility"
      ],
      cons: [
        'Massive crowds and long queues on sunny weekends',
        'Standard chain fast-food menu'
      ],
      knowBeforeYouGo: [
        'Use touchscreen self-order kiosks to skip counter lines.',
        'Upper terrace can be windy in the evening.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '09:00–11:30 for calm McCafé views or 23:00+ for late-night bites',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Boulevard de la Corniche, Ain Diab, Casablanca 20180',
        lat: 33.5936,
        lng: -7.6742
      },
      googleRating: 4.1,
      googleReviewCount: 8950,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 220,
      theforkRating: 3.5,
      theforkReviewCount: 30,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 8950,
      openTime: '07:00',
      closeTime: '03:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:00', closeTime: '03:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:00', closeTime: '03:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:00', closeTime: '03:00', isClosed: false },
        { day: 'Thursday', openTime: '07:00', closeTime: '03:00', isClosed: false },
        { day: 'Friday', openTime: '07:00', closeTime: '03:00', isClosed: false },
        { day: 'Saturday', openTime: '07:00', closeTime: '03:00', isClosed: false },
        { day: 'Sunday', openTime: '07:00', closeTime: '03:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=McDonald%27s+Ain+Diab+Casablanca',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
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
              { id: 'mcd-dessert-mcflurry', name: "McFlurry® (Oreo, KitKat, or M&M's)", description: 'Vanilla soft-serve ice cream blended with classic chocolate or cookie mix-ins.', price: 30, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'mcd-drink-mcfizz', name: 'McFizz®', description: 'Sparkling fruit refresher available in Passion Fruit or Mojito flavor.', price: 22, dietary: ['halal', 'vegan', 'vegetarian'] },
              { id: 'mcd-drink-hawaii', name: 'Small Hawaii™', description: 'Iconic Moroccan tropical soda served ice-cold.', price: 18, dietary: ['halal', 'vegan', 'vegetarian'] },
              { id: 'mcd-drink-soda', name: 'Small Coca-Cola® / Zero / Fanta / Sprite', description: 'Chilled 25cl fountain soft drink.', price: 16, dietary: ['halal', 'vegan', 'vegetarian'] }
            ]
          }
        ]
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Digital Kiosk Pricing', tagColor: 'money', tone: 'good', description: 'Transparent menu-board and digital kiosk pricing in MAD (Best Of combos ~62–83 MAD); pricier than local Moroccan street snacks, card and contactless accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Standardized, Busy Rush Cleanups', tagColor: 'water', tone: 'caution', description: 'Global chain food-safety standards, though high foot traffic during peak evenings and weekends can temporarily strain table and restroom upkeep.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: '100% Halal Certified Chain', tagColor: 'food', tone: 'good', description: "All beef and chicken served at McDonald's Morocco is 100% halal-certified; international fast-food menu rather than Moroccan dishes, completely dry.", state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Bustling Family Crowds', tagColor: 'alert', tone: 'caution', description: 'Air-conditioned dining room, McCafé, and Ain Diab ocean-view terrace; expect lively crowds and queues on weekends and evenings.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Kiosks Speed Up Ordering', tagColor: 'safety', tone: 'good', description: 'Self-order touchscreen kiosks streamline queues; peak-hour waits and occasional takeaway bag mix-ups can occur during rush periods.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-kfc-maarif',
    city: 'casablanca',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Grill & BBQ', 'International', 'Burger'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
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
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'grill',
        'halal',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'ac',
        'delivery',
        'step-free',
        'wheelchair-accessible',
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
      name: 'KFC Maarif',
      neighborhood: 'Maârif',
      description: 'Centrally located KFC on Boulevard Al Massira Al Khadra serving original recipe chicken buckets, spicy Zinger burgers, and family combo boxes.',
      customStory: 'Positioned in the heart of Maârif’s shopping avenue, this busy fast-food outlet serves shoppers and late-night locals until 01:00.',
      tip: 'Use the self-service digital kiosks at the entrance during peak shopping hours to skip front counter lines.',
      badge: 'local-favorite',
      bestDishes: [
        'Spicy Zinger Burger Combo',
        'Original Recipe 12-Piece Chicken Bucket',
        'Crispy Chicken Tenders with BBQ Sauce'
      ],
      pros: [
        'Quick counter service in the heart of Maarif shopping district',
        '100% halal-certified chicken',
        'Reliable delivery via Glovo and kfc.ma'
      ],
      cons: [
        'Limited seating during lunch rush',
        'Street parking in Maarif is notoriously scarce'
      ],
      knowBeforeYouGo: [
        'Arrive on foot or by taxi as parking along Bd Al Massira is tight.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '14:30–17:30 between lunch and evening shopping rushes',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Boulevard Al Massira Al Khadra, Maârif, Casablanca 20100',
        lat: 33.5844,
        lng: -7.6368
      },
      googleRating: 3.9,
      googleReviewCount: 3120,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 75,
      theforkRating: 3.5,
      theforkReviewCount: 20,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 3120,
      openTime: '11:00',
      closeTime: '01:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:00', closeTime: '01:00', isClosed: false },
        { day: 'Tuesday', openTime: '11:00', closeTime: '01:00', isClosed: false },
        { day: 'Wednesday', openTime: '11:00', closeTime: '01:00', isClosed: false },
        { day: 'Thursday', openTime: '11:00', closeTime: '01:00', isClosed: false },
        { day: 'Friday', openTime: '11:00', closeTime: '01:00', isClosed: false },
        { day: 'Saturday', openTime: '11:00', closeTime: '01:00', isClosed: false },
        { day: 'Sunday', openTime: '11:00', closeTime: '01:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=KFC+Al+Massira+Maarif+Casablanca',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://kfc.ma',
      instagram: 'https://instagram.com/kfc_maroc',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Chain Pricing', tagColor: 'money', tone: 'good', description: 'Standardized counter and kiosk pricing in MAD (~45–85 MAD combos) with cards and cash accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Busy Fast-Food Turnover', tagColor: 'water', tone: 'caution', description: 'Standardized franchise frying standards with high chicken turnover, though busy rushes can leave tables slow to clear.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: '100% Halal Fried Chicken', tagColor: 'food', tone: 'good', description: 'Certified halal international fried chicken chain rather than Moroccan food; strictly alcohol-free.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Tight Shopping-Strip Seating', tagColor: 'alert', tone: 'caution', description: 'Air-conditioned interior right on bustling Bd Al Massira; seating is tight and neighborhood parking is scarce.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Use Self-Order Kiosks', tagColor: 'safety', tone: 'good', description: 'Touchscreen kiosks speed up ordering; expect brief waits during peak Maârif shopping hours.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-burger-king-maarif',
    city: 'casablanca',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Grill & BBQ', 'International', 'Burger'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'family-friendly', 'step-free'],
      crowdLevel: 'bustling'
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
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'grill',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'wifi',
        'ac',
        'delivery',
        'family-friendly',
        'step-free',
        'wheelchair-accessible',
        'budget',
        'price-budget',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Burger King Maarif',
      neighborhood: 'Maârif',
      description: 'Flame-grilled Whopper hub on Boulevard Al Massira Al Khadra featuring two floors of modern air-conditioned dining and touch-screen ordering.',
      customStory: 'A spacious two-story anchor on Maârif’s commercial strip, offering a quieter upstairs level with outlets above the busy street floor.',
      tip: 'Head to the upstairs seating area which is significantly quieter and has power outlets for charging your phone.',
      badge: 'local-favorite',
      bestDishes: [
        'Double Whopper with Cheese Meal',
        'Steakhouse Burger with Crispy Onions',
        'King Fries with Melted Cheddar'
      ],
      pros: [
        'Flame-grilled halal beef patties',
        'Touch-screen ordering kiosks and Wi-Fi',
        'Spacious two-level air-conditioned seating'
      ],
      cons: [
        'Can get loud on weekend afternoons',
        'No dedicated parking lot'
      ],
      knowBeforeYouGo: [
        'Upstairs seating is calmer and offers wall outlets.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '14:30–18:00 or late night after 22:00',
      averageWaitMinutes: 8,
      exactAddressAndCoordinates: {
        address: 'Boulevard Al Massira Al Khadra, Maârif, Casablanca 20100',
        lat: 33.5847,
        lng: -7.6365
      },
      googleRating: 4.0,
      googleReviewCount: 2870,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 60,
      theforkRating: 3.5,
      theforkReviewCount: 15,
      restaurantguruRating: 4.0,
      restaurantguruReviewCount: 2870,
      openTime: '11:00',
      closeTime: '01:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:00', closeTime: '01:30', isClosed: false },
        { day: 'Tuesday', openTime: '11:00', closeTime: '01:30', isClosed: false },
        { day: 'Wednesday', openTime: '11:00', closeTime: '01:30', isClosed: false },
        { day: 'Thursday', openTime: '11:00', closeTime: '01:30', isClosed: false },
        { day: 'Friday', openTime: '11:00', closeTime: '01:30', isClosed: false },
        { day: 'Saturday', openTime: '11:00', closeTime: '01:30', isClosed: false },
        { day: 'Sunday', openTime: '11:00', closeTime: '01:30', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Burger+King+Al+Massira+Maarif+Casablanca',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://burgerking.ma',
      instagram: 'https://instagram.com/burgerkingmaroc',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Kiosk Pricing', tagColor: 'money', tone: 'good', description: 'Clearly posted menu-board and kiosk prices (~55–85 MAD combos) with cards and cash accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Standard Chain Hygiene', tagColor: 'water', tone: 'good', description: 'Consistent franchise food-safety standards with high burger turnover and clean kitchen prep.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: '100% Halal Flame-Grilled Chain', tagColor: 'food', tone: 'good', description: 'Certified halal American fast-food burgers rather than Moroccan cuisine; completely alcohol-free.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Two-Floor Seating + Outlets', tagColor: 'safety', tone: 'good', description: 'Spacious two-story AC dining room with quieter upstairs seats; street parking only in busy Maârif.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Fast Kiosk Turnaround', tagColor: 'safety', tone: 'good', description: 'Touchscreen kiosks make ordering quick; late-night hours run until 01:30.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-pizza-hut-maarif',
    city: 'casablanca',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual'],
      foodStyles: ['Italian', 'International', 'Pizza'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'budget', 'first-timer'],
      vibeTags: ['family-friendly', 'relaxed'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 9,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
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
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'ac',
        'delivery',
        'family-friendly',
        'step-free',
        'wheelchair-accessible',
        'budget',
        'price-budget',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Pizza Hut Maarif',
      neighborhood: 'Maârif',
      description: 'Established pizza parlor in Maârif offering signature thick pan pizzas, Cheesy Crust specials, and appetizers for dine-in, takeaway, and delivery.',
      customStory: 'A long-standing family favorite in Maârif for group pizza nights and weekday lunch combos.',
      tip: 'Check their weekday lunchtime promotions for bundled medium pizza and drink meal deals.',
      badge: 'local-favorite',
      bestDishes: [
        'Super Supreme Pan Pizza with Cheesy Crust',
        'Barbecue Chicken Pizza',
        'Garlic Bread with Melted Mozzarella'
      ],
      pros: [
        'Consistent signature thick pan pizza crust',
        'Generous cheese-stuffed crust options',
        'Fast neighborhood delivery'
      ],
      cons: [
        'Freshly baked pan pizzas take 20–25 minutes',
        'Interior decor is somewhat dated'
      ],
      knowBeforeYouGo: [
        'Allow 20–25 minutes for fresh pan-baked crust.',
        'Delivery available via pizzahut.ma and apps.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '12:30–14:30 for weekday lunch specials',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Maârif, Casablanca 20100',
        lat: 33.5841,
        lng: -7.6371
      },
      googleRating: 3.8,
      googleReviewCount: 2210,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 90,
      theforkRating: 3.5,
      theforkReviewCount: 25,
      restaurantguruRating: 3.8,
      restaurantguruReviewCount: 2210,
      openTime: '11:30',
      closeTime: '00:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:30', closeTime: '00:30', isClosed: false },
        { day: 'Tuesday', openTime: '11:30', closeTime: '00:30', isClosed: false },
        { day: 'Wednesday', openTime: '11:30', closeTime: '00:30', isClosed: false },
        { day: 'Thursday', openTime: '11:30', closeTime: '00:30', isClosed: false },
        { day: 'Friday', openTime: '11:30', closeTime: '00:30', isClosed: false },
        { day: 'Saturday', openTime: '11:30', closeTime: '00:30', isClosed: false },
        { day: 'Sunday', openTime: '11:30', closeTime: '00:30', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Pizza+Hut+Maarif+Casablanca',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212522989898',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://pizzahut.ma',
      instagram: 'https://instagram.com/pizzahut_maroc',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Menu & Deal Pricing', tagColor: 'money', tone: 'good', description: 'Printed franchise menu in MAD with good value weekday lunch combos and card acceptance.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Standardized Chain Prep', tagColor: 'water', tone: 'good', description: 'High-heat oven-baked pizzas and standardized franchise food-safety controls.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Halal American Pan Pizza', tagColor: 'food', tone: 'good', description: 'Classic American-style pan and cheesy-crust pizzas using halal toppings rather than Neapolitan artisan style; dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Casual Family Parlor', tagColor: 'safety', tone: 'good', description: 'Simple, air-conditioned family dining room; decor feels dated compared to newer trattorias.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: '20–25 Min Bake Time', tagColor: 'safety', tone: 'good', description: 'Friendly service; pan pizzas are baked fresh to order so allow 20–25 minutes or order ahead.', state: 'verified' }
    ],

    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 3.6, maxRating: 5 }
      ],
      reviews: [
        {
          id: 'ph-maarif-rev-1',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-09-05',
          source: 'Google Maps',
          rating: 5,
          sentiment: 'good',
          tags: ['Service', 'Cleanliness', 'Fast Food'],
          text: "Merci pour le service excellent et propre — c'était excellent, bravo pour le service."
        },
        {
          id: 'ph-maarif-rev-2',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-08-21',
          source: 'Restaurant Guru',
          rating: 3,
          sentiment: 'neutral',
          tags: ['Delivery', 'Location', 'Consistency'],
          text: "Convenient spot for quick pickups and combo deals, though some reviewers report delivery delays and inconsistent preparation during busy hours."
        }
      ]
    }
  },

  {
    id: 'eat-casablanca-dominos-gauthier',
    city: 'casablanca',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['friends', 'solo', 'family'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Italian', 'International', 'Pizza'],
      cuisineTags: ['international'],
      archetypeAffinity: ['modern-nomad', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'step-free'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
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
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'ac',
        'delivery',
        'step-free',
        'wheelchair-accessible',
        'budget',
        'price-budget',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: "Domino's Pizza Gauthier",
      neighborhood: 'Gauthier',
      description: "High-turnover carry-out and delivery hub on Rue Jean Jaurès in Gauthier, serving freshly baked thin-crust and pan pizzas, cheesy bread, and chicken wings.",
      customStory: 'Built around quick dispatch and late-night app promos, serving Gauthier residents and downtown hotel guests until 01:00.',
      tip: "Order online through the Domino's Maroc app for carry-out specials which frequently offer buy-one-get-one-free promos.",
      badge: 'local-favorite',
      bestDishes: [
        'Spicy Peppercorn Beef Pizza',
        'Stuffed Cheesy Bread with Jalapeños',
        'Buffalo Chicken Wings with Ranch'
      ],
      pros: [
        'Rapid 30-minute delivery dispatch across Gauthier and Maarif',
        'Great value on multi-pizza app deals',
        'Open until 01:00 AM'
      ],
      cons: [
        'Very small seating area designed primarily for carry-out',
        'Street parking is tough on Rue Jean Jaurès'
      ],
      knowBeforeYouGo: [
        'Best treated as delivery or carry-out rather than sit-down dining.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '20:00–00:30 for quick late-night pizza',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rue Jean Jaurès, Gauthier, Casablanca 20000',
        lat: 33.5906,
        lng: -7.6295
      },
      googleRating: 3.9,
      googleReviewCount: 1670,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 45,
      theforkRating: 3.5,
      theforkReviewCount: 15,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 1670,
      openTime: '11:00',
      closeTime: '01:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:00', closeTime: '01:00', isClosed: false },
        { day: 'Tuesday', openTime: '11:00', closeTime: '01:00', isClosed: false },
        { day: 'Wednesday', openTime: '11:00', closeTime: '01:00', isClosed: false },
        { day: 'Thursday', openTime: '11:00', closeTime: '01:00', isClosed: false },
        { day: 'Friday', openTime: '11:00', closeTime: '01:00', isClosed: false },
        { day: 'Saturday', openTime: '11:00', closeTime: '01:00', isClosed: false },
        { day: 'Sunday', openTime: '11:00', closeTime: '01:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Domino%27s+Pizza+Gauthier+Casablanca',
      reservationMethod: ['walk-in', 'phone', 'online'],
      reservationContact: '+212522202020',
      bookingUrl: 'https://dominos.ma',
      whatsappNumber: '',
      website: 'https://dominos.ma',
      instagram: 'https://instagram.com/dominos_maroc',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed App & Deal Pricing', tagColor: 'money', tone: 'good', description: 'Transparent MAD pricing with frequent multi-pizza app promotions and card support.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean High-Heat Dispatch', tagColor: 'water', tone: 'good', description: 'Standardized franchise oven prep and sealed delivery boxes with brisk ingredient turnover.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Halal Delivery Pizza Chain', tagColor: 'food', tone: 'good', description: 'American-style delivery pizza with halal beef/chicken toppings; strictly dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Carry-Out Counter Only', tagColor: 'alert', tone: 'caution', description: 'Tiny storefront on Rue Jean Jaurès intended for takeaway and delivery, not lingering sit-down meals.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Fast 30-Min Dispatch', tagColor: 'safety', tone: 'good', description: 'Reliable rapid prep and delivery across Gauthier and Maârif until 01:00.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-table-iii',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'business-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'hidden-gem', 'romantic'],
      foodStyles: ['Mediterranean', 'Seafood', 'International'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'luxury', 'culture'],
      vibeTags: ['intimate', 'quiet', 'romantic', 'hidden-gem'],
      crowdLevel: 'quiet'
    },

    filter: {
      pricePerPerson: 110,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'closed',
      closedDays: ['sunday'],
      seatingTypes: ['indoor'],
      paymentMethods: ['credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'seafood',
        'halal',
        'alcohol',
        'lunch',
        'dinner',
        'wifi',
        'ac',
        'beach',
        'parking',
        'couple',
        'hidden-gem'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Table III',
      neighborhood: 'Ain Diab',
      description: "Morocco's culinary masterpiece by Michelin-starred Chef Fayçal Bettioui, voted Best Restaurant in Morocco and ranked in MENA's 50 Best for its visionary seafood-driven tasting menus.",
      customStory: 'With only a handful of tables in Ain Diab, Chef Fayçal Bettioui blends international Michelin discipline with Moroccan Atlantic catches and rare local terroir.',
      tip: 'Reservations must be booked well in advance; Tue–Sat also serves lunch (12:30–15:00), while Monday is dinner-only.',
      badge: 'splurge',
      bestDishes: [
        'Charcoal-Kissed Oualidia Langoustine',
        'Line-Caught Atlantic Turbot with Brown Butter Sabayon',
        'A5 Wagyu with Moroccan Truffle Reduction'
      ],
      pros: [
        'Culinary peak of Casablanca gastronomy (4.9★ across 300+ reviews)',
        'Discreet, intimate setting where Chef Fayçal finishes dishes tableside',
        'Exceptional sommelier pairings and private tasting ambiance'
      ],
      cons: [
        'Very high luxury price tier (~1,000–1,400+ MAD/person)',
        'Closed Sundays; limited seating requires booking weeks ahead'
      ],
      knowBeforeYouGo: [
        'Mon 19:30–23:00; Tue–Fri 12:30–15:00 & 19:30–23:00; Sat 12:30–15:30 & 19:30–23:00; closed Sundays.',
        'Direct booking phone/WhatsApp: +212668846084.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '20:00–22:30 for full tasting menu dinner',
      averageWaitMinutes: 0,
      exactAddressAndCoordinates: {
        address: 'Ain Diab, Casablanca 20180',
        lat: 33.5885,
        lng: -7.6805
      },
      googleRating: 4.9,
      googleReviewCount: 302,
      tripadvisorRating: 4.9,
      tripadvisorReviewCount: 110,
      theforkRating: 4.9,
      theforkReviewCount: 80,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 270,
      openTime: '12:30',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '19:30', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:30', closeTime: '23:00', isClosed: true }
      ],
      seasonalHoursNote: 'Closed Sundays; Tue–Sat midday break 15:00/15:30–19:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Table+III+Casablanca+Ain+Diab',
      reservationMethod: ['phone', 'website', 'whatsapp'],
      reservationContact: '+212668846084',
      bookingUrl: 'https://table3casablanca.com',
      whatsappNumber: '+212668846084',
      website: 'https://table3casablanca.com',
      instagram: 'https://instagram.com/table3casablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 't3-tasting-menus',
            title: 'Menus Dégustation',
            titleEn: 'Tasting & Set Menus',
            description: 'Seasonal fine-dining menus by Chef Fayçal Bettioui; courses change with the Atlantic catch.',
            items: [
              { id: 't3-menu-decouverte', name: 'Menu Découverte', nameEn: 'Discovery Menu (3 Courses)', description: 'Seasonal starter, main course, and dessert.', price: 590, isSignature: true },
              { id: 't3-menu-degustation', name: 'Menu Dégustation (6 Services)', nameEn: '6-Course Tasting Menu', description: 'Six-course culinary journey served for the whole table.', price: 900, isSignature: true },
              { id: 't3-wine-pairing', name: 'Accord Mets et Vins', nameEn: 'Wine Pairing', description: 'Curated sommelier wine pairing matched to the tasting courses.', price: 450 }
            ]
          },
          {
            id: 't3-starters',
            title: 'Entrées',
            titleEn: 'Starters & Small Plates',
            description: 'À la carte seasonal starters (availability varies).',
            items: [
              { id: 't3-tataki-boeuf', name: 'Tataki de Bœuf', nameEn: 'Beef Tataki', description: 'Seared beef tataki finished with bright ponzu sauce.', price: 150, dietary: ['dairy-free'] },
              { id: 't3-burrata', name: 'Burrata Pêche & Basilic', nameEn: 'Burrata, Peach & Basil', description: 'Creamy burrata paired with ripe peach and fresh basil.', price: 160, dietary: ['vegetarian', 'gluten-free'] },
              { id: 't3-crab-cake', name: 'Crab Cake', nameEn: 'Crab Cake', description: 'Golden crab cake served with whole-grain mustard and frisée salad.', price: 160 },
              { id: 't3-thon-dashi', name: 'Thon, Avocat & Dashi Tomate', nameEn: 'Tuna, Avocado & Tomato Dashi', description: 'Fresh Atlantic tuna paired with creamy avocado and chilled tomato dashi.', price: 170, isSignature: true, dietary: ['gluten-free', 'dairy-free'] }
            ]
          },
          {
            id: 't3-mains',
            title: 'Plats Principaux',
            titleEn: 'Main Courses',
            description: 'Precision-cooked seafood, poultry, and seasonal truffle plates.',
            items: [
              { id: 't3-gnocchi-truffe', name: 'Gnocchi Champignons & Truffe d\'Été', nameEn: 'Mushroom & Summer Truffle Gnocchi', description: 'Pillow-soft gnocchi with seasonal mushrooms and summer truffle.', price: 200, dietary: ['vegetarian'] },
              { id: 't3-poulet-morilles', name: 'Poulet Fermier aux Morilles', nameEn: 'Free-Range Chicken & Morels', description: 'Roasted farm chicken served with wild morels and rich poultry jus.', price: 260, dietary: ['gluten-free'] },
              { id: 't3-filet-bar', name: 'Filet de Bar au Yuzu', nameEn: 'Sea Bass Fillet with Yuzu Beurre Blanc', description: 'Crisp-skin sea bass with sweet green peas and yuzu beurre blanc.', price: 280, isSignature: true, dietary: ['gluten-free'] },
              { id: 't3-paleron-boeuf', name: 'Paleron de Bœuf Confit', nameEn: 'Confit Beef Chuck & Celery', description: 'Slow-cooked tender beef chuck paired with silky celery purée.', price: 280, dietary: ['gluten-free'] }
            ]
          }
        ]
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Michelin Tasting Tier', tagColor: 'alert', tone: 'caution', description: 'Top-tier gastronomic tasting menu (~1,000–1,500+ MAD/person with pairings); fixed transparent courses and card payment.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Michelin-Grade Hygiene', tagColor: 'water', tone: 'good', description: 'Exemplary open-kitchen sourcing of wild Atlantic langoustines, turbot, and artisanal seasonal produce.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Visionary Moroccan-Coastal', tagColor: 'food', tone: 'good', description: "Modern Michelin-caliber tasting menus rooted in Moroccan seafood terroir (MENA's 50 Best); serves fine wines.", state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Intimate Confidential Room', tagColor: 'safety', tone: 'good', description: 'Whisper-quiet, intimate salon with minimal covers and private parking; smart-elegant attire advised.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Book Weeks Ahead', tagColor: 'safety', tone: 'good', description: 'Chef-led precision pacing with personal tableside finishing; closed Sundays, reservation strictly mandatory.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-bleu-four-seasons',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'business-friendly', 'family', 'seniors', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'seafood', 'romantic'],
      foodStyles: ['Seafood', 'Mediterranean', 'Grill & BBQ'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'luxury', 'first-timer'],
      vibeTags: ['sunset-view', 'romantic', 'step-free', 'relaxed'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 70,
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
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'seafood',
        'grill',
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'lunch',
        'dinner',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'beach',
        'parking',
        'step-free',
        'wheelchair-accessible',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Bleu',
      neighborhood: 'Ain Diab',
      description: 'Signature oceanfront gastronomic pavilion at Four Seasons Hotel Casablanca, designed with nautical curved wood, an open charcoal grill, and an Atlantic-facing terrace.',
      customStory: 'Anchoring Four Seasons’ oceanfront wing at Anfa Place, Bleu combines five-star resort polish with wood-fired Atlantic seafood and cozy terrace fire pits.',
      tip: 'Request an outdoor terrace table adjacent to the circular fire pit for sunset drinks followed by wood-fired Atlantic lobster.',
      badge: 'splurge',
      bestDishes: [
        'Wood-Fired Atlantic Sea Bass with Local Citrus',
        'Chilled Dakhla Oysters with Chermoula Mignonette',
        'Charcoal-Grilled Prime Tomahawk'
      ],
      pros: [
        'Unobstructed panoramic Atlantic coastline vistas',
        'Five-star Four Seasons service standard and valet parking',
        'Open-air terrace with fire pits and full wheelchair accessibility'
      ],
      cons: ['High 5-star resort price tier', 'Reservations strongly recommended on weekends'],
      knowBeforeYouGo: [
        'Breakfast 06:30–10:30; Lunch 12:30–15:30; Dinner 19:00–23:00.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '18:30–21:30 for sunset terrace dining',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Four Seasons Hotel Casablanca, Anfa Place Living Resort, Bd de la Corniche, Ain Diab, Casablanca 20050',
        lat: 33.5964,
        lng: -7.6657
      },
      googleRating: 4.4,
      googleReviewCount: 420,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 280,
      theforkRating: 4.4,
      theforkReviewCount: 110,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 420,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Bleu+Four+Seasons+Hotel+Casablanca',
      reservationMethod: ['phone', 'website', 'email'],
      reservationContact: '+212529073700',
      bookingUrl: 'https://www.fourseasons.com/casablanca/dining/restaurants/bleu/',
      whatsappNumber: '',
      website: 'https://www.fourseasons.com/casablanca/dining/restaurants/bleu/',
      instagram: 'https://instagram.com/fscasablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: '5-Star Four Seasons Pricing', tagColor: 'alert', tone: 'caution', description: 'Luxury resort pricing (~600–950 MAD/person); transparent hotel billing with all cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Global 5-Star Standards', tagColor: 'water', tone: 'good', description: 'Four Seasons international kitchen hygiene across chilled Dakhla oysters, wood-fired fish, and purified water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Mediterranean Coastal Grill', tagColor: 'food', tone: 'good', description: 'Refined coastal Mediterranean and open-fire steak/seafood menu with local citrus notes; serves alcohol.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Ocean Terrace & Fire Pits', tagColor: 'safety', tone: 'good', description: 'Refined nautical dining room and breezy ocean terrace with fire pits, Wi-Fi, valet, and full step-free access.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Anticipatory Resort Service', tagColor: 'safety', tone: 'good', description: 'Seamless five-star service from breakfast through dinner; reserve terrace seats ahead on weekends.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-le-pilotis',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'large-groups'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'fine-dining', 'seafood'],
      foodStyles: ['Seafood', 'Mediterranean', 'French-Moroccan'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['sensory-seeker', 'social-collector', 'luxury-curator', 'luxury', 'culture'],
      vibeTags: ['bustling', 'sunset-view', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 45,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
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
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'seafood',
        'fine',
        'price-premium',
        'halal',
        'alcohol',
        'lunch',
        'dinner',
        'late-night',
        'terrace',
        'sunset-view',
        'wifi',
        'beach',
        'parking',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Le Pilotis',
      neighborhood: 'Ain Diab',
      description: 'Iconic oceanfront seafood institution within Tahiti Beach Club, built on pilings directly suspended over the crashing waves of the Atlantic.',
      customStory: 'Perched on wooden pilings directly above the rocky surf at Tahiti Beach Club, Le Pilotis lets diners pick fresh whole fish straight off its crushed-ice counter.',
      tip: 'Book an ocean-edge table during high tide for the sensation of dining right over the surging surf, and confirm per-kilo whole fish pricing.',
      badge: 'local-favorite',
      bestDishes: [
        'Royal Seafood Plateau with Oysters, Crab, and Gambas',
        'Wood-Fired Whole Sea Bream with Sea Salt',
        'Spanish-Style Seafood Paella for Two'
      ],
      pros: [
        'Unbeatable proximity to crashing Atlantic waves',
        'Fresh catches selected right off the crushed-ice display',
        'Lively social Corniche ambiance with valet parking'
      ],
      cons: [
        'Sea spray can hit terrace tables on windy days',
        'Higher pricing and weekend valet queues'
      ],
      knowBeforeYouGo: [
        'Weekdays run split shifts (12:00–16:00 & 19:00–00:00); weekends continuous.',
        'Check per-weight prices when selecting whole fish off the ice.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '13:00–15:30 for oceanfront lunch',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Tahiti Beach Club, Boulevard de la Corniche, Ain Diab, Casablanca 20180',
        lat: 33.5918,
        lng: -7.6768
      },
      googleRating: 3.9,
      googleReviewCount: 454,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 420,
      theforkRating: 4.0,
      theforkReviewCount: 160,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 980,
      openTime: '12:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Mon–Fri midday break 16:00–19:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Pilotis+Tahiti+Beach+Club+Casablanca',
      reservationMethod: ['phone', 'whatsapp', 'walk-in'],
      reservationContact: '+212522798025',
      bookingUrl: '',
      whatsappNumber: '+212661334455',
      website: 'https://tahitibeachcasa.ma',
      instagram: 'https://instagram.com/lepilotisbytbc',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'pilotis-seafood-highlights',
            title: 'Spécialités de la Mer & Fusion',
            titleEn: 'Seafood & Fusion Specialties',
            description: 'Indicative menu highlights at Le Pilotis (Tahiti Beach Club). Exact daily prices vary by catch weight; average meal spend is roughly 200–400+ MAD per person.',
            items: [
              { id: 'pilotis-oysters', name: 'Huîtres Fraîches', nameEn: 'Fresh Atlantic Oysters', description: 'Chilled oysters served on crushed ice from the oceanfront bar.', price: 140, dietary: ['gluten-free', 'dairy-free'], portionNotes: 'Indicative price — confirm daily catch board' },
              { id: 'pilotis-grilled-octopus', name: 'Poulpe Grillé', nameEn: 'Grilled Octopus', description: 'Char-grilled Atlantic octopus with Mediterranean herbs.', price: 220, isSignature: true, dietary: ['gluten-free'], portionNotes: 'Indicative price — confirm daily catch board' },
              { id: 'pilotis-sole-meuniere', name: 'Sole Meunière', nameEn: 'Sole Meunière', description: 'Classic whole sole pan-seared in lemon butter.', price: 260, isSignature: true, dietary: ['gluten-free'], portionNotes: 'Indicative price — confirm weight rate' },
              { id: 'pilotis-ceviche', name: 'Ceviche & Tataki', nameEn: 'Fish Ceviche & Tataki', description: 'Citrus-cured seafood ceviche and seared tataki fusion plates.', price: 180, dietary: ['gluten-free', 'dairy-free'], portionNotes: 'Indicative price' },
              { id: 'pilotis-poke-sushi', name: 'Sushi & Poke Bowls', nameEn: 'Sushi Platters & Poke Bowls', description: 'Fresh Asian-fusion sushi selections and poke bowls.', price: 190, portionNotes: 'Indicative price' },
              { id: 'pilotis-pavlova', name: 'Pavlova & Sorbet Yuzu', nameEn: 'Pavlova & Yuzu Sorbet', description: 'Crisp meringue dessert paired with bright citrus-yuzu sorbet.', price: 95, dietary: ['vegetarian', 'gluten-free'], portionNotes: 'Indicative price' }
            ]
          }
        ]
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Confirm Fish Weight Pricing', tagColor: 'alert', tone: 'caution', description: 'Upscale Corniche pricing (~400–600 MAD/person); always confirm per-100g/kilo rates when selecting whole fish off the ice display.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fresh Ice-Display Seafood', tagColor: 'water', tone: 'good', description: 'Daily whole Atlantic catches, oysters, and shellfish inspected visibly on the crushed-ice display.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Mediterranean Beach-Club Seafood', tagColor: 'food', tone: 'good', description: 'Classic salt-baked fish, seafood plateaus, and paellas tailored to seaside dining; serves wine and beer.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Over-Water Deck, Breezy Surf', tagColor: 'alert', tone: 'caution', description: 'Thrilling deck built directly above crashing Atlantic waves; sea spray and brisk wind can hit outer tables.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Busy Sunday Valet', tagColor: 'safety', tone: 'good', description: 'Seasoned beach-club staff; allow extra time for Tahiti Beach Club valet queues on sunny weekends.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-relais-de-paris-ain-diab',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['business-friendly', 'couple', 'family'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'casual', 'bistro'],
      foodStyles: ['French-Moroccan', 'Grill & BBQ', 'Steakhouse'],
      cuisineTags: ['international'],
      archetypeAffinity: ['luxury-curator', 'social-collector', 'luxury', 'first-timer'],
      vibeTags: ['bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 42,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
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
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'steakhouse',
        'grill',
        'halal',
        'alcohol',
        'lunch',
        'dinner',
        'terrace',
        'wifi',
        'ac',
        'beach',
        'parking',
        'step-free',
        'wheelchair-accessible',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Le Relais de Paris',
      neighborhood: 'Ain Diab',
      description: 'Prestigious Parisian brasserie inside Villa Blanca Urban Hotel, renowned for its legendary sliced entrecôte served over a warming burner with secret herb butter sauce and crispy frites.',
      customStory: 'Bringing the beloved Parisian single-formula entrecôte tradition to Ain Diab, Le Relais de Paris anchors the Villa Blanca dining complex.',
      tip: "The signature entrecôte formula comes with an unlimited second serving of warm crispy shoestring fries—don't hesitate to ask for more.",
      badge: 'local-favorite',
      bestDishes: [
        'Sliced Charolais Entrecôte with Signature Secret Sauce',
        'Burgundy Escargots in Parsley Garlic Butter',
        'Warm Molten Chocolate Fondant'
      ],
      pros: [
        'Iconic signature herb-butter entrecôte formula with unlimited frites',
        'Refined Parisian brasserie decor with Villa Blanca valet parking',
        'Full bar and wine selection'
      ],
      cons: [
        'Menu is heavily focused on beef with minimal seafood/vegetarian dishes',
        'Can feel crowded at peak dinner hours'
      ],
      knowBeforeYouGo: [
        'Reserve ahead for weekend dinner.',
        'Valet parking available at Villa Blanca.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '13:00–15:00 or 20:30–22:30',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Villa Blanca Urban Hotel, Boulevard de la Corniche, Ain Diab, Casablanca 20180',
        lat: 33.5952,
        lng: -7.6685
      },
      googleRating: 4.2,
      googleReviewCount: 1450,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 650,
      theforkRating: 4.2,
      theforkReviewCount: 280,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 1450,
      openTime: '12:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Relais+de+Paris+Villa+Blanca+Casablanca',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212522368796',
      bookingUrl: 'https://www.villablanca.ma',
      whatsappNumber: '',
      website: 'https://www.villablanca.ma',
      instagram: 'https://instagram.com/relaisdepariscasablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Formula Pricing', tagColor: 'money', tone: 'good', description: 'Clear brasserie menu in MAD (~350–500 MAD/person with wine and dessert); includes unlimited second round of fries.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: '4-Star Hotel Kitchen', tagColor: 'water', tone: 'good', description: 'High-turnover Charolais halal beef and clean Villa Blanca Urban Hotel kitchen standards.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Classic Parisian Entrecôte', tagColor: 'food', tone: 'good', description: 'Faithful Parisian single-steak brasserie concept; limited options for vegetarians or seafood-only diners.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Lively Brasserie Salon', tagColor: 'safety', tone: 'good', description: 'Fashionable, bustling Parisian bistro inside Villa Blanca with AC, step-free access, and hotel valet.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Efficient Brasserie Pace', tagColor: 'safety', tone: 'good', description: 'Fast, practiced waitstaff familiar with the signature two-service meat presentation.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-le-loubnane',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['family', 'couple', 'friends', 'large-groups'],
      mealTypes: ['dinner', 'late-night'],
      experienceTypes: ['traditional', 'fine-dining', 'lounge'],
      foodStyles: ['Middle Eastern', 'Mediterranean'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'luxury-curator', 'culture', 'luxury'],
      vibeTags: ['live-music', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 40,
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'halal',
        'vegetarian',
        'alcohol',
        'dinner',
        'late-night',
        'live-music',
        'wifi',
        'ac',
        'beach',
        'parking',
        'step-free',
        'wheelchair-accessible',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Le Loubnane',
      neighborhood: 'Ain Diab',
      description: "Casablanca's premier upscale Lebanese dining room inside Villa Blanca, serving authentic cold and warm Levantine mezzes, grilled skewers, and weekend oriental live music.",
      customStory: 'Combining Moorish-Levantine arches with Beirut culinary craft, Le Loubnane is a late-evening hub for shared mezze feasts along the Corniche.',
      tip: 'Order the Mezze Dégustation platter for two to sample their creamy labneh, fresh tabbouleh, and hot sambousek.',
      badge: 'local-favorite',
      bestDishes: [
        'Assorted Cold and Hot Mezze Platter',
        'Char-Grilled Lamb Mashawi Skewers',
        'Mouhalabieh with Crushed Pistachios and Orange Blossom'
      ],
      pros: [
        'Authentic Beirut chef recipes and generous shareable mezze',
        'Sophisticated Moorish-Levantine interior design',
        'Valet parking and lively weekend oriental music'
      ],
      cons: ['Evening dinner only', 'Atmosphere gets loud on weekend nights'],
      knowBeforeYouGo: [
        'Dinner only (19:30–01:00).',
        'Ideal for sharing multiple mezze plates in groups.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '21:00–23:30 for dinner and oriental ambiance',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Villa Blanca Urban Hotel, Boulevard de la Corniche, Ain Diab, Casablanca 20180',
        lat: 33.5951,
        lng: -7.6687
      },
      googleRating: 4.3,
      googleReviewCount: 890,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 380,
      theforkRating: 4.2,
      theforkReviewCount: 140,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 890,
      openTime: '19:30',
      closeTime: '01:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '19:30', closeTime: '01:00', isClosed: false },
        { day: 'Tuesday', openTime: '19:30', closeTime: '01:00', isClosed: false },
        { day: 'Wednesday', openTime: '19:30', closeTime: '01:00', isClosed: false },
        { day: 'Thursday', openTime: '19:30', closeTime: '01:00', isClosed: false },
        { day: 'Friday', openTime: '19:30', closeTime: '01:00', isClosed: false },
        { day: 'Saturday', openTime: '19:30', closeTime: '01:00', isClosed: false },
        { day: 'Sunday', openTime: '19:30', closeTime: '01:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Loubnane+Villa+Blanca+Casablanca',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212522368796',
      bookingUrl: 'https://www.villablanca.ma',
      whatsappNumber: '',
      website: 'https://www.villablanca.ma',
      instagram: 'https://instagram.com/villablancacasablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Upscale Mezze Pricing', tagColor: 'alert', tone: 'caution', description: 'Hotel-tier Lebanese pricing (~350–500 MAD/person once mezze plates and drinks add up); cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Hotel Kitchen', tagColor: 'water', tone: 'good', description: 'Clean Villa Blanca kitchen standards across fresh cold mezze herbs, dips, and charcoal-grilled skewers.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Authentic Beirut Mezze', tagColor: 'food', tone: 'good', description: 'Genuine Lebanese mezze, kibbeh, and grilled mashawi rather than Moroccan cuisine; serves wine and arak.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Festive Weekend Music', tagColor: 'alert', tone: 'caution', description: 'Ornate air-conditioned lounge with valet parking; turns lively and loud on Friday/Saturday nights.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Dinner Only (19:30+)', tagColor: 'safety', tone: 'good', description: 'Warm, hospitable service accustomed to large group mezze tables; book ahead for weekends.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-cafe-bianca',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'couple', 'solo', 'family', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'afternoon-tea', 'dinner'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Italian', 'Mediterranean', 'Cafe & Pastry'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'first-timer', 'nomad'],
      vibeTags: ['sunset-view', 'bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'cafe-pastry',
        'cafes-tea',
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'brunch',
        'lunch',
        'afternoon-tea',
        'dinner',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'beach',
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
      name: 'Café Bianca',
      neighborhood: 'Ain Diab',
      description: 'Fashionable all-day ocean-facing Italian bistro and terrace lounge at Villa Blanca, famous for scenic breakfasts, artisanal pastas, and sunset aperitifs.',
      customStory: 'Facing directly onto the Ain Diab boardwalk, Café Bianca is a classic Casablanca people-watching spot from 07:00 espresso to evening aperitivo.',
      tip: 'Come between 09:00 and 11:30 for calm morning ocean-air coffee before the busy midday terrace crowd arrives.',
      badge: 'local-favorite',
      bestDishes: [
        "Rigatoni all'Amatriciana with Fresh Burrata",
        'Thin-Crust Truffle Carpaccio Pizza',
        'Bianca Homemade Tiramisu'
      ],
      pros: [
        'Prime sun-drenched terrace overlooking the Corniche and sea',
        'Open continuously from 07:00 to 23:00',
        'Lively, cosmopolitan Casablanca crowd with valet parking'
      ],
      cons: [
        'Mixed recent service speed reviews during busy peaks (3.7★ Google)',
        'Terrace fills up rapidly by noon on weekends'
      ],
      knowBeforeYouGo: [
        'Best for morning coffee, brunch, and drinks rather than rushed peak lunches.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '09:00–11:30 for morning terrace coffee',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Villa Blanca Urban Hotel, Boulevard de la Corniche, Ain Diab, Casablanca 20180',
        lat: 33.595,
        lng: -7.6686
      },
      googleRating: 3.7,
      googleReviewCount: 1512,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 890,
      theforkRating: 4.1,
      theforkReviewCount: 340,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 2350,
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
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Bianca+Villa+Blanca+Casablanca',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212522397161',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://www.villablanca.ma',
      instagram: 'https://instagram.com/cafebiancacasablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Corniche Café Pricing', tagColor: 'money', tone: 'good', description: 'Clear printed café-bistro prices (~150–260 MAD/person for meals, ~35–55 MAD coffees); cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Hotel-Front Kitchen', tagColor: 'water', tone: 'good', description: 'Reliable Villa Blanca hotel kitchen standards across fresh salads, Italian pastas, and coffees.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Italian Bistro & Aperitivo', tagColor: 'food', tone: 'good', description: 'Cosmopolitan Italian pastas, pizzas, and breakfasts rather than Moroccan specialties; serves alcohol.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Sunlit Sea-Facing Terrace', tagColor: 'safety', tone: 'good', description: 'Stylish Corniche terrace ideal for people-watching and ocean air, though crowded at weekend midday.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Slow at Weekend Peaks', tagColor: 'alert', tone: 'caution', description: 'Recent reviews (3.7★) frequently cite slow wait times and distracted staff during busy weekend rushes.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-la-paillote',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'couple', 'large-groups'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['casual', 'beach-club', 'lounge'],
      foodStyles: ['Mediterranean', 'Seafood', 'International'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'adventure', 'nomad'],
      vibeTags: ['bustling', 'sunset-view', 'live-music', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 32,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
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
      ramadanFriendly: 'closed',
      closedDays: [],
      seatingTypes: ['outdoor', 'terrace', 'beachfront'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'seafood',
        'halal',
        'vegetarian',
        'alcohol',
        'cocktails',
        'lunch',
        'dinner',
        'drinks',
        'terrace',
        'sunset-view',
        'live-music',
        'wifi',
        'beach',
        'parking',
        'fine',
        'price-premium'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'La Paillote',
      neighborhood: 'Ain Diab',
      description: 'Bustling seaside beach-club restaurant inside Tahiti Beach Club, pairing fresh grilled catches, refreshing salads, and cocktails beside outdoor saltwater pools.',
      customStory: 'Set under thatched parasols inside Tahiti Beach Club, La Paillote brings festive summer poolside lunch energy to Ain Diab.',
      tip: 'Reserve a sunbed by the adult pool for warm afternoons to combine lunch with a swim; watch out for club entry fees on summer weekends.',
      badge: 'local-favorite',
      bestDishes: [
        'Grilled King Gambas with Garlic Butter',
        'Crispy Calamari Fritti with Tartar Dip',
        'Mediterranean Caesar Salad with Chicken'
      ],
      pros: [
        'Direct sandy beach and saltwater pool access',
        'Lively weekend DJ sets and beach-club energy',
        'Open-air sea breeze setting with valet parking'
      ],
      cons: [
        'Seasonal beach-club ambiance gets noisy when weekend DJs start',
        'Mixed recent service/value feedback (3.6★ Google)'
      ],
      knowBeforeYouGo: [
        'Beach club admission fees may apply separately if using pools/loungers.',
        'Closed during Ramadan daytime.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '13:00–17:00 for sunny poolside lunch',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Tahiti Beach Club, Boulevard de la Corniche, Ain Diab, Casablanca 20180',
        lat: 33.5919,
        lng: -7.6766
      },
      googleRating: 3.6,
      googleReviewCount: 1091,
      tripadvisorRating: 3.9,
      tripadvisorReviewCount: 310,
      theforkRating: 3.9,
      theforkReviewCount: 95,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 1250,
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
      seasonalHoursNote: 'Peak energy June–September; closed during Ramadan daytime.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Paillote+Tahiti+Beach+Casablanca',
      reservationMethod: ['phone', 'whatsapp'],
      reservationContact: '+212522798364',
      bookingUrl: '',
      whatsappNumber: '+212682277536',
      website: 'https://tahitibeachcasa.ma',
      instagram: 'https://instagram.com/tahitibeachclub',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Beach-Club Premium + Entry', tagColor: 'alert', tone: 'caution', description: 'Beach-club pricing (~280–420 MAD/person); check whether separate Tahiti Beach Club pool/sunbed fees apply.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Standard Resort Kitchen', tagColor: 'water', tone: 'good', description: 'Fresh grilled prawns, calamari, and salads prepared for busy daytime pool crowds.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Beach-Club Mediterranean', tagColor: 'food', tone: 'good', description: 'Relaxed seaside salads, grilled fish, and cocktails rather than traditional Moroccan dishes.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Loud Poolside DJ Scene', tagColor: 'alert', tone: 'caution', description: 'Open-air seaside pools and thatched shade; turns loud and party-heavy on sunny weekend afternoons.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Slow Summer Rush Pace', tagColor: 'alert', tone: 'caution', description: 'Reviews (3.6★) note slow service during crowded summer weekends; WhatsApp reservation helps.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-anatolia-steakhouse',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['family', 'friends', 'large-groups', 'couple', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['fine-dining', 'casual'],
      foodStyles: ['Grill & BBQ', 'Middle Eastern', 'Steakhouse'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'first-timer', 'luxury'],
      vibeTags: ['bustling', 'family-friendly', 'sunset-view', 'step-free'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 48,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'steakhouse',
        'grill',
        'fine',
        'price-premium',
        'halal',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'beach',
        'parking',
        'family-friendly',
        'step-free',
        'wheelchair-accessible',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Anatolia Premium Steakhouse',
      neighborhood: 'Ain Diab',
      description: 'High-end Turkish steakhouse at Anfa Place Living Resort on the Corniche, famed for dry-aged beef, tableside carving fire shows, and an alcohol-free beachfront terrace.',
      customStory: 'Bringing Turkish showmanship and dry-aged meat lockers to the Anfa Place beachfront, Anatolia is a celebratory favorite for dry family steak nights.',
      tip: 'Order the signature Butter-Basted Tomahawk or Sliced Asado for an interactive tableside fire show.',
      badge: 'local-favorite',
      bestDishes: [
        'Dry-Aged Tomahawk Steak with Herb Butter',
        'Traditional Turkish Lamb Köfte with Spiced Rice',
        'Pistachio Baklava with Maras Ice Cream'
      ],
      pros: [
        '100% halal-certified and family-friendly alcohol-free atmosphere',
        'Theatrical tableside carving and flame presentation',
        'Direct seafront terrace overlooking the beach with mall parking'
      ],
      cons: [
        'Strictly dry (no wine or beer served)',
        'Premium steakhouse pricing with few vegetarian options'
      ],
      knowBeforeYouGo: [
        'Mall parking available underground at Anfa Place.',
        'Share larger Tomahawk cuts for better per-person value.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '20:00–22:30 for dinner and tableside shows',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Anfa Place Living Resort, Boulevard de la Corniche, Ain Diab, Casablanca 20050',
        lat: 33.596,
        lng: -7.665
      },
      googleRating: 4.2,
      googleReviewCount: 880,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 190,
      theforkRating: 4.1,
      theforkReviewCount: 75,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 880,
      openTime: '12:00',
      closeTime: '01:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '01:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '01:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '01:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '01:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '01:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '01:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '01:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Anatolia+Premium+Steakhouse+Casablanca',
      reservationMethod: ['phone', 'whatsapp'],
      reservationContact: '+212522796000',
      bookingUrl: '',
      whatsappNumber: '+212661556677',
      website: 'https://anatoliasteakhouse.ma',
      instagram: 'https://instagram.com/anatoliapremiumsteakhouse',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Premium Dry-Aged Cuts', tagColor: 'alert', tone: 'caution', description: 'High steakhouse pricing (~400–650 MAD/person, higher for gold/tomahawk platters); clearly priced menu and cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Certified Halal Aging Locker', tagColor: 'water', tone: 'good', description: 'Modern Anfa Place kitchen with controlled dry-aging meat cabinets and attentive table hygiene.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Turkish Show Steakhouse', tagColor: 'food', tone: 'good', description: 'Nusr-Et-inspired Turkish grill and baklava experience; 100% halal-certified and strictly alcohol-free.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Lively Seafront Terrace', tagColor: 'safety', tone: 'good', description: 'Accessible Anfa Place beachfront terrace with AC, Wi-Fi, underground parking, and festive fire shows.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Interactive Server Shows', tagColor: 'safety', tone: 'good', description: 'Energetic staff trained in tableside meat slicing; WhatsApp booking helpful for large family tables.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-homu-anfa-superieur',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'business-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'hidden-gem', 'romantic'],
      foodStyles: ['International', 'Seafood', 'Italian', 'Sushi', 'Fusion'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'quiet-mystic', 'modern-nomad', 'luxury', 'nomad'],
      vibeTags: ['intimate', 'quiet', 'hidden-gem', 'courtyard'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 48,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'terrace', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'seafood',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'terrace',
        'courtyard',
        'wifi',
        'ac',
        'parking',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Homu',
      neighborhood: 'Anfa Supérieur',
      description: 'Sophisticated Japanese-Italian fusion restaurant set inside an architect-designed private villa on Avenue de Nice in Anfa Supérieur, celebrating inventive sushi, Robata, and truffle infusions.',
      customStory: 'Designed by Amine Mekouar inside a quiet residential villa in leafy Anfa Supérieur, Homu blends wood, marble, and bamboo into an intimate dining retreat.',
      tip: 'Request an outdoor table in the landscaped bamboo garden and try the signature Wagyu stir-fried rice.',
      badge: 'hidden-gem',
      bestDishes: [
        'Wagyu Beef Stir-Fried Rice with Asian Vegetables',
        'Salmon Tataki with Spicy Daikon and Chives',
        'Seared Scallops in Citrus Yuzu Ponzu'
      ],
      pros: [
        'Quiet residential villa setting in Anfa Supérieur',
        'Creative Japanese-Italian fusion flavors (4.6★ Google)',
        'Minimalist marble and wood interior with valet parking'
      ],
      cons: ['High price point', 'Advance reservation required for dinner'],
      knowBeforeYouGo: [
        'Book outdoor bamboo garden tables early on weekends.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '20:00–22:30 for bamboo-garden dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue de Nice, Anfa Supérieur, Casablanca 20050',
        lat: 33.591,
        lng: -7.6545
      },
      googleRating: 4.6,
      googleReviewCount: 220,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 45,
      theforkRating: 4.5,
      theforkReviewCount: 30,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 220,
      openTime: '12:30',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:30', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '12:30', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '12:30', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '12:30', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '12:30', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '12:30', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '12:30', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Homu+Casablanca+Avenue+de+Nice',
      reservationMethod: ['phone', 'whatsapp'],
      reservationContact: '+212522943424',
      bookingUrl: '',
      whatsappNumber: '+212616981566',
      website: 'not-available',
      instagram: 'https://instagram.com/homu_casablancaofficial',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'homu-lunch-formulas',
            title: 'Formules Déjeuner',
            titleEn: 'Lunch Formulas',
            description: 'Midday Japanese fusion set menus served at Homu Casablanca.',
            items: [
              { id: 'homu-menu-uramaki', name: 'Menu Uramaki', nameEn: 'Uramaki Lunch Set', description: 'Curated uramaki roll lunch combo.', price: 200 },
              { id: 'homu-menu-wok', name: 'Menu Wok de Bœuf', nameEn: 'Beef Wok Lunch Set', description: 'Savory stir-fried beef wok lunch formula.', price: 220 },
              { id: 'homu-menu-teppanyaki', name: 'Menu Teppan Yaki', nameEn: 'Teppan Yaki Lunch Set', description: 'Grilled teppanyaki lunch set menu.', price: 230 },
              { id: 'homu-menu-sushi-mix', name: 'Menu Mix Sushi Sashimi', nameEn: 'Sushi & Sashimi Mix Set', description: 'Assorted fresh sushi and sashimi lunch selection.', price: 240, isSignature: true }
            ]
          },
          {
            id: 'homu-cold-starters',
            title: 'Entrées Froides',
            titleEn: 'Cold Starters & Raw Bar',
            description: 'Fresh tuna, salmon, scallop, and truffle fusion starters.',
            items: [
              { id: 'homu-temaki', name: 'Crispy Fish Temaki (Thon / Crevette / Saumon)', nameEn: 'Crispy Fish Temaki', description: 'Hand-rolled crispy cone with your choice of tuna, shrimp, or salmon.', price: 50 },
              { id: 'homu-salmon-tacos', name: 'Tacos Saumon Mangue', nameEn: 'Salmon & Mango Tacos', description: 'Crispy bite-sized tacos filled with salmon and sweet mango.', price: 70 },
              { id: 'homu-goma-wakame', name: 'Goma Wakame', nameEn: 'Seaweed Salad (Goma Wakame)', description: 'Marinated Japanese sesame seaweed salad.', price: 70, dietary: ['vegan', 'dairy-free'] },
              { id: 'homu-tofu-salad', name: 'Salade au Tofu', nameEn: 'Tofu Salad', description: 'Fresh greens dressed with silky tofu.', price: 80, dietary: ['vegetarian'] },
              { id: 'homu-salmon-star', name: 'Salmon Star', nameEn: 'Salmon Star Roll', description: 'Shrimp tempura topped with salmon and cream cheese.', price: 90, isSignature: true },
              { id: 'homu-scallops', name: 'Saint-Jacques au Ponzu & Tobiko', nameEn: 'Scallops with Ponzu & Tobiko', description: 'Delicate scallops dressed with citrus ponzu and tobiko caviar.', price: 90, dietary: ['gluten-free', 'dairy-free'] },
              { id: 'homu-saumon-yuzu', name: 'Saumon Yuzu', nameEn: 'Yuzu Salmon', description: 'Thinly sliced salmon finished with bright yuzu dressing.', price: 100, dietary: ['gluten-free', 'dairy-free'] },
              { id: 'homu-feuillete-truffe', name: 'Feuilleté à la Truffe', nameEn: 'Truffle Tuna Crisp', description: 'Tuna tartare and black truffle served on delicate crisp filo pastry.', price: 120, isSignature: true },
              { id: 'homu-tartare', name: 'Tartare de Saumon ou Thon', nameEn: 'Salmon or Tuna Tartare', description: 'Hand-cut fresh salmon or tuna tartare.', price: 130, dietary: ['gluten-free', 'dairy-free'] },
              { id: 'homu-tataki', name: 'Tataki de Saumon ou Thon', nameEn: 'Salmon or Tuna Tataki', description: 'Lightly seared salmon or tuna sliced tataki-style.', price: 160, dietary: ['gluten-free', 'dairy-free'] }
            ]
          },
          {
            id: 'homu-rice-noodles',
            title: 'Riz, Nouilles & Plats Chauds',
            titleEn: 'Rice, Noodles & Hot Dishes',
            description: 'Japanese steamed rice, yakimeshi fried rice, and stir-fried udon.',
            items: [
              { id: 'homu-gohan', name: 'Gohan', nameEn: 'Steamed Japanese Rice', description: 'Warm plain Japanese short-grain rice.', price: 30, dietary: ['vegan', 'gluten-free', 'dairy-free'] },
              { id: 'homu-yasai-yakimeshi', name: 'Yasai Yakimeshi', nameEn: 'Vegetable Fried Rice', description: 'Wok-fried Japanese rice with crisp seasonal vegetables.', price: 130, dietary: ['vegetarian'] },
              { id: 'homu-yakimeshi', name: 'Homu Yakimeshi (Crevettes & Ananas)', nameEn: 'Shrimp & Pineapple Yakimeshi', description: 'Signature fried rice with Atlantic shrimp and sweet pineapple.', price: 180, isSignature: true },
              { id: 'homu-wagyu-rice', name: 'Riz Sauté au Bœuf Wagyu', nameEn: 'Wagyu Beef Fried Rice', description: 'Japanese fried rice tossed with tender Wagyu beef and vegetables.', price: 210, isSignature: true },
              { id: 'homu-yaki-udon', name: 'Yaki Udon aux Crevettes', nameEn: 'Shrimp Yaki Udon', description: 'Thick wheat udon noodles stir-fried with prawns and vegetables.', price: 210 }
            ]
          }
        ]
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Upscale Villa Pricing', tagColor: 'alert', tone: 'caution', description: 'Fine-dining villa pricing (~420–620 MAD/person with sushi/Wagyu and wine); clear bills and cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Raw-Bar Prep', tagColor: 'water', tone: 'good', description: 'High-standard villa kitchen trusted for fresh salmon tataki, seared scallops, and sashimi.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Japanese-Italian Fusion', tagColor: 'food', tone: 'good', description: 'Creative fusion of Japanese robata/sushi with Italian truffle accents; serves alcohol.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Quiet Bamboo Villa Garden', tagColor: 'safety', tone: 'good', description: 'Secluded residential villa in Anfa Supérieur with tranquil bamboo patio and valet parking.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Reserve by WhatsApp', tagColor: 'safety', tone: 'good', description: 'Polished, attentive service; WhatsApp booking advised for evening garden tables.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-la-pergola-anfa',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'business-friendly', 'seniors'],
      mealTypes: ['dinner'],
      experienceTypes: ['fine-dining', 'romantic'],
      foodStyles: ['French-Moroccan', 'Mediterranean', 'Seafood'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'quiet-mystic', 'luxury', 'culture'],
      vibeTags: ['romantic', 'intimate', 'quiet', 'step-free'],
      crowdLevel: 'quiet'
    },

    filter: {
      pricePerPerson: 55,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'seafood',
        'halal',
        'vegetarian',
        'alcohol',
        'dinner',
        'terrace',
        'wifi',
        'ac',
        'parking',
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
      name: 'La Pergola',
      neighborhood: 'Anfa Supérieur',
      description: 'Art Deco lifestyle glasshouse dining salon at Le Casablanca Hôtel, serving refined French-Mediterranean cuisine for evening dinners along tree-lined Boulevard Moulay Rachid.',
      customStory: 'Nestled inside the five-star Le Casablanca Hôtel in leafy Anfa Supérieur, La Pergola frames dinner beneath wrought-iron Art Deco glasswork.',
      tip: 'Book an evening table along the glass facade for a candlelit dinner accompanied by soft piano ambiance.',
      badge: 'splurge',
      bestDishes: [
        'Wild Sea Bass Tartare with Yuzu',
        'Braised Veal Sweetbreads with Foie Gras Reduction',
        'House-Smoked Atlantic Salmon with Herb Blinis'
      ],
      pros: [
        'Atmospheric Art Deco glasshouse architecture',
        'Attentive 5-star hotel service standard with valet',
        'Curated international wine cellar and wheelchair access'
      ],
      cons: ['High 5-star hotel price point', 'Open for dinner service only (19:00–00:00)'],
      knowBeforeYouGo: [
        'Official hotel schedule is dinner daily 19:00–00:00 (visit sister La Terrasse Jasmin for breakfast/lunch).'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '20:00–22:30 for candlelit Art Deco dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Le Casablanca Hôtel, 19 Boulevard Moulay Rachid, Anfa Supérieur, Casablanca 20050',
        lat: 33.5919,
        lng: -7.6512
      },
      googleRating: 4.5,
      googleReviewCount: 310,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 160,
      theforkRating: 4.5,
      theforkReviewCount: 85,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 310,
      openTime: '19:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '19:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '19:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '19:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '19:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '19:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '19:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '19:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Dinner service daily 19:00–00:00.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Pergola+Le+Casablanca+Hotel',
      reservationMethod: ['phone', 'website', 'email'],
      reservationContact: '+212522649797',
      bookingUrl: 'https://www.lecasablanca-hotel.com',
      whatsappNumber: '',
      website: 'https://www.lecasablanca-hotel.com',
      instagram: 'https://instagram.com/lecasablancahotel',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: '5-Star Hotel Pricing', tagColor: 'alert', tone: 'caution', description: 'Luxury boutique-hotel pricing (~500–750 MAD/person with wine); transparent itemized hotel billing.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: '5-Star Hotel Standards', tagColor: 'water', tone: 'good', description: 'Strict five-star hospitality hygiene standards across raw sea bass tartare, smoked salmon, and kitchen prep.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'French-Mediterranean Gastronomy', tagColor: 'food', tone: 'good', description: 'Refined French-Mediterranean fine dining with curated wines rather than traditional street Moroccan fare.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Glamorous Art Deco Glasshouse', tagColor: 'safety', tone: 'good', description: 'Serene, wheelchair-accessible Art Deco glasshouse overlooking gardens with valet parking.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Dinner Only (19:00–00:00)', tagColor: 'safety', tone: 'good', description: 'Attentive, discreet five-star evening service; reserve ahead for glass-facade tables.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-la-terrasse-jasmin-anfa',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['family', 'couple', 'friends', 'seniors', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'afternoon-tea', 'dinner'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Mediterranean', 'Cafe & Pastry', 'French-Moroccan'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['luxury-curator', 'quiet-mystic', 'first-timer', 'luxury'],
      vibeTags: ['tranquil', 'courtyard', 'shaded', 'step-free'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 40,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['outdoor', 'terrace', 'courtyard', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'cafe-pastry',
        'cafes-tea',
        'fine',
        'price-premium',
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'brunch',
        'lunch',
        'afternoon-tea',
        'dinner',
        'terrace',
        'courtyard',
        'wifi',
        'parking',
        'family-friendly',
        'step-free',
        'wheelchair-accessible',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'La Terrasse Jasmin',
      neighborhood: 'Anfa Supérieur',
      description: 'Picturesque garden and pool terrace at Le Casablanca Hôtel, renowned among residents for lavish Sunday brunch, afternoon high tea, and light Mediterranean dining all day.',
      customStory: 'Set beside the mosaic pool and manicured gardens of Le Casablanca Hôtel, La Terrasse Jasmin offers a calm resort escape in Anfa Supérieur.',
      tip: 'Reserve their Sunday brunch ahead of time; it features over 30 hot and cold artisanal Moroccan and French delicacies.',
      badge: 'local-favorite',
      bestDishes: [
        'Royal Sunday Brunch Buffet Spread',
        'High Tea with Fresh French Macarons',
        'Grilled Atlantic Salmon with Lemon Herb Butter'
      ],
      pros: [
        'Peaceful landscaped garden and pool setting',
        'Quiet respite from Casablanca traffic',
        'Complimentary valet parking at the hotel gate and step-free access'
      ],
      cons: [
        'Sunday brunch reservations book out quickly',
        'Recent Google score (3.5★) reflects occasional slow afternoon tea service'
      ],
      knowBeforeYouGo: [
        'Open daily 07:00–00:00.',
        'Outdoor terrace seating is weather-dependent.'
      ],
      viewType: 'pool',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '10:30–14:30 for Sunday brunch or 16:30 for garden high tea',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Le Casablanca Hôtel, 19 Boulevard Moulay Rachid, Anfa Supérieur, Casablanca 20050',
        lat: 33.5919,
        lng: -7.6512
      },
      googleRating: 3.5,
      googleReviewCount: 75,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 130,
      theforkRating: 4.3,
      theforkReviewCount: 65,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 280,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Terrasse+Jasmin+Le+Casablanca+Hotel',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212669498519',
      bookingUrl: 'https://www.lecasablanca-hotel.com',
      whatsappNumber: '+212669498519',
      website: 'https://www.lecasablanca-hotel.com',
      instagram: 'https://instagram.com/lecasablancahotel',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: '5-Star Hotel Brunch Pricing', tagColor: 'alert', tone: 'caution', description: 'Luxury hotel brunch and afternoon tea pricing (~350–500 MAD/person); clearly billed with cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: '5-Star Hotel Hygiene', tagColor: 'water', tone: 'good', description: 'Clean Le Casablanca Hôtel kitchen standards across fresh pastries, brunch spreads, and grilled fish.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Franco-Moroccan Brunch & Tea', tagColor: 'food', tone: 'good', description: 'Blends French macarons and high-tea classics with Moroccan brunch items; serves wine and cocktails.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Tranquil Poolside Garden', tagColor: 'safety', tone: 'good', description: 'Quiet, shaded poolside garden terrace insulated from Casablanca traffic with valet parking and step-free access.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Book Sunday Brunch Early', tagColor: 'alert', tone: 'caution', description: 'Polite hotel staff, though recent Google reviews (3.5★) mention occasional slowness during afternoon tea; book Sunday brunch ahead.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-gapi-villa-anfa',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'friends', 'couple', 'solo', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'casual', 'bakery'],
      foodStyles: ['Cafe & Pastry', 'Mediterranean', 'French-Moroccan', 'Patisserie'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'first-timer', 'culture'],
      vibeTags: ['courtyard', 'shaded', 'family-friendly', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 22,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'courtyard', 'terrace', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'cafe-pastry',
        'cafes-tea',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'brunch',
        'lunch',
        'afternoon-tea',
        'courtyard',
        'terrace',
        'wifi',
        'ac',
        'delivery',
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
      name: 'Gapi Villa',
      neighborhood: 'Anfa Supérieur',
      description: 'Celebrated tearoom, pastry laboratory, and garden restaurant set inside an Anfa villa on Boulevard Moulay Rachid, famous for French choux pastries and weekend brunch.',
      customStory: 'Combining a boutique French patisserie counter with a lush garden villa terrace, Gapi Villa is an Anfa Supérieur favorite for morning brioche and afternoon tea.',
      tip: "Try the poached Eggs Benedict on toasted brioche followed by Chef Anouar's signature choux pastry bar.",
      badge: 'local-favorite',
      bestDishes: [
        'Brioche Eggs Benedict with Smoked Salmon',
        'Bar à Choux Gourmand',
        'Avocado and Burrata Garden Tartine'
      ],
      pros: [
        'Lush landscaped garden terrace nestled in a residential villa',
        'Handcrafted French pastries and signature choux bar',
        'Warm, alcohol-free family-friendly atmosphere'
      ],
      cons: [
        'Fills up quickly on Saturday and Sunday mornings',
        'Street parking outside can be tight'
      ],
      knowBeforeYouGo: [
        'Arrive before 10:30 on weekends for garden brunch seating.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '09:30–12:00 for garden brunch or 16:30 for pastries',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '86 Boulevard Moulay Rachid, Anfa Supérieur, Casablanca 20050',
        lat: 33.5914,
        lng: -7.6572
      },
      googleRating: 4.1,
      googleReviewCount: 560,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 40,
      theforkRating: 3.8,
      theforkReviewCount: 25,
      restaurantguruRating: 4.0,
      restaurantguruReviewCount: 560,
      openTime: '07:30',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:30', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:30', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:30', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '07:30', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '07:30', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '07:30', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '07:30', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Gapi+Villa+Boulevard+Moulay+Rachid+Casablanca',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212522941096',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'http://www.gapivilla.com',
      instagram: 'https://instagram.com/gapivilla',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Upscale Villa Patisserie', tagColor: 'money', tone: 'good', description: 'Mid-upper patisserie and brunch pricing (~160–260 MAD/person); clearly displayed pastry prices and cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Pastry Lab', tagColor: 'water', tone: 'good', description: 'In-house French pastry laboratory and clean villa kitchen with high daily viennoiserie turnover.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Artisan French Tearoom', tagColor: 'food', tone: 'good', description: 'French choux pastries, brioche Eggs Benedict, and tartines rather than Moroccan street food; strictly dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Shaded Villa Garden', tagColor: 'safety', tone: 'good', description: 'Peaceful landscaped villa garden in Anfa Supérieur with Wi-Fi, AC inside, and step-free access.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Busy Weekend Mornings', tagColor: 'alert', tone: 'caution', description: 'Friendly tearoom staff, though weekend morning brunch waits and brisk service pacing can occur.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-le-marly-anfa',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'business-friendly', 'solo', 'couple'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['casual', 'cafes-tea', 'bistro'],
      foodStyles: ['French-Moroccan', 'Mediterranean', 'Cafe & Pastry'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'nomad', 'first-timer'],
      vibeTags: ['bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 22,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'cafe-pastry',
        'cafes-tea',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'afternoon-tea',
        'terrace',
        'wifi',
        'ac',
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
      name: 'Le Marly',
      neighborhood: 'Racine',
      description: 'Fashionable Parisian-style brasserie and café at the corner of Boulevard Moulay Rachid and Rue Bab Al Mansour (Racine Extension), featuring sleek interiors and dependable French bistronomy.',
      customStory: 'A bustling neighborhood staple bridging Racine and Anfa Supérieur, popular from 07:00 morning espresso through midnight dinner.',
      tip: 'An ideal walk-in spot for a fast business lunch or an afternoon espresso with fresh French millefeuille on the covered terrace.',
      badge: 'local-favorite',
      bestDishes: [
        'Char-Grilled Entrecôte with Homemade French Fries',
        'Pan-Seared Salmon with Sautéed Greens',
        'Crispy Traditional French Millefeuille'
      ],
      pros: [
        'Consistent all-day dining from 07:00 breakfast to midnight',
        'Modern, comfortable covered terrace with Wi-Fi',
        'Attentive and dynamic service team'
      ],
      cons: [
        'Alcohol-free venue',
        'Street parking on Boulevard Moulay Rachid can be crowded'
      ],
      knowBeforeYouGo: [
        'Valet or street parking along Rue Bab Al Mansour is easier than on Bd Moulay Rachid.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '12:30–14:30 for lunch or 17:00 for pastry & coffee',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Angle Boulevard Moulay Rachid & Rue Bab Al Mansour, Racine, Casablanca 20050',
        lat: 33.5917,
        lng: -7.6489
      },
      googleRating: 4.2,
      googleReviewCount: 2260,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 210,
      theforkRating: 4.1,
      theforkReviewCount: 110,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 2260,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Marly+Boulevard+Moulay+Rachid+Casablanca',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212522946676',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://instagram.com/lemarlycasa',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Transparent Brasserie Prices', tagColor: 'money', tone: 'good', description: 'Clear printed menu (~160–280 MAD/person for mains, ~30–45 MAD coffees); cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Busy Clean Kitchen', tagColor: 'water', tone: 'good', description: 'Very high daily customer turnover across 2,200+ reviews keeps pastries, salmon, and grill items fresh.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Parisian Café-Bistro', tagColor: 'food', tone: 'good', description: 'French café-brasserie classics (entrecôte, millefeuille, viennoiserie); strictly halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Lively Covered Terrace', tagColor: 'safety', tone: 'good', description: 'Stylish contemporary Racine terrace and AC salon with Wi-Fi and step-free access; street parking can be tight.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Brisk All-Day Service', tagColor: 'safety', tone: 'good', description: 'Dynamic waitstaff comfortable with fast business lunches and afternoon tea crowds.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-roosevelt-cafe-anfa',
    city: 'casablanca',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['friends', 'solo', 'couple'],
      mealTypes: ['breakfast', 'lunch', 'snack', 'afternoon-tea', 'dinner'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Cafe & Pastry', 'Mediterranean', 'International'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'budget', 'nomad', 'first-timer'],
      vibeTags: ['shaded', 'relaxed', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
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
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'cafe-pastry',
        'cafes-tea',
        'coffee',
        'tea',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'lunch',
        'snack',
        'afternoon-tea',
        'dinner',
        'terrace',
        'wifi',
        'ac',
        'step-free',
        'wheelchair-accessible',
        'budget',
        'price-budget',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Roosevelt Café',
      neighborhood: 'Anfa Supérieur',
      description: 'Casual cosmopolitan café and bistro on Boulevard Franklin Roosevelt, drawing local residents for specialty espresso, morning breakfasts, club sandwiches, and savory crepes.',
      customStory: 'One of the most accessible neighborhood cafés in upscale Anfa Supérieur, offering shaded sidewalk tables without luxury hotel markups.',
      tip: 'Grab an outdoor terrace seat in the morning for Moroccan mint tea and their popular savory tuna and cheese crepe.',
      badge: 'local',
      bestDishes: [
        'Savory Tuna and Emmental Crepe',
        'Classic Club Sandwich with Golden Fries',
        'Freshly Squeezed Citrus and Ginger Juice'
      ],
      pros: [
        'Pleasant sidewalk terrace shaded by trees',
        'Reliable Wi-Fi for working or reading',
        'Very affordable by Anfa Supérieur neighborhood standards (~60–120 MAD)'
      ],
      cons: [
        'Simple café menu rather than fine dining',
        'Gets lively and crowded in late afternoons'
      ],
      knowBeforeYouGo: [
        'Walk-in only; open late until 00:30.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '08:30–11:00 for shaded morning coffee',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Boulevard Franklin Roosevelt, Anfa Supérieur, Casablanca 20050',
        lat: 33.5931,
        lng: -7.6524
      },
      googleRating: 4.2,
      googleReviewCount: 530,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 30,
      theforkRating: 3.8,
      theforkReviewCount: 15,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 1270,
      openTime: '07:00',
      closeTime: '00:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:00', closeTime: '00:30', isClosed: false },
        { day: 'Tuesday', openTime: '07:00', closeTime: '00:30', isClosed: false },
        { day: 'Wednesday', openTime: '07:00', closeTime: '00:30', isClosed: false },
        { day: 'Thursday', openTime: '07:00', closeTime: '00:30', isClosed: false },
        { day: 'Friday', openTime: '07:00', closeTime: '00:30', isClosed: false },
        { day: 'Saturday', openTime: '07:00', closeTime: '00:30', isClosed: false },
        { day: 'Sunday', openTime: '07:00', closeTime: '00:30', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Roosevelt+Cafe+Boulevard+Franklin+Roosevelt+Casablanca',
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
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Budget-Friendly for Anfa', tagColor: 'money', tone: 'good', description: 'Affordable neighborhood café pricing (~60–120 MAD/person for snacks/breakfast, ~20–30 MAD coffees); cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Everyday Café', tagColor: 'water', tone: 'good', description: 'Consistent neighborhood café hygiene with fresh juices, crepes, and espresso.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Moroccan-European Café', tagColor: 'food', tone: 'good', description: 'Standard Casablanca café fare—savory crepes, club sandwiches, and mint tea; completely dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Tree-Shaded Terrace + Wi-Fi', tagColor: 'safety', tone: 'good', description: 'Relaxed sidewalk terrace shaded by trees with free Wi-Fi and step-free seating.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Quick Walk-In Service', tagColor: 'safety', tone: 'good', description: 'Prompt casual service from 07:00 to 00:30; bustling during late-afternoon coffee hours.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-koya-anfa',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['friends', 'couple', 'large-groups'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'drinks'],
      experienceTypes: ['fine-dining', 'casual', 'lounge'],
      foodStyles: ['International', 'Seafood', 'Grill & BBQ', 'Asian', 'Sushi', 'Fusion'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['social-collector', 'luxury-curator', 'modern-nomad', 'luxury', 'nomad'],
      vibeTags: ['bustling', 'live-music', 'courtyard', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 52,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'courtyard', 'terrace', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'seafood',
        'halal',
        'vegetarian',
        'alcohol',
        'cocktails',
        'lunch',
        'dinner',
        'late-night',
        'drinks',
        'courtyard',
        'terrace',
        'live-music',
        'wifi',
        'ac',
        'parking',
        'step-free',
        'wheelchair-accessible',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Kôya Restaurant Lounge',
      neighborhood: 'Anfa Supérieur',
      description: 'High-energy Asian-Latin fusion dining destination and cocktail lounge on Boulevard Driss Slaoui in Anfa Supérieur, showcasing Robata skewers, sushi art, and live evening entertainment.',
      customStory: 'Known for its lush garden terrace and theatrical dinner-party atmosphere, Kôya turns into one of Anfa’s liveliest nightlife lounges after dark.',
      tip: 'Drop in for their late-afternoon Garden Party between 16:00 and 20:00 for signature cocktails and Asian tapas before the evening shows.',
      badge: 'local-favorite',
      bestDishes: [
        'Black Cod with Saikyo Miso Glaze',
        'Red Tuna Tataki with Shaved Black Truffle',
        'Char-Grilled Robata Beef Skewers with Sweet Teriyaki'
      ],
      pros: [
        'Festive evening vibe with live artistic and musical performances',
        'Creative Asian-Latin fusion menu',
        'Spacious indoor dining room, lush garden lounge, and valet parking'
      ],
      cons: [
        'Music volume turns up considerably after 22:00',
        'Dinner reservations are essential on weekends'
      ],
      knowBeforeYouGo: [
        'Smart-chic dress code advised in the evening.',
        'Open daily until 02:00 AM.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '18:00–20:00 for garden cocktails or 21:30+ for live dinner shows',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '408 Boulevard Driss Slaoui, Anfa Supérieur, Casablanca 20050',
        lat: 33.5882,
        lng: -7.6562
      },
      googleRating: 4.3,
      googleReviewCount: 1340,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 150,
      theforkRating: 4.1,
      theforkReviewCount: 80,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 1340,
      openTime: '12:00',
      closeTime: '02:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '02:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Koya+Casablanca+Boulevard+Driss+Slaoui',
      reservationMethod: ['phone', 'whatsapp', 'website'],
      reservationContact: '+212662327178',
      bookingUrl: 'https://koyacasablanca.com',
      whatsappNumber: '+212662327178',
      website: 'https://koyacasablanca.com',
      instagram: 'https://instagram.com/koyacasaofficial',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'koya-tasting',
            title: 'Menus Dégustation (Pour 2)',
            titleEn: 'Tasting Menus for Two',
            description: 'Signature shared dinner journeys at Kôya Casablanca.',
            items: [
              { id: 'koya-sango-1', name: 'Menu Sango 1 (pour 2)', nameEn: 'Sango 1 Tasting Menu (for 2)', description: 'Beef gyoza, Kôya chicken salad, 10-piece sushi assortment, Sarawak pepper beef wok, teriyaki salmon, frosted coconut, and chocolate tart.', price: 1100, isSignature: true },
              { id: 'koya-sango-2', name: 'Menu Sango 2 (pour 2)', nameEn: 'Sango 2 Tasting Menu (for 2)', description: 'Higher-tier curated shared tasting menu for two guests.', price: 1200, isSignature: true }
            ]
          },
          {
            id: 'koya-sushi-rolls',
            title: "Sushi & Rock N' Rolls",
            titleEn: "Sushi & Signature Rolls",
            description: 'Upscale Asian-Latin fusion rolls and crispy bites.',
            items: [
              { id: 'koya-black-cod-roll', name: 'Black Cod Roll', nameEn: 'Black Cod Roll', description: 'Signature miso-style black cod roll.', price: 150, isSignature: true },
              { id: 'koya-lobster-roll', name: 'Lobster Roll', nameEn: 'Lobster Roll', description: 'Decadent fusion lobster sushi roll.', price: 150, isSignature: true },
              { id: 'koya-mango-foie-gras', name: 'Mango Foie Gras Roll', nameEn: 'Mango & Foie Gras Roll', description: 'Sweet mango balanced with rich seared foie gras.', price: 150 },
              { id: 'koya-crispy-volcano', name: 'Crispy Volcano (3 pcs)', nameEn: 'Crispy Volcano (3 pcs)', description: 'Three crunchy spicy seafood volcano bites.', price: 185, isSpicy: true },
              { id: 'koya-crispy-tuna', name: 'Crispy Tuna (3 pcs)', nameEn: 'Crispy Tuna (3 pcs)', description: 'Three crispy rice bites topped with seasoned tuna.', price: 185 }
            ]
          },
          {
            id: 'koya-woks',
            title: 'Woks & Nouilles',
            titleEn: 'Woks & Noodles',
            description: 'High-heat wok dishes infused with Thai basil, ginger, and Sarawak pepper.',
            items: [
              { id: 'koya-wok-veg', name: 'Wok de Légumes / Nouilles aux Légumes', nameEn: 'Vegetable Wok or Noodles', description: 'Crisp seasonal vegetables stir-fried with savory Asian aromatics.', price: 220, dietary: ['vegetarian'] },
              { id: 'koya-wok-chicken', name: 'Wok de Poulet au Basilic Thaï', nameEn: 'Thai Basil Chicken Wok', description: 'Wok-seared chicken tossed with aromatic Thai basil.', price: 245 },
              { id: 'koya-wok-salmon', name: 'Wok de Saumon Gingembre', nameEn: 'Ginger Salmon Wok', description: 'Salmon fillet cubes glazed with fresh ginger sauce.', price: 265 },
              { id: 'koya-wok-lotte', name: "Wok de Lotte à l'Ail", nameEn: 'Garlic Monkfish Wok', description: 'Tender monkfish stir-fried in fragrant garlic sauce.', price: 270 },
              { id: 'koya-wok-gambas', name: 'Wok de Gambas Tigrées', nameEn: 'Tiger Prawn Wok', description: 'Plump tiger prawns cooked over blazing wok flame.', price: 280, isSignature: true },
              { id: 'koya-wok-beef', name: 'Wok de Bœuf au Poivre de Sarawak', nameEn: 'Sarawak Pepper Beef Wok', description: 'Sliced beef fillet tossed with bold Sarawak black pepper sauce.', price: 290, isSignature: true }
            ]
          },
          {
            id: 'koya-drinks',
            title: 'Boissons & Cocktails',
            titleEn: 'Drinks & Lounge Cocktails',
            description: 'Full bar menu featuring signature cocktails and alcohol-free mocktails.',
            items: [
              { id: 'koya-coffee-tea', name: 'Café / Thé', nameEn: 'Coffee or Tea', description: 'Hot espresso, coffee, or infused tea.', price: 35, dietary: ['vegan', 'gluten-free', 'dairy-free'] },
              { id: 'koya-beer', name: 'Bières (Heineken / Casablanca / Corona)', nameEn: 'Bottled Beer', description: 'Selection of local and imported beers.', price: 100 },
              { id: 'koya-mocktail', name: 'Signature Mocktail', nameEn: 'Kôya Signature Mocktail', description: 'Craft zero-proof botanical fruit mocktail.', price: 110, dietary: ['vegan', 'gluten-free', 'dairy-free'] },
              { id: 'koya-cocktail', name: 'Cocktail Classique (Mojito / Spritz)', nameEn: 'Classic Cocktail', description: 'Mojito, Margarita, or Aperol Spritz.', price: 130 },
              { id: 'koya-sig-cocktail', name: 'Kôya Signature Cocktail', nameEn: 'Kôya Signature Cocktail', description: 'House lounge craft cocktail.', price: 140, isSignature: true }
            ]
          }
        ]
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Upscale Lounge Pricing', tagColor: 'alert', tone: 'caution', description: 'Fine-dining lounge pricing (~450–700 MAD/person with sushi/cod and cocktails); cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Asian-Fusion Kitchen', tagColor: 'water', tone: 'good', description: 'Reputable upscale kitchen handling raw tuna tataki, sushi, and robata-grilled meats.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Asian-Latin Party Dining', tagColor: 'food', tone: 'good', description: 'Modern miso black cod, robata skewers, and sushi fusion paired with craft cocktails; serves alcohol.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Lush Garden, Loud Late Shows', tagColor: 'alert', tone: 'caution', description: 'Beautiful landscaped garden lounge with valet, AC, and step-free access; music gets very loud after 22:00.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Weekend Booking Essential', tagColor: 'safety', tone: 'good', description: 'Energetic hospitality aligned with show-dinner pacing; reserve via WhatsApp on weekends.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-clubhouse-royal-golf-anfa',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['business-friendly', 'seniors', 'family', 'couple', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'afternoon-tea'],
      experienceTypes: ['traditional', 'casual', 'hidden-gem'],
      foodStyles: ['French-Moroccan', 'Seafood', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['quiet-mystic', 'history-weaver', 'luxury-curator', 'culture', 'luxury'],
      vibeTags: ['tranquil', 'quiet', 'shaded', 'hidden-gem'],
      crowdLevel: 'quiet'
    },

    filter: {
      pricePerPerson: 32,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: ['monday'],
      seatingTypes: ['indoor', 'outdoor', 'terrace', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'traditional',
        'seafood',
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'lunch',
        'afternoon-tea',
        'terrace',
        'wifi',
        'ac',
        'parking',
        'step-free',
        'wheelchair-accessible',
        'fine',
        'price-premium',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: "Le Club-House du Royal Golf d'Anfa",
      neighborhood: 'Anfa Supérieur',
      description: "Historic 1942 clubhouse restaurant overlooking the fairways of the Royal Golf and Hippodrome d'Anfa, serving classic French brasserie fare and Friday couscous in a lush green setting.",
      customStory: 'Tucked beside the 1942 racecourse and golf greens in Anfa Supérieur, this calm colonial-era patio feels miles away from city traffic.',
      tip: 'Book an outdoor terrace table on Friday around noon to combine traditional couscous with views of the fairways.',
      badge: 'hidden-gem',
      bestDishes: [
        'Friday Couscous aux Sept Légumes',
        'Pan-Fried Atlantic Sole Meuniere with Steamed Potatoes',
        'Char-Grilled Ribeye with Herb Butter'
      ],
      pros: [
        'Green open-space fairway views in the heart of Anfa Supérieur',
        'Peaceful shaded terrace with private club parking',
        'Historic sporting club ambiance dating back to 1942'
      ],
      cons: [
        'Closes early at 19:00 (no dinner service)',
        'Closed on Mondays'
      ],
      knowBeforeYouGo: [
        'Daytime venue only (08:00–19:00); closed Mondays.',
        'Non-golfers are welcome for breakfast and lunch.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '12:30–15:00 for sunny terrace lunch (especially Fridays)',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Royal Golf d'Anfa, Hippodrome d'Anfa, Anfa Supérieur, Casablanca 20050",
        lat: 33.5841,
        lng: -7.6584
      },
      googleRating: 4.2,
      googleReviewCount: 410,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 95,
      theforkRating: 4.0,
      theforkReviewCount: 35,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 410,
      openTime: '08:00',
      closeTime: '19:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '19:00', isClosed: true },
        { day: 'Tuesday', openTime: '08:00', closeTime: '19:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '19:00', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '19:00', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '19:00', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '19:00', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '19:00', isClosed: false }
      ],
      seasonalHoursNote: 'Daytime hours 08:00–19:00; closed Mondays.',
      googleMapsUrl: 'https://maps.google.com/?q=Royal+Golf+d+Anfa+Casablanca',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212522361026',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://www.rgam.ma',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Clubhouse Brasserie Pricing', tagColor: 'money', tone: 'good', description: 'Mid-upper sporting club pricing (~250–380 MAD/person); clear menus and cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Clubhouse Kitchen', tagColor: 'water', tone: 'good', description: 'Dependable historic club kitchen serving fresh sole meunière, steaks, and Friday couscous.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Classic French & Friday Couscous', tagColor: 'food', tone: 'good', description: 'Heritage French brasserie staples paired with authentic Friday Moroccan couscous; serves wine and beer.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Quiet Golf Fairway Retreat', tagColor: 'safety', tone: 'good', description: 'One of Casablanca’s greenest, quietest outdoor terraces overlooking golf fairways with easy on-site parking.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Daytime Only, Closed Mondays', tagColor: 'safety', tone: 'good', description: 'Relaxed, courteous club service; closes at 19:00 with no dinner service and closed Mondays.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-le-gatsby-sour-jdid',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'friends', 'couple', 'solo', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'dinner'],
      experienceTypes: ['casual', 'cafes-tea'],
      foodStyles: ['Moroccan', 'International', 'Seafood'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['sensory-seeker', 'social-collector', 'first-timer', 'culture', 'budget'],
      vibeTags: ['sunset-view', 'bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 16,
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
      nearMedina: true,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'seafood',
        'cafes-tea',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'medina',
        'beach',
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
      name: 'Le Gatsby',
      neighborhood: 'Sour Jdid (Hassan II Mosque)',
      description: 'Chic oceanfront bistro and café directly across from the great Hassan II Mosque, offering an unparalleled panoramic view of the 210-meter minaret and crashing Atlantic waves.',
      customStory: 'Positioned at the western edge of the Hassan II Mosque esplanade, Le Gatsby is the go-to stop after a mosque tour for mint tea or seafood tagine.',
      tip: 'Visit around 17:30 to sip Moroccan mint tea on the upper terrace while the sun sets behind the towering Hassan II Mosque.',
      badge: 'local-favorite',
      bestDishes: [
        'Traditional Moroccan Tagine of Sea Bream',
        'Le Gatsby Breakfast Platter with Fresh Msemmen',
        'Gambas Pil-Pil with Garlic and Olive Oil'
      ],
      pros: [
        'Best unobstructed front-row view of Hassan II Mosque',
        'Family-friendly, alcohol-free atmosphere with AC and Wi-Fi',
        'Open continuously from 08:00 to midnight'
      ],
      cons: [
        'Terrace tables face high demand on weekend afternoons',
        'Mixed recent service/pricing consistency (3.9★ across 4,800+ reviews)'
      ],
      knowBeforeYouGo: [
        'Ideal for tea, coffee, or breakfast right before/after visiting Hassan II Mosque.',
        'Check menu prices for full seafood mains.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '17:30–19:30 for sunset views of Hassan II Mosque',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Boulevard de la Corniche, Sour Jdid (Hassan II Mosque), Casablanca 20000',
        lat: 33.6061,
        lng: -7.6349
      },
      googleRating: 3.9,
      googleReviewCount: 4806,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 190,
      theforkRating: 4.0,
      theforkReviewCount: 65,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 1680,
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
      googleMapsUrl: 'https://maps.google.com/?q=Le+Gatsby+Sour+Jdid+Casablanca',
      reservationMethod: ['phone', 'whatsapp', 'walk-in'],
      reservationContact: '+212700110110',
      bookingUrl: '',
      whatsappNumber: '+212661338743',
      website: 'not-available',
      instagram: 'https://instagram.com/legatsbycasablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'gatsby-breakfast',
            title: 'Petits-Déjeuners & Brunch',
            titleEn: 'Breakfast Sets & Brunch',
            description: 'Famous mosque-view breakfast sets and artisan bakery items (prices may vary slightly by season).',
            items: [
              { id: 'gatsby-pdj-express', name: 'Petit-Déjeuner Express', nameEn: 'Express Breakfast', description: 'Hot drink, fresh juice, viennoiserie, and warm bread.', price: 60, dietary: ['halal', 'vegetarian'] },
              { id: 'gatsby-pdj-casa', name: 'Petit-Déjeuner Casablanca', nameEn: 'Casablanca Breakfast', description: 'Hot drink, juice, khlii soufflé omelette, traditional breads, olives, and olive oil.', price: 60, isSignature: true, dietary: ['halal'] },
              { id: 'gatsby-pdj-gourmand', name: 'Petit-Déjeuner Gourmand', nameEn: 'Gourmand Breakfast', description: 'Hearty French-Moroccan morning set with pastries and spreads.', price: 75, dietary: ['halal', 'vegetarian'] },
              { id: 'gatsby-pdj-norvegien', name: 'Petit-Déjeuner Norvégien', nameEn: 'Norwegian Smoked Salmon Breakfast', description: 'Hot drink, dark toast, smoked salmon guacamole, herb cream cheese, eggs, pastries, and fruit salad.', price: 145, isSignature: true, dietary: ['halal'] },
              { id: 'gatsby-brunch', name: 'Le Brunch du Gatsby', nameEn: 'The Gatsby Brunch', description: 'Hot drink, juice, mini-viennoiseries, bread basket, eggs to order, cheese, sausages, potatoes, yogurt, and fruit salad.', price: 165, isSignature: true, dietary: ['halal'] }
            ]
          },
          {
            id: 'gatsby-starters',
            title: 'Entrées & Salades',
            titleEn: 'Starters, Salads & Bowls',
            description: 'Light brasserie starters and Moroccan sharing salads.',
            items: [
              { id: 'gatsby-caesar', name: 'Salade César au Poulet', nameEn: 'Chicken Caesar Salad', description: 'Grilled chicken, crisp romaine, croutons, and parmesan dressing.', price: 70, dietary: ['halal'] },
              { id: 'gatsby-nicoise', name: 'Salade Niçoise', nameEn: 'Niçoise Salad', description: 'Classic Mediterranean tuna, egg, olive, and vegetable salad.', price: 75, dietary: ['halal', 'gluten-free'] },
              { id: 'gatsby-moroccan-salads', name: 'Assortiment de Salades Marocaines', nameEn: 'Moroccan Salads Assortment', description: 'Trio including zaalouk, taktouka, and cooked seasonal vegetables.', price: 90, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'] },
              { id: 'gatsby-beef-carpaccio', name: 'Carpaccio de Bœuf', nameEn: 'Beef Carpaccio', description: 'Thinly sliced beef with mozzarella, tomato tartare, and pesto.', price: 95, dietary: ['halal', 'gluten-free'] },
              { id: 'gatsby-gambas-pil-pil', name: 'Gambas Pil-Pil', nameEn: 'Prawns Pil-Pil', description: 'Sizzling Atlantic prawns sautéed with garlic, olive oil, and mild chili.', price: 95, isSpicy: true, dietary: ['halal', 'gluten-free'] },
              { id: 'gatsby-salmon-tartare', name: 'Tartare de Saumon au Couteau', nameEn: 'Hand-Cut Salmon Tartare', description: 'Fresh salmon tartare served with avocado and warm blinis.', price: 105, isSignature: true, dietary: ['halal'] },
              { id: 'gatsby-poke-bowl', name: 'Poke Bowl (Poulet / Saumon)', nameEn: 'Chicken or Salmon Poke Bowl', description: 'Fresh rice bowl topped with avocado, crisp veggies, and choice of protein.', price: 110, dietary: ['halal'] },
              { id: 'gatsby-smoked-salmon', name: 'Assiette de Saumon Fumé', nameEn: 'Smoked Salmon Plate', description: 'Chilled smoked salmon served with classic accompaniments.', price: 110, dietary: ['halal'] }
            ]
          },
          {
            id: 'gatsby-mains',
            title: 'Plats Principaux',
            titleEn: 'Bistro Mains',
            description: 'Brasserie classics served opposite Hassan II Mosque (full menu also includes tagines, pasta, pizza, and burgers between 90–200+ MAD).',
            items: [
              { id: 'gatsby-escalope', name: "Escalope de Poulet à la Moutarde à l'Ancienne", nameEn: 'Chicken Escalope in Whole-Grain Mustard Sauce', description: 'Pan-seared chicken escalope served with creamy mustard sauce and basmati rice.', price: 140, isSignature: true, dietary: ['halal'] }
            ]
          }
        ]
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Tourist Landmark Pricing', tagColor: 'alert', tone: 'caution', description: 'Mid-range tourist pricing (~120–220 MAD/person) reflecting the mosque-front view; verify itemized bills during busy rushes.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Busy Esplanade Café', tagColor: 'water', tone: 'good', description: 'High customer turnover across 4,800+ reviews; fresh msemmen breakfasts, tea, and cooked tagines.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Moroccan & Tourist Bistro', tagColor: 'food', tone: 'good', description: 'Broad menu spanning Moroccan breakfast platters, fish tagines, pizzas, and mint tea; 100% halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Unbeatable Mosque Vista', tagColor: 'safety', tone: 'good', description: 'Unmatched front-row terrace facing Hassan II Mosque and Atlantic waves, with AC indoors and parking nearby.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Brisk Sunset Crowds', tagColor: 'alert', tone: 'caution', description: 'Friendly staff, though service slows and tip expectations can feel pushy when terrace crowds peak at sunset.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },
  {
    id: 'eat-casablanca-dar-el-kaid-medina',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'fine-dining', 'rooftop'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'luxury-curator', 'culture', 'first-timer', 'luxury'],
      vibeTags: ['authentic', 'courtyard', 'live-music', 'rooftop', 'hidden-gem'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 38,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'courtyard', 'rooftop'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'traditional',
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'courtyard',
        'rooftop',
        'live-music',
        'wifi',
        'medina',
        'fine',
        'price-premium',
        'hidden-gem',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Dar El Kaid',
      neighborhood: 'Ancienne Médina',
      description: 'Magnificent historic riad tucked deep within the alleys of the Ancienne Médina, presenting ceremonial Moroccan banquets, live Gnaoua rhythms, and oriental music shows.',
      customStory: 'Restored with intricate carved stucco, zellige tilework, and a rooftop medina terrace, Dar El Kaid hosts one of Casablanca’s most immersive dry riad dining evenings.',
      tip: "Book for the 20:00 dinner service to experience the full '1001 Nights' acoustic performance inside the carved zellige courtyard.",
      badge: 'hidden-gem',
      bestDishes: [
        'Royal Seafood and Almond Pastilla',
        'Slow-Braised Lamb Shank Tagine with Caramelized Figs',
        'Medina Moroccan Salad Tasting (Zaalouk, Taktouka, Carrots)'
      ],
      pros: [
        'Stunning authentic riad architecture with rooftop terrace',
        'Live traditional Gnaoua and oriental musical performances',
        'Warm family hospitality with no alcohol served'
      ],
      cons: [
        'Located inside narrow pedestrian medina alleyways',
        'No alcohol served'
      ],
      knowBeforeYouGo: [
        'Request a staff escort from the medina perimeter if arriving after dark.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '20:00–22:30 for live Gnaoua & dinner show',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Ancienne Médina, Casablanca 20250',
        lat: 33.6033,
        lng: -7.6192
      },
      googleRating: 4.6,
      googleReviewCount: 920,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 340,
      theforkRating: 4.6,
      theforkReviewCount: 110,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 920,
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
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Dar+El+Kaid+Casablanca',
      reservationMethod: ['phone', 'whatsapp', 'website'],
      reservationContact: '+212522202384',
      bookingUrl: 'https://www.darelkaid.ma',
      whatsappNumber: '+212662376930',
      website: 'https://www.darelkaid.ma',
      instagram: 'https://instagram.com/darelkaidcasablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Upscale Riad Banquet Pricing', tagColor: 'alert', tone: 'caution', description: 'Touristic riad pricing (~320–480 MAD/person including live music ambiance); clearly stated menus with cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Medina Riad Kitchen', tagColor: 'water', tone: 'good', description: 'Well-reviewed hospitality standards across slow-cooked tagines, pastillas, and cooked salads.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: '100% Dry Moroccan Feast', tagColor: 'food', tone: 'good', description: 'Authentic Moroccan banquet dishes with live Gnaoua/oriental music; 100% halal and completely dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Ornate Zellige Medina Riad', tagColor: 'safety', tone: 'good', description: 'Beautiful carved courtyard and medina rooftop; pedestrian alleys outside have no car drop-off right at the door.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Warm Escorted Hospitality', tagColor: 'safety', tone: 'good', description: 'Attentive hosts; message via WhatsApp ahead so staff can guide you through the medina lanes.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-le-rouget-de-lisle',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'business-friendly', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'hidden-gem', 'romantic'],
      foodStyles: ['French-Moroccan', 'Mediterranean', 'Seafood', 'French'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'quiet-mystic', 'history-weaver', 'luxury', 'culture'],
      vibeTags: ['romantic', 'courtyard', 'shaded', 'quiet', 'hidden-gem'],
      crowdLevel: 'quiet'
    },

    filter: {
      pricePerPerson: 52,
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
      closedDays: ['sunday'],
      seatingTypes: ['indoor', 'outdoor', 'courtyard', 'terrace', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'seafood',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'courtyard',
        'terrace',
        'wifi',
        'ac',
        'parking',
        'couple',
        'step-free',
        'wheelchair-accessible',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: 'possibly-closed'
    },

    ui: {
      name: "Le Rouget de l'Isle",
      neighborhood: 'Centre-Ville',
      description: 'Enchanting 1930s French villa (Villa Elise) tucked behind palm trees in downtown Casablanca, famed for romantic garden dining and classical French cuisine. NOTE: Currently flagged as Temporarily Closed on Wanderlog and Restaurant Guru.',
      customStory: 'Long celebrated as a secluded 1930s botanical oasis in Centre-Ville; temporarily hidden pending reopening confirmation.',
      tip: 'Flagged as temporarily closed on multiple directories—call +212522294740 to confirm before visiting, or visit Al Mounia / La Bavaroise nearby.',
      badge: 'hidden-gem',
      bestDishes: [
        'Pan-Seared Red Mullet (Rouget) with Saffron Emulsion',
        'Duck Confit with Sarladaise Potatoes',
        'Crispy Sea Bass Filet with Mediterranean Vegetables'
      ],
      pros: [
        'Peaceful botanical garden retreat in the city center',
        'Classical French culinary standards and private parking'
      ],
      cons: [
        'Flagged as Temporarily Closed on Wanderlog & Restaurant Guru',
        'Temporarily hidden from live production search'
      ],
      knowBeforeYouGo: [
        'Temporarily hidden while directory closure notices are verified.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'N/A (temporarily closed)',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "16 Rue Rouget de l'Isle, Centre-Ville, Casablanca 20000",
        lat: 33.5889,
        lng: -7.6198
      },
      googleRating: 4.4,
      googleReviewCount: 780,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 390,
      theforkRating: 4.4,
      theforkReviewCount: 160,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 780,
      openTime: '12:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:00', isClosed: true }
      ],
      seasonalHoursNote: 'Currently reported temporarily closed.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Rouget+de+l%27Isle+Casablanca',
      reservationMethod: ['phone', 'email'],
      reservationContact: '+212522294740',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://instagram.com/lerougetdelisle',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Verify Active Status First', tagColor: 'alert', tone: 'caution', description: 'Historically fine-dining pricing (~480–650 MAD/person); currently marked temporarily closed on major directories.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Temporarily Closed Flag', tagColor: 'water', tone: 'caution', description: 'Wanderlog and Restaurant Guru list this 1930s villa restaurant as temporarily closed.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Classical French Villa', tagColor: 'food', tone: 'good', description: 'Historically renowned for classical French duck confit, rouget, and fine wines.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Hidden During Closure', tagColor: 'alert', tone: 'caution', description: 'Secluded jacaranda garden villa, hidden from live recommendations until reopening is confirmed.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Call Before Visiting', tagColor: 'alert', tone: 'caution', description: 'Call +212 522 29 47 40 to check if reopened before heading to Centre-Ville.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-brasserie-la-tour',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['business-friendly', 'couple', 'seniors'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'bistro'],
      foodStyles: ['French-Moroccan', 'International', 'Seafood'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'modern-nomad', 'luxury', 'nomad'],
      vibeTags: ['quiet', 'step-free', 'intimate'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 55,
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
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'seafood',
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'lunch',
        'dinner',
        'wifi',
        'ac',
        'medina',
        'parking',
        'step-free',
        'wheelchair-accessible',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Brasserie La Tour',
      neighborhood: 'Centre-Ville',
      description: 'Sophisticated French brasserie inside the 5-star Sofitel Casablanca Tour Blanche, celebrating gourmet rotisserie specialties, breakfast spreads, and business lunches beside Place Sidi Belyout.',
      customStory: 'Positioned steps from Casa-Port station and Place Sidi Belyout, Sofitel’s flagship brasserie blends French rotisserie elegance with Moroccan hospitality.',
      tip: 'Their three-course executive business lunch formula is fast, dependable, and includes valet parking at the hotel entrance.',
      badge: 'splurge',
      bestDishes: [
        'Spit-Roasted Free-Range Chicken with Truffle Butter',
        'Char-Grilled Tournedos Rossini',
        'Delicate Grand Marnier Soufflé'
      ],
      pros: [
        'Impeccable Sofitel five-star service',
        'Quiet, sound-insulated dining room ideal for corporate discussions',
        'Central location near Casa-Port railway station with valet parking'
      ],
      cons: [
        'Formal hotel ambiance',
        'Higher pricing on imported wines'
      ],
      knowBeforeYouGo: [
        'Breakfast opens 06:30–10:30 (11:00 weekends); lunch and dinner continue until 23:00.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '12:30–14:30 for executive business lunch',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Sofitel Casablanca Tour Blanche, Rue Sidi Belyout, Centre-Ville, Casablanca 20000',
        lat: 33.5985,
        lng: -7.6149
      },
      googleRating: 4.3,
      googleReviewCount: 360,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 180,
      theforkRating: 4.2,
      theforkReviewCount: 95,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 360,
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
      seasonalHoursNote: 'Breakfast 06:30–10:30/11:00; lunch & dinner until 23:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Sofitel+Casablanca+Tour+Blanche',
      reservationMethod: ['phone', 'website', 'email'],
      reservationContact: '+212522456200',
      bookingUrl: 'https://all.accor.com/hotel/7070/index.fr.shtml',
      whatsappNumber: '',
      website: 'https://all.accor.com/hotel/7070/index.fr.shtml',
      instagram: 'https://instagram.com/sofitelcasablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: '5-Star Sofitel Pricing', tagColor: 'alert', tone: 'caution', description: 'Upscale Accor hotel pricing (~500–700 MAD/person with wine; express business lunch formulas offer better value).', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'International Hotel Hygiene', tagColor: 'water', tone: 'good', description: 'Strict five-star Accor hospitality hygiene standards across rotisserie, buffet, and raw items.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'French Hotel Brasserie', tagColor: 'food', tone: 'good', description: 'Gourmet French rotisserie and brasserie classics alongside select Moroccan dishes; serves alcohol.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Quiet Business Dining', tagColor: 'safety', tone: 'good', description: 'Soundproofed, wheelchair-accessible luxury dining room near Casa-Port with Wi-Fi and valet parking.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Prompt Executive Service', tagColor: 'safety', tone: 'good', description: 'Polished, dependable corporate-lunch pacing from 06:30 breakfast through 23:00.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-bondi-coffee-kitchen',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'friends', 'couple', 'business-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Cafe & Pastry', 'Vegetarian/Vegan', 'International', 'Healthy'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'sensory-seeker', 'nomad', 'culture', 'budget'],
      vibeTags: ['bustling', 'local-favorite', 'relaxed'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 14,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'cafe-pastry',
        'cafes-tea',
        'coffee',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'brunch',
        'lunch',
        'afternoon-tea',
        'terrace',
        'wifi',
        'ac',
        'delivery',
        'price-mid',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Bondi Coffee Kitchen',
      neighborhood: 'Gauthier',
      description: "Casablanca's original Australian specialty coffee shop and brunch kitchen on Rue Sebou, crafting flat whites, artisanal sourdough toast, ricotta hotcakes, and healthy power bowls.",
      customStory: 'Bringing Melbourne-style specialty roasting and all-day Aussie brunch culture to Gauthier, Bondi is an essential hangout for expats, creatives, and remote workers.',
      tip: 'Pair a double-shot flat white with Ricotta Hotcakes served with seasonal figs and maple syrup; arrive early on weekends as it is walk-in only.',
      badge: 'local-favorite',
      bestDishes: [
        'Aussie Smashed Avocado with Poached Eggs and Feta',
        'Ricotta Hotcakes with Banana and Honey',
        'Specialty Single-Origin Flat White'
      ],
      pros: [
        'Top-tier third-wave specialty espresso roast',
        'Abundant vegetarian and plant-based brunch bowls',
        'English-fluent staff and bustling creative vibe with Wi-Fi'
      ],
      cons: [
        'No table reservations (walk-in only)',
        'Fills up quickly on weekend mornings'
      ],
      knowBeforeYouGo: [
        'Walk-in only; arrive before 10:30 on Saturday/Sunday for indoor tables.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '09:00–11:30 for brunch or 15:00 for flat white & laptop time',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rue Sebou, Gauthier, Casablanca 20000',
        lat: 33.5912,
        lng: -7.6283
      },
      googleRating: 4.5,
      googleReviewCount: 1420,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 220,
      theforkRating: 4.4,
      theforkReviewCount: 70,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 1420,
      openTime: '09:00',
      closeTime: '21:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '21:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '21:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '21:00', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '21:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '21:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '21:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '21:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Bondi+Coffee+Kitchen+Casablanca',
      reservationMethod: ['walk-in'],
      reservationContact: '+212522480484',
      bookingUrl: '',
      whatsappNumber: '+212651687707',
      website: 'https://bondicoffeekitchen.com',
      instagram: 'https://instagram.com/bondicoffeekitchen',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fair Specialty Brunch Prices', tagColor: 'money', tone: 'good', description: 'Transparent printed menu (~110–180 MAD for brunch + specialty coffee); cards and cash accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fresh Wholesome Prep', tagColor: 'water', tone: 'good', description: 'Clean open kitchen praised for fresh sourdough, avocado bowls, poached eggs, and specialty coffee.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Authentic Aussie Brunch Café', tagColor: 'food', tone: 'good', description: 'True Australian third-wave coffee and brunch menu rather than Moroccan dishes; strictly dry and halal.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Co-Working Buzz, Tight Weekends', tagColor: 'safety', tone: 'good', description: 'Lively Gauthier hangout with Wi-Fi and sidewalk terrace; weekend morning brunch queues are common.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Walk-In Only', tagColor: 'safety', tone: 'good', description: 'Friendly English-speaking baristas; no reservations accepted and kitchen closes at 21:00.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-blend-gourmet-burger',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'solo', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual'],
      foodStyles: ['Grill & BBQ', 'International', 'Burger'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 14,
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
      seatingTypes: ['indoor', 'street-side', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'grill',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'terrace',
        'wifi',
        'ac',
        'delivery',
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
      name: 'Blend Gourmet Burger',
      neighborhood: 'Gauthier',
      description: "Casablanca's craft burger pioneer on Rue Théophile Gautier, praised for in-house butchered aged beef patties, house-baked brioche buns, and truffle sauces.",
      customStory: 'Bringing French-style gourmet burger craft to Gauthier since its early debut, Blend remains the city’s benchmark for brioche smash and truffle burgers.',
      tip: "Try the 'Magic Truffle' burger with crispy sweet potato fries and a salted caramel milkshake.",
      badge: 'local-favorite',
      bestDishes: [
        'The Magic Truffle Burger with Aged Gouda',
        'Crispy Buttermilk Chicken Brioche Burger',
        'Parmesan and Truffle Hand-Cut Fries'
      ],
      pros: [
        'Consistently among the highest-rated craft burgers in Casablanca',
        'Homemade brioche buns baked daily with halal-certified meat',
        'Generous gourmet portions and delivery available'
      ],
      cons: [
        'Can get loud during peak evening hours',
        'Street parking in Gauthier takes patience'
      ],
      knowBeforeYouGo: [
        'Open daily 12:00–23:00 (23:30 weekends); delivery available via apps.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '13:00–15:00 or 20:00–22:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rue Théophile Gautier, Gauthier, Casablanca 20000',
        lat: 33.5916,
        lng: -7.6269
      },
      googleRating: 4.3,
      googleReviewCount: 2541,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 460,
      theforkRating: 4.3,
      theforkReviewCount: 150,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 2850,
      openTime: '12:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Blend+Gourmet+Burger+Gauthier+Casablanca',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212664599799',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://instagram.com/blendgourmetburger',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'blend-classics',
            title: 'Burgers Classiques',
            titleEn: 'Classic Gourmet Burgers',
            description: 'Hand-crafted halal gourmet burgers in Gauthier (in-store and delivery prices may vary slightly).',
            items: [
              { id: 'blend-mechant-boeuf', name: 'Méchant Bœuf', nameEn: 'Classic Beef Burger', description: 'Beef patty with cheddar, lettuce, tomato, and onions.', price: 85, dietary: ['halal'] },
              { id: 'blend-caesar', name: 'Caesar', nameEn: 'Crispy Chicken Caesar Burger', description: 'Crispy chicken fillet, romaine lettuce, parmesan, and Caesar sauce.', price: 90, dietary: ['halal'] },
              { id: 'blend-classique-moutarde', name: 'Classique Moutarde', nameEn: 'Mustard Classic Burger', description: 'Beef burger with whole-grain mustard, onions, and pickles.', price: 95, dietary: ['halal'] },
              { id: 'blend-double-smash', name: 'The Double Smash', nameEn: 'The Double Smash', description: 'Double smashed beef patties, melted cheddar, caramelized onions, and house sauce.', price: 105, isSignature: true, dietary: ['halal'] },
              { id: 'blend-signature', name: 'Blend', nameEn: 'Signature Blend Burger', description: 'House signature beef burger with cheddar, Blend sauce, and confit onions.', price: 105, isSignature: true, dietary: ['halal'] },
              { id: 'blend-fish', name: 'Fish Burger', nameEn: 'Crispy Fish Burger', description: 'Breaded fish fillet with lettuce, tomato, and tartar sauce.', price: 105, dietary: ['halal'] },
              { id: 'blend-mushental', name: 'Mushental', nameEn: 'Mushroom & Emmental Burger', description: 'Sautéed mushrooms, melted emmental cheese, and creamy sauce.', price: 105, dietary: ['halal'] },
              { id: 'blend-cheesy', name: 'Cheesy', nameEn: 'Triple Cheese Burger', description: 'Beef burger loaded with cheddar, emmental, and mozzarella.', price: 105, dietary: ['halal'] }
            ]
          },
          {
            id: 'blend-signature',
            title: 'Burgers Signatures',
            titleEn: 'Chef & Fusion Burgers',
            description: 'Bold specialty combinations including black charcoal buns, camel steak, and truffle foie gras.',
            items: [
              { id: 'blend-dark', name: 'Dark Burger', nameEn: 'Black Charcoal BBQ Burger', description: 'Charcoal black bun with beef patty, black cheddar, and BBQ sauce.', price: 110, dietary: ['halal'] },
              { id: 'blend-mafioso', name: 'IL Mafioso', nameEn: 'Italian Mafioso Burger', description: 'Mozzarella, cured beef ham, arugula, and basil pesto.', price: 115, dietary: ['halal'] },
              { id: 'blend-chicken-bbq', name: 'Chicken BBQ', nameEn: 'Smoky BBQ Chicken Burger', description: 'Grilled chicken, smoky BBQ sauce, crispy onions, and cheddar.', price: 115, dietary: ['halal'] },
              { id: 'blend-original-cheese', name: 'Original Cheese', nameEn: 'Original Double Cheese Burger', description: 'Beef patty, double cheddar, pickles, onions, and secret sauce.', price: 120, dietary: ['halal'] },
              { id: 'blend-sushi', name: 'Sushi Burger', nameEn: 'Asian Fusion Sushi Burger', description: 'Beef patty with avocado, sesame, soy sauce, and wasabi notes.', price: 120, dietary: ['halal'] },
              { id: 'blend-bergerac', name: 'Bergerac', nameEn: 'Goat Cheese, Walnut & Honey Burger', description: 'Rich goat cheese, crunchy walnuts, honey, and fresh arugula.', price: 125, dietary: ['halal'] },
              { id: 'blend-gaulois', name: 'Le Gaulois', nameEn: 'Camembert Beef Burger', description: 'Juicy beef burger topped with melted French camembert.', price: 125, dietary: ['halal'] },
              { id: 'blend-camel-trophy', name: 'Camel Trophy', nameEn: 'Berber Spiced Camel Burger', description: 'Camel steak burger with Berber spices, grilled vegetables, and harissa.', price: 130, isSignature: true, isSpicy: true, dietary: ['halal'] },
              { id: 'blend-tcheuque', name: 'Tcheuque Naurice', nameEn: 'Spicy Signature Beef Burger', description: 'Loaded premium beef burger with spicy sauce and melted cheese.', price: 145, isSpicy: true, dietary: ['halal'] },
              { id: 'blend-rossini', name: 'Rossini Remix', nameEn: 'Truffle & Foie Gras Beef Fillet Burger', description: 'Beef fillet burger with pan-seared foie gras, truffle shavings, and reduced sauce.', price: 155, isSignature: true, dietary: ['halal'] }
            ]
          }
        ]
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fair Craft Burger Pricing', tagColor: 'money', tone: 'good', description: 'Transparent menu pricing (~120–170 MAD for gourmet burger + fries + drink); cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'In-House Butchered Patties', tagColor: 'water', tone: 'good', description: 'High daily volume across 2,500+ reviews with fresh brioche buns and quality halal beef.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'French-Craft Burger Bistro', tagColor: 'food', tone: 'good', description: 'Artisanal gourmet burger concept rather than Moroccan fare; 100% halal and alcohol-free.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Trendy Gauthier Bistro', tagColor: 'safety', tone: 'good', description: 'Lively industrial-chic room and street terrace with AC, Wi-Fi, and step-free entry; street parking is tight.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Fast Casual Turnaround', tagColor: 'safety', tone: 'good', description: 'Friendly, youthful staff; expect brief waits for tables during peak Friday/Saturday dinner hours.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-clay-oven-gauthier',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'friends', 'couple'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual', 'hidden-gem'],
      foodStyles: ['Middle Eastern', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['sensory-seeker', 'culture', 'modern-nomad', 'nomad'],
      vibeTags: ['authentic', 'quiet', 'hidden-gem', 'family-friendly'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 22,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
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
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'traditional',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'wifi',
        'ac',
        'delivery',
        'family-friendly',
        'price-mid',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Clay Oven',
      neighborhood: 'Gauthier',
      description: 'Authentic North Indian culinary institution on Rue Taha Hussein in Gauthier, celebrated for clay-oven tandoori grills, rich butter chicken, and freshly baked garlic naans.',
      customStory: 'Long-running favorite among Indian food lovers in Casablanca, pairing a traditional charcoal tandoor with warm family hospitality.',
      tip: 'Pair the slow-simmered Lamb Rogan Josh with warm butter-brushed garlic naan straight from the tandoor.',
      badge: 'hidden-gem',
      bestDishes: [
        'Creamy Murgh Makhani (Butter Chicken)',
        'Tandoori Mixed Grill Sizzler',
        'Garlic and Cheese Naan straight from the Clay Oven'
      ],
      pros: [
        'Authentic Indian spice blends and charcoal tandoor cooking',
        'Extensive vegetarian and lentil options',
        'Quiet and warm family ambiance'
      ],
      cons: ['Cozy, compact dining room', 'Alcohol-free venue'],
      knowBeforeYouGo: [
        'Specify mild, medium, or Indian-hot spice levels when ordering.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '19:30–22:00 for tandoori dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rue Taha Hussein, Gauthier, Casablanca 20000',
        lat: 33.5914,
        lng: -7.6275
      },
      googleRating: 4.4,
      googleReviewCount: 890,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 270,
      theforkRating: 4.2,
      theforkReviewCount: 85,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 890,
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
      googleMapsUrl: 'https://maps.google.com/?q=Clay+Oven+Casablanca',
      reservationMethod: ['phone', 'whatsapp'],
      reservationContact: '+212522260620',
      bookingUrl: '',
      whatsappNumber: '+212661889922',
      website: 'not-available',
      instagram: 'https://instagram.com/clayovencasablanca',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fair Mid-Range Pricing', tagColor: 'money', tone: 'good', description: 'Clearly printed MAD menu (~160–240 MAD/person for curry, naan, and rice); cards and cash accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Tandoori Kitchen', tagColor: 'water', tone: 'good', description: 'Trusted Gauthier kitchen with fresh clay-oven breads baked to order and well-cooked curries.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Authentic North Indian', tagColor: 'food', tone: 'good', description: 'Genuine tandoori grills, butter chicken, and vegetarian dals rather than Moroccan dishes; 100% halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Cozy Quiet Room', tagColor: 'safety', tone: 'good', description: 'Calm, welcoming air-conditioned dining room in Gauthier with Wi-Fi; compact indoor layout.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Warm Family Service', tagColor: 'safety', tone: 'good', description: 'Attentive multilingual hosts; WhatsApp booking helpful for dinner tables.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-luigi-maarif',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'friends', 'large-groups', 'couple', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Italian', 'Seafood', 'Pizza'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['history-weaver', 'social-collector', 'first-timer', 'culture'],
      vibeTags: ['authentic', 'bustling', 'local-favorite', 'family-friendly'],
      crowdLevel: 'bustling'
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
      seatingTypes: ['indoor', 'street-side', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'seafood',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'late-night',
        'terrace',
        'wifi',
        'ac',
        'delivery',
        'family-friendly',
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
      name: 'Restaurant Luigi',
      neighborhood: 'Maârif',
      description: "Historic Italian trattoria operating at 17 Rue de Normandie in Maârif since the district's early Italian era, revered for wood-fired pizzas, seafood risotto, and generous pasta plates.",
      customStory: 'One of Maârif’s longest-running Italian kitchens, drawing multi-generational Casablanca families for wood-fired pizzas and wine.',
      tip: 'Their Risotto aux Gambas is cooked to order with rich shellfish stock—a longtime staple of the house.',
      badge: 'local-favorite',
      bestDishes: [
        'Creamy Risotto with Atlantic Gambas',
        'Wood-Fired Pizza Quattro Formaggi',
        'Classic Homemade Italian Tiramisu'
      ],
      pros: [
        'Authentic neighborhood Italian trattoria heritage',
        'Full selection of Moroccan and Italian wines',
        'Open until 01:00 AM with generous portions suited for families'
      ],
      cons: [
        'Gets very crowded and noisy at weekend dinner peak',
        'Table turnover can feel brisk'
      ],
      knowBeforeYouGo: [
        'Direct reservation line is +212522390271.',
        'Expect lively Maârif crowds after 20:30.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '13:00–15:00 or 20:00–22:30',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: '17 Rue de Normandie, Maârif, Casablanca 20100',
        lat: 33.5836,
        lng: -7.6382
      },
      googleRating: 4.1,
      googleReviewCount: 3316,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 410,
      theforkRating: 4.2,
      theforkReviewCount: 130,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 1740,
      openTime: '11:30',
      closeTime: '01:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:30', closeTime: '01:00', isClosed: false },
        { day: 'Tuesday', openTime: '11:30', closeTime: '01:00', isClosed: false },
        { day: 'Wednesday', openTime: '11:30', closeTime: '01:00', isClosed: false },
        { day: 'Thursday', openTime: '11:30', closeTime: '01:00', isClosed: false },
        { day: 'Friday', openTime: '11:30', closeTime: '01:00', isClosed: false },
        { day: 'Saturday', openTime: '11:30', closeTime: '01:00', isClosed: false },
        { day: 'Sunday', openTime: '11:30', closeTime: '01:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Luigi+Maarif+Casablanca',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212522390271',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://instagram.com/restaurant_luigi_officiel',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Honest Trattoria Pricing', tagColor: 'money', tone: 'good', description: 'Fair mid-range pricing (~160–260 MAD/person for pasta/pizza and drink); cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'High-Volume Neighborhood Kitchen', tagColor: 'water', tone: 'good', description: 'Huge local turnover across 3,300+ Google reviews keeps wood-fired pizzas and seafood risotto fresh.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Heritage Casablanca Trattoria', tagColor: 'food', tone: 'good', description: 'Classic Casablanca-Italian comfort cooking rather than Moroccan fare; licensed to serve wine and beer.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Bustling Maârif Landmark', tagColor: 'safety', tone: 'good', description: 'Lively indoor room and street terrace on Rue de Normandie; noisy at peak dinner and tight parking.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Brisk Family-Style Service', tagColor: 'safety', tone: 'good', description: 'Prompt, experienced waiters accustomed to big family tables until 01:00 AM.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-the-secret-garden-maarif',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'couple', 'solo'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'late-night', 'drinks'],
      experienceTypes: ['rooftop', 'lounge', 'casual', 'hidden-gem'],
      foodStyles: ['Asian', 'Sushi', 'International', 'Cafe & Pastry'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'nomad', 'first-timer'],
      vibeTags: ['rooftop', 'bustling', 'hidden-gem', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 18,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'seafood',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'late-night',
        'drinks',
        'rooftop',
        'terrace',
        'wifi',
        'ac',
        'delivery',
        'price-mid',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'The Secret Garden',
      neighborhood: 'Palmier',
      description: 'Stylish Asian fusion restaurant, sushi bar, and rooftop lounge on Boulevard Brahim Roudani (Palmier/Maârif border), popular from morning café hours until 02:00 AM for sushi, Thai dishes, mocktails, and shisha.',
      customStory: 'Known locally both as an Asian sushi-and-wok dining room and Secret Hookah Rooftop, this lush rooftop venue draws evening crowds late into the night.',
      tip: 'Visit in the evening for sushi rolls and Thai noodles on the leafy rooftop terrace; note shisha is served in the lounge area.',
      badge: 'hidden-gem',
      bestDishes: [
        'Crispy Dragon Sushi Rolls',
        'Pad Thai with Grilled Prawns',
        'House Fruit Mocktails'
      ],
      pros: [
        'Lush rooftop lounge terrace operating late until 02:00 AM',
        'Varied Asian sushi and Thai wok menu with mocktails',
        'Dry (alcohol-free) social lounge with delivery support'
      ],
      cons: [
        'Shisha/hookah smoke on the rooftop lounge may bother non-smokers',
        'Busy late-night lounge pace on weekends'
      ],
      knowBeforeYouGo: [
        'Located at 380 Bd Brahim Roudani (Palmier / Maârif border).',
        'Shisha is permitted on the rooftop lounge terrace.'
      ],
      viewType: 'rooftop',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '20:30–00:30 for rooftop sushi & lounge',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '380 Boulevard Brahim Roudani, Palmier, Casablanca 20360',
        lat: 33.5819,
        lng: -7.6389
      },
      googleRating: 4.2,
      googleReviewCount: 257,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 90,
      theforkRating: 4.1,
      theforkReviewCount: 40,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 257,
      openTime: '09:00',
      closeTime: '02:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '02:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '02:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '02:00', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '02:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '02:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '02:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '02:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=The+Secret+Garden+380+Boulevard+Brahim+Roudani+Casablanca',
      reservationMethod: ['phone', 'whatsapp', 'walk-in'],
      reservationContact: '+212617172113',
      bookingUrl: 'https://thesecretgarden.ma',
      whatsappNumber: '+212776118339',
      website: 'https://thesecretgarden.ma',
      instagram: 'https://instagram.com/thesecretgardencasa',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Mid-Range Lounge Pricing', tagColor: 'money', tone: 'good', description: 'Printed MAD menu (~140–240 MAD/person for sushi/wok and drinks); cards and cash accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Modern Asian Kitchen', tagColor: 'water', tone: 'good', description: 'Well-reviewed modern sushi bar and kitchen at 380 Bd Brahim Roudani.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Asian Sushi & Rooftop Lounge', tagColor: 'food', tone: 'good', description: 'Serves halal sushi, Thai curries, and mocktails (not Moroccan cuisine); strictly alcohol-free.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Rooftop With Hookah Smoke', tagColor: 'alert', tone: 'caution', description: 'Lush rooftop terrace with late hours until 02:00; shisha/hookah is served on the terrace, which may affect smoke-sensitive guests.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Lively Late-Night Pace', tagColor: 'safety', tone: 'good', description: 'Friendly lounge staff; WhatsApp booking recommended for weekend rooftop tables.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-boccaccio-racine',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'business-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'casual'],
      foodStyles: ['Italian', 'Mediterranean', 'Seafood'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'social-collector', 'sensory-seeker', 'luxury', 'first-timer'],
      vibeTags: ['bustling', 'romantic', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 44,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'seafood',
        'halal',
        'vegetarian',
        'alcohol',
        'cocktails',
        'lunch',
        'dinner',
        'terrace',
        'wifi',
        'ac',
        'parking',
        'step-free',
        'wheelchair-accessible',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Boccaccio',
      neighborhood: 'Racine',
      description: 'Fashionable, award-winning Italian trattoria in the heart of Racine, showcasing Sicilian chef-curated handmade pasta, creamy burrata, and refined Mediterranean grills.',
      customStory: 'An elegant mainstay of Rue Ahmed El Mokri in Racine, pairing polished wood interiors with Sicilian coastal flavors and Italian aperitifs.',
      tip: 'Start with an Italian Spritz on their chic terrace before ordering the Tagliolini with fresh black truffle; call ahead to confirm seating.',
      badge: 'local-favorite',
      bestDishes: [
        'Tagliolini al Tartufo Nero Fresco',
        'Pugliese Burrata with Heirloom Cherry Tomatoes',
        'Wood-Fired Lobster Linguine'
      ],
      pros: [
        "Ranked among Morocco's top Italian dining rooms",
        'Stylish contemporary architecture with warm woodwork',
        'Valet parking available at the door'
      ],
      cons: [
        'Reservations required for dinner; some third-party sites list conflicting status so confirm by phone',
        'Music becomes energetic in the late evening'
      ],
      knowBeforeYouGo: [
        'Call +212522398445 ahead as Restaurant Guru briefly flagged a closure while SAM.ma lists active bookings.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '20:00–22:30 for truffle pasta & aperitivo',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '6 Rue Ahmed El Mokri, Racine, Casablanca 20100',
        lat: 33.5903,
        lng: -7.6442
      },
      googleRating: 4.3,
      googleReviewCount: 580,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 520,
      theforkRating: 4.4,
      theforkReviewCount: 220,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 1650,
      openTime: '12:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Boccaccio+Casablanca+Racine',
      reservationMethod: ['phone', 'website', 'whatsapp'],
      reservationContact: '+212522398445',
      bookingUrl: 'https://boccacciocasa.com',
      whatsappNumber: '+212661554433',
      website: 'https://boccacciocasa.com',
      instagram: 'https://instagram.com/boccacciocasa',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Upscale Racine Pricing', tagColor: 'alert', tone: 'caution', description: 'Fine-Italian pricing (~380–550 MAD/person with truffle dishes and wine); clear bills and cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Top-Rated Italian Kitchen', tagColor: 'water', tone: 'good', description: 'Fresh imported burrata, handmade pasta, and coastal seafood handled to upscale standards.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Authentic Sicilian Trattoria', tagColor: 'food', tone: 'good', description: 'True Sicilian chef-led handmade pastas and aperitifs rather than Moroccan dishes; serves alcohol.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Chic & Energetic Evenings', tagColor: 'safety', tone: 'good', description: 'Stylish warm-wood Racine dining room with terrace, valet parking, and step-free access.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Confirm Reservation Ahead', tagColor: 'safety', tone: 'good', description: 'Polished service; confirm by phone/WhatsApp as some directories show conflicting open/closed tags.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-organic-kitchen-racine',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'friends', 'couple', 'family', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'dinner'],
      experienceTypes: ['casual', 'cafes-tea'],
      foodStyles: ['Vegetarian/Vegan', 'Mediterranean', 'International', 'Healthy'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'quiet-mystic', 'sensory-seeker', 'nomad', 'culture'],
      vibeTags: ['tranquil', 'relaxed', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 18,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'vegetarian',
        'vegan',
        'gluten-free',
        'halal',
        'dry',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'cafes-tea',
        'terrace',
        'wifi',
        'ac',
        'delivery',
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
      name: 'Organic Kitchen',
      neighborhood: 'Racine',
      description: "Casablanca's flagship organic and farm-to-table eatery on Rue Ahmed El Mokri in Racine, created by designer Abla Bichara with raw wood interiors, gluten-free bowls, and an eco-grocer corner.",
      customStory: 'Pioneering clean farm-to-table dining in Racine, Organic Kitchen partners directly with local Moroccan organic farms and displays transparent allergen labeling.',
      tip: 'Their Asian-marinated Chicken Buddha Bowl with beet hummus and cactus vinaigrette is a longtime local favorite; Sundays close at 17:00.',
      badge: 'local-favorite',
      bestDishes: [
        'Signature Buddha Bowl with Cactus Dressing',
        'Gluten-Free Sweet Potato & Avocado Waffles',
        'Super Veggie Green Goddess Bowl'
      ],
      pros: [
        'Transparent 100% organic and locally sourced ingredients',
        'Extensive gluten-free, dairy-free, and vegan menu options',
        'Luminous, calm natural-material architecture with Wi-Fi'
      ],
      cons: [
        'Peak lunch service can have a brief wait',
        'Sunday closes early at 17:00; no alcohol served'
      ],
      knowBeforeYouGo: [
        'Mon–Sat 10:00–22:30; Sunday 10:00–17:00.',
        'Great spot for dietary allergies or clean post-workout meals.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '12:30–14:30 for clean lunch bowls',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rue Ahmed El Mokri, Racine, Casablanca 20100',
        lat: 33.5905,
        lng: -7.644
      },
      googleRating: 4.6,
      googleReviewCount: 1316,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 310,
      theforkRating: 4.4,
      theforkReviewCount: 90,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 1380,
      openTime: '10:00',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '10:00', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '10:00', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '10:00', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '10:00', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '10:00', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '10:00', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '10:00', closeTime: '17:00', isClosed: false }
      ],
      seasonalHoursNote: 'Sunday closes at 17:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Organic+Kitchen+Casablanca+Racine',
      reservationMethod: ['phone', 'website', 'whatsapp'],
      reservationContact: '+212522943775',
      bookingUrl: 'https://organickitchen.ma',
      whatsappNumber: '+212661943775',
      website: 'https://organickitchen.ma',
      instagram: 'https://instagram.com/organickitchenmaroc',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fair Organic Pricing', tagColor: 'money', tone: 'good', description: 'Transparent menu pricing (~140–210 MAD/person for organic bowls and cold-pressed juices); cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Certified Organic Farm Sourcing', tagColor: 'water', tone: 'good', description: 'Widely trusted across 1,300+ reviews for clean kitchen standards, allergy-friendly prep, and organic produce.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Healthy Global & Gluten-Free', tagColor: 'food', tone: 'good', description: 'Contemporary wellness café menu (Buddha bowls, sweet-potato waffles, smoothies) rather than traditional Moroccan dishes; dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Bright Eco-Chic Racine Space', tagColor: 'safety', tone: 'good', description: 'Calm, luminous natural-wood room with AC, Wi-Fi, sidewalk terrace, and step-free access.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: '4.6★ Friendly Wellness Team', tagColor: 'safety', tone: 'good', description: 'Helpful staff well-versed in gluten-free and vegan requests; Sunday closes at 17:00.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-olive-terrasse-val-danfa',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['family', 'couple', 'business-friendly', 'seniors', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['casual', 'fine-dining'],
      foodStyles: ['Mediterranean', 'Seafood', 'French-Moroccan'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['luxury-curator', 'social-collector', 'first-timer', 'luxury'],
      vibeTags: ['sunset-view', 'relaxed', 'family-friendly', 'step-free'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 35,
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
      seatingTypes: ['indoor', 'outdoor', 'terrace', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'seafood',
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'lunch',
        'dinner',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'beach',
        'parking',
        'family-friendly',
        'step-free',
        'wheelchair-accessible',
        'fine',
        'price-premium',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Olive Terrasse',
      neighborhood: "Val d'Anfa",
      description: "Sunlit garden-themed Mediterranean restaurant and ocean-facing terrace inside Hôtel Val d'Anfa, offering coastal dining, seafood buffets, and Atlantic views.",
      customStory: "Overlooking the Val d'Anfa palms and Atlantic coastline, Olive Terrasse serves as a breezy resort alternative to busier Corniche restaurants.",
      tip: 'Ideal for a breezy seaside lunch after exploring the Corniche; sit out on the elevated deck to catch the ocean views.',
      badge: 'local-favorite',
      bestDishes: [
        'Grilled Atlantic Sea Bream with Lemon Herb Butter',
        'Seafood Linguine with Fresh Calamari and Clams',
        "Val d'Anfa Mediterranean Mezze Platter"
      ],
      pros: [
        'Elevated Atlantic Ocean view from the garden terrace',
        'Full bar service and international wine menu',
        'Free hotel parking, resort grounds, and wheelchair access'
      ],
      cons: [
        'Can get breezy on the terrace in late afternoon',
        'Busy when the hotel hosts corporate conferences'
      ],
      knowBeforeYouGo: [
        'Open daily from 07:00 breakfast through 23:00 dinner.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '13:00–15:30 for breezy coastal lunch',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Hôtel Val d'Anfa, Angle Boulevard Océan Atlantique & Corniche, Val d'Anfa, Casablanca 20000",
        lat: 33.5977,
        lng: -7.6688
      },
      googleRating: 4.2,
      googleReviewCount: 520,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 160,
      theforkRating: 4.0,
      theforkReviewCount: 55,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 520,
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
      googleMapsUrl: 'https://maps.google.com/?q=Hotel+Val+d+Anfa+Casablanca',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212522797070',
      bookingUrl: 'https://valdanfahotel.com',
      whatsappNumber: '',
      website: 'https://valdanfahotel.com',
      instagram: 'https://instagram.com/hotelclubval',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: '4-Star Hotel Pricing', tagColor: 'money', tone: 'good', description: 'Standard resort-hotel pricing (~280–420 MAD/person); transparent itemized hotel billing.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Hotel Kitchen', tagColor: 'water', tone: 'good', description: "Reliable Hôtel Val d'Anfa hygiene across breakfast buffets, Mediterranean mezze, and grilled fish.", state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Hotel Mediterranean & Seafood', tagColor: 'food', tone: 'good', description: 'Classic coastal Mediterranean dishes and pasta rather than traditional street Moroccan food; serves alcohol.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Breezy Atlantic Terrace', tagColor: 'safety', tone: 'good', description: 'Pleasant elevated palm garden terrace with Wi-Fi, free hotel parking, and step-free access.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Steady Resort Service', tagColor: 'safety', tone: 'good', description: 'Courteous hotel team; pacing can slow when large conference groups dine simultaneously.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-les-halles',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'business-friendly', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'afternoon-tea', 'dinner'],
      experienceTypes: ['casual', 'cafes-tea', 'bakery'],
      foodStyles: ['French-Moroccan', 'Mediterranean', 'Seafood', 'Cafe & Pastry', 'Grill & BBQ', 'Moroccan'],
      cuisineTags: ['international', 'cafe-pastry', 'seafood'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'sensory-seeker', 'nomad', 'first-timer', 'culture'],
      vibeTags: ['bustling', 'local-favorite', 'step-free', 'family-friendly'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 22,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'afternoon-tea',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'halal',
        'vegetarian',
        'dry',
        'wifi',
        'ac',
        'terrace',
        'step-free',
        'wheelchair-accessible',
        'family',
        'family-friendly',
        'couple',
        'price-mid',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Les Halles',
      neighborhood: 'Longchamp',
      description: "Contemporary European-style market hall, coffee roastery, artisan bakery, and brasserie under a luminous glass roof at 11 Rue d'Ifrane (CIL / Longchamp border).",
      customStory: 'Designed around open culinary counters—butcher grill, seafood stall, bakery, and specialty roaster—Les Halles brings Parisian market-hall dining to western Casablanca.',
      tip: 'Drop by from 08:00 for roastery espresso and complete breakfast spreads, or dine across the grill and seafood stalls before the strict 23:00 closing time.',
      badge: 'local-favorite',
      bestDishes: [
        'Brochettes Filet & Majhool (Façon Fondue)',
        'Le Carpaccio de Bœuf',
        'Gyozas de Poulet Croustillants',
        'Formule Petit-Déjeuner Complète'
      ],
      pros: [
        'Spacious glass-roof market architecture with in-house bakery and specialty roaster',
        'Consistent, attentive table service from morning brunch through dinner',
        'Wide culinary variety spanning grilled meats, seafood, French plates, and Moroccan tagines'
      ],
      cons: [
        'Closes promptly at 23:00 (not suited for late-night socializing)',
        'Higher check average than standard neighborhood Casablanca cafés'
      ],
      knowBeforeYouGo: [
        'Closes strictly at 23:00.',
        'Valet or street parking along Rue d’Ifrane.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '09:00–11:30 for brunch or 19:30–21:30 for grill dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "11 Rue d'Ifrane, CIL / Longchamp, Casablanca 20450, Morocco",
        lat: 33.57319,
        lng: -7.6567
      },
      googleRating: 4.2,
      googleReviewCount: 700,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 150,
      theforkRating: 4.2,
      theforkReviewCount: 60,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 700,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=33.57319,-7.65670',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212522940698',
      bookingUrl: 'https://www.leshalles.ma/',
      whatsappNumber: '',
      website: 'https://www.leshalles.ma/',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'breakfast-coffee',
            title: 'Breakfast, Specialty Coffee & Cold-Pressed Juices',
            description: 'Published morning formulas, roastery coffee, and cold-pressed juices from leshalles.ma.',
            items: [
              { id: 'leshalles-bf-complete', name: 'Formule Petit-Déjeuner Complète', description: 'Complete morning breakfast spread with artisan breads, pastries, eggs, hot drink, and juice (varies 70–110 MAD by formula).', price: 90, isSignature: true, dietary: ['halal'] },
              { id: 'leshalles-bf-kids', name: 'La Petite Escale (Kids Breakfast)', description: "Children's breakfast formula with pastry and beverage.", price: 55, dietary: ['halal', 'vegetarian'] },
              { id: 'leshalles-juice-coldpress', name: "Cold-Pressed Fresh Juice (L'Incontournable / Détox)", description: 'Freshly cold-pressed seasonal fruit and vegetable blends (35–50 MAD).', price: 42, dietary: ['halal', 'vegan', 'vegetarian'] },
              { id: 'leshalles-coffee-latte', name: 'Cappuccino / Café Latte', description: 'In-house roasted specialty espresso with steamed milk (35–40 MAD).', price: 38, dietary: ['halal', 'vegetarian'] },
              { id: 'leshalles-coffee-espresso', name: 'Espresso / Café', description: 'Single specialty roast espresso brewed on site.', price: 28, dietary: ['halal', 'vegan', 'vegetarian'] }
            ]
          },
          {
            id: 'market-starters-grill',
            title: 'Market Stalls & Sharing Plates',
            description: 'Signature starters and grill plates from Le Grill du Boucher and sharing counters.',
            items: [
              { id: 'leshalles-brochettes', name: 'Brochettes Filet & Majhool (Façon Fondue)', description: 'Tender beef tenderloin skewers paired with rich fondue-style Majhool date accompaniment.', price: 120, isSignature: true, dietary: ['halal'] },
              { id: 'leshalles-carpaccio', name: 'Le Carpaccio de Bœuf', description: 'Thinly sliced raw beef seasoned with herbs, olive oil, and aged cheese.', price: 110, dietary: ['halal'] },
              { id: 'leshalles-gyozas', name: 'Gyozas de Poulet Croustillants', description: 'Crispy golden-seared chicken dumplings served with savory dipping sauce.', price: 85, dietary: ['halal'] }
            ]
          }
        ]
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Upscale Market Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Printed menus list exact prices across breakfast sets (70–110 MAD), coffees (28–40 MAD), and grill/fish mains (110+ MAD) with card payment accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Modern Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Modern CIL/Longchamp market-hall kitchen and cold-pressed juice counter praised for clean presentation, fresh seafood turnover, and quality cuts.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Brasserie & Market Stalls',
        tagColor: 'food',
        tone: 'good',
        description: 'Blends French-Mediterranean brasserie staples, artisan viennoiserie, fresh fish, and local beef tagines rather than strictly traditional street food.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Bright Glass-Roof Hall',
        tagColor: 'safety',
        tone: 'good',
        description: 'Warm, stylish interior with high glass ceilings, Wi-Fi, AC, and terrace seating away from medina street touts.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Polished, Closes at 23:00',
        tagColor: 'safety',
        tone: 'good',
        description: 'Consistently reviewed as welcoming and professional; note the kitchen and doors close promptly at 23:00.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-le-pavillon-cfc',
    city: 'casablanca',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'business-friendly', 'large-groups'],
      mealTypes: ['lunch', 'afternoon-tea', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'bistro', 'romantic'],
      foodStyles: ['French Brasserie', 'Mediterranean', 'Seafood', 'Grill & BBQ'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'social-collector', 'luxury', 'culture'],
      vibeTags: ['courtyard', 'shaded', 'live-music', 'romantic', 'step-free'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 60,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'terrace', 'courtyard', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'fine-dining',
        'fine',
        'price-premium',
        'seafood',
        'grill',
        'lunch',
        'dinner',
        'afternoon-tea',
        'drinks',
        'alcohol',
        'halal',
        'vegetarian',
        'terrace',
        'courtyard',
        'live-music',
        'parking',
        'wifi',
        'ac',
        'step-free',
        'wheelchair-accessible',
        'couple',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Le Pavillon CFC',
      seoTitle: 'Le Pavillon CFC Casablanca: Menu, Prices',
      disableStandaloneMenu: true,
      neighborhood: 'Hay Hassani',
      description: 'Upscale French brasserie set inside the restored 1930s Aéro-Club du Maroc pavilion at Casablanca Finance City, surrounded by a lush 1,500 m² hidden palm garden, green zellige fountains, and Parisian terraces. Halal meat dishes are available alongside a full licensed bar.',
      customStory: 'Occupying the historic 1930s Camp Cazes aviation clubhouse amid modern CFC towers, Le Pavillon pairs French raw-bar brasserie classics with serene heritage gardens.',
      tip: 'Reserve ahead for a shaded garden terrace table at business lunch or Friday/Saturday nights when live piano and vocalists perform; smart-chic attire is advised.',
      badge: 'splurge',
      bestDishes: [
        'Terrine de Foie Gras Maison',
        'Sea Bass Carpaccio with Argan Oil & Espelette',
        'Huîtres Fraîches (Oysters)',
        'Vitello Tonnato'
      ],
      pros: [
        'Historic Camp Cazes aviation building framed by a tranquil 1,500 m² palm and jacaranda garden',
        'Refined French brasserie menu featuring raw bar oysters, foie gras, Josper-grilled cuts, and classic French desserts',
        'Live piano and vocal evenings on Fridays and Saturdays'
      ],
      cons: [
        'Fine-dining pricing averaging ~550+ MAD per person for a full meal (starters 140–275 MAD)',
        'Advance table booking is strongly recommended, especially for outdoor garden seating'
      ],
      knowBeforeYouGo: [
        'Smart-chic dress code encouraged for evening dining.',
        'Valet parking, Wi-Fi, and credit cards accepted; well-suited for CFC business lunches.',
        'Halal meat dishes available; licensed bar serves wine, beer, and cocktails.',
        'Some directories list breakfast/brunch service from 07:00 (07:00–22:30 weekdays, 07:00–23:00 weekends); confirm morning hours directly (+212 529 200 800) before arriving early.'
      ],
      quickFacts: [
        { label: 'Cuisine', value: 'French Brasserie & Raw Bar' },
        { label: 'Typical Spend', value: 'Starters 140–275 MAD · Full meal ~550+ MAD/person' },
        { label: 'Halal & Bar', value: 'Halal meat dishes available; licensed bar serves alcohol' },
        { label: 'Dress Code & Extras', value: 'Smart-chic evenings · Valet, Wi-Fi & cards accepted' },
        { label: 'Public Rating', value: '4.5/5 on Google Reviews (513–604 reviews)' }
      ],
      faqs: [
        {
          question: 'How much does a meal cost at Le Pavillon CFC in Casablanca?',
          answer: 'Published raw bar and brasserie starters range from 140 to 275 MAD (with optional Lianozoff caviar from 1,200 to 1,950 MAD). Expect a full meal average around 550+ MAD per person depending on mains and drinks.'
        },
        {
          question: 'Does Le Pavillon CFC serve halal food or alcohol?',
          answer: 'Le Pavillon CFC is a French brasserie that offers halal meat dishes and seafood alongside a licensed bar serving wine, beer, and cocktails. Traditional items like duck foie gras are also on the menu, so check with your server if you have strict dietary preferences.'
        },
        {
          question: 'What main courses and desserts are served at Le Pavillon CFC?',
          answer: 'Beyond the published raw bar and cold starters, Le Pavillon CFC serves seasonal French brasserie mains including grilled fish, Josper-grilled cuts, mushroom risotto, and Burgundy snails, plus salads (e.g., Salade du pêcheur 185 MAD) and classic French desserts such as thin apple tart (tarte fine aux pommes), chocolate fondant, and pistachio Paris-Brest.'
        },
        {
          question: 'What are the opening hours and dress code at Le Pavillon CFC?',
          answer: 'Le Pavillon CFC serves lunch and dinner daily from 12:00 to 23:00 inside Casablanca Finance City (3 Rue de l’Aéropostale, Hay Hassani; +212 529 200 800 / WhatsApp +212 636 404 052). Some listings also note breakfast/brunch from 07:00—confirm morning openings by phone. Smart-chic attire, Wi-Fi, credit cards, and valet parking are available.'
        }
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '12:30–14:30 for garden business lunch or Friday/Saturday 20:30+ for live piano',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Street Retail, 3 Rue de l'Aéropostale, Casablanca Finance City, Casablanca 20250, Morocco",
        lat: 33.5354,
        lng: -7.6631
      },
      googleRating: 4.5,
      googleReviewCount: 500,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 80,
      theforkRating: 4.4,
      theforkReviewCount: 40,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 200,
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
      googleMapsUrl: 'https://maps.google.com/maps/search/le+pavillon+cfc/data=!4m2!3m1!1s0xda7d3681d851eab:0x23f037f6054eaef2',
      reservationMethod: ['phone', 'whatsapp'],
      reservationContact: '+212529200800',
      bookingUrl: '',
      whatsappNumber: '+212636404052',
      website: 'not-available',
      instagram: 'https://instagram.com/lepavilloncfc',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'oysters-caviar',
            title: 'Raw Bar, Oysters & Caviar',
            description: 'Fresh oysters and Lianozoff caviar service published on sam.ma.',
            items: [
              { id: 'pavillon-caviar-50', name: 'Siberian Caviar Lianozoff (50g)', description: '50g tin of Siberian caviar served with traditional accompaniments.', price: 1950 },
              { id: 'pavillon-caviar-30', name: 'Siberian Caviar Lianozoff (30g)', description: '30g tin of Siberian caviar.', price: 1200 },
              { id: 'pavillon-oysters-12', name: '12 Fresh Oysters', description: 'Served chilled with rye bread, salted butter, wine vinegar, and shallots.', price: 275, isSignature: true },
              { id: 'pavillon-oysters-9', name: '9 Fresh Oysters', description: 'Served with rye bread, salted butter, and shallot mignonette.', price: 210 },
              { id: 'pavillon-oysters-6', name: '6 Fresh Oysters', description: 'Half-dozen chilled oysters with classic condiments.', price: 140 }
            ]
          },
          {
            id: 'brasserie-starters',
            title: 'Brasserie Starters & Carpaccios',
            description: 'Published French brasserie entrées. Seasonal main courses (grilled fish, Josper-grilled meats, mushroom risotto, Burgundy snails) and classic French desserts (tarte fine aux pommes, chocolate fondant, pistachio Paris-Brest) rotate throughout the year; full meals average ~550+ MAD/person.',
            items: [
              { id: 'pavillon-foiegras', name: 'House Foie Gras Terrine', description: 'Homemade duck foie gras terrine served with toasted Parisian brioche.', price: 240, isSignature: true },
              { id: 'pavillon-seabass-argan', name: 'Sea Bass Carpaccio (Argan Oil & Espelette)', description: 'Fresh line-caught sea bass dressed with Moroccan argan oil, lemon, and Espelette pepper.', price: 160, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'pavillon-vitello', name: 'Vitello Tonnato', description: 'Thinly sliced roasted veal topped with creamy tonnato sauce and caper berries.', price: 160, dietary: ['halal'] },
              { id: 'pavillon-beef-carpaccio', name: 'Beef Carpaccio', description: 'Chilled raw beef slices topped with aged parmesan shavings, rocket, and toasted pine nuts.', price: 155, dietary: ['halal', 'gluten-free'] },
              { id: 'pavillon-seabass-pickles', name: 'Sea Bass Carpaccio (Cucumber Pickles)', description: 'Delicate sea bass slices paired with crisp cucumber pickles.', price: 150, dietary: ['halal', 'gluten-free'] }
            ]
          }
        ]
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Fine-Dining Budget (~550+ MAD)',
        tagColor: 'money',
        tone: 'caution',
        description: 'High-end Casa Finance City brasserie pricing (starters 140–240 MAD, full meals ~550+ MAD/person); check wine/bar pours before ordering.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'High-End Raw Bar Standards',
        tagColor: 'water',
        tone: 'good',
        description: 'Upmarket kitchen standards trusted for raw oysters, sea bass carpaccio, and Josper-grilled Béni Mellal beef cuts.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Classic French Brasserie',
        tagColor: 'food',
        tone: 'good',
        description: 'Authentic French brasserie menu (Burgundy snails, foie gras, mushroom risotto, Paris-Brest) rather than traditional Moroccan dining; serves alcohol.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: '1,500 m² Hidden Garden',
        tagColor: 'safety',
        tone: 'good',
        description: 'Oasis of centenary palms, jacarandas, and Art Deco salons tucked between CFC towers; smart-chic dress code encouraged.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Book Terrace Ahead',
        tagColor: 'safety',
        tone: 'good',
        description: 'Polished fine-dining service tailored to business lunches and evening guests; book via +212 5 29 20 08 00 for garden seating.',
        state: 'verified'
      }
    ],

    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 4.5, maxRating: 5, url: 'https://maps.google.com/maps/search/le+pavillon+cfc/data=!4m2!3m1!1s0xda7d3681d851eab:0x23f037f6054eaef2' }
      ],
      reviews: [
        {
          id: 'pav-cfc-rev-1',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-09-26',
          source: 'Google Maps',
          rating: 5,
          sentiment: 'good',
          tags: ['Garden Setting', 'Terrace', 'Atmosphere'],
          text: "Le Pavillon offers an exceptional setting, a magnificent garden where you immediately feel transported away from the city."
        },
        {
          id: 'pav-cfc-rev-2',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-10-15',
          source: 'Restaurant Guru',
          rating: 5,
          sentiment: 'good',
          tags: ['Service', 'Hospitality', 'Reservations'],
          text: "Un véritable coup de cœur ! L'accueil est tout simplement extraordinaire, avec un service irréprochable et une équipe professionnelle. Réservation conseillée pour la terrasse."
        }
      ]
    }
  },

  {
    id: 'eat-casablanca-baristas-almaz',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'afternoon-tea', 'dinner'],
      experienceTypes: ['casual', 'cafes-tea'],
      foodStyles: ['Cafe & Pastry', 'International', 'Grill & BBQ', 'Moroccan', 'Dessert'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'nomad', 'first-timer'],
      vibeTags: ['bustling', 'family-friendly', 'step-free', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 16,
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
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'afternoon-tea',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'moroccan',
        'grill',
        'halal',
        'vegetarian',
        'dry',
        'wifi',
        'ac',
        'terrace',
        'parking',
        'delivery',
        'step-free',
        'wheelchair-accessible',
        'family',
        'family-friendly',
        'couple',
        'price-mid',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Baristas',
      neighborhood: 'Hay Hassani',
      description: 'Popular Moroccan specialty coffee shop, Belgian chocolatier, and all-day restaurant at Sela Park Almaz (with sister Casablanca locations in Californie, Morocco Mall, and Aeria Mall), known for indulgent chocolate desserts, gourmet brunches, and steaks.',
      customStory: 'Known across Casablanca’s retail parks for over-the-top Belgian chocolate crepes and family grill plates, Baristas bridges sweet afternoon hangouts and full dinners.',
      tip: 'Great for Belgian chocolate crêpes, waffles, or Wednesday Moroccan couscous/rfissa; visit outside weekend brunch peak hours for faster kitchen turnaround.',
      badge: 'local',
      bestDishes: [
        'Crêpes Sushi au Chocolat Belge',
        'Fettuccine Crêpe Oreo / Lotus',
        'Filet de Bœuf Purée',
        'Salade Baristas'
      ],
      pros: [
        'Expansive Belgian chocolate dessert menu alongside full savory grill and salad options',
        'Convenient Sela Park Almaz retail center parking, outdoor terrace, and Wi-Fi',
        'Dry, family-friendly setting with card payment and delivery support'
      ],
      cons: [
        'Service pace can feel slow or stretched during busy weekend rushes',
        'Specialty drinks and sweet plates are pricier than typical Moroccan cafés'
      ],
      knowBeforeYouGo: [
        'Free retail center parking at Sela Park Almaz.',
        'Sweets and milkshakes are rich and large enough to share.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '10:00–12:00 or 16:00–18:30 for chocolate desserts',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Sela Park Almaz, Pénétrante d'Azbane, Hay Hassani, Casablanca 20300, Morocco",
        lat: 33.50858,
        lng: -7.66996
      },
      googleRating: 4.3,
      googleReviewCount: 250,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 45,
      theforkRating: 4.0,
      theforkReviewCount: 20,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 250,
      openTime: '07:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '07:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '07:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '07:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '07:00', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=33.50858,-7.66996',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212522505404',
      bookingUrl: 'https://baristas.info',
      whatsappNumber: '',
      website: 'https://baristas.info',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'salads-starters',
            title: 'Salads & Starters',
            description: 'Fresh lunch bowls and signature Baristas salads (Yumlo / Casablanca menu rates).',
            items: [
              { id: 'baristas-sal-exotique', name: 'Salade Exotique (Seafood)', description: 'Mixed fresh seafood salad with seasonal greens and house dressing.', price: 85, dietary: ['halal'] },
              { id: 'baristas-sal-quinoa', name: 'Quinoa Gambas', description: 'Warm and chilled quinoa bowl topped with sautéed prawns.', price: 75, dietary: ['halal'] },
              { id: 'baristas-sal-baristas', name: 'Salade Baristas', description: 'House signature composed salad.', price: 70, isSignature: true, dietary: ['halal'] },
              { id: 'baristas-sal-cesar', name: 'Salade César / Protéinée', description: 'Classic Caesar or high-protein grilled chicken salad.', price: 65, dietary: ['halal'] }
            ]
          },
          {
            id: 'mains-grill',
            title: 'Main Courses, Grill & Moroccan Specials',
            description: 'Steaks, grilled skewers, fish, and traditional Moroccan plates (Glovo / Yumlo rates).',
            items: [
              { id: 'baristas-main-souris', name: "Souris d'Agneau (12-Hour Slow-Cooked)", description: 'Braised lamb shank slow-cooked for 12 hours until tender.', price: 306, dietary: ['halal'] },
              { id: 'baristas-main-filet', name: 'Filet de Bœuf', description: 'Grilled beef tenderloin served with creamy mashed potatoes and sauce.', price: 192, isSignature: true, dietary: ['halal'] },
              { id: 'baristas-main-entrecote', name: 'Entrecôte Grillée', description: 'Char-grilled beef ribeye steak with sides.', price: 168, dietary: ['halal'] },
              { id: 'baristas-main-saumon', name: 'Pavé de Saumon Grillé', description: 'Seared Atlantic salmon fillet with seasonal accompaniments.', price: 155, dietary: ['halal'] },
              { id: 'baristas-main-couscous', name: 'Moroccan Couscous', description: 'Traditional steamed semolina couscous with vegetables and tender meat.', price: 80, dietary: ['halal'] },
              { id: 'baristas-main-brochettes', name: 'Brochettes (Chicken or Kefta)', description: 'Grilled marinated chicken or spiced minced beef skewers.', price: 75, dietary: ['halal'] },
              { id: 'baristas-main-escalope', name: 'Escalope Milanaise', description: 'Crispy golden breaded chicken escalope.', price: 65, dietary: ['halal'] }
            ]
          },
          {
            id: 'sweets-drinks',
            title: 'Belgian Chocolate Sweets & Drinks',
            description: 'Signature crêpes, waffles, hot chocolates, and gourmet milkshakes.',
            items: [
              { id: 'baristas-sweet-crepesushi', name: 'Crêpes Sushi (Raspberry / Pistachio / Brownie)', description: 'Rolled thin crêpes filled with fruit or brownie and Belgian chocolate drizzle (69–77 MAD).', price: 73, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'baristas-sweet-fettuccine', name: 'Fettuccine Crêpe (Classic / Oreo / Lotus)', description: 'Ribbon-cut crêpe strips topped with warm Belgian chocolate and cookie crumble (65–72 MAD).', price: 68, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'baristas-sweet-waffle', name: 'Gaufres (Croquante / Oreo / Lotus)', description: 'Crisp Belgian-style waffle with chocolate, Oreo, or Lotus Biscoff topping (65–67 MAD).', price: 66, dietary: ['halal', 'vegetarian'] },
              { id: 'baristas-drink-chocolat', name: 'Hot Chocolates & Gourmet Milkshakes', description: 'Rich Belgian hot chocolate or blended Oreo, Lotus, or Brownie milkshake.', price: 66, dietary: ['halal', 'vegetarian'] }
            ]
          }
        ]
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Pricier Café Chain',
        tagColor: 'money',
        tone: 'caution',
        description: 'Prices are clearly printed (desserts/drinks ~65–77 MAD, mains 65–306 MAD), though several reviewers note sweets and shakes feel expensive for a casual café.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Mall-Center Standard',
        tagColor: 'water',
        tone: 'good',
        description: 'Modern commercial-center cafe kitchen at Sela Park Almaz with clean prep standards and family-friendly hygiene.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Belgian Sweets & All-Day Cafe',
        tagColor: 'food',
        tone: 'good',
        description: 'Specializes in Belgian chocolate desserts, brunch, and international grill fare (plus Wednesday Moroccan couscous/rfissa); completely dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Chic Cafe, Busy Weekends',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Modern, Instagram-friendly interior with terrace seating, Wi-Fi, and center parking, though weekend afternoons can feel crowded.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Slower at Peak Hours',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Friendly brand hospitality during quiet weekday mornings, but customer reviews note slow waits and inconsistent service at peak rush hours.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-espressolab-maarif',
    city: 'casablanca',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'couple', 'business-friendly'],
      mealTypes: ['breakfast', 'brunch', 'snack', 'afternoon-tea', 'drinks'],
      experienceTypes: ['cafes-tea', 'casual', 'bakery'],
      foodStyles: ['Cafe & Pastry', 'International'],
      cuisineTags: ['cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'nomad', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'local-favorite', 'step-free', 'relaxed'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 6,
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
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'breakfast',
        'brunch',
        'snack',
        'afternoon-tea',
        'drinks',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'halal',
        'vegetarian',
        'dry',
        'wifi',
        'ac',
        'terrace',
        'delivery',
        'step-free',
        'wheelchair-accessible',
        'budget',
        'price-budget',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Espressolab',
      neighborhood: 'Maârif',
      description: 'Popular third-wave specialty coffee roaster and laptop-friendly café at Urban Square in Maârif (with a sister Casablanca branch at Morocco Mall), loved by freelancers and students for power outlets, specialty lattes, croissants, and San Sebastian cheesecake.',
      customStory: 'Positioned in Maârif’s Urban Square courtyard, Espressolab is Casablanca’s go-to work café with wall outlets at almost every indoor table.',
      tip: 'Arrive before late afternoon if you want a seat near a wall outlet; bring mobile data as backup in case Wi-Fi slows down when the café is packed.',
      badge: 'local-favorite',
      bestDishes: [
        'Iced Spanish Latte',
        'Matcha Latte',
        'San Sebastian Cheesecake',
        'Croissant Omelette Sandwich'
      ],
      pros: [
        'Power sockets at most indoor tables, making it a top digital-nomad hub in Maârif',
        'Fair third-wave specialty coffee pricing (25–48 MAD) alongside fresh bakery & cheesecake',
        'Spacious indoor & outdoor Urban Square terrace seating with friendly staff'
      ],
      cons: [
        'Gets crowded quickly on weekday afternoons, making seats and Wi-Fi bandwidth competitive',
        "Interior lighting can feel dim in corners and chairs aren't all ergonomic for long shifts"
      ],
      knowBeforeYouGo: [
        'Order at the main counter; outlets are mainly inside along the perimeter benches.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '10:00–13:00 for open laptop seating with power outlets',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '16 Angle Rue Normandie et Yaata El Ifrani, Urban Square, Maârif, Casablanca 20100, Morocco',
        lat: 33.5855,
        lng: -7.6322
      },
      googleRating: 4.1,
      googleReviewCount: 600,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 55,
      theforkRating: 4.0,
      theforkReviewCount: 20,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 600,
      openTime: '10:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '10:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '10:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '10:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '10:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '10:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '10:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '10:00', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=33.5855,-7.6322',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212701071128',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://www.espressolab.com',
      instagram: 'https://www.instagram.com/espressolab/',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'espresso-matcha',
            title: 'Specialty Coffee & Matcha',
            description: 'Hot and iced espresso drinks, flavored lattes, and matcha (Glovo / Pricelisto Casablanca rates).',
            items: [
              { id: 'esplab-matcha', name: 'Matcha Latte (Hot or Iced)', description: 'Ceremonial-style green tea matcha whisked with steamed or iced milk (46–58 MAD).', price: 52, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'esplab-spanish', name: 'Spanish Latte (Hot or Iced)', description: 'Signature espresso blended with textured milk and condensed milk.', price: 47, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'esplab-caramel', name: 'Caramel Salé Latte / Nutellaté', description: 'Salted caramel or hazelnut-chocolate flavored espresso latte.', price: 42, dietary: ['halal', 'vegetarian'] },
              { id: 'esplab-latte', name: 'Café Latte / Cappuccino', description: 'Freshly roasted house espresso with silky micro-foam (38–46 MAD).', price: 42, dietary: ['halal', 'vegetarian'] },
              { id: 'esplab-americano', name: 'Espresso / Americano', description: 'House roast espresso shot or long black coffee (25–35 MAD).', price: 28, dietary: ['halal', 'vegan', 'vegetarian'] }
            ]
          },
          {
            id: 'bakery-sandwiches',
            title: 'Bakery, Sandwiches & Desserts',
            description: 'Fresh viennoiseries, savory café sandwiches, and cheesecakes (Yumlo / Glovo rates).',
            items: [
              { id: 'esplab-croissant-omelette', name: 'Croissant Omelette / Batbout Dinde Fumée', description: 'Flaky croissant stuffed with fresh omelette or smoked turkey batbout.', price: 55, dietary: ['halal'] },
              { id: 'esplab-panini', name: 'Panini Semoule / Crispy Chicken Sandwich', description: 'Warm pressed semolina panini or crispy chicken sandwich (50–55 MAD).', price: 53, dietary: ['halal'] },
              { id: 'esplab-sansebastian', name: 'San Sebastian Cheesecake', description: 'Creamy caramelized Basque-style cheesecake (46–58 MAD).', price: 52, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'esplab-tiramisu', name: 'Tiramisu', description: 'Classic espresso-soaked mascarpone layered dessert.', price: 40, dietary: ['halal', 'vegetarian'] },
              { id: 'esplab-pain-choco', name: 'Pain au Chocolat / Pain Suisse', description: 'Butter pastry with dark chocolate or pastry cream.', price: 18, dietary: ['halal', 'vegetarian'] },
              { id: 'esplab-croissant', name: 'Classic Butter Croissant', description: 'Golden baked French-style butter croissant.', price: 15, dietary: ['halal', 'vegetarian'] }
            ]
          }
        ]
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Transparent Café Prices',
        tagColor: 'money',
        tone: 'good',
        description: 'Clear counter prices (coffees 25–58 MAD, pastries 15–18 MAD) with no hidden service surcharges and full card support.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Franchise Coffeehouse',
        tagColor: 'water',
        tone: 'good',
        description: "Modern commercial espresso setup with sealed milk/bottled water and clean counter prep in Maârif's Urban Square.",
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Third-Wave Roastery Chain',
        tagColor: 'food',
        tone: 'good',
        description: 'Istanbul-origin specialty coffee chain focused on single-origin espresso, Spanish lattes, and European-style pastries; completely dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Outlets + Wi-Fi, Busy Peak',
        tagColor: 'safety',
        tone: 'good',
        description: 'Top Casablanca spot for laptop work with power outlets at tables, though seats fill up fast and Wi-Fi can dip at peak crowd hours.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Counter Pickup & Friendly Staff',
        tagColor: 'safety',
        tone: 'good',
        description: 'Welcoming staff and dog-friendly terrace; counter-order model keeps turnaround fast outside afternoon rush hours.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-blaban-maarif',
    city: 'casablanca',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['friends', 'family', 'couple', 'solo', 'kids-friendly'],
      mealTypes: ['snack', 'afternoon-tea', 'late-night'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Cafe & Pastry', 'Middle Eastern', 'Dessert'],
      cuisineTags: ['cafe-pastry'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'budget', 'first-timer'],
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
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'snack',
        'afternoon-tea',
        'late-night',
        'cafe-pastry',
        'halal',
        'vegetarian',
        'dry',
        'ac',
        'delivery',
        'step-free',
        'wheelchair-accessible',
        'budget',
        'price-budget',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'B.Laban',
      seoTitle: 'B.Laban (ب لبن) Casablanca: Menu & Prices',
      disableStandaloneMenu: true,
      neighborhood: 'Maârif',
      branchNote: 'Casablanca has 3 B.Laban locations: Maârif (6 Rue El Kadi Iass — covered here, phone +212 664 44 84 64), Avenue Tan-Tan, and Boulevard Al Qods. Always double-check which branch you select on delivery apps.',
      description: 'B.Laban (B Laban / ب لبن) is a viral Egyptian dairy and dessert chain (NOT Moroccan tea or pastilla). This listing covers the Maârif branch at 6 Rue El Kadi Iass in Casablanca, serving milk-soaked Qashtouta cakes, Roz Bel Laban rice puddings, Sweet Koshary, Salankate, mango milk cake, boneless ice cream, and pistachio kunafa creations.',
      customStory: 'Drawing massive evening lines in Maârif since opening, this Egyptian dessert phenomenon specializes in ultra-rich cream, kunafa, and rice-pudding bowls.',
      tip: 'Carry MAD cash in small bills (card terminals can be unreliable or short on change), go on weekday mornings to avoid long evening lines, and share one bowl if you dislike very sweet desserts. Opens at 12:00 on Fridays.',
      badge: 'local-favorite',
      bestDishes: [
        'Qashtouta & Lazy Cat Cake',
        'Sweet Koshary (Pistachio / Oreo Nutella)',
        'Dubai Chocolate Dessert',
        'El Qoora (The Sphere)'
      ],
      pros: [
        'Affordable viral Egyptian milk desserts (20–55 MAD) open until midnight every day',
        'Massive menu variety from mango/pistachio bowls to Sweet Koshary and Qashtouta',
        'Strictly halal and dry dessert spot ideal for late-night sweet cravings'
      ],
      cons: [
        'Very heavy queues and crowded seating during evenings and weekends (3.1/5 Google rating, ~801 reviews)',
        'Frequent customer complaints about disorganized counter service, inconsistent takeaway packing, card terminal issues, and overly sugary portions'
      ],
      knowBeforeYouGo: [
        'Opens at 12:00 on Fridays; 10:00–00:00 Sat–Thu (Maârif phone: +212 664 44 84 64).',
        '3 Casablanca branches exist: Maârif (6 Rue El Kadi Iass), Av. Tan-Tan, and Bd Al Qods.',
        'Allergen notice: desserts are very high in sugar and heavy dairy, with frequent pistachio/tree nuts and gluten.',
        'Bring cash in small bills; check Glovo for local delivery availability and expect peak queues after 20:00.'
      ],
      quickFacts: [
        { label: 'Also Searched As', value: 'B Laban · ب لبن الدار البيضاء' },
        { label: 'Casablanca Branches', value: 'Maârif (6 Rue El Kadi Iass), Av. Tan-Tan & Bd Al Qods' },
        { label: 'Opening Hours', value: 'Sat–Thu 10:00–00:00 · Fri 12:00–00:00' },
        { label: 'Payment & Delivery', value: 'Bring MAD cash (card terminal may be down) · Glovo' },
        { label: 'Allergens', value: 'High sugar, heavy dairy, pistachio/nuts & gluten' },
        { label: 'Public Rating', value: '3.1/5 on Google Maps (~801 reviews — hype queues & very sweet portions)' }
      ],
      faqs: [
        {
          question: 'Where is B.Laban (ب لبن) located in Casablanca?',
          answer: 'B.Laban has 3 locations in Casablanca: Maârif (6 Rue El Kadi Iass, phone +212 664 44 84 64 — covered by this page), Avenue Tan-Tan, and Boulevard Al Qods. Check the exact street address before visiting or ordering.'
        },
        {
          question: 'What are B.Laban Casablanca opening hours?',
          answer: 'B.Laban Maârif is open from 10:00 to 00:00 Saturday through Thursday, and opens later at 12:00 to 00:00 on Fridays after midday prayers. Weekday mornings (11:00–14:00) have the shortest queues.'
        },
        {
          question: 'What are the best desserts and prices on the B.Laban (B Laban) menu?',
          answer: 'B.Laban is an Egyptian dairy-dessert chain (it does not serve traditional Moroccan tea or pastilla). Desserts range from 20 to 55 MAD, including Sweet Koshary Pistachio (50 MAD), Lazy Cat Cake (50 MAD), Dubai Chocolate Dessert (50 MAD), Imbalya Pistachio (45 MAD), and El Qoora / The Sphere (35 MAD). Note that portions contain heavy dairy, high sugar, nuts, and gluten.'
        },
        {
          question: 'Does B.Laban Casablanca take card payments or delivery?',
          answer: 'Bring Moroccan Dirham (MAD) cash in small bills, as visitors often report card terminal issues or low change at peak times. Takeaway packing can be inconsistent during busy queues. Delivery is available locally via apps such as Glovo—check live branch stock.'
        }
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: '11:00–14:00 on weekdays to skip evening lines',
      averageWaitMinutes: 20,
      exactAddressAndCoordinates: {
        address: '6 Rue El Kadi Iass, Maârif, Casablanca 20330, Morocco',
        lat: 33.58611,
        lng: -7.63538
      },
      googleRating: 3.1,
      googleReviewCount: 801,
      tripadvisorRating: 3.2,
      tripadvisorReviewCount: 25,
      theforkRating: 3.2,
      theforkReviewCount: 10,
      restaurantguruRating: 3.1,
      restaurantguruReviewCount: 801,
      openTime: '10:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '10:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '10:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '10:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '10:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '10:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '10:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Opens at 12:00 on Fridays for Friday prayers (10:00–00:00 Sat–Thu).',
      googleMapsUrl: 'https://maps.google.com/?q=33.58611,-7.63538',
      reservationMethod: ['walk-in'],
      reservationContact: '+212664448464',
      bookingUrl: '',
      whatsappNumber: '+212664448464',
      website: 'not-available',
      instagram: 'https://www.instagram.com/b.laban.official/',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'signature-cakes',
            title: 'Signature Viral Cakes & Specialties',
            description: 'B.Laban signature Egyptian dairy desserts (Casablanca menu rates).',
            items: [
              { id: 'blaban-hopa', name: 'Hopa Tito Mambo', description: 'Layered sponge cake, whipped cream, and rich chocolate drizzle.', price: 55, dietary: ['halal', 'vegetarian'] },
              { id: 'blaban-lazy-cat', name: 'Lazy Cat Cake', description: 'Rich chocolate-soaked dairy cake topped with thick ganache.', price: 50, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'blaban-dubai', name: 'Dubai Chocolate Dessert', description: 'Crispy kunafa-pistachio filling layered with milk chocolate sauce.', price: 50, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'blaban-creme', name: 'Creme de la Creme / Riyadh Shortcake', description: 'Soft milk-soaked shortcake and cream cup.', price: 30, dietary: ['halal', 'vegetarian'] },
              { id: 'blaban-frawlieta', name: 'Frawlieta', description: 'Light strawberry and dairy cream dessert.', price: 20, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'koshary-qoora-imbalya',
            title: 'Sweet Koshary, El Qoora & Imbalya',
            description: 'Egyptian Roz Bel Laban rice pudding, crispy kunafa layers, and ice-cream bowls.',
            items: [
              { id: 'blaban-koshary-pistachio', name: 'Sweet Koshary (Pistachio / Pistachio Lotus)', description: 'Rice pudding, kunafa, pastry layers, and thick pistachio cream.', price: 50, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'blaban-imbalya-pistachio', name: 'Imbalya (Pistachio / Pistachio Lotus)', description: 'Layered cream dessert topped with roasted pistachio and Lotus sauce.', price: 45, dietary: ['halal', 'vegetarian'] },
              { id: 'blaban-koshary-oreo', name: 'Sweet Koshary (Oreo & Nutella)', description: 'Sweet rice pudding layered with crisp kunafa, Oreo crumble, and Nutella.', price: 40, dietary: ['halal', 'vegetarian'] },
              { id: 'blaban-qoora', name: 'El Qoora / The Sphere (Classic to Pistachio)', description: 'Signature chilled cream sphere coated in chocolate, mango, Lotus, or pistachio (30–40 MAD).', price: 35, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'blaban-imbalya-mango', name: 'Imbalya (Mango / Nutella / Oreo)', description: 'Fruit or chocolate-topped cream cup (30–35 MAD).', price: 32, dietary: ['halal', 'vegetarian'] }
            ]
          }
        ]
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Budget Sweets, Bring Cash',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Prices are affordable (20–55 MAD), though reviewers note card terminals (TPE) are sometimes unavailable or cashiers run low on small change—bring MAD cash.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'High Turnover, Busy Tables',
        tagColor: 'water',
        tone: 'caution',
        description: 'High product turnover keeps dairy desserts fresh, though heavy evening crowds occasionally leave indoor/street tables slow to be wiped down.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Authentic Viral Egyptian Chain',
        tagColor: 'food',
        tone: 'good',
        description: 'Official Egyptian B.Laban branch serving genuine Roz Bel Laban, Qashtouta, and Sweet Koshary; flavors skew very sweet and rich.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Long Lines & Crowded',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Noisy, high-energy viral shop with frequent queues spilling outside in the evening; best treated as a quick takeaway rather than a relaxed sit-down.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Slow & Disorganized at Peak',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Public reviews (~3.2★) frequently cite long waits and overwhelmed counter staff during peak night hours; visit midday for smoother service.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-moods-marina',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'friends', 'family', 'business-friendly', 'large-groups', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'afternoon-tea', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'cafes-tea'],
      foodStyles: ['Mediterranean', 'Italian', 'Cafe & Pastry', 'Moroccan', 'International'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'luxury-curator', 'first-timer', 'nomad', 'luxury'],
      vibeTags: ['sunset-view', 'relaxed', 'local-favorite', 'step-free', 'family-friendly'],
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
      hasDelivery: true,
      hasParking: true,
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'breakfast',
        'brunch',
        'lunch',
        'afternoon-tea',
        'dinner',
        'late-night',
        'cafes-tea',
        'cafe-pastry',
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'wifi',
        'ac',
        'terrace',
        'sunset-view',
        'medina',
        'beach',
        'parking',
        'delivery',
        'step-free',
        'wheelchair-accessible',
        'couple',
        'family',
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
      name: 'Moods Café-Restaurant',
      neighborhood: 'Centre-Ville',
      description: 'Spacious, light-filled waterfront café-restaurant at Marina Shopping on Rue Mourabitine with panoramic Atlantic views, all-day themed brunch formulas (Tangerois, French, Italian, Lebanese), wood-fired pizzas, risottos, and valet parking.',
      customStory: 'Positioned right at the Casablanca Marina promenade looking toward the ocean and Hassan II Mosque skyline, Moods holds one of the highest guest satisfaction ratings in the city.',
      tip: 'Ask for a window or waterfront terrace seat overlooking the Atlantic; great spot for morning Tangerois brunch or quiet weekday laptop work with free Wi-Fi.',
      badge: 'local-favorite',
      bestDishes: [
        'Formule Petit-Déjeuner Tangerois',
        'Truffle Cream Risotto',
        'Seafood Wood-Fired Pizza',
        'Tagliatelle Roquefort & Mushrooms'
      ],
      pros: [
        'Panoramic Atlantic & Casablanca Marina views with indoor and outdoor terrace seating',
        'Massive all-day menu from 08:00 to 00:00 covering Moroccan/international brunches, pizzas, pastas, and seafood',
        'High guest praise (4.8★ across 13,000+ reviews) for attentive hospitality, free Wi-Fi, and mall/valet parking'
      ],
      cons: [
        'Marina-tier pricing (~105–135 MAD breakfast sets, ~75–170 MAD mains)',
        'Popular waterfront tables fill quickly during weekend brunch and sunset hours'
      ],
      knowBeforeYouGo: [
        'Convenient underground parking available directly inside Marina Shopping.',
        'Ideal all-day stop before or after walking to the Old Medina or Hassan II Mosque.'
      ],
      viewType: 'marina',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '09:00–11:30 for Tangerois brunch or 17:30–19:30 for marina sunset',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Marina Shopping, Rue Mourabitine, Centre-Ville, Casablanca 20000, Morocco',
        lat: 33.60699,
        lng: -7.62064
      },
      googleRating: 4.8,
      googleReviewCount: 13000,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 420,
      theforkRating: 4.7,
      theforkReviewCount: 180,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 13000,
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
      googleMapsUrl: 'https://maps.google.com/?q=33.60699,-7.62064',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212522202025',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://moods.ma',
      instagram: 'https://www.instagram.com/moods.caferestaurant/',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'breakfast-brunch',
            title: 'Breakfast & Brunch Formulas',
            description: 'All-morning Moroccan and international breakfast spreads served with hot drinks and fresh juice (Pinjoy / Casablanca Marina rates).',
            items: [
              { id: 'moods-brunch-tangerois', name: 'Formule Tangerois (Moroccan Spread)', description: 'Baghrir, msemmen, harcha, batbout, khlii with eggs, bissara, mint tea, and fresh orange juice (105–135 MAD).', price: 120, isSignature: true, dietary: ['halal'] },
              { id: 'moods-brunch-intl', name: 'Made in France / Italy / Healthy / Libanais Set', description: 'Themed set with viennoiserie, eggs-to-order, avocado bruschetta, muesli, or Lebanese mezze (95–130 MAD).', price: 115, isSignature: true, dietary: ['halal'] },
              { id: 'moods-muesli', name: 'Muesli & Oats Bowl', description: 'Chilled oats, yogurt, fresh fruit, and honey.', price: 60, dietary: ['halal', 'vegetarian'] },
              { id: 'moods-eggs-khlii', name: "Tagine d'Œufs au Khlii", description: 'Traditional clay-pot baked eggs with spiced preserved beef.', price: 40, dietary: ['halal'] }
            ]
          },
          {
            id: 'pizzas-pastas-mains',
            title: 'Wood-Fired Pizzas, Pasta & Risotto',
            description: 'Mediterranean mains, seafood pizzas, and creamy risottos (Pinjoy / Tablio rates).',
            items: [
              { id: 'moods-risotto-truffle', name: 'Truffle Cream or Seafood Risotto', description: 'Creamy Arborio risotto finished with truffle cream or fresh Atlantic seafood (110–170 MAD).', price: 145, isSignature: true, dietary: ['halal'] },
              { id: 'moods-pizza-seafood', name: 'Pizza aux Fruits de Mer', description: 'Wood-fired pizza topped with shrimp, calamari, tomato sauce, and mozzarella.', price: 120, isSignature: true, dietary: ['halal'] },
              { id: 'moods-pizza-truffle', name: 'Pizza Quatre Fromages / Truffe', description: 'Four-cheese or truffle-creamed artisan pizza.', price: 110, dietary: ['halal', 'vegetarian'] },
              { id: 'moods-pizza-margherita', name: 'Pizza Margherita / Végétarienne', description: 'Classic tomato, mozzarella, and basil or roasted seasonal vegetables (75–85 MAD).', price: 80, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'coffee-tea',
            title: 'Coffee & Moroccan Mint Tea',
            description: 'All-day café beverages.',
            items: [
              { id: 'moods-cappuccino', name: 'Cappuccino', description: 'Espresso with rich steamed milk foam.', price: 42, dietary: ['halal', 'vegetarian'] },
              { id: 'moods-mint-tea', name: 'Moroccan Mint Tea', description: 'Freshly brewed green tea with spearmint.', price: 32, dietary: ['halal', 'vegan', 'vegetarian'] },
              { id: 'moods-espresso', name: 'Espresso', description: 'Single-shot Italian-style espresso.', price: 27, dietary: ['halal', 'vegan', 'vegetarian'] }
            ]
          }
        ]
      }
    },

    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Marina Mid-Upper Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Clearly itemized menu (~100–170 MAD per meal; coffees 27–42 MAD) aligned with Casablanca Marina dining, accepting cards and cash.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Marina Kitchen Standard',
        tagColor: 'water',
        tone: 'good',
        description: 'Well-maintained modern restaurant inside Marina Shopping with high daily volume and reliable kitchen hygiene.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Mediterranean & Moroccan Brunch',
        tagColor: 'food',
        tone: 'good',
        description: 'Broad Mediterranean-international menu paired with traditional Tangerois breakfast spreads and khlii egg tagines; completely dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Ocean Views + Free Wi-Fi',
        tagColor: 'safety',
        tone: 'good',
        description: 'Bright, panoramic oceanfront setting at Marina Shopping with valet/mall parking, outdoor terrace, and Wi-Fi suitable for casual remote work.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: '4.8★ Attentive Hospitality',
        tagColor: 'safety',
        tone: 'good',
        description: 'Consistently praised across 13,000+ Google reviews for warm, professional service from 08:00 to midnight; reserve or go early on weekends.',
        state: 'verified'
      }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-crusty-bourgogne',
    city: 'casablanca',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'snack'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Grill & BBQ', 'Middle Eastern', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 9,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'budget',
        'price-budget',
        'grill',
        'lunch',
        'dinner',
        'late-night',
        'snack',
        'halal',
        'dry',
        'delivery',
        'ac',
        'family',
        'ramadan-friendly',
        'step-free',
        'wheelchair-accessible'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Crusty',
      neighborhood: 'Anfa Supérieur',
      description: 'Popular Moroccan fast-casual roasted chicken house at RAFINA Résidences in Bourgogne (Anfa Supérieur border), known for oven-roasted marinated chicken, spiced Kebsa rice bowls, chicken-pasta boxes, and late-night buzzer counter pickup.',
      customStory: 'Built for fast late-night takeaway and delivery in western Bourgogne, Crusty pairs generous Kebsa rice trays with tender roasted chicken.',
      tip: 'Order the Half-Chicken or Chicken & Kebsa Rice combo for generous portions at 50–85 MAD, or order via Glovo/Yassir Food until midnight.',
      badge: 'local',
      bestDishes: [
        '1/2 Poulet & Riz Kebsa',
        'Kebsa Poulet',
        '2 Pilons & Pasta',
        'Cheesy Fries Box'
      ],
      pros: [
        'Generous roasted chicken and spiced Kebsa rice combos from 35 to 115 MAD',
        'Fast counter buzzer pickup and wide Glovo/Yassir Food delivery availability',
        'Open daily from 11:00 to 00:00'
      ],
      cons: [
        'Very limited dine-in seating; primarily geared toward takeaway and delivery',
        'Fried items and rice combos can feel rich/oily during late-night rushes'
      ],
      knowBeforeYouGo: [
        'Best ordered for takeaway or delivery via Glovo / Yassir Food.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: '19:30–23:30 for fast evening takeaway or delivery',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'RAFINA Résidences Bourgogne, Angle Boulevard Tantan et Avenue Mohamed Sijilmassi, Casablanca 20250, Morocco',
        lat: 33.5988,
        lng: -7.6464
      },
      googleRating: 4.3,
      googleReviewCount: 320,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 15,
      theforkRating: 4.0,
      theforkReviewCount: 10,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 320,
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
      googleMapsUrl: 'https://maps.google.com/?q=33.5988,-7.6464',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212601526352',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'poulet-wings',
            title: 'Oven-Roasted Chicken & Wings',
            description: 'Signature marinated crispy/roasted chicken pieces published on Yumlo Casablanca.',
            items: [
              { id: 'crusty-whole-chicken', name: 'Poulet Entier (Whole Chicken)', description: 'Full marinated oven-roasted crispy chicken.', price: 95, dietary: ['halal'] },
              { id: 'crusty-half-chicken', name: '1/2 Poulet (Half Chicken)', description: 'Half marinated roasted chicken.', price: 65, isSignature: true, dietary: ['halal'] },
              { id: 'crusty-wings-3', name: '3 Ailes de Poulet (3 Chicken Wings)', description: 'Three spiced crispy chicken wings.', price: 30, dietary: ['halal'] },
              { id: 'crusty-drumstick-1', name: '1 Pilon (1 Drumstick)', description: 'Single marinated chicken drumstick.', price: 25, dietary: ['halal'] }
            ]
          },
          {
            id: 'kebsa-rice-pasta',
            title: 'Kebsa Rice & Pasta Combos',
            description: 'Hearty chicken combos paired with spiced Kebsa rice or pasta (Yumlo / Glovo rates).',
            items: [
              { id: 'crusty-whole-rice', name: 'Poulet Entier & Riz Kebsa', description: 'Whole roasted chicken served over fragrant spiced Kebsa rice.', price: 115, dietary: ['halal'] },
              { id: 'crusty-whole-pasta', name: 'Poulet Entier & Pasta', description: 'Whole roasted chicken with creamy seasoned pasta.', price: 115, dietary: ['halal'] },
              { id: 'crusty-half-pasta', name: '1/2 Poulet & Pasta', description: 'Half roasted chicken served with pasta.', price: 90, dietary: ['halal'] },
              { id: 'crusty-half-rice', name: '1/2 Poulet & Riz Kebsa', description: 'Half roasted chicken over spiced Kebsa rice.', price: 85, isSignature: true, dietary: ['halal'] },
              { id: 'crusty-filet-pasta', name: 'Filet & Pasta', description: 'Crispy chicken fillet served with creamy pasta.', price: 70, dietary: ['halal'] },
              { id: 'crusty-2pilons-rice', name: '2 Pilons & Riz Kebsa', description: 'Two chicken drumsticks with spiced Kebsa rice.', price: 65, dietary: ['halal'] },
              { id: 'crusty-2pilons-pasta', name: '2 Pilons & Pasta', description: 'Two chicken drumsticks served with pasta.', price: 65, dietary: ['halal'] },
              { id: 'crusty-1pilon-rice', name: '1 Pilon & Riz Kebsa', description: 'Single chicken drumstick served over Kebsa rice.', price: 50, dietary: ['halal'] },
              { id: 'crusty-kebsa-poulet', name: 'Kebsa Poulet', description: 'Fragrant spiced Kebsa rice plate with shredded roasted chicken.', price: 35, isSignature: true, dietary: ['halal'] }
            ]
          },
          {
            id: 'sides-desserts',
            title: 'Loaded Fries, Sides & Dessert Jars',
            description: 'Quick sides, soft drinks, and sweet dessert cups.',
            items: [
              { id: 'crusty-fries-box', name: 'Cheesy / Spicy Fries Box', description: 'Loaded fries topped with melted cheese sauce or house spice blend (30–40 MAD).', price: 35, dietary: ['halal', 'vegetarian'] },
              { id: 'crusty-fries-cone', name: 'Cornet de Frites', description: 'Crisp golden French fries cone.', price: 25, dietary: ['halal', 'vegan', 'vegetarian'] },
              { id: 'crusty-tiramisu-jar', name: 'Tiramisu / Sweet Jar (Lotus, Oreo, Nutella, Strawberry)', description: 'Individual layered dessert cup.', price: 25, dietary: ['halal', 'vegetarian'] },
              { id: 'crusty-soda-1l', name: 'Soda 1L', description: '1-liter chilled soft drink bottle.', price: 20, dietary: ['halal', 'vegan', 'vegetarian'] }
            ]
          }
        ]
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Clear Budget Combos (25–115 MAD)', tagColor: 'money', tone: 'good', description: 'Straightforward fixed pricing on counter menus and delivery apps (35–85 MAD for Kebsa combos); zero hidden charges.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fast Turnover, Rich/Oily Items', tagColor: 'water', tone: 'caution', description: 'High-turnover oven-roasted chicken counter; note some diners mention fried sides and sauces lean rich/oily.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Halal Roasted Chicken & Kebsa', tagColor: 'food', tone: 'good', description: 'Modern Moroccan fast-food take on spiced Kebsa rice, roasted chicken, and pasta; 100% halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Takeout & Delivery Focus', tagColor: 'alert', tone: 'caution', description: 'Built around quick buzzer counter pickup and delivery rather than lingering sit-down dining.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Quick Pickup, Busy Peaks', tagColor: 'safety', tone: 'good', description: 'Fast prep praised for late-night bites, though peak-hour counter etiquette can feel brisk.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-little-mamma-cil',
    city: 'casablanca',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'friends', 'family', 'solo', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual'],
      foodStyles: ['Italian', 'Mediterranean', 'Pizza'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'first-timer', 'nomad'],
      vibeTags: ['bustling', 'local-favorite', 'family-friendly', 'step-free'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 16,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'lunch',
        'dinner',
        'late-night',
        'halal',
        'vegetarian',
        'dry',
        'delivery',
        'wifi',
        'ac',
        'terrace',
        'step-free',
        'wheelchair-accessible',
        'family',
        'family-friendly',
        'couple',
        'price-mid',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Little Mamma',
      neighborhood: 'Hay Hassani',
      description: 'Lively Moroccan Italian trattoria chain flagship at 381 Boulevard Sidi Abderrahmane (CIL / Hay Hassani border, with sister Casablanca outlets in Bourgogne, Maârif, and Moulay Youssef), beloved for Neapolitan-style burrata and truffle pizzas, baked pasta, and house tiramisu.',
      customStory: 'Warm wood-toned trattoria lighting and generous burrata-topped pizzas make Little Mamma a go-to casual dinner pick across Casablanca.',
      tip: 'Order the signature Pizza Burrata or Truffly pizza paired with Le Tiramisu Little Mamma, and dine slightly before 20:30 on weekends to beat peak terrace waits.',
      badge: 'local-favorite',
      bestDishes: [
        'Pizza Burrata',
        'Pizza Truffly',
        'Lasagna Al Pollo',
        'Le Tiramisu Little Mamma'
      ],
      pros: [
        'Cozy, stylish Italian trattoria setting with spacious terrace seating',
        'Well-priced artisanal pizzas and pastas (~69–99 MAD) plus popular tiramisu',
        'Halal-friendly, dry dining room with Glovo and Yumlo delivery available'
      ],
      cons: [
        'Service pace can slow down during crowded dinner rushes',
        'Occasional portion-size and pasta consistency complaints at peak times'
      ],
      knowBeforeYouGo: [
        'Arrive before 20:30 on weekends to avoid terrace waits.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '19:30–21:00 for early dinner without peak rush',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: '381 Boulevard Sidi Abderrahmane, CIL / Hay Hassani, Casablanca 20200, Morocco',
        lat: 33.5699,
        lng: -7.6646
      },
      googleRating: 4.4,
      googleReviewCount: 450,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 65,
      theforkRating: 4.3,
      theforkReviewCount: 30,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 450,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=33.5699,-7.6646',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://www.instagram.com/littlemamma.ma',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'artisanal-pizzas',
            title: 'Artisanal Pizzas',
            description: 'Published MAD pricing from Glovo & Yumlo Morocco.',
            items: [
              { id: 'littlemamma-pizza-burrata', name: 'Pizza Burrata', description: 'Tomato sauce, mozzarella, fresh creamy burrata, cherry tomatoes, arugula, parmesan, and pesto.', price: 95, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'littlemamma-pizza-truffly', name: 'Pizza Truffly', description: 'Signature truffle cream pizza with mozzarella and herbs.', price: 79, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'littlemamma-pizza-5fromaggi', name: 'Pizza 5 Fromaggi (Quattro Formaggi)', description: 'Rich five-cheese melted pizza blend.', price: 79, dietary: ['halal', 'vegetarian'] },
              { id: 'littlemamma-pizza-margherita', name: 'Pizza Margherita / Classic Pizza', description: 'Traditional tomato sauce, melted mozzarella, and fresh basil.', price: 75, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'pastas-lasagna',
            title: 'Pasta & Lasagna',
            description: 'Freshly baked pasta plates and house sauces.',
            items: [
              { id: 'littlemamma-pasta-salmone', name: 'Tagliatelle Al Salmone', description: 'Ribbon pasta tossed with smoked salmon in creamy sauce.', price: 90, dietary: ['halal'] },
              { id: 'littlemamma-lasagna-pollo', name: 'Lasagna Al Pollo', description: 'Oven-baked layered chicken lasagna with béchamel and mozzarella.', price: 75, isSignature: true, dietary: ['halal'] },
              { id: 'littlemamma-pasta-bolognese', name: 'Spaghetti Alle Bolognese / Little Mamma', description: 'Classic braised beef ragù or signature tomato-herb spaghetti.', price: 69, dietary: ['halal'] }
            ]
          },
          {
            id: 'desserts',
            title: 'Homemade Italian Desserts',
            description: 'Signature sweet finishes.',
            items: [
              { id: 'littlemamma-tiramisu', name: 'Le Tiramisu Little Mamma', description: 'Creamy mascarpone and espresso-soaked sponge dessert.', price: 45, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'littlemamma-cheesecake', name: 'Cheesecake / French Toast', description: 'House baked cheesecake or caramelized brioche French toast.', price: 45, dietary: ['halal', 'vegetarian'] }
            ]
          }
        ]
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Transparent Trattoria Pricing', tagColor: 'money', tone: 'good', description: 'Clearly listed menu prices (pizzas 75–95 MAD, pastas 69–90 MAD, desserts 45 MAD); card payment and delivery apps accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Modern Kitchen', tagColor: 'water', tone: 'good', description: 'Established Casablanca Italian chain with clean dining rooms and freshly baked pizzas to order.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Halal Italian Comfort Food', tagColor: 'food', tone: 'good', description: 'Moroccan-adapted Italian pizza and pasta menu using halal meats (non-alcoholic) rather than strict Naples-imported deli cuts.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Cozy Decor, Busy Evenings', tagColor: 'safety', tone: 'good', description: 'Warm, inviting trattoria interior with terrace seating and AC; bustling energy on Friday and Saturday nights.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Peak Dinner Delays', tagColor: 'alert', tone: 'caution', description: 'Friendly waitstaff overall, though reviewers note occasional slow service and kitchen waits during peak weekend dinner rushes.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-casablanca-caribou-coffee-ghandi',
    city: 'casablanca',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'business-friendly', 'couple'],
      mealTypes: ['breakfast', 'brunch', 'snack', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Cafe & Pastry', 'International'],
      cuisineTags: ['cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'quiet-mystic', 'nomad', 'budget'],
      vibeTags: ['relaxed', 'quiet', 'step-free', 'local-favorite'],
      crowdLevel: 'balanced'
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
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'budget',
        'price-budget',
        'breakfast',
        'brunch',
        'afternoon-tea',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'halal',
        'vegetarian',
        'dry',
        'delivery',
        'wifi',
        'ac',
        'terrace',
        'step-free',
        'wheelchair-accessible',
        'couple',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Caribou Coffee',
      neighborhood: 'Maârif',
      description: "Warm wood-toned specialty coffeehouse on Boulevard Ghandi in Maârif Extension (part of Morocco's Caribou network spanning Bachkou, Hay Riad Rabat, and Agdal station), favored by remote workers and students for espresso drinks, bagels, quiches, and free Wi-Fi.",
      customStory: 'Offering cozy cabin-inspired wood interiors and dependable morning value formulas, Caribou Ghandi is a favorite remote-work anchor.',
      tip: 'Try the Matin Express (64 MAD) or Formule Déjeuner (68 MAD) combos for good value, and arrive mid-morning before afternoon remote-work tables fill up.',
      badge: 'local',
      bestDishes: [
        'Spanish Latte',
        'Caramel Macchiato',
        'Bagel Charcuterie Fromage',
        'Quiche Épinard Ricotta'
      ],
      pros: [
        'Clean, cozy wood-accented lounge with free Wi-Fi suited for studying and remote work',
        'Friendly, attentive baristas and clearly priced combo formulas (60–68 MAD)',
        'Dry, halal-certified savory snacks including bagels, paninis, and spinach quiche'
      ],
      cons: [
        'Peak-afternoon seating fills quickly with students and laptop workers',
        'Staff may begin tidying tables slightly ahead of the 22:00 closing hour'
      ],
      knowBeforeYouGo: [
        'Closes promptly at 22:00; morning and lunch formulas offer best value.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '08:00–11:30 for calm study/remote-work tables',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Boulevard Ghandi, Maârif Extension, Casablanca, Morocco',
        lat: 33.57504,
        lng: -7.65154
      },
      googleRating: 4.2,
      googleReviewCount: 350,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 35,
      theforkRating: 4.0,
      theforkReviewCount: 15,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 350,
      openTime: '07:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '07:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '07:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '07:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '07:00', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=33.57504,-7.65154',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://www.cariboucoffee.com',
      instagram: 'https://www.instagram.com/cariboucoffeemorocco',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'coffee-drinks',
            title: 'Specialty Coffees, Matcha & Milkshakes',
            description: 'Published MAD pricing from Yumlo & Glovo Morocco.',
            items: [
              { id: 'caribou-matcha', name: 'Seasonal Matcha & Signature Lattes', description: 'Iced or hot specialty matcha or seasonal flavored latte (50–80 MAD by size).', price: 55, dietary: ['halal', 'vegetarian'] },
              { id: 'caribou-mocha', name: 'Hot Mocha', description: 'Espresso blended with steamed milk and rich chocolate.', price: 45, dietary: ['halal', 'vegetarian'] },
              { id: 'caribou-milkshake', name: 'Fruit Milkshake (Strawberry, Mango, or Passion Fruit)', description: 'Creamy blended fruit milkshake.', price: 44, dietary: ['halal', 'vegetarian'] },
              { id: 'caribou-spanish-latte', name: 'Spanish Latte', description: 'Double espresso with textured milk and sweetened condensed milk.', price: 40, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'caribou-hotchoc', name: 'Hot or Iced Chocolate', description: 'Rich melted chocolate drink served hot or over ice.', price: 40, dietary: ['halal', 'vegetarian'] },
              { id: 'caribou-macchiato', name: 'Caramel Macchiato', description: 'Steamed milk marked with espresso and caramel drizzle.', price: 35, dietary: ['halal', 'vegetarian'] },
              { id: 'caribou-cappuccino', name: 'Cappuccino / Flat White', description: 'Classic espresso with velvety micro-foam milk.', price: 30, dietary: ['halal', 'vegetarian'] },
              { id: 'caribou-americano', name: 'Americano / Cortado', description: 'Rich espresso diluted with hot water or a splash of warm milk.', price: 25, dietary: ['halal', 'vegan', 'vegetarian'] }
            ]
          },
          {
            id: 'bakery-snacks',
            title: 'Bagels, Paninis & Quiches',
            description: 'Light savory bites baked and warmed to order.',
            items: [
              { id: 'caribou-quiche', name: 'Quiche Épinard Ricotta', description: 'Savory spinach and ricotta cheese pastry quiche.', price: 36, dietary: ['halal', 'vegetarian'] },
              { id: 'caribou-bagel', name: 'Bagel Charcuterie Fromage', description: 'Toasted bagel filled with halal turkey charcuterie and melted cheese.', price: 35, isSignature: true, dietary: ['halal'] },
              { id: 'caribou-panini', name: 'Panini Aux 4 Fromages', description: 'Pressed warm four-cheese panini sandwich.', price: 35, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'combos',
            title: 'Breakfast & Lunch Formulas',
            description: 'Daily value combos available at Moroccan Caribou branches.',
            items: [
              { id: 'caribou-formule-dej', name: 'Formule Déjeuner', description: 'Choice of savory sandwich or quiche paired with fresh juice.', price: 68, isSignature: true, dietary: ['halal'] },
              { id: 'caribou-formule-matin', name: 'Matin Express', description: 'Latte, extra espresso shot, and croissant or pain au chocolat.', price: 64, dietary: ['halal', 'vegetarian'] },
              { id: 'caribou-formule-gourmande', name: 'Formule Gourmande', description: 'Americano or Latte paired with freshly baked muffins.', price: 60, dietary: ['halal', 'vegetarian'] }
            ]
          }
        ]
      }
    },

    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Clear Café Board Prices', tagColor: 'money', tone: 'good', description: 'Transparent menu board pricing in MAD (coffees 25–45 MAD, breakfast/lunch formulas 60–68 MAD) with card payment accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'High Hygiene Standards', tagColor: 'water', tone: 'good', description: 'Frequently praised on Google Reviews for spotless counters, clean prep stations, and sealed dairy/beverage handling.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'International Coffeehouse', tagColor: 'food', tone: 'good', description: 'American specialty coffee chain serving espresso drinks, bagels, quiches, and paninis rather than Moroccan tea-house fare; halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Cozy Wi-Fi Lounge, Peak Seats', tagColor: 'safety', tone: 'caution', description: 'Warm wood-heavy lounge with reliable free Wi-Fi and AC, though seating fills quickly during peak afternoon study/work hours.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Friendly Baristas', tagColor: 'safety', tone: 'good', description: 'Welcoming, attentive staff; note baristas occasionally start tidying terrace tables shortly before the 22:00 close.', state: 'verified' }
    ],

    reviewsData: { sources: [], reviews: [] }
  }
];








