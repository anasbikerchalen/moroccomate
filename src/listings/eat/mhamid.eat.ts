/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: MHAMID
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 * =========================================================================
 */

import type { EatListing } from '../types';

export const mhamidEat: EatListing[] = [
  {
    id: 'e-mhamid-3',
    city: 'mhamid',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner', 'brunch'],
      experienceTypes: ['casual', 'bistro', 'cafes-tea'],
      foodStyles: ['French-Moroccan', 'Moroccan', 'Mediterranean', 'Vegetarian/Vegan', 'Italian'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['modern-nomad', 'sensory-seeker', 'social-collector', 'budget', 'first-timer', 'nomad'],
      vibeTags: ['shaded', 'tranquil', 'relaxed', 'local-favorite', 'authentic'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 9,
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
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'garden'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'cafes-tea',
        'terrace',
        'wifi',
        'parking',
        'family',
        'family-friendly',
        'couple',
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
      name: 'La Rose Du Sud',
      neighborhood: "M'Hamid Center",
      description:
        'A beloved village-edge bistro run by a welcoming French host, blending Moroccan salads and daily vegetarian specials with freshly made pizzas, pastas, and customizable tacos on a peaceful shaded terrace.',
      customStory:
        'Ranked among the top eateries in M’Hamid, La Rose Du Sud offers a calm, breezy terrace escape from dusty main-street traffic—famous for crisp Moroccan salads and creative vegetarian plates.',
      tip: 'Ask about the vegetarian dish of the day and pair it with their signature Moroccan salad and fresh fries.',
      badge: 'local-favorite',
      bestDishes: [
        'Signature Moroccan Salad',
        'Vegetarian Dish of the Day',
        'Freshly Made Pizzas & Tacos',
        'Moroccan-French Sandwich & Fries'
      ],
      pros: [
        'Tranquil shaded terrace away from main-street touts',
        'Strong vegetarian variety alongside French-Moroccan comfort dishes',
        'Warm personal hospitality in French and English'
      ],
      cons: [
        'Located at the village edge (~10 min walk from main square)',
        'Pizza consistency can vary compared to salads and daily specials; cash only'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Order the daily vegetarian special or Moroccan salad for the freshest kitchen highlights.',
        'Expect relaxed made-to-order pacing during busy midday lunch stops.'
      ],
      viewType: 'garden',
      languagesSpoken: ['French', 'Arabic', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 on the shaded terrace',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Centre, M'Hamid El Ghizlane 47402, Morocco",
        lat: 29.8258,
        lng: -5.7212
      },
      googleRating: 4.8,
      googleReviewCount: 189,
      tripadvisorRating: 4.9,
      tripadvisorReviewCount: 25,
      theforkRating: 4.8,
      theforkReviewCount: 10,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 189,
      openTime: '09:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 09:00–22:00 for lunch breaks, coffee, and relaxed dinners.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Rose+Du+Sud+Mhamid+El+Ghizlane',
      reservationMethod: ['phone', 'email', 'walk-in'],
      reservationContact: '+212 628 446 177',
      bookingUrl: '',
      whatsappNumber: '+212628446177',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'salads-daily-specials-bistro-plates',
            title: 'Salads, Daily Specials & Bistro Plates',
            items: [
              { id: 'signature-moroccan-salad', name: 'Signature Moroccan Salad', price: 45, description: 'Fresh local tomatoes, cucumbers, peppers, herbs, and house dressing.' },
              { id: 'vegetarian-dish-of-the-day', name: 'Vegetarian Dish of the Day', price: 75, description: 'Chef’s daily rotating meatless Moroccan-European plate.' },
              { id: 'custom-tacos-or-pizza', name: 'Custom Tacos or Pizza', price: 65, description: 'Made-to-order grilled tacos or thin-crust pizza with fries.' }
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
        tag: 'Budget Bistro (~65–95 MAD)',
        tagColor: 'money',
        tone: 'good',
        description:
          'Straightforward budget prices (~65–95 MAD per person) popular with travelers passing through M’Hamid; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Freshly Prepared Salads',
        tagColor: 'water',
        tone: 'good',
        description:
          'Run to French hygiene expectations with fresh market vegetables, hot cooked plates, and sealed bottled drinks.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French-Moroccan Bistro',
        tagColor: 'food',
        tone: 'good',
        description:
          'Balances authentic Moroccan salads with European-Moroccan tacos, pasta, and vegetarian daily specials—great when craving variety.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Shaded Terrace',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Shaded garden terrace tucked away from main-road bustle; natural breeze without indoor air conditioning.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Warm Owner-Led Service',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Personal attention from the French owner and friendly staff (~15-minute typical wait, slightly longer at peak midday arrivals).',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-mhamid-4',
    city: 'mhamid',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'seniors', 'business-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'drinks'],
      experienceTypes: ['traditional', 'casual', 'rooftop', 'lounge'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'social-collector', 'first-timer', 'culture', 'luxury'],
      vibeTags: ['courtyard', 'rooftop', 'sunset-view', 'relaxed', 'local-favorite'],
      crowdLevel: 'balanced'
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
      seatingTypes: ['indoor', 'courtyard', 'terrace', 'rooftop'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'drinks',
        'breakfast',
        'lunch',
        'dinner',
        'traditional',
        'rooftop',
        'terrace',
        'courtyard',
        'sunset-view',
        'wifi',
        'ac',
        'parking',
        'family',
        'family-friendly',
        'couple',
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
      name: 'Restaurant Kasbah Sahara Services',
      neighborhood: "M'Hamid Center",
      description:
        'A landmark adobe kasbah dining room just 500 meters from M’Hamid’s center, offering southern Moroccan gourmet menus and à la carte dishes in its garden courtyard, Moroccan lounge, or panoramic sunset terrace.',
      customStory:
        'Crowned by two traditional earthen towers, Kasbah Sahara Services is one of M’Hamid’s most established hospitality hubs—welcoming late-arriving desert travelers for dinner past 21:30 beside its pool and bar.',
      tip: 'Ask to dine on the panoramic terrace at sunset or unwind by the poolside bar after crossing back from Erg Chigaga.',
      badge: 'local-favorite',
      bestDishes: [
        'Southern Moroccan Tagine',
        'Homemade Desert Couscous',
        'Grilled Mixed Brochettes',
        'Fresh Moroccan Buffet Breakfast'
      ],
      pros: [
        'Garden courtyard, Moroccan salon, and panoramic sunset terrace',
        'Serves cold drinks and alcoholic beverages at the poolside bar',
        'Accommodates late dinner arrivals (~21:30) with free parking and A/C'
      ],
      cons: [
        'Hotel kasbah pricing above village snack bars',
        'Steps required for upper panoramic terraces'
      ],
      knowBeforeYouGo: [
        'Located ~500m from M’Hamid Main Square with large free on-site parking.',
        'Both credit cards and cash are accepted; bar drinks are billed separately.',
        'Late dinners around 21:30 are accommodated warmly if you call ahead.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English', 'Spanish', 'German', 'Italian'],
      bestTimeToVisit: 'Sunset drinks on the terrace into a 20:00 dinner',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Abdelkhalek Benalila, 500m from M'Hamid Center, 47402 Zagora, Morocco",
        lat: 29.8226,
        lng: -5.7248
      },
      googleRating: 4.5,
      googleReviewCount: 335,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 180,
      theforkRating: 4.5,
      theforkReviewCount: 25,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 335,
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
      seasonalHoursNote: 'Open daily 07:00–22:30; coffee shop and poolside bar operate throughout the day.',
      googleMapsUrl: 'https://maps.google.com/?q=Kasbah+Sahara+Services+Mhamid+El+Ghizlane',
      reservationMethod: ['phone', 'email', 'website', 'walk-in'],
      reservationContact: '+212 620 202 610',
      bookingUrl: 'https://kasbahsaharaservices.com',
      whatsappNumber: '+212620202610',
      website: 'https://kasbahsaharaservices.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'southern-moroccan-menu',
            title: 'Southern Moroccan Menu',
            items: [
              { id: 'southern-moroccan-tagine', name: 'Southern Moroccan Tagine', price: 130, description: 'Slow-cooked lamb or chicken tagine with dates, prunes, or preserved lemon.' },
              { id: 'gourmet-kasbah-set-menu', name: 'Gourmet Kasbah Set Menu', price: 180, description: 'Starter soup or salad, daily southern Moroccan main, and seasonal dessert.' },
              { id: 'grilled-mixed-brochettes', name: 'Grilled Mixed Brochettes', price: 135, description: 'Charcoal skewers served with herbed rice and cooked salads.' }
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
        tag: 'Cards Accepted, Mid-Range',
        tagColor: 'money',
        tone: 'good',
        description:
          'Transparent hotel dining rates (~130–200 MAD/person) with credit card acceptance; bar beverages are billed separately.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Spotless Cleanliness (10/10)',
        tagColor: 'water',
        tone: 'good',
        description:
          'Consistently earns 9.5–10/10 cleanliness scores on Agoda and Booking; sealed bottled water is served at all tables.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Refined Southern Cuisine',
        tagColor: 'food',
        tone: 'good',
        description:
          'Homemade southern Moroccan menus and daily specials prepared by the family kasbah kitchen.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'A/C Lounge, Garden & Pool',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Comfortable air-conditioned salon, breezy garden courtyard, and panoramic terraces with free Wi-Fi and large private parking.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Accommodates Late Arrivals',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Multilingual staff (English, French, Spanish, German, Italian) praised for welcoming late desert arrivals around 21:30.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-mhamid-5',
    city: 'mhamid',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'seniors', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic'],
      foodStyles: ['Moroccan', 'Mediterranean', 'Vegetarian/Vegan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'quiet-mystic', 'luxury', 'first-timer', 'culture'],
      vibeTags: ['romantic', 'tranquil', 'courtyard', 'step-free', 'authentic'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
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
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'garden'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'vegan',
        'gluten-free',
        'alcohol',
        'drinks',
        'breakfast',
        'lunch',
        'dinner',
        'fine-dining',
        'traditional',
        'terrace',
        'courtyard',
        'wifi',
        'ac',
        'parking',
        'family',
        'family-friendly',
        'couple',
        'wheelchair-accessible',
        'step-free',
        'fine',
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
      name: 'Restaurant Bab Rimal',
      neighborhood: 'Ksar Bounou',
      description:
        'An upscale desert dining space inside Bab Rimal in Ksar Bounou, framed by hand-troweled tadelakt walls, zellige tilework, and Berber rugs. Serves Drâa Valley Moroccan and Mediterranean dishes with dedicated vegan and gluten-free options.',
      customStory:
        'Set amidst quiet palm groves ~2.2 km from M’Hamid Center, Bab Rimal pairs refined Moroccan craftsmanship—zellige, tadelakt, and poolside firepits—with homemade desert breads and slow-cooked tagines.',
      tip: 'Call or message ahead before driving through Ksar Bounou, and bring cash in dirhams as the property settles on-site dining bills in cash.',
      badge: 'splurge',
      bestDishes: [
        'Drâa Valley Slow-Cooked Tagine',
        'Homemade Desert Breads & Mezze',
        'Saffron Vegetable Couscous (Vegan/GF)',
        'Pastries, Pancakes & Fresh Fruit Breakfast'
      ],
      pros: [
        'Refined tadelakt & zellige setting beside gardens and pool',
        'Explicitly accommodates vegetarian, vegan, and gluten-free diets',
        'Bar service, air conditioning, Wi-Fi, free parking, and grab-rail accessible restrooms'
      ],
      cons: [
        'Cash only for on-site payments',
        'Located ~2.2 km outside M’Hamid Center in Ksar Bounou'
      ],
      knowBeforeYouGo: [
        'On-site restaurant and bar bills are settled in cash only.',
        'Inform the staff in advance if you are driving out from M’Hamid Center or need vegan/gluten-free preparation.',
        'Spotless accessible restrooms with grab rails and free on-site parking.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Relaxed garden lunch or candlelit dinner by the pool',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Ksar Bounou, M'Hamid El Ghizlane 47402, Zagora, Morocco",
        lat: 29.8240,
        lng: -5.68195
      },
      googleRating: 4.6,
      googleReviewCount: 45,
      tripadvisorRating: 5.0,
      tripadvisorReviewCount: 20,
      theforkRating: 4.6,
      theforkReviewCount: 10,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 45,
      openTime: '07:30',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:30', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '07:30', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '07:30', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '07:30', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '07:30', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '07:30', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '07:30', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 07:30–22:30; advance notice appreciated for non-staying dinner guests.',
      googleMapsUrl: 'https://maps.google.com/?q=Bab+Rimal+Mhamid+El+Ghizlane',
      reservationMethod: ['phone', 'email', 'website'],
      reservationContact: '+212 661 555 369',
      bookingUrl: 'https://babrimal.com/restaurant/',
      whatsappNumber: '+212661555369',
      website: 'https://babrimal.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'draa-valley-gastronomy',
            title: 'Drâa Valley Gastronomy',
            items: [
              { id: 'draa-valley-slow-cooked-tagine', name: 'Drâa Valley Slow-Cooked Tagine', price: 145, description: 'Locally sourced meat or poultry simmered with seasonal valley produce.' },
              { id: 'vegan-gluten-free-couscous-or-tagine', name: 'Vegan & Gluten-Free Couscous or Tagine', price: 130, description: 'Prepared fresh with garden vegetables, saffron, and homemade desert bread on request.' },
              { id: 'bab-rimal-multi-course-dinner', name: 'Bab Rimal Multi-Course Dinner', price: 200, description: 'Moroccan salad starter, signature tagine or grill, dessert, and aromatic mint tea.' }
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
        tag: 'Cash Only, Boutique Rates',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Refined boutique pricing (~150–220 MAD/person); note that Bab Rimal only accepts cash on site, so bring sufficient Moroccan dirhams.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Cleanliness 9.0/10 + Vegan/GF',
        tagColor: 'water',
        tone: 'good',
        description:
          'Cleanliness rated 9.0/10 on Booking; explicitly prepares vegetarian, vegan, and gluten-free dishes with fresh Draa Valley ingredients.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Refined Draa Valley Recipes',
        tagColor: 'food',
        tone: 'good',
        description:
          'Celebrates traditional Saharan breads, slow-cooked tagines, and Moroccan pastries in an elevated boutique setting.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Tadelakt, A/C & Accessible',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Tranquil palm-grove property with A/C, Wi-Fi, free parking, outdoor fireplace, and toilets with grab rails.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Attentive Boutique Care',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Staff earn 8.9/10 for thoughtful, attentive hospitality; call ahead to confirm seating if visiting without a room booking.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-mhamid-6',
    city: 'mhamid',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual', 'rooftop'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous', 'Vegetarian/Vegan'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'history-weaver', 'sensory-seeker', 'first-timer', 'adventure', 'culture'],
      vibeTags: ['authentic', 'relaxed', 'courtyard', 'rooftop', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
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
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'garden', 'rooftop'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'traditional',
        'rooftop',
        'terrace',
        'courtyard',
        'wifi',
        'ac',
        'parking',
        'family',
        'family-friendly',
        'couple',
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
      name: 'Restaurant Carrefour des Nomades',
      neighborhood: 'Palmeraie de M’Hamid',
      description:
        'Embedded in the palm oasis 5 km before M’Hamid Center, Carrefour des Nomades serves traditional Moroccan and Saharan African cuisine amid gardens, a terrace, and an upper-terrace pool overlooking the desert edge.',
      customStory:
        'A beloved overland and 4x4 staging post where Hassan, Luc, and team serve piping-hot chicken tagines, halal and vegetarian breakfasts, and cool garden shade before crossing into Erg Chigaga.',
      tip: 'Ask about day-access to their upper-terrace pool if stopping for lunch between Zagora and the dunes.',
      badge: 'local-favorite',
      bestDishes: [
        'Traditional Chicken Tagine with Olives',
        'Moroccan & Vegetarian Breakfast Spread',
        'Saharan Vegetable Couscous',
        'Mint Tea in the Palm Garden'
      ],
      pros: [
        'Lively oasis atmosphere with garden seating and upper-terrace pool',
        'Multilingual team (Arabic, French, English, German, Spanish, Dutch)',
        'Air-conditioned dining, free Wi-Fi, and easy parking for 4x4s and campers'
      ],
      cons: [
        'Located 5 km outside M’Hamid Center in the palm oasis',
        'Dry venue (no alcohol served); cash preferred for dining'
      ],
      knowBeforeYouGo: [
        'Located ~5 km before M’Hamid Center in the palm grove (1.2 km from Kasbah Ouled Driss).',
        'Bring cash in Moroccan dirhams for meals and drinks.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English', 'German', 'Spanish'],
      bestTimeToVisit: 'Midday oasis lunch or pre-expedition dinner',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Palmeraie de M'Hamid (5 km from Center), M'Hamid El Ghizlane 47402, Morocco",
        lat: 29.8285,
        lng: -5.6650
      },
      googleRating: 4.7,
      googleReviewCount: 127,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 49,
      theforkRating: 4.6,
      theforkReviewCount: 15,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 123,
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
      seasonalHoursNote: 'Open daily 07:00–22:30; popular staging lunch stop for Erg Chigaga travelers.',
      googleMapsUrl: 'https://maps.google.com/?q=Carrefour+des+Nomades+Mhamid+El+Ghizlane',
      reservationMethod: ['phone', 'email', 'website', 'walk-in'],
      reservationContact: '+212 621 499 165',
      bookingUrl: 'https://carrefourdesnomades.com/restaurant/',
      whatsappNumber: '+212621499165',
      website: 'https://carrefourdesnomades.com',
      instagram: '@carrefour_des_nomades',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'oasis-classics',
            title: 'Oasis Classics',
            items: [
              { id: 'traditional-chicken-tagine', name: 'Traditional Chicken Tagine', price: 110, description: 'Slow-cooked chicken with lemon, olives, and spiced vegetables.' },
              { id: 'saharan-vegetable-couscous', name: 'Saharan Vegetable Couscous', price: 100, description: 'Steamed semolina topped with seasonal palm-grove vegetables.' },
              { id: 'oasis-set-dinner', name: 'Oasis Set Dinner', price: 150, description: 'Harira soup or Moroccan salad, tagine main, and fruit dessert.' }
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
        tag: 'Honest Oasis Rates',
        tagColor: 'money',
        tone: 'good',
        description:
          'Fair mid-range pricing (~110–150 MAD/person) appreciated by overlanders and desert travelers; carry cash.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Cleanliness Praised',
        tagColor: 'water',
        tone: 'good',
        description:
          'Long praised by overland and Park4Night travelers for spotless restrooms and freshly cooked halal/vegetarian meals; use bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Moroccan & Saharan Fare',
        tagColor: 'food',
        tone: 'good',
        description:
          'Classic chicken tagines, Moroccan salads, and hearty continental/halal breakfasts tailored for desert travelers.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Shaded Garden & A/C',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Relaxed palm-shaded garden, indoor A/C dining, free Wi-Fi, and easy parking on the edge of the dunes.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Warm Multilingual Hosts',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Hassan and the multilingual team speak English, French, German, Spanish, and Dutch with friendly ~15-minute pacing.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-mhamid-7',
    city: 'mhamid',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'seniors', 'business-friendly', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic', 'lounge'],
      foodStyles: ['Moroccan', 'French-Moroccan', 'Mediterranean', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'luxury', 'first-timer', 'culture'],
      vibeTags: ['romantic', 'courtyard', 'tranquil', 'sunset-view', 'authentic'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 24,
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
      seatingTypes: ['indoor', 'terrace', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'drinks',
        'cocktails',
        'breakfast',
        'lunch',
        'dinner',
        'fine-dining',
        'traditional',
        'terrace',
        'courtyard',
        'sunset-view',
        'wifi',
        'ac',
        'parking',
        'family',
        'family-friendly',
        'couple',
        'fine',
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
      name: 'Dar Azawad Restaurant',
      neighborhood: 'Palmeraie de M’Hamid',
      description:
        'Set inside a MICHELIN-listed adobe boutique hotel amid M’Hamid’s palm groves just 400 meters from the dunes. Serves acclaimed slow-cooked Moroccan tagines, refined lunches, and cocktails beside a heated garden pool.',
      customStory:
        'A serene oasis of low-lying earthen architecture nestled 400 meters from the sand dunes, Dar Azawad is a favorite stop for travelers seeking refined Moroccan tagines and poolside tranquility.',
      tip: 'Call ahead to reserve a poolside lunch before departing by 4x4 for Erg Chigaga, or come for sunset cocktails by the outdoor fireplace.',
      badge: 'splurge',
      bestDishes: [
        'Chef’s Signature Lamb & Prune Tagine',
        'Refined Moroccan Salad Trio',
        'Saharan Couscous & Grilled Meats',
        'Poolside Cocktails & Pastries'
      ],
      pros: [
        'Acclaimed chef-prepared Moroccan tagines in a lush palm-grove garden',
        'Licensed bar serving cocktails and wine beside a heated pool',
        'Air conditioning, Wi-Fi, free parking, and Visa/Mastercard accepted'
      ],
      cons: [
        'Higher boutique-hotel pricing than village restaurants',
        'Located in the palm grove (~5 km from M’Hamid Center); service can slow during festival peaks'
      ],
      knowBeforeYouGo: [
        'Reserve ahead for non-resident lunches or dinners, especially during festival weekends.',
        'Credit cards (Visa/Mastercard) are supported alongside cash.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish', 'German'],
      bestTimeToVisit: 'Lunch around 13:00 or sunset cocktails by the pool',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Palmeraie de M'Hamid (R8HJ+JP2), M'Hamid El Ghizlane 47402, Morocco",
        lat: 29.8290,
        lng: -5.6682
      },
      googleRating: 4.2,
      googleReviewCount: 152,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 165,
      theforkRating: 4.3,
      theforkReviewCount: 20,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 152,
      openTime: '07:30',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:30', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '07:30', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '07:30', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '07:30', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '07:30', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '07:30', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '07:30', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 07:30–22:30; advance booking recommended during Taragalte Festival and peak autumn.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+Azawad+Mhamid+El+Ghizlane',
      reservationMethod: ['phone', 'website', 'walk-in'],
      reservationContact: '+212 524 848 730',
      bookingUrl: 'https://darazawad.com',
      whatsappNumber: '',
      website: 'https://darazawad.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'boutique-oasis-dining',
            title: 'Boutique Oasis Dining',
            items: [
              { id: 'chef-s-signature-lamb-tagine', name: 'Chef’s Signature Lamb Tagine', price: 180, description: 'Slow-braised Draa lamb with caramelized prunes, almonds, and saffron.' },
              { id: 'moroccan-salad-trio', name: 'Moroccan Salad Trio', price: 85, description: 'Curated seasonal starters with zaalouk, taktouka, and marinated olives.' },
              { id: 'oasis-set-lunch-dinner', name: 'Oasis Set Lunch / Dinner', price: 240, description: 'Three-course Moroccan-Mediterranean menu beside the garden pool.' }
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
        tag: 'Boutique Rates, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Upper-mid boutique dining (~200–250 MAD/person) with Visa and Mastercard accepted; cocktails and wine billed separately.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Resort Kitchen Hygiene',
        tagColor: 'water',
        tone: 'good',
        description:
          'Professional hotel kitchen standards with freshly prepared tagines and bottled beverages.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Chef-Led Tagine Classics',
        tagColor: 'food',
        tone: 'good',
        description:
          'Guests frequently highlight the chef’s tagines as standout examples in the M’Hamid palm grove.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Heated Pool & Palm Gardens',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Lush gardens 400m from the dunes with heated pool, outdoor fireplace, A/C, free Wi-Fi, and private parking.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Reserve Ahead for Groups',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Generally attentive multilingual service, though large group events or festival weekends can slow pacing—book ahead.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-mhamid-8',
    city: 'mhamid',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['traditional', 'hidden-gem', 'casual'],
      foodStyles: ['Moroccan', 'Berber', 'Vegetarian/Vegan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'quiet-mystic', 'sensory-seeker', 'culture', 'adventure', 'budget'],
      vibeTags: ['authentic', 'hidden-gem', 'shaded', 'courtyard', 'tranquil'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 10,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'garden'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'traditional',
        'terrace',
        'courtyard',
        'live-music',
        'parking',
        'family',
        'family-friendly',
        'couple',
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
      name: 'Dar Sidi Bounou — Bamboo Terrace Restaurant',
      neighborhood: 'Ksar Bounou',
      description:
        'A soulful guesthouse dining spot 4 km before M’Hamid in Ksar Bounou. Serves traditional Moroccan beldi home cooking on communal round tables beneath the palm trees or inside its breezy bamboo terrace restaurant.',
      customStory:
        'Featured in Lonely Planet for immersive desert culture, Dar Sidi Bounou’s kitchen—led by long-time local cooks—turns dinner into a warm family-style gathering under palm fronds and occasional Gnawa rhythms.',
      tip: 'Located 200m beyond the Bounou mosque along the N9 road (4 km before M’Hamid). Call ahead if stopping by as a non-resident, especially for vegetarian feasts.',
      badge: 'hidden-gem',
      bestDishes: [
        'Beldi Vegetable & Herb Tagine',
        'Family-Style Moroccan Couscous',
        'Homemade Desert Bread & Harira',
        'Spiced Oasis Mint Tea'
      ],
      pros: [
        'Deeply authentic beldi home cooking with strong vegetarian care',
        'Atmospheric bamboo terrace and palm-shaded round garden tables',
        'Warm, personal cultural immersion far from commercial tour stops'
      ],
      cons: [
        'Rustic guesthouse setup without A/C or guaranteed Wi-Fi',
        'Located 4 km outside M’Hamid Center; advance notice needed for non-guests',
        'Cash only'
      ],
      knowBeforeYouGo: [
        'Advance contact is essential before arriving if you are not staying overnight.',
        'Cash only in Moroccan dirhams.',
        'Wi-Fi can be unavailable or offline—embrace the unplugged palm-grove setting.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'English', 'French'],
      bestTimeToVisit: 'Unplugged evening dinner under the palms',
      averageWaitMinutes: 20,
      exactAddressAndCoordinates: {
        address: "Douar Ksar Bounou (4 km before M'Hamid on N9), M'Hamid El Ghizlane 45702, Morocco",
        lat: 29.82473,
        lng: -5.67785
      },
      googleRating: 4.8,
      googleReviewCount: 55,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 35,
      theforkRating: 4.8,
      theforkReviewCount: 10,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 55,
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
      seasonalHoursNote: 'Home-style meals served daily by prior arrangement; cooler winter evenings feature hearth fires.',
      googleMapsUrl: 'https://maps.google.com/?q=29.82473,-5.67785',
      reservationMethod: ['website', 'email', 'phone'],
      reservationContact: 'https://www.darsidibounou.com',
      bookingUrl: 'https://www.darsidibounou.com',
      whatsappNumber: '',
      website: 'https://www.darsidibounou.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'beldi-home-kitchen',
            title: 'Beldi Home Kitchen',
            items: [
              { id: 'beldi-vegetarian-tagine', name: 'Beldi Vegetarian Tagine', price: 85, description: 'Seasonal local produce slow-cooked in clay with olive oil and garden herbs.' },
              { id: 'family-style-saharan-dinner', name: 'Family-Style Saharan Dinner', price: 110, description: 'Fresh bread, cooked salads, traditional tagine or couscous, and mint tea.' }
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
        tag: 'Honest Guesthouse Rates',
        tagColor: 'money',
        tone: 'good',
        description:
          'Simple, fair home-cooked pricing (~85–120 MAD/person); cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Beldi Home Cooking',
        tagColor: 'water',
        tone: 'good',
        description:
          'Scratch-cooked Moroccan beldi dishes with thoughtful care for vegetarian guests; drink sealed bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'True Oasis Home Kitchen',
        tagColor: 'food',
        tone: 'good',
        description:
          'Genuinely traditional home-style cooking prepared by local Bounou cooks rather than commercial tourist buffets.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Rustic Bamboo Terrace',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Charming, unplugged palm-garden terrace and communal round tables; no A/C and Wi-Fi can be offline, plus chilly winter nights.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Pre-Arrange Before Visiting',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Warm, personal guesthouse hospitality (9.4/10 on Booking), though non-residents must arrange ahead before dropping in.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  }
];