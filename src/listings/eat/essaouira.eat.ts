/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: ESSAOUIRA
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 *
 * ALLOWED OPTIONS BIBLE:
 * - id:                  'e-[city]-[id]' | 'eat-[city]-[slug]' (e.g., 'e-essaouira-1' or 'eat-essaouira-restaurant')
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
 * =========================================================================
 */

import type { EatListing } from '../types';

export const essaouiraEat: EatListing[] = [
  {
    id: 'e-essaouira-1',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'seniors', 'business-friendly'],
      mealTypes: ['dinner'],
      experienceTypes: ['fine-dining', 'romantic', 'seafood'],
      foodStyles: ['Seafood', 'Moroccan', 'French-Moroccan'],
      cuisineTags: ['seafood', 'moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'history-weaver', 'foodie', 'luxury'],
      vibeTags: ['romantic', 'intimate', 'authentic'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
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
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: ['tuesday'],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'dinner',
        'seafood',
        'fine-dining',
        'wifi',
        'ac',
        'medina',
        'parking',
        'couple',
        'fine',
        'price-premium',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'La Table by Madada',
      neighborhood: 'Médina Ancienne',
      description: 'An exceptional fine-dining restaurant housed under magnificent historic stone arches near the port. Renowned for its refined Moroccan seafood gastronomy, including lobster couscous and spider crab gratin.',
      customStory: 'Set inside an 18th-century vaulted carob warehouse beside Bab Sbâa, La Table by Madada pairs warm candlelit stone arches with Essaouira’s finest port catch.',
      tip: 'Be sure to reserve days in advance. The spider crab gratin and sea bass in salt crust are magnificent culinary showpieces.',
      badge: 'splurge',
      bestDishes: [
        'Spider Crab Gratin',
        'Sea Bass in Salt Crust',
        'Lobster Couscous'
      ],
      pros: [
        'Atmospheric candlelit 18th-century vaulted dining room',
        'Exceptional daily seafood sourced straight from Essaouira port',
        'Polished, attentive service and curated Moroccan wine list'
      ],
      cons: [
        'Closed on Tuesdays and dinner-only service',
        'Requires advance booking during high season'
      ],
      knowBeforeYouGo: [
        'Reserve at least 2–3 days ahead, especially for weekend dinners.',
        'Located right inside the southern medina entrance near Bab Sbâa parking.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early evening around 19:30 for candlelit arches',
      averageWaitMinutes: 0,
      exactAddressAndCoordinates: {
        address: '5-7 Rue Youssef El Fassi, Médina, Essaouira 44000',
        lat: 31.5108,
        lng: -9.7706
      },
      googleRating: 4.6,
      googleReviewCount: 689,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 580,
      theforkRating: 4.5,
      theforkReviewCount: 120,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 620,
      openTime: '19:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '', closeTime: '', isClosed: true },
        { day: 'Wednesday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '19:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Tuesdays; dinner service only.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Table+by+Madada+Essaouira',
      reservationMethod: ['phone', 'website', 'online'],
      reservationContact: '+212524472106',
      bookingUrl: 'https://www.latablemadada.com',
      whatsappNumber: '',
      website: 'https://www.latablemadada.com',
      instagram: 'https://www.instagram.com/lespritmadada/',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Itemized Card Bill', tagColor: 'money', tone: 'good', description: 'Official fine dining menu with clear pricing and wine list; all taxes included, cards accepted seamlessly.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Daily Port Catch', tagColor: 'water', tone: 'good', description: 'Fresh seafood sourced daily directly from Essaouira fishing port docks; high culinary refrigeration and sanitation.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Seafood Gastronomy', tagColor: 'food', tone: 'good', description: 'Elevated coastal Moroccan cooking (lobster couscous, spider crab gratin, sea bass in salt crust) by expert local chefs.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Stone Vault Haven', tagColor: 'safety', tone: 'good', description: 'Atmospheric candlelit dining beneath historic 18th-century stone arches; tranquil and insulated from port winds.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Book Ahead', tagColor: 'safety', tone: 'good', description: 'High demand dinner service; table reservation recommended several days in advance during tourist season.', state: 'verified' }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-essaouira-2',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'family'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch', 'drinks'],
      experienceTypes: ['rooftop', 'romantic', 'lounge', 'seafood'],
      foodStyles: ['Moroccan', 'Mediterranean', 'Seafood'],
      cuisineTags: ['moroccan-traditional', 'international', 'seafood'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'luxury-curator', 'first-timer', 'foodie'],
      vibeTags: ['rooftop', 'sunset-view', 'live-music', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 22,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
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
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'drinks',
        'seafood',
        'rooftop',
        'terrace',
        'sunset-view',
        'live-music',
        'wifi',
        'medina',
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
      name: 'Salut Maroc Rooftop',
      neighborhood: 'Skala',
      description: 'A vibrant, extraordinarily colorful boutique hotel rooftop overlooking the Atlantic and historic ramparts. Serves creative Moroccan fusion dishes, seafood tagines, and custom cocktails with sunset live music.',
      customStory: 'Housed in an 18th-century former merchant residence and consulate right above the Skala ramparts, its multi-tiered colorful terrace delivers sweeping ocean views.',
      tip: 'Ideal for sunset drinks. They often have a live DJ or Gnawa-acoustic musicians playing while the sun dips below the ramparts.',
      badge: 'local-favorite',
      bestDishes: [
        'Seafood Pastilla',
        'Slow-Cooked Lamb Tagine',
        'Octopus Carpaccio'
      ],
      pros: [
        'Panoramic ocean and rampart sunset views across multiple rooftop levels',
        'Live Gnawa and acoustic music most evenings',
        'Vibrant, photogenic zellige and contemporary Moroccan decor'
      ],
      cons: [
        'Prices reflect the prime rooftop view',
        'Can get breezy in the evening—ask staff for a blanket'
      ],
      knowBeforeYouGo: [
        'Non-residents are welcome for breakfast, lunch, drinks, or dinner.',
        'Request a front-row ocean-facing terrace table in advance for sunset.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early evening around 18:30 for sunset',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '32 Rue Ibn Rochd, Médina, Essaouira 44000',
        lat: 31.51385,
        lng: -9.77229
      },
      googleRating: 3.9,
      googleReviewCount: 1904,
      tripadvisorRating: 3.6,
      tripadvisorReviewCount: 274,
      theforkRating: 4,
      theforkReviewCount: 95,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 2300,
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
      seasonalHoursNote: 'Breakfast served 08:00–11:00; rooftop restaurant and Berber cocktail bar open daily 12:00–23:00 with live music 19:00–22:00 (daily in summer, weekends in winter).',
      googleMapsUrl: 'https://maps.google.com/maps/search/salut+maroc!/data=!4m2!3m1!1s0xdad9bcdc8c523c9:0x2d3d672dc2807a9b',
      reservationMethod: ['phone', 'whatsapp', 'website', 'online'],
      reservationContact: '+212524475560',
      bookingUrl: 'https://www.salutmaroc.com/',
      whatsappNumber: '+212667770112',
      website: 'https://www.salutmaroc.com/',
      instagram: 'https://www.instagram.com/salutmaroc/',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'starters-tapas',
            title: 'Rampart Starters & Coastal Plates',
            titleEn: 'Rampart Starters & Coastal Plates',
            description: "Fresh Atlantic starters and crisp Moroccan briouats overlooking Essaouira's ramparts.",
            items: [
              { id: 'salut-octopus-carpaccio', name: 'Octopus Carpaccio', nameEn: 'Chilled Atlantic Octopus Carpaccio', translations: { ar: 'كارباتشيو الأخطبوط الأطلسي', en: 'Chilled Atlantic Octopus Carpaccio', es: 'Carpaccio de Pulpo Atlántico', de: 'Oktopus-Carpaccio' }, description: 'Thinly sliced marinated Essaouira octopus with preserved lemon, capers, and argan-olive oil.', price: 145, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'salut-briouats', name: 'Assorted Moroccan Briouats & Salads', nameEn: 'Crispy Moroccan Briouats & Mezze', translations: { ar: 'بريوات مغربية مقرمشة وسلطات', en: 'Crispy Moroccan Briouats & Mezze', es: 'Briouats Marroquíes y Ensaladas', de: 'Knusprige Briouats & Marokkanische Salate' }, description: 'Spiced cheese, herb, and minced-meat pastry triangles served with zaalouk and taktouka.', price: 115, dietary: ['halal'] }
            ]
          },
          {
            id: 'moroccan-seafood-mains',
            title: 'Moroccan Classics, Tagines & Wood-Fired Grill',
            titleEn: 'Moroccan Classics, Tagines & Wood-Fired Grill',
            description: 'Contemporary Moroccan-Mediterranean mains and fresh Mogador catch.',
            items: [
              { id: 'salut-seafood-pastilla', name: 'Seafood Pastilla', nameEn: 'Essaouira Seafood Pastilla', translations: { ar: 'بسطيلة ثمار البحر الصويرية', en: 'Essaouira Seafood Pastilla', es: 'Pastela de Mariscos de Esauira', de: 'Meeresfrüchte-Pastilla' }, description: 'Crisp golden warqa pastry filled with Atlantic white fish, calamari, shrimp, vermicelli, and coastal spices.', price: 195, isSignature: true, dietary: ['halal'] },
              { id: 'salut-lamb-tagine', name: 'Slow-Cooked Lamb Tagine', nameEn: 'Slow-Cooked Lamb, Prune & Almond Tagine', localName: 'Tajine Agneau Pruneaux', translations: { ar: 'طاجين اللحم بالبرقوق واللوز', en: 'Slow-Cooked Lamb, Prune & Almond Tagine', es: 'Tajín de Cordero con Ciruelas', de: 'Geschmorte Lamm-Tajine mit Pflaumen' }, description: 'Tender lamb shoulder braised in saffron and ras el hanout with caramelized prunes and toasted almonds.', price: 210, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'salut-wood-grilled-fish', name: 'Wood-Grilled Market Fish', nameEn: 'Daily Catch Grilled Over Wood Fire', translations: { ar: 'سمك السوق الطازج مشوي على الحطب', en: 'Daily Catch Grilled Over Wood Fire', es: 'Pescado del Día a la Brasa', de: 'Tagesfang vom Holzgrill' }, description: 'Fresh Essaouira port catch grilled over wood embers with charmoula, roasted potatoes, and market greens.', price: 220, dietary: ['halal', 'gluten-free'] },
              { id: 'salut-wagyu-burger', name: 'Salut Maroc Beef Burger / Pasta', nameEn: 'Wood-Grilled Gourmet Burger or Seafood Pasta', translations: { ar: 'برغر غورميه مشوي على الحطب', en: 'Wood-Grilled Gourmet Burger or Seafood Pasta', es: 'Hamburguesa Gourmet a la Brasa', de: 'Gourmet-Burger vom Holzgrill' }, description: 'Juicy grilled beef burger on brioche with spiced fries, or fresh coastal pasta.', price: 175, dietary: ["halal"] }
            ]
          },
          {
            id: 'cocktails-desserts',
            title: 'Berber Cocktails, Wines & Desserts',
            titleEn: 'Berber Cocktails, Wines & Desserts',
            description: "Sunset rooftop mixology, Moroccan Val d'Argan wines, and house desserts.",
            items: [
              { id: 'salut-berber-cocktail', name: 'Herb-Infused Berber Sunset Cocktail', nameEn: 'Signature Rooftop Sunset Cocktail', translations: { ar: 'كوكتيل الغروب بالأعشاب المغربية', en: 'Signature Rooftop Sunset Cocktail', es: 'Cóctel de Autor con Hierbas Marroquíes', de: 'Berber-Kräuter-Cocktail zum Sonnenuntergang' }, description: 'House cocktail infused with fresh verbena, citrus, and Moroccan botanicals (120 MAD) or zero-proof mocktail (75 MAD).', price: 120 },
              { id: 'salut-half-board-tasting', name: '3-Course Rooftop Dinner Menu', nameEn: '3-Course Starter, Main & Dessert Menu', translations: { ar: 'قائمة عشاء كاملة من 3 أطباق', en: '3-Course Starter, Main & Dessert Menu', es: 'Menú Degustación de 3 Platos', de: '3-Gänge-Dachterrassen-Menü' }, description: 'Curated three-course dining experience featuring starter, Moroccan or seafood main, and dessert.', price: 495, dietary: ['halal'] }
            ]
          }
        ]
      }
    },

    // ── 4. WORRIES ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'View-Priced Menu', tagColor: 'money', tone: 'caution', description: 'Higher prices than inland medina cafés to reflect the Atlantic rampart rooftop location; printed menu prices include service charge.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fresh Catch & Alcohol', tagColor: 'water', tone: 'good', description: 'Boutique hotel kitchen serving fresh daily Atlantic seafood, filtered beverages, and licensed cocktails and Moroccan wines.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Modern Moroccan', tagColor: 'food', tone: 'good', description: 'Blends classic Moroccan dishes like seafood pastilla and lamb tagine with wood-grilled coastal plates and Berber herb cocktails.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Windy Ocean Terrace', tagColor: 'safety', tone: 'caution', description: 'Multi-tiered open rooftop overlooking the ocean and ramparts—bring a layer for evening sea breezes or ask staff for a blanket.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Book Sunset Early', tagColor: 'safety', tone: 'caution', description: 'Front-row sunset tables fill quickly and service can slow during peak evening hours; reserve ahead and allow a relaxed pace.', state: 'verified' }
    ],

    // ── 5. REVIEWS ──
    reviewsData: {
      sources: [
        {
          source: 'Google Maps',
          rating: 3.9,
          maxRating: 5,
          reviewCount: 1904,
          url: 'https://maps.google.com/maps/search/salut+maroc!/data=!4m2!3m1!1s0xdad9bcdc8c523c9:0x2d3d672dc2807a9b'
        },
        {
          source: 'Tripadvisor',
          rating: 3.6,
          maxRating: 5,
          reviewCount: 274,
          url: 'https://www.tripadvisor.com/Search?q=Salut+Maroc+Essaouira'
        },
        {
          source: 'Restaurant Guru',
          rating: 4.9,
          maxRating: 5,
          reviewCount: 2300,
          url: 'https://restaurantguru.com/Salut-Maroc-Essaouira'
        }
      ],
      reviews: [
        {
          id: 'salut-maroc-rev-1',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-09-12',
          source: 'Restaurant Guru',
          rating: 5,
          sentiment: 'good',
          tags: ['Ocean View', 'Live Music', 'Atmosphere'],
          text: 'Such a beautiful experience at Salut Maroc! Amazing ocean views, delicious food, and a great atmosphere with live music.'
        },
        {
          id: 'salut-maroc-rev-2',
          author: 'Booking.com Guest',
          gender: 'other',
          postedDate: '2026-08-24',
          source: 'Booking.com',
          rating: 5,
          sentiment: 'good',
          tags: ['Sunset', 'Decor', 'Service'],
          text: 'Location was ideal. Views were gorgeous - especially for sunset. Decor and colors were vibrant. Service was always friendly and attentive. Loved the nightly music that added to the vibe.'
        },
        {
          id: 'salut-maroc-rev-3',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-07-19',
          source: 'Google Maps',
          rating: 5,
          sentiment: 'good',
          tags: ['Rooftop', 'Zellige', 'Ramparts'],
          text: 'The quirky roof terrace offers great sea views, while the eclectic interiors are an ode to the tradition of Moroccan hand-cut tiles, with a frenzy of colourful, repeating geometric patterns and jazzy furniture.'
        },
        {
          id: 'salut-maroc-rev-4',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-06-30',
          source: 'Restaurant Guru',
          rating: 4,
          sentiment: 'good',
          tags: ['Seafood', 'Wine', 'Ramparts'],
          text: 'Fresh fish and seafood plates pair well with a glass of wine while watching the light change over the historic ramparts.'
        },
        {
          id: 'salut-maroc-rev-5',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-06-05',
          source: 'Google Maps',
          rating: 3,
          sentiment: 'neutral',
          tags: ['Pricing', 'Wait Time', 'View'],
          text: 'You mainly pay for the standout sunset view and colorful decor; food and wait times can feel uneven during busy evening service.'
        }
      ]
    }
  },

  {
    id: 'e-essaouira-3',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'couple', 'family'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'drinks'],
      experienceTypes: ['rooftop', 'lounge', 'casual'],
      foodStyles: ['Moroccan', 'Mediterranean', 'Seafood', 'International'],
      cuisineTags: ['moroccan-traditional', 'international', 'seafood'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'modern-nomad', 'foodie', 'culture'],
      vibeTags: ['rooftop', 'sunset-view', 'live-music', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 16,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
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
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'late-night',
        'drinks',
        'seafood',
        'rooftop',
        'terrace',
        'sunset-view',
        'live-music',
        'wifi',
        'medina',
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
      name: 'Mega Loft',
      neighborhood: 'Médina Ancienne',
      description: 'An eclectic, three-level restaurant, concept bar, and art gallery on Avenue de l’Istiqlal. Offers a 360-degree medina rooftop, creative Moroccan-international tapas and burgers, cocktails, and live Gnawa sets.',
      customStory: 'Spread over three art-filled floors in the heart of the medina, Mega Loft blends Moroccan pop-art, live Gnawa fusion nights, and casual late-night dining.',
      tip: 'Arrive before sunset for the 360-degree medina roof views, then head down to the atrium when live Gnawa musicians start.',
      badge: 'local-favorite',
      bestDishes: [
        'Msemnizza',
        'Essaouira Fish Burger',
        'Octopus Carpaccio'
      ],
      pros: [
        'Lively three-level art gallery and concept-bar ambiance',
        '360-degree rooftop views over the medina rooftops',
        'Open late until 02:00 with live Gnawa and DJ sets'
      ],
      cons: [
        'Can get loud during live concerts and late-night DJ sets',
        'Stairs between the three levels are not step-free'
      ],
      knowBeforeYouGo: [
        'Serves cocktails, wine, and beer alongside creative mocktails.',
        'Opens mid-afternoon (15:00) and runs late until 02:00.'
      ],
      viewType: 'rooftop',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Late evening after 20:00 for lively crowd and live music',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "35 Avenue de l'Istiqlal, Médina, Essaouira 44000",
        lat: 31.5136,
        lng: -9.7702
      },
      googleRating: 4.1,
      googleReviewCount: 1594,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 474,
      theforkRating: 4.2,
      theforkReviewCount: 110,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 1400,
      openTime: '15:00',
      closeTime: '02:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '15:00', closeTime: '02:00', isClosed: false },
        { day: 'Tuesday', openTime: '15:00', closeTime: '02:00', isClosed: false },
        { day: 'Wednesday', openTime: '15:00', closeTime: '02:00', isClosed: false },
        { day: 'Thursday', openTime: '15:00', closeTime: '02:00', isClosed: false },
        { day: 'Friday', openTime: '15:00', closeTime: '02:00', isClosed: false },
        { day: 'Saturday', openTime: '15:00', closeTime: '02:00', isClosed: false },
        { day: 'Sunday', openTime: '15:00', closeTime: '02:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily from 15:00 until 02:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Mega+Loft+Essaouira',
      reservationMethod: ['phone', 'whatsapp'],
      reservationContact: '+212613981987',
      bookingUrl: '',
      whatsappNumber: '+212613981987',
      website: 'https://megaloftessaouira.com/',
      instagram: 'https://www.instagram.com/mega.loft/',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-4',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'solo'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'drinks'],
      experienceTypes: ['fine-dining', 'romantic', 'lounge'],
      foodStyles: ['Mediterranean', 'Italian', 'Seafood', 'Tapas'],
      cuisineTags: ['international', 'seafood', 'moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'social-collector', 'sensory-seeker', 'foodie'],
      vibeTags: ['romantic', 'intimate', 'live-music', 'sunset-view', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 22,
      isHalal: false,
      halalStatus: 'non-halal',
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'late-night',
        'drinks',
        'seafood',
        'fine-dining',
        'cocktails',
        'terrace',
        'sunset-view',
        'live-music',
        'wifi',
        'ac',
        'medina',
        'couple',
        'friends',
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
      name: 'Dar Baba',
      neighborhood: 'Médina Ancienne',
      description: 'A beautifully designed Mediterranean restaurant and tapas lounge inside a 19th-century Medina mansion. Features retro velvet seats, craft signature cocktails, and vibrant contemporary Mediterranean dishes.',
      customStory: 'Occupying a three-story 19th-century heritage house on Rue de Marrakech, Dar Baba pairs vintage velvet salons and two cocktail bars with an ocean-view terrace.',
      tip: 'Try their signature Argan Sour cocktail alongside slow-roasted octopus or fresh truffle gnocchi.',
      badge: 'local-favorite',
      bestDishes: ['Octopus and Orzo', 'Truffle Ravioli', 'Beef Carpaccio'],
      pros: [
        'Chic vintage-meets-Moroccan interior across four salons plus terrace',
        'Outstanding craft cocktails and lively roaming musicians',
        'Consistent, high-rated contemporary Mediterranean plates'
      ],
      cons: [
        'Menu includes non-halal pork tapas (Iberian chorizo/salchichón)',
        'Popular in the evening so walk-ins may wait for prime tables'
      ],
      knowBeforeYouGo: [
        'Confirm halal options with staff as select Spanish charcuterie items contain pork.',
        'Reservations are quick and easy via WhatsApp or their website.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Late evening after 20:00 for lively crowd',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '2 Rue de Marrakech, Médina, Essaouira 44000',
        lat: 31.5123,
        lng: -9.7712
      },
      googleRating: 4.7,
      googleReviewCount: 1719,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 459,
      theforkRating: 4.6,
      theforkReviewCount: 120,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 1650,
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
      seasonalHoursNote: 'Open daily from noon/13:00 until 01:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+Baba+Essaouira',
      reservationMethod: ['whatsapp', 'online', 'phone', 'website'],
      reservationContact: '+212629652268',
      bookingUrl: 'https://www.dar-baba.com/',
      whatsappNumber: '+212629652268',
      website: 'https://www.dar-baba.com/',
      instagram: 'https://www.instagram.com/dar.baba.essaouira/',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-5',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'kids-friendly', 'friends', 'couple', 'solo'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch', 'drinks'],
      experienceTypes: ['beach-club', 'casual', 'seafood'],
      foodStyles: ['Mediterranean', 'Seafood', 'Pizza', 'International'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'relaxed', 'adventure', 'first-timer'],
      vibeTags: ['relaxed', 'family-friendly', 'step-free', 'sunset-view', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 13,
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
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'beachfront', 'terrace', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'seafood',
        'juice',
        'terrace',
        'sunset-view',
        'wifi',
        'beach',
        'parking',
        'family',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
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
      name: 'Ocean Vagabond',
      neighborhood: 'Dunes',
      description: 'An incredibly popular beachfront restaurant, surf club, and café tucked under palm trees on the main bay. Famous for its relaxed, sandy-toes atmosphere, ocean views, wood-fired pizzas, and salads.',
      customStory: 'Born in 1995 alongside Essaouira’s first kite club, Ocean Vagabond remains the bay’s signature toes-in-the-sand hangout facing Mogador Island.',
      tip: 'The best spot on the beach to watch kitesurfers over lunch. Very child-friendly with an 80 MAD kids menu and Friday sunset DJ sets.',
      badge: 'local-favorite',
      bestDishes: [
        'Wood-Fired Pizza Regina',
        'Crispy Calamari',
        'Fresh Fruit Smoothies'
      ],
      pros: [
        'Direct beachfront deck looking out at kitesurfers and Mogador Island',
        'Step-free beach access, dedicated kids menu, and easy parking',
        'Saturday morning organic producer market & Friday sunset DJ sessions'
      ],
      cons: [
        'Very busy at peak lunch; no table bookings accepted between 13:00 and 16:00',
        'Exposed to coastal wind on breezy afternoons'
      ],
      knowBeforeYouGo: [
        'Bookings via WhatsApp or website are not taken between 13:00 and 16:00 (walk-in only during peak lunch).',
        'About a 15-minute walk down the beach promenade from the medina.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 or Friday sunset for DJ vibes',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Boulevard Mohammed V, La Plage, Essaouira 44000',
        lat: 31.5005,
        lng: -9.7647
      },
      googleRating: 4.4,
      googleReviewCount: 1704,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 1156,
      theforkRating: 4.3,
      theforkReviewCount: 220,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 1680,
      openTime: '09:00',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 09:00–22:30; Friday sunset DJ sessions & Saturday OV Market (10:00–13:00).',
      googleMapsUrl: 'https://maps.google.com/?q=Ocean+Vagabond+Essaouira',
      reservationMethod: ['whatsapp', 'online', 'website', 'walk-in'],
      reservationContact: '+212666281147',
      bookingUrl: 'https://www.oceanvagabond.com/',
      whatsappNumber: '+212666281147',
      website: 'https://www.oceanvagabond.com/',
      instagram: 'https://www.instagram.com/oceanvagabond.essaouira/',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-6',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'seniors', 'business-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'seafood', 'romantic'],
      foodStyles: ['Seafood', 'French-Moroccan', 'Mediterranean'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'foodie', 'relaxed'],
      vibeTags: ['step-free', 'sunset-view', 'relaxed', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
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
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'beachfront'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'seafood',
        'fine-dining',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'beach',
        'parking',
        'wheelchair-accessible',
        'step-free',
        'fine',
        'price-premium',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Le Chalet de la Plage',
      neighborhood: 'Borj',
      description: 'A historic beachfront institution operating since the 1960s. Known for its old-world marine decor, extensive terrace overlooking the ocean, fresh Oualidia oysters, and classic French-Moroccan seafood platters.',
      customStory: 'Known locally as “Chez Jeannot,” this storied seaside dining room has served classic French-Moroccan seafood along Essaouira’s promenade for over half a century.',
      tip: 'Order the fresh oysters from nearby Oualidia and the grilled sea bream with butter sauce. Ideal for sunset dining.',
      badge: 'splurge',
      bestDishes: [
        'Oualidia Oysters',
        'Sardine Tagine',
        'Grilled Lobster Platter'
      ],
      pros: [
        'Iconic 1960s beachfront terrace directly facing the Atlantic',
        'Step-free ground-floor access and easy street parking',
        'Reliable fresh oysters and classic seafood platters'
      ],
      cons: [
        'Closes between lunch and dinner (14:30–18:30)',
        'Traditional old-school service and higher price point'
      ],
      knowBeforeYouGo: [
        'Operates split lunch (12:00–14:30) and dinner (18:30–22:30) services.',
        'Steps away from the southern medina wall and Bab Sbâa.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early evening around 18:30 for sunset',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Boulevard Mohammed V, Essaouira 44000',
        lat: 31.5095,
        lng: -9.7689
      },
      googleRating: 4.1,
      googleReviewCount: 1050,
      tripadvisorRating: 4,
      tripadvisorReviewCount: 580,
      theforkRating: 4.1,
      theforkReviewCount: 140,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 1020,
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
      seasonalHoursNote: 'Split service daily: lunch 12:00–14:30, dinner 18:30–22:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Chalet+de+la+Plage+Essaouira',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212524475972',
      bookingUrl: 'https://www.lechaletdelaplage.com/',
      whatsappNumber: '',
      website: 'https://www.lechaletdelaplage.com/',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-7',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['seafood', 'casual', 'traditional'],
      foodStyles: ['Seafood', 'Mediterranean', 'Moroccan'],
      cuisineTags: ['seafood', 'international', 'moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'first-timer', 'foodie'],
      vibeTags: ['authentic', 'relaxed', 'local-favorite', 'step-free'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 18,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: false,
      airConditioning: false,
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
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'seafood',
        'traditional',
        'terrace',
        'medina',
        'parking',
        'wheelchair-accessible',
        'step-free',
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
      name: 'Chez Sam',
      neighborhood: 'Skala',
      description: 'A local legend positioned at the very end of the fishing port. Built like a rustic, cozy wooden ship, it serves exceptionally fresh daily catches directly overlooking the harbor and Mogador Island.',
      customStory: 'Anchored at the far pier of Essaouira’s historic port since the 1970s, Chez Sam lets diners watch the blue trawlers unload right beside the terrace.',
      tip: 'Walk right to the end of the harbor past the shipyard to find this gem. Carry cash and arrive for lunch when the boats come in.',
      badge: 'local-favorite',
      bestDishes: ['Grilled Sardines', 'Fish Soup', 'Mixed Seafood Platter'],
      pros: [
        'Unbeatable harbor-end setting overlooking blue boats and Mogador Island',
        'Daily catch straight off the neighboring fishing trawlers',
        'Ground-floor step-free terrace with port parking nearby'
      ],
      cons: [
        'Cash-only payment policy',
        'The walk through the active fishing port can be pungent and lively'
      ],
      knowBeforeYouGo: [
        'Bring Moroccan dirhams in cash; cards are typically not accepted.',
        'Allow 10 minutes to walk past the wooden boatyard inside the port.'
      ],
      viewType: 'marina',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for harbor views',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Complexe Commercial Bin Al Aswar, Port d'Essaouira, Essaouira 44000",
        lat: 31.5078,
        lng: -9.7756
      },
      googleRating: 4.1,
      googleReviewCount: 711,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 390,
      theforkRating: 3.9,
      theforkReviewCount: 65,
      restaurantguruRating: 4,
      restaurantguruReviewCount: 680,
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
      seasonalHoursNote: 'Open daily for lunch and dinner until 22:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Chez+Sam+Essaouira',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212661097971',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-8',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'quiet-mystic', 'sensory-seeker', 'budget', 'foodie'],
      vibeTags: ['authentic', 'hidden-gem', 'hole-in-wall', 'intimate', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 6.5,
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'medina',
        'budget',
        'price-budget',
        'hidden-gem',
        'hole-in-wall',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Chez Fatima',
      neighborhood: 'Médina Ancienne',
      description: 'A warm, family-run traditional diner hidden in the medina alleyways. Fatima prepares incredible home-cooked beef and plum tagines and authentic Friday couscous with motherly care.',
      customStory: 'Tucked along Rue Sayaghine, Chez Fatima feels like stepping into a Souiri family kitchen where slow-simmered clay pots rule the stove.',
      tip: 'Fatima prepares everything fresh. Ask for her legendary local sea-fish tagine or Friday couscous.',
      badge: 'hidden-gem',
      bestDishes: ['Lemon Chicken Tagine', 'Beef Pastilla', 'Friday Couscous'],
      pros: [
        'Genuine home-style Moroccan cooking at very honest local prices',
        'Warm family hospitality with fresh-to-order tagines',
        'Outstanding Friday couscous tradition'
      ],
      cons: [
        'Very small, modest dining room with limited seating',
        'Cash only and dishes take time when cooked from scratch'
      ],
      knowBeforeYouGo: [
        'Bring cash in Moroccan dirhams.',
        'French and Arabic are primarily spoken; arrive early on Fridays for couscous.'
      ],
      viewType: 'none',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Lunch around 13:00 (especially Fridays for couscous)',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '42 Rue Sayaghine, Médina, Essaouira 44000',
        lat: 31.5129,
        lng: -9.7708
      },
      googleRating: 4.7,
      googleReviewCount: 220,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 95,
      theforkRating: 4.5,
      theforkReviewCount: 25,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 210,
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
      seasonalHoursNote: 'Hours can vary slightly depending on family kitchen prep.',
      googleMapsUrl: 'https://maps.google.com/?q=Chez+Fatima+Essaouira',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212688539667',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-9',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'drinks'],
      experienceTypes: ['seafood', 'rooftop', 'lounge', 'romantic'],
      foodStyles: ['Seafood', 'Mediterranean', 'Italian', 'French-Moroccan'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'luxury-curator', 'foodie'],
      vibeTags: ['rooftop', 'sunset-view', 'romantic', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 21,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: false,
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
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'late-night',
        'drinks',
        'seafood',
        'rooftop',
        'terrace',
        'sunset-view',
        'wifi',
        'medina',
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
      name: 'Il Mare',
      neighborhood: 'Skala',
      description: 'An iconic multi-level bar and dining venue facing the ancient ramparts of Essaouira. Features panoramic views of the Atlantic waves, specializing in fresh Oualidia oysters and coastal seafood.',
      customStory: 'Perched along the historic Skala seawall on Rue Yemen, Il Mare’s terraced levels catch the salt spray and dramatic Atlantic sunsets.',
      tip: 'Climb to the top terrace for sunset. Sip on Moroccan wine or mint tea with raw oysters while watching the waves crash below.',
      badge: 'local-favorite',
      bestDishes: [
        'Raw Oysters with Lemon',
        'Grilled Sea Bream Filet',
        'Seafood Pasta'
      ],
      pros: [
        'Direct front-row sunset views over the Skala cannons and Atlantic surf',
        'Fresh Oualidia oysters and chilled local wines',
        'Multiple terrace tiers plus sheltered indoor floors when winds pick up'
      ],
      cons: [
        'Steep stairs between terraces; not wheelchair accessible',
        'Strong ocean winds can make top-level seating chilly after dark'
      ],
      knowBeforeYouGo: [
        'Arrive 30 minutes before sunset to claim a front-edge terrace table.',
        'Carry a light jacket for the sea breeze.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English', 'Italian'],
      bestTimeToVisit: 'Early evening around 18:30 for sunset',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: '43 Rue Yemen, Skala, Essaouira 44103',
        lat: 31.5142,
        lng: -9.7720
      },
      googleRating: 4.1,
      googleReviewCount: 780,
      tripadvisorRating: 4,
      tripadvisorReviewCount: 340,
      theforkRating: 4,
      theforkReviewCount: 80,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 750,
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
      seasonalHoursNote: 'Open daily from 11:00 until midnight.',
      googleMapsUrl: 'https://maps.google.com/?q=Il+Mare+Essaouira',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212524476417',
      bookingUrl: 'https://restaurantilmare.com/',
      whatsappNumber: '',
      website: 'https://restaurantilmare.com/',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-10',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'family', 'couple'],
      mealTypes: ['lunch', 'dinner', 'flexible'],
      experienceTypes: ['street-food', 'market-stall', 'seafood', 'casual'],
      foodStyles: ['Seafood', 'Grill & BBQ'],
      cuisineTags: ['seafood'],
      archetypeAffinity: ['sensory-seeker', 'first-timer', 'adventure', 'budget', 'foodie'],
      vibeTags: ['authentic', 'bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 9,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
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
      seatingTypes: ['outdoor', 'street-side'],
      paymentMethods: ['cash'],
      tags: [
        'halal',
        'dry',
        'lunch',
        'dinner',
        'seafood',
        'street-food',
        'grill',
        'medina',
        'parking',
        'wheelchair-accessible',
        'step-free',
        'budget',
        'price-budget',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'The Port Fish Grills (Stall #11)',
      neighborhood: 'Skala',
      description: 'The quintessential Essaouira street food experience. Sit at open-air benches right at the harbor entrance to select your fresh raw catch and have it grilled immediately over hot coals.',
      customStory: 'Lined up beside the Skala du Port gates, the numbered blue fish grills turn the morning’s harbor haul into smoky charcoal-grilled platters.',
      tip: 'Confirm the total plate price before your fish hits the grill. Include local sardines, giant prawns, and squid in your mix.',
      badge: 'local',
      bestDishes: ['Coal-Grilled Sardines', 'Grilled Prawns', 'Squid Skewers'],
      pros: [
        'Catch-of-the-day seafood grilled right in front of you over charcoal',
        'Lively authentic harbor atmosphere with bread, salad, and lemon included',
        'Budget-friendly compared to sit-down harbor restaurants'
      ],
      cons: [
        'Cash only and requires agreeing on total price beforehand to avoid upselling',
        'Very busy at lunch with smoke from the charcoal grills and eager touts'
      ],
      knowBeforeYouGo: [
        'Point to each fish you want and agree on an all-in price (including bread, salad, and drinks) before cooking starts.',
        'Most stalls pack up around sunset (~19:00).'
      ],
      viewType: 'marina',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for peak harbor energy',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Entrée du Port d'Essaouira, Skala du Port, Essaouira 44000",
        lat: 31.5096,
        lng: -9.7745
      },
      googleRating: 4.1,
      googleReviewCount: 1500,
      tripadvisorRating: 4,
      tripadvisorReviewCount: 520,
      theforkRating: 4,
      theforkReviewCount: 50,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 1450,
      openTime: '11:00',
      closeTime: '19:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:00', closeTime: '19:30', isClosed: false },
        { day: 'Tuesday', openTime: '11:00', closeTime: '19:30', isClosed: false },
        { day: 'Wednesday', openTime: '11:00', closeTime: '19:30', isClosed: false },
        { day: 'Thursday', openTime: '11:00', closeTime: '19:30', isClosed: false },
        { day: 'Friday', openTime: '11:00', closeTime: '19:30', isClosed: false },
        { day: 'Saturday', openTime: '11:00', closeTime: '19:30', isClosed: false },
        { day: 'Sunday', openTime: '11:00', closeTime: '19:30', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily from ~11:00 until sunset/early evening.',
      googleMapsUrl: 'https://maps.google.com/?q=Port+Grills+Essaouira',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-11',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'family'],
      mealTypes: ['dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'romantic', 'lounge'],
      foodStyles: ['French-Moroccan', 'Mediterranean', 'Moroccan'],
      cuisineTags: ['international', 'moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'social-collector', 'foodie', 'luxury'],
      vibeTags: ['romantic', 'courtyard', 'live-music', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 26,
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
      seatingTypes: ['indoor', 'courtyard', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'dinner',
        'drinks',
        'fine-dining',
        'courtyard',
        'live-music',
        'wifi',
        'ac',
        'medina',
        'couple',
        'fine',
        'price-premium',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Caravane Café',
      neighborhood: 'Médina Ancienne',
      description: 'An extraordinary fusion of art gallery, cocktail lounge, and dining room set in a historic riad. Curated by artist Didier Spindler, offering live fire performers, Gnawa musicians, and French-Moroccan cuisine.',
      customStory: 'Created by painter Didier Spindler inside a richly decorated medina riad, Caravane Café turns dinner into an evening of theatre, art, and music.',
      tip: 'Book ahead for a courtyard table so you have a clear view of the roving musicians and evening fire entertainment.',
      badge: 'local-favorite',
      bestDishes: [
        'Caramelized Lamb Shank',
        'Garlic Honey Prawns',
        'Gratinated Crab Shell'
      ],
      pros: [
        'Memorable dinner-and-show atmosphere with Gnawa and acoustic performers',
        'Whimsical gallery salons and intimate candlelit courtyard',
        'Flavorful French-Moroccan dishes and well-made cocktails'
      ],
      cons: [
        'Premium pricing compared to standard medina spots',
        'Lively entertainment may feel energetic if seeking complete quiet'
      ],
      knowBeforeYouGo: [
        'Reserve in advance by phone or website, especially on weekends.',
        'Check hours if visiting on Mondays as off-season closures occasionally apply.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Evening around 20:00 for dinner and live entertainment',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '2 bis Rue Qadi Ayad, Médina, Essaouira 44000',
        lat: 31.5119,
        lng: -9.7697
      },
      googleRating: 4.5,
      googleReviewCount: 1100,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 620,
      theforkRating: 4.5,
      theforkReviewCount: 130,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 1050,
      openTime: '18:00',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '18:00', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '18:00', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '18:00', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '18:00', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '18:00', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '18:00', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '18:00', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Primarily evening dinner service; confirm Monday opening in low season.',
      googleMapsUrl: 'https://maps.google.com/?q=Caravane+Cafe+Essaouira',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212524783111',
      bookingUrl: 'http://www.caravane-cafe.com/',
      whatsappNumber: '',
      website: 'http://www.caravane-cafe.com/',
      instagram: 'https://www.instagram.com/caravane_cafe_art/',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-12',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'seniors', 'business-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'traditional', 'seafood'],
      foodStyles: ['Moroccan', 'Tagine & Couscous', 'Seafood'],
      cuisineTags: ['moroccan-traditional', 'seafood'],
      archetypeAffinity: ['history-weaver', 'quiet-mystic', 'luxury-curator', 'foodie', 'culture'],
      vibeTags: ['authentic', 'quiet', 'intimate', 'romantic'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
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
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'seafood',
        'fine-dining',
        'traditional',
        'wifi',
        'ac',
        'medina',
        'price-mid',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'La Licorne',
      neighborhood: 'Skala',
      description: 'An upscale, atmospheric traditional restaurant tucked under high stone arches on Rue Skala. Renowned for its royal couscous, savory fish pastillas, and quiet sophistication.',
      customStory: 'Set beneath tall Mogador stone vaults just off the Skala ramparts, La Licorne focuses on slow-simmered Moroccan heritage recipes served in calm surroundings.',
      tip: 'The lamb tagine with almonds and pears is slow-cooked for hours and pairs nicely with Moroccan red wine.',
      badge: 'splurge',
      bestDishes: [
        'Royal Couscous',
        'Fish Pastilla',
        'Lamb Tagine with Pears & Almonds'
      ],
      pros: [
        'Calm, refined stone-arch setting away from noisy tourist touts',
        'Traditional Moroccan classics cooked to a high standard',
        'Serves Moroccan wine alongside traditional tagines and pastilla'
      ],
      cons: [
        'Closed between lunch and dinner (14:30–19:00)',
        'No outdoor terrace or ocean view'
      ],
      knowBeforeYouGo: [
        'Operates split hours (12:00–14:30 and 19:00–22:30); call ahead on Sundays.',
        'Steps from the Skala de la Ville ramparts.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 or calm dinner around 19:30',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '26 Rue Skala, Médina, Essaouira 44000',
        lat: 31.5137,
        lng: -9.7725
      },
      googleRating: 4.7,
      googleReviewCount: 321,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 635,
      theforkRating: 4.4,
      theforkReviewCount: 75,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 310,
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
      seasonalHoursNote: 'Split service: 12:00–14:30 & 19:00–22:30; occasionally closed Sundays off-season.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Licorne+Essaouira',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212661747288',
      bookingUrl: 'http://www.restaurant-lalicorne-essaouira.com/',
      whatsappNumber: '',
      website: 'http://www.restaurant-lalicorne-essaouira.com/',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-13',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'couple', 'large-groups'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'drinks', 'flexible'],
      experienceTypes: ['rooftop', 'lounge', 'casual'],
      foodStyles: ['Mediterranean', 'Moroccan', 'Seafood', 'Tapas'],
      cuisineTags: ['international', 'moroccan-traditional', 'seafood'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'first-timer', 'relaxed'],
      vibeTags: ['rooftop', 'sunset-view', 'live-music', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 16,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: false,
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
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'late-night',
        'drinks',
        'cocktails',
        'rooftop',
        'terrace',
        'sunset-view',
        'live-music',
        'wifi',
        'medina',
        'friends',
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
      name: 'Taros',
      neighborhood: 'Médina Ancienne',
      description: 'A bustling, multi-level rooftop terrace overlooking Place Moulay Hassan and the harbor. Famous for sunset cocktails, live music nights, casual tapas, and sweeping views of the bay.',
      customStory: 'Named after Essaouira’s famous trade wind, Taros has long been the medina’s social landmark above Place Moulay Hassan for sundowners and late-night music.',
      tip: 'Come for sunset cocktails and music rather than fine dining—the panoramic terrace views over the port and Mogador Island are unmatched.',
      badge: 'local-favorite',
      bestDishes: [
        'Essaouira Fish Burger',
        'Fritto Misto (Fried Fish Mix)',
        'Classic Tagine'
      ],
      pros: [
        'Iconic panoramic views over Place Moulay Hassan, port, and ocean',
        'Lively bar scene open late with DJs and live bands',
        'Great spot for sunset drinks or casual shared plates'
      ],
      cons: [
        'Food quality is standard bar fare rather than gourmet',
        'Long stairs to the upper rooftop; wind and noise can be strong'
      ],
      knowBeforeYouGo: [
        'No reservation needed for casual drinks; arrive before 18:00 for sunset seats.',
        'Open daily until 01:00 (02:30 in peak summer).'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early evening around 18:30 for sunset drinks',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '2 Place Moulay Hassan, Médina, Essaouira 44000',
        lat: 31.5117,
        lng: -9.7724
      },
      googleRating: 3.9,
      googleReviewCount: 2200,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 1150,
      theforkRating: 3.9,
      theforkReviewCount: 180,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 2100,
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
      seasonalHoursNote: 'Stays open until 02:30 during summer months.',
      googleMapsUrl: 'https://maps.google.com/?q=Taros+Essaouira',
      reservationMethod: ['walk-in', 'phone', 'website'],
      reservationContact: '+212718338488',
      bookingUrl: 'https://taroslounge.com/',
      whatsappNumber: '',
      website: 'https://taroslounge.com/',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-14',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'bistro', 'romantic'],
      foodStyles: ['Italian', 'Pizza', 'Seafood', 'Mediterranean'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['sensory-seeker', 'social-collector', 'foodie', 'relaxed'],
      vibeTags: ['authentic', 'family-friendly', 'rooftop', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 12,
      isHalal: false,
      halalStatus: 'non-halal',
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
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'seafood',
        'rooftop',
        'terrace',
        'wifi',
        'ac',
        'medina',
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

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Trattoria Silvestro',
      neighborhood: 'Skala',
      description: 'A long-running, authentic Italian trattoria on Rue Laalouj near the Skala ramparts. Celebrated for wood-fired pizzas, fresh handmade pastas, seafood linguine, and house tiramisu.',
      customStory: 'Run by Italian chef-owners for over two decades, Silvestro is Essaouira’s trusted refuge when travelers crave crisp thin-crust pizza and al dente pasta.',
      tip: 'Ask about their fresh pasta specials and save room for the classic house tiramisu. Carry cash as cards are often not accepted.',
      badge: 'local-favorite',
      bestDishes: ['Seafood Linguine', 'Pizza Diavola', 'House Tiramisu'],
      pros: [
        'Authentic wood-fired pizzas and fresh homemade Italian pasta',
        'Cozy dining room plus a pleasant upstairs terrace',
        'Great change of pace from tagines at fair mid-range prices'
      ],
      cons: [
        'Closes mid-afternoon between 16:30 and 19:00',
        'Often cash-only; menu includes non-halal pork items'
      ],
      knowBeforeYouGo: [
        'Bring cash in Moroccan dirhams.',
        'Operates split hours: 12:00–16:30 and 19:00–23:00.'
      ],
      viewType: 'rooftop',
      languagesSpoken: ['Arabic', 'French', 'English', 'Italian'],
      bestTimeToVisit: 'Evening after 19:30 for wood-fired pizza',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '70 Rue Laalouj, Médina, Essaouira 44000',
        lat: 31.5131,
        lng: -9.7731
      },
      googleRating: 4.3,
      googleReviewCount: 561,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 602,
      theforkRating: 4.2,
      theforkReviewCount: 85,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 540,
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
      seasonalHoursNote: 'Split service daily: 12:00–16:30 and 19:00–23:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Trattoria+Silvestro+Essaouira',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212524473555',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-15',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'snack'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Burger', 'Grill & BBQ', 'Mediterranean', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'budget', 'nomad'],
      vibeTags: ['local-favorite', 'step-free', 'hole-in-wall', 'bustling'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 7.5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: ['monday'],
      seatingTypes: ['indoor', 'street-side'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'snack',
        'street-food',
        'wifi',
        'delivery',
        'parking',
        'wheelchair-accessible',
        'step-free',
        'budget',
        'price-budget',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Munchies',
      neighborhood: 'Borj',
      description: 'A popular modern fast-casual spot just outside the medina on Avenue Princesse Lalla Amina. Celebrated by locals and travelers alike for smash burgers, crispy chicken wraps, and loaded fries.',
      customStory: 'Located in the lively Borj district outside Bab Marrakech, Munchies brings proper gourmet smash burgers and late-night comfort food to Essaouira.',
      tip: 'Great for a quick, satisfying comfort meal or late-night delivery via Glovo. Closed on Mondays.',
      badge: 'local-favorite',
      bestDishes: [
        'Gourmet Smash Burger',
        'Crispy Chicken Wrap',
        'Truffle Fries'
      ],
      pros: [
        'Freshly smashed halal burgers and crispy chicken at budget prices',
        'Open until midnight Tue–Sun with delivery available',
        'Step-free ground-floor access and street parking outside the medina'
      ],
      cons: [
        'Closed every Monday',
        'Outside the historic medina (~10–15 min walk from Bab Marrakech)'
      ],
      knowBeforeYouGo: [
        'Located in Borj (Nouvelle Ville), not inside the Medina walls.',
        'Closed Mondays; open 12:30–00:00 Tuesday through Sunday.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Late evening after 20:00 for quick comfort food',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '18 Avenue Princesse Lalla Amina, Borj, Essaouira 44000',
        lat: 31.5059,
        lng: -9.7604
      },
      googleRating: 4.6,
      googleReviewCount: 380,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 110,
      theforkRating: 4.4,
      theforkReviewCount: 35,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 360,
      openTime: '12:30',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '', closeTime: '', isClosed: true },
        { day: 'Tuesday', openTime: '12:30', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:30', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '12:30', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '12:30', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '12:30', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '12:30', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Mondays; open Tue–Sun 12:30–00:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Munchies+Essaouira',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212621400579',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-16',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends', 'family'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'casual', 'traditional', 'rooftop'],
      foodStyles: ['Moroccan', 'Mediterranean', 'Cafe & Pastry', 'Healthy'],
      cuisineTags: ['moroccan-traditional', 'international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'history-weaver', 'sensory-seeker', 'budget', 'nomad'],
      vibeTags: ['authentic', 'rooftop', 'relaxed', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 8.5,
      isHalal: true,
      halalStatus: 'halal-certified',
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
      closedDays: ['sunday'],
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'afternoon-tea',
        'traditional',
        'cafes-tea',
        'cafe-pastry',
        'juice',
        'rooftop',
        'terrace',
        'wifi',
        'medina',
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

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Chaabi Chic',
      neighborhood: 'Mellah',
      description: 'A bright, charming café in the Mellah offering an artistic twist on traditional Moroccan comfort food. Focuses on fresh organic salads, flavorful tagines, couscous, and pressed fruit juices.',
      customStory: 'Set at the corner of Rue du Mellah and Place Taraa, Chaabi Chic pairs colorful Moroccan pop-design with home-cooked daily specialties and a sunny rooftop terrace.',
      tip: 'Head up to their sunny rooftop or grab a window seat to watch medina life roll by. Closed on Sundays.',
      badge: 'local-favorite',
      bestDishes: [
        'Vegetarian Tagine',
        'Chaabi Orange & Ginger Juice',
        'Chicken Pastilla'
      ],
      pros: [
        'Great value Moroccan classics, vegetarian options, and fresh juices',
        'Cheerful rooftop terrace tucked in the historic Mellah quarter',
        'Friendly staff and quick Wi-Fi for remote work or relaxed lunches'
      ],
      cons: [
        'Closed on Sundays',
        'Cash only and compact indoor dining area'
      ],
      knowBeforeYouGo: [
        'Closed Sundays; open Monday to Saturday 09:00–22:00.',
        'Carry cash in Moroccan dirhams.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 on the rooftop terrace',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '135 Rue du Mellah, Place Taraa, Médina, Essaouira 44000',
        lat: 31.5150,
        lng: -9.7681
      },
      googleRating: 4.5,
      googleReviewCount: 510,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 190,
      theforkRating: 4.3,
      theforkReviewCount: 45,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 490,
      openTime: '09:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '', closeTime: '', isClosed: true }
      ],
      seasonalHoursNote: 'Closed Sundays; open Mon–Sat 09:00–22:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Chaabi+Chic+Essaouira',
      reservationMethod: ['walk-in', 'phone', 'website'],
      reservationContact: '+212662293461',
      bookingUrl: 'https://chaabichic.ma/',
      whatsappNumber: '',
      website: 'https://chaabichic.ma/',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-17',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'casual', 'hidden-gem'],
      foodStyles: ['Vegetarian/Vegan', 'Moroccan', 'Mediterranean', 'Healthy'],
      cuisineTags: ['international', 'moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['quiet-mystic', 'modern-nomad', 'sensory-seeker', 'foodie', 'relaxed'],
      vibeTags: ['hidden-gem', 'quiet', 'tranquil', 'relaxed', 'authentic'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 9,
      isHalal: true,
      halalStatus: 'halal-certified',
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
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'vegan',
        'gluten-free',
        'dry',
        'lunch',
        'dinner',
        'cafes-tea',
        'cafe-pastry',
        'juice',
        'terrace',
        'wifi',
        'medina',
        'budget',
        'price-budget',
        'hidden-gem',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Le Corail Vegan Food',
      neighborhood: 'Médina Ancienne',
      description: 'The pioneer of purely plant-based and vegetarian dining in Essaouira. Offers creative vegan Moroccan tagines, cold-pressed organic juices, and wholesome gluten-free vegan desserts.',
      customStory: 'Tucked onto quiet Place Al Khaima inside the medina, Le Corail reimagines Moroccan staples using local olive oil, argan, and house-made nut cheeses.',
      tip: 'Try the signature vegan almond-cheese tagine and their gluten-free chocolate cake.',
      badge: 'hidden-gem',
      bestDishes: [
        'Vegan Cheese Tagine',
        'Organic Energy Juice',
        'Gluten-Free Chocolate Cake'
      ],
      pros: [
        '100% plant-based menu with reliable gluten-free choices',
        'Peaceful Place Al Khaima square terrace away from busy thoroughfares',
        'Warm owner-run hospitality and fresh smoothies'
      ],
      cons: [
        'Small kitchen so dishes take a little time during busy periods',
        'Cash only'
      ],
      knowBeforeYouGo: [
        'Ideal for vegans, vegetarians, and gluten-sensitive travelers.',
        'Carry Moroccan dirhams in cash.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for a calm square-side table',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Place Al Khaima, Médina, Essaouira 44000',
        lat: 31.5134,
        lng: -9.7696
      },
      googleRating: 4.7,
      googleReviewCount: 119,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 298,
      theforkRating: 4.7,
      theforkReviewCount: 40,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 115,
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
      seasonalHoursNote: 'Open daily; morning smoothies/breakfast sometimes available from 09:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Corail+Vegan+Food+Essaouira',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212608917508',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-18',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'friends', 'family'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['bistro', 'fine-dining', 'romantic', 'seafood'],
      foodStyles: ['Seafood', 'French-Moroccan', 'Moroccan'],
      cuisineTags: ['seafood', 'international', 'moroccan-traditional'],
      archetypeAffinity: ['sensory-seeker', 'luxury-curator', 'foodie', 'culture'],
      vibeTags: ['intimate', 'romantic', 'authentic', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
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
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: ['tuesday'],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'seafood',
        'fine-dining',
        'wifi',
        'ac',
        'medina',
        'couple',
        'fine',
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
      name: 'The Loft',
      neighborhood: 'Médina Ancienne',
      description: 'A modern, stylishly intimate restaurant on Rue Hajjali featuring warm timber-paneled walls and eclectic vintage details. Specializes in refined French-Moroccan seafood and slow-cooked meats.',
      customStory: 'Distinct from Mega Loft nearby, The Loft is a cozy wood-lined medina bistro prized for thoughtful plating, saffron seafood sauces, and attentive owner-run service.',
      tip: 'An intimate room, so booking ahead is advised—closed on Tuesdays. Do not miss the saffron seafood filet or warm apple tarte tatin.',
      badge: 'local-favorite',
      bestDishes: [
        'Saffron Seafood Filet',
        'Gourmet Lamb Shoulder',
        'Warm Apple Tarte Tatin'
      ],
      pros: [
        'Intimate, stylish vintage-bistro interior with warm acoustics',
        'Refined French-Moroccan coastal dishes without fine-dining markups',
        'Dry (alcohol-free) fine-bistro option popular with foodies'
      ],
      cons: [
        'Closed on Tuesdays and between lunch and dinner',
        'Limited seating capacity—walk-ins may wait at dinner'
      ],
      knowBeforeYouGo: [
        'Do not confuse The Loft (5 Rue Hajjali) with Mega Loft (35 Av. de l’Istiqlal).',
        'Closed Tuesdays; split lunch/dinner service.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Dinner around 19:30 for an intimate bistro evening',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '5 Rue Hajjali, Médina, Essaouira 44000',
        lat: 31.5124,
        lng: -9.7721
      },
      googleRating: 4.4,
      googleReviewCount: 850,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 380,
      theforkRating: 4.3,
      theforkReviewCount: 70,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 810,
      openTime: '12:00',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '', closeTime: '', isClosed: true },
        { day: 'Wednesday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Tuesdays; typically operates split hours (12:00–16:00 & 18:30–22:30).',
      googleMapsUrl: 'https://maps.google.com/?q=The+Loft+Essaouira',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212524784462',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-19',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'solo'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'romantic', 'hidden-gem', 'bistro'],
      foodStyles: ['French-Moroccan', 'Moroccan', 'Mediterranean'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['quiet-mystic', 'history-weaver', 'sensory-seeker', 'foodie'],
      vibeTags: ['hidden-gem', 'romantic', 'intimate', 'quiet', 'authentic'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 16,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: true,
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
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'fine-dining',
        'medina',
        'couple',
        'wheelchair-accessible',
        'step-free',
        'fine',
        'price-mid',
        'hidden-gem',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'La Clé de Voûte',
      neighborhood: 'Skala',
      description: 'A stunningly cozy hidden gem with exposed stone arches along Rue Laalouj near the Skala ramparts. Offers creative French-Moroccan fusion dishes, fresh catch, Moroccan wines, and warm hospitality.',
      customStory: 'Named for its keystone stone vaulting, La Clé de Voûte blends a quiet candlelit dining room with Moroccan culinary warmth just steps from the sea wall.',
      tip: 'Order the grilled John Dory and save space for their signature warm chocolate fondant—widely praised as one of the best in Essaouira.',
      badge: 'hidden-gem',
      bestDishes: [
        'Grilled John Dory',
        'Slow-Cooked Plum Lamb',
        'Signature Chocolate Fondant'
      ],
      pros: [
        'Romantic exposed-stone vaulted room with calm, unhurried pacing',
        'Exceptional desserts—especially the warm chocolate fondant',
        'Ground-floor step-free entry on Rue Laalouj'
      ],
      cons: [
        'Cash-only payment policy',
        'No Wi-Fi or outdoor terrace'
      ],
      knowBeforeYouGo: [
        'Carry Moroccan dirhams in cash.',
        'Reserve ahead for dinner tables during peak season.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Evening around 19:30 for a quiet romantic dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '76 Rue Laalouj, Médina, Essaouira 44000',
        lat: 31.5129,
        lng: -9.7733
      },
      googleRating: 4.7,
      googleReviewCount: 892,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 1221,
      theforkRating: 4.6,
      theforkReviewCount: 120,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 890,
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
      seasonalHoursNote: 'Open daily 12:00–00:00.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Cle+de+Voute+Essaouira',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212661613188',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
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
    id: 'e-essaouira-20',
    city: 'essaouira',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'couple', 'family'],
      mealTypes: ['breakfast', 'lunch', 'brunch', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'casual', 'beach-club'],
      foodStyles: ['Cafe & Pastry', 'Vegetarian/Vegan', 'Mediterranean', 'Healthy'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'relaxed', 'adventure', 'nomad'],
      vibeTags: ['relaxed', 'step-free', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: false,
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
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'brunch',
        'lunch',
        'afternoon-tea',
        'cafes-tea',
        'cafe-pastry',
        'juice',
        'terrace',
        'wifi',
        'beach',
        'delivery',
        'parking',
        'wheelchair-accessible',
        'step-free',
        'budget',
        'price-budget',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'wrong-city'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'One Love Cafe',
      neighborhood: 'Dunes',
      description: 'A colorful surf-inspired café with a relaxed vibe near the beach, offering acai bowls, vegan breakfast selections, and fruit smoothies. (Flagged: unverified in Essaouira—known listing belongs to Casablanca.)',
      customStory: '',
      tip: 'Verify opening status before visiting; no confirmed Essaouira location found in local directories.',
      badge: 'local-favorite',
      bestDishes: [
        'Acai Berry Bowl',
        'Surfers Vegan Breakfast',
        'Avocado Shake'
      ],
      pros: [],
      cons: [
        'Location could not be verified in Essaouira (temporarily hidden pending replacement or removal)'
      ],
      knowBeforeYouGo: [
        'Currently hidden on UI because the venue could not be confirmed in Essaouira.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early morning for breakfast',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Unverified in Essaouira (Casablanca listing mismatch)',
        lat: 0,
        lng: 0
      },
      googleRating: 4.5,
      googleReviewCount: 310,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 180,
      theforkRating: 4.4,
      theforkReviewCount: 30,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 290,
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
      seasonalHoursNote: 'Unverified in Essaouira; temporarily hidden.',
      googleMapsUrl: 'https://maps.google.com/?q=One+Love+Cafe+Essaouira',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-11',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  }
];
