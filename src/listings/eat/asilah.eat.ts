/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: ASILAH
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 *
 * ALLOWED OPTIONS BIBLE:
 * - id:                  'e-[city]-[id]' | 'eat-[city]-[slug]' (e.g., 'e-asilah-1' or 'eat-asilah-restaurant')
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

export const asilahEat: EatListing[] = [
  {
    id: 'e-asilah-1',
    city: 'asilah',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'friends', 'seniors', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'seafood'],
      foodStyles: ['Seafood', 'Mediterranean', 'Spanish'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['sensory-seeker', 'social-collector', 'history-weaver', 'luxury'],
      vibeTags: ['bustling', 'local-favorite', 'authentic'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules & flags) ──
    filter: {
      pricePerPerson: 18,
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
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'terrace',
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

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Casa Garcia',
      neighborhood: 'Lalla Rahma',
      description: 'A legendary culinary landmark in Asilah just outside the medina walls near the port. Highly celebrated for its Spanish-Mediterranean seafood gastronomy, featuring seafood paella, wild oysters, and grilled daily Atlantic catches.',
      customStory: "One of northern Morocco's enduring Spanish-Moroccan seafood institutions, drawing travelers from Tangier and Rabat for decades.",
      tip: 'Often very busy on sunny weekends—book ahead or arrive by 12:30. Serves chilled Moroccan and Spanish wines.',
      badge: 'local-favorite',
      bestDishes: ['Seafood Paella', 'Grilled Sole', 'Tapas Platter'],
      pros: [
        'Historic institution near the port and medina',
        'Wide selection of fresh wild Atlantic seafood',
        'Licensed to serve wine and beer; wheelchair accessible'
      ],
      cons: [
        'Wait times can be long on sunny weekend afternoons',
        'Service can feel rushed during peak hours'
      ],
      knowBeforeYouGo: [
        'Expect higher weekend crowds during summer.',
        'Confirm whole-fish weight prices before ordering.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '13:00–14:30 for lunch or 20:00 for dinner',
      averageWaitMinutes: 20,
      exactAddressAndCoordinates: {
        address: 'Avenue Prince Héritier (Angle Rue Melilla), Asilah 90050',
        lat: 35.4685,
        lng: -6.0345
      },
      googleRating: 3.9,
      googleReviewCount: 1903,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 619,
      theforkRating: 3.9,
      theforkReviewCount: 150,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 1834,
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
      googleMapsUrl: 'https://maps.google.com/?q=Casa+Garcia+Asilah',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212539417465',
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
    id: 'e-asilah-2',
    city: 'asilah',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'seniors', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'rooftop'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'quiet-mystic', 'culture'],
      vibeTags: ['authentic', 'tranquil', 'courtyard', 'rooftop', 'local-favorite'],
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
      closedDays: ['monday'],
      seatingTypes: ['indoor', 'rooftop', 'courtyard'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'traditional',
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'medina',
        'rooftop',
        'courtyard',
        'wifi',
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
      name: 'Dar Al Maghrebia',
      seoTitle: 'Dar Al Maghrebia Asilah: Menu & Hours',
      neighborhood: 'Médina Historique',
      description: 'A cozy, family-run riad restaurant (دار المغربية) in Asilah (Assilah), tucked into a quiet medina alleyway at N° 7 Rue Al Banafsaj. Go for the home-style seafood tagine, pigeon pastilla, and Friday couscous rather than sleek modern décor.',
      customStory: 'Run by welcoming medina hosts inside a traditional whitewashed house, Dar Al Maghrebia preserves home-style northern Moroccan recipes in a humble, nostalgic setting.',
      tip: 'Ask for the rooftop terrace on warm evenings. Remember they are closed Mondays, carry MAD cash, and expect longer waits during July–August Asilah Arts Festival.',
      badge: 'local-favorite',
      bestDishes: [
        'Swordfish / Seafood Tagine',
        'Pigeon Pastilla',
        'Friday Lamb Couscous'
      ],
      pros: [
        'Warm, authentic family-run medina cooking (standout pastilla and seafood tagine)',
        'Budget-friendly ~100 MAD/person plates and peaceful rooftop seating'
      ],
      cons: [
        'Cozy, dated traditional décor ("Moroccan-kitsch") rather than contemporary design',
        'Closed Mondays; cash only; peak waits during July–August Asilah Arts Festival',
        'Pedestrian medina alley with stairs to the rooftop'
      ],
      knowBeforeYouGo: [
        'Not a breakfast/brunch venue. Closed Mondays; travel guides report split shifts ~12:00–15:00 & 19:30–23:00 (some listings open 11:00)—confirm before walking over.',
        'Phone numbers cited across listings differ (+212 671 043 087 vs. +212 633 662 377); verify directly by phone or at the door.',
        'Rating sources differ: 4.5/5 on Google Maps (~1,291–1,295 reviews) vs. 4.9/5 on Restaurant Guru.',
        'Cash only in MAD. Alcohol policy: note that a nearby liquor store confuses some directories—confirm directly whether the dining room serves alcohol (default assumption is dry).'
      ],
      viewType: 'medina',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '13:00–14:30 for lunch or 19:30 for rooftop dinner (avoid late peak during July–Aug festival)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'N° 7, Rue Al Banafsaj, Médina, Asilah 90050',
        lat: 35.4658,
        lng: -6.0385
      },
      googleRating: 4.5,
      googleReviewCount: 1291,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 420,
      theforkRating: 4.5,
      theforkReviewCount: 180,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 1661,
      openTime: '12:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:00', isClosed: true },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Mondays; typical split shifts 12:00–15:00 & 19:30–23:00 (confirm seasonal midday break by phone).',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+Al+Maghrebia+Asilah',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212671043087',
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
    id: 'e-asilah-3',
    city: 'asilah',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'seniors', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'brunch'],
      experienceTypes: ['fine-dining', 'bistro', 'romantic'],
      foodStyles: ['French-Moroccan', 'Seafood', 'French'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'culture', 'luxury'],
      vibeTags: ['romantic', 'intimate', 'quiet'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 25,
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
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: ['monday'],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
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
      name: "La Perle d'Asilah",
      neighborhood: 'Al Bassatine',
      description: "Asilah's premier French-Moroccan gourmet restaurant on Rue Allal Ben Abdallah. Styled like a classic Parisian bistro with dark-wood accents and crisp white tablecloths, serving chalkboard fresh fish specials and rich desserts.",
      customStory: 'A long-standing culinary benchmark in the Ville Nouvelle, prized by gourmet travelers for French sauces, crab salads, and attentive service.',
      tip: 'Closed on Mondays. Famous for its chocolate fondue and daily chalkboard fish specials; reserve ahead for dinner.',
      badge: 'splurge',
      bestDishes: [
        'Sautéed John Dory',
        'Local Crab Salad',
        'Indulgent Chocolate Fondue'
      ],
      pros: [
        'Impeccable French culinary technique and fresh Atlantic fish',
        'Curated wine selection',
        'Intimate, romantic bistro atmosphere'
      ],
      cons: ['Closed on Mondays', 'Higher price bracket for Asilah'],
      knowBeforeYouGo: [
        'Operates split shifts: Tue–Fri 12:00–15:00 & 19:00–23:00; Sat–Sun 12:00–16:00 & 19:00–23:00.',
        'Closed every Monday.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '19:30–21:30 for dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rue Allal Ben Abdallah, Asilah 90050',
        lat: 35.4666,
        lng: -6.0332
      },
      googleRating: 4.4,
      googleReviewCount: 425,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 305,
      theforkRating: 4.4,
      theforkReviewCount: 150,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 733,
      openTime: '12:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:00', isClosed: true },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Mondays; midday break between 15:00/16:00 and 19:00.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Perle+d+Asilah',
      reservationMethod: ['phone', 'website', 'walk-in'],
      reservationContact: '+212539418758',
      bookingUrl: 'http://www.perledasilah.com/',
      whatsappNumber: '',
      website: 'http://www.perledasilah.com/',
      instagram: 'https://instagram.com/laperledassil',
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
    id: 'e-asilah-4',
    city: 'asilah',

    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'business-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'romantic', 'seafood'],
      foodStyles: ['Seafood', 'Mediterranean'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'culture', 'luxury'],
      vibeTags: ['romantic', 'sunset-view', 'intimate', 'step-free'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 25,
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
      closedDays: ['monday'],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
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
        'sunset-view',
        'wifi',
        'ac',
        'beach',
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
      name: 'Port XIV',
      neighborhood: 'Lalla Rahma',
      description: 'A light-filled waterfront farm-to-table seafood restaurant founded by Karim Ben Ali along Avenue Moulay Hassan Ben Mahdi. Features large panoramic bay windows overlooking the Atlantic and a refined Art Deco aesthetic.',
      customStory: 'Sourcing organic greens and vegetables from the owner’s nearby family farm, Port XIV pairs coastal Moroccan catch with crisp contemporary presentation.',
      tip: 'Closed on Mondays. Reserve a window table at sunset and order the crab and avocado salad.',
      badge: 'splurge',
      bestDishes: [
        'Asilah Crab and Avocado Salad',
        'Garlic Butter Clams',
        'Grilled Swordfish Steak'
      ],
      pros: [
        'Direct ocean views and refined Art Deco decor',
        'Organic farm-to-table vegetables',
        'Licensed wine and cocktail menu with wheelchair access'
      ],
      cons: [
        'Closed on Mondays; premium pricing',
        'Reservations recommended for prime oceanfront tables'
      ],
      knowBeforeYouGo: [
        'Closed Mondays; Tue–Sun runs split lunch (12:00–16:00) and dinner (19:00–23:00).'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '19:30–21:30 for sunset dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue Moulay Hassan Ben Mahdi (Corniche), Asilah 90050',
        lat: 35.4702,
        lng: -6.0315
      },
      googleRating: 4.4,
      googleReviewCount: 668,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 310,
      theforkRating: 4.4,
      theforkReviewCount: 150,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 624,
      openTime: '12:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:00', isClosed: true },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Mondays; midday break 16:00–19:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Port+XIV+Asilah',
      reservationMethod: ['phone', 'website', 'walk-in'],
      reservationContact: '+212539416677',
      bookingUrl: 'http://www.portxiv.com/',
      whatsappNumber: '',
      website: 'http://www.portxiv.com/',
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
    id: 'e-asilah-5',
    city: 'asilah',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'seniors'],
      mealTypes: ['lunch', 'dinner', 'brunch'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic'],
      foodStyles: ['Mediterranean', 'Moroccan', 'Spanish'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'quiet-mystic', 'history-weaver', 'culture'],
      vibeTags: ['intimate', 'tranquil', 'courtyard', 'local-favorite'],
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
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'courtyard', 'terrace', 'garden'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'courtyard',
        'terrace',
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
      name: 'Al Alba Restaurant',
      neighborhood: 'Al Bassatine',
      description: 'A praised culinary fusion restaurant located inside Hotel Al Alba in Lotissement Nakhil. Merges Valencian Spanish paella expertise with northern Moroccan spices in an intimate garden setting.',
      customStory: 'Born from a cross-Strait collaboration between Valencian and Moroccan chefs, Al Alba earns Asilah’s highest guest consistency ratings.',
      tip: 'Reserve in advance for the Valencian seafood paella, cooked fresh to order.',
      badge: 'local-favorite',
      bestDishes: [
        'Valencian Seafood Paella',
        'Slow-Cooked Meat Stew',
        'Creative Moroccan Pastillas'
      ],
      pros: [
        'Authentic Valencian paella recipe',
        'Exceptional service, hygiene, and 4.9 Google rating',
        'Tranquil garden setting away from medina crowds'
      ],
      cons: [
        'Located in a residential area ~15 minutes walk from the medina',
        'Requires advance reservation due to intimate seating'
      ],
      knowBeforeYouGo: [
        'Lunch runs 13:00–15:00 and dinner 19:00–21:00 (hotel breakfast 07:30–11:00).',
        'Call ahead before walking over.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '13:15 for paella lunch or 19:30 for garden dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Lotissement Nakhil 35 (Hotel Al Alba), Asilah 90050',
        lat: 35.4755,
        lng: -6.0265
      },
      googleRating: 4.9,
      googleReviewCount: 542,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 213,
      theforkRating: 4.8,
      theforkReviewCount: 120,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 466,
      openTime: '13:00',
      closeTime: '21:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '13:00', closeTime: '21:00', isClosed: false },
        { day: 'Tuesday', openTime: '13:00', closeTime: '21:00', isClosed: false },
        { day: 'Wednesday', openTime: '13:00', closeTime: '21:00', isClosed: false },
        { day: 'Thursday', openTime: '13:00', closeTime: '21:00', isClosed: false },
        { day: 'Friday', openTime: '13:00', closeTime: '21:00', isClosed: false },
        { day: 'Saturday', openTime: '13:00', closeTime: '21:00', isClosed: false },
        { day: 'Sunday', openTime: '13:00', closeTime: '21:00', isClosed: false }
      ],
      seasonalHoursNote: 'Lunch 13:00–15:00; dinner 19:00–21:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Al+Alba+Restaurant+Asilah',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212613429190',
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
    id: 'e-asilah-6',
    city: 'asilah',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['casual', 'traditional', 'seafood'],
      foodStyles: ['Seafood', 'Mediterranean', 'Tapas'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'culture'],
      vibeTags: ['bustling', 'local-favorite', 'authentic'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 14,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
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
        'halal',
        'vegetarian',
        'alcohol',
        'drinks',
        'lunch',
        'dinner',
        'terrace',
        'wifi',
        'ac',
        'medina',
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
      name: 'Restaurant Oceano Casa Pepe',
      neighborhood: 'Lalla Rahma',
      description: 'A historic town-center institution with an energetic Mediterranean atmosphere on Place Zallaka. Celebrated for fresh seafood tapas, garlic prawns, and cold draft beer and wine.',
      customStory: 'Long known by Spanish and Moroccan regulars as Casa Pepe, its outdoor terrace anchors evening social life just outside the medina walls.',
      tip: 'Check the itemized bill before paying and ask which fish are fresh local catches rather than frozen platters.',
      badge: 'local-favorite',
      bestDishes: [
        'Garlic Prawns al Ajillo',
        'Mixed Seafood Tapas',
        'Grilled Sea Bass'
      ],
      pros: [
        'Prime location right on lively Place Zallaka',
        'Serves cold beer and wine with Spanish-style tapas',
        'Wheelchair-accessible terrace seating'
      ],
      cons: [
        'Can be noisy and busy during summer evenings',
        'Some visitors warn of inconsistent quality and bill rounding'
      ],
      knowBeforeYouGo: [
        'Operates split shifts: 12:00–17:00 and 20:00–00:00.',
        'Confirm prices on daily seafood specials before ordering.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '13:00–15:00 or 20:30–22:30',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Place Zallaka (FX87+JMF), Asilah 90050',
        lat: 35.4665,
        lng: -6.0365
      },
      googleRating: 3.7,
      googleReviewCount: 733,
      tripadvisorRating: 3.1,
      tripadvisorReviewCount: 308,
      theforkRating: 3.5,
      theforkReviewCount: 110,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 1066,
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
      seasonalHoursNote: 'Afternoon break between 17:00 and 20:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Oceano+Casa+Pepe+Asilah',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212539417395',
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
    id: 'e-asilah-7',
    city: 'asilah',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'flexible'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan', 'Grill & BBQ', 'Seafood'],
      cuisineTags: ['moroccan-traditional', 'seafood'],
      archetypeAffinity: ['sensory-seeker', 'social-collector', 'culture', 'first-timer', 'budget'],
      vibeTags: ['bustling', 'family-friendly', 'local-favorite'],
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
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: false,
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'seafood',
        'grill',
        'traditional',
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'late-night',
        'terrace',
        'medina',
        'beach',
        'delivery',
        'family-friendly',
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
      name: 'Restaurant Ali Baba',
      neighborhood: 'Lalla Rahma',
      description: 'An exceptionally popular casual local dining spot on Avenue Hassan II facing the historic medina ramparts. Renowned for fast service, charcoal-grilled meats, tagines, and fresh fried fish late into the night.',
      customStory: 'A bustling late-night staple opposite the Portuguese ramparts, favored by Moroccan families and budget travelers.',
      tip: 'Their grilled sardine platter and kefta tagines are fresh, fast, and unbeatable for the price.',
      badge: 'local',
      bestDishes: [
        'Grilled Sardines Platter',
        'Kefta Tagine with Egg',
        'Rotisserie Chicken with Fries'
      ],
      pros: [
        'Very affordable prices and open until 02:00 AM',
        'Quick and friendly service',
        'Terrace overlooking the medina ramparts'
      ],
      cons: [
        'Cash only',
        'Very bustling with tight seating during peak hours'
      ],
      knowBeforeYouGo: [
        'Verify your table receipt as rush-hour errors occasionally happen.',
        'Cash only.'
      ],
      viewType: 'medina',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '13:30–15:30 or 21:00–23:30',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '153 Avenue Hassan II, Asilah 90050',
        lat: 35.4648,
        lng: -6.0368
      },
      googleRating: 3.7,
      googleReviewCount: 1499,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 400,
      theforkRating: 3.7,
      theforkReviewCount: 120,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 1739,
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
      seasonalHoursNote: 'Stays open past 02:00 during summer festival nights.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Ali+Baba+Asilah',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212633580050',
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
    id: 'e-asilah-8',
    city: 'asilah',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'drinks'],
      experienceTypes: ['casual', 'rooftop', 'seafood'],
      foodStyles: ['Seafood', 'Mediterranean', 'Moroccan'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['modern-nomad', 'luxury-curator', 'social-collector', 'adventure'],
      vibeTags: ['relaxed', 'sunset-view', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    filter: {
      pricePerPerson: 14,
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
        'vegetarian',
        'alcohol',
        'breakfast',
        'lunch',
        'dinner',
        'drinks',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'medina',
        'beach',
        'price-mid',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Le 32 Restaurant',
      neighborhood: 'Lalla Rahma',
      description: 'A modern beachfront seafood and Mediterranean restaurant inside Hôtel Asilah 32 on Avenue Moulay Hassan Ben Mahdi. Features Atlantic ocean views from morning breakfast through midnight dinner, with paellas, pastas, and bar service.',
      customStory: 'Part of boutique Hôtel Asilah 32 along the seafront corniche, blending contemporary hotel dining with coastal sunset views.',
      tip: 'Visit in the late afternoon for drinks on the corniche terrace overlooking the Atlantic sunset.',
      badge: 'local-favorite',
      bestDishes: [
        'Octopus Salad',
        'Seafood Paella',
        'Creamy Shrimp Tagliatelle'
      ],
      pros: [
        'Direct waterfront views along the corniche',
        'Open all day from 08:30 breakfast through midnight',
        'Licensed bar serving wine and beer with Wi-Fi'
      ],
      cons: ['Service can slow down during busy weekend evenings'],
      knowBeforeYouGo: [
        'Cards accepted; street parking along the corniche can fill up in summer.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '18:30–21:00 for sunset dining',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue Moulay Hassan Ben Mahdi (Hôtel Asilah 32), Asilah 90050',
        lat: 35.4695,
        lng: -6.0322
      },
      googleRating: 3.8,
      googleReviewCount: 342,
      tripadvisorRating: 4,
      tripadvisorReviewCount: 60,
      theforkRating: 3.8,
      theforkReviewCount: 40,
      restaurantguruRating: 3.8,
      restaurantguruReviewCount: 342,
      openTime: '08:30',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:30', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:30', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:30', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '08:30', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '08:30', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '08:30', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '08:30', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Le+32+Restaurant+Asilah',
      reservationMethod: ['phone', 'website', 'walk-in'],
      reservationContact: '+212539416452',
      bookingUrl: 'https://asilah32.com',
      whatsappNumber: '',
      website: 'https://asilah32.com',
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
    id: 'e-asilah-9',
    city: 'asilah',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan', 'Seafood', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'seafood'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'culture', 'first-timer', 'budget'],
      vibeTags: ['shaded', 'relaxed', 'bustling', 'step-free'],
      crowdLevel: 'bustling'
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
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['outdoor', 'terrace'],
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
        'terrace',
        'medina',
        'beach',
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
      name: 'Restaurant Al Kasaba',
      neighborhood: 'Lalla Rahma',
      description: 'A shaded outdoor dining terrace positioned opposite the historic Bab Homar medina gate at Place Zallaka / Avenue Imam Assili. Guests dine under mature trees enjoying seafood pastillas, grilled sea bream, and classic tagines.',
      customStory: 'Tucked under a leafy canopy directly across from the medina walls, Al Kasaba provides cool midday shade for walkers exiting Bab Homar.',
      tip: 'Sit under the shaded trees for a midday pause. Their seafood pastilla is good budget value; bring cash.',
      badge: 'local-favorite',
      bestDishes: [
        'Seafood Pastilla',
        'Grilled Sea Bream',
        'Chicken Tagine with Olives'
      ],
      pros: [
        'Pleasant tree-shaded terrace facing the medina ramparts',
        'Generous portions and accessible step-free seating',
        'Very affordable pricing'
      ],
      cons: [
        'Cash only',
        'Quality can be inconsistent on high-volume tourist days'
      ],
      knowBeforeYouGo: [
        'Opens early at 09:00 on Fridays and Sundays; 12:00 on other days.',
        'Cash only.'
      ],
      viewType: 'medina',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '13:00–15:00 in the shaded terrace',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue Imam Assili / Place Zallaka (FX87+PHF), Asilah 90050',
        lat: 35.4673,
        lng: -6.0361
      },
      googleRating: 3.4,
      googleReviewCount: 554,
      tripadvisorRating: 2.9,
      tripadvisorReviewCount: 66,
      theforkRating: 3.2,
      theforkReviewCount: 50,
      restaurantguruRating: 3.4,
      restaurantguruReviewCount: 517,
      openTime: '12:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Friday and Sunday open from 09:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Al+Kasaba+Asilah',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212645691802',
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
    id: 'e-asilah-10',
    city: 'asilah',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['breakfast', 'brunch', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Cafe & Pastry', 'Mediterranean'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'first-timer', 'nomad'],
      vibeTags: ['relaxed', 'quiet'],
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
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'cafe-pastry',
        'cafes-tea',
        'halal',
        'dry',
        'vegetarian',
        'breakfast',
        'brunch',
        'medina',
        'terrace',
        'budget',
        'price-budget',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: 'unverified'
    },

    ui: {
      name: 'The Blue Door Café',
      neighborhood: 'Médina Historique',
      description: 'A café concept erroneously cited in web listings (Blue Door Cuisine is an established culinary workshop in Tangier, not an operational café in Asilah). Kept hidden.',
      customStory: 'Flagged during verification audit as a cross-city scraper artifact from Tangier.',
      tip: 'Unverified establishment derived from web scrapers confusing Tangier culinary listings.',
      badge: 'hidden-gem',
      bestDishes: ['Fresh Almond Tart', 'Vegetable Panini', 'Nos-Nos Coffee'],
      pros: ['Hidden from public search pending physical validation'],
      cons: ['Unverified entity in Asilah medina'],
      knowBeforeYouGo: ['Hidden from active listings (unverified).'],
      viewType: 'medina',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'N/A (unverified)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Médina, Asilah 90050 (Unverified)',
        lat: 35.4655,
        lng: -6.0385
      },
      googleRating: 4.5,
      googleReviewCount: 120,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 220,
      theforkRating: 4.5,
      theforkReviewCount: 220,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 220,
      openTime: '08:30',
      closeTime: '20:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:30', closeTime: '20:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:30', closeTime: '20:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:30', closeTime: '20:00', isClosed: false },
        { day: 'Thursday', openTime: '08:30', closeTime: '20:00', isClosed: false },
        { day: 'Friday', openTime: '08:30', closeTime: '20:00', isClosed: false },
        { day: 'Saturday', openTime: '08:30', closeTime: '20:00', isClosed: false },
        { day: 'Sunday', openTime: '08:30', closeTime: '20:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=The+Blue+Door+Cafe+Asilah',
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
    id: 'e-asilah-11',
    city: 'asilah',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'culture'],
      vibeTags: ['authentic', 'tranquil'],
      crowdLevel: 'balanced'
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
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'rooftop'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'traditional',
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'medina',
        'rooftop',
        'budget',
        'price-budget',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'wrong-city'
    },

    ui: {
      name: 'Bab Ssour Restaurant',
      neighborhood: 'Médina Historique',
      description: 'A celebrated traditional northern restaurant famous for home-style tagines and Friday couscous. NOTE: Located in Chefchaouen (5 Rue El Kharazine) with no branch in Asilah.',
      customStory: 'Retained only for audit traceability; belongs in Chefchaouen listings.',
      tip: 'This listing belongs to Chefchaouen and is kept hidden in Asilah data.',
      badge: 'local-favorite',
      bestDishes: [
        'Beef Tagine with Prunes',
        'Seven-Vegetable Couscous',
        'Kefta Claypot'
      ],
      pros: ['Iconic northern Moroccan cooking in Chefchaouen'],
      cons: ['Not located in Asilah'],
      knowBeforeYouGo: ['Located in Chefchaouen, not Asilah.'],
      viewType: 'medina',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'N/A (wrong-city listing)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Médina, Asilah (Misattributed — Actual venue in Chefchaouen)',
        lat: 35.4658,
        lng: -6.0384
      },
      googleRating: 4.6,
      googleReviewCount: 180,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 340,
      theforkRating: 4.6,
      theforkReviewCount: 340,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 340,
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
      googleMapsUrl: 'https://maps.google.com/?q=Bab+Ssour+Chefchaouen',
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
    id: 'e-asilah-12',
    city: 'asilah',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Seafood', 'Mediterranean', 'Moroccan'],
      cuisineTags: ['seafood', 'moroccan-traditional', 'international'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'culture'],
      vibeTags: ['authentic', 'quiet', 'local-favorite'],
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
        'delivery',
        'parking',
        'price-mid',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Restaurant Seville',
      neighborhood: 'Lalla Rahma',
      description: 'A modest traditional local restaurant at 18 Avenue Imam-Assili serving northern Moroccan fish stews, grilled daily sea bream, and spiced harira soups.',
      customStory: 'An unpretentious neighborhood staple along Avenue Imam-Assili catering mostly to local families.',
      tip: 'Order the claypot fish tagine with olives and preserved lemons for straightforward northern Moroccan cooking.',
      badge: 'local',
      bestDishes: [
        'Seafood Claypot Seville',
        'Grilled Seabream',
        'Spiced Harira Soup'
      ],
      pros: [
        'Authentic local clientele',
        'Generous tagines with fresh fish',
        'Warm and unpretentious service'
      ],
      cons: ['Simple interior decor', 'Cash only'],
      knowBeforeYouGo: [
        'Cash only; English may be limited depending on staff on duty.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'Spanish'],
      bestTimeToVisit: '13:00–15:00 for lunch',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '18 Avenue Imam-Assili, Asilah 90055',
        lat: 35.4674,
        lng: -6.0358
      },
      googleRating: 3.5,
      googleReviewCount: 221,
      tripadvisorRating: 3.2,
      tripadvisorReviewCount: 85,
      theforkRating: 3.3,
      theforkReviewCount: 40,
      restaurantguruRating: 3.1,
      restaurantguruReviewCount: 335,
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
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Seville+Asilah',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212539418505',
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
    id: 'e-asilah-13',
    city: 'asilah',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'couple'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'seafood'],
      foodStyles: ['Seafood', 'Mediterranean'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['sensory-seeker', 'modern-nomad', 'adventure', 'first-timer', 'budget'],
      vibeTags: ['bustling', 'local-favorite', 'step-free'],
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
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'seafood',
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'terrace',
        'delivery',
        'parking',
        'beach',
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
      name: 'Yali Restaurant',
      neighborhood: 'Lalla Rahma',
      description: 'A fast-casual seafood eatery and sandwicherie along Avenue Ibn Batouta near the fishing port. Known for budget-friendly grilled sardines and crispy fried calamari.',
      customStory: 'Positioned directly opposite the port gate, Yali caters to port workers, day-trippers, and travelers looking for a quick fried-fish plate.',
      tip: 'Order the crispy fried calamari and grilled sardines for quick-lunch value, and inspect your bill.',
      badge: 'local-favorite',
      bestDishes: [
        'Crispy Fried Calamari',
        'Grilled Sardines',
        'Fresh Moroccan Salad'
      ],
      pros: [
        'Fresh fish sourced right off the nearby port',
        'Low budget prices for fried seafood',
        'Fast casual service'
      ],
      cons: [
        'Basic seating and mixed review ratings on hygiene/pricing',
        'Cash only'
      ],
      knowBeforeYouGo: [
        'Cash only; confirm plate prices before ordering.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '13:00–15:00 for fresh midday fish',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue Ibn Batouta (FX87+77J), Asilah 90050',
        lat: 35.4682,
        lng: -6.0364
      },
      googleRating: 3.3,
      googleReviewCount: 146,
      tripadvisorRating: 3.3,
      tripadvisorReviewCount: 45,
      theforkRating: 3.3,
      theforkReviewCount: 30,
      restaurantguruRating: 1.8,
      restaurantguruReviewCount: 151,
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
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Sandwicherie+Yali+Asilah',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212671043277',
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
    id: 'e-asilah-14',
    city: 'asilah',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan', 'Grill & BBQ', 'Seafood'],
      cuisineTags: ['moroccan-traditional', 'seafood'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'culture', 'first-timer', 'budget'],
      vibeTags: ['family-friendly', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 7,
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
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'seafood',
        'grill',
        'traditional',
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'terrace',
        'medina',
        'beach',
        'delivery',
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
      name: 'Restaurant Arrabii',
      neighborhood: 'Lalla Rahma',
      description: 'A welcoming traditional diner on Avenue Hassan II facing the medina walls. Offers charcoal-grilled meat skewers, northern harira soup, and family-sized seafood tagines.',
      customStory: 'Sitting alongside the row of popular Moroccan grilles opposite the Portuguese ramparts, Arrabii serves classic budget road-trip fare.',
      tip: 'Their charcoal-grilled kefta skewers and harira soup offer a filling, low-cost Moroccan meal.',
      badge: 'local',
      bestDishes: [
        'Charcoal Meat Skewers',
        'Northern Harira Soup',
        'Fish Tagine with Olives'
      ],
      pros: [
        'Very inexpensive prices',
        'Hearty traditional portions',
        'Terrace view of the medina ramparts'
      ],
      cons: [
        'Simple decor and mixed consistency ratings',
        'Staff speaks predominantly Arabic and French'
      ],
      knowBeforeYouGo: ['Cash only.'],
      viewType: 'medina',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: '13:00–15:30 or 20:00–22:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue Hassan II, Asilah 90055',
        lat: 35.465,
        lng: -6.0366
      },
      googleRating: 3,
      googleReviewCount: 76,
      tripadvisorRating: 3,
      tripadvisorReviewCount: 30,
      theforkRating: 3,
      theforkReviewCount: 20,
      restaurantguruRating: 2.8,
      restaurantguruReviewCount: 76,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Arrabii+Asilah',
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
    id: 'e-asilah-15',
    city: 'asilah',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends', 'family'],
      mealTypes: ['breakfast', 'afternoon-tea', 'flexible'],
      experienceTypes: ['cafes-tea', 'rooftop'],
      foodStyles: ['Cafe & Pastry', 'Moroccan'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['quiet-mystic', 'sensory-seeker', 'social-collector', 'culture', 'first-timer'],
      vibeTags: ['sunset-view', 'rooftop', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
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
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['outdoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'cafes-tea',
        'cafe-pastry',
        'moroccan',
        'tea',
        'juice',
        'halal',
        'dry',
        'vegetarian',
        'breakfast',
        'afternoon-tea',
        'rooftop',
        'terrace',
        'sunset-view',
        'medina',
        'beach',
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
      name: 'Cafe Daya',
      neighborhood: 'Médina Historique',
      description: 'A scenic clifftop café positioned right by the historic Bab el-Bhar sea gate. Famous for panoramic views of crashing Atlantic waves, fresh fruit shakes, and sunset mint tea.',
      customStory: 'Perched directly beside the Krikia bastion, Cafe Daya’s upper terrace is Asilah’s classic golden-hour gathering spot.',
      tip: 'Climb up to the rooftop terrace 30 minutes before sunset and order mint tea with harcha.',
      badge: 'local-favorite',
      bestDishes: [
        'Fresh Avocado Shake',
        'Moroccan Mint Tea',
        'Semolina Harcha with Cheese'
      ],
      pros: [
        'Unbeatable clifftop sunset view over the Atlantic',
        'Prime photo location at Bab el-Bhar',
        'Inexpensive drinks and tea'
      ],
      cons: [
        'Tables fill rapidly around sunset hour',
        'Limited food menu beyond café snacks'
      ],
      knowBeforeYouGo: [
        'Arrive early for upper terrace seats before sunset.',
        'Cash only.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '18:00–20:00 for Atlantic sunset',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Bab el-Bhar (Médina Historique), Asilah 90050',
        lat: 35.4642,
        lng: -6.0398
      },
      googleRating: 3.5,
      googleReviewCount: 1289,
      tripadvisorRating: 3.4,
      tripadvisorReviewCount: 10,
      theforkRating: 3.5,
      theforkReviewCount: 50,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 1349,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Daya+Asilah',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212768452761',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'daya-breakfast',
            title: 'Petits-Déjeuners',
            titleEn: 'Breakfast Sets',
            description: 'Served overlooking the Atlantic oceanfront terrace (check cafedaya.com QR menu for daily seafood rates).',
            items: [
              { id: 'daya-pdj-marocain', name: 'Petit-Déjeuner Marocain', nameEn: 'Moroccan Breakfast Set', description: 'Traditional Moroccan morning platter with breads, spreads, and hot drink.', price: 52, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'daya-pdj-daya', name: 'Petit-Déjeuner Daya', nameEn: 'Daya Signature Breakfast', description: 'House breakfast assortment served on the seafront terrace.', price: 55, dietary: ['halal', 'vegetarian'], portionNotes: 'Indicative price (typically 40–55 MAD)' }
            ]
          },
          {
            id: 'daya-mains',
            title: 'Pizza, Pasta, Sandwiches & Seafood',
            titleEn: 'Casual Mains & Fresh Fish',
            description: 'Full menu spans pizza, pasta, omelettes, salads, crepes, and fresh catch priced per kg.',
            items: [
              { id: 'daya-sandwich-omelette', name: 'Sandwiches, Snacks & Omelettes', nameEn: 'Snacks, Sandwiches & Omelettes', description: 'Light café lunches and toasted sandwiches.', price: 45, dietary: ['halal'], portionNotes: 'Indicative price (confirm on-site)' },
              { id: 'daya-pizza-pasta', name: 'Pizza & Pasta', nameEn: 'Italian Pizza & Pasta', description: 'Baked pizzas and hot pasta plates.', price: 80, dietary: ['halal'], portionNotes: 'Indicative price (confirm on-site)' },
              { id: 'daya-fish-kg', name: 'Fish & Seafood (per kg)', nameEn: 'Daily Catch Seafood (Market Rate)', description: 'Fresh local Asilah fish grilled or fried to order — priced by weight.', price: 180, isSignature: true, dietary: ['halal', 'gluten-free'], portionNotes: 'Indicative market price per kg' },
              { id: 'daya-crepes-drinks', name: 'Crêpes, Ice Cream & Fresh Juices', nameEn: 'Crêpes, Sweets & Drinks', description: 'Afternoon sweet crêpes, ice cream, coffee, and mint tea.', price: 35, dietary: ['halal', 'vegetarian'], portionNotes: 'Indicative price' }
            ]
          }
        ]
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
    id: 'e-asilah-16',
    city: 'asilah',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends', 'family', 'kids-friendly'],
      mealTypes: ['breakfast', 'snack', 'brunch', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual', 'street-food'],
      foodStyles: ['Cafe & Pastry', 'Moroccan'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['sensory-seeker', 'modern-nomad', 'adventure', 'culture', 'first-timer', 'budget'],
      vibeTags: ['authentic', 'bustling', 'local-favorite'],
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
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'cafe-pastry',
        'cafes-tea',
        'street-food',
        'juice',
        'halal',
        'dry',
        'vegetarian',
        'breakfast',
        'brunch',
        'snack',
        'medina',
        'delivery',
        'step-free',
        'wheelchair-accessible',
        'budget',
        'price-budget',
        'local-favorite',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Jus Farid',
      neighborhood: 'Médina Historique',
      description: 'A legendary breakfast and fresh juice institution in the Médina on Rue Mjima’a. Celebrated for thick avocado-and-dried-fruit smoothies, freshly squeezed citrus juices, warm msemen, and steaming morning bowls of northern bissara.',
      customStory: 'Run by warm local hosts at FX86+6FV in the medina (with a newer sister spot on Rue Barcdsat), Jus Farid is widely regarded as Asilah’s top budget breakfast stop.',
      tip: 'Arrive early for morning bissara with olive oil and the signature avocado, almond, and date shake; note Friday closes at 12:00.',
      badge: 'local-favorite',
      bestDishes: [
        'Moroccan Breakfast Formula',
        'Avocado & Dried Fruit Shake',
        'Fresh Bissara with Olive Oil'
      ],
      pros: [
        'Top-rated medina breakfast (4.8 on Google)',
        'Thick freshly pressed juices and smoothies',
        'Exceptionally friendly hosts and tiny prices'
      ],
      cons: ['Limited seating capacity', 'Cash only; closes early on Fridays (12:00)'],
      knowBeforeYouGo: [
        'Open 07:30–19:30 daily except Friday (07:30–12:00).',
        'Cash only.'
      ],
      viewType: 'medina',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '08:00–10:30 for fresh breakfast',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Rue Mjima'a (FX86+6FV), Médina, Asilah 90050",
        lat: 35.4656,
        lng: -6.0389
      },
      googleRating: 4.8,
      googleReviewCount: 121,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 50,
      theforkRating: 4.6,
      theforkReviewCount: 30,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 112,
      openTime: '07:30',
      closeTime: '19:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:30', closeTime: '19:30', isClosed: false },
        { day: 'Tuesday', openTime: '07:30', closeTime: '19:30', isClosed: false },
        { day: 'Wednesday', openTime: '07:30', closeTime: '19:30', isClosed: false },
        { day: 'Thursday', openTime: '07:30', closeTime: '19:30', isClosed: false },
        { day: 'Friday', openTime: '07:30', closeTime: '12:00', isClosed: false },
        { day: 'Saturday', openTime: '07:30', closeTime: '19:30', isClosed: false },
        { day: 'Sunday', openTime: '07:30', closeTime: '19:30', isClosed: false }
      ],
      seasonalHoursNote: 'Friday closes at 12:00 for midday prayer.',
      googleMapsUrl: 'https://maps.google.com/?q=Jus+Farid+Asilah',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212626369786',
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
    id: 'e-asilah-17',
    city: 'asilah',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'seniors'],
      mealTypes: ['breakfast', 'brunch', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Cafe & Pastry', 'Moroccan'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'modern-nomad', 'culture', 'nomad'],
      vibeTags: ['bustling', 'relaxed'],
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
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'tea',
        'moroccan',
        'halal',
        'dry',
        'vegetarian',
        'breakfast',
        'afternoon-tea',
        'terrace',
        'medina',
        'budget',
        'price-budget',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    ui: {
      name: 'Coffee El Medina',
      neighborhood: 'Lalla Rahma',
      description: 'A street-front café on Avenue Mohamed El Haloui near the medina entrance serving espresso, mint tea, and light pastries. NOTE: Holds a very low 1.4/5 Google rating due to repeated tourist reports of overcharging and poor service.',
      customStory: 'Conveniently situated by the medina walls, though traveler reviews strongly caution verifying menu prices upfront.',
      tip: 'Ask for exact drink and pastry prices before ordering—multiple visitors report steep tourist markups (20+ MAD for simple tea).',
      badge: 'tourist-trap',
      bestDishes: [
        'Nos-Nos Coffee',
        'Moroccan Mint Tea',
        'Assorted Moroccan Pastries'
      ],
      pros: [
        'Convenient location right outside the medina gate',
        'Outdoor terrace tables'
      ],
      cons: [
        '1.4/5 Google rating (119 reviews) citing frequent tourist overcharging',
        'Slow service and inconsistent billing reported by travelers'
      ],
      knowBeforeYouGo: [
        'Confirm prices verbally or via a written menu before sitting down.',
        'Consider nearby Jus Farid or Cafe Daya for better value and ratings.'
      ],
      viewType: 'medina',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '09:00–11:00 if stopping briefly',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue Mohamed El Haloui (FX86+9RX), Asilah 90050',
        lat: 35.4659,
        lng: -6.0379
      },
      googleRating: 1.4,
      googleReviewCount: 119,
      tripadvisorRating: 2,
      tripadvisorReviewCount: 25,
      theforkRating: 2,
      theforkReviewCount: 15,
      restaurantguruRating: 1.8,
      restaurantguruReviewCount: 119,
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
      googleMapsUrl: 'https://maps.google.com/?q=Coffee+El+Medina+Asilah',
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
    id: 'e-asilah-18',
    city: 'asilah',

    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'seafood'],
      foodStyles: ['Seafood', 'Moroccan', 'Mediterranean'],
      cuisineTags: ['seafood', 'moroccan-traditional', 'international'],
      archetypeAffinity: ['sensory-seeker', 'adventure', 'culture'],
      vibeTags: ['relaxed', 'sunset-view'],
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
      airConditioning: false,
      wheelchairAccessible: false,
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
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'terrace',
        'beach',
        'parking',
        'price-mid',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'unverified'
    },

    ui: {
      name: 'Restaurant Le Collier de la Méditerranée',
      neighborhood: 'Lalla Rahma',
      description: 'A fabricated venue originating from AI blog listicles (Asilah lies on the Atlantic coast, not the Mediterranean, and no physical venue exists under this name). Kept hidden.',
      customStory: 'Flagged during verification audit as a non-existent listicle artifact.',
      tip: 'Fictitious entry derived from web scraping. Kept hidden.',
      badge: 'local-favorite',
      bestDishes: [
        'Atlantic Fish Pastilla',
        'Seafood Paella',
        'Spiced Fish Tagine'
      ],
      pros: ['Hidden from public search pending physical validation'],
      cons: ['Non-existent restaurant fabricated by AI content scrapers'],
      knowBeforeYouGo: ['Hidden from active listings (unverified).'],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'N/A (unverified)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Corniche, Asilah 90050 (Unverified)',
        lat: 35.469,
        lng: -6.0325
      },
      googleRating: 4.3,
      googleReviewCount: 250,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 450,
      theforkRating: 4.3,
      theforkReviewCount: 450,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 450,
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
      googleMapsUrl: 'https://maps.google.com/?q=Le+Collier+de+la+Mediterranee+Asilah',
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
    id: 'e-asilah-19',
    city: 'asilah',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['breakfast', 'flexible', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'hidden-gem'],
      foodStyles: ['Cafe & Pastry', 'Moroccan'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['quiet-mystic', 'modern-nomad', 'culture', 'first-timer', 'nomad'],
      vibeTags: ['tranquil', 'hidden-gem', 'relaxed'],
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
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'cafe-pastry',
        'cafes-tea',
        'moroccan',
        'halal',
        'dry',
        'vegetarian',
        'breakfast',
        'afternoon-tea',
        'medina',
        'terrace',
        'budget',
        'price-budget',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: 'unverified'
    },

    ui: {
      name: 'Café Daymoun',
      neighborhood: 'Médina Historique',
      description: 'An unverified café listing in the medina with no verifiable business footprint or registration in Asilah. Kept hidden.',
      customStory: 'Preserved temporarily hidden until physical verification is completed.',
      tip: 'Unverified establishment. Hidden from public app searches.',
      badge: 'hidden-gem',
      bestDishes: [
        'Msemen with Honey',
        'Traditional Sage Tea',
        'Almond Biscuits'
      ],
      pros: ['Hidden pending physical verification'],
      cons: ['Unverified entity'],
      knowBeforeYouGo: ['Hidden from active listings (unverified).'],
      viewType: 'medina',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'N/A (unverified)',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Médina, Asilah 90050 (Unverified)',
        lat: 35.4653,
        lng: -6.0387
      },
      googleRating: 4.5,
      googleReviewCount: 80,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 160,
      theforkRating: 4.5,
      theforkReviewCount: 160,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 160,
      openTime: '08:00',
      closeTime: '21:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '21:30', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '21:30', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '21:30', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '21:30', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '21:30', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '21:30', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '21:30', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Daymoun+Asilah',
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
    id: 'e-asilah-20',
    city: 'asilah',

    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'flexible'],
      experienceTypes: ['street-food', 'casual'],
      foodStyles: ['Moroccan', 'Seafood'],
      cuisineTags: ['moroccan-traditional', 'seafood'],
      archetypeAffinity: ['modern-nomad', 'sensory-seeker', 'first-timer', 'budget'],
      vibeTags: ['bustling', 'hole-in-wall'],
      crowdLevel: 'bustling'
    },

    filter: {
      pricePerPerson: 3,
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
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['street-side'],
      paymentMethods: ['cash'],
      tags: [
        'street-food',
        'moroccan',
        'seafood',
        'halal',
        'dry',
        'vegetarian',
        'lunch',
        'dinner',
        'late-night',
        'delivery',
        'medina',
        'beach',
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
      name: 'Snack Moulay',
      neighborhood: 'Lalla Rahma',
      description: 'A generic street-food sandwich listing with no verifiable presence or registered commercial location on Avenue Hassan II. Kept hidden.',
      customStory: 'Preserved temporarily hidden until physical verification is completed.',
      tip: 'Unverified establishment. Hidden from public app searches.',
      badge: 'local',
      bestDishes: [
        'Northern Tuna Bocadillo',
        'Crispy Grilled Sardines Box',
        'French Fries'
      ],
      pros: ['Hidden pending physical verification'],
      cons: ['Unverified entity'],
      knowBeforeYouGo: ['Hidden from active listings (unverified).'],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'N/A (unverified)',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue Hassan II, Asilah 90050 (Unverified)',
        lat: 35.4651,
        lng: -6.0367
      },
      googleRating: 4.4,
      googleReviewCount: 250,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 480,
      theforkRating: 4.4,
      theforkReviewCount: 480,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 480,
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
      googleMapsUrl: 'https://maps.google.com/?q=Snack+Moulay+Asilah',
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








