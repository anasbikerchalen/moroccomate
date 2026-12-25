/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: RABAT
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 * =========================================================================
 */

import type { EatListing } from '../types';

export const rabatEat: EatListing[] = [
  {
    id: 'e-rabat-1',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'kids-friendly', 'friends', 'couple', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'social-collector', 'sensory-seeker', 'culture', 'foodie', 'first-timer'],
      vibeTags: ['authentic', 'bustling', 'family-friendly', 'step-free', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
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
        'medina',
        'delivery',
        'family',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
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

    // ── 3. UI ──
    ui: {
      name: 'Dar Naji',
      neighborhood: 'Centre-Ville',
      description:
        'A beloved traditional restaurant designed to mimic a classic Moroccan home beside Bab El Had. It is immensely popular for serving generous portions of authentic classics such as chicken tride, lamb tagines, and couscous.',
      customStory:
        'Dar Naji was created as an ode to classic Moroccan home hospitality. Styled with colorful zellige tiles, carved cedar woodwork, and banquette seating right at Place Bab El Had, it is beloved by local families and visitors for authentic feasting and dramatic high-pour mint tea.',
      tip: 'Famous for its high-altitude mint tea pouring show. Friday couscous is exceptional—arrive early around 12:30 to beat the lunch queue.',
      badge: 'local-favorite',
      bestDishes: [
        'Chicken Tride',
        'Beef Tagine with Prunes',
        'Friday Seven-Vegetable Couscous'
      ],
      pros: [
        'Generous portion sizes of classic Moroccan tagines, couscous, and rfissa/tride',
        'Energetic, cheerful traditional ambiance with staff in traditional attire',
        'Great value for money right next to the medina gates'
      ],
      cons: [
        'Peak hours (especially Friday lunch and weekend evenings) bring long queues',
        'The dining room can be loud and bustling during rush hours'
      ],
      knowBeforeYouGo: [
        'Expect waits on Fridays for traditional couscous and weekend evenings.',
        'Alcohol-free (100% dry & halal); credit cards and cash accepted.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 (Sun–Thu) for quieter dining',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '6 Rue Jazirat Al Arab, Place Bab El Had, Centre-Ville, Rabat 10000, Morocco',
        lat: 34.01918,
        lng: -6.83758
      },
      googleRating: 4.4,
      googleReviewCount: 4650,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 1150,
      theforkRating: 4.2,
      theforkReviewCount: 320,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 4650,
      openTime: '12:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open Sun–Fri 12:00–22:00, Saturdays until 23:00; special Ftour during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+Naji+Rabat',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212537262528',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'http://www.darnaji.cn.ma',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'house-classics-friday-couscous',
            title: 'House Classics & Friday Couscous',
            items: [
              { id: 'chicken-tride-rfissa', name: 'Chicken Tride (Rfissa)', price: 95, description: 'Shredded msemen layered with free-range chicken, lentils, and saffron-fenugreek broth.' },
              { id: 'beef-tagine-with-prunes-almonds', name: 'Beef Tagine with Prunes & Almonds', price: 105, description: 'Slow-braised beef sweetened with caramelized prunes and sesame.' },
              { id: 'friday-seven-vegetable-couscous', name: 'Friday Seven-Vegetable Couscous', price: 95, description: 'Steamed semolina topped with tender meat, chickpeas, and seasonal vegetables.' }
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
        tag: 'Clear Family Pricing',
        tagColor: 'money',
        tone: 'good',
        description:
          'Transparent printed menu with generous family-sized portions; itemized receipt with tax included, no cover charge.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'High Turnaround',
        tagColor: 'water',
        tone: 'good',
        description:
          "One of Rabat's busiest dining institutions; rapid turnover guarantees freshly simmered tagines and purified water.",
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Classic Rfissa & Tride',
        tagColor: 'food',
        tone: 'good',
        description:
          'Revered for traditional Moroccan home cooking; famed for chicken tride (rfissa) with fenugreek and saffron broth.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Lively Bab El Had',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Positioned at Bab El Had gate; lively and bustling Moroccan home atmosphere with high-pour mint tea theatrical service.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Energetic Pace',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Fast-moving, cheerful waitstaff in traditional Moroccan dress; peak dinner and Friday couscous lunch can have brief queues.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-2',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'solo'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'drinks'],
      experienceTypes: ['fine-dining', 'seafood', 'romantic', 'lounge'],
      foodStyles: ['French-Moroccan', 'Mediterranean', 'Seafood'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'social-collector', 'sensory-seeker', 'romantic'],
      vibeTags: ['romantic', 'sunset-view', 'live-music', 'step-free'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'halal',
        'vegetarian',
        'alcohol',
        'drinks',
        'lunch',
        'dinner',
        'late-night',
        'seafood',
        'fine-dining',
        'terrace',
        'sunset-view',
        'live-music',
        'wifi',
        'ac',
        'medina',
        'beach',
        'parking',
        'couple',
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

    // ── 3. UI ──
    ui: {
      name: 'Le Dhow',
      neighborhood: 'Kasbah des Oudaïas',
      description:
        'A distinctive floating restaurant and lounge on a three-masted wooden boat docked beneath the historic Kasbah of the Udayas. Specializes in French-Mediterranean bistro dishes, fresh seafood, and evening cocktails.',
      customStory:
        'A hand-crafted wooden merchant boat permanently moored along the Bouregreg riverbank right beneath the monumental Kasbah of the Udayas. Le Dhow blends nautical elegance with sunset views over the river and Salé skyline.',
      tip: 'Book an outdoor deck table at sunset for views of the Kasbah, and bring a light jacket on breezy river evenings.',
      badge: 'splurge',
      bestDishes: [
        'Grilled Atlantic Sea Bass',
        'Fillet Mignon',
        'Chocolate Lava Cake'
      ],
      pros: [
        'Unbeatable vantage point facing the historic ramparts of Kasbah des Oudayas',
        'Romantic upper-deck sunset lounge with gentle river breezes',
        'Full bar service with cocktails, live DJ/music nights, and accessible toilets'
      ],
      cons: [
        'Prices reflect the prime landmark location more than culinary innovation (3.9/5 Google across ~4,959 reviews)',
        'Deck seating can get chilly on breezy river evenings'
      ],
      knowBeforeYouGo: [
        'Open 11:00–02:00 Sun–Tue and until 04:00 Wed–Sat for lounge nights.',
        'Reserve online via ledhow.com for sunset deck seating.'
      ],
      viewType: 'marina',
      languagesSpoken: ['French', 'Arabic', 'English'],
      bestTimeToVisit: 'Early evening around 18:30 for sunset',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Quai de la Douane, Avenue Al Marsa (below Kasbah des Oudaïas), Rabat 10000',
        lat: 34.02985,
        lng: -6.83478
      },
      googleRating: 3.9,
      googleReviewCount: 4959,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 980,
      theforkRating: 4.1,
      theforkReviewCount: 410,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 2850,
      openTime: '11:00',
      closeTime: '02:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:00', closeTime: '02:00', isClosed: false },
        { day: 'Tuesday', openTime: '11:00', closeTime: '02:00', isClosed: false },
        { day: 'Wednesday', openTime: '11:00', closeTime: '04:00', isClosed: false },
        { day: 'Thursday', openTime: '11:00', closeTime: '04:00', isClosed: false },
        { day: 'Friday', openTime: '11:00', closeTime: '04:00', isClosed: false },
        { day: 'Saturday', openTime: '11:00', closeTime: '04:00', isClosed: false },
        { day: 'Sunday', openTime: '11:00', closeTime: '02:00', isClosed: false }
      ],
      seasonalHoursNote: 'Sun–Tue 11:00–02:00; Wed–Sat 11:00–04:00 for lounge nights.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Dhow+Rabat',
      reservationMethod: ['phone', 'online', 'website'],
      reservationContact: '+212619325969',
      bookingUrl: 'https://ledhow.com',
      whatsappNumber: '',
      website: 'https://ledhow.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'riverfront-bistro-cocktails',
            title: 'Riverfront Bistro & Cocktails',
            items: [
              { id: 'grilled-atlantic-sea-bass', name: 'Grilled Atlantic Sea Bass', price: 240, description: 'Whole or filleted Atlantic sea bass with citrus butter and roasted vegetables.' },
              { id: 'fillet-mignon', name: 'Fillet Mignon', price: 270, description: 'Seared beef tenderloin with peppercorn jus and mashed potatoes.' },
              { id: 'chocolate-lava-cake', name: 'Chocolate Lava Cake', price: 85, description: 'Warm molten chocolate fondant with vanilla ice cream.' }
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
        tag: 'Scenic Upscale Pricing',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Pricing (~250–350 MAD+ per person with drinks) reflects its landmark Kasbah riverfront boat setting; credit cards accepted.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Established Bistro Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Long-running hospitality venue with clean dining decks, chilled bar ice, and PRM-accessible restrooms.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French-Mediterranean & Bar',
        tagColor: 'food',
        tone: 'good',
        description:
          'International seafood, steaks, and tapas rather than local Moroccan tagines; licensed full bar.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Breezy Deck & Late Lounge',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Iconic sunset views beneath the Kasbah; dress warmly for river breezes and expect louder lounge music after 22:00 Wed–Sat.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Mixed Rush Pacing',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Busy landmark status leads to occasional service delays during sunset and weekend rushes—reserve ahead via ledhow.com.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-3',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'quiet-mystic', 'sensory-seeker', 'culture', 'foodie'],
      vibeTags: ['courtyard', 'tranquil', 'intimate', 'hidden-gem', 'authentic'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 13,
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
      seatingTypes: ['indoor', 'garden', 'courtyard'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'courtyard',
        'terrace',
        'live-music',
        'wifi',
        'medina',
        'family',
        'price-mid',
        'hidden-gem',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Dar El Medina',
      neighborhood: 'Médina Ancienne',
      description:
        'A charming, peaceful restaurant inside a beautifully restored riad patio in the old medina. It offers an escape from the busy market streets with delicious homestyle Moroccan cuisine.',
      customStory:
        'Set inside an authentic, tranquil medina riad patio just off the bustling leather and textile souks, Dar El Medina offers a sanctuary of calm around tiled fountain courtyards.',
      tip: 'A great respite after shopping in the Medina. Try their lemon chicken tagine and bring cash in Moroccan dirhams.',
      badge: 'local-favorite',
      bestDishes: [
        'Lemon Chicken Tagine',
        'Kefta Meatball Tagine',
        'Moroccan Cooked Salads'
      ],
      pros: [
        'Peaceful courtyard garden respite away from the lively souk commotion',
        'Genuinely warm, homestyle cooking with fresh market produce',
        'Intimate, ornate riad architecture with authentic plasterwork and fountain'
      ],
      cons: [
        'Tucked inside a pedestrian medina alleyway that can be tricky to spot on first visit',
        'Cash only payments'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Save offline maps to find 3 Rue Benjelloun off Souk Sebbat inside the pedestrian medina.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['French', 'Arabic', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for quiet fountain-side dining',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '3 Rue Benjelloun, Souk Sebbat, Médina Ancienne, Rabat 10030, Morocco',
        lat: 34.02534,
        lng: -6.83682
      },
      googleRating: 4.5,
      googleReviewCount: 920,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 610,
      theforkRating: 4.5,
      theforkReviewCount: 180,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 920,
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
      seasonalHoursNote: 'Open daily 12:00–22:00; peaceful midday oasis.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+El+Medina+Rabat',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212537706339',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'riad-patio-classics',
            title: 'Riad Patio Classics',
            items: [
              { id: 'lemon-chicken-tagine', name: 'Lemon Chicken Tagine', price: 110, description: 'Slow-cooked chicken with preserved lemon, cracked olives, and saffron.' },
              { id: 'kefta-meatball-tagine', name: 'Kefta Meatball Tagine', price: 100, description: 'Spiced minced beef meatballs simmered in tomato sauce with poached egg.' },
              { id: 'moroccan-cooked-salads', name: 'Moroccan Cooked Salads', price: 55, description: 'Trio of zaalouk, taktouka, and marinated carrots.' }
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
        tag: 'Cash Only, Honest Riad Value',
        tagColor: 'money',
        tone: 'good',
        description:
          'Moderate riad dining prices (~110–150 MAD/person) with transparent printed menus; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Courtyard Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Consistently well-reviewed for fresh Souk Sebbat produce, clean fountain courtyard, and hot tagines.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Home-Style Medina Recipes',
        tagColor: 'food',
        tone: 'good',
        description:
          'Delicate family-style lemon chicken, kefta tagines, and cooked Moroccan salads; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Fountain Sanctuary',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Serene zellige courtyard oasis sheltered from medina noise; relies on open-air courtyard airflow rather than A/C.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Warm & Unhurried',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Welcoming bilingual hosts with calm, attentive pacing (~5–15 min wait).',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-4',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'romantic', 'fine-dining', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'quiet-mystic', 'sensory-seeker', 'culture', 'foodie'],
      vibeTags: ['intimate', 'authentic', 'quiet', 'hidden-gem'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 16,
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
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'fine-dining',
        'traditional',
        'sunset-view',
        'wifi',
        'medina',
        'family',
        'couple',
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

    // ── 3. UI ──
    ui: {
      name: 'Dar Zaki',
      neighborhood: 'Médina Ancienne',
      description:
        "Tucked deep within a quiet alley of Rabat's bustling medina, Dar Zaki is a beautifully designed, historic riad restaurant serving excellent Moroccan specialties with powdered-sugar pastillas and tagines.",
      customStory:
        'Named after owner Zaki, this historic riad home within the northern Medina alleys is celebrated for slow-simmered lamb with figs and crisp pigeon pastilla prepared with old-world finesse.',
      tip: 'Call ahead to reserve because seating is intimate, and follow street signage off Rue Moulay Brahim.',
      badge: 'local-favorite',
      bestDishes: [
        'Pigeon Pastilla',
        'Lamb Tagine with Caramelized Figs',
        'Mint Tea and Moroccan Pastries'
      ],
      pros: [
        'Exquisite pastilla with crisp pastry layers and rich filling',
        'Intimate salon ambiance with personal hospitality from the hosts',
        'Quiet, authentic residential quarter within the old walled city'
      ],
      cons: [
        'Advance booking is strongly recommended due to limited table capacity',
        'No alcohol served'
      ],
      knowBeforeYouGo: [
        'Reserve ahead by phone (+212537707692) due to intimate table count.',
        'Located in a pedestrian medina lane; dry and halal.'
      ],
      viewType: 'interior',
      languagesSpoken: ['French', 'Arabic', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 or calm reserved dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '23 Rue Moulay Brahim, Médina Ancienne, Rabat 10000, Morocco',
        lat: 34.02641,
        lng: -6.83725
      },
      googleRating: 4.6,
      googleReviewCount: 850,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 680,
      theforkRating: 4.6,
      theforkReviewCount: 150,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 850,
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
      seasonalHoursNote: 'Open daily 12:00–22:30; special Ftour during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+Zaki+Rabat',
      reservationMethod: ['phone'],
      reservationContact: '+212537707692',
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
            id: 'heritage-medina-pastilla-tagines',
            title: 'Pastilla & Traditional Tagines',
            description: 'Classic Rabat medina dining; typical full meal ~250 MAD per person (indicative prices where online menus list ranges).',
            items: [
              { id: 'traditional-pigeon-pastilla', name: 'Traditional Pigeon Pastilla', price: 140, isSignature: true, description: 'Delicate flaky warqa pie with spiced pigeon, roasted almonds, and cinnamon sugar.', dietary: ['halal'] },
              { id: 'lamb-tagine-with-caramelized-figs', name: 'Lamb Tagine with Caramelized Figs', price: 145, isSignature: true, description: 'Slow-braised lamb finished with figs, walnuts, and sesame.', dietary: ['halal', 'gluten-free'] },
              { id: 'darzaki-chicken-tagine', name: 'Chicken Tagine with Preserved Lemon & Olives', price: 130, description: 'Traditional clay-pot chicken tagine in saffron-ginger sauce.', portionNotes: 'Indicative price (~120–180 MAD tagine range); confirm on site.', dietary: ['halal', 'gluten-free'] },
              { id: 'darzaki-veg-tagine', name: 'Seasonal Vegetable Tagine', price: 120, description: 'Slow-cooked Moroccan market vegetables with herbs and olive oil.', portionNotes: 'Indicative price (~120–180 MAD tagine range); confirm on site.', dietary: ['halal', 'vegan', 'gluten-free'] }
            ]
          },
          {
            id: 'darzaki-couscous',
            title: 'Traditional Couscous & Tea',
            items: [
              { id: 'darzaki-couscous-veg', name: 'Vegetarian Couscous', price: 120, description: 'Steamed semolina topped with seven seasonal vegetables and caramelized onions.', portionNotes: 'Indicative price (~120 MAD reported online).', dietary: ['halal', 'vegetarian'] },
              { id: 'darzaki-couscous-royal', name: 'Lamb, Chicken or Merguez Couscous', price: 180, isSignature: true, description: 'Generous platter of hand-rolled couscous with slow-braised meats and vegetable broth.', portionNotes: 'Indicative price (~180 MAD reported online).', dietary: ['halal'] },
              { id: 'mint-tea-moroccan-pastries', name: 'Mint Tea & Moroccan Pastries', price: 45, description: 'Fresh mint tea pot paired with handmade almond pastries.', dietary: ['halal', 'vegetarian'] }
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
        tag: 'Transparent Riad Pricing',
        tagColor: 'money',
        tone: 'good',
        description:
          'Mid-to-upscale medina pricing (~150–200 MAD/person) with clear menus and card or cash payment.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Spotless Family Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Longstanding 4.6/5 reputation for meticulous cleanliness and freshly prepared classic dishes.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Signature Pastilla & Figs',
        tagColor: 'food',
        tone: 'good',
        description:
          'Celebrated across Rabat for authentic flaky pastilla and lamb-and-fig tagines; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Residential Alley',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Intimate, peaceful historic salon deep in the northern medina; indoor seating without A/C.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Booking Recommended',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Gracious personal attention from Zaki and family; book ahead by phone due to limited tables.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-5',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'solo', 'business-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'seafood', 'romantic'],
      foodStyles: ['Seafood', 'French-Moroccan', 'Mediterranean'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['luxury-curator', 'quiet-mystic', 'sensory-seeker', 'luxury', 'foodie'],
      vibeTags: ['tranquil', 'step-free', 'shaded', 'romantic'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 49,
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
      seatingTypes: ['indoor', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'seafood',
        'fine-dining',
        'sunset-view',
        'wifi',
        'ac',
        'parking',
        'family',
        'couple',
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

    // ── 3. UI ──
    ui: {
      name: 'Golden Fish',
      neighborhood: 'Souissi',
      description:
        'A sophisticated seafood-centric fine dining restaurant situated in the lush park-like gardens of the five-star Sofitel Rabat Jardin des Roses. Merges premium Atlantic catches with exquisite French culinary techniques.',
      customStory:
        'Set inside the tranquil 17-acre botanical park of Sofitel Jardin des Roses in the Souissi diplomatic quarter, Golden Fish pairs pristine Atlantic catches with contemporary French seafood craft.',
      tip: 'Reserve an outdoor patio seat overlooking the eucalyptus gardens for a quiet lunch; runs split lunch (12:00–15:30) and dinner (19:00–23:00) hours.',
      badge: 'splurge',
      bestDishes: [
        'Atlantic Grilled Sea Bass',
        'Seafood Risotto',
        'Saint-Jacques Scallops'
      ],
      pros: [
        'Fresh Atlantic seafood prepared with high-level French culinary craftsmanship',
        'Lush garden terrace setting surrounded by eucalyptus and rose gardens',
        'Impeccable five-star hotel service and curated wine selection'
      ],
      cons: [
        'Higher price point typical of luxury hotel fine dining',
        'Located in suburban Souissi, requiring a taxi ride from the Medina center'
      ],
      knowBeforeYouGo: [
        'Operates split lunch (12:00–15:30) and dinner (19:00–23:00) schedules.',
        'Valet/free hotel parking, step-free access, and credit cards accepted.'
      ],
      viewType: 'garden',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Lunch around 13:00 on the eucalyptus garden patio',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Sofitel Rabat Jardin des Roses, Impasse Souissi, Souissi, Rabat 10000',
        lat: 34.00412,
        lng: -6.82855
      },
      googleRating: 4.5,
      googleReviewCount: 420,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 290,
      theforkRating: 4.6,
      theforkReviewCount: 180,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 420,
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
      seasonalHoursNote: 'Lunch 12:00–15:30 and dinner 19:00–23:00 daily.',
      googleMapsUrl: 'https://maps.google.com/?q=Golden+Fish+Sofitel+Rabat',
      reservationMethod: ['online', 'phone'],
      reservationContact: '+212537675656',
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
            id: 'goldenfish-starters',
            title: 'Starters & Raw Bar',
            description: 'Sofitel fine-dining seafood overlooking the Jardin des Roses (indicative lunch 200–250+ MAD; higher at dinner).',
            items: [
              { id: 'goldenfish-carpaccio', name: 'Seasonal Fish Tartare / Carpaccio', price: 190, description: 'Fresh Atlantic catch marinated with citrus and olive oil.', portionNotes: 'Indicative 5-star hotel price; confirm current seasonal menu on site.', dietary: ['halal', 'gluten-free'] },
              { id: 'saint-jacques-scallops', name: 'Saint-Jacques Scallops', price: 320, isSignature: true, description: 'Pan-seared scallops with cauliflower purée and beurre blanc.', dietary: ['halal', 'gluten-free'] }
            ]
          },
          {
            id: 'atlantic-seafood-fine-dining',
            title: 'Atlantic Seafood Fine Dining',
            items: [
              { id: 'atlantic-grilled-sea-bass', name: 'Atlantic Grilled Sea Bass', price: 340, isSignature: true, description: 'Line-caught Atlantic sea bass grilled with fennel, citrus emulsion, and herbs.', dietary: ['halal', 'gluten-free'] },
              { id: 'seafood-risotto', name: 'Seafood Risotto', price: 290, isSignature: true, description: 'Creamy carnaroli risotto with Atlantic prawns, calamari, and saffron.', dietary: ['halal'] },
              { id: 'goldenfish-swordfish', name: 'Grilled Swordfish Steak', price: 310, description: 'Char-grilled Atlantic swordfish served with seasonal vegetables and herb butter.', portionNotes: 'Indicative price; confirm current seasonal menu on site.', dietary: ['halal', 'gluten-free'] },
              { id: 'goldenfish-salmon', name: 'Seared Salmon Fillet', price: 280, description: 'Crispy-skin salmon with crushed potatoes and lemon emulsion.', portionNotes: 'Indicative price; confirm current seasonal menu on site.', dietary: ['halal', 'gluten-free'] }
            ]
          },
          {
            id: 'goldenfish-desserts',
            title: 'Desserts & Wine Pairing',
            items: [
              { id: 'goldenfish-tiramisu', name: 'Classic Tiramisu', price: 120, description: 'Italian mascarpone cream dessert with espresso-soaked sponge.', portionNotes: 'Indicative hotel dessert price; confirm on site.', dietary: ['vegetarian'] },
              { id: 'goldenfish-wine-glass', name: 'Curated Moroccan or French Wine (Glass)', price: 110, description: 'Selected white or rosé pairing from the Sofitel cellar.', portionNotes: 'Indicative starting price per glass.' }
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
        tag: '5-Star Splurge, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Top-tier luxury pricing (~400–600 MAD/person with wine); itemized billing and major credit cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: '5-Star Resort Hygiene',
        tagColor: 'water',
        tone: 'good',
        description:
          'Operates under strict Accor/Sofitel food-safety standards with daily fresh Atlantic fish deliveries.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French Seafood Gastronomy',
        tagColor: 'food',
        tone: 'good',
        description:
          'Contemporary French seafood fine dining rather than traditional Moroccan stews; serves fine wines and cocktails.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Serene Botanical Park',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Tranquil rose-garden terrace, A/C indoor dining, full wheelchair access, and valet parking.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Polished Hotel Service',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Impeccable multilingual service; reserve ahead for garden patio seating.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-6',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'couple', 'solo', 'business-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'drinks'],
      experienceTypes: ['casual', 'bistro', 'cafes-tea', 'lounge'],
      foodStyles: ['Mediterranean', 'French-Moroccan', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'sensory-seeker', 'culture'],
      vibeTags: ['live-music', 'bustling', 'courtyard', 'step-free', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 19,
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
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'garden'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'halal',
        'vegetarian',
        'alcohol',
        'drinks',
        'breakfast',
        'lunch',
        'dinner',
        'cafes-tea',
        'live-music',
        'courtyard',
        'wifi',
        'ac',
        'delivery',
        'parking',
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

    // ── 3. UI ──
    ui: {
      name: 'Le Bistrot du Pietri',
      neighborhood: 'Tour Hassan / Hassan',
      description:
        'A vibrant urban bistro operating within the boutique Pietri Urban Hotel. Celebrated for its fresh international menu, green garden courtyard seating, and bi-weekly live jazz and acoustic music performances.',
      customStory:
        'Located in the courtyard of Hôtel Pietri Urban on Place Pietri, this cultural landmark anchors Rabat’s live-jazz dining scene with leafy terrace tables and French-Mediterranean bistro fare.',
      tip: 'A true local favorite for jazz lovers. Check their schedule and book ahead for Tuesday and Friday live music nights.',
      badge: 'local-favorite',
      bestDishes: [
        'Duck Breast with Fig Sauce',
        'Tapas Sharing Board',
        'Daily Bistro Chef Special'
      ],
      pros: [
        'Renowned live jazz and blues sessions on Tuesday and Friday nights',
        'Charming shaded garden terrace in the heart of the Hassan quarter',
        'Solid bistro menu with duck breast, tapas boards, and full bar service'
      ],
      cons: [
        'Music nights require early reservations as tables fill fast',
        'Indoor section can get crowded and warm on performance evenings'
      ],
      knowBeforeYouGo: [
        'Reserve early for Tuesday and Friday jazz nights.',
        'Accepts credit cards and cash; step-free ground-floor access.'
      ],
      viewType: 'garden',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Late evening after 20:00 on Tue/Fri for live jazz',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '4 Rue Tobrouk, Place Pietri, Hassan, Rabat 10000, Morocco',
        lat: 34.01752,
        lng: -6.83271
      },
      googleRating: 4.3,
      googleReviewCount: 1380,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 520,
      theforkRating: 4.3,
      theforkReviewCount: 210,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 1380,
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
      seasonalHoursNote: 'Open daily 12:00–23:30; live jazz nights Tue & Fri.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Bistrot+du+Pietri+Rabat',
      reservationMethod: ['phone'],
      reservationContact: '+212537207474',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'jazz-bistro-tapas',
            title: 'Jazz Bistro & Tapas',
            items: [
              { id: 'duck-breast-with-fig-sauce', name: 'Duck Breast with Fig Sauce', price: 185, description: 'Pan-seared magret de canard glazed with fig reduction and gratin.' },
              { id: 'tapas-sharing-board', name: 'Tapas Sharing Board', price: 140, description: 'Assorted Mediterranean mezze, calamari, and croquettes.' },
              { id: 'daily-bistro-chef-special', name: 'Daily Bistro Chef Special', price: 160, description: 'Seasonal market fish or roasted poultry special.' }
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
        tag: 'Mid-Range Bistro, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Transparent printed bistro pricing (~180–250 MAD/person with drinks); credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Trusted Hotel Bistro',
        tagColor: 'water',
        tone: 'good',
        description:
          'Long-established hotel courtyard kitchen with clean restrooms and well-chilled bar beverages.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Cosmopolitan French Bistro',
        tagColor: 'food',
        tone: 'good',
        description:
          'French-Mediterranean tapas, duck breast, and steaks with Moroccan wines rather than traditional tagines.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Vibrant Jazz Courtyard',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Leafy garden courtyard and A/C indoor salon with step-free access; lively and packed on Tue/Fri music nights.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Reserve for Music Nights',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Friendly French- and English-speaking staff; call +212537207474 ahead on jazz evenings.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-7',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'solo', 'couple'],
      mealTypes: ['breakfast', 'lunch', 'brunch'],
      experienceTypes: ['cafes-tea', 'casual', 'bistro'],
      foodStyles: ['Mediterranean', 'Vegetarian/Vegan', 'Cafe & Pastry'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'sensory-seeker', 'foodie', 'first-timer', 'nomad'],
      vibeTags: ['bustling', 'step-free', 'local-favorite', 'relaxed'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 12,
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
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'brunch',
        'lunch',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'juice',
        'wifi',
        'ac',
        'delivery',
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

    // ── 3. UI ──
    ui: {
      name: 'El Tropic',
      neighborhood: 'Agdal',
      description:
        "A hip, trendy, tropical-inspired bistro in Rabat's modern Agdal district. Widely loved for healthy brunch plates, organic bowls, and outstanding specialty coffee in an Instagram-ready setting.",
      customStory:
        'Founded by the culinary team behind Sa Caleta, El Tropic brought botanical cafe aesthetics, sourdough eggs Benedict, and açai bowls to Agdal’s lively Angle Fal Ould Oumeir.',
      tip: 'Weekend breakfast and pancakes draw stylish Agdal crowds—arrive before 10:30 to avoid a 15–20 minute walk-in wait.',
      badge: 'local-favorite',
      bestDishes: [
        'Eggs Benedict on Brioche',
        'Matcha Latte',
        'Açai Smoothie Bowl'
      ],
      pros: [
        'Superb weekend brunch spread featuring avocado toasts, pancakes, and açai bowls',
        'Bright, cheerful botanical interior design ideal for casual meetings',
        'Quality specialty coffee and freshly pressed juices'
      ],
      cons: [
        'Popularity on weekends leads to 15–20 minute waits for a table',
        'Walk-in only (no reservations accepted)'
      ],
      knowBeforeYouGo: [
        'Walk-in only; arrive before 10:30 on weekends.',
        'Alcohol-free (100% dry & halal); cards and cash accepted.'
      ],
      viewType: 'interior',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Early weekday morning or before 10:30 on weekends',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Angle Avenue Fal Ould Oumeir et Rue Oukaimeden, Agdal, Rabat 10090',
        lat: 33.99981,
        lng: -6.85042
      },
      googleRating: 4.4,
      googleReviewCount: 1450,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 220,
      theforkRating: 4.2,
      theforkReviewCount: 110,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 1450,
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
      seasonalHoursNote: 'Open daily 08:00–22:00.',
      googleMapsUrl: 'https://maps.google.com/?q=El+Tropic+Rabat',
      reservationMethod: ['walk-in'],
      reservationContact: '+212537674067',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'brunch-bowls-specialty-drinks',
            title: 'Brunch Bowls & Specialty Drinks',
            items: [
              { id: 'eggs-benedict-on-brioche', name: 'Eggs Benedict on Brioche', price: 85, description: 'Poached eggs on toasted brioche with smoked salmon or turkey and hollandaise.' },
              { id: 'acai-smoothie-bowl', name: 'Açai Smoothie Bowl', price: 80, description: 'Organic açai topped with granola, banana, berries, and chia seeds.' },
              { id: 'matcha-latte', name: 'Matcha Latte', price: 40, description: 'Ceremonial matcha whisked with steamed dairy or plant milk.' }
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
        tag: 'Modern Brunch Pricing',
        tagColor: 'money',
        tone: 'good',
        description:
          'Transparent printed brunch menu (~90–140 MAD/person) with credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Bowls & Juices',
        tagColor: 'water',
        tone: 'good',
        description:
          'High daily turnover keeps smoothie bowls, fresh fruit, and poached egg plates fresh and clean.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Contemporary Brunch Cafe',
        tagColor: 'food',
        tone: 'good',
        description:
          'Western-style healthy brunch and specialty coffee rather than traditional Moroccan cuisine; completely dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Stylish & Bustling Agdal',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Air-conditioned, step-free botanical dining room with Wi-Fi; gets energetic and crowded on weekend mornings.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Walk-In Only (Weekend Queue)',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Friendly upbeat staff, but walk-in only policy means 15–20 minute weekend brunch waits.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-8',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'kids-friendly', 'friends', 'solo'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Middle Eastern', 'Mediterranean', 'Grill & BBQ'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'foodie', 'culture', 'budget'],
      vibeTags: ['authentic', 'bustling', 'step-free', 'local-favorite'],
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
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'street-food',
        'grill',
        'wifi',
        'ac',
        'delivery',
        'family',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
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

    // ── 3. UI ──
    ui: {
      name: 'Yamal Acham',
      neighborhood: 'Agdal',
      description:
        "Regarded as Rabat's premier Syrian restaurant. Extremely popular with locals for its authentic mezes, massive portions of shawarma, and flawlessly spiced Levantine mixed grills.",
      customStory:
        'Staffed by Syrian chefs on Avenue Al Abtal, Yamal Acham brings Damascus and Aleppo culinary craft to Rabat with 3,800+ glowing reviews for silky hummus, muhammara, and rotisserie shawarma.',
      tip: 'It gets very crowded at peak meal times—book by phone or arrive slightly before 13:00 / 20:00, and start with their shared meze platters.',
      badge: 'local-favorite',
      bestDishes: [
        'Gourmet Syrian Shawarma',
        'Creamy Hummus with Spiced Beef',
        'Levantine Mixed Grill Skewers'
      ],
      pros: [
        'Exceptional value for money with large, hearty Levantine portions',
        'Authentic mezes including muhammara, smooth hummus, and freshly baked pita',
        'Consistent culinary quality and friendly, rapid service'
      ],
      cons: [
        'Highly sought-after during lunch and dinner; table turnaround is fast-paced',
        'Strictly dry restaurant (no alcohol served)'
      ],
      knowBeforeYouGo: [
        'Very busy during lunch and dinner peaks—call +212537775555 ahead for groups.',
        'Halal-certified and 100% alcohol-free; accepts cards and cash.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 12:30 or early dinner before 20:00',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: '7 Avenue Al Abtal, Agdal, Rabat 10090, Morocco',
        lat: 33.99824,
        lng: -6.85215
      },
      googleRating: 4.5,
      googleReviewCount: 3800,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 820,
      theforkRating: 4.4,
      theforkReviewCount: 390,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 3800,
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
      seasonalHoursNote: 'Open daily 11:30–00:00; very lively Ramadan Ftour and late-night crowds.',
      googleMapsUrl: 'https://maps.google.com/?q=Yamal+Acham+Rabat',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212537775555',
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
            id: 'yamal-soups',
            title: 'Soups',
            description: 'Official Syrian menu prices verified via yamalacham.ma and Yassir.',
            items: [
              { id: 'yamal-lentil-soup', name: 'Lentil Soup', price: 15, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'yamal-mushroom-soup', name: 'Mushroom Soup', price: 20, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'yamal-mezzes',
            title: 'Syrian Mezzés',
            items: [
              { id: 'yamal-houmous', name: 'Houmous', price: 25, isSignature: true, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'yamal-mtabal-aubergine', name: 'Mtabal d\'Aubergine', price: 26, dietary: ['halal', 'vegetarian', 'gluten-free'] },
              { id: 'yamal-mtabal-avocat', name: 'Mtabal Avocat', price: 30, dietary: ['halal', 'vegetarian', 'gluten-free'] },
              { id: 'yamal-labneh', name: 'Labneh', price: 20, dietary: ['halal', 'vegetarian', 'gluten-free'] },
              { id: 'yamal-feuilles-5', name: 'Feuilles de Vigne (5 pcs)', price: 18, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'yamal-feuilles-10', name: 'Feuilles de Vigne (10 pcs)', price: 30, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'yamal-falafel', name: 'Falafel (5 pcs)', price: 25, dietary: ['halal', 'vegan'] },
              { id: 'yamal-kebbeh', name: 'Kebbeh (4 pcs)', price: 49, isSignature: true, dietary: ['halal'] },
              { id: 'yamal-fatteh', name: 'Fatteh', price: 49, dietary: ['halal'] },
              { id: 'yamal-feves', name: 'Fèves Syriennes', price: 40, dietary: ['halal', 'vegan', 'gluten-free'] }
            ]
          },
          {
            id: 'yamal-salads',
            title: 'Salads',
            items: [
              { id: 'yamal-salade-verte', name: 'Salade Verte', price: 18, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'yamal-fattouche', name: 'Fattouche', price: 24, isSignature: true, dietary: ['halal', 'vegan'] },
              { id: 'yamal-taboule', name: 'Taboulé', price: 26, dietary: ['halal', 'vegan'] },
              { id: 'yamal-salade-jarjir', name: 'Salade Jarjir', price: 40, dietary: ['halal', 'vegan', 'gluten-free'] }
            ]
          },
          {
            id: 'yamal-shawarma-sandwiches',
            title: 'Shawarma, Sandwiches & Grills',
            items: [
              { id: 'yamal-assiette-poulet', name: 'Assiette Shawarma Poulet', price: 42, isSignature: true, dietary: ['halal'] },
              { id: 'yamal-assiette-viande', name: 'Assiette Shawarma Viande', price: 50, isSignature: true, dietary: ['halal'] },
              { id: 'yamal-assiette-mixte', name: 'Assiette Shawarma Mixte', price: 52, dietary: ['halal'] },
              { id: 'yamal-plat-du-jour', name: 'Plat du Jour', price: 52, dietary: ['halal'] },
              { id: 'yamal-sandwich-falafel', name: 'Sandwich Falafel', price: 15, dietary: ['halal', 'vegan'] },
              { id: 'yamal-sandwich-kebab', name: 'Sandwich Kebab Poulet / Viande', price: 22, dietary: ['halal'] },
              { id: 'yamal-shawarma-poulet-half', name: 'Chicken Shawarma (1/2 kg Sharing Box)', price: 120, dietary: ['halal'] },
              { id: 'yamal-shawarma-viande-half', name: 'Meat Shawarma (1/2 kg Sharing Box)', price: 155, dietary: ['halal'] }
            ]
          },
          {
            id: 'yamal-desserts-drinks',
            title: 'Oriental Desserts & Drinks',
            items: [
              { id: 'yamal-baklawa', name: 'Baklawa (Piece)', price: 7, dietary: ['halal', 'vegetarian'] },
              { id: 'yamal-kounafa-creme', name: 'Kounafa à la Crème', price: 12, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'yamal-kounafa-fruits-secs', name: 'Kounafa aux Fruits Secs', price: 15, dietary: ['halal', 'vegetarian'] },
              { id: 'yamal-mhalabiya', name: 'Mhalabiya', price: 18, dietary: ['halal', 'vegetarian', 'gluten-free'] },
              { id: 'yamal-the-cafe', name: 'Thé / Café Arabe', price: 15, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'yamal-jus-frais', name: 'Jus Frais', price: 15, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'yamal-avocado-panache', name: 'Avocado / Panaché Juice', price: 20, dietary: ['halal', 'vegetarian', 'gluten-free'] }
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
        tag: 'Great Sharing Value',
        tagColor: 'money',
        tone: 'good',
        description:
          'Honest budget-to-mid prices (~70–100 MAD/person) with huge meze and grill portions; cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'High Turnover, Halal Certified',
        tagColor: 'water',
        tone: 'good',
        description:
          '3,800+ reviews reflect ultra-fresh shawarma spits, daily meze prep, and reliable A/C kitchen hygiene.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Authentic Syrian Kitchen',
        tagColor: 'food',
        tone: 'good',
        description:
          'Genuine Damascus-style mezes, muhammara, and grilled skewers prepared by Syrian chefs; halal-certified and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Bustling & Accessible',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Air-conditioned, step-free dining hall with Wi-Fi; energetic and loud at peak lunch and dinner hours.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fast-Paced Rush Hours',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Brisk, efficient service; call +212537775555 ahead if dining with a family or group.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-9',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends'],
      mealTypes: ['breakfast', 'snack'],
      experienceTypes: ['street-food', 'bakery', 'traditional', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'modern-nomad', 'budget', 'culture', 'foodie'],
      vibeTags: ['authentic', 'hole-in-wall', 'bustling', 'hidden-gem'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'snack',
        'street-food',
        'traditional',
        'cafe-pastry',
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

    // ── 3. UI ──
    ui: {
      name: 'Chez Bouchra',
      neighborhood: 'Médina Ancienne',
      description:
        'A highly famous, beloved street food stall in the heart of the Old Medina. Serving freshly-made authentic Moroccan griddle flatbreads, round batbouts, and comforting grain specialties.',
      customStory:
        'A legendary street-food counter along vibrant Rue Souika where master bakers knead, stretch, and pan-fry savory rghaif, hot semolina harcha, and stuffed batbout before your eyes.',
      tip: 'Order the rghaif (stuffed msemen with cheese or herbs) and a hot batbout spread with kiri and honey.',
      badge: 'hidden-gem',
      bestDishes: [
        'Rghaif (Stuffed Msemen)',
        'Batbout with Kiri & Honey',
        'Belboula (Barley Harcha)'
      ],
      pros: [
        'Incredible, freshly made traditional Moroccan griddle pastries at pocket-change prices',
        'Watch the master breadmakers knead, stretch, and pan-fry msemen and batbout',
        'The most authentic Moroccan breakfast experience in the ancient medina'
      ],
      cons: [
        'Very small stall with minimal casual bench seating; primarily takeaway or quick standing bite',
        'No air conditioning, no card payments'
      ],
      knowBeforeYouGo: [
        'Strictly cash only (carry small coins and 20 MAD bills).',
        'Best as a morning takeaway or quick counter snack; limited English.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Early morning (08:00–10:30) for piping-hot griddle batches',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Rue Souika, Médina Ancienne, Rabat 10030, Morocco',
        lat: 34.02415,
        lng: -6.83612
      },
      googleRating: 4.7,
      googleReviewCount: 240,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 95,
      theforkRating: 4.6,
      theforkReviewCount: 45,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 240,
      openTime: '07:30',
      closeTime: '21:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:30', closeTime: '21:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:30', closeTime: '21:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:30', closeTime: '21:00', isClosed: false },
        { day: 'Thursday', openTime: '07:30', closeTime: '21:00', isClosed: false },
        { day: 'Friday', openTime: '07:30', closeTime: '21:00', isClosed: false },
        { day: 'Saturday', openTime: '07:30', closeTime: '21:00', isClosed: false },
        { day: 'Sunday', openTime: '07:30', closeTime: '21:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 07:30–21:00; peak crowds before Ramadan sunset.',
      googleMapsUrl: 'https://maps.google.com/?q=Chez+Bouchra+Rabat+Medina',
      reservationMethod: ['walk-in'],
      reservationContact: '+212661000000',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'hot-griddle-flatbreads',
            title: 'Hot Griddle Flatbreads',
            items: [
              { id: 'rghaif-stuffed-msemen', name: 'Rghaif (Stuffed Msemen)', price: 10, description: 'Layered griddled flatbread stuffed with spiced herbs, onions, or cheese.' },
              { id: 'batbout-with-kiri-honey', name: 'Batbout with Kiri & Honey', price: 10, description: 'Warm puffed Moroccan pocket bread spread with soft cheese and honey.' },
              { id: 'belboula-barley-harcha', name: 'Belboula (Barley Harcha)', price: 8, description: 'Pan-griddled coarse barley cake served hot off the iron.' }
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
        tag: 'Pocket-Change Prices',
        tagColor: 'money',
        tone: 'good',
        description:
          'Local street-counter pricing (~15–25 MAD total) with zero tourist markup; strictly cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Cooked Hot Off the Griddle',
        tagColor: 'water',
        tone: 'good',
        description:
          'High morning turnover means flatbreads come straight off scorching iron griddles into your hands.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Iconic Medina Street Craft',
        tagColor: 'food',
        tone: 'good',
        description:
          '100% authentic everyday Moroccan street breakfast (rghaif, harcha, batbout); halal-certified and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Tiny Takeaway Counter',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Tiny busy medina alley stall with minimal bench seating and no A/C—plan on standing or taking away.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Quick French/Darija Counter',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Fast ~5-minute counter service; pointing or basic French works smoothly.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-10',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'friends', 'couple', 'business-friendly'],
      mealTypes: ['breakfast', 'lunch', 'brunch'],
      experienceTypes: ['cafes-tea', 'casual', 'hidden-gem'],
      foodStyles: ['Mediterranean', 'Vegetarian/Vegan', 'Cafe & Pastry'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'quiet-mystic', 'nomad', 'foodie'],
      vibeTags: ['quiet', 'relaxed', 'step-free', 'hidden-gem'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 8.5,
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
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'brunch',
        'lunch',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'wifi',
        'ac',
        'medina',
        'delivery',
        'wheelchair-accessible',
        'step-free',
        'budget',
        'price-budget',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Boho Café',
      neighborhood: 'Centre-Ville',
      description:
        "A brightly-lit, highly popular bohemian café and eatery in Rabat's city center. Renowned for its mix of healthy Western brunch staples and classic Moroccan breakfast options with great Wi-Fi.",
      customStory:
        'Located along Rue Patrice Lumumba, Boho Café is a light-filled haven for remote creatives, students, and travelers—combining fiber Wi-Fi, power outlets, and sourdough brunch bowls.',
      tip: 'A phenomenal, quiet work-spot for digital nomads with plenty of power plugs and excellent açai bowls.',
      badge: 'hidden-gem',
      bestDishes: [
        'Avocado Toast with Poached Eggs',
        'Organic Açai Bowls',
        'Waffles with Nutella'
      ],
      pros: [
        'Digital-nomad friendly with plentiful power outlets and high-speed Wi-Fi',
        'Wholesome, health-conscious menu with avocado sourdough, chia puddings, and matcha',
        'Relaxed, non-rushed environment ideal for reading or quiet work sessions'
      ],
      cons: [
        'Seating is cozy and can fill up by late morning with laptop users',
        'Prices are slightly higher than typical downtown Moroccan tea salons'
      ],
      knowBeforeYouGo: [
        'Arrive before 10:30 if you want a laptop outlet spot.',
        'Step-free ground entrance, A/C, and credit cards accepted.'
      ],
      viewType: 'interior',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Early morning for quiet laptop work or brunch',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '5 Rue Patrice Lumumba, Centre-Ville, Rabat 10000, Morocco',
        lat: 34.01828,
        lng: -6.83389
      },
      googleRating: 4.5,
      googleReviewCount: 680,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 190,
      theforkRating: 4.4,
      theforkReviewCount: 85,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 680,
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
      seasonalHoursNote: 'Open daily 08:30–20:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Boho+Cafe+Rabat',
      reservationMethod: ['walk-in'],
      reservationContact: '+212537202357',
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
            id: 'boho-brunch-sets',
            title: 'Brunch Formulas',
            description: 'Verified Boho Café Rabat prices from jbujb.ma / yumlo.ma.',
            items: [
              { id: 'boho-bohemian-lovers', name: 'Bohemian Lovers Brunch', price: 140, isSignature: true, dietary: ['halal'] },
              { id: 'boho-classic-breakie', name: 'Classic Breakie', price: 100, dietary: ['halal'] }
            ]
          },
          {
            id: 'boho-savory',
            title: 'Savory Plates & Bowls',
            items: [
              { id: 'boho-sweet-potato-waffle', name: 'Sweet Potato Waffle', price: 70, dietary: ['halal', 'vegetarian'] },
              { id: 'boho-rainbow-quinoa', name: 'Rainbow Quinoa Salad', price: 70, dietary: ['halal', 'vegetarian', 'gluten-free'] },
              { id: 'boho-salmon-bagel', name: 'Salmon Bagel', price: 70, isSignature: true, dietary: ['halal'] },
              { id: 'boho-salty-pancakes', name: 'Salty Pancakes', price: 75, dietary: ['halal'] },
              { id: 'boho-rustic-eggs', name: 'Rustic Eggs', price: 45, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'boho-sweet',
            title: 'Sweet Bowls, Pancakes & Pastries',
            items: [
              { id: 'boho-acai-bowl', name: 'Açaí Bowl', price: 40, isSignature: true, dietary: ['halal', 'vegan'] },
              { id: 'boho-beghrir-pancakes', name: 'Beghrir Pancakes', price: 40, dietary: ['halal', 'vegetarian'] },
              { id: 'boho-fluffy-pancakes', name: 'Fluffy Pancakes', price: 70, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'boho-chocoholic-pancakes', name: 'Chocoholic Pancakes', price: 65, dietary: ['halal', 'vegetarian'] },
              { id: 'boho-granobowl', name: 'Granobowl / Chia Pudding', price: 40, dietary: ['halal', 'vegetarian'] },
              { id: 'boho-maple-waffle', name: 'Maple Syrup Waffle', price: 55, dietary: ['halal', 'vegetarian'] },
              { id: 'boho-mix-match', name: 'Mix & Match Sweet Plate', price: 60, dietary: ['halal', 'vegetarian'] },
              { id: 'boho-pbj-tartines', name: 'PB&J Tartines', price: 35, dietary: ['halal', 'vegan'] },
              { id: 'boho-banana-bread', name: 'Banana Bread', price: 29, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'boho-drinks',
            title: 'Specialty Coffee, Matcha & Cold Drinks',
            items: [
              { id: 'boho-espresso', name: 'Espresso', price: 16, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'boho-americano', name: 'Americano', price: 18, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'boho-latte', name: 'Latte', price: 23, dietary: ['halal', 'vegetarian'] },
              { id: 'boho-cappuccino', name: 'Cappuccino', price: 25, dietary: ['halal', 'vegetarian'] },
              { id: 'boho-chai-hotchoc', name: 'Chaï Latte / Hot Chocolate', price: 28, dietary: ['halal', 'vegetarian'] },
              { id: 'boho-matcha-golden', name: 'Matcha Latte / Golden Milk', price: 35, dietary: ['halal', 'vegetarian'] },
              { id: 'boho-mint-tea', name: 'Mint Tea', price: 15, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'boho-orange-lemonade', name: 'Fresh Orange Juice / Lemonade', price: 22, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'boho-fresh-juices', name: 'Specialty Fresh Juices', price: 35, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'boho-bubble-tea', name: 'Bubble Tea', price: 38, dietary: ['halal', 'vegetarian'] },
              { id: 'boho-iced-latte', name: 'Iced Latte', price: 26, dietary: ['halal', 'vegetarian'] },
              { id: 'boho-ice-tea', name: 'Ice Tea', price: 27, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'boho-bissap', name: 'Bissap (Hibiscus Iced Tea)', price: 25, dietary: ['halal', 'vegan', 'gluten-free'] }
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
        tag: 'Fair Specialty Brunch',
        tagColor: 'money',
        tone: 'good',
        description:
          'Clear printed brunch pricing (~65–95 MAD/person) with credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Modern Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Clean open espresso bar and fresh-cut smoothie bowl prep—reliable for sensitive stomachs.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Healthy International Cafe',
        tagColor: 'food',
        tone: 'good',
        description:
          'Contemporary sourdough brunch and matcha cafe rather than traditional Moroccan dining; dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Calm, A/C & Laptop Plugs',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Bright, step-free indoor cafe with fiber Wi-Fi, A/C, and power outlets; fills up by late morning.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Unhurried Nomad Spot',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Friendly English- and French-speaking baristas who welcome guests staying for work or reading.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-11',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['couple', 'friends', 'solo', 'family', 'kids-friendly'],
      mealTypes: ['afternoon-tea', 'snack'],
      experienceTypes: ['cafes-tea', 'traditional', 'bakery'],
      foodStyles: ['Cafe & Pastry', 'Moroccan'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'social-collector', 'first-timer', 'culture'],
      vibeTags: ['authentic', 'sunset-view', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 4.5,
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
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'afternoon-tea',
        'snack',
        'traditional',
        'cafes-tea',
        'cafe-pastry',
        'tea',
        'terrace',
        'sunset-view',
        'medina',
        'beach',
        'family',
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

    // ── 3. UI ──
    ui: {
      name: 'Café Maure',
      neighborhood: 'Kasbah des Oudaïas',
      description:
        'Nestled beautifully within the historic stone fortress walls of the Kasbah, this famous open-air terrace café features blue and white tiled seating, traditional mint tea, and almond pastries with river views.',
      customStory:
        'Perched on the cliffside battlements within the 12th-century Almohad Kasbah of the Udayas, Café Maure is Rabat’s most iconic open-air tea salon overlooking the Bouregreg estuary.',
      tip: 'Pick pastries directly from the brass tray cart at the entrance before sitting down, and bring small cash bills.',
      badge: 'local-favorite',
      bestDishes: [
        'Traditional Mint Tea',
        'Kaab el Ghazal (Gazelle Horns)',
        'Traditional Almond Ghriba'
      ],
      pros: [
        'Iconic river and sea panoramas from the ancient Kasbah fortress walls',
        'Classic mint tea poured from silver teapots paired with fresh artisanal pastries',
        'Enchanting Andalusian Garden pathway approach filled with flowers and orange trees'
      ],
      cons: [
        'Payment is strictly cash with no printed receipts',
        'Can get congested during mid-afternoon tourist tour groups'
      ],
      knowBeforeYouGo: [
        'Strictly cash only (no cards or printed itemized receipts); confirm cookie price per piece at the cart.',
        'Does not serve full meals—mint tea, coffee, and Moroccan pastries only.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early evening around 18:00 for sunset over the estuary',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Kasbah des Oudaïas, Rue Bahr, Rabat 10000, Morocco',
        lat: 34.03225,
        lng: -6.83592
      },
      googleRating: 4.3,
      googleReviewCount: 3600,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 1450,
      theforkRating: 4.1,
      theforkReviewCount: 280,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 3600,
      openTime: '09:00',
      closeTime: '20:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '20:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 09:00–20:00 (dusk closure varies slightly in winter).',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Maure+Kasbah+Udayas+Rabat',
      reservationMethod: ['walk-in'],
      reservationContact: '+212537730000',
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
            id: 'maure-drinks',
            title: 'Hot Drinks (Cash Only, No Kitchen)',
            description: 'Historic self-service terrace tea salon; no savory meals served. Carry small coins.',
            items: [
              { id: 'traditional-mint-tea-glass-pot', name: 'Traditional Moroccan Mint Tea', price: 15, isSignature: true, description: 'Steaming gunpowder green tea with fresh spearmint.', portionNotes: 'Indicative cash-only counter price (~15 MAD).', dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'maure-moroccan-coffee', name: 'Moroccan Coffee (Nouss-Nouss / Spiced Black)', price: 18, description: 'Hot coffee served in a glass.', portionNotes: 'Indicative price (~15–20 MAD); confirm at counter.', dietary: ['halal', 'vegetarian', 'gluten-free'] }
            ]
          },
          {
            id: 'tea-salon-almond-pastries',
            title: 'Almond Pastries (Sold Per Piece)',
            items: [
              { id: 'kaab-el-ghazal-gazelle-horns', name: 'Kaab el Ghazal (Gazelle Horns)', price: 7, isSignature: true, description: 'Crescent almond-paste pastry scented with orange blossom.', portionNotes: 'Indicative price per piece (3–8 MAD pastry range); confirm price before taking from tray.', dietary: ['halal', 'vegetarian'] },
              { id: 'assorted-almond-ghriba-cookies', name: 'Assorted Almond Ghriba & Honey Cookies', price: 5, description: 'Traditional almond, sesame, and honey cookies selected at the entrance cart.', portionNotes: 'Indicative price per piece (3–8 MAD range).', dietary: ['halal', 'vegetarian'] },
              { id: 'maure-briouate-almond', name: 'Almond & Honey Briouate', price: 6, description: 'Crisp triangular warqa pastry dipped in orange-blossom honey.', portionNotes: 'Indicative price per piece (3–8 MAD range).', dietary: ['halal', 'vegetarian'] }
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
        tag: 'Cash Only, No Receipt',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Inexpensive tea and cookies (~30–50 MAD total), though strictly cash with no printed receipts—ask pastry prices upfront.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Boiling Tea & Dry Pastries',
        tagColor: 'water',
        tone: 'good',
        description:
          'High daily turnover keeps tea boiling hot and almond cookies fresh.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Iconic Rabat Tea Ritual',
        tagColor: 'food',
        tone: 'good',
        description:
          'Classic Moroccan mint tea and traditional almond pastries served in a 12th-century fortress courtyard; dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Scenic & Bustling Terrace',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Unmatched Bouregreg estuary views from blue-and-white tiled banquettes; gets crowded midday with tour groups.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Casual Walk-In Counter',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Fast, casual tea-tray service; select your pastries at the entrance cart before taking a terrace seat.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-12',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'kids-friendly', 'friends', 'couple'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'quiet-mystic', 'culture', 'foodie'],
      vibeTags: ['authentic', 'quiet', 'step-free', 'hidden-gem'],
      crowdLevel: 'balanced'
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
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'vegan',
        'gluten-free',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'family',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
        'price-mid',
        'hidden-gem',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Kasr Al Assil',
      neighborhood: 'Tour Hassan / Hassan',
      description:
        'An authentic, highly-rated traditional Moroccan restaurant tucked along Rue Youssef Ibn Tachfine in Rabat’s quiet Quartier Administratif (Hassan). Loved by locals, families, and diplomats for unhurried home-style Rabat cooking — slow-simmered tagines, pastilla, rfissa, kefta au beurre, and Friday seven-vegetable couscous.',
      customStory:
        'Located in the quiet administrative quarter of Hassan, Kasr Al Assil is revered for pure, unpretentious Moroccan culinary heritage—drawing civil servants and diplomats for Friday couscous and fork-tender tagines.',
      tip: 'Carry Moroccan Dirhams (cash) as diners frequently note cash payment is preferred. The entrance on Rue Youssef Ibn Tachfine is understated—use GPS or call +212 537 72 18 18.',
      badge: 'local',
      bestDishes: [
        'Chicken Tagine with Olives & Lemon',
        'Meat Tagine with Apricots & Almonds',
        'Friday Couscous with Seven Vegetables & Tfaya',
        'Chicken Pastilla',
        'Kefta au Beurre'
      ],
      pros: [
        'Authentic home-style Moroccan flavors cooked to order without commercial shortcuts',
        'Calm, family-friendly dining room in Hassan completely free of street touts',
        'Strong quality-to-price ratio (typically 50–150 MAD per person)'
      ],
      cons: [
        'Card terminals are not always available — recent guests note cash (MAD) is preferred',
        'Discreet street facade on Rue Youssef Ibn Tachfine and modest dessert selection'
      ],
      knowBeforeYouGo: [
        'Bring cash in Moroccan dirhams as backup.',
        'Discreet entrance near Av. Moulay Hassan—follow exact GPS coordinates.'
      ],
      viewType: 'interior',
      languagesSpoken: ['French', 'Arabic', 'English'],
      bestTimeToVisit: 'Weekday lunches around 13:00 or Friday for traditional couscous',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: '39 Rue Youssef Ibn Tachfine (near Av. Moulay Hassan), Hassan, Rabat 10020',
        lat: 34.0130406,
        lng: -6.8306797
      },
      googleRating: 4.8,
      googleReviewCount: 1250,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 180,
      theforkRating: 4.3,
      theforkReviewCount: 95,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 1250,
      openTime: '12:30',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:30', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:30', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:30', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '12:30', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '12:30', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '12:30', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '12:30', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 12:30–22:00; special Ftour during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/maps/search/?api=1&query=Kasr+Al+Assil+39+Rue+Youssef+Ibn+Tachfine+Rabat',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212 5377-21818',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://www.instagram.com/restaurant_kasralassil/',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'entrees-salades',
            title: 'Entrées & Salades Marocaines (Starters & Salads)',
            description: 'Traditional cooked and fresh Moroccan sharing plates',
            items: [
              {
                id: 'ka-salade-marocaine',
                name: 'Assortiment de Salades Marocaines',
                localName: 'تشكيلة سلطات مغربية تقليدية (زعلوك، تكتوكة، خضار)',
                translations: {
                  ar: 'تشكيلة سلطات مغربية تقليدية (زعلوك، تكتوكة، جزر متبل)',
                  en: 'Assorted Moroccan sharing salads (zaalouk, taktouka, spiced carrots)',
                  es: 'Surtido de ensaladas marroquíes (zaalouk, taktouka, zanahorias especiadas)',
                  de: 'Gemischte marokkanische Vorspeisensalate (Zaalouk, Taktouka, gewürzte Karotten)'
                },
                price: 45,
                dietary: ['vegetarian', 'vegan', 'halal', 'gluten-free']
              },
              {
                id: 'ka-briouates-assorties',
                name: 'Briouates Assorties (Viande, Poulet ou Fromage)',
                localName: 'بريوات مقرمشة محشوة باللحم المفروم أو الدجاج أو الجبن',
                translations: {
                  ar: 'بريوات مقرمشة محشوة باللحم المفروم أو الدجاج أو الجبن',
                  en: 'Crispy filo parcels filled with spiced minced beef, chicken, or cheese',
                  es: 'Briouates crujientes rellenos de carne especiada, pollo o queso',
                  de: 'Knusprige Teigtaschen gefüllt mit gewürztem Rindfleisch, Hähnchen oder Käse'
                },
                price: 55,
                dietary: ['halal']
              },
              {
                id: 'ka-harira-marocaine',
                name: 'Harira Traditionnelle',
                localName: 'حريرة مغربية تقليدية بالتمر والشباكية',
                translations: {
                  ar: 'حريرة مغربية تقليدية',
                  en: 'Traditional tomato, lentil, and chickpea soup with fresh herbs',
                  es: 'Sopa tradicional marroquí de tomate, lentejas y garbanzos',
                  de: 'Traditionelle marokkanische Harira-Suppe mit Linsen und Kichererbsen'
                },
                price: 35,
                dietary: ['vegetarian', 'halal']
              }
            ]
          },
          {
            id: 'tagines-couscous',
            title: 'Tagines & Couscous Traditionnels',
            description: 'Slow-simmered clay-pot classics and Friday couscous',
            items: [
              {
                id: 'ka-tagine-poulet-citron',
                name: 'Tagine de Poulet aux Olives & Citron Confit',
                localName: 'طاجين الدجاج بالزيتون والحامض المصير',
                translations: {
                  ar: 'طاجين الدجاج بالزيتون والحامض المصير',
                  en: 'Slow-cooked free-range chicken tagine with preserved lemon and olives',
                  es: 'Tajín de pollo a fuego lento con limón encurtido y aceitunas',
                  de: 'Geschmortes Hähnchen-Tajine mit eingelegten Zitronen und Oliven'
                },
                price: 95,
                isSignature: true,
                dietary: ['halal', 'gluten-free']
              },
              {
                id: 'ka-tagine-viande-pruneaux',
                name: 'Tagine de Bœuf aux Abricots, Pruneaux & Amandes',
                localName: 'طاجين اللحم بالمشمش والبرقوق المعسل واللوز المحمص',
                translations: {
                  ar: 'طاجين اللحم بالمشمش والبرقوق واللوز المحمص',
                  en: 'Tender beef or lamb tagine with caramelized apricots, prunes, and toasted almonds',
                  es: 'Tajín de ternera con albaricoques, ciruelas caramelizadas y almendras tostadas',
                  de: 'Zartes Rindfleisch-Tajine mit Aprikosen, Pflaumen und gerösteten Mandeln'
                },
                price: 115,
                isSignature: true,
                dietary: ['halal', 'gluten-free']
              },
              {
                id: 'ka-couscous-vendredi',
                name: 'Couscous Royal aux Sept Légumes & Tfaya (Vendredi)',
                localName: 'كسكس بالسبع خضار والتفاية (طبق يوم الجمعة)',
                translations: {
                  ar: 'كسكس تقليدي بالسبع خضار والبصل المعسل بالزبيب (تفاية)',
                  en: 'Traditional seven-vegetable couscous with caramelized onions and raisins (tfaya)',
                  es: 'Cuscús tradicional de siete verduras con cebolla caramelizada y pasas (tfaya)',
                  de: 'Traditionelles Sieben-Gemüse-Couscous mit karamellisierten Zwiebeln und Rosinen'
                },
                price: 105,
                isSignature: true,
                dietary: ['halal'],
                portionNotes: 'Spécialité du vendredi (Vendredi midi)'
              },
              {
                id: 'ka-tagine-legumes',
                name: 'Tagine Végétarien aux Légumes de Saison',
                localName: 'طاجين الخضار الموسمية بالأعشاب المغربية',
                translations: {
                  ar: 'طاجين الخضار الموسمية بالأعشاب المغربية',
                  en: 'Seasonal vegetable tagine simmered with saffron, ginger, and preserved lemon',
                  es: 'Tajín vegetariano de verduras de temporada con azafrán y jengibre',
                  de: 'Vegetarisches Tajine mit Saisongemüse, Safran und Ingwer'
                },
                price: 80,
                dietary: ['vegetarian', 'vegan', 'halal', 'gluten-free']
              }
            ]
          },
          {
            id: 'specialites-grillades',
            title: 'Spécialités Maison & Grillades (House Specialties)',
            description: 'Signature Rabat family recipes prepared to order',
            items: [
              {
                id: 'ka-pastilla-poulet',
                name: 'Pastilla au Poulet & Amandes',
                localName: 'بسطيلة تقليدية بالدجاج واللوز والقرفة',
                translations: {
                  ar: 'بسطيلة تقليدية بالدجاج واللوز والقرفة',
                  en: 'Flaky warqa pastry pie layered with saffron chicken, toasted almonds, and cinnamon',
                  es: 'Pastilla crujiente de pollo al azafrán, almendras tostadas y canela',
                  de: 'Blätterteig-Pastilla mit Safran-Hähnchen, gerösteten Mandeln und Zimt'
                },
                price: 110,
                isSignature: true,
                dietary: ['halal']
              },
              {
                id: 'ka-rfissa-poulet',
                name: 'Rfissa Traditionnelle au Poulet',
                localName: 'رفيسة مغربية تقليدية بالدجاج البلدي والعدس والحلبة',
                translations: {
                  ar: 'رفيسة مغربية تقليدية بالدجاج والعدس والملوي',
                  en: 'Shredded msemen pastry soaked in spiced chicken, lentil, and fenugreek broth',
                  es: 'Rfissa tradicional con pollo especiado, lentejas y caldo de alholva',
                  de: 'Traditionelle Rfissa mit gewürztem Hähnchen, Linsen und Bockshornklee-Brühe'
                },
                price: 110,
                dietary: ['halal']
              },
              {
                id: 'ka-kefta-beurre',
                name: 'Kefta au Beurre & Brochettes Mixtes',
                localName: 'كفتة بالزبدة وأسياخ مشوية على الفحم',
                translations: {
                  ar: 'كفتة بالزبدة وأسياخ مشوية متبلة بالكمون والبابريكا',
                  en: 'Spiced grilled meatballs finished with butter and charcoal-grilled skewers',
                  es: 'Kefta a la mantequilla y brochetas mixtas a la parrilla',
                  de: 'Gewürzte Kefta-Bällchen in Butter mit gemischten Grillspießen'
                },
                price: 100,
                isSignature: true,
                dietary: ['halal', 'gluten-free']
              },
              {
                id: 'ka-seffa-medfouna',
                name: 'Seffa Medfouna',
                localName: 'سفة مدفونة بالشعرية والدجاج واللوز',
                translations: {
                  ar: 'سفة مدفونة بالشعرية والدجاج واللوز والسكر',
                  en: 'Steamed sweet-and-savory vermicelli hiding spiced braised chicken and almonds',
                  es: 'Seffa Medfouna: fideos al vapor con pollo especiado, almendras y canela',
                  de: 'Seffa Medfouna: gedämpfte Fadennudeln mit geschmortem Hähnchen und Mandeln'
                },
                price: 95,
                dietary: ['halal']
              }
            ]
          },
          {
            id: 'desserts-boissons',
            title: 'Desserts & Thé à la Menthe (Desserts & Tea)',
            description: 'Classic Moroccan sweets, fruit, and dry beverages',
            items: [
              {
                id: 'ka-jawhara-pastries',
                name: 'Jawhara (Pastilla au Lait) & Pâtisseries Marocaines',
                localName: 'جوهرة (بسطيلة بالحليب) وحلويات مغربية باللوز',
                translations: {
                  ar: 'جوهرة مقرمشة بكريمة ماء الزهر وحلويات اللوز',
                  en: 'Crisp fried warqa layered with orange-blossom milk cream and almond pastries',
                  es: 'Jawhara crujiente con crema de leche al azahar y dulces de almendra',
                  de: 'Knusprige Jawhara mit Orangenblüten-Milchcreme und Mandelgebäck'
                },
                price: 45,
                dietary: ['vegetarian', 'halal']
              },
              {
                id: 'ka-the-menthe',
                name: 'Thé à la Menthe Marocain',
                localName: 'شاي مغربي بالنعناع الطازج',
                translations: {
                  ar: 'أتاي مغربي بالنعناع الطازج',
                  en: 'Traditional Moroccan gunpowder green tea brewed with fresh spearmint',
                  es: 'Té verde marroquí tradicional con menta fresca',
                  de: 'Traditioneller marokkanischer Minztee'
                },
                price: 20,
                dietary: ['vegetarian', 'vegan', 'halal', 'gluten-free']
              },
              {
                id: 'ka-jus-orange',
                name: 'Jus d’Orange Frais Pressé & Eau Minérale',
                localName: 'عصير برتقال طازج معصور',
                translations: {
                  ar: 'عصير برتقال طازج معصور',
                  en: 'Freshly squeezed Moroccan orange juice',
                  es: 'Zumo de naranja marroquí recién exprimido',
                  de: 'Frisch gepresster marokkanischer Orangensaft'
                },
                price: 25,
                dietary: ['vegetarian', 'vegan', 'halal', 'gluten-free']
              }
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
        tag: 'Bring Cash',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Honest ~50–150 MAD home-style pricing with zero tourist markups, though recent diners note cash (MAD) is often required.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Strictly dry, halal-certified home-style kitchen favored by Rabat civil servants and families for fresh preparation.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Home Recipes',
        tagColor: 'food',
        tone: 'good',
        description:
          'Authentic slow-cooked tagines, pastilla, rfissa, and Friday couscous prepared without commercial shortcuts.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Hassan',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Calm indoor dining room in the Quartier Administratif away from medina touts; understated entrance off Av. Moulay Hassan.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Warm Service',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Warm, welcoming staff speaking Arabic, French, and English; dishes are cooked fresh with ~10–15 min waits.',
        state: 'verified'
      }
    ],
    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 4.8, maxRating: 5, reviewCount: 1200 }
      ],
      reviews: [
        {
          id: 'kaa-rev-1',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-09-23',
          source: 'Google Maps',
          rating: 5,
          sentiment: 'good',
          tags: ['Moroccan Cuisine', 'Flavor', 'Authenticity'],
          text: "The food was absolutely delicious, beautifully prepared, and bursting with authentic Moroccan flavors. Every dish felt thoughtfully crafted and incredibly satisfying."
        },
        {
          id: 'kaa-rev-2',
          author: 'Wanderlog Traveler',
          gender: 'other',
          postedDate: '2026-08-16',
          source: 'Wanderlog',
          rating: 5,
          sentiment: 'good',
          tags: ['Tagine', 'Seffa', 'Portions'],
          text: "The tagine was fresh and the seffa medfouna had really good flavor. Portions were generous too."
        },
        {
          id: 'kaa-rev-3',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-10-10',
          source: 'Restaurant Guru',
          rating: 5,
          sentiment: 'good',
          tags: ['Hospitality', 'Service', 'Cash Only'],
          text: "From the moment we arrived, we were welcomed with genuine warmth, professionalism, and outstanding hospitality. Note that Friday couscous is popular and payment is cash only."
        }
      ]
    }
  },

  {
    id: 'e-rabat-13',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'seafood', 'romantic'],
      foodStyles: ['Seafood', 'Mediterranean', 'International'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'social-collector', 'romantic'],
      vibeTags: ['sunset-view', 'step-free', 'relaxed'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 36,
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
        'family',
        'couple',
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

    // ── 3. UI ──
    ui: {
      name: 'Al Marsa',
      neighborhood: 'Tour Hassan / Hassan',
      description:
        'A sophisticated marina restaurant across the Bouregreg river from Tour Hassan, divided into two concepts sharing one name: one half serves Spanish seafood and paellas, and the other specializes in refined Japanese sushi.',
      customStory:
        'Commanding prime real estate on the Bouregreg Marina quayside across from Tour Hassan and the Kasbah, Al Marsa is operated by veteran fish purveyors offering both Spanish paellas and pristine Japanese sashimi.',
      tip: 'Run by seafood wholesalers, guaranteeing super-fresh fish. Grab outdoor terrace seating overlooking the yachts.',
      badge: 'splurge',
      bestDishes: [
        'Seafood Paella',
        'Fresh Sushi & Sashimi Boat',
        'Salt-Baked Whole Fish'
      ],
      pros: [
        'Exceptional seafood freshness directly sourced from top Atlantic docks',
        'Spacious dockside terrace with unobstructed yacht and marina vistas',
        'Dual menu combining Spanish paellas and Japanese sushi rolls'
      ],
      cons: [
        'Premium pricing reflects the upscale marina location',
        'Terrace can become breezy in the late afternoon'
      ],
      knowBeforeYouGo: [
        'Located on the Bouregreg Marina quayside across the Hassan II bridge.',
        'Credit cards accepted; step-free marina promenade access and easy parking.'
      ],
      viewType: 'marina',
      languagesSpoken: ['French', 'Spanish', 'English', 'Arabic'],
      bestTimeToVisit: 'Early evening around 18:30 for sunset over the marina',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Marina Bouregreg, Quai des Créateurs, Rabat-Salé 10000, Morocco',
        lat: 34.02912,
        lng: -6.82745
      },
      googleRating: 4.3,
      googleReviewCount: 1620,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 580,
      theforkRating: 4.2,
      theforkReviewCount: 310,
      restaurantguruRating: 4.3,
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
      seasonalHoursNote: 'Open daily 12:00–23:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Al+Marsa+Marina+Rabat',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212537845858',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'spanish-seafood-sushi-bar',
            title: 'Spanish Seafood & Sushi Bar',
            items: [
              { id: 'seafood-paella-for-2', name: 'Seafood Paella (for 2)', price: 420, description: 'Saffron-infused bomba rice with Atlantic prawns, clams, mussels, and calamari.' },
              { id: 'fresh-sushi-sashimi-boat', name: 'Fresh Sushi & Sashimi Boat', price: 310, description: 'Chef’s assorted salmon, tuna, and sea bass sashimi and nigiri.' },
              { id: 'salt-baked-whole-fish', name: 'Salt-Baked Whole Fish', price: 290, description: 'Daily Atlantic catch baked under sea salt crust.' }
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
        tag: 'Marina Splurge, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Premium marina pricing (~350–450 MAD/person with drinks); itemized printed menus and credit cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Wholesaler-Fresh Fish',
        tagColor: 'water',
        tone: 'good',
        description:
          'Operated by seafood wholesalers with direct Atlantic supply—high confidence for raw sashimi and shellfish.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Spanish & Japanese Seafood',
        tagColor: 'food',
        tone: 'good',
        description:
          'Dual Spanish seafood and Japanese sushi wings rather than traditional Moroccan tagines; licensed full bar.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Yacht Marina Terrace',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Sleek step-free dockside terrace with A/C indoors, Wi-Fi, and easy parking; bring a layer for estuary breezes.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Polished & Multilingual',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Attentive multilingual staff (French, Spanish, English, Arabic); book ahead for weekend dinner terrace tables.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },
  {
    id: 'e-rabat-14',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'friends', 'solo'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'lounge'],
      foodStyles: ['Moroccan', 'French-Moroccan', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'social-collector', 'culture', 'foodie'],
      vibeTags: ['authentic', 'intimate', 'step-free', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
      hasParking: false,
      nearMedina: true,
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
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'traditional',
        'wifi',
        'ac',
        'medina',
        'wheelchair-accessible',
        'step-free',
        'fine',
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
      name: 'Le Petit Beur',
      neighborhood: 'Centre-Ville',
      description:
        'Also known as Dar Tagine, this classic downtown institution marries authentic Moroccan gastronomy with French bistro details. Features pretty tiled walls, painted ceilings, and a long zellige bar.',
      customStory:
        'An enduring Centre-Ville institution off Avenue Allal Ben Abdallah, Le Petit Beur pairs ornate woodwork and zellige mosaics with classic Moroccan feast dishes and fine local wines.',
      tip: 'Their Seafood Pastilla is legendary in Rabat. Order it with a bowl of comforting Harira soup.',
      badge: 'local-favorite',
      bestDishes: [
        'Seafood Pastilla',
        'Harira Soup',
        'Plum and Almond Lamb Tagine'
      ],
      pros: [
        'Superb pastilla with crisp pastry layers and rich spice balance',
        'Full wine list featuring fine Moroccan vineyard labels',
        'Atmospheric dining room with traditional zellige tiles and warm ambient lighting'
      ],
      cons: [
        'Service can slow down when the room is packed at peak dinner hour',
        'Tables are closely spaced in the historic room'
      ],
      knowBeforeYouGo: [
        'Serves Moroccan wine and beer alongside halal-prepared dishes.',
        'Step-free ground floor, A/C, and credit cards accepted.'
      ],
      viewType: 'interior',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Lunch around 13:00 for quiet',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '8 Rue de Damas, Centre-Ville, Rabat 10000, Morocco',
        lat: 34.01791,
        lng: -6.83542
      },
      googleRating: 4.4,
      googleReviewCount: 980,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 420,
      theforkRating: 4.3,
      theforkReviewCount: 190,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 980,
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
      seasonalHoursNote: 'Open daily 12:00–23:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Petit+Beur+Rabat',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212537731322',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'bistro-moroccan-classics',
            title: 'Bistro Moroccan Classics',
            items: [
              { id: 'seafood-pastilla', name: 'Seafood Pastilla', price: 135, description: 'Crisp warqa pastry filled with Atlantic white fish, calamari, prawns, and vermicelli.' },
              { id: 'plum-almond-lamb-tagine', name: 'Plum & Almond Lamb Tagine', price: 145, description: 'Slow-cooked lamb glazed with sweet prunes and toasted almonds.' },
              { id: 'harira-soup', name: 'Harira Soup', price: 45, description: 'Velvety traditional tomato, lentil, and chickpea soup.' }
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
        tag: 'Mid-Range, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Transparent printed menus (~140–220 MAD/person with wine); credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Longstanding Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Decades-old downtown staple praised for hot seafood pastilla, harira, and clean dining salons.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Classic Rabat Heritage',
        tagColor: 'food',
        tone: 'good',
        description:
          'Authentic Moroccan pastillas and tagines paired with French bistro wine service.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Cozy Zellige Salon',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Warm, intimate tile-clad dining room with A/C and step-free access; tables sit close together at peak dinner hours.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Polite, Slower When Full',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Experienced bilingual servers; pacing slows slightly when full around 20:30.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-15',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends'],
      mealTypes: ['breakfast', 'afternoon-tea', 'flexible'],
      experienceTypes: ['bakery', 'cafes-tea', 'traditional', 'hidden-gem'],
      foodStyles: ['Cafe & Pastry', 'Moroccan'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'budget', 'culture', 'foodie'],
      vibeTags: ['authentic', 'hidden-gem', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: true,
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
        'breakfast',
        'afternoon-tea',
        'traditional',
        'cafe-pastry',
        'ac',
        'medina',
        'delivery',
        'budget',
        'price-budget',
        'hidden-gem',
        'local-favorite',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Maison Sekouri',
      neighborhood: 'Médina Ancienne',
      description:
        "A famous traditional Moroccan pastry shop founded in 1974 right by the Marché Central, currently run by two sisters. Known for offering Rabat's finest hand-baked chebakia, tartlets, and classic almond treats.",
      customStory:
        'Established in 1974 by the Marché Central, Maison Sekouri is revered by generations of Rabatis for pure almond chebakia, orange-blossom honey briouats, and delicate gazelle horns.',
      tip: 'Strictly a takeaway pastry counter—visit before major holidays or Ramadan to pick up gift boxes of pure honey-almond pastries.',
      badge: 'hidden-gem',
      bestDishes: [
        'Handmade Chebakia',
        'Savoury and Sweet Tartlets',
        'Assorted Almond Pastries'
      ],
      pros: [
        "Rabat's gold standard for handmade traditional Moroccan pastries",
        'Real honey and premium almond paste used without cheap sugar syrups',
        'Beautiful gift boxes packaged for travel or celebratory occasions'
      ],
      cons: [
        'No sit-down dine-in service; strictly boutique counter takeaway',
        'Expect lengthy lines right before Ramadan and festive holidays'
      ],
      knowBeforeYouGo: [
        'Takeaway counter only—no sit-down tables.',
        'Cash only in Moroccan dirhams.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Early morning for fresh baked trays',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Marché Central, Boulevard Hassan II, Médina Ancienne, Rabat 10000',
        lat: 34.02075,
        lng: -6.83788
      },
      googleRating: 4.7,
      googleReviewCount: 280,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 85,
      theforkRating: 4.6,
      theforkReviewCount: 40,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 280,
      openTime: '08:00',
      closeTime: '20:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '20:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '20:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '20:00', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '20:00', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '20:00', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '20:00', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '20:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 08:00–20:00; peak queues ahead of Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Maison+Sekouri+Rabat',
      reservationMethod: ['walk-in'],
      reservationContact: '+212537731212',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'artisanal-moroccan-confectionery',
            title: 'Artisanal Moroccan Confectionery',
            items: [
              { id: 'handmade-honey-chebakia-500g-box', name: 'Handmade Honey Chebakia (500g Box)', price: 75, description: 'Sesame-coated flower pastries glazed in pure orange-blossom honey.' },
              { id: 'assorted-almond-pastries-500g-box', name: 'Assorted Almond Pastries (500g Box)', price: 110, description: 'Kaab el ghazal, almond briouats, and feqqas.' },
              { id: 'savory-sweet-tartlets-assorted', name: 'Savory & Sweet Tartlets (Assorted)', price: 45, description: 'Individual freshly baked tartlets and miniature quiches.' }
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
        tag: 'Transparent By-Weight Pricing',
        tagColor: 'money',
        tone: 'good',
        description:
          'Priced fairly by weight for pure-almond and real-honey quality (~50–110 MAD per box); strictly cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Legacy Bakery',
        tagColor: 'water',
        tone: 'good',
        description:
          'Spotless display counters with daily fresh batches since 1974.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: '1974 Heritage Pastries',
        tagColor: 'food',
        tone: 'good',
        description:
          'Uncompromising authentic Moroccan confectionery without cheap corn syrups; halal-certified and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Takeaway Counter Only',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Air-conditioned pastry boutique with zero sit-down tables—expect lines during Ramadan.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fast Counter Packaging',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Polite French/Darija service wrapping travel-ready gift boxes quickly.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-16',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'couple', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'brunch'],
      experienceTypes: ['cafes-tea', 'casual', 'bistro'],
      foodStyles: ['French-Moroccan', 'Mediterranean', 'Cafe & Pastry'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'foodie', 'first-timer', 'culture'],
      vibeTags: ['courtyard', 'shaded', 'step-free', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 14,
      isHalal: false,
      halalStatus: 'non-halal',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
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
      closedDays: ['sunday', 'monday'],
      seatingTypes: ['indoor', 'garden'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'vegetarian',
        'alcohol',
        'brunch',
        'lunch',
        'dinner',
        'cafes-tea',
        'cafe-pastry',
        'live-music',
        'courtyard',
        'wifi',
        'ac',
        'delivery',
        'family',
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

    // ── 3. UI ──
    ui: {
      name: 'Ty Potes',
      neighborhood: 'Tour Hassan / Hassan',
      description:
        'A lovely French-style garden café and restaurant at 11 Rue Ghafsa in the Hassan district. Highly regarded for sweet crepes, Breton buckwheat galettes, imported cheeses, and its leafy courtyard.',
      customStory:
        'Tucked behind a leafy courtyard at 11 Rue Ghafsa in Hassan, Ty Potes brings authentic Breton buckwheat galettes, imported cheeses, cider, and warm French bistro charm to central Rabat.',
      tip: 'Closed Sundays and Mondays! Tue–Wed open for lunch only (12:00–14:30); Thu–Sat open for both lunch (12:00–14:30) and dinner (18:30–22:00). Note that non-halal pork charcuterie is served alongside halal-friendly options.',
      badge: 'local-favorite',
      bestDishes: [
        'Salted Caramel Sweet Crepe',
        'Savoyard Buckwheat Galette',
        'European Cheese Board'
      ],
      pros: [
        'Authentic Breton buckwheat galettes and sweet salted-butter caramel crêpes',
        'Peaceful, verdant garden courtyard with lush foliage and relaxed seating',
        'Fine French epicerie counter with imported cheeses, jams, and gourmet goods'
      ],
      cons: [
        'Closed Sundays & Mondays and split Tue–Sat service hours',
        'Non-halal items on menu (pork charcuterie served alongside vegetarian/fish options)'
      ],
      knowBeforeYouGo: [
        'Closed Sundays and Mondays; Tue–Wed lunch only (12:00–14:30), Thu–Sat 12:00–14:30 & 18:30–22:00.',
        'Serves pork charcuterie and alcohol (marked non-halal).'
      ],
      viewType: 'garden',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Saturday lunch around 13:00 in the garden',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '11 Rue Ghafsa, Hassan, Rabat 10000, Morocco',
        lat: 34.01525,
        lng: -6.83295
      },
      googleRating: 4.5,
      googleReviewCount: 774,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 340,
      theforkRating: 4.2,
      theforkReviewCount: 160,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 1120,
      openTime: '12:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '00:00', closeTime: '00:00', isClosed: true },
        { day: 'Tuesday', openTime: '12:00', closeTime: '14:30', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '14:30', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '00:00', closeTime: '00:00', isClosed: true }
      ],
      seasonalHoursNote: 'Closed Sun–Mon; Tue–Wed 12:00–14:30; Thu–Sat 12:00–14:30 & 18:30–22:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Ty+Potes+Rabat',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212537707965',
      bookingUrl: 'https://www.typotes.com',
      whatsappNumber: '',
      website: 'https://www.typotes.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'breton-galettes-crepes-epicerie',
            title: 'Breton Galettes, Crêpes & Epicerie',
            items: [
              { id: 'savoyard-buckwheat-galette', name: 'Savoyard Buckwheat Galette', price: 95, description: 'Gluten-free Breton buckwheat crêpe with melted mountain cheese and potatoes.' },
              { id: 'salted-caramel-sweet-crepe', name: 'Salted Caramel Sweet Crêpe', price: 55, description: 'Warm wheat crêpe drizzled with homemade salted-butter caramel.' },
              { id: 'european-cheese-board', name: 'European Cheese Board', price: 145, description: 'Curated French artisanal cheeses with crusty baguette and fig jam.' }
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
        tag: 'Fair Bistro, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Transparent printed bistro pricing (~110–180 MAD/person); credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean French Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Spotless courtyard cafe using fresh imported cheeses and made-to-order crêpes.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Breton Crêperie (Non-Halal)',
        tagColor: 'food',
        tone: 'caution',
        description:
          'Authentic French crêpes and galettes; serves alcohol and pork charcuterie alongside vegetarian options (not halal-exclusive).',
        state: 'caution'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Leafy Hassan Garden',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Tranquil tree-shaded patio with step-free access, Wi-Fi, and A/C indoors.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Closed Sun–Mon / Split Hrs',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Warm French/English staff, but double-check the split lunch/dinner schedule and Sun–Mon closure.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-17',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly'],
      mealTypes: ['dinner'],
      experienceTypes: ['fine-dining', 'romantic', 'lounge'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'sensory-seeker', 'luxury', 'foodie', 'romantic'],
      vibeTags: ['romantic', 'live-music', 'step-free', 'tranquil'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 48,
      isHalal: true,
      halalStatus: 'halal-certified',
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'dinner',
        'late-night',
        'fine-dining',
        'traditional',
        'sunset-view',
        'live-music',
        'wifi',
        'ac',
        'parking',
        'family',
        'couple',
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

    // ── 3. UI ──
    ui: {
      name: 'Al Warda',
      neighborhood: 'Souissi',
      description:
        'The grand Moroccan fine-dining restaurant situated in the five-star Sofitel Rabat Jardin des Roses. Offers an inventive, refined take on classic Moroccan gastronomy in an opulent zellige-adorned dining room.',
      customStory:
        'The Moroccan gastronomic crown jewel of the Sofitel Jardin des Roses, Al Warda celebrates imperial palace dining with carved stucco cupolas and live Andalusian oud music.',
      tip: 'Excellent service overseen by Chef Fatima Zohra. Ideal for a celebratory, candle-lit traditional Moroccan dinner.',
      badge: 'splurge',
      bestDishes: [
        'Marrakesh Lamb Tanjia',
        'Royal Pigeon Pastilla',
        'Fine Moroccan Salads'
      ],
      pros: [
        'Haute Moroccan gastronomy executed with imperial palace grandeur',
        'Lyrical live acoustic lute (Oud) and soft violin accompaniment in the evenings',
        'Immaculate presentation of heritage pastillas and slow-simmered regional tagines'
      ],
      cons: [
        'Prestige pricing fitting for a 5-star palace hotel',
        'Formal smart-casual dress code expected in the evening'
      ],
      knowBeforeYouGo: [
        'Dinner only (19:00–00:00); smart-casual evening attire recommended.',
        'Valet parking, full wheelchair access, and credit cards accepted.'
      ],
      viewType: 'garden',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Evening around 19:30 for live Andalusian music and dinner',
      averageWaitMinutes: 0,
      exactAddressAndCoordinates: {
        address: 'Sofitel Rabat Jardin des Roses, Impasse Souissi, Souissi, Rabat 10000',
        lat: 34.00412,
        lng: -6.82855
      },
      googleRating: 4.6,
      googleReviewCount: 480,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 310,
      theforkRating: 4.6,
      theforkReviewCount: 220,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 480,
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
      seasonalHoursNote: 'Open evenings 19:00–00:00; grand Ftour buffets during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Al+Warda+Sofitel+Rabat',
      reservationMethod: ['online', 'phone'],
      reservationContact: '+212537675656',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'haute-moroccan-gastronomy',
            title: 'Haute Moroccan Gastronomy',
            items: [
              { id: 'royal-pigeon-pastilla', name: 'Royal Pigeon Pastilla', price: 210, description: 'Delicate flaky warqa pie with spiced pigeon, roasted almonds, and cinnamon.' },
              { id: 'marrakesh-lamb-tanjia', name: 'Marrakesh Lamb Tanjia', price: 320, description: 'Slow-cooked lamb shank infused with preserved lemon, smen, and saffron.' },
              { id: 'fine-moroccan-salads-tasting', name: 'Fine Moroccan Salads Tasting', price: 165, description: 'Chef’s platter of refined zaalouk, taktouka, and spiced market vegetables.' }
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
        tag: '5-Star Splurge, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Prestige palace pricing (~450–650 MAD/person with drinks); itemized billing and major credit cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: '5-Star Halal Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Strict Sofitel culinary hygiene protocols using halal-certified meats and fresh market ingredients.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Haute Imperial Moroccan',
        tagColor: 'food',
        tone: 'good',
        description:
          'Elevated heritage recipes by Chef Fatima Zohra with Moroccan wines available separately.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Opulent & Accessible',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Grand zellige dining hall with live Oud music, A/C, Wi-Fi, valet parking, and full wheelchair accessibility.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'White-Glove Hotel Care',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Impeccable multilingual service; reserve ahead for evening tables.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-18',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'quiet-mystic', 'romantic', 'culture'],
      vibeTags: ['intimate', 'romantic', 'step-free', 'hidden-gem', 'tranquil'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 30,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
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
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'gluten-free',
        'dry',
        'lunch',
        'dinner',
        'fine-dining',
        'traditional',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'medina',
        'family',
        'couple',
        'wheelchair-accessible',
        'step-free',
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

    // ── 3. UI ──
    ui: {
      name: 'Dar El Kebira',
      neighborhood: 'Médina Ancienne',
      description:
        'A highly luxurious riad dining experience inside a masterfully restored residence at 1 Impasse Belghazi off Rue des Consuls. Patrons enjoy traditional Moroccan dishes prepared with premium ingredients around a monumental fireplace.',
      customStory:
        'Set within a noble residence tucked off historic Rue des Consuls, Dar El Kebira offers discreet butler-level hospitality around carved cedar archways and a monumental winter fireplace.',
      tip: 'Located at 1 Impasse Belghazi (Ferrane Znaki, Rue des Consuls). Reserve ahead via darelkebira.ma or +212 537 72 49 06.',
      badge: 'splurge',
      bestDishes: [
        'Chicken Rfissa with Tride',
        'Royal Lamb Couscous',
        'Sweet Almond Knafa'
      ],
      pros: [
        'Stunning historic riad architecture with intricate zellige tilework and fireplace',
        'Superb culinary execution of signature dishes like Pigeon Pastilla and Tride Rfissa',
        'Attentive, discreet butler-level hospitality with gluten-free & vegetarian care'
      ],
      cons: [
        'Reservations are mandatory given the boutique size of the dining courtyard',
        'Located in a pedestrian-only medina lane; brief walk from car drop-off'
      ],
      knowBeforeYouGo: [
        'Advance booking required (+212537724906 / contact@darelkebira.com).',
        'Halal-certified and dry; wheelchair-accessible ground dining.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Early evening around 18:30 for dinner by the fireplace',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '1 Impasse Belghazi, Ferrane Znaki, Rue des Consuls, Médina Ancienne, Rabat 10030',
        lat: 34.02781,
        lng: -6.83445
      },
      googleRating: 4.6,
      googleReviewCount: 310,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 240,
      theforkRating: 4.6,
      theforkReviewCount: 120,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 310,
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
      seasonalHoursNote: 'Open daily 12:00–23:00 by reservation.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+El+Kebira+Rabat',
      reservationMethod: ['phone', 'online', 'website', 'email'],
      reservationContact: '+212537724906',
      bookingUrl: 'https://www.darelkebira.ma',
      whatsappNumber: '+212666949336',
      website: 'https://www.darelkebira.ma',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'noble-riad-tasting-menu',
            title: 'Noble Riad Tasting Menu',
            items: [
              { id: 'chicken-rfissa-with-tride', name: 'Chicken Rfissa with Tride', price: 240, description: 'Slow-cooked free-range chicken with lentils and saffron over crisp shredded msemen.' },
              { id: 'royal-lamb-couscous', name: 'Royal Lamb Couscous', price: 250, description: 'Hand-rolled semolina with seven vegetables and caramelized tfaya.' },
              { id: 'sweet-almond-knafa', name: 'Sweet Almond Knafa', price: 110, description: 'Crisp shredded pastry layered with orange-blossom cream and toasted almonds.' }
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
        tag: 'Luxury Riad Rates, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Transparent upscale set-menu pricing (~280–350 MAD/person); credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Impeccable Riad Hygiene',
        tagColor: 'water',
        tone: 'good',
        description:
          'Spotless luxury residence kitchen offering vegetarian and gluten-free care on advance notice.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Heritage Palace Recipes',
        tagColor: 'food',
        tone: 'good',
        description:
          'Traditional celebratory Moroccan feasts (tride rfissa, royal couscous, knafa); halal-certified and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Serene, A/C & Step-Free',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Peaceful medina riad courtyard with fireplace, A/C, Wi-Fi, and accessible ground dining.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Reservation Mandatory',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Discreet, attentive butler-style hospitality—reserve ahead via darelkebira.ma or +212537724906.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-19',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'romantic', 'traditional', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'sensory-seeker', 'romantic', 'culture', 'foodie'],
      vibeTags: ['courtyard', 'tranquil', 'romantic', 'hidden-gem', 'shaded'],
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
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'garden', 'courtyard', 'rooftop'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'lunch',
        'dinner',
        'fine-dining',
        'traditional',
        'rooftop',
        'courtyard',
        'sunset-view',
        'wifi',
        'ac',
        'medina',
        'beach',
        'family',
        'couple',
        'fine',
        'price-premium',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Riad Kalaa Restaurant',
      neighborhood: 'Médina Ancienne',
      description:
        'Operating as Patio inside a stunning Arabo-Andalusian noble riad built in 1815 at 26 Rue Benzina. Combines generous Moroccan hospitality with refined Moroccan-Mediterranean dishes beside an orange-tree pool courtyard.',
      customStory:
        'Built in 1815 near the upper medina ramparts, Riad Kalaa features twin courtyards, banana palms, and a central plunge pool where guests savor saffron lamb shank and Moroccan wines.',
      tip: 'Book a table in their orange-tree poolside patio or rooftop terrace, and bring GPS for the narrow Rue Benzina approach.',
      badge: 'splurge',
      bestDishes: [
        'Saffron Lamb Shank',
        'Seafood Pastilla',
        'Orange Cinnamon Salad'
      ],
      pros: [
        'Enchanting 19th-century Arab-Andalusian riad patio framed by fruit trees and pool',
        'Well-curated Moroccan and Mediterranean fusion menu with fresh market seafood',
        'Quiet, romantic dinner atmosphere away from the bustling city'
      ],
      cons: [
        'Finding the entrance requires navigating narrow medina passageways',
        'Service operates at an unhurried, relaxed riad tempo'
      ],
      knowBeforeYouGo: [
        'Reserve ahead via rabatriads.com or +212537202028.',
        'Licensed to serve wine and beer.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['French', 'Spanish', 'English', 'Arabic'],
      bestTimeToVisit: 'Early evening around 18:30 for poolside dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '26 Rue Benzina, Médina Ancienne, Rabat 10000, Morocco',
        lat: 34.02891,
        lng: -6.83515
      },
      googleRating: 4.7,
      googleReviewCount: 260,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 190,
      theforkRating: 4.5,
      theforkReviewCount: 110,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 230,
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
      seasonalHoursNote: 'Open daily 07:30–22:30 across breakfast, lunch, and dinner.',
      googleMapsUrl: 'https://maps.google.com/?q=Riad+Kalaa+Rabat',
      reservationMethod: ['phone', 'online', 'website'],
      reservationContact: '+212537202028',
      bookingUrl: 'https://rabatriads.com',
      whatsappNumber: '',
      website: 'https://rabatriads.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'andalusian-courtyard-dining',
            title: 'Andalusian Courtyard Dining',
            items: [
              { id: 'saffron-lamb-shank', name: 'Saffron Lamb Shank', price: 220, description: 'Slow-braised lamb shank infused with saffron and prunes.' },
              { id: 'seafood-pastilla', name: 'Seafood Pastilla', price: 185, description: 'Flaky filo parcel filled with Atlantic seafood and vermicelli.' },
              { id: 'orange-cinnamon-salad', name: 'Orange Cinnamon Salad', price: 65, description: 'Chilled sliced Moroccan oranges dusted with cinnamon and blossom water.' }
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
        tag: 'Upscale Riad, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Transparent boutique riad pricing (~250–350 MAD/person with wine); credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Spotless Boutique Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Clean historic riad kitchen praised for fresh seafood pastilla and high-grade olive-oil preparation.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Moroccan-Mediterranean',
        tagColor: 'food',
        tone: 'good',
        description:
          'Refined traditional tagines and pastillas alongside Mediterranean lighter dishes; serves wine.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Orange-Tree Pool Patio',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Quiet 1815 courtyard oasis with A/C rooms and rooftop terrace; pedestrian medina lanes are narrow.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Unhurried Riad Tempo',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Warm multilingual hospitality (French, Spanish, English, Arabic) at a relaxed evening pace.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-20',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'street-food'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'history-weaver', 'social-collector', 'budget', 'culture'],
      vibeTags: ['authentic', 'hole-in-wall', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 3.5,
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
        'breakfast',
        'lunch',
        'dinner',
        'street-food',
        'traditional',
        'medina',
        'budget',
        'price-budget',
        'hole-in-wall',
        'local-favorite',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Restaurant La Libération',
      neighborhood: 'Médina Ancienne',
      description:
        'A long-running, authentic local diner at 256 Avenue Mohammed V in the old Medina. Utilitarian and bustling, it is trusted by locals for piping-hot bowls of harira, loubia (white beans), grilled sardines, and budget tagines.',
      customStory:
        'Facing busy Avenue Mohammed V in the Medina, La Libération has fed Rabati artisans and savvy budget travelers for decades with rich bowls of harira, loubia, and sizzling sardines.',
      tip: 'Order their thick harira soup or spiced white beans (loubia) with fresh khobz. Bring cash in small bills.',
      badge: 'local',
      bestDishes: [
        'Moroccan Harira',
        'Loubia (White Beans in Sauce)',
        'Kefta Tagine'
      ],
      pros: [
        'Rock-bottom prices for piping hot, authentic Moroccan everyday comfort food',
        'Thick, rich harira soup served with hard-boiled eggs and sweet chebakia',
        'No-nonsense, fast service right in the middle of the medina hustle'
      ],
      cons: [
        'Basic utilitarian diner setting with simple formica tables and no frills',
        'Cash only; can be very busy during lunch rush'
      ],
      knowBeforeYouGo: [
        'Located at 256 Avenue Mohammed V in the Medina (not Rue Souika).',
        'Cash only; limited English spoken.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Lunch around 13:00 or early evening harira break',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '256 Avenue Mohammed V, Médina Ancienne, Rabat 10030, Morocco',
        lat: 34.0236,
        lng: -6.83889
      },
      googleRating: 4.1,
      googleReviewCount: 532,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 140,
      theforkRating: 4.1,
      theforkReviewCount: 60,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 380,
      openTime: '08:00',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Sat–Thu 08:00–22:30, Fri 08:00–22:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+la+Liberation+Rabat',
      reservationMethod: ['walk-in'],
      reservationContact: '+212537700000',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'everyday-medina-comfort-food',
            title: 'Everyday Medina Comfort Food',
            items: [
              { id: 'moroccan-harira-bowl', name: 'Moroccan Harira Bowl', price: 12, description: 'Thick lentil-chickpea tomato soup served with dates or boiled egg.' },
              { id: 'loubia-white-beans-in-sauce', name: 'Loubia (White Beans in Sauce)', price: 18, description: 'Slow-cooked white beans in spiced tomato and cumin sauce.' },
              { id: 'kefta-tagine', name: 'Kefta Tagine', price: 35, description: 'Sizzling clay-pot minced beef tagine with bread.' }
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
        tag: 'Ultra-Budget Local Cash',
        tagColor: 'money',
        tone: 'good',
        description:
          'Local diner pricing (~25–40 MAD per person) with zero tourist markup; strictly cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fast-Moving Hot Stews',
        tagColor: 'water',
        tone: 'good',
        description:
          'High daily turnover keeps soups, beans, and kefta bubbling hot; stick to cooked bowls and sealed water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Real Everyday Medina Diner',
        tagColor: 'food',
        tone: 'good',
        description:
          '100% authentic local working-class staples (harira, loubia, sardines); halal-certified and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'No-Frills & Bustling',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Simple formica tables with lively street energy and no A/C—best for quick, authentic meals.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Brisk Walk-In Counter',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Very fast ~5-minute service; basic French or pointing works smoothly.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-mcdonalds-agdal',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'kids-friendly', 'friends', 'solo'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'cafes-tea'],
      foodStyles: ['International', 'Cafe & Pastry'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'family-friendly', 'step-free', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 6.5,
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
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'contactless'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'late-night',
        'street-food',
        'coffee',
        'terrace',
        'wifi',
        'ac',
        'delivery',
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
      name: "McDonald's Agdal",
      neighborhood: 'Agdal',
      description:
        "The premier student and family McDonald's hotspot on Avenue Fal Ould Oumeir in Agdal with a lively outdoor terrace, McCafé, and late hours.",
      customStory:
        'Anchored on Avenue Fal Ould Oumeir, this bustling Agdal flagship combines touchscreen ordering kiosks, McCafé coffee, and a wide street-side terrace open until 02:00.',
      tip: 'Use the touchscreen kiosks to skip counter queues during university lunches or late-night runs.',
      badge: 'local-favorite',
      bestDishes: [
        'Menu Best Of™ Big Tasty',
        'Menu Best Of™ Big Mac®',
        'McFlurry® (Oreo, KitKat, or M&M’s)'
      ],
      pros: [
        '100% halal-certified beef and chicken across the entire menu',
        'Open early (07:30) through late night (02:00) with Wi-Fi and A/C',
        'Digital kiosks, contactless card payment, and step-free access'
      ],
      cons: [
        'Busy student crowds can slow table clearing at peak rush hours',
        'Pricier than local neighborhood sandwich shops'
      ],
      knowBeforeYouGo: [
        'Halal-certified and dry; contactless cards and cash accepted.',
        'Self-order kiosks speed up peak evening orders.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Late evening after 22:00 or off-peak afternoon',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue Fal Ould Oumeir, Agdal, Rabat 10090, Morocco',
        lat: 33.9998,
        lng: -6.8492
      },
      googleRating: 4.1,
      googleReviewCount: 6500,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 95,
      theforkRating: 4.0,
      theforkReviewCount: 20,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 6500,
      openTime: '07:30',
      closeTime: '02:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:30', closeTime: '02:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:30', closeTime: '02:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:30', closeTime: '02:00', isClosed: false },
        { day: 'Thursday', openTime: '07:30', closeTime: '02:00', isClosed: false },
        { day: 'Friday', openTime: '07:30', closeTime: '02:00', isClosed: false },
        { day: 'Saturday', openTime: '07:30', closeTime: '02:00', isClosed: false },
        { day: 'Sunday', openTime: '07:30', closeTime: '02:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 07:30–02:00.',
      googleMapsUrl: 'https://maps.google.com/?cid=5610293847561928374',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://mcdonalds.ma',
      instagram: 'https://instagram.com/mcdonalds_maroc',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'best-of-meals-burger-fries-drink',
            title: 'Best Of™ Meals (Burger + Fries + Drink)',
            description: "Indicative McDonald's Morocco combo pricing in MAD.",
            items: [
              { id: 'mcd-bo-bigtasty', name: 'Menu Best Of™ Big Tasty', description: 'Grilled 100% halal beef patty, Emmental cheese, lettuce, tomato, onions, and smoky Tasty sauce with medium fries and drink.', price: 83, isSignature: true, dietary: ['halal'] },
              { id: 'mcd-bo-bigtastychicken', name: 'Menu Best Of™ Big Tasty Chicken', description: 'Crispy breaded halal chicken breast with Emmental cheese and smoky Tasty sauce, fries, and drink.', price: 81, dietary: ['halal'] },
              { id: 'mcd-bo-mythic', name: 'Menu Best Of™ Chicken Mythic®', description: 'Crunchy chicken fillet with cheddar, crispy onions, and savory sauce in a toasted bun, served with fries and drink.', price: 81, dietary: ['halal'] },
              { id: 'mcd-bo-mccrispy', name: 'Menu Best Of™ McCrispy®', description: 'Golden crispy chicken breast fillet with lettuce and creamy sauce on a brioche-style bun, plus fries and drink.', price: 73, dietary: ['halal'] },
              { id: 'mcd-bo-bigmac', name: 'Menu Best Of™ Big Mac®', description: 'Double 100% halal beef patties, iconic Big Mac® sauce, lettuce, cheddar, pickles, and onions with fries and drink.', price: 68, isSignature: true, dietary: ['halal'] },
              { id: 'mcd-bo-mcchicken', name: 'Menu Best Of™ McChicken®', description: 'Breaded halal chicken patty, shredded lettuce, and classic McChicken® sauce with fries and drink.', price: 66, dietary: ['halal'] },
              { id: 'mcd-bo-filetofish', name: 'Menu Best Of™ Filet-O-Fish®', description: 'Crispy white fish fillet with cheddar and tartar sauce on a steamed bun, served with fries and drink.', price: 62, dietary: ['halal'] }
            ]
          },
          {
            id: 'burgers-nuggets-happy-meal-desserts',
            title: 'Burgers, Nuggets, Happy Meal® & Desserts',
            items: [
              { id: 'mcd-alacarte-bigmac', name: 'Big Mac® (À la Carte)', description: 'Classic double-patty halal Big Mac® burger.', price: 55, isSignature: true, dietary: ['halal'] },
              { id: 'mcd-side-nuggets6', name: 'Chicken McNuggets® (6 pcs)', description: 'Six halal chicken McNuggets served with dipping sauce.', price: 49, dietary: ['halal'] },
              { id: 'mcd-kids-happymeal', name: 'Happy Meal®', description: 'Kids meal with burger or 4 McNuggets, small fries or fruit, drink, and toy.', price: 36, dietary: ['halal'] },
              { id: 'mcd-dessert-mcflurry', name: "McFlurry® (Oreo, KitKat, or M&M's)", description: 'Vanilla soft-serve ice cream blended with classic mix-ins.', price: 30, isSignature: true, dietary: ['halal', 'vegetarian'] }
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
        description:
          'Transparent menu-board and digital kiosk pricing in MAD (Best Of combos ~62–83 MAD); card and contactless accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Standardized, Busy Rush Cleanups',
        tagColor: 'water',
        tone: 'caution',
        description:
          'Global chain food-safety standards, though busy university lunches and weekend evenings in Agdal can temporarily strain table and restroom upkeep.',
        state: 'caution'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: '100% Halal Certified Chain',
        tagColor: 'food',
        tone: 'good',
        description:
          "All beef and chicken served at McDonald's Morocco is 100% halal-certified; international fast-food menu, completely dry.",
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Lively Agdal Student Terrace',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Air-conditioned dining room and Avenue Fal Ould Oumeir terrace popular with students and families; expect queues during peak dinner hours.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Kiosks Speed Up Ordering',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Self-order touchscreen kiosks streamline queues; peak-hour waits and occasional takeaway bag mix-ups can occur during rush periods.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-kfc-arribat',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'kids-friendly', 'friends', 'solo'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual'],
      foodStyles: ['International', 'Grill & BBQ'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'step-free', 'family-friendly'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 6,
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
        'street-food',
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
      name: 'KFC Arribat Center',
      neighborhood: 'Agdal',
      description:
        'Located in the mega food court of Arribat Center in Agdal, offering spicy fried chicken tenders, Zinger burgers, and family bucket options.',
      customStory:
        'Anchored inside Rabat’s modern Arribat Center mall food court, KFC provides quick halal-certified fried chicken buckets and wraps between shopping stops.',
      tip: 'Expect weekend food-court crowds; check your bucket count at the counter before walking away.',
      badge: 'local-favorite',
      bestDishes: [
        'Spicy Zinger Box',
        'Crispy Chicken Tenders',
        'Family Sharing Bucket'
      ],
      pros: [
        '100% halal-certified fried chicken inside air-conditioned Arribat Center',
        'Easy underground mall parking and full wheelchair accessibility',
        'Contactless card payments and delivery apps supported'
      ],
      cons: [
        'Crowded mall food-court seating and occasional slow pickup queues',
        'Minimal vegetarian options'
      ],
      knowBeforeYouGo: [
        'Inside Arribat Center mall food court; underground parking available.',
        'Halal-certified and alcohol-free.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Weekday afternoons before 19:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Arribat Center, Avenue des Nations Unies, Agdal, Rabat 10090',
        lat: 33.9984,
        lng: -6.8523
      },
      googleRating: 3.9,
      googleReviewCount: 2100,
      tripadvisorRating: 3.7,
      tripadvisorReviewCount: 45,
      theforkRating: 3.8,
      theforkReviewCount: 10,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 2100,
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
      seasonalHoursNote: 'Open daily 11:00–23:30 inside Arribat Center.',
      googleMapsUrl: 'https://maps.google.com/?cid=8910293847561928374',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://kfc.ma',
      instagram: 'https://instagram.com/kfc_maroc',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'fried-chicken-combos-buckets',
            title: 'Fried Chicken Combos & Buckets',
            items: [
              { id: 'zinger-box-meal', name: 'Zinger Box Meal', price: 68, description: 'Spicy chicken fillet burger, crispy piece, fries, coleslaw, and drink.' },
              { id: 'crispy-tenders-menu-5-pcs', name: 'Crispy Tenders Menu (5 pcs)', price: 60, description: 'Five seasoned chicken breast strips with fries and drink.' },
              { id: 'family-sharing-bucket-12-pcs', name: 'Family Sharing Bucket (12 pcs)', price: 185, description: 'Twelve pieces of original or spicy fried chicken with large fries.' }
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
        tag: 'Fixed Mall Counter Rates',
        tagColor: 'money',
        tone: 'good',
        description:
          'Published menu-board pricing (~55–70 MAD combos); cards, contactless, and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Standard Mall Chain',
        tagColor: 'water',
        tone: 'good',
        description:
          'International franchise frying standards and clean Arribat Center food-court maintenance.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: '100% Halal Fried Chicken',
        tagColor: 'food',
        tone: 'good',
        description:
          'Halal-certified American fast-food chicken chain; completely dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Noisy Mall Food Court',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Air-conditioned and step-free mall food court with parking, though loud and crowded on weekends.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Check Takeaway Orders',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Counter service can back up during weekend dinners; verify sides before leaving the counter.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-burger-king-agdal',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'kids-friendly', 'friends', 'solo'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual'],
      foodStyles: ['International', 'Grill & BBQ'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'step-free', 'family-friendly'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 6.5,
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
      paymentMethods: ['cash', 'credit_card', 'contactless'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'street-food',
        'wifi',
        'ac',
        'delivery',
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
      name: 'Burger King Agdal',
      neighborhood: 'Agdal',
      description:
        'Spacious multi-level Burger King on Avenue Fal Ould Oumeir with digital self-ordering screens, flame-grilled Whoppers, and soft-serve ice cream.',
      customStory:
        'Spanning multiple air-conditioned floors on Avenue Fal Ould Oumeir, Burger King serves late-night flame-grilled Whoppers and onion rings until 01:00.',
      tip: 'Head to the upper level for extra seating during busy Agdal evenings.',
      badge: 'local-favorite',
      bestDishes: [
        'Menu Whopper®',
        'Steakhouse Beef Burger',
        'Crispy Chicken King'
      ],
      pros: [
        '100% halal flame-grilled beef patties and late 01:00 closing',
        'Digital self-order screens and contactless card payments',
        'Spacious multi-floor A/C seating and Wi-Fi'
      ],
      cons: [
        'No dedicated parking on busy Avenue Fal Ould Oumeir',
        'Peak dinner hours can slow order assembly'
      ],
      knowBeforeYouGo: [
        'Halal-certified and dry; contactless cards and cash accepted.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Late evening after 21:30 for quieter seating',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue Fal Ould Oumeir, Agdal, Rabat 10090, Morocco',
        lat: 34.0012,
        lng: -6.8482
      },
      googleRating: 4.0,
      googleReviewCount: 2300,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 40,
      theforkRating: 3.9,
      theforkReviewCount: 10,
      restaurantguruRating: 4.0,
      restaurantguruReviewCount: 2300,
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
      seasonalHoursNote: 'Open daily 11:00–01:00.',
      googleMapsUrl: 'https://maps.google.com/?cid=1928374650192837465',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://burgerking.ma',
      instagram: 'https://instagram.com/burgerkingmaroc',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'flame-grilled-combos',
            title: 'Flame-Grilled Combos',
            items: [
              { id: 'menu-whopper', name: 'Menu Whopper®', price: 69, description: 'Flame-grilled halal beef patty with tomatoes, lettuce, pickles, fries, and drink.' },
              { id: 'menu-steakhouse', name: 'Menu Steakhouse', price: 79, description: 'Halal beef patty with crispy onions, cheddar, BBQ sauce, fries, and drink.' },
              { id: 'onion-rings-sundae', name: 'Onion Rings & Sundae', price: 32, description: 'Crispy golden onion rings or caramel soft-serve.' }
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
        tag: 'Fixed Kiosk Pricing',
        tagColor: 'money',
        tone: 'good',
        description:
          'Displayed combo rates (~65–80 MAD); cards, contactless, and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Global Franchise Prep',
        tagColor: 'water',
        tone: 'good',
        description:
          'Standardized kitchen hygiene with made-to-order broiler patties.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: '100% Halal Fast Food',
        tagColor: 'food',
        tone: 'good',
        description:
          'Halal-certified international burger chain; dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Multi-Level A/C Dining',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Spacious air-conditioned floors with Wi-Fi and step-free ground floor.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Quick Kiosk Ordering',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Fast self-order screens, open late until 01:00.',
        state: 'verified'
      }
    ],
    reviewsData: {
      sources: [
        { source: 'Restaurant Guru', rating: 4.8, maxRating: 5 },
        { source: 'Google Maps', rating: 4.2, maxRating: 5 },
        { source: 'Tripadvisor', rating: 4.1, maxRating: 5 }
      ],
      reviews: [
        {
          id: 'bk-agdal-rev-1',
          author: 'Tripadvisor Traveler',
          gender: 'other',
          postedDate: '2026-09-07',
          source: 'Tripadvisor',
          rating: 4,
          sentiment: 'good',
          tags: ['Terrace', 'Design', 'Fast Food'],
          text: "A nice terrace at the entrance and one of the sharpest-looking Burger King locations in Morocco."
        },
        {
          id: 'bk-agdal-rev-2',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-08-29',
          source: 'Google Maps',
          rating: 3,
          sentiment: 'neutral',
          tags: ['Wait Time', 'Temperature', 'Service'],
          text: "Classiest Burger King in all of Morocco, but very hot inside and service a little slower than other Morocco Burger King locations."
        }
      ]
    }
  },

  {
    id: 'e-rabat-pizza-hut-agdal',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'kids-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual'],
      foodStyles: ['Italian', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'budget', 'first-timer'],
      vibeTags: ['family-friendly', 'step-free', 'relaxed'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
      hasParking: false,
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
      name: 'Pizza Hut Agdal',
      neighborhood: 'Agdal',
      description:
        'Classic Pizza Hut dining room at 18 Avenue Fal Ould Oumeir serving deep-dish pan pizzas, pasta bakes, and garlic bread.',
      customStory:
        'Longtime Agdal sit-down family branch offering classic deep-dish pan pizzas, cheesy garlic bread, and late-evening delivery until midnight.',
      tip: 'Look for weekday duo or family box deals rather than single à la carte pies for the best value.',
      badge: 'local-favorite',
      bestDishes: [
        'Supreme Pan Pizza',
        'Cheesy Garlic Bread',
        'Chicken Alfredo Pasta Bake'
      ],
      pros: [
        'Sit-down family booths with A/C, Wi-Fi, and wheelchair access',
        '100% halal-certified toppings and vegetarian options',
        'Open through midnight with delivery available'
      ],
      cons: [
        'Service pacing can be sluggish when dining in (3.8/5 Google rating)',
        'Street parking on Avenue Fal Ould Oumeir is tight'
      ],
      knowBeforeYouGo: [
        'Halal-certified and alcohol-free; cards and cash accepted.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early dinner around 19:00',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: '18 Avenue Fal Ould Oumeir, Agdal, Rabat 10090, Morocco',
        lat: 34.0021,
        lng: -6.8475
      },
      googleRating: 3.8,
      googleReviewCount: 1950,
      tripadvisorRating: 3.6,
      tripadvisorReviewCount: 35,
      theforkRating: 3.7,
      theforkReviewCount: 10,
      restaurantguruRating: 3.8,
      restaurantguruReviewCount: 1950,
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
      seasonalHoursNote: 'Open daily 11:30–00:00.',
      googleMapsUrl: 'https://maps.google.com/?cid=2837465019283746519',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://pizzahut.ma',
      instagram: 'https://instagram.com/pizzahut_maroc',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'pan-pizzas-sides',
            title: 'Pan Pizzas & Sides',
            items: [
              { id: 'supreme-pan-pizza-medium', name: 'Supreme Pan Pizza (Medium)', price: 95, description: 'Classic thick pan crust with halal beef, chicken, peppers, onions, and mozzarella.' },
              { id: 'cheesy-garlic-bread-4-pcs', name: 'Cheesy Garlic Bread (4 pcs)', price: 32, description: 'Baked herb garlic bread topped with melted mozzarella.' }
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
        tag: 'Fixed Menu & Deals',
        tagColor: 'money',
        tone: 'good',
        description:
          'Printed menu pricing (~70–100 MAD/person); cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Standardized Chain Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'High-heat conveyor oven baking and standardized international chain prep.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: '100% Halal American Pan Pizza',
        tagColor: 'food',
        tone: 'good',
        description:
          'Classic pan pizza chain using halal toppings; dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'A/C Family Dining Room',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Air-conditioned booths with Wi-Fi and step-free entry.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Can Be Slow at Peak',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Table service frequently draws slower ratings (3.8/5) during evening dinner rushes.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-dominos-agdal',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['friends', 'solo', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual'],
      foodStyles: ['Italian', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'step-free', 'relaxed'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
        'family',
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
      name: "Domino's Pizza Agdal",
      neighborhood: 'Agdal',
      description:
        'Popular takeaway and delivery branch on Avenue de France serving fresh hot pizzas with tracking and rapid counter pickup.',
      customStory:
        'Serving students and late-night delivery orders across Agdal from Avenue de France until 00:30.',
      tip: 'Order online via dominos.ma for carryout specials or fast hotel delivery.',
      badge: 'local-favorite',
      bestDishes: [
        'Pepperoni (Halal Beef) Pizza',
        '4 Fromages Pizza',
        'Choco Bread'
      ],
      pros: [
        'Fast counter pickup and late-night delivery until 00:30',
        '100% halal toppings and contactless card payment',
        'Consistent oven bake and A/C counter'
      ],
      cons: [
        'Minimal dine-in seating; geared primarily for takeaway and delivery'
      ],
      knowBeforeYouGo: [
        'Best for takeaway or hotel delivery rather than sit-down dining.',
        'Halal-certified and dry.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Late evening takeaway or delivery',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue de France, Agdal, Rabat 10090, Morocco',
        lat: 33.9965,
        lng: -6.8542
      },
      googleRating: 3.9,
      googleReviewCount: 1250,
      tripadvisorRating: 3.7,
      tripadvisorReviewCount: 25,
      theforkRating: 3.8,
      theforkReviewCount: 5,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 1250,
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
      seasonalHoursNote: 'Open daily 11:30–00:30.',
      googleMapsUrl: 'https://maps.google.com/?cid=3847561928374650192',
      reservationMethod: ['walk-in', 'online'],
      reservationContact: 'not-available',
      bookingUrl: 'https://dominos.ma',
      whatsappNumber: '',
      website: 'https://dominos.ma',
      instagram: 'https://instagram.com/dominos_maroc',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'carryout-delivery-pizzas',
            title: 'Carryout & Delivery Pizzas',
            items: [
              { id: 'halal-beef-pepperoni-pizza-medium', name: 'Halal Beef Pepperoni Pizza (Medium)', price: 75, description: 'Hand-tossed pizza with tomato sauce, mozzarella, and halal beef pepperoni.' },
              { id: '4-fromages-pizza-medium', name: '4 Fromages Pizza (Medium)', price: 75, description: 'Four-cheese blend baked golden.' }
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
        tag: 'Fixed App & Counter Deals',
        tagColor: 'money',
        tone: 'good',
        description:
          'Transparent online and counter pricing (~55–80 MAD); cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Standardized Delivery Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'High-heat baked pizzas in sealed delivery boxes under chain hygiene protocols.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: '100% Halal Delivery Pizza',
        tagColor: 'food',
        tone: 'good',
        description:
          'American-style delivery pizza chain using halal toppings; dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Takeaway-Focused Counter',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Compact A/C counter with limited seating; geared mainly for pickup and delivery.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Quick Pickup / Late Hours',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Fast ~10–15 minute carryout turnaround until 00:30.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-rabat-joe-and-the-juice-souissi',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'friends', 'couple', 'business-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'snack', 'afternoon-tea', 'drinks'],
      experienceTypes: ['casual', 'cafes-tea'],
      foodStyles: ['Cafe & Pastry', 'International', 'Vegetarian/Vegan'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'sensory-seeker', 'nomad', 'first-timer'],
      vibeTags: ['bustling', 'step-free', 'relaxed', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 14,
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
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard', 'apple_pay'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'brunch',
        'lunch',
        'afternoon-tea',
        'drinks',
        'snack',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'juice',
        'terrace',
        'wifi',
        'ac',
        'delivery',
        'parking',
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

    // ── 3. UI ──
    ui: {
      name: 'Joe & The Juice',
      neighborhood: 'Souissi',
      description:
        'Danish juice bar and healthy fast-casual cafe inside Le Marché Dar Essalam in Souissi, serving made-to-order cold-pressed juices, protein shakes, specialty matcha and espresso drinks, toasted Tunacado sandwiches, and açai bowls.',
      customStory:
        'Located inside Souissi’s upscale Marché Dar Essalam lifestyle hub, Joe & The Juice brings toasted Tunacado flatbreads, iced Spanish lattes, and freshly blended smoothies until midnight.',
      tip: 'Order ahead or avoid peak weekend afternoon crowds inside Marché Dar Essalam; Tunacado and iced Spanish latte are customer staples.',
      badge: 'local-favorite',
      bestDishes: [
        'Tunacado Sandwich',
        'Açai Bowl',
        "JOE's Club Sandwich",
        'Iced Spanish Latte'
      ],
      pros: [
        'Freshly blended fruit/vegetable juices, shakes, and crisp toasted signature sandwiches made to order',
        'Located in upscale Marché Dar Essalam with convenient parking, outdoor seating, and late midnight closing',
        'Strong vegetarian and dry options with English/French-speaking staff'
      ],
      cons: [
        'Premium international chain pricing (~88–129 MAD per sandwich, 50–73 MAD per drink)',
        'Made-to-order prep can slow down noticeably during busy Souissi weekend rushes'
      ],
      knowBeforeYouGo: [
        'Expect higher international franchise pricing (~140–200 MAD for a sandwich + drink).',
        'Easy parking and step-free access inside Marché Dar Essalam.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Weekday mornings or late evenings after 21:00',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Marché Dar Essalam, Avenue du 10 Mars 1982, Souissi, Rabat 10120, Morocco',
        lat: 33.94974,
        lng: -6.83327
      },
      googleRating: 3.5,
      googleReviewCount: 191,
      tripadvisorRating: 3.6,
      tripadvisorReviewCount: 25,
      theforkRating: 3.8,
      theforkReviewCount: 10,
      restaurantguruRating: 3.6,
      restaurantguruReviewCount: 191,
      openTime: '09:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 09:00–00:00 inside Marché Dar Essalam.',
      googleMapsUrl: 'https://maps.google.com/?q=33.94974,-6.83327',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212537015507',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://www.joejuice.com',
      instagram: 'https://www.instagram.com/joeandthejuice/',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'signature-toasted-sandwiches',
            title: 'Signature Toasted Sandwiches',
            description: 'Crisp flatbread sandwiches made to order (Yumlo Morocco rates).',
            items: [
              { id: 'joe-rabat-steak', name: 'The Steak', description: 'Sliced steak, pickles, tomato, honey mustard, parmesan, and arugula.', price: 129, dietary: ['halal'] },
              { id: 'joe-rabat-spicy-caesar', name: "JOE's Spicy Caesar", description: 'Grilled chicken, turkey bacon, parmesan, Caesar dressing, and arugula.', price: 129, dietary: ['halal'] },
              { id: 'joe-rabat-tunacado', name: 'Tunacado', description: 'Signature tuna mousse, avocado, tomato, and vegan pesto on toasted rye flatbread.', price: 88, isSignature: true, dietary: ['halal'] },
              { id: 'joe-rabat-spicy-tuna', name: 'Spicy Tuna', description: 'Tuna mousse, pickled jalapeños, Tabasco, tomato, and pesto.', price: 88, dietary: ['halal'] },
              { id: 'joe-rabat-joes-club', name: "JOE's Club", description: 'Grilled chicken, avocado, tomato, and vegan pesto.', price: 88, isSignature: true, dietary: ['halal'] },
              { id: 'joe-rabat-avocado', name: 'Avocado Sandwich', description: 'Fresh avocado slices, mozzarella, tomato, and basil pesto.', price: 88, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'acai-oats-salad-bowls',
            title: 'Açai, Oats & Salad Bowls',
            description: 'Light breakfast bowls and protein salad bowls.',
            items: [
              { id: 'joe-rabat-acai', name: 'Açai Bowl', description: 'Organic açai blend topped with banana, crunchy granola, and almond butter.', price: 90, isSignature: true, dietary: ['halal', 'vegan', 'vegetarian'] },
              { id: 'joe-rabat-green-chicken', name: 'Green Chicken / Green Tuna Bowl', description: 'Fresh greens, avocado, broccoli, and choice of chicken or tuna mousse.', price: 90, dietary: ['halal'] },
              { id: 'joe-rabat-green-veggie', name: 'Green Veggie Bowl', description: 'Leafy greens, avocado, tomato, broccoli, and seed mix.', price: 90, dietary: ['halal', 'vegan', 'vegetarian'] },
              { id: 'joe-rabat-oats', name: "JOE's Overnight Oats / Yoghurt Bowl", description: 'Chilled rolled oats or Greek yoghurt topped with berry compote and granola.', price: 54, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'fresh-juices-shakes-specialty-coffee',
            title: 'Fresh Juices, Shakes & Specialty Coffee',
            description: 'Blended juices, protein shakes, matcha, and espresso drinks.',
            items: [
              { id: 'joe-rabat-herb-tonic', name: 'Fresh Signature Juices (Herb Tonic / Pick Me Up)', description: 'Made-to-order cold-pressed and blended vegetable and fruit juices.', price: 73, isSignature: true, dietary: ['halal', 'vegan', 'vegetarian'] },
              { id: 'joe-rabat-spanish-latte', name: 'Spanish Latte (Hot or Iced)', description: 'Double espresso over textured milk and sweet condensed milk.', price: 54, dietary: ['halal', 'vegetarian'] },
              { id: 'joe-rabat-shakes', name: 'Power Shake / Coffee Shake / Avo Shake', description: 'Creamy protein and superfood blended shakes.', price: 50, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'joe-rabat-latte', name: 'Latte / Cappuccino', description: 'Organic espresso with steamed milk.', price: 43, dietary: ['halal', 'vegetarian'] },
              { id: 'joe-rabat-espresso', name: 'Espresso / Americano', description: 'Single or double shot specialty espresso (31–36 MAD).', price: 34, dietary: ['halal', 'vegan', 'vegetarian'] }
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
        tag: 'Upscale Chain Pricing',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Menu prices are clearly displayed (~88–129 MAD sandwiches, 50–73 MAD drinks), though many local reviewers find portions pricey for a quick counter stop.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Franchise Standards',
        tagColor: 'water',
        tone: 'good',
        description:
          'Modern open counter inside Marché Dar Essalam using filtered water/ice and standardized international chain prep hygiene.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Global Juice & Sandwich Bar',
        tagColor: 'food',
        tone: 'good',
        description:
          'Authentic Copenhagen-born Joe & The Juice menu (Tunacado, açai bowls, matcha, pressed juices) rather than traditional Moroccan dishes; completely dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Upbeat Market Energy',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Stylish modern lifestyle market setting in Souissi with parking and terrace seating, geared toward lively social catch-ups rather than quiet deep work.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Slower at Peak Rushes',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Staff are generally upbeat, but Google reviews (~3.5★) cite noticeable wait times when weekend orders back up since every sandwich and juice is made to order.',
        state: 'caution'
      }
    ],
    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 3.6, maxRating: 5, reviewCount: 100 }
      ],
      reviews: [
        {
          id: 'jj-rabat-rev-1',
          author: 'Reddit User',
          gender: 'other',
          postedDate: '2026-09-13',
          source: 'Reddit',
          rating: 4,
          sentiment: 'neutral',
          tags: ['Juices', 'Atmosphere', 'Occasional Treat'],
          text: "I have been to the one in Rabat and I think it's nice every once in a while for fresh juices and the modern design."
        },
        {
          id: 'jj-rabat-rev-2',
          author: 'Reddit User',
          gender: 'other',
          postedDate: '2026-10-01',
          source: 'Reddit',
          rating: 3,
          sentiment: 'bad',
          tags: ['Pricing', 'Sandwiches', 'Value'],
          text: "The sandwich is good but overpriced and overrated. Parking and crowds can also be tricky at peak hours."
        }
      ]
    }
  },
  {
    id: 'e-rabat-21',
    city: 'rabat',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'large-groups', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'sensory-seeker', 'first-timer', 'culture'],
      vibeTags: ['authentic', 'romantic', 'live-music', 'courtyard'],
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
      seatingTypes: ['indoor', 'courtyard'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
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
        'family',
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
      name: 'Dinarjat',
      neighborhood: 'Médina Ancienne',
      description:
        'Housed inside a candlelit Arab-Andalusian residence at 6 Rue Belgnaoui in Rabat’s Medina, Dinarjat serves heritage Moroccan dishes—from lamb m’rouzia and pastilla to royal couscous—accompanied at dinner by live traditional music.',
      customStory:
        'A lantern-lit medina showpiece built around carved cedarwood, zellige courtyards, and live Andalusian musicians; popular for special celebrations, though check menu prices carefully.',
      tip: 'Reservations are strongly recommended for candlelit evening seatings (19:00–23:00). Confirm set-menu vs à la carte pricing before ordering, and politely decline wine if you prefer a dry meal.',
      badge: 'splurge',
      bestDishes: [
        'Honeyed Lamb Tagine M’rouzia',
        'Traditional Pigeon & Almond Pastilla',
        'Royal Couscous & Moroccan Salads'
      ],
      pros: [
        'Dramatic candlelit Arab-Andalusian riad courtyard with live evening folkloric music',
        'Richly spiced traditional m’rouzia tagine and flaky pastilla',
        'Accepts major credit cards and centrally located in the Medina'
      ],
      cons: [
        'Mixed 2026 diner feedback regarding variable service attitude and pushy wine upselling',
        'Expensive tourist-palace pricing (~250–380 MAD+ per person)',
        'Pedestrian medina alley requires a short walk from car drop-off'
      ],
      knowBeforeYouGo: [
        'Operates split lunch (12:00–15:00) and dinner (19:00–23:00) seatings; call +212537704239 to reserve.',
        'Serves alcohol; check your itemized bill carefully.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Evening from 19:30 for live music and lantern lighting',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '6 Rue Belgnaoui, Médina Ancienne, Rabat 10030, Morocco',
        lat: 34.0258,
        lng: -6.8358
      },
      googleRating: 4.3,
      googleReviewCount: 950,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 540,
      theforkRating: 4.3,
      theforkReviewCount: 90,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 1414,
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
      seasonalHoursNote: 'Daily 12:00–15:00 & 19:00–23:00; reservations advised for dinner.',
      googleMapsUrl: 'https://maps.google.com/?q=Dinarjat+6+Rue+Belgnaoui+Rabat',
      reservationMethod: ['phone'],
      reservationContact: '+212537704239',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'arab-andalusian-palace-feast',
            title: 'Arab-Andalusian Palace Feast',
            items: [
              { id: 'tajine-de-m-rouzia-honeyed-lamb', name: 'Tajine de M’rouzia (Honeyed Lamb)', price: 220, description: 'Slow-braised lamb with raisins, toasted almonds, honey, and ras el hanout.' },
              { id: 'traditional-pastilla', name: 'Traditional Pastilla', price: 185, description: 'Crisp layered warqa pie with saffron poultry, almonds, and cinnamon.' },
              { id: 'tasting-menu-set', name: 'Tasting Menu Set', price: 340, description: 'Assorted cooked salads, signature tagine or couscous, pastries, and mint tea.' }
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
        tag: 'High Palace Pricing',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Expensive tourist-palace rates (~250–380 MAD/person with wine extra); confirm set prices upfront and verify your bill.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Established Riad Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Clean historic courtyard venue serving freshly cooked hot tagines and bottled beverages.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Theatrical Heritage Menu',
        tagColor: 'food',
        tone: 'good',
        description:
          'Classic Moroccan dishes (m’rouzia, pastilla, couscous) presented in an atmospheric tourist-oriented palace setting; serves alcohol.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Candlelit & Live Music',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Dramatic lantern-lit courtyard with live Andalusian music and A/C salons; geared toward romantic dinners and tour groups.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Mixed Service Consistency',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Many guests praise warm welcomes, though some 2026 diners report slow menus, limited English, and occasional pressure to order wine.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-22',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'social-collector', 'first-timer', 'culture'],
      vibeTags: ['authentic', 'live-music', 'bustling', 'local-favorite', 'courtyard'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 16,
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
      closedDays: [],
      seatingTypes: ['indoor', 'courtyard'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'courtyard',
        'live-music',
        'wifi',
        'ac',
        'medina',
        'family',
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
      name: 'Dar Rbatia',
      neighborhood: 'Médina Ancienne',
      description:
        'A bustling, richly tiled traditional riad-restaurant at 6 Rue Farane Khachane off Rue Sidi Fateh. Known for live evening music, ornate chandeliers, and classic Moroccan tagines, salads, and couscous right inside the Medina.',
      customStory:
        'With nearly 2,000 Google reviews (4.5/5), Dar Rbatia turns a historic Medina house off Rue Sidi Fateh into a lively, music-filled celebration of Rabat’s culinary classics.',
      tip: 'Call +212 537 70 13 17 to reserve for weekend dinners, and check whether your group prefers à la carte ordering over fixed tourist menus.',
      badge: 'local-favorite',
      bestDishes: [
        'Traditional Lamb & Prune Tagine',
        'Chicken Pastilla with Almonds',
        'Assorted Cooked Moroccan Salads'
      ],
      pros: [
        'Grand zellige tilework, chandeliers, and engaging live music atmosphere',
        'Continuous daily service from 12:00 to 23:00 right in the Medina',
        'Friendly, hospitable waiters and strong 4.5/5 consensus across 1,900+ reviews'
      ],
      cons: [
        'Can feel lively and tourist-group oriented at peak dinner times',
        'Pedestrian medina alley approach; alcohol-free'
      ],
      knowBeforeYouGo: [
        'Alcohol-free (100% dry & halal); cash and cards accepted.',
        'Located on Rue Farane Khachane off Rue Sidi Fateh inside the Medina.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:30 or lively dinner around 20:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '6 Rue Farane Khachane, Rue Sidi Fateh, Médina Ancienne, Rabat 10030',
        lat: 34.0226,
        lng: -6.8375
      },
      googleRating: 4.5,
      googleReviewCount: 1914,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 390,
      theforkRating: 4.3,
      theforkReviewCount: 60,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 1752,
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
      seasonalHoursNote: 'Open daily 12:00–23:00; lively Ramadan Ftour seatings.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+Rbatia+Rabat',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212537701317',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'traditional-riad-plates',
            title: 'Traditional Riad Plates',
            items: [
              { id: 'lamb-prune-tagine', name: 'Lamb & Prune Tagine', price: 145, description: 'Slow-braised lamb glazed with sweet prunes and toasted almonds.' },
              { id: 'chicken-almond-pastilla', name: 'Chicken & Almond Pastilla', price: 125, description: 'Crisp layered warqa pastry pie with saffron chicken and cinnamon.' },
              { id: 'cooked-moroccan-salad-platter', name: 'Cooked Moroccan Salad Platter', price: 65, description: 'Zaalouk, taktouka, and marinated medina market vegetables.' }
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
        tag: 'Mid-Range, Clarify Menu',
        tagColor: 'money',
        tone: 'good',
        description:
          'Moderate riad pricing (~140–220 MAD/person); check whether you prefer individual mains vs set menus and verify bill totals.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'High-Volume Riad Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Busy daily turnover keeps cooked salads, tagines, and couscous hot and fresh.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Festive Moroccan Classics',
        tagColor: 'food',
        tone: 'good',
        description:
          'Traditional Moroccan staples cooked with rich spices in a dry, halal environment.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Lively & Ornate Riad',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Festive zellige courtyard with live music and A/C indoor areas; lively rather than whisper-quiet.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Engaging Hosts',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Welcoming, attentive waiters fluent in French and English; smooth pacing for couples and groups.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-23',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'business-friendly', 'seniors'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'bistro', 'romantic', 'lounge'],
      foodStyles: ['French-Moroccan', 'Mediterranean', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'social-collector', 'foodie', 'romantic'],
      vibeTags: ['romantic', 'courtyard', 'intimate', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
      hasParking: true,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'courtyard', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'halal',
        'vegetarian',
        'alcohol',
        'drinks',
        'lunch',
        'dinner',
        'fine-dining',
        'courtyard',
        'terrace',
        'wifi',
        'ac',
        'medina',
        'parking',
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

    // ── 3. UI ──
    ui: {
      name: 'Restaurant Cosmopolitan',
      neighborhood: 'Les Orangers',
      description:
        'A sophisticated French-Mediterranean and international restaurant on Avenue Ibn Toumart overlooking the old city ramparts in Les Orangers. Features sleek rooms, separate smoking/non-smoking areas, an intimate cocktail bar, and a charming courtyard terrace.',
      customStory:
        'Ranked among Rabat’s top 10 fine-dining addresses, Cosmopolitan pairs rampart-wall views with classic French technique—known for attentive veteran waiters like Rafik and refined sea bass, snails, and seasonal specialties.',
      tip: 'Call +212 537 20 00 28 to confirm evening seating—Ask for the courtyard terrace or downstairs bar space, and note split lunch and dinner hours.',
      badge: 'splurge',
      bestDishes: [
        'Pan-Seared Atlantic Sea Bass',
        'Burgundy Snails & Veal Specialties',
        'Curated French-Moroccan Wine Pairings'
      ],
      pros: [
        'Ranked among Rabat’s top French-Mediterranean gastronomic dining rooms (4.4/5 across 463 reviews)',
        'Charming courtyard terrace facing the historic city ramparts plus separate non-smoking area',
        'Veteran, knowledgeable service team and full wine/cocktail bar'
      ],
      cons: [
        'Upscale pricing and split lunch/dinner service hours',
        'Some travelers advise calling ahead to confirm exact seasonal hours'
      ],
      knowBeforeYouGo: [
        'Split hours: Mon/Wed–Sat 12:00–15:00 & 19:00–23:00; Tue dinner from 19:30; Sun 12:30–16:00 & 19:30–22:00.',
        'Call +212537200028 ahead to confirm table availability.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Evening dinner from 19:30 by the bar or terrace',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue Ibn Toumart, Les Orangers, Rabat 10000, Morocco',
        lat: 34.0168,
        lng: -6.8435
      },
      googleRating: 4.4,
      googleReviewCount: 463,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 280,
      theforkRating: 4.4,
      theforkReviewCount: 60,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 463,
      openTime: '12:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:30', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Split lunch/dinner service daily; call ahead to confirm seasonal dinner openings.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Cosmopolitan+Avenue+Ibn+Toumart+Rabat',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212537200028',
      bookingUrl: 'https://cosmopolitanrabat.webnode.fr/',
      whatsappNumber: '',
      website: 'https://cosmopolitanrabat.webnode.fr/',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'french-mediterranean-gastronomy',
            title: 'French-Mediterranean Gastronomy',
            items: [
              { id: 'pan-seared-atlantic-sea-bass', name: 'Pan-Seared Atlantic Sea Bass', price: 220, description: 'Crisp-skin sea bass fillet with fennel, citrus emulsion, and seasonal vegetables.' },
              { id: 'burgundy-garlic-snails', name: 'Burgundy Garlic Snails', price: 135, description: 'Traditional French escargots baked in parsley-garlic herb butter.' },
              { id: 'prime-beef-fillet-peppercorn-jus', name: 'Prime Beef Fillet & Peppercorn Jus', price: 250, description: 'Seared beef tenderloin with gratin dauphinois.' }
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
        tag: 'Upscale Bistro, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Transparent upscale menu pricing (~250–380 MAD/person with wine); Visa and Mastercard accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fine Dining Hygiene',
        tagColor: 'water',
        tone: 'good',
        description:
          'High French-Mediterranean kitchen standards with fresh Atlantic seafood and spotless dining rooms.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French Savoir-Faire & Bar',
        tagColor: 'food',
        tone: 'good',
        description:
          'Authentic French-Mediterranean dining (sea bass, snails, veal) paired with wine rather than Moroccan tagines.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Non-Smoking Zone & Courtyard',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Chic dining rooms with separate smoking/non-smoking sections, A/C, Wi-Fi, and rampart-view courtyard terrace.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Veteran Waitstaff (Confirm Hrs)',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Warm, knowledgeable servers like Rafik; call +212537200028 before visiting to confirm split service hours.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-24',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['casual', 'bistro'],
      foodStyles: ['Italian', 'Mediterranean', 'Grill & BBQ'],
      cuisineTags: ['international'],
      archetypeAffinity: ['history-weaver', 'social-collector', 'sensory-seeker', 'first-timer', 'foodie'],
      vibeTags: ['authentic', 'intimate', 'step-free', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 15,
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
        'halal',
        'vegetarian',
        'alcohol',
        'drinks',
        'lunch',
        'dinner',
        'grill',
        'wifi',
        'ac',
        'family',
        'family-friendly',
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

    // ── 3. UI ──
    ui: {
      name: 'La Mamma',
      neighborhood: 'Centre-Ville',
      description:
        'Founded in 1967 by an Italian family on Rue Tanta behind Hôtel Balima, La Mamma is Rabat’s oldest Italian pizzeria and grill. Famous for its wood-fired pizza oven, gingham tablecloths, osso buco, steaks, and Italian wines.',
      customStory:
        'Operating in Centre-Ville since 1967, La Mamma is an atmospheric vintage time-capsule where diplomats and Rabati families gather under dim candlelight for crisp Mamma pizzas and cold draft beer.',
      tip: 'Ask explicitly to be seated in the designated non-smoking section if sensitive to indoor cigarette smoke, and try the Mamma Pizza or grilled steaks.',
      badge: 'local-favorite',
      bestDishes: [
        'Wood-Fired Mamma Pizza',
        'Seafood Linguine & Carbonara',
        'Grilled Beef Steak & Fries',
        'Homemade Tiramisu'
      ],
      pros: [
        'Historic 1967 downtown institution with wood-fired pizza oven and retro charm',
        'Honest mid-range prices (pizzas from 95 MAD, grills from 130 MAD) with full bar',
        'Fast, reliable kitchen and wheelchair-accessible ground entrance'
      ],
      cons: [
        'Indoor smoking is permitted in the main smoking section—request non-smoking seating',
        'No outdoor terrace; street parking near Hôtel Balima can be tight'
      ],
      knowBeforeYouGo: [
        'Open 12:00–15:30 and 19:30–00:00 (continuous service Sundays).',
        'Ask for the non-smoking dining section upon arrival.'
      ],
      viewType: 'interior',
      languagesSpoken: ['French', 'Arabic', 'English', 'Italian'],
      bestTimeToVisit: 'Dinner from 19:30 for vintage candlelit ambiance',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '6–16 Rue Tanta (behind Hôtel Balima), Centre-Ville, Rabat 10000',
        lat: 34.01848,
        lng: -6.83484
      },
      googleRating: 4.2,
      googleReviewCount: 1216,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 380,
      theforkRating: 4.1,
      theforkReviewCount: 85,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 1216,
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
      seasonalHoursNote: 'Mon–Sat 12:00–15:30 & 19:30–00:00; continuous service on Sundays.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Mamma+6+Rue+Tanta+Rabat',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212537702300',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'wood-fired-pizzas-pasta-grills',
            title: 'Wood-Fired Pizzas, Pasta & Grills',
            items: [
              { id: 'wood-fired-mamma-pizza', name: 'Wood-Fired Mamma Pizza', price: 95, description: 'Crisp thin-crust pizza baked in the front wood oven.' },
              { id: 'seafood-linguine', name: 'Seafood Linguine', price: 125, description: 'Pasta tossed with prawns, calamari, garlic, and tomato herb sauce.' },
              { id: 'grilled-beef-steak-fries', name: 'Grilled Beef Steak & Fries', price: 145, description: 'Seared entrecôte steak with crispy French fries.' }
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
        tag: 'Honest Old-School Pricing',
        tagColor: 'money',
        tone: 'good',
        description:
          'Consistent mid-range downtown rates (pizzas from 95 MAD, grills from 130 MAD); cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Blistering Wood-Fired Oven',
        tagColor: 'water',
        tone: 'good',
        description:
          'Long-running 1967 kitchen serving piping-hot pizzas, steaks, and pastas.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: '1967 Italian-Rabat Classic',
        tagColor: 'food',
        tone: 'good',
        description:
          'Old-school Italian-Moroccan pizzeria with wood-fired crusts, osso buco, and Italian wine by the glass.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Ask for Non-Smoking Section',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Dim candlelit gingham vibe with A/C and step-free access, though indoor smoking is permitted in the main section—request the non-smoking area.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fast & No-Drama',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Experienced career waiters keeping pacing brisk for families and embassy regulars.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-25',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'drinks', 'late-night'],
      experienceTypes: ['casual', 'seafood', 'lounge'],
      foodStyles: ['Mediterranean', 'Seafood', 'International'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['social-collector', 'luxury-curator', 'sensory-seeker', 'foodie'],
      vibeTags: ['bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 24,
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
        'halal',
        'vegetarian',
        'alcohol',
        'drinks',
        'cocktails',
        'lunch',
        'dinner',
        'late-night',
        'seafood',
        'terrace',
        'wifi',
        'ac',
        'parking',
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

    // ── 3. UI ──
    ui: {
      name: 'Sa Caleta',
      neighborhood: 'Hay Riad',
      description:
        'A fashionable Spanish and Catalan tapas bar and seafood restaurant inside Mahaj Riad in Hay Riad. Celebrated for crispy Andalusian calamari, seafood tapas, Spanish wines, and upbeat evening terrace vibes.',
      customStory:
        'Anchor of Hay Riad’s Mahaj Riad nightlife and dining plaza, Sa Caleta draws Rabat’s stylish crowd for Catalan tapas, calamari, and late-evening drinks.',
      tip: 'Reserve ahead for dinner! If cigarette smoke bothers you, dine before 21:00 when the evening bar crowd picks up.',
      badge: 'local-favorite',
      bestDishes: [
        'Crispy Andalusian Calamari',
        'Catalan Seafood Tapas Platter',
        'Grilled Sea Bass & Paella'
      ],
      pros: [
        'Rabat’s go-to Spanish tapas & seafood bar in upscale Mahaj Riad',
        'Easy shopping-center parking, A/C, Wi-Fi, and step-free access',
        'Full cocktail bar, Spanish wines, and polished service'
      ],
      cons: [
        'Gets smoky with indoor cigarette smoke after 21:00',
        'Higher Hay Riad prices and limited seating without advance booking'
      ],
      knowBeforeYouGo: [
        'Book ahead via +212 537 57 18 15—tables fill quickly at dinner.',
        'Expect heavy cigarette smoke later in the evening (post-21:00).'
      ],
      viewType: 'street',
      languagesSpoken: ['French', 'Spanish', 'Arabic', 'English'],
      bestTimeToVisit: 'Early dinner around 19:30 before late-night bar smoke',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Immeuble 16, Centre Commercial Mahaj Riad N°50, Hay Riad, Rabat 10000',
        lat: 33.9612,
        lng: -6.8678
      },
      googleRating: 4.3,
      googleReviewCount: 645,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 190,
      theforkRating: 4.3,
      theforkReviewCount: 40,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 1093,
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
      seasonalHoursNote: 'Open daily 12:00–01:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Sa+Caleta+Mahaj+Riad+Rabat',
      reservationMethod: ['phone', 'online'],
      reservationContact: '+212537571815',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'catalan-tapas-seafood',
            title: 'Catalan Tapas & Seafood',
            items: [
              { id: 'crispy-andalusian-calamari', name: 'Crispy Andalusian Calamari', price: 128, description: 'Lightly battered fried squid rings with lemon and aioli.' },
              { id: 'garlic-gambas-al-ajillo', name: 'Garlic Gambas al Ajillo', price: 145, description: 'Sizzling prawns sautéed in olive oil, garlic, and chili.' },
              { id: 'seafood-paella', name: 'Seafood Paella', price: 210, description: 'Saffron rice cooked with Atlantic shellfish and white fish.' }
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
        tag: 'Upscale Tapas, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Upper-mid Mahaj Riad pricing (~240–350 MAD/person with drinks); credit cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Seafood Turnaround',
        tagColor: 'water',
        tone: 'good',
        description:
          'Clean upscale kitchen with fast seafood tapas turnover.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Moroccan-Spanish Tapas',
        tagColor: 'food',
        tone: 'good',
        description:
          'Trendy Spanish-inspired tapas and drinks catering to Hay Riad’s fashionable scene; serves alcohol.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Smoky Late Evenings (Post-21:00)',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Stylish Mahaj Riad terrace and A/C lounge with parking, though cigarette smoke builds noticeably after 21:00.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Polished, Book Ahead',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Attentive, professional bar and waitstaff; reserve in advance as seating is limited.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-rabat-26',
    city: 'rabat',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'seniors', 'business-friendly', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['fine-dining', 'romantic', 'hidden-gem'],
      foodStyles: ['French-Moroccan', 'Mediterranean', 'Moroccan'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'quiet-mystic', 'sensory-seeker', 'luxury', 'culture'],
      vibeTags: ['tranquil', 'shaded', 'courtyard', 'quiet', 'hidden-gem'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 32,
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
      seatingTypes: ['indoor', 'garden', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'lunch',
        'dinner',
        'afternoon-tea',
        'fine-dining',
        'terrace',
        'courtyard',
        'wifi',
        'ac',
        'parking',
        'family',
        'couple',
        'fine',
        'price-premium',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: "Villa Mandarine (L'Orangerie)",
      neighborhood: 'Souissi',
      description:
        'An intimate boutique garden restaurant nestled inside a fragrant 3-hectare orange grove at 19 Rue Oulad Bou’sbaa in Souissi. Serves refined French- and Mediterranean-inspired cuisine with Moroccan touches amid bougainvillea terraces and orange trees.',
      customStory:
        'Set inside a historic family villa surrounded by 700 orange trees in diplomatic Souissi, Villa Mandarine offers total calm, dappled garden shade, and refined seasonal plates far from city noise.',
      tip: 'Call +212 537 75 20 77 ahead for non-staying lunch or dinner reservations on the shaded jasmine terrace.',
      badge: 'splurge',
      bestDishes: [
        'Citrus-Herb Roasted Sea Bass',
        'Slow-Cooked Moroccan Lamb Tagine',
        'Orange-Blossom Garden Tart'
      ],
      pros: [
        'Unmatched tranquil orange-grove sanctuary in Souissi (4.4/5 across 1,369 Google reviews)',
        'Shaded garden terraces surrounded by jasmine, daturas, and pool',
        'Free on-site parking, A/C salons, Wi-Fi, and licensed wine service'
      ],
      cons: [
        'Suburban Souissi location requires a taxi or car from Centre-Ville',
        'Boutique hotel pricing'
      ],
      knowBeforeYouGo: [
        'Reserve non-resident lunch or dinner ahead by calling +212537752077.',
        'Closes at 22:00 daily; free private parking inside the villa gates.'
      ],
      viewType: 'garden',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: '13:00 lunch under the shaded orange trees',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "19 Rue Oulad Bou'sbaa, Souissi, Rabat 10000, Morocco",
        lat: 33.9785,
        lng: -6.8428
      },
      googleRating: 4.4,
      googleReviewCount: 1369,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 410,
      theforkRating: 4.4,
      theforkReviewCount: 45,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 1369,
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
      seasonalHoursNote: 'Open daily 09:00–22:00 year-round.',
      googleMapsUrl: 'https://maps.google.com/?q=Villa+Mandarine+Rabat',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212537752077',
      bookingUrl: 'https://www.villamandarine.com',
      whatsappNumber: '',
      website: 'https://www.villamandarine.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'orangerie-garden-cuisine',
            title: 'Orangerie Garden Cuisine',
            items: [
              { id: 'citrus-herb-roasted-sea-bass', name: 'Citrus-Herb Roasted Sea Bass', price: 240, description: 'Atlantic sea bass roasted with villa mandarin zest and fennel.' },
              { id: 'slow-cooked-moroccan-lamb-tagine', name: 'Slow-Cooked Moroccan Lamb Tagine', price: 220, description: 'Tender lamb braised with garden herbs and caramelized fruit.' },
              { id: 'orange-blossom-garden-tart', name: 'Orange-Blossom Garden Tart', price: 85, description: 'Light almond-citrus tart scented with orchard blossom water.' }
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
        tag: 'Boutique Villa Rates, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Transparent boutique fine-dining rates (~280–400 MAD/person with wine); Visa and Mastercard accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Impeccable Boutique Hygiene',
        tagColor: 'water',
        tone: 'good',
        description:
          'Boutique hotel kitchen standards using fresh citrus-grove produce and clean indoor/garden facilities.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French-Mediterranean & Moroccan',
        tagColor: 'food',
        tone: 'good',
        description:
          'Refined French-Mediterranean dishes alongside delicate Moroccan classics; serves wine.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet 700-Tree Orange Grove',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Total serenity away from city traffic with shaded jasmine terraces, A/C indoor fireplaces, Wi-Fi, and private parking.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Discreet & Gracious',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Discreet, unhurried diplomatic-grade hospitality; call +212537752077 ahead for terrace tables.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  }
];
