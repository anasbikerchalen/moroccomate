/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: FES
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 * =========================================================================
 */

import type { EatListing } from '../types';

export const fesEat: EatListing[] = [
  {
    id: 'e-fes-1',
    city: 'fes',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'seniors'],
      mealTypes: ['dinner'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic'],
      foodStyles: ['Moroccan', 'Mediterranean', 'French-Moroccan'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'history-weaver', 'foodie', 'luxury'],
      vibeTags: ['authentic', 'romantic', 'intimate', 'quiet', 'courtyard', 'live-music'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 35,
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
      ramadanFriendly: 'serves-lunch',
      closedDays: ['monday'],
      seatingTypes: ['indoor', 'courtyard', 'garden', 'terrace'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'dinner',
        'fine-dining',
        'traditional',
        'courtyard',
        'live-music',
        'wifi',
        'ac',
        'medina',
        'couple',
        'fine',
        'price-premium',
        'authentic'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Dar Roumana',
      neighborhood: 'Fès El Bali',
      description: 'Gourmet Moroccan-Mediterranean fusion dining in a breathtakingly restored riad courtyard led by Chef Younes Idriss.',
      customStory: 'Set inside a luminous 20th-century courtyard house in the Zkak Roumane quarter, Dar Roumana pairs seasonal souk finds with refined Franco-Moroccan technique under lemon and pomegranate trees.',
      tip: 'Reserve several weeks in advance since there are very few courtyard tables, and note the restaurant is closed to outside guests on Mondays.',
      badge: 'splurge',
      bestDishes: [
        'Rabbit with Potato Puree',
        'Almond Lemon Cake with Lemon Sorbet',
        'Roasted Beetroot Salad'
      ],
      pros: [
        'Inventive seasonal set menu crafted from daily medina market produce',
        'Intimate lantern-lit courtyard and panoramic terrace ambiance',
        'Complimentary porter escort available from the nearest medina gate'
      ],
      cons: [
        'Closed on Mondays to non-resident diners',
        'Requires reservations well in advance with a 12-hour cancellation policy'
      ],
      knowBeforeYouGo: [
        'Dinner-only service for non-residents (last seating around 21:30).',
        'Fixed-price 2- or 3-course menu plus 10% service/tax; alcohol is served.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early evening around 19:00 for pre-dinner drinks on the terrace',
      averageWaitMinutes: 0,
      exactAddressAndCoordinates: {
        address: '30 Derb El Amer, Zkak Roumane, Fès El Bali, Fès 30110',
        lat: 34.0641,
        lng: -4.9784
      },
      googleRating: 4.6,
      googleReviewCount: 554,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 390,
      theforkRating: 4.5,
      theforkReviewCount: 80,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 520,
      openTime: '19:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '19:00', closeTime: '23:00', isClosed: true },
        { day: 'Tuesday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '19:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '19:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Mondays to outside diners; occasional seasonal summer breaks.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+Roumana+Fes',
      reservationMethod: ['phone', 'whatsapp', 'website', 'email'],
      reservationContact: '+212535741637',
      bookingUrl: 'https://darroumana.com',
      whatsappNumber: '+212535741637',
      website: 'https://darroumana.com',
      instagram: 'https://instagram.com/darroumana',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: false,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Transparent Set Menu',
        tagColor: 'money',
        tone: 'good',
        description: 'Clear fixed-price 2- and 3-course menu (~330–440 MAD + 10% tax) published in advance; credit cards and cash accepted with no surprise charges.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Chef-Led Hygiene',
        tagColor: 'water',
        tone: 'good',
        description: 'European-standard kitchen led by professional executive chefs using filtered water, fresh seasonal produce, and clean preparation.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Fassi Gourmet Fusion',
        tagColor: 'food',
        tone: 'good',
        description: 'Inventive blend of heritage Fes gastronomy and contemporary French techniques; licensed Moroccan wine list available.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Riad Sanctuary',
        tagColor: 'safety',
        tone: 'good',
        description: 'Intimate restored courtyard in Fès El Bali with AC salons; riad staff can meet you at the nearest medina gate to guide you through alleys.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Book Weeks Ahead',
        tagColor: 'safety',
        tone: 'good',
        description: 'Dinner-only service (closed Mondays) with limited courtyard tables; booking in advance is essential and a 12-hour cancellation window applies.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-2',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['hidden-gem', 'casual', 'traditional'],
      foodStyles: ['Moroccan', 'Mediterranean', 'Healthy', 'Vegetarian/Vegan'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['sensory-seeker', 'quiet-mystic', 'history-weaver', 'foodie', 'relaxed'],
      vibeTags: ['authentic', 'hidden-gem', 'tranquil', 'relaxed', 'courtyard', 'shaded', 'live-music'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 18,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['garden', 'terrace', 'courtyard', 'indoor'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'vegan',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'terrace',
        'courtyard',
        'live-music',
        'wifi',
        'medina',
        'family-friendly',
        'price-mid',
        'hidden-gem',
        'authentic'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'The Ruined Garden',
      neighborhood: 'Fès El Bali',
      description: 'Relaxed al fresco dining nestled among romantic crumbling ruins and lush green botanical pathways in the medina.',
      customStory: 'Carved from the atmospheric remains of a 19th-century courtyard house in the Siaj quarter, The Ruined Garden serves slow-cooked medina classics and garden-herb plates under shaded greenery.',
      tip: 'Order the slow-cooked Lamb Mechoui at least 24 hours prior to your visit, and call ahead if you want an escort from Batha or Talaa Seghira.',
      badge: 'hidden-gem',
      bestDishes: [
        'Slow-cooked Lamb Mechoui',
        'Fassi Fried Sardines',
        'Vegetarian Mezze Platter'
      ],
      pros: [
        'Lush, shaded botanical ruins unlike anywhere else in Fès El Bali',
        'Strong vegetarian, vegan, and gluten-free menu options',
        'Free medina escort service offered when calling ahead'
      ],
      cons: [
        'Higher pricing than typical nearby medina cafés',
        'Mostly outdoor seating with no central AC (cozy fireplace salon when raining)'
      ],
      knowBeforeYouGo: [
        'Open daily 13:00–21:30; alcohol-free venue.',
        '24-hour advance pre-order is required for the Lamb Mechoui.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Late lunch around 13:30 under the shaded garden canopy',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '15 Derb Idrissy, Sidi Ahmed Chaoui, Siaj, Fès El Bali, Fès 30110',
        lat: 34.06208,
        lng: -4.97754
      },
      googleRating: 4.3,
      googleReviewCount: 2526,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 1850,
      theforkRating: 4.2,
      theforkReviewCount: 581,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 2400,
      openTime: '13:00',
      closeTime: '21:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '13:00', closeTime: '21:30', isClosed: false },
        { day: 'Tuesday', openTime: '13:00', closeTime: '21:30', isClosed: false },
        { day: 'Wednesday', openTime: '13:00', closeTime: '21:30', isClosed: false },
        { day: 'Thursday', openTime: '13:00', closeTime: '21:30', isClosed: false },
        { day: 'Friday', openTime: '13:00', closeTime: '21:30', isClosed: false },
        { day: 'Saturday', openTime: '13:00', closeTime: '21:30', isClosed: false },
        { day: 'Sunday', openTime: '13:00', closeTime: '21:30', isClosed: false }
      ],
      seasonalHoursNote: 'Indoor log-fire salon seating is reserved in priority during wet or cold weather.',
      googleMapsUrl: 'https://maps.google.com/?q=The+Ruined+Garden+Fes',
      reservationMethod: ['phone', 'email', 'website', 'walk-in'],
      reservationContact: '+212649191410',
      bookingUrl: 'https://ruinedgarden.com',
      whatsappNumber: '+212649191410',
      website: 'https://ruinedgarden.com',
      instagram: 'https://instagram.com/riadandgarden',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'rg-starters',
            title: 'Soups, Salads & Starters',
            titleEn: 'Soups, Salads & Small Plates',
            description: 'Seasonal garden menu changes daily (typical spend 100–200 MAD per person). Check ruinedgarden.com for today’s specials.',
            items: [
              { id: 'rg-harira', name: 'Traditional Harira Soup', nameEn: 'Harira Soup', description: 'Hearty tomato, lentil, and chickpea Moroccan soup.', price: 50, dietary: ['halal', 'vegan', 'dairy-free'], portionNotes: 'Indicative price (40–80 MAD)' },
              { id: 'rg-moroccan-salads', name: 'Moroccan Salads & Zaalouk', nameEn: 'Seasonal Salad Selection', description: 'Fresh herb salads, cooked eggplant zaalouk, and market dips.', price: 65, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'], portionNotes: 'Indicative price (40–80 MAD)' },
              { id: 'rg-briouates', name: 'Crispy Briouates', nameEn: 'Assorted Moroccan Briouates', description: 'Golden folded pastry triangles with seasonal fillings.', price: 70, dietary: ['halal'], portionNotes: 'Indicative price (40–80 MAD)' }
            ]
          },
          {
            id: 'rg-mains',
            title: 'Tagines, Couscous & Slow-Cooked Specials',
            titleEn: 'Tagines & Garden Mains',
            description: 'Advance booking advised for 7-hour slow-cooked lamb mechoui.',
            items: [
              { id: 'rg-kefta-tagine', name: 'Kefta Tagine', nameEn: 'Spiced Kefta Tagine', description: 'Minced beef meatballs simmered in spiced tomato sauce.', price: 110, dietary: ['halal', 'gluten-free', 'dairy-free'], portionNotes: 'Indicative price (90–160 MAD)' },
              { id: 'rg-lamb-prune-tagine', name: 'Lamb Tagine with Prunes & Apricots', nameEn: 'Lamb, Prune & Apricot Tagine', description: 'Tender slow-cooked lamb with sweet dried fruits and spices.', price: 140, isSignature: true, dietary: ['halal', 'gluten-free', 'dairy-free'], portionNotes: 'Indicative price (90–160 MAD)' },
              { id: 'rg-couscous', name: 'Chicken or Vegetable Couscous', nameEn: 'House Couscous', description: 'Steamed semolina topped with seasonal market vegetables.', price: 120, dietary: ['halal'], portionNotes: 'Indicative price (90–160 MAD)' }
            ]
          },
          {
            id: 'rg-drinks-desserts',
            title: 'Drinks & Desserts',
            titleEn: 'Garden Drinks & Desserts',
            description: 'Signature lemonades, orange-blossom milk, and homemade cakes.',
            items: [
              { id: 'rg-lemonade', name: 'Fresh Lemonade / Orange Blossom Milk', nameEn: 'House Refreshers', description: 'Signature chilled garden drinks.', price: 35, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'], portionNotes: 'Indicative price (30–60 MAD)' },
              { id: 'rg-house-dessert', name: 'Homemade Cake / Mousse', nameEn: 'Daily House Dessert', description: 'Rotating homemade cakes and light mousses.', price: 50, dietary: ['halal', 'vegetarian'], portionNotes: 'Indicative price (30–60 MAD)' }
            ]
          }
        ]
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Tourist-Level Medina Pricing',
        tagColor: 'money',
        tone: 'caution',
        description: 'Clearly printed menu with Visa/Mastercard and cash accepted, though mains (~150+ MAD) cost noticeably more than casual medina spots.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Market & Garden Prep',
        tagColor: 'water',
        tone: 'good',
        description: 'Ingredients sourced daily with herbs from the courtyard garden; fresh juices, bottled water, and clean prep standards.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Modern Medina Kitchen',
        tagColor: 'food',
        tone: 'good',
        description: 'British-Moroccan kitchen serving slow-cooked Mechoui (24h pre-order) alongside vegan and gluten-free Moroccan plates; completely dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Shaded Ruins, Alley Walk',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Tranquil shaded garden with sun hats provided, though no central AC; tucked in medina lanes 5 minutes from Batha (escort available).',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Unhurried Garden Pace',
        tagColor: 'safety',
        tone: 'good',
        description: 'Relaxed service from 13:00 to 21:30; reserve ahead in rainy weather when indoor fireplace seating is limited.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-3',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'rooftop', 'casual'],
      foodStyles: ['Moroccan', 'International', 'Cafe & Pastry', 'Burger'],
      cuisineTags: ['moroccan-traditional', 'international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'first-timer', 'culture', 'nomad', 'foodie'],
      vibeTags: ['rooftop', 'sunset-view', 'bustling', 'local-favorite', 'live-music', 'courtyard'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 12,
      isHalal: true,
      halalStatus: 'halal-certified',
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'rooftop', 'terrace', 'courtyard'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'afternoon-tea',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'tea',
        'rooftop',
        'terrace',
        'sunset-view',
        'live-music',
        'wifi',
        'ac',
        'medina',
        'family-friendly',
        'price-budget',
        'local-favorite'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Café Clock',
      seoTitle: 'Café Clock Fes: Menu, Prices & Reviews',
      neighborhood: 'Fès El Bali',
      description: 'An eclectic, alcohol-free cross-cultural café founded by Mike Richardson (2006/2007) in Fès El Bali. Famous for its Camel Burger (110 MAD), Berber eggs, vegan bowls, storytelling nights, Sunday sunset concerts, and medina rooftop views.',
      customStory: 'Housed in a 250-year-old townhouse at 7 Derb El Magana off Talaa Kebira—named after the historic 14th-century water clock facing Bou Inania Madrasa—Café Clock bridges Moroccan arts, live music, and approachable café comfort. Visitors can also book their hands-on Traditional Moroccan Cooking Class at Cafe Clock (/things/fes/traditional-moroccan-cooking-class-at-cafe-clock) directly in Fes El Bali.',
      tip: 'Typical spend is ~100–150 MAD/person (Camel Burger 110 MAD, spiced coffee 20 MAD, spiced cappuccino 25 MAD, zaalouk 40 MAD). Not a camel fan? Try Berber eggs brunch, lamb burger, quinoa/falafel bowls, or the Medina fig smoothie. Check the board for Sunday sunset concerts (Houariyat / Gnawa), calligraphy, oud, and henna workshops.',
      badge: 'local-favorite',
      bestDishes: ['Camel Burger (110 MAD)', 'Spiced Coffee (20 MAD) / Cappuccino (25 MAD)', 'Zaalouk (40 MAD)', 'Berber Eggs & Vegan Falafel Bowls', 'Medina Fig Smoothie'],
      pros: [
        'Panoramic multi-level rooftop terrace overlooking the medina and Mount Zalagh',
        'Open daily 09:00–23:00 (alcohol-free) with strong Wi-Fi and English-speaking staff',
        'Rich cultural programming: Sunday sunset concerts (Houariyat/Gnawa), storytelling, calligraphy, oud, henna & 4-hr cooking classes'
      ],
      cons: [
        'Divided food reviews (4.4/5 on Google across ~4,188 reviews): diners split between praising the spiced Camel Burger vs. finding it dry/overcooked in a basic bun',
        'Occasional slow service on the upper terrace during peak hours',
        'Multiple steep, narrow traditional flights of stairs to reach the rooftop'
      ],
      knowBeforeYouGo: [
        'Alcohol-free café (~100–150 MAD/person): Camel Burger 110 MAD, zaalouk 40 MAD, spiced coffee 20 MAD, spiced cappuccino 25 MAD.',
        'Accessibility note: steep, narrow traditional medina stairs lead to the upper terrace (no elevator).',
        'Walk-ins welcome; reserve ahead for large groups or the Traditional Moroccan Cooking Class at Cafe Clock (/things/fes/traditional-moroccan-cooking-class-at-cafe-clock).'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early evening around 18:30 for sunset views and Sunday cultural concerts',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '7 Derb El Magana, Rue Talaa Kebira, Fès El Bali, Fès 30000',
        lat: 34.0623,
        lng: -4.9831
      },
      googleRating: 4.4,
      googleReviewCount: 4188,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 1820,
      theforkRating: 4.3,
      theforkReviewCount: 210,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 1950,
      openTime: '09:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Offers special Ftour options during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Clock+Fes',
      reservationMethod: ['walk-in', 'phone', 'email'],
      reservationContact: '+212535637855',
      bookingUrl: 'https://cafeclock.com',
      whatsappNumber: '',
      website: 'https://cafeclock.com',
      instagram: 'https://instagram.com/cafeclock',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Fixed Budget-Friendly Menu',
        tagColor: 'money',
        tone: 'good',
        description: 'Clear printed menu with transparent prices (~70–140 MAD per meal) and zero hidden surcharges.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Reliable Tourist-Standard Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Long-running cultural café popular with expats and travelers; reliable food handling and clean juice/smoothie preparation.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Cross-Cultural Cafe Fusion',
        tagColor: 'food',
        tone: 'good',
        description: 'Blends Moroccan dishes with international café staples like its signature spiced Camel Burger; completely halal and alcohol-free.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Lively Rooftop, Steep Stairs',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Three-story historic townhouse with airy rooftop views and Wi-Fi, though narrow stairs and lively concert/storytelling nights keep energy high.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Busy Peak Meal Windows',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Walk-in friendly all day (09:00–23:00), though stair service to upper terraces can slow down during peak lunch and sunset hours.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-4',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'business-friendly'],
      mealTypes: ['dinner'],
      experienceTypes: ['fine-dining', 'lounge', 'romantic'],
      foodStyles: ['French-Moroccan', 'Moroccan', 'Seafood', 'Fusion'],
      cuisineTags: ['international', 'moroccan-traditional', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'foodie', 'luxury'],
      vibeTags: ['intimate', 'quiet', 'romantic', 'courtyard'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 65,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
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
      ramadanFriendly: 'serves-lunch',
      closedDays: ['monday'],
      seatingTypes: ['indoor', 'courtyard'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'seafood',
        'alcohol',
        'dinner',
        'fine-dining',
        'courtyard',
        'wifi',
        'ac',
        'medina',
        'couple',
        'fine',
        'price-premium'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'NUR',
      neighborhood: 'Fès El Bali',
      description: 'Avant-garde fine tasting menu by celebrity Chef Najat Kaanache highlighting innovative Moroccan culinary artistry.',
      customStory: 'Created by Chef Najat Kaanache—whose résumé includes El Bulli, Noma, and The French Laundry—NUR turns each morning’s Fès souk harvest into an improvised ~10-course tasting journey.',
      tip: 'Book well ahead via Tock and go without expectations of an à la carte menu; every course changes daily based on the souk.',
      badge: 'splurge',
      bestDishes: [
        'Fried Octopus with Zaalouk',
        'Seaweed Tacos',
        'Moroccan Halba Cake'
      ],
      pros: [
        'One of Africa’s most celebrated avant-garde Moroccan tasting menus',
        'Artful plating showcasing Middle Atlas and Fès market ingredients',
        'Intimate single-sitting experience with personalized hospitality'
      ],
      cons: [
        'Highest price point in Fès with pre-paid Tock reservations',
        'Closed Mondays and observes periodic seasonal kitchen closures'
      ],
      knowBeforeYouGo: [
        'Pre-paid booking via Tock is required; plan ~2.5 hours for the tasting menu.',
        'No à la carte menu—communicate vegetarian or dietary restrictions at booking.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Evening dinner sitting at 19:00',
      averageWaitMinutes: 0,
      exactAddressAndCoordinates: {
        address: '7 Zkak Rouah, Fès El Bali, Fès 30110',
        lat: 34.0635,
        lng: -4.9793
      },
      googleRating: 4.6,
      googleReviewCount: 220,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 180,
      theforkRating: 4.6,
      theforkReviewCount: 45,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 210,
      openTime: '18:30',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '18:30', closeTime: '22:30', isClosed: true },
        { day: 'Tuesday', openTime: '18:30', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '18:30', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '18:30', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '18:30', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '18:30', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '18:30', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Mondays; check official channels before visiting as the kitchen occasionally closes seasonally.',
      googleMapsUrl: 'https://maps.google.com/?q=Nur+Restaurant+Fes',
      reservationMethod: ['online', 'phone', 'website'],
      reservationContact: '+212694277849',
      bookingUrl: 'https://nurfez.com',
      whatsappNumber: '',
      website: 'https://nurfez.com',
      instagram: 'https://instagram.com/nur_restaurant',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Pre-Paid Tasting Menu',
        tagColor: 'money',
        tone: 'caution',
        description: 'Most expensive table in Fès (~800+ MAD pre-paid tasting menu via Tock, excluding wine pairings); confirm total before finalizing.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Haute-Cuisine Kitchen Standards',
        tagColor: 'water',
        tone: 'good',
        description: 'Avant-garde fine-dining kitchen sourcing fresh daily produce from Fès markets with strict international hygiene.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Daily Improvised Tasting',
        tagColor: 'food',
        tone: 'good',
        description: 'Chef Najat Kaanache’s ~10-course New Moroccan tasting menu; no à la carte—flag allergies or pescatarian/vegetarian needs at booking.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Minimalist Medina Riad',
        tagColor: 'safety',
        tone: 'good',
        description: 'Chic monochrome medina space with AC; arrange a riad guide or staff escort when walking through medina alleys at night.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: '2.5-Hour Sitting, Closed Mon',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Single evening sitting lasting ~2.5 hours; closed Mondays and seasonal breaks—always reconfirm Tock availability.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-5',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'business-friendly', 'seniors', 'family'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'rooftop', 'traditional', 'romantic'],
      foodStyles: ['Moroccan', 'Mediterranean', 'French-Moroccan'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'sensory-seeker', 'luxury', 'foodie'],
      vibeTags: ['authentic', 'rooftop', 'sunset-view', 'romantic', 'live-music'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 40,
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'rooftop'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'fine-dining',
        'traditional',
        'rooftop',
        'terrace',
        'sunset-view',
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

    // ── 3. UI ──
    ui: {
      name: "L'Amandier",
      neighborhood: 'Fès El Bali',
      description: 'Royal dining perched on the rooftop of Palais Faraj, delivering imperial Fassi recipes and panoramic medina views.',
      customStory: 'Perched along the southern ramparts at Bab Ziat, L’Amandier showcases centuries-old Fassi gastronomy—woven from Arab, Berber, Jewish, and Andalusian traditions—above one of the finest terrace vistas in Fès.',
      tip: 'Request a balcony-edge table just before sunset to watch the medina light up, and stop by the adjacent Golden Bar for a pre-dinner cocktail.',
      badge: 'splurge',
      bestDishes: [
        'Fassi Pigeon Pastilla',
        'Royal Lamb Tagine',
        'Trio of Moroccan Salads'
      ],
      pros: [
        'Sweepingly unobstructed views across the entire Fès El Bali medina',
        'Direct car and taxi access at Bab Ziat with valet/parking—no medina maze',
        'Curated selection of Meknes and international wines alongside heritage dishes'
      ],
      cons: [
        'Luxury hotel pricing is much higher than local medina restaurants',
        'Terrace tables book out quickly around sunset in spring and autumn'
      ],
      knowBeforeYouGo: [
        'Non-stop lunch and dinner service from 12:30 to 23:00; serves alcohol.',
        'Accessible directly by taxi at Bab Ziat.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early evening around 18:30 for sunset views over Fès El Bali',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Palais Faraj, 16-18 Derb Bensouda, Bab Ziat, Fès El Bali, Fès 30000',
        lat: 34.0578,
        lng: -4.9767
      },
      googleRating: 4.7,
      googleReviewCount: 1237,
      tripadvisorRating: 4.9,
      tripadvisorReviewCount: 499,
      theforkRating: 4.7,
      theforkReviewCount: 190,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 1180,
      openTime: '12:30',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:30', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Outdoor rooftop terrace seating is expanded in warm months; Salon Cheminée used in winter.',
      googleMapsUrl: 'https://maps.google.com/?q=L%27Amandier+Palais+Faraj+Fes',
      reservationMethod: ['phone', 'website', 'email', 'online'],
      reservationContact: '+212535635356',
      bookingUrl: 'https://palaisfaraj.com/restaurant-lamandier',
      whatsappNumber: '',
      website: 'https://palaisfaraj.com/restaurant-lamandier',
      instagram: 'https://instagram.com/palaisfarajsuitesetspa',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Transparent 5-Star Hotel Menu',
        tagColor: 'money',
        tone: 'good',
        description: 'Clearly printed luxury hotel pricing (starters ~160–280 MAD, mains ~240–480 MAD); cards and cash accepted with itemized billing.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Five-Star Palace Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Palais Faraj Suites & Spa kitchen operates under strict five-star hygiene and cold-chain standards.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Imperial Fassi Heritage',
        tagColor: 'food',
        tone: 'good',
        description: 'Centuries-old Fassi recipes alongside refined Mediterranean plates and a curated Moroccan wine list.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Car Access & Panoramic Terrace',
        tagColor: 'safety',
        tone: 'good',
        description: 'Direct car/taxi drop-off and parking at Bab Ziat—no medina alley maze; panoramic terrace and AC salons.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Reserve Sunset Tables Early',
        tagColor: 'safety',
        tone: 'good',
        description: 'Polished all-day service (12:30–23:00); advance reservation is advised to secure a balcony-edge sunset table.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-6',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'seniors'],
      mealTypes: ['lunch', 'dinner', 'brunch'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic'],
      foodStyles: ['Moroccan', 'Healthy', 'French-Moroccan'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'quiet-mystic', 'history-weaver', 'luxury', 'relaxed'],
      vibeTags: ['authentic', 'quiet', 'tranquil', 'courtyard', 'shaded', 'live-music'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 35,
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
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'garden', 'courtyard', 'terrace'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'brunch',
        'lunch',
        'dinner',
        'fine-dining',
        'traditional',
        'courtyard',
        'live-music',
        'wifi',
        'ac',
        'medina',
        'couple',
        'fine',
        'price-premium',
        'authentic'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Eden at Palais Amani',
      neighborhood: 'Fès El Bali',
      description: 'Tranquil botanical garden restaurant inside a majestic palace, specializing in refined, market-to-table Fassi delicacies.',
      customStory: 'Set around a fragrant Andalusian citrus garden and central fountain in the Hay Blida quarter, Eden brings contemporary polish to traditional Fès cooking sourced from local markets.',
      tip: 'Combine your lunch or dinner with a rooftop culinary session at their Fez Cooking School or a drink at their sunset rooftop bar.',
      badge: 'splurge',
      bestDishes: [
        'Chicken Tagine with Preserved Lemons',
        'Slow-Roasted Lamb Shoulder',
        'Seasonal Citrus Sorbet'
      ],
      pros: [
        'Peaceful citrus-tree garden sanctuary with central fountain and Art Deco salon',
        'Licensed bar offering Moroccan wines and cocktails',
        'Highly accommodating of vegetarian and special dietary requests'
      ],
      cons: [
        'Tasting and palace-riad pricing is on the higher end for Fès',
        'Car drop-off stops a short walk away through pedestrian medina lanes'
      ],
      knowBeforeYouGo: [
        'Reserve ahead for evening dining in the garden or salon.',
        'Ask the concierge where to meet a porter if arriving by taxi.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 in the citrus garden or quiet evening dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '12 Derb El Miter, Oued Zhoune, Hay Blida, Fès El Bali, Fès 30000',
        lat: 34.0666,
        lng: -4.9714
      },
      googleRating: 4.6,
      googleReviewCount: 420,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 310,
      theforkRating: 4.5,
      theforkReviewCount: 95,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 390,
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
      seasonalHoursNote: 'Compulsory gala dinners apply on Dec 24 & Dec 31 for resident guests.',
      googleMapsUrl: 'https://maps.google.com/?q=Palais+Amani+Fes',
      reservationMethod: ['phone', 'whatsapp', 'website', 'email'],
      reservationContact: '+212535633209',
      bookingUrl: 'https://palaisamani.com/eat',
      whatsappNumber: '+212535633209',
      website: 'https://palaisamani.com/eat',
      instagram: 'https://instagram.com/palaisamani',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Upscale Palace Riad Pricing',
        tagColor: 'money',
        tone: 'caution',
        description: 'Luxury palace pricing with tasting menus and wine pairings up to €150/pp; credit cards accepted and prices clearly stated beforehand.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: '5-Star Hotel Hygiene',
        tagColor: 'water',
        tone: 'good',
        description: 'Boutique luxury riad kitchen utilizing daily market produce, fresh garden citrus/herbs, and strict food-safety standards.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Contemporary Fassi Cuisine',
        tagColor: 'food',
        tone: 'good',
        description: 'Refined market-to-table Moroccan classics alongside seasonal international touches; licensed bar with Moroccan & French wines.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Citrus Garden & AC Salon',
        tagColor: 'safety',
        tone: 'good',
        description: 'Serene citrus courtyard fountain and air-conditioned indoor dining room inside Fès El Bali; short pedestrian walk from taxi drop-off.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Attentive Boutique Service',
        tagColor: 'safety',
        tone: 'good',
        description: 'Calm, attentive hospitality for lunch and dinner; advance reservations recommended for courtyard tables.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-7',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'friends', 'solo'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['bistro', 'rooftop', 'traditional'],
      foodStyles: ['Mediterranean', 'Moroccan', 'Healthy'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['sensory-seeker', 'modern-nomad', 'history-weaver', 'foodie', 'relaxed'],
      vibeTags: ['rooftop', 'sunset-view', 'relaxed', 'local-favorite', 'romantic'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: ['wednesday'],
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'rooftop',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'medina',
        'couple',
        'price-premium',
        'local-favorite'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Bistro Laaroussa',
      neighborhood: 'Fès El Bali',
      description: 'Warm, cozy riad bistro serving seasonal Mediterranean home cooking on a sweeping panoramic roof terrace.',
      customStory: 'Set atop a 17th-century palace just five minutes from Batha and Ain Azliten, Bistro Laaroussa pairs light market-fresh cooking and Moroccan wines with 360-degree views toward the Merinid Tombs.',
      tip: 'On cooler winter nights, ask to dine beside the crackling open fireplace inside their historic salon; check availability before visiting on Wednesdays.',
      badge: 'local-favorite',
      bestDishes: [
        'Pan-seared Fresh Fish',
        'Moroccan Orange Salad',
        'Grilled Lamb Skewers'
      ],
      pros: [
        '360-degree rooftop views across the medina and Merinid hills',
        'Fairly priced bistro à la carte menu compared to luxury palace peers',
        'Porter meet-and-greet available from Batha or Ain Azliten gates'
      ],
      cons: [
        'Requires climbing 4 steep flights of stairs to reach the roof terrace',
        'Closed on Wednesdays per bistro menu schedule'
      ],
      knowBeforeYouGo: [
        'Lunch 12:00–15:00 and Dinner 19:00–22:00; closed Wednesdays.',
        'Serves an exclusively Moroccan wine list alongside bistro dishes.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for bright medina views or 19:00 for sunset',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '3 Derb Bechara, Fès El Bali, Fès 30000',
        lat: 34.0633,
        lng: -4.9792
      },
      googleRating: 4.6,
      googleReviewCount: 340,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 280,
      theforkRating: 4.5,
      theforkReviewCount: 60,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 320,
      openTime: '12:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '22:00', isClosed: true },
        { day: 'Thursday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Split service: Lunch 12:00–15:00 & Dinner 19:00–22:00 (closed Wednesdays).',
      googleMapsUrl: 'https://maps.google.com/?q=Riad+Laaroussa+Fes',
      reservationMethod: ['phone', 'whatsapp', 'email', 'website'],
      reservationContact: '+212674187639',
      bookingUrl: 'https://riad-laaroussa.com',
      whatsappNumber: '+212674477464',
      website: 'https://riad-laaroussa.com',
      instagram: 'https://instagram.com/riadlaaroussa',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Clear Bistro À La Carte',
        tagColor: 'money',
        tone: 'good',
        description: 'Transparent à la carte pricing (starters ~50–90 MAD, mains ~90–150 MAD, desserts ~40–50 MAD); cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Daily Market-Fresh Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: ' Boutique riad kitchen preparing light seasonal dishes daily from fresh local market ingredients.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Mediterranean & Fassi Bistro',
        tagColor: 'food',
        tone: 'good',
        description: 'Home-style Moroccan and Mediterranean bistro fare paired with an exclusively Moroccan wine list.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: '4 Steep Flights to Rooftop',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Panoramic 360-degree terrace overlooking Fès El Bali, but requires climbing 4 steep flights of stairs (indoor fireplace lounge in winter).',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Split Hours, Closed Wed',
        tagColor: 'safety',
        tone: 'good',
        description: 'Warm, attentive riad team during lunch (12:00–15:00) and dinner (19:00–22:00); closed Wednesdays and booking ahead helps for sunset.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-8',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic'],
      foodStyles: ['Moroccan', 'French', 'French-Moroccan', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'luxury', 'foodie'],
      vibeTags: ['authentic', 'romantic', 'quiet', 'courtyard', 'live-music'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 55,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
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
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'courtyard', 'garden'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'alcohol',
        'lunch',
        'dinner',
        'fine-dining',
        'traditional',
        'courtyard',
        'live-music',
        'wifi',
        'ac',
        'medina',
        'couple',
        'fine',
        'price-premium',
        'authentic'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Restaurant Gayza',
      neighborhood: 'Fès El Bali',
      description: 'Enchanting Riad Relais & Châteaux restaurant presenting authentic traditional Fassi culinary secrets by Chef Lalla Abida.',
      customStory: 'Housed inside the celebrated 5-star Relais & Châteaux Riad Fès, Gayza marries heritage Fassi recipes curated by Chef Abida with French gastronomic finesse from MOF Chef Michel Nave.',
      tip: 'Arrive early to enjoy a Moroccan vintage in the candlelit Andalusian courtyard or poolside patio, and dress smartly as an evening dress code applies after 19:00.',
      badge: 'splurge',
      bestDishes: [
        'Lamb Tagine with Prunes',
        'Beef Pastilla',
        'Gourmet Fassi Eggplant Zaalouk'
      ],
      pros: [
        'Refined 5-star Relais & Châteaux service and ornate Andalusian patio setting',
        'Extensive Moroccan and international wine cellar',
        'Short 4-minute walk from road access near Bab Ziat/Zerbtana'
      ],
      cons: [
        'Very high haute-cuisine pricing (~650 MAD average à la carte)',
        'Strict smart-casual dress code enforced after 19:00 (no shorts or flip-flops)'
      ],
      knowBeforeYouGo: [
        'Split dining windows: Lunch 12:15–13:45 and Dinner 19:15–22:45.',
        'Evening smart dress code applies after 19:00.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Evening dinner from 19:30 in the candlelit patio',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Riad Fès, 5 Derb Ben Slimane, Zerbtana, Fès El Bali, Fès 30110',
        lat: 34.0588,
        lng: -4.9788
      },
      googleRating: 4.3,
      googleReviewCount: 154,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 110,
      theforkRating: 4.2,
      theforkReviewCount: 40,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 145,
      openTime: '12:15',
      closeTime: '22:45',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:15', closeTime: '22:45', isClosed: false },
        { day: 'Tuesday', openTime: '12:15', closeTime: '22:45', isClosed: false },
        { day: 'Wednesday', openTime: '12:15', closeTime: '22:45', isClosed: false },
        { day: 'Thursday', openTime: '12:15', closeTime: '22:45', isClosed: false },
        { day: 'Friday', openTime: '12:15', closeTime: '22:45', isClosed: false },
        { day: 'Saturday', openTime: '12:15', closeTime: '22:45', isClosed: false },
        { day: 'Sunday', openTime: '12:15', closeTime: '22:45', isClosed: false }
      ],
      seasonalHoursNote: 'Split lunch (12:15–13:45) and dinner (19:15–22:45) seatings.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Gayza+Riad+Fes',
      reservationMethod: ['phone', 'website', 'email'],
      reservationContact: '+212535741012',
      bookingUrl: 'https://riadfes.com/dining',
      whatsappNumber: '',
      website: 'https://riadfes.com',
      instagram: 'https://instagram.com/riadfes',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Relais & Châteaux Pricing',
        tagColor: 'money',
        tone: 'caution',
        description: 'High-end palace pricing (~650 MAD average à la carte; starters 160–260 MAD, mains 290–360 MAD); major cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: '5-Star Relais & Châteaux',
        tagColor: 'water',
        tone: 'good',
        description: 'Five-star Riad Fès kitchen operating to stringent international haute-cuisine hygiene standards.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Fassi & French Haute Cuisine',
        tagColor: 'food',
        tone: 'good',
        description: 'Dual culinary focus uniting Chef Abida’s Fassi heritage recipes with French haute-cuisine technique and a serious wine cellar.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Evening Dress Code Enforced',
        tagColor: 'safety',
        tone: 'good',
        description: 'Ornate patios and AC salons just a 4-minute walk from vehicle access; smart attire required after 19:00 (no shorts or flip-flops).',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Split Meal Windows',
        tagColor: 'safety',
        tone: 'good',
        description: 'Formal white-tablecloth service during split lunch (12:15–13:45) and dinner (19:15–22:45) hours; reservations required.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-9',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'couple', 'solo'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['bistro', 'casual', 'rooftop', 'lounge'],
      foodStyles: ['Moroccan', 'International', 'Mediterranean', 'Fusion'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['sensory-seeker', 'social-collector', 'modern-nomad', 'foodie'],
      vibeTags: ['rooftop', 'relaxed', 'local-favorite', 'authentic'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'drinks',
        'cocktails',
        'rooftop',
        'terrace',
        'wifi',
        'ac',
        'medina',
        'price-mid',
        'local-favorite',
        'authentic'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Restaurant Ishq',
      neighborhood: 'Fès El Bali',
      description: 'A vibrant, artistically decorated bistronomic space matching contemporary flair with rich traditional Moroccan flavors.',
      customStory: 'Designed by Mounia Chaouni inside a restored historic townhouse near the Ain Azliten gate, Ishq brings chic contemporary interiors, a sunny rooftop terrace, and Moroccan wine pairings into Fès El Bali.',
      tip: 'Ask for a table on their rooftop terrace in mild weather and reserve via WhatsApp if coming for dinner.',
      badge: 'local-favorite',
      bestDishes: [
        'Moroccan Braised Lamb Shank',
        'Pigeon Pastilla',
        'Seasonal Vegetable Tagine'
      ],
      pros: [
        'Stunning contemporary Moroccan art-filled decor and rooftop terrace',
        'Licensed bar serving Meknes wines, beer, and cocktails inside the medina',
        'Easy car drop-off near Ain Azliten gate without deep alley navigation'
      ],
      cons: [
        'Alcoholic drinks and cocktails significantly raise the final bill',
        'Split lunch and dinner service closes between 15:00 and 19:00'
      ],
      knowBeforeYouGo: [
        'Open 12:00–15:00 for lunch and 19:00–00:00 for dinner.',
        'Serves alcohol (wine, beer, and cocktails) alongside halal Moroccan-fusion dishes.'
      ],
      viewType: 'rooftop',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Evening after 19:30 for dinner and drinks',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Derb Ain Azliten, Fès El Bali, Fès 30000',
        lat: 34.0635,
        lng: -4.9765
      },
      googleRating: 4.8,
      googleReviewCount: 350,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 45,
      theforkRating: 4.6,
      theforkReviewCount: 30,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 310,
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
      seasonalHoursNote: 'Split service: Lunch 12:00–15:00 & Dinner 19:00–00:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Ishq+Fes',
      reservationMethod: ['phone', 'whatsapp', 'website'],
      reservationContact: '+212668521414',
      bookingUrl: 'https://www.ishqrestaurant.com',
      whatsappNumber: '+212668521414',
      website: 'https://www.ishqrestaurant.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Mid-to-Upscale Bistronomy',
        tagColor: 'money',
        tone: 'good',
        description: 'Transparent à la carte pricing with cards and cash accepted; note that wine and cocktails add noticeably to medina meal budgets.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Modern Riad Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Renovated contemporary kitchen maintaining high presentation, freshness, and cleanliness standards.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Moroccan-International + Bar',
        tagColor: 'food',
        tone: 'good',
        description: 'Refined Fassi classics (pigeon pastilla, braised lamb) paired with international dishes and a licensed wine/cocktail menu.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'AC Salon & Rooftop Terrace',
        tagColor: 'safety',
        tone: 'good',
        description: 'Art-filled interior with AC, rooftop terrace, and easy taxi drop-off near Ain Azliten gate.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Split Lunch & Dinner Hours',
        tagColor: 'safety',
        tone: 'good',
        description: 'Attentive personalized hospitality during lunch (12:00–15:00) and dinner (19:00–00:00); WhatsApp/online booking recommended for dinner.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-10',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['first-timer', 'history-weaver', 'budget', 'culture', 'foodie'],
      vibeTags: ['authentic', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 8.5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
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
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'terrace',
        'medina',
        'family-friendly',
        'budget',
        'price-budget',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Café-restaurant Moulay Idriss',
      neighborhood: 'Fès El Bali',
      description: 'Bustling medina favorite near the mausoleum, delivering outstandingly comforting, authentic Moroccan stews and friendly hospitality.',
      customStory: 'Tucked in the El Hadadin stretch near Fondouk Bouselhame and the Zaouia of Moulay Idriss II, this down-to-earth neighborhood eatery serves steaming clay-pot tagines and Friday couscous to locals and curious travelers alike.',
      tip: 'Bring cash (no cards) and try to grab one of the limited second-story balcony seats for lively people-watching over the medina lane.',
      badge: 'local',
      bestDishes: [
        'Sizzling Kefta Tagine',
        'Friday Couscous',
        'Moroccan Harira Soup'
      ],
      pros: [
        'Very affordable everyday Fassi stews, harira, and Friday couscous',
        'Authentic local buzz right in the historic heart of Fès El Bali',
        'Fast, friendly walk-in service all day'
      ],
      cons: [
        'Cash only, with no Wi-Fi or central air conditioning',
        'Simple local setting with narrow stairs to the upper balcony'
      ],
      knowBeforeYouGo: [
        'Cash-only establishment; carry smaller MAD bills.',
        'Walk-ins only; no phone reservations.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 (or Fridays for traditional couscous)',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'El Hadadin, Rue Talaa Kebira (near Fondouk Bouselhame), Fès El Bali, Fès 30000',
        lat: 34.0644,
        lng: -4.9749
      },
      googleRating: 4.3,
      googleReviewCount: 500,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 140,
      theforkRating: 4,
      theforkReviewCount: 35,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 470,
      openTime: '10:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '10:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '10:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '10:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '10:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '10:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '10:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '10:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Serves special Ftour meals during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Restaurant+Moulay+Idriss+Fes',
      reservationMethod: ['walk-in'],
      reservationContact: 'None',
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

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Honest Budget Pricing (Cash Only)',
        tagColor: 'money',
        tone: 'good',
        description: 'Straightforward local pricing (~80–120 MAD/person) with no tourist markups; cash-only payment.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'High-Turnover Cooked Dishes',
        tagColor: 'water',
        tone: 'good',
        description: 'Busy daily turnover keeps tagines and harira soup piping hot and fresh; stick to bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Authentic Home-Style Fassi',
        tagColor: 'food',
        tone: 'good',
        description: 'Classic Moroccan stews, kefta tagines, and Friday couscous served in a 100% halal, alcohol-free kitchen.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Bustling Lane, No AC or Wi-Fi',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Lively medina alley spot with a tight second-floor balcony; no AC, no Wi-Fi, and pedestrian-only access.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fast Walk-In Hospitality',
        tagColor: 'safety',
        tone: 'good',
        description: 'Walk-in only from 10:00 to 23:00 with warm, quick service.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-11',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'solo', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'flexible'],
      experienceTypes: ['casual', 'cafes-tea'],
      foodStyles: ['Moroccan', 'Mediterranean', 'International', 'Fusion'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['first-timer', 'modern-nomad', 'budget', 'foodie'],
      vibeTags: ['bustling', 'local-favorite', 'relaxed'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 10,
      isHalal: true,
      halalStatus: 'halal-certified',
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'street-side'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'cafes-tea',
        'cafe-pastry',
        'terrace',
        'wifi',
        'ac',
        'medina',
        'family-friendly',
        'price-budget',
        'local-favorite'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Restaurant Le Tarbouche',
      neighborhood: 'Fès El Bali',
      description: 'A colorful, vibrant medina cafe creatively blending Moroccan, Mediterranean, and light Tex-Mex fusion dishes.',
      customStory: 'Positioned along bustling Rue Talaa Kebira in Ras Tyaline, Le Tarbouche is a compact, wildly popular stop for pastilla, kebabs, fresh tabbouleh, and icy limonana.',
      tip: 'Their air-conditioned indoor seating is a great refuge during hot Fès afternoons, and portions are generous enough to share.',
      badge: 'local-favorite',
      bestDishes: [
        'Chicken Kefta Wraps',
        'Fresh Avocado Salad',
        'Beef Pastilla'
      ],
      pros: [
        'Rare air-conditioned sanctuary directly on Rue Talaa Kebira',
        'Great value (~50–100 MAD) with strong vegetarian salad and wrap choices',
        'Fast, friendly service and credit cards accepted'
      ],
      cons: [
        'Compact dining room fills up fast during lunch and dinner rush',
        'Closes at 22:00—not suitable for very late dinners'
      ],
      knowBeforeYouGo: [
        'Open daily 11:00–22:00; completely alcohol-free.',
        'Both indoor AC seating and street-side terrace tables available.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early lunch around 12:00 before the Talaa Kebira rush',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '43 Rue Talaa Kebira, Ras Tyaline, Fès El Bali, Fès 30110',
        lat: 34.06392,
        lng: -4.9809
      },
      googleRating: 4.6,
      googleReviewCount: 2211,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 601,
      theforkRating: 4.5,
      theforkReviewCount: 180,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 2100,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Tarbouche+Fes',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212654858094',
      bookingUrl: '',
      whatsappNumber: '+212654858094',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Fair Medina Café Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Clearly printed menu with affordable prices (~50–100 MAD/dish); credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Busy Open-Kitchen Turnover',
        tagColor: 'water',
        tone: 'good',
        description: 'High daily volume keeps ingredients moving fast; fresh salads, limonana, and hot grilled plates prepared to order.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Moroccan & Casual Fusion',
        tagColor: 'food',
        tone: 'good',
        description: 'Casual blend of Moroccan classics (pastilla, sardine tagine) and international wraps, tabbouleh, and Tex-Mex bites; halal & dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Compact AC Dining Room',
        tagColor: 'safety',
        tone: 'good',
        description: 'Rare air-conditioned interior along Talaa Kebira plus small street-side terrace; intimate space can get snug at peak times.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Quick Service, Small Space',
        tagColor: 'safety',
        tone: 'good',
        description: 'Friendly, efficient kitchen open 11:00–22:00; short waits for a table can occur during peak lunch/dinner.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-12',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'friends', 'solo', 'couple'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['foodie', 'first-timer', 'culture', 'history-weaver', 'relaxed'],
      vibeTags: ['authentic', 'relaxed', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 16,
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
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'traditional',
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

    // ── 3. UI ──
    ui: {
      name: 'La Morille Dar Diafa',
      neighborhood: 'Ville Nouvelle',
      description: 'Bright, modern Ville Nouvelle dining room opposite the Wilaya serving classic Fassi tagines, pastilla, and couscous on signature blue ceramics.',
      customStory: 'Located on Avenue Allal Ben Abdellah in the heart of Ville Nouvelle, La Morille (Dar Diafa) offers an effortless, air-conditioned contemporary setting for traditional Fassi home cooking.',
      tip: 'Great alternative to medina riads if you want traditional M’Kali chicken, Mrouzia lamb, or couscous with easy taxi access and delivery options.',
      badge: 'local-favorite',
      bestDishes: [
        'Chicken Pastilla',
        'Fassi M’Kali Chicken Tagine',
        'Lamb Mrouzia Tagine'
      ],
      pros: [
        'Authentic Fassi classics served in a comfortable, modern Ville Nouvelle dining room',
        'Easy taxi drop-off on Avenue Allal Ben Abdellah without navigating medina alleys',
        'Good value set menus (~150–200 MAD) and local delivery available'
      ],
      cons: [
        'Lacks the historic riad architecture of medina dining rooms',
        'Some diners report slower kitchen pacing during peak lunch or dinner hours'
      ],
      knowBeforeYouGo: [
        'Located in Ville Nouvelle (17 Ave Allal Ben Abdellah), not inside the medina.',
        'Alcohol-free venue; accepts cards and cash.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Relaxed lunch around 13:00 or dinner around 20:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '17 Avenue Allal Ben Abdellah, Ville Nouvelle, Fès 30050',
        lat: 34.0398,
        lng: -4.9975
      },
      googleRating: 4.3,
      googleReviewCount: 446,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 180,
      theforkRating: 4.4,
      theforkReviewCount: 50,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 390,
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
      seasonalHoursNote: 'Serves special Ftour meals during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Morille+Dar+Diafa+Fes',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212535943733',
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

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Strong Value Set Menus',
        tagColor: 'money',
        tone: 'good',
        description: 'Transparent menu with good-value set options (~150–200 MAD/person); credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Modern Dining Room',
        tagColor: 'water',
        tone: 'good',
        description: 'Bright, contemporary Ville Nouvelle kitchen with clean plating on traditional blue Fassi ceramics.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Traditional Fassi Specialties',
        tagColor: 'food',
        tone: 'good',
        description: 'Specializes in classic Fassi dishes like M’Kali chicken, Mrouzia lamb, chicken pastilla, and couscous; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Easy Ville Nouvelle Access',
        tagColor: 'safety',
        tone: 'good',
        description: 'High-ceilinged AC dining room with banquette seating directly on Ave Allal Ben Abdellah (easy taxi drop-off).',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Occasional Peak Wait Times',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Polite, welcoming staff, though some diners report slower kitchen turnaround during busy lunch or dinner periods.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-13',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'seniors'],
      mealTypes: ['dinner'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'sensory-seeker', 'culture', 'luxury'],
      vibeTags: ['authentic', 'romantic', 'live-music', 'courtyard', 'quiet'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER ──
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
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'courtyard'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'dinner',
        'fine-dining',
        'traditional',
        'courtyard',
        'live-music',
        'wifi',
        'ac',
        'medina',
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

    // ── 3. UI ──
    ui: {
      name: 'La Maison Bleue',
      neighborhood: 'Batha',
      description: "One of Fes' oldest, most prestigious riad restaurants serving multi-course palace banquets paired with live Andalusian and Gnaoua music.",
      customStory: 'Built in 1915 by prominent Fès judge and astrologer Sidi Mohammed El Abbadi and still run by his grandchildren, La Maison Bleue is famed for generational family banquets in an ornate blue-zellige mansion.',
      tip: 'This is a lavish fixed-price multi-course dining experience; arrive hungry and clarify beverage/wine charges in advance.',
      badge: 'splurge',
      bestDishes: [
        'Royal Chicken Pastilla',
        "Slow-cooked Beef M'rouzia",
        'Traditional Fassi Salads'
      ],
      pros: [
        'Iconic 1915 Batha mansion with intricate zellige, carved cedar, and live music',
        'Right on Place de l’Istiqlal in Batha—easy taxi access without deep alley walking',
        'Generational El Abbadi family Fassi recipes and Blue Lounge bar'
      ],
      cons: [
        'Fixed-price banquet (~600 MAD/person excluding drinks) is expensive',
        'Large multi-course pacing is designed for a full evening rather than a quick meal'
      ],
      knowBeforeYouGo: [
        'Dinner service runs 19:00–23:30; advance reservations required.',
        'Serves alcohol (wine & lounge drinks billed separately from the set banquet).'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Evening around 20:00 for the multi-course dinner and live music',
      averageWaitMinutes: 0,
      exactAddressAndCoordinates: {
        address: "2 Place de l'Istiqlal, Batha, Fès 30206",
        lat: 34.0609,
        lng: -4.9822
      },
      googleRating: 4.6,
      googleReviewCount: 400,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 310,
      theforkRating: 4.5,
      theforkReviewCount: 80,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 370,
      openTime: '19:00',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '19:00', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '19:00', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '19:00', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '19:00', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '19:00', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '19:00', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '19:00', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Hosts special Ftour banquets during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Maison+Bleue+Fes',
      reservationMethod: ['phone', 'email', 'website'],
      reservationContact: '+212535741843',
      bookingUrl: 'https://www.maisonbleuefes.com',
      whatsappNumber: '',
      website: 'https://www.maisonbleuefes.com',
      instagram: 'https://instagram.com/lamaisonbleuefes',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Fixed Multi-Course Banquet',
        tagColor: 'money',
        tone: 'caution',
        description: 'Fixed-price multi-course banquet (~600 MAD/person excluding wine/drinks); confirm drink costs upfront, cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Heritage 5-Star Riad Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Long-standing luxury guesthouse kitchen adhering to high tourist hospitality and hygiene standards.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Generational Fassi Banquet',
        tagColor: 'food',
        tone: 'good',
        description: 'Traditional Fassi feast passed down through the El Abbadi family (salads, pastilla, m’rouzia), paired with wine cellar access.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Ornate Batha Mansion, Easy Taxi',
        tagColor: 'safety',
        tone: 'good',
        description: 'Direct access at Place de l’Istiqlal in Batha with AC indoor salons, courtyard, and live traditional music.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Ceremonial Evening Pacing',
        tagColor: 'safety',
        tone: 'good',
        description: 'Unrushed ceremonial banquet dinner (19:00–23:30); advance booking essential and arrive with a hearty appetite.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-14',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'large-groups', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'rooftop', 'fine-dining'],
      foodStyles: ['Moroccan', 'Tagine & Couscous', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['first-timer', 'history-weaver', 'social-collector', 'culture', 'luxury'],
      vibeTags: ['authentic', 'rooftop', 'sunset-view', 'bustling'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 32,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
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
      closedDays: [],
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'alcohol',
        'lunch',
        'dinner',
        'fine-dining',
        'traditional',
        'rooftop',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'medina',
        'family',
        'fine',
        'price-premium',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Palais de Fes Dar Tazi',
      neighborhood: 'R’cif',
      description: 'Classic palace-style rooftop restaurant legendary for sweet-and-savory pigeon pastilla and exceptional medina skyline views.',
      customStory: 'Operating since 1980 inside a 14th-century historic palace in the Makhfia quarter next to Place R’cif, Dar Tazi pairs family-run Moroccan hospitality with sweeping terrace vistas.',
      tip: 'Plan a lunch visit for crisp daylight photos over the medina rooftops, and confirm à la carte vs. set-menu pricing when ordering.',
      badge: 'splurge',
      bestDishes: [
        'Authentic Pigeon Pastilla',
        'Chicken Tagine with Almonds',
        'Couscous Royal'
      ],
      pros: [
        'Easy access right near Place R’cif / Cinema Amal without getting lost deep in alleys',
        'Iconic rooftop terrace overlooking the historic Fès skyline',
        'Serves Moroccan wine and bar drinks alongside traditional dishes'
      ],
      cons: [
        'Tourist-oriented palace pricing compared to R’cif street eateries',
        'Can host larger tour groups at peak lunchtime'
      ],
      knowBeforeYouGo: [
        'Open daily 12:00–23:00; serves alcohol.',
        'Second-floor terrace requires climbing palace stairs.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for bright photography or early evening for lit-up skyline views',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "15 Makhfia Er'cif (near Cinema Amal), R'cif, Fès 30200",
        lat: 34.0602,
        lng: -4.9713
      },
      googleRating: 4.4,
      googleReviewCount: 600,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 380,
      theforkRating: 4.2,
      theforkReviewCount: 98,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 560,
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
      seasonalHoursNote: 'Serves Ftour options during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Palais+de+Fes+Dar+Tazi',
      reservationMethod: ['phone', 'email', 'website'],
      reservationContact: '+212535761590',
      bookingUrl: 'https://www.palais-de-fes.com',
      whatsappNumber: '+212661083665',
      website: 'https://www.palais-de-fes.com',
      instagram: 'https://instagram.com/palaisdefes',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Upscale Palace-Riad Pricing',
        tagColor: 'money',
        tone: 'caution',
        description: 'Palace-style tourist pricing (~300–450+ MAD/person); confirm à la carte vs. fixed menu prices before ordering. Cards & cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Established Palace Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Long-operating 4-star riad restaurant maintaining consistent tourist-grade food preparation standards.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Classic Fassi Feast & Bar',
        tagColor: 'food',
        tone: 'good',
        description: 'Traditional pigeon pastilla, tagines, and couscous served with Moroccan wines and bar service.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: "Near R'cif Car Access",
        tagColor: 'safety',
        tone: 'good',
        description: "Easy arrival near Place R'cif / Cinema Amal with AC indoor salons and an open panoramic rooftop terrace.",
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Family-Run Palace Service',
        tagColor: 'safety',
        tone: 'good',
        description: 'Welcoming multi-generational staff open 12:00–23:00; lunch provides the clearest lighting for medina rooftop photos.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-15',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'business-friendly', 'seniors'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'lounge', 'traditional', 'rooftop'],
      foodStyles: ['Moroccan', 'Mediterranean', 'French-Moroccan'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'luxury', 'foodie'],
      vibeTags: ['authentic', 'romantic', 'quiet', 'rooftop', 'courtyard'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER ──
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
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'rooftop', 'courtyard', 'terrace'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'drinks',
        'cocktails',
        'fine-dining',
        'traditional',
        'rooftop',
        'courtyard',
        'wifi',
        'ac',
        'medina',
        'couple',
        'fine',
        'price-premium'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: "L'Ambre at Riad Fes",
      neighborhood: 'Fès El Bali',
      description: 'Chic, highly sophisticated dining inside a luxurious boutique Riad, blending imperial Fassi classics with contemporary artistry.',
      customStory: 'Complementing Riad Fès’s Andalusian architecture and ornate zellige lounges, L’Ambre reimagines Moroccan gastronomy with refined plating alongside a stylish rooftop lounge.',
      tip: 'Dress in smart-casual attire and arrive early for a signature cocktail at the panoramic rooftop bar before sitting down to dine.',
      badge: 'splurge',
      bestDishes: [
        'Sea Bass with Argan Oil',
        'Slow-cooked Beef Cheek',
        'Modern Crisp Pastilla'
      ],
      pros: [
        'Refined 5-star Relais & Châteaux ambiance with pool courtyard and rooftop bar',
        'Inventive Moroccan-Mediterranean dishes plus thoughtful vegetarian choices',
        'Easy 4-minute walk from vehicle access'
      ],
      cons: [
        'Five-star riad pricing (~250–500+ MAD per person)',
        'Evening smart-casual dress expectations apply'
      ],
      knowBeforeYouGo: [
        'Serves alcohol including cocktails, Moroccan wines, and imported vintages.',
        'Reservations strongly recommended for dinner and rooftop sunset drinks.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early evening around 18:30 for rooftop aperitifs before dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Riad Fès, 5 Derb Ben Slimane, Zerbtana, Fès El Bali, Fès 30110',
        lat: 34.0588,
        lng: -4.9788
      },
      googleRating: 4.6,
      googleReviewCount: 300,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 220,
      theforkRating: 4.5,
      theforkReviewCount: 70,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 280,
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
      googleMapsUrl: 'https://maps.google.com/?q=L%27Ambre+Riad+Fes',
      reservationMethod: ['phone', 'website', 'email'],
      reservationContact: '+212535947610',
      bookingUrl: 'https://riadfes.com/dining',
      whatsappNumber: '',
      website: 'https://riadfes.com/dining',
      instagram: 'https://instagram.com/riadfes',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Five-Star Riad Pricing',
        tagColor: 'money',
        tone: 'caution',
        description: 'Luxury Relais & Châteaux pricing (~250–500+ MAD/person); itemized billing with major credit cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: '5-Star Hotel Standards',
        tagColor: 'water',
        tone: 'good',
        description: 'Five-star hotel kitchen operating under rigorous food-safety, cold-chain, and hygiene controls.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Contemporary Fassi & Bar',
        tagColor: 'food',
        tone: 'good',
        description: 'Modern interpretations of imperial Fassi cuisine paired with a cocktail bar and curated wine selection.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Lavish Zellige & Rooftop Bar',
        tagColor: 'safety',
        tone: 'good',
        description: 'Air-conditioned salons, serene pool courtyard, and rooftop lounge just 4 minutes on foot from car access.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Smart-Casual & Reservations',
        tagColor: 'safety',
        tone: 'good',
        description: 'Polished five-star service from 12:00 to 23:00; smart-casual attire and advance booking advised.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-16',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'business-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'lounge', 'bistro'],
      foodStyles: ['French', 'Mediterranean', 'European', 'French-Moroccan'],
      cuisineTags: ['international'],
      archetypeAffinity: ['luxury-curator', 'foodie', 'luxury', 'social-collector'],
      vibeTags: ['step-free', 'quiet', 'intimate', 'relaxed'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 45,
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
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'halal',
        'vegetarian',
        'vegan',
        'gluten-free',
        'alcohol',
        'lunch',
        'dinner',
        'drinks',
        'fine-dining',
        'steakhouse',
        'wifi',
        'ac',
        'parking',
        'wheelchair-accessible',
        'step-free',
        'fine',
        'price-premium'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'La Maison Blanche (MB Restaurant)',
      neighborhood: 'Ville Nouvelle',
      description: 'Sleek, exceptionally chic French fine-dining escape in the new city, providing a refined culinary contrast to traditional medina tagines.',
      customStory: 'Designed by French architect Christophe Pillet on Rue Ahmed Chaouki in Ville Nouvelle, La Maison Blanche (MB Restaurant Lounge) is Fès’s flagship address for contemporary French gastronomy and imported wines.',
      tip: 'Ideal for business dinners or when craving classic French plates and imported wines in Ville Nouvelle; book ahead for Friday/Saturday dinner.',
      badge: 'splurge',
      bestDishes: [
        'Linguini Foie Gras',
        'Crispy Vegetable Tempura',
        'Entrecote Steak with French Fries'
      ],
      pros: [
        'Sophisticated architectural dining room with full AC and step-free access',
        'One of the finest Moroccan and imported French wine lists in Fès',
        'Accommodates vegan and gluten-free requests upon notice'
      ],
      cons: [
        'Tasting menus (~450–550 MAD) and wine pairings carry high Ville Nouvelle pricing',
        'Split service closes between 15:00 and 18:00'
      ],
      knowBeforeYouGo: [
        'Located at 12 Rue Ahmed Chaouki in Ville Nouvelle (not Hotel Sahrai).',
        'Open 12:00–15:00 & 18:00–00:00; serves alcohol.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Evening after 20:00 for a polished dinner atmosphere',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '12 Rue Ahmed Chaouki, Ville Nouvelle, Fès 30000',
        lat: 34.0323,
        lng: -5.00429
      },
      googleRating: 4.3,
      googleReviewCount: 250,
      tripadvisorRating: 4,
      tripadvisorReviewCount: 120,
      theforkRating: 4.1,
      theforkReviewCount: 45,
      restaurantguruRating: 3.8,
      restaurantguruReviewCount: 81,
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
      seasonalHoursNote: 'Split service: Lunch 12:00–15:00 & Dinner/Lounge 18:00–00:00.',
      googleMapsUrl: 'https://maps.google.com/?q=MB+Restaurant+Lounge+La+Maison+Blanche+Fes',
      reservationMethod: ['phone', 'website', 'email'],
      reservationContact: '+212535622727',
      bookingUrl: 'https://mbrestaurantlounge.com',
      whatsappNumber: '',
      website: 'https://mbrestaurantlounge.com',
      instagram: 'https://instagram.com/mbrestaurantlounge',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Upscale Fine-Dining Pricing',
        tagColor: 'money',
        tone: 'caution',
        description: 'High-end Ville Nouvelle pricing (tasting menus ~450–550 MAD excluding wine); itemized billing with major cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Professional French Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Upscale contemporary kitchen with strict hygiene standards and dedicated vegan/gluten-free awareness.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French-Mediterranean Gastronomy',
        tagColor: 'food',
        tone: 'good',
        description: 'Contemporary French and Mediterranean plates (not a traditional tagine restaurant), paired with Moroccan and French wines.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Sleek AC & Step-Free Access',
        tagColor: 'safety',
        tone: 'good',
        description: 'Christophe Pillet-designed Ville Nouvelle lounge with AC, step-free access, and easy parking/taxi drop-off on Rue Ahmed Chaouki.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Split Lunch & Late Dinner',
        tagColor: 'safety',
        tone: 'good',
        description: 'Formal lunch (12:00–15:00) and evening dinner/lounge (18:00–00:00); reservations recommended on weekends.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-17',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'friends', 'couple', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'afternoon-tea', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['International', 'Healthy', 'Mediterranean', 'Vegetarian/Vegan', 'Burger'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'nomad', 'budget', 'foodie', 'first-timer'],
      vibeTags: ['bustling', 'local-favorite', 'relaxed'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 11,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'halal',
        'vegetarian',
        'vegan',
        'gluten-free',
        'dry',
        'lunch',
        'dinner',
        'afternoon-tea',
        'cafes-tea',
        'cafe-pastry',
        'juice',
        'coffee',
        'wifi',
        'medina',
        'delivery',
        'price-mid',
        'local-favorite'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Culture Box',
      neighborhood: 'Bab Bou Jeloud',
      description: 'Hip and healthy medina hangout serving plant-forward fusion bowls, fresh camel burgers, and colorful beetroot hummus.',
      customStory: 'Just steps from the Blue Gate (Bab Bou Jeloud) on Rue de la Poste, Culture Box is a bright, traveler-loved refuge known for cold-pressed juices, vibrant salads, and gluten-free care.',
      tip: 'Their fresh, cold-pressed juices and falafel/hummus bowls are pressed and plated to order—great for celiac or plant-based travelers.',
      badge: 'local-favorite',
      bestDishes: [
        'Healthy Falafel Bowl',
        'Spiced Camel Burger',
        'Creamy Beetroot Hummus'
      ],
      pros: [
        'Steps from Bab Bou Jeloud with super-easy access and English-speaking staff',
        'Strong awareness for vegan, vegetarian, and gluten-free dietary needs',
        'Accepts credit cards and cash with very transparent ~90–130 MAD pricing'
      ],
      cons: [
        'No central air conditioning and seating is compact',
        'Note that coffee drinks are typically served with dairy milk only'
      ],
      knowBeforeYouGo: [
        'Open daily 11:00–22:00; completely dry (no alcohol).',
        'Located on Rue de la Poste right beside Bou Inania / Bab Bou Jeloud.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 or mid-afternoon for fresh cold-pressed juices',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '14 Rue de la Poste (Rue El Barid), Bab Bou Jeloud, Fès 30000',
        lat: 34.0612,
        lng: -4.9838
      },
      googleRating: 4.7,
      googleReviewCount: 1366,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 386,
      theforkRating: 4.6,
      theforkReviewCount: 120,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 1300,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Culture+Box+Fes',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212613148762',
      bookingUrl: '',
      whatsappNumber: '+212613148762',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Transparent Café Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Clearly priced menu (~90–130 MAD/person) with credit cards and cash accepted and zero surprise fees.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Gluten-Free & Fresh Prep',
        tagColor: 'water',
        tone: 'good',
        description: 'Freshly prepared bowls, salads, and cold-pressed juices with strong gluten-free/celiac awareness.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Healthy Fusion & Camel Burgers',
        tagColor: 'food',
        tone: 'good',
        description: 'Modern plant-forward Mediterranean/Moroccan bowls alongside halal camel burgers; completely dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Snug Alley Café, No AC',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Stylish café steps from Bab Bou Jeloud with Wi-Fi and street-side tables, though it lacks central AC and space is snug.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Friendly English-Speaking Staff',
        tagColor: 'safety',
        tone: 'good',
        description: 'Attentive, fluent English-speaking service from 11:00 to 22:00 (note: dairy milk only for coffee orders).',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-18',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'solo', 'family', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'dinner', 'late-night'],
      experienceTypes: ['cafes-tea', 'casual', 'rooftop'],
      foodStyles: ['International', 'Italian', 'Healthy', 'Pizza', 'Burger'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'budget', 'nomad', 'first-timer'],
      vibeTags: ['family-friendly', 'bustling', 'local-favorite', 'rooftop'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 9,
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
      nearMedina: true,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'rooftop'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'halal',
        'vegetarian',
        'gluten-free',
        'dry',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'late-night',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'rooftop',
        'terrace',
        'wifi',
        'ac',
        'medina',
        'delivery',
        'family-friendly',
        'budget',
        'price-budget',
        'local-favorite'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Cinema Cafe',
      neighborhood: 'Batha',
      description: 'Vibrant, traveler-friendly lounge near Batha offering top-tier pizzas, camel burgers, and periodic movie screenings.',
      customStory: 'Positioned right off Place Batha near the Blue Gate, Cinema Cafe has long been a casual favorite for early breakfasts, wood-fired pizzas, gluten-free labeled options, and film nights.',
      tip: 'Sit downstairs in the air-conditioned salon during hot summer midday hours, and ask staff about their evening film schedule.',
      badge: 'local-favorite',
      bestDishes: [
        'Wood-fired Pizza',
        'Vegetarian Lasagna',
        'Fez Camel Burger'
      ],
      pros: [
        'Early 08:00 opening for breakfast and late 23:30 closing',
        'Clearly labeled gluten-free menu options and attentive cross-contamination care',
        'Spacious Batha location with AC indoor seating and Wi-Fi'
      ],
      cons: [
        'Upper rooftop terrace gets hot during peak summer afternoons',
        'Late-evening orders right before closing can occasionally be uneven'
      ],
      knowBeforeYouGo: [
        'Open daily 08:00–23:30; alcohol-free venue.',
        'Credit cards and cash accepted; easy taxi drop-off at Batha.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Morning breakfast or early evening around 19:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '8 Rue Sidi El Khiyat, Batha, Fès 30200',
        lat: 34.06011,
        lng: -4.98131
      },
      googleRating: 4.4,
      googleReviewCount: 400,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 210,
      theforkRating: 4.2,
      theforkReviewCount: 55,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 380,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Cinema+Cafe+Fes',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212535741406',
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

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Affordable Marked Menu',
        tagColor: 'money',
        tone: 'good',
        description: 'Reasonable, transparent pricing (~75–120 MAD/person) with credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Gluten-Free Menu Labeling',
        tagColor: 'water',
        tone: 'good',
        description: 'Strong kitchen hygiene reputation and helpful gluten-free dish labeling and cross-contamination care.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'International Café & Pizza',
        tagColor: 'food',
        tone: 'good',
        description: 'Broad café menu featuring wood-fired pizzas, breakfasts, vegetarian lasagna, and camel burgers; completely dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'AC Downstairs, Hot Roof Midday',
        tagColor: 'safety',
        tone: 'good',
        description: 'Spacious Batha setting with AC downstairs, Wi-Fi, and easy taxi access (upper terrace heats up in summer afternoons).',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Open Early to Late',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Prompt English-speaking service from 08:00 to 23:30, though very late orders near closing can be slightly less consistent.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-19',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['bistro', 'fine-dining', 'romantic'],
      foodStyles: ['French', 'Mediterranean', 'Moroccan', 'French-Moroccan'],
      cuisineTags: ['international', 'moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['sensory-seeker', 'quiet-mystic', 'luxury-curator', 'foodie', 'relaxed'],
      vibeTags: ['romantic', 'tranquil', 'courtyard', 'shaded', 'live-music'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: ['thursday'],
      seatingTypes: ['indoor', 'garden', 'terrace', 'courtyard'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'drinks',
        'fine-dining',
        'cafe-pastry',
        'terrace',
        'courtyard',
        'live-music',
        'wifi',
        'ac',
        'medina',
        'couple',
        'price-mid',
        'local-favorite'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Fez Café',
      neighborhood: 'Fès El Bali',
      description: 'Art-filled French-Moroccan bistronomy situated inside the tranquil, sprawling historic gardens of Le Jardin des Biehn.',
      customStory: 'Created by garden designer Michel Biehn inside a restored early-20th-century palace in the Douh quarter, Fez Café pairs antique-lined salons and orange-tree pathways with fresh market-based French-Moroccan cooking.',
      tip: 'Arrive 30 minutes early to wander their Andalusian garden, note that they close on Thursdays and throughout July, and book ahead for Saturday Arabo-Andalusian music nights.',
      badge: 'local-favorite',
      bestDishes: [
        'Filet de Boeuf',
        'Herb-Crusted Lamb',
        'Organic Vegetable Soup'
      ],
      pros: [
        'Enchanting lantern-lit Andalusian garden oasis near Bab Ziat / Batha',
        'Serves wine and beer alongside market-fresh French-Moroccan bistronomy',
        'Saturday evening live Arabo-Andalusian music performances'
      ],
      cons: [
        'Closed every Thursday and closed for the entire month of July',
        'Menu prices are upscale (~120 MAD salads, higher for mains/set menus)'
      ],
      knowBeforeYouGo: [
        'Closed Thursdays and closed all of July.',
        'Lunch 12:00–15:30 and Dinner 19:00–22:30; serves alcohol.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 in the garden or Saturday evening for live music',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Le Jardin des Biehn, 13-17 Akbat Sbaa, Douh, Fès El Bali, Fès 30000',
        lat: 34.0595,
        lng: -4.9787
      },
      googleRating: 4.2,
      googleReviewCount: 402,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 260,
      theforkRating: 4.2,
      theforkReviewCount: 75,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 380,
      openTime: '12:00',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '22:30', isClosed: true },
        { day: 'Friday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Closed every Thursday and closed the entire month of July; Lunch 12:00–15:30 & Dinner 19:00–22:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Fez+Cafe+Jardin+des+Biehn',
      reservationMethod: ['phone', 'email', 'website'],
      reservationContact: '+212535741008',
      bookingUrl: 'https://jardindesbiehn.com/restaurant',
      whatsappNumber: '',
      website: 'https://jardindesbiehn.com/restaurant',
      instagram: 'https://instagram.com/jardindesbiehn',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Upscale Garden Pricing',
        tagColor: 'money',
        tone: 'caution',
        description: 'Boutique garden pricing (~120 MAD salads, higher for mains/set menus); clarify wine and set-menu totals, cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Market-Fresh Riad Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Fresh souk produce and palace-garden herbs prepared daily in a boutique riad kitchen.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French-Moroccan Bistro + Wine',
        tagColor: 'food',
        tone: 'caution',
        description: 'Market-inspired French-Moroccan menu with wine/beer served; well liked overall, though occasional reviews note uneven tagines.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Andalusian Garden Oasis',
        tagColor: 'safety',
        tone: 'good',
        description: 'Lantern-lit Andalusian courtyard garden, rooftop terrace, and AC indoor salons in the Douh quarter.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Closed Thursdays & All of July',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Closed every Thursday and for the entire month of July; reserve ahead for Saturday evening Arabo-Andalusian music.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-fes-20',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'couple'],
      mealTypes: ['lunch', 'dinner', 'brunch'],
      experienceTypes: ['hidden-gem', 'cafes-tea', 'casual'],
      foodStyles: ['Vegetarian/Vegan', 'Healthy', 'Mediterranean', 'Cafe & Pastry'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'quiet-mystic', 'foodie', 'budget', 'nomad'],
      vibeTags: ['hidden-gem', 'hole-in-wall', 'intimate', 'relaxed'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 10,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: [
        'halal',
        'vegetarian',
        'vegan',
        'gluten-free',
        'dry',
        'brunch',
        'lunch',
        'dinner',
        'cafes-tea',
        'cafe-pastry',
        'wifi',
        'medina',
        'delivery',
        'budget',
        'price-budget',
        'hidden-gem',
        'hole-in-wall'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Veggie Pause',
      neighborhood: 'Bab Bou Jeloud',
      description: 'A cozy, highly-rated vegetarian sanctuary offering creative vegan and gluten-free Mediterranean and Moroccan bowls.',
      customStory: 'Tucked into a tiny storefront on Rue de la Poste steps from Bab Bou Jeloud, Veggie Pause is run by a passionate husband-and-wife duo cooking plant-forward dishes from scratch to order.',
      tip: 'Carry cash (no cards), verify vegan vs. dairy cheese items when ordering, and come outside peak hours if you are in a hurry since every dish is cooked fresh in a tiny kitchen.',
      badge: 'hidden-gem',
      bestDishes: [
        'Vegan Kefta Tajine',
        'Fresh Avocado Toast',
        'Lentil Quinoa Salad'
      ],
      pros: [
        'Dedicated vegetarian kitchen with strong vegan and gluten-free choices',
        'Warm, personal hospitality right near Bab Bou Jeloud',
        'Scratch-cooked healthy plates and daily homemade treats'
      ],
      cons: [
        'Tiny dining space with no customer restroom or sink inside, and no AC',
        'Small 2-person kitchen means noticeably longer wait times at busy hours; cash only'
      ],
      knowBeforeYouGo: [
        'Cash only; no customer restroom inside the tiny storefront.',
        'Open daily 11:00–21:00; verify cheese/dairy ingredients if strictly vegan.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early lunch around 11:45 or mid-afternoon to avoid wait times',
      averageWaitMinutes: 20,
      exactAddressAndCoordinates: {
        address: '9 Rue de la Poste (Rue El Barid), Bab Bou Jeloud, Fès 30000',
        lat: 34.0611,
        lng: -4.9837
      },
      googleRating: 4.9,
      googleReviewCount: 1040,
      tripadvisorRating: 4.9,
      tripadvisorReviewCount: 1664,
      theforkRating: 4.8,
      theforkReviewCount: 110,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 980,
      openTime: '11:00',
      closeTime: '21:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:00', closeTime: '21:00', isClosed: false },
        { day: 'Tuesday', openTime: '11:00', closeTime: '21:00', isClosed: false },
        { day: 'Wednesday', openTime: '11:00', closeTime: '21:00', isClosed: false },
        { day: 'Thursday', openTime: '11:00', closeTime: '21:00', isClosed: false },
        { day: 'Friday', openTime: '11:00', closeTime: '21:00', isClosed: false },
        { day: 'Saturday', openTime: '11:00', closeTime: '21:00', isClosed: false },
        { day: 'Sunday', openTime: '11:00', closeTime: '21:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Veggie+Pause+Fes',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212700867997',
      bookingUrl: '',
      whatsappNumber: '+212700867997',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Moderate Cash-Only Pricing',
        tagColor: 'money',
        tone: 'caution',
        description: 'Cash-only payment (~100–150 MAD/person); menu prices are clear, though some diners find portions modest for the price.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Freshly Cooked Plant Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Dedicated vegetarian kitchen cooking every bowl, soup, and wrap fresh to order with clean ingredients.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Vegetarian, Vegan & GF Friendly',
        tagColor: 'food',
        tone: 'good',
        description: 'Creative Moroccan-inspired and Mediterranean vegetarian plates; double-check cheese on certain items if strictly vegan. Dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Tiny Café, No Customer Restroom',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Cozy storefront near Bab Bou Jeloud with Wi-Fi, but lacks central AC and has no sink or customer restroom inside.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Longer Waits in Peak Hours',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Warm, personal hospitality, but a tiny two-person kitchen cooking from scratch leads to longer wait times during rush hours.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-fes-mcdonalds-borj-fez',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'snack'],
      experienceTypes: ['casual', 'cafes-tea'],
      foodStyles: ['Burger', 'International', 'Cafe & Pastry'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'first-timer', 'modern-nomad'],
      vibeTags: ['family-friendly', 'step-free', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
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
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'outdoor'],
      paymentMethods: ['cash', 'credit_card', 'contactless'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'snack',
        'coffee',
        'terrace',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'family',
        'family-friendly',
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

    // ── 3. UI ──
    ui: {
      name: "McDonald's Borj Fez",
      neighborhood: 'Ville Nouvelle',
      description: 'Modern two-story McDonald’s adjacent to the Borj Fez shopping complex, offering digital kiosks, McCafé beverages, Happy Meals, and outdoor terrace seating.',
      customStory: 'Positioned right at Place de la Fiat adjacent to Borj Fez Mall, this bustling Ville Nouvelle flagship is a familiar stop for families, students, and travelers wanting fast halal burgers or McCafé coffee.',
      tip: 'Use the touchscreen self-order kiosks to skip counter lines, and check takeaway bags before leaving during weekend evening rushes.',
      badge: 'local-favorite',
      bestDishes: [
        'Menu Best Of™ Big Tasty',
        'Menu Best Of™ Big Mac®',
        "McFlurry® (Oreo, KitKat, or M&M's)"
      ],
      pros: [
        '100% halal-certified beef and chicken with transparent digital kiosk pricing',
        'Step-free ground floor, AC, Wi-Fi, McCafé counter, and outdoor terrace',
        'Adjacent to Borj Fez Mall with parking and late-night/delivery options'
      ],
      cons: [
        'High family foot traffic on evenings and weekends can slow table/restroom cleanup',
        'Pricier than traditional medina street food (~62–83 MAD per Best Of combo)'
      ],
      knowBeforeYouGo: [
        'Completely dry (no alcohol); all meat is 100% halal-certified.',
        'Open daily ~10:00–23:00 (later on weekends/delivery).'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Mid-afternoon or weekday mornings for quiet McCafé seating',
      averageWaitMinutes: 8,
      exactAddressAndCoordinates: {
        address: 'Place de la Fiat, Avenue de la Résistance (adjacent to Borj Fez Mall), Ville Nouvelle, Fès 30000',
        lat: 34.0392,
        lng: -4.9968
      },
      googleRating: 4,
      googleReviewCount: 4200,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 85,
      theforkRating: 0,
      theforkReviewCount: 0,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 310,
      openTime: '10:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '10:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '10:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '10:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '10:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '10:00', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '10:00', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '10:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Offers special Ramadan Ftour menus.',
      googleMapsUrl: 'https://maps.google.com/?cid=9203847261508362517',
      reservationMethod: ['walk-in'],
      reservationContact: '+212535940093',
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

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Fixed Digital Kiosk Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Transparent menu-board and digital kiosk pricing in MAD (Best Of combos ~62–83 MAD); cash, card, and contactless accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Standardized, Busy Rush Cleanups',
        tagColor: 'water',
        tone: 'caution',
        description: 'Global chain food-safety standards, though heavy foot traffic during peak evenings and weekends can strain table and restroom upkeep.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: '100% Halal Certified Chain',
        tagColor: 'food',
        tone: 'good',
        description: "All beef and chicken served at McDonald's Morocco is 100% halal-certified; international fast-food menu rather than Fassi food, completely dry.",
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Bustling Terrace Near Borj Fez',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Two-story Ville Nouvelle branch at Place de la Fiat with AC, McCafé, step-free access, and outdoor terrace; busy with families on weekends.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Kiosks Speed Up Ordering',
        tagColor: 'safety',
        tone: 'good',
        description: 'Self-order touchscreen kiosks streamline queues; peak-hour waits and occasional takeaway bag mix-ups can occur during rush periods.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-fes-kfc-ville-nouvelle',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'snack'],
      experienceTypes: ['casual'],
      foodStyles: ['International', 'Grill'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'social-collector'],
      vibeTags: ['family-friendly', 'step-free', 'bustling'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: 'halal-certified',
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
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'contactless'],
      tags: [
        'halal',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'snack',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'family',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
        'budget',
        'price-budget',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'KFC Ville Nouvelle',
      neighborhood: 'Ville Nouvelle',
      description: 'Central Avenue Allal Ben Abdellah KFC branch serving crispy halal fried chicken buckets, Twister wraps, tenders, and fries until late.',
      customStory: 'Located right on Avenue Allal Ben Abdellah near Borj Fez in Ville Nouvelle, this KFC branch is a go-to late-night and delivery spot for crispy chicken fans across Fès.',
      tip: 'Expect queues during peak dinner hours and Ramadan evenings; delivery is widely available via local apps.',
      badge: 'local-favorite',
      bestDishes: [
        'Crispy Chicken Bucket',
        'Zinger Burger Combo',
        'Twister Wrap'
      ],
      pros: [
        '100% halal-certified crispy chicken menu open until 01:00',
        'Central Ville Nouvelle location near Place de la Résistance with AC and Wi-Fi',
        'Accepts cash, cards, contactless, and delivery orders'
      ],
      cons: [
        'Peak dinner and late-night rushes can bring slow queues and busy seating',
        'Very limited options for vegetarians'
      ],
      knowBeforeYouGo: [
        'Located at 11 Avenue Allal Ben Abdellah in Ville Nouvelle.',
        'Alcohol-free; open 11:00–01:00.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early afternoon lunch around 14:00 to avoid evening delivery rushes',
      averageWaitMinutes: 12,
      exactAddressAndCoordinates: {
        address: '11 Avenue Allal Ben Abdellah, Ville Nouvelle, Fès 30000',
        lat: 34.0378,
        lng: -4.9985
      },
      googleRating: 3.8,
      googleReviewCount: 1550,
      tripadvisorRating: 3.6,
      tripadvisorReviewCount: 40,
      theforkRating: 0,
      theforkReviewCount: 0,
      restaurantguruRating: 3.8,
      restaurantguruReviewCount: 220,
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
      seasonalHoursNote: 'Popular for late-night snacking and Ramadan Ftour buckets.',
      googleMapsUrl: 'https://maps.google.com/?cid=1039485736251948263',
      reservationMethod: ['walk-in'],
      reservationContact: '+212535941736',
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

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Standardized Chain Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Fixed menu-board pricing (~55–85 MAD meals); cash, credit cards, and contactless payments accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Chain Protocol, Peak Traffic',
        tagColor: 'water',
        tone: 'caution',
        description: 'Corporate franchise kitchen standards, though busy Ville Nouvelle foot traffic can impact dining-area tidiness at peak hours.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: '100% Halal Fried Chicken Chain',
        tagColor: 'food',
        tone: 'good',
        description: 'All chicken is 100% halal-certified; international fast-food menu (dry, no traditional Moroccan fare).',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Busy Ville Nouvelle Branch',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Air-conditioned, step-free branch on Ave Allal Ben Abdellah; noisy and crowded on evenings and weekends.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Peak Dinner & Delivery Queues',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Quick counter service off-peak, but queues and delivery-driver wait times lengthen significantly at dinner and late night.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-fes-burger-king-borj-fez',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'snack'],
      experienceTypes: ['casual'],
      foodStyles: ['Burger', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'social-collector'],
      vibeTags: ['family-friendly', 'step-free', 'bustling'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 8.5,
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
      paymentMethods: ['cash', 'credit_card', 'contactless'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'snack',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'family',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
        'budget',
        'price-budget',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Burger King Borj Fez',
      neighborhood: 'Ville Nouvelle',
      description: 'Food court Burger King in Borj Fez Mall offering signature flame-broiled halal Whoppers, Chicken Royale, and onion rings.',
      customStory: 'Situated inside the top-floor food court of Borj Fez Mall on Boulevard Allal El Fassi, Burger King delivers familiar flame-grilled burgers in an air-conditioned shopping setting.',
      tip: 'Double-check takeaway bags at the counter during busy mall weekends and pair with mall underground parking if driving.',
      badge: 'local-favorite',
      bestDishes: [
        'Whopper® Meal',
        'Chicken Royale',
        'Onion Rings & King Fries'
      ],
      pros: [
        '100% halal flame-grilled burgers inside air-conditioned Borj Fez Mall',
        'Accessible top-floor food court with mall parking and Wi-Fi',
        'Open late until 01:00 for mall shoppers and delivery'
      ],
      cons: [
        'Food court atmosphere gets bustling and noisy on weekends',
        'Fast-food combo prices (~60–85 MAD) are higher than local street snacks'
      ],
      knowBeforeYouGo: [
        'Located in the top-floor food court of Centre Commercial Borj Fez.',
        'Completely alcohol-free; cash, cards, and contactless accepted.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Weekday lunch around 13:00 for quieter food court seating',
      averageWaitMinutes: 8,
      exactAddressAndCoordinates: {
        address: 'Centre Commercial Borj Fez (Food Court), Boulevard Allal El Fassi, Ville Nouvelle, Fès 30050',
        lat: 34.0392,
        lng: -4.9968
      },
      googleRating: 3.9,
      googleReviewCount: 1800,
      tripadvisorRating: 3.7,
      tripadvisorReviewCount: 35,
      theforkRating: 0,
      theforkReviewCount: 0,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 250,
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
      seasonalHoursNote: 'Offers special Ramadan Ftour combo boxes.',
      googleMapsUrl: 'https://maps.google.com/?cid=2140596847362059374',
      reservationMethod: ['walk-in'],
      reservationContact: '+212535932458',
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

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Fixed Mall Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Standardized menu-board pricing (~60–85 MAD meals); cash, credit cards, and contactless accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Corporate Mall Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Standardized corporate food-safety procedures inside Borj Fez Mall; burgers cooked fresh and served hot.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: '100% Halal Flame-Grilled Chain',
        tagColor: 'food',
        tone: 'good',
        description: '100% halal-certified beef and chicken burgers; international fast-food chain with no alcohol served.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'AC Mall Food Court + Parking',
        tagColor: 'safety',
        tone: 'good',
        description: 'Air-conditioned, step-free Borj Fez food court with elevator/parking access; gets lively on weekends.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Quick Counter Service',
        tagColor: 'safety',
        tone: 'good',
        description: 'Generally quick and polite counter service until 01:00; verify takeaway orders during peak rush.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-fes-pizza-hut-borj-fez',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual'],
      foodStyles: ['Pizza', 'Italian', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'social-collector'],
      vibeTags: ['family-friendly', 'step-free', 'relaxed'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'contactless'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'family',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
        'budget',
        'price-budget',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Pizza Hut Borj Fez',
      neighborhood: 'Ville Nouvelle',
      description: 'Convenient Pizza Hut in the Borj Fez food court serving hot pan pizzas, garlic breadsticks, and family combo meals.',
      customStory: 'A reliable mall-dining staple in the Borj Fez Food Court on Boulevard Allal El Fassi, popular with families and groups looking for classic pan-crust pizzas and sharing boxes.',
      tip: 'Allow 15–20 minutes for freshly baked pan pizzas during busy evening mall hours.',
      badge: 'local-favorite',
      bestDishes: [
        'Super Supreme Pan Pizza',
        'Margherita Pan Pizza',
        'Garlic Cheesy Breadsticks'
      ],
      pros: [
        '100% halal-certified toppings with vegetarian options and family deals',
        'Clean, air-conditioned Borj Fez food court with elevator access and parking',
        'Accepts cash, credit cards, contactless, and local delivery'
      ],
      cons: [
        'Freshly baked pan pizzas can take 15–20 minutes during peak mall hours',
        'Not authentic artisanal Neapolitan pizza—classic American pan style'
      ],
      knowBeforeYouGo: [
        'Located inside Borj Fez Mall Food Court; open 11:30–23:45.',
        'Alcohol-free franchise.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Mid-afternoon or early dinner around 18:30',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Centre Commercial Borj Fez (Food Court), Boulevard Allal El Fassi, Ville Nouvelle, Fès 30050',
        lat: 34.0392,
        lng: -4.9968
      },
      googleRating: 3.7,
      googleReviewCount: 1200,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 25,
      theforkRating: 0,
      theforkReviewCount: 0,
      restaurantguruRating: 3.7,
      restaurantguruReviewCount: 160,
      openTime: '11:30',
      closeTime: '23:45',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:30', closeTime: '23:45', isClosed: false },
        { day: 'Tuesday', openTime: '11:30', closeTime: '23:45', isClosed: false },
        { day: 'Wednesday', openTime: '11:30', closeTime: '23:45', isClosed: false },
        { day: 'Thursday', openTime: '11:30', closeTime: '23:45', isClosed: false },
        { day: 'Friday', openTime: '11:30', closeTime: '23:45', isClosed: false },
        { day: 'Saturday', openTime: '11:30', closeTime: '23:45', isClosed: false },
        { day: 'Sunday', openTime: '11:30', closeTime: '23:45', isClosed: false }
      ],
      seasonalHoursNote: 'Offers Ramadan Ftour pizza boxes.',
      googleMapsUrl: 'https://maps.google.com/?cid=3251607958473160485',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212535622722',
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

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Transparent Combo Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Clear menu-board pricing (~50–90 MAD/person with sharing deals); cash, cards, and contactless accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Standardized Franchise Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Consistent international franchise kitchen hygiene inside the Borj Fez Mall food court.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: '100% Halal American Pan Pizza',
        tagColor: 'food',
        tone: 'good',
        description: '100% halal-certified meats with vegetarian pizza options; classic pan pizza chain, completely dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Clean AC Food Court',
        tagColor: 'safety',
        tone: 'good',
        description: 'Air-conditioned, step-free Borj Fez Mall food court with family seating and underground parking.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: '15–20 Min Fresh Bake Time',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Freshly baked pan pizzas typically take 15–20 minutes during peak evening mall traffic.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-fes-dominos-borj-fez',
    city: 'fes',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['friends', 'solo', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual'],
      foodStyles: ['Pizza', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'modern-nomad'],
      vibeTags: ['step-free', 'family-friendly', 'bustling'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card', 'contactless'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
        'budget',
        'price-budget',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: "Domino's Pizza Borj Fez",
      neighborhood: 'Ville Nouvelle',
      description: 'Fast carry-out, delivery, and food-court pizza counter inside Borj Fez Mall on Boulevard Allal El Fassi.',
      customStory: 'Operating inside the Borj Fez Food Court in Ville Nouvelle, Domino’s Pizza serves hot hand-tossed and thin-crust pizzas, cheesy bread, and student/family promo deals.',
      tip: 'Look out for weekday combo and online/app promotions for the best value on medium and large pizzas.',
      badge: 'local-favorite',
      bestDishes: [
        'Pepperoni & Cheese Pizza',
        'Chicken BBQ Pizza',
        'Cheesy Bread'
      ],
      pros: [
        'Fast oven turnaround with frequent promotional combo deals',
        '100% halal-certified toppings inside air-conditioned Borj Fez Mall',
        'Step-free mall access, parking, and Ville Nouvelle delivery coverage'
      ],
      cons: [
        'Some reviewers feel standard non-promo pizza sizes are modest for the price',
        'Mall food-court seating only—no private restaurant dining room'
      ],
      knowBeforeYouGo: [
        'Located inside Borj Fez Mall Food Court (Boulevard Allal El Fassi), Ville Nouvelle.',
        'Alcohol-free; accepts cash, cards, and contactless.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch or early dinner before weekend mall crowds',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Centre Commercial Borj Fez (Food Court), Boulevard Allal El Fassi, Ville Nouvelle, Fès 30050',
        lat: 34.0392,
        lng: -4.9968
      },
      googleRating: 3.8,
      googleReviewCount: 950,
      tripadvisorRating: 3.6,
      tripadvisorReviewCount: 20,
      theforkRating: 0,
      theforkReviewCount: 0,
      restaurantguruRating: 3.8,
      restaurantguruReviewCount: 140,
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
      seasonalHoursNote: 'Offers Ramadan Ftour deals.',
      googleMapsUrl: 'https://maps.google.com/?q=Domino%27s+Pizza+Borj+Fez+Fes',
      reservationMethod: ['walk-in', 'online', 'website'],
      reservationContact: 'not-available',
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

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Fixed Franchise Deals',
        tagColor: 'money',
        tone: 'caution',
        description: 'Fixed menu and app promo pricing (~60–90+ MAD); some diners note modest sizes at full list price, so check combo deals.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Standardized Mall Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Standardized Domino’s Morocco food-safety protocols inside the Borj Fez Food Court.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: '100% Halal Pizza Chain',
        tagColor: 'food',
        tone: 'good',
        description: '100% halal-certified toppings with vegetarian pizzas available; international delivery/carry-out pizza, completely dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Borj Fez Food Court + AC',
        tagColor: 'safety',
        tone: 'good',
        description: 'Clean, air-conditioned, step-free Borj Fez Mall food court with mall parking and Wi-Fi.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fast Prep & Delivery',
        tagColor: 'safety',
        tone: 'good',
        description: 'Fast counter turnaround and delivery service from 11:30 to 23:30; occasional topping-quantity variability noted in reviews.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  }
];
