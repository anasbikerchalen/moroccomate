/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: SAIDIA
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 * =========================================================================
 */

import type { EatListing } from '../types';

export const saidiaEat: EatListing[] = [
  {
    id: 'e-saidia-1',
    city: 'saidia',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'business-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch'],
      experienceTypes: ['fine-dining', 'lounge', 'romantic'],
      foodStyles: ['International', 'Mediterranean'],
      cuisineTags: ['international'],
      archetypeAffinity: ['luxury-curator', 'social-collector', 'sensory-seeker', 'luxury', 'romantic'],
      vibeTags: ['sunset-view', 'step-free', 'tranquil'],
      crowdLevel: 'balanced'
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
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'late-night',
        'fine-dining',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'parking',
        'wheelchair-accessible',
        'step-free',
        'fine',
        'price-premium',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'possibly-closed'
    },

    // ── 3. UI ──
    ui: {
      name: 'La Table du Green Teelal',
      neighborhood: 'Marina Saïdia',
      description:
        'An upscale golf-side lounge and restaurant at Saïdia Lacs Golf Course offering panoramic views over the fairways and sunset horizon, serving steaks, seafood tapas, and cocktails.',
      customStory:
        'Perched above the Saïdia Lacs Golf fairways, this clubhouse gastro-lounge earned praise for sunset terrace views before being flagged permanently closed on Google Maps in late 2026.',
      tip: 'Closure Alert: Flagged permanently closed on Google Maps in late 2026—verify operating status at the Golf Club reception before making the drive.',
      badge: 'splurge',
      bestDishes: [
        'Premium Ribeye Steak',
        'Seafood Tapas Platter',
        'Truffle Pasta'
      ],
      pros: [
        'Panoramic elevated vantage point across the golf fairways and horizon',
        'Refined cocktail and wine list with weekend DJ/acoustic lounge sessions',
        'Private upscale setting away from summer beach crowds'
      ],
      cons: [
        'Marked permanently closed on Google Maps in late 2026 (kept hidden pending verification)',
        'Requires private car or taxi inside the golf resort'
      ],
      knowBeforeYouGo: [
        'Flagged permanently closed on Google Maps as of late 2026; verify locally at the Club House before visiting.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Verify active status first; sunset around 18:30',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Club House Golf de Saïdia, Station Balnéaire, Saïdia 60600, Morocco',
        lat: 35.09351,
        lng: -2.26942
      },
      googleRating: 4.1,
      googleReviewCount: 140,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 45,
      theforkRating: 4.0,
      theforkReviewCount: 20,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 140,
      openTime: '08:30',
      closeTime: '03:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:30', closeTime: '03:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:30', closeTime: '03:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:30', closeTime: '03:00', isClosed: false },
        { day: 'Thursday', openTime: '08:30', closeTime: '03:00', isClosed: false },
        { day: 'Friday', openTime: '08:30', closeTime: '03:00', isClosed: false },
        { day: 'Saturday', openTime: '08:30', closeTime: '03:00', isClosed: false },
        { day: 'Sunday', openTime: '08:30', closeTime: '03:00', isClosed: false }
      ],
      seasonalHoursNote: 'Flagged permanently closed on Google Maps in late 2026.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Table+du+Green+Teelal+Saidia',
      reservationMethod: ['phone', 'online'],
      reservationContact: '+212666525552',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          { id: 'e-saidia-1-sec-1', title: 'Clubhouse Grill & Lounge',
            items: [
              { id: 'e-saidia-1-item-1-1', name: 'Premium Ribeye Steak', price: 290, description: 'Char-grilled ribeye with truffle butter and roasted potatoes.' },
              { id: 'e-saidia-1-item-1-2', name: 'Seafood Tapas Platter', price: 220, description: 'Calamari, garlic prawns, and marinated octopus.' }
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
        tag: 'Resort Pricing, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Country-club pricing (~300–450 MAD/person with drinks); credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clubhouse Standards',
        tagColor: 'water',
        tone: 'caution',
        description:
          'Historically maintained clean resort-club standards, though active kitchen status requires confirmation in late 2026.',
        state: 'caution'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'International Gastro-Lounge',
        tagColor: 'food',
        tone: 'good',
        description:
          'Mediterranean steaks, pasta, and tapas with a licensed cocktail bar rather than traditional Moroccan cooking.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Verify Open Status',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Panoramic fairway views and A/C lounge, but currently marked permanently closed on Google Maps.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Call Club House First',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Confirm active seasonal reopening via +212666525552 before traveling to the golf course.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-2',
    city: 'saidia',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'large-groups'],
      mealTypes: ['lunch', 'dinner', 'flexible'],
      experienceTypes: ['casual', 'seafood', 'traditional'],
      foodStyles: ['Mediterranean', 'Moroccan', 'Seafood', 'Italian'],
      cuisineTags: ['international', 'moroccan-traditional', 'seafood'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'history-weaver', 'foodie', 'first-timer'],
      vibeTags: ['bustling', 'family-friendly', 'step-free', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 14,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'beachfront'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'seafood',
        'traditional',
        'medina',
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

    // ── 3. UI ──
    ui: {
      name: 'Samy Playa',
      neighborhood: 'Plage Municipale',
      description:
        "A coastal favorite perched right on Saïdia's golden beachfront. Famous for generous portions of Mediterranean baked sea bass tagines, seafood paella, and stone-baked pizzas.",
      customStory:
        'A landmark along the shoreline off Boulevard Mohamed V, Samy Playa has welcomed summer vacationers for decades—stepping straight off the sand into an airy pavilion for sizzling fish tagines and paellas.',
      tip: 'The sea bass tagine with olives and potatoes cooked in a traditional clay pot is the standout order. Bring cash and expect busy midday crowds in July–August.',
      badge: 'local-favorite',
      bestDishes: [
        'Sea Bass Tagine',
        'Seafood Paella',
        'Quattro Stagioni Pizza'
      ],
      pros: [
        'Direct beachfront terrace location with sea breezes and Mediterranean views',
        'Generous servings of fresh Mediterranean fish tagines and paellas',
        'Lively, welcoming family atmosphere right off the sand'
      ],
      cons: [
        'Cash only payment; Google rating sits at a mixed 3.7/5 across 560 reviews',
        'Peak July–August afternoons bring 20–30 minute waits'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Open daily 12:00–23:00; halal-certified and alcohol-free.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 (outside peak August weekend rush)',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Boulevard Mohamed V, Front de Mer, Plage Municipale, Saïdia 60600',
        lat: 35.08742,
        lng: -2.23418
      },
      googleRating: 3.7,
      googleReviewCount: 560,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 160,
      theforkRating: 4.0,
      theforkReviewCount: 45,
      restaurantguruRating: 3.7,
      restaurantguruReviewCount: 551,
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
      seasonalHoursNote: 'Open daily 12:00–23:00; peak summer volume Jul–Aug.',
      googleMapsUrl: 'https://maps.google.com/?q=Samy+Playa+Saidia',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212536624286',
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
            id: 'mediterranean-seafood',
            title: 'Mediterranean Tagines, Paella & Grilled Catch',
            titleEn: 'Mediterranean Tagines, Paella & Grilled Catch',
            description: 'Beachfront favorites cooked in clay pots and large paella pans along Boulevard Mohamed V.',
            items: [
              { id: 'samy-seabass-tagine', name: 'Sea Bass Tagine', nameEn: 'Mediterranean Sea Bass Clay-Pot Tagine', localName: 'Tajine Loup de Mer', translations: { ar: 'طاجين سمك الدرعي بالزيتون والبطاطس', en: 'Mediterranean Sea Bass Clay-Pot Tagine', es: 'Tajín de Lubina Mediterránea', de: 'Wolfsbarsch-Tajine aus dem Tontopf' }, description: 'Fresh Mediterranean sea bass slow-cooked with potatoes, tomatoes, green peppers, olives, and preserved lemon.', price: 130, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'samy-seafood-paella', name: 'Seafood Paella', nameEn: 'Saffron Mediterranean Seafood Paella', translations: { ar: 'بايلا ثمار البحر المتوسطية', en: 'Saffron Mediterranean Seafood Paella', es: 'Paella de Mariscos del Mediterráneo', de: 'Mediterrane Meeresfrüchte-Paella' }, description: 'Generous saffron rice loaded with Mediterranean prawns, calamari, mussels, and clams.', price: 140, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'samy-mixed-fish-grill', name: 'Grilled Mediterranean Fish & Calamari Plate', nameEn: 'Mixed Grilled Fish & Calamari', translations: { ar: 'طبق السمك والكالمار المشوي', en: 'Mixed Grilled Fish & Calamari', es: 'Pescado y Calamares a la Parrilla', de: 'Gegrillter Fisch & Tintenfisch' }, description: 'Fresh daily catch fillets and tender calamari grilled to order with fries and Moroccan salad.', price: 120, dietary: ['halal', 'gluten-free'] }
            ]
          },
          {
            id: 'pizzas-casual',
            title: 'Wood-Fired Pizzas, Tacos & Burgers',
            titleEn: 'Wood-Fired Pizzas, Tacos & Burgers',
            description: 'Family-friendly pizzeria classics and casual seaside bites.',
            items: [
              { id: 'samy-quattro-stagioni', name: 'Quattro Stagioni Pizza', nameEn: 'Four Seasons Wood-Fired Pizza', translations: { ar: 'بيتزا الفصول الأربعة', en: 'Four Seasons Wood-Fired Pizza', es: 'Pizza Cuatro Estaciones', de: 'Pizza Quattro Stagioni' }, description: 'Crisp pizza topped with mushrooms, artichokes, olives, turkey ham, mozzarella, and tomato sauce.', price: 75, isSignature: true, dietary: ['halal'] },
              { id: 'samy-seafood-pizza', name: 'Pizza Fruits de Mer', nameEn: 'Mediterranean Seafood Pizza', translations: { ar: 'بيتزا فواكه البحر', en: 'Mediterranean Seafood Pizza', es: 'Pizza de Mariscos', de: 'Meeresfrüchte-Pizza' }, description: 'Stone-baked crust topped with mozzarella, shrimp, calamari, and oregano.', price: 85, dietary: ['halal'] },
              { id: 'samy-tacos-burger', name: 'French Tacos / Beach Burger', nameEn: 'Chicken Tacos or Grilled Beef Burger', translations: { ar: 'تاكوس الدجاج أو برغر الشاطئ', en: 'Chicken Tacos or Grilled Beef Burger', es: 'Tacos Franceses o Hamburguesa', de: 'French Tacos oder Strand-Burger' }, description: 'Pressed French tacos with cheese sauce and fries, or grilled beef burger with chips.', price: 55, dietary: ['halal'] }
            ]
          },
          {
            id: 'crepes-drinks',
            title: 'Crêpes, Coffee & Cold Drinks',
            titleEn: 'Crêpes, Coffee & Cold Drinks',
            description: 'Alcohol-free beachside refreshments, sweet crêpes, and Moroccan tea.',
            items: [
              { id: 'samy-nutella-crepe', name: 'Nutella & Banana Crêpe', nameEn: 'Warm Nutella & Banana Crêpe', translations: { ar: 'كريب نوتيلا بالموز', en: 'Warm Nutella & Banana Crêpe', es: 'Crepe de Nutella y Plátano', de: 'Crêpe mit Nutella & Banane' }, description: 'Warm sweet crêpe folded with Nutella spread and sliced fresh banana.', price: 35, dietary: ['halal', 'vegetarian'] },
              { id: 'samy-mint-tea', name: 'Moroccan Mint Tea / Fresh Juice', nameEn: 'Mint Tea or Fresh Orange Juice', translations: { ar: 'أتاي بالنعناع أو عصير طازج', en: 'Mint Tea or Fresh Orange Juice', es: 'Té a la Menta o Zumo Natural', de: 'Minztee oder Frischer Orangensaft' }, description: 'Freshly brewed mint tea (18 MAD) or chilled fresh-squeezed orange juice (22 MAD).', price: 20, dietary: ['halal', 'vegan', 'gluten-free'] }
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
        tag: 'Cash Only (~120–160 MAD)',
        tagColor: 'money',
        tone: 'good',
        description:
          'Fair beachfront pricing (~120–160 MAD/person) with generous seafood plates; strictly cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Clay-Pot Seafood',
        tagColor: 'water',
        tone: 'good',
        description:
          'High summer turnover keeps sea bass tagines and paellas hot and fresh; stick to bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Moroccan-Mediterranean Mix',
        tagColor: 'food',
        tone: 'good',
        description:
          'Standout clay-pot sea bass tagine alongside crowd-pleasing pizzas and tacos; halal-certified and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Busy Sand-Side Pavilion',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Step-free beachfront pavilion with natural sea breeze; noisy and packed during July–August peaks.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Slower Peak Summer Service',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Friendly waiters, though 20–30 minute waits are common during July–August lunches (3.7/5 Google).',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-3',
    city: 'saidia',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'seafood', 'hidden-gem'],
      foodStyles: ['Seafood', 'Moroccan'],
      cuisineTags: ['seafood', 'moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'modern-nomad', 'foodie', 'culture', 'budget'],
      vibeTags: ['authentic', 'hole-in-wall', 'hidden-gem', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 7.5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'dry',
        'lunch',
        'dinner',
        'seafood',
        'traditional',
        'medina',
        'parking',
        'family',
        'budget',
        'price-budget',
        'hidden-gem',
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
      name: 'Nour : Restaurant de Poissons',
      neighborhood: 'Médina',
      description:
        'An authentic, no-frills local institution revered for serving the freshest Mediterranean fish catch. Renowned for grilled swordfish skewers, mixed fish friture, and classic Moroccan tomato-pepper salads.',
      customStory:
        'Rooted in eastern Morocco’s artisanal fishing heritage, Nour sources daily catches at dawn—turning out piping-hot fried platters and grilled espadon for year-round locals.',
      tip: 'Order the mixed friture platter (fried seafood combo) with traditional tomato-onion-pepper Moroccan salad. Bring cash.',
      badge: 'local',
      bestDishes: [
        'Espadon (Swordfish) Skewers',
        'Mixed Fish Friture',
        'Seafood Soup'
      ],
      pros: [
        'Unbeatable freshness with fish sourced daily from local Mediterranean boats',
        'Exceptional value for money with budget-friendly mixed fish platters',
        'Authentic local ambiance where Saïdia residents dine year-round'
      ],
      cons: [
        'Basic diner setting with minimal decor',
        'Cash only; no indoor A/C and limited English'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Limited English spoken—basic French or pointing at fresh fish works best.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Lunch around 13:00 for the freshest morning catch',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Rue Bir Anzarane, Médina, Saïdia 60600, Morocco',
        lat: 35.08392,
        lng: -2.23175
      },
      googleRating: 4.3,
      googleReviewCount: 380,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 95,
      theforkRating: 4.2,
      theforkReviewCount: 30,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 380,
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
      seasonalHoursNote: 'Open daily 12:00–23:00 year-round.',
      googleMapsUrl: 'https://maps.google.com/?q=Nour+Restaurant+de+Poissons+Saidia',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212623306538',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          { id: 'e-saidia-3-sec-1', title: 'Daily Mediterranean Catch',
            items: [
              { id: 'e-saidia-3-item-1-1', name: 'Mixed Fish Friture Platter', price: 75, description: 'Golden-fried sardines, calamari, whiting, and shrimp with crusty bread.' },
              { id: 'e-saidia-3-item-1-2', name: 'Espadon (Swordfish) Skewers', price: 85, description: 'Char-grilled marinated Mediterranean swordfish skewers.' },
              { id: 'e-saidia-3-item-1-3', name: 'Moroccan Seafood Soup', price: 30, description: 'Rich spiced fish and tomato soup.' }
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
        tag: 'Budget Local Fish Rates',
        tagColor: 'money',
        tone: 'good',
        description:
          'Honest local pricing (~65–90 MAD/person) with zero resort markup; strictly cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Morning-Boat Freshness',
        tagColor: 'water',
        tone: 'good',
        description:
          'Daily morning catch and crisp hot frying/grilling turnover keep fish ultra-fresh.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'True Eastern Fish Canteen',
        tagColor: 'food',
        tone: 'good',
        description:
          '100% authentic local seafood eatery without tourist gimmicks; halal-certified and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Simple & No-Frills',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Utilitarian indoor diner with basic tables and no A/C—focused purely on the food.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fast Local Service',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Brisk ~5-minute turnaround; basic French or Darija works best.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-4',
    city: 'saidia',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'seniors', 'friends', 'business-friendly'],
      mealTypes: ['dinner', 'late-night', 'afternoon-tea'],
      experienceTypes: ['fine-dining', 'bistro', 'seafood'],
      foodStyles: ['Mediterranean', 'French-Moroccan', 'Seafood'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'quiet-mystic', 'sensory-seeker', 'romantic', 'foodie'],
      vibeTags: ['tranquil', 'step-free', 'shaded', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 19,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'dinner',
        'late-night',
        'afternoon-tea',
        'seafood',
        'fine-dining',
        'terrace',
        'wifi',
        'ac',
        'beach',
        'parking',
        'wheelchair-accessible',
        'step-free',
        'fine',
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
      name: "L'Olivier Marina Saïdia",
      neighborhood: 'Marina Saïdia',
      description:
        'A refined Mediterranean bistro along the Marina Saïdia promenade. Blends French-Mediterranean bistro dishes with fresh local seafood on a shaded marina-view terrace.',
      customStory:
        'Sheltered beneath wooden pergolas along Marina Saïdia, L’Olivier pairs southern French technique with eastern Mediterranean sea bream and beef carpaccio.',
      tip: 'Note evening-focused hours (17:00–02:00 daily). Sit on the shaded terrace overlooking the marina yachts.',
      badge: 'local-favorite',
      bestDishes: [
        'Grilled Seabream with Herbs',
        'Olivier Beef Carpaccio',
        'Warm Chocolate Fondant'
      ],
      pros: [
        'Picturesque outdoor terrace overlooking yachts and the marina basin',
        'Refined French-Mediterranean recipes with carpaccio and grilled seabream',
        'Card payments accepted with A/C indoors and bilingual staff'
      ],
      cons: [
        'Marina setting commands higher prices than downtown eateries',
        'Opens in the late afternoon (17:00–02:00), not for midday lunch'
      ],
      knowBeforeYouGo: [
        'Opens daily at 17:00 until 02:00.',
        'Credit cards and cash accepted; step-free marina promenade access.'
      ],
      viewType: 'marina',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Early evening around 18:30 on the marina terrace',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Promenade de la Marina, Medina Mall, Marina Saïdia 60600, Morocco',
        lat: 35.09714,
        lng: -2.28852
      },
      googleRating: 4.0,
      googleReviewCount: 110,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 110,
      theforkRating: 4.0,
      theforkReviewCount: 55,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 290,
      openTime: '17:00',
      closeTime: '02:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '17:00', closeTime: '02:00', isClosed: false },
        { day: 'Tuesday', openTime: '17:00', closeTime: '02:00', isClosed: false },
        { day: 'Wednesday', openTime: '17:00', closeTime: '02:00', isClosed: false },
        { day: 'Thursday', openTime: '17:00', closeTime: '02:00', isClosed: false },
        { day: 'Friday', openTime: '17:00', closeTime: '02:00', isClosed: false },
        { day: 'Saturday', openTime: '17:00', closeTime: '02:00', isClosed: false },
        { day: 'Sunday', openTime: '17:00', closeTime: '02:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open evenings 17:00–02:00; peak activity June–September.',
      googleMapsUrl: 'https://maps.google.com/?q=Olivier+Saidia+Marina',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212707107574',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          { id: 'e-saidia-4-sec-1', title: 'Mediterranean Marina Plates',
            items: [
              { id: 'e-saidia-4-item-1-1', name: 'Grilled Seabream with Herbs', price: 175, description: 'Whole fresh sea bream grilled with rosemary, thyme, and olive oil.' },
              { id: 'e-saidia-4-item-1-2', name: 'Olivier Beef Carpaccio', price: 115, description: 'Thinly sliced raw beef tenderloin with parmesan, capers, and rocket.' },
              { id: 'e-saidia-4-item-1-3', name: 'Warm Chocolate Fondant', price: 70, description: 'Molten dark chocolate cake with vanilla ice cream.' }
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
        tag: 'Marina Bistro, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Mid-to-upscale Marina pricing (~180–240 MAD/person); credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Marina Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Refined bistro standards with fresh daily fish and A/C prep rooms.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French-Mediterranean Bistro',
        tagColor: 'food',
        tone: 'good',
        description:
          'Authentic Mediterranean seafood and French bistro classics; halal and alcohol-free.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Peaceful Marina Terrace',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Shaded pergola terrace overlooking the marina harbor with A/C, Wi-Fi, and wheelchair access.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Evenings Only (17:00+)',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Polite bilingual staff serving smoothly from 17:00 into late night.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-5',
    city: 'saidia',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'kids-friendly', 'friends', 'couple'],
      mealTypes: ['lunch', 'dinner', 'flexible'],
      experienceTypes: ['beach-club', 'casual', 'seafood'],
      foodStyles: ['Mediterranean', 'Italian', 'Moroccan'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'family', 'first-timer'],
      vibeTags: ['bustling', 'sunset-view', 'family-friendly', 'step-free'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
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
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'beachfront', 'terrace'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'cafe-pastry',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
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

    // ── 3. UI ──
    ui: {
      name: 'Bravo Beach Club',
      neighborhood: 'Plage Municipale',
      description:
        'A massive beachfront hub right on the sand of Saïdia Beach. Combines a lively pizzeria, seafood grill, and oceanfront lounge with upbeat summer vibes.',
      customStory:
        'Stretching along Boulevard Mohamed V right onto the sand, Bravo Beach Club blends sunbed lounging with wood-fired pizzas and seaside grills.',
      tip: 'Best for a casual lawn or beachfront pizza lunch; recent 2026 reviews note pushy upselling at the café terrace so order clearly from the printed menu.',
      badge: 'local-favorite',
      bestDishes: [
        'Seafood Pizza',
        'Grilled Chicken Skewers',
        'Mixed Seafood Friture'
      ],
      pros: [
        'Front-row beachfront venue with sun loungers and dining tables on the sand',
        'Diverse crowd-pleasing menu ranging from pizzas to fresh fried seafood',
        'Fun, high-energy beach club vibes with late 02:00 closing'
      ],
      cons: [
        'Very mixed recent Google feedback (2.6/5 Google vs 4.8/5 RG) citing slow order fulfillment and pushy cafe upselling',
        'Noisy and crowded during peak summer weekends'
      ],
      knowBeforeYouGo: [
        'Clarify your exact order and confirm total before kitchen prep during busy summer rushes.',
        'Alcohol-free beach club; cards and cash accepted.'
      ],
      viewType: 'beach',
      languagesSpoken: ['French', 'Arabic', 'English'],
      bestTimeToVisit: 'Midday lunch around 13:00 before evening beach rushes',
      averageWaitMinutes: 20,
      exactAddressAndCoordinates: {
        address: 'Boulevard Mohamed V, Plage Municipale, Saïdia 60600, Morocco',
        lat: 35.08912,
        lng: -2.23984
      },
      googleRating: 3.3,
      googleReviewCount: 856,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 120,
      theforkRating: 3.9,
      theforkReviewCount: 40,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 862,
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
      seasonalHoursNote: 'Open daily 12:00–02:00 in summer; quieter off-season hours.',
      googleMapsUrl: 'https://maps.google.com/?q=Bravo+Beach+Club+Saidia',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212661833500',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://www.instagram.com/bravo.univers.gourmand.saidia',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'e-saidia-5-sec-1',
            title: 'Beachfront Pizzas, Pasta & Tacos',
            description: 'Official itemized prices are not published online; prices below are indicative Saïdia Corniche estimates—confirm before ordering.',
            items: [
              { id: 'e-saidia-5-item-1-1', name: 'Seafood Pizza', price: 95, description: 'Thin-crust pizza topped with shrimp, calamari, and mozzarella.', portionNotes: 'Indicative seasonal price; confirm on physical menu.', dietary: ['halal'] },
              { id: 'e-saidia-5-item-margherita', name: 'Classic Margherita / 4-Cheese Pizza', price: 80, description: 'Wood-fired tomato, mozzarella, and basil pizza.', portionNotes: 'Indicative beach-club price (~80–120 MAD pizza range).', dietary: ['halal', 'vegetarian'] },
              { id: 'e-saidia-5-item-pasta', name: 'Seafood or Chicken Tagliatelle', price: 110, description: 'Ribbon pasta tossed in creamy or tomato seafood sauce.', portionNotes: 'Indicative seasonal price; confirm on physical menu.', dietary: ['halal'] },
              { id: 'e-saidia-5-item-tacos', name: 'Grilled Chicken or Mixed French Tacos', price: 70, description: 'Pressed tortilla wrap with cheese sauce and fries.', portionNotes: 'Indicative seasonal price; confirm on physical menu.', dietary: ['halal'] }
            ]
          },
          {
            id: 'e-saidia-5-sec-2',
            title: 'Seaside Grills, Fish & Drinks',
            items: [
              { id: 'e-saidia-5-item-1-2', name: 'Grilled Chicken Skewers', price: 110, description: 'Charcoal skewers served with fries and Moroccan salad.', portionNotes: 'Indicative seasonal price; confirm on physical menu.', dietary: ['halal'] },
              { id: 'e-saidia-5-item-1-3', name: 'Mixed Seafood Friture', price: 150, description: 'Crispy fried Mediterranean fish and calamari platter.', portionNotes: 'Indicative seasonal price; confirm on physical menu.', dietary: ['halal'] },
              { id: 'e-saidia-5-item-fish-grill', name: 'Catch of the Day Grilled Fish', price: 180, description: 'Whole grilled Mediterranean fish served with salad and fries.', portionNotes: 'Indicative seasonal price (~150–200+ MAD); confirm on site.', dietary: ['halal', 'gluten-free'] },
              { id: 'e-saidia-5-item-mocktails', name: 'Fresh Juices, Smoothies & Virgin Cocktails', price: 45, description: 'Chilled beachfront mocktails and fruit juices (alcohol-free venue).', portionNotes: 'Indicative resort-beach price; confirm minimum-spend policy.', dietary: ['halal', 'vegan'] }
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
        tag: 'Watch Upselling / Check Bill',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Beach-club pricing (~150–200 MAD/person); recent Google reviews warn of pushy minimum-spend expectations on drinks—confirm prices first.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Busy Summer Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Fast pizza and grill turnover; stick to freshly baked pizzas, hot grills, and sealed bottled drinks.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Beach-Club Comfort Food',
        tagColor: 'food',
        tone: 'good',
        description:
          'Crowd-pleasing pizzas, burgers, and fried seafood rather than traditional Moroccan stews; dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Loud Sand-Side Club',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Great beachfront lawn and sand access with A/C inside, though very loud and crowded during peak summer weekends.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Mixed Service Reviews',
        tagColor: 'safety',
        tone: 'caution',
        description:
          '2026 Google reviews frequently cite slow delivery of split orders and uneven staff attitude during peak hours.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-6',
    city: 'saidia',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'kids-friendly', 'large-groups', 'friends'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'seafood', 'beach-club'],
      foodStyles: ['Seafood', 'Mediterranean'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'budget', 'first-timer'],
      vibeTags: ['family-friendly', 'bustling', 'step-free', 'local-favorite'],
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
      seatingTypes: ['indoor', 'beachfront'],
      paymentMethods: ['cash'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'seafood',
        'wifi',
        'beach',
        'parking',
        'family',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
        'budget',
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
      name: 'Small Fish Club',
      neighborhood: 'Plage Municipale',
      description:
        'A dynamic beachside eatery and family animation spot at 279 Avenue Mohamed V. Offers crispy fish baskets, grilled sole, and evening family entertainment facing the Mediterranean.',
      customStory:
        'Built right along the sand at 279 Avenue Mohamed V, Small Fish Club pairs generous golden calamari baskets with lively evening family entertainment.',
      tip: 'Go in the late afternoon for their family animation shows and order the crispy fried calamari basket. Cash only.',
      badge: 'local-favorite',
      bestDishes: [
        'Seafood Platter',
        'Grilled Sole',
        'Crispy Calamari Basket'
      ],
      pros: [
        'Right on the sandy beach with uninterrupted ocean breezes',
        'Superb deep-fried calamari and whole grilled sole at family-friendly prices',
        'Kid-friendly atmosphere with seasonal evening entertainment'
      ],
      cons: [
        'Cash only payment; mixed 3.4–3.7/5 recent ratings during summer peak',
        'Can get very noisy on summer holiday evenings'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Halal-certified and alcohol-free.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Late afternoon around 18:00 for family shows',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: '279 Avenue Mohamed V, Plage Municipale, Saïdia 60600, Morocco',
        lat: 35.08819,
        lng: -2.23674
      },
      googleRating: 3.7,
      googleReviewCount: 366,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 190,
      theforkRating: 3.9,
      theforkReviewCount: 65,
      restaurantguruRating: 3.4,
      restaurantguruReviewCount: 679,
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
      seasonalHoursNote: 'Open daily 12:00–01:00 in summer.',
      googleMapsUrl: 'https://maps.google.com/?q=Small+Fish+Club+Saidia',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212648225691',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          { id: 'e-saidia-6-sec-1', title: 'Beachside Fish Baskets',
            items: [
              { id: 'e-saidia-6-item-1-1', name: 'Crispy Calamari Basket', price: 85, description: 'Golden fried squid rings served with fries and lemon.' },
              { id: 'e-saidia-6-item-1-2', name: 'Grilled Whole Sole', price: 115, description: 'Plancha-grilled fresh sole with Moroccan tomato-pepper salad.' },
              { id: 'e-saidia-6-item-1-3', name: 'Family Seafood Platter', price: 190, description: 'Mixed grilled fish, calamari, and shrimp for sharing.' }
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
        tag: 'Family Pricing, Cash Only',
        tagColor: 'money',
        tone: 'good',
        description:
          'Reasonable family fish-basket pricing (~90–140 MAD/person); strictly cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Hot Fried & Grilled Fish',
        tagColor: 'water',
        tone: 'good',
        description:
          'High evening volume keeps calamari and fish baskets moving fast; stick to sealed bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Casual Coastal Fish Shack',
        tagColor: 'food',
        tone: 'good',
        description:
          'Straightforward seaside fried calamari, sole, and fries tailored for families; halal-certified and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Loud & Kid-Friendly',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Step-free beachfront patio with Wi-Fi and entertainment shows; expect high noise on summer nights.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Busy Summer Pacing',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Friendly hosts, though service speed dips during packed peak summer evenings.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-7',
    city: 'saidia',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'kids-friendly', 'friends', 'solo'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'flexible'],
      experienceTypes: ['casual', 'cafes-tea', 'seafood'],
      foodStyles: ['Mediterranean', 'Italian', 'Moroccan'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'first-timer', 'budget'],
      vibeTags: ['bustling', 'step-free', 'local-favorite', 'relaxed'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 9.5,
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
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'cafes-tea',
        'seafood',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'beach',
        'delivery',
        'parking',
        'family',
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
      name: 'La Corniche',
      neighborhood: 'Boulevard Corniche',
      description:
        'A spacious and lively establishment right on Boulevard Mohamed V. Known for breezy windows facing the Mediterranean, delivering fresh grilled sardines, seafood pasta, and Moroccan breakfasts.',
      customStory:
        'Centrally anchored along the palm-lined Corniche promenade, La Corniche serves as Saïdia’s social heartbeat from morning coffee through late-evening plates.',
      tip: 'Stick to their fresh grilled Mediterranean sardines and salads (reviewers note the fish outshines the pizza). Cash only.',
      badge: 'local-favorite',
      bestDishes: [
        'Grilled Mediterranean Sardines',
        'Spaghetti Frutti di Mare',
        'Classic Club Sandwich'
      ],
      pros: [
        'Prime central location directly along the pedestrian corniche strip',
        'Extensive all-day menu from morning breakfast to late grilled fish',
        'Affordable pricing with A/C indoors and wheelchair access'
      ],
      cons: [
        'Cash only payment; food consistency varies across non-fish items (3.7/5 Google)',
        'Peak summer dinner crowds make it energetic and loud'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Grilled Mediterranean fish dishes get much stronger feedback than pizzas.'
      ],
      viewType: 'sea',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Early evening around 18:30 for sea breezes',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Boulevard Mohamed V (3QPH+9HJ), Boulevard Corniche, Saïdia 63600',
        lat: 35.08695,
        lng: -2.23305
      },
      googleRating: 3.7,
      googleReviewCount: 1274,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 340,
      theforkRating: 3.8,
      theforkReviewCount: 110,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 1348,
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
      seasonalHoursNote: 'Open daily 08:00–23:30.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Corniche+Saidia',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212664012955',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          { id: 'e-saidia-7-sec-1', title: 'Corniche Seafood & All-Day Cafe',
            items: [
              { id: 'e-saidia-7-item-1-1', name: 'Grilled Mediterranean Sardines', price: 65, description: 'Fresh charcoal-grilled sardines with tomato salad and bread.' },
              { id: 'e-saidia-7-item-1-2', name: 'Spaghetti Frutti di Mare', price: 85, description: 'Seafood pasta in seasoned tomato sauce.' },
              { id: 'e-saidia-7-item-1-3', name: 'Classic Club Sandwich', price: 50, description: 'Toasted triple-decker chicken sandwich with fries.' }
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
        tag: 'Affordable Corniche, Cash Only',
        tagColor: 'money',
        tone: 'good',
        description:
          'Budget-friendly promenade pricing (~65–100 MAD/person); strictly cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Stick to Fresh Grilled Fish',
        tagColor: 'water',
        tone: 'good',
        description:
          'High daily turnover keeps grilled sardines, juices, and mint tea fresh.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Fish Outshines Pizza',
        tagColor: 'food',
        tone: 'good',
        description:
          'Strong local grilled fish plates; pizza and pasta are casual Moroccan-cafe style; halal-certified and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Bustling Promenade Hub',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Spacious sea-view terrace and A/C indoor salon with step-free access; energetic street-level bustle.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fast Turnaround, Variable Polish',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Rapid promenade pacing, though 3.7/5 Google scores reflect occasional delays when crowded; French/Darija spoken.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-8',
    city: 'saidia',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'couple', 'solo'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'seafood'],
      foodStyles: ['International', 'Seafood'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['sensory-seeker', 'social-collector', 'modern-nomad', 'foodie'],
      vibeTags: ['step-free', 'relaxed', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 19,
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
      seatingTypes: ['indoor'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'seafood',
        'wifi',
        'ac',
        'beach',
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
      name: 'Tokyo Sushi Saïdia',
      neighborhood: 'Marina Saïdia',
      description:
        'A modern Asian-fusion destination in Marina Saïdia. Frequented by summer crowds craving fresh sushi rolls, wok-fried noodles, and fruit mocktails in a sleek air-conditioned setting.',
      customStory:
        'Bringing Pan-Asian stir-fries and rolled sushi to the Oriental coast, Tokyo Sushi operates inside Medina Mall at Marina Saïdia with delivery to surrounding resort apartments.',
      tip: 'Order their signature Dragon Rolls or Beef Pad Thai, or use delivery straight to your Marina villa.',
      badge: 'local-favorite',
      bestDishes: [
        'Dragon Roll',
        'Beef Pad Thai',
        'Shrimp Tempura'
      ],
      pros: [
        'Welcome variety from coastal seafood grills with sushi and wok noodles',
        'Sleek modern interior with A/C, Wi-Fi, and wheelchair access',
        'Delivery available to surrounding Marina villas and resorts'
      ],
      cons: [
        'Higher price point typical of specialty sushi in resort zones',
        'Slower prep times during peak summer evenings (3.9/5 Google)'
      ],
      knowBeforeYouGo: [
        'Opens 13:00–01:00; peak summer months have longest wait times.',
        'Cards and cash accepted; alcohol-free.'
      ],
      viewType: 'interior',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Late evening after 20:30 or weekday lunch',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Centre Commercial Medina Mall, Marina Saïdia 60600, Morocco',
        lat: 35.09658,
        lng: -2.28721
      },
      googleRating: 3.9,
      googleReviewCount: 180,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 45,
      theforkRating: 3.8,
      theforkReviewCount: 25,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 180,
      openTime: '13:00',
      closeTime: '01:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '13:00', closeTime: '01:00', isClosed: false },
        { day: 'Tuesday', openTime: '13:00', closeTime: '01:00', isClosed: false },
        { day: 'Wednesday', openTime: '13:00', closeTime: '01:00', isClosed: false },
        { day: 'Thursday', openTime: '13:00', closeTime: '01:00', isClosed: false },
        { day: 'Friday', openTime: '13:00', closeTime: '01:00', isClosed: false },
        { day: 'Saturday', openTime: '13:00', closeTime: '01:00', isClosed: false },
        { day: 'Sunday', openTime: '13:00', closeTime: '01:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open 13:00–01:00; peak service during summer months.',
      googleMapsUrl: 'https://maps.google.com/?q=Tokyo+Sushi+Saidia',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212536630111',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          { id: 'e-saidia-8-sec-1', title: 'Sushi Rolls & Wok',
            items: [
              { id: 'e-saidia-8-item-1-1', name: 'Dragon Roll (8 pcs)', price: 110, description: 'Tempura shrimp and avocado roll topped with eel sauce.' },
              { id: 'e-saidia-8-item-1-2', name: 'Beef Pad Thai', price: 120, description: 'Stir-fried rice noodles with beef, peanuts, bean sprouts, and tamarind.' },
              { id: 'e-saidia-8-item-1-3', name: 'Shrimp Tempura (6 pcs)', price: 85, description: 'Crispy golden battered prawns with sweet chili dip.' }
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
        tag: 'Resort Sushi Pricing',
        tagColor: 'money',
        tone: 'good',
        description:
          'Standard Moroccan resort sushi rates (~160–240 MAD/person); credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'A/C Prep & Cooked Wok',
        tagColor: 'water',
        tone: 'caution',
        description:
          'Air-conditioned kitchen in Marina Saïdia; during quieter off-season weeks, cooked tempura rolls and pad thai are safer bets than raw sashimi.',
        state: 'caution'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Moroccan-Asian Fusion',
        tagColor: 'food',
        tone: 'good',
        description:
          'Crowd-pleasing fusion sushi rolls and wok noodles tailored for Moroccan resort guests; dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Cool Modern Mall Dining',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Air-conditioned, step-free dining room with Wi-Fi and easy Marina parking.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Made-to-Order Wait',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Freshly rolled sushi can take 20–30 minutes during peak summer evenings.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-9',
    city: 'saidia',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'couple', 'solo'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['beach-club', 'seafood', 'casual'],
      foodStyles: ['Spanish', 'Seafood', 'Mediterranean'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['sensory-seeker', 'social-collector', 'luxury-curator', 'romantic'],
      vibeTags: ['sunset-view', 'bustling', 'step-free', 'local-favorite'],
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
      seatingTypes: ['indoor', 'beachfront', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'seafood',
        'terrace',
        'sunset-view',
        'wifi',
        'beach',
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
      name: 'Le Marbella',
      neighborhood: 'Plage Municipale',
      description:
        'A legendary beachfront spot blending Moroccan coast vibes with Andalusian chiringuito style. Ideal for skewer-grilled sardines, Mediterranean tapas, and sunset mocktails feet from the waves.',
      customStory:
        'Taking design cues from Costa del Sol chiringuitos, Le Marbella sets white beachfront canopies right on the sand for Malaga-style espeto sardines and sunset coolers.',
      tip: 'Arrive before 18:30 on sunny afternoons to snag a front-row sunset table for their Malaga-style grilled sardines.',
      badge: 'local-favorite',
      bestDishes: [
        'Grilled Sardines Marbella Style',
        'Seafood Tapas Platter',
        'Fresh Melon-Mint Cooler'
      ],
      pros: [
        'Unrivaled golden hour sunset terrace positioned feet from the water',
        'Delicious Malaga-style espeto grilled sardines and Spanish tapas plates',
        'Card payments accepted with French and Spanish-speaking staff'
      ],
      cons: [
        'Prime beachfront tables fill completely by 18:30 on sunny days',
        'Limited indoor shelter on unusually windy nights'
      ],
      knowBeforeYouGo: [
        'Arrive before 18:30 for sunset front-row tables.',
        'Cards and cash accepted; alcohol-free.'
      ],
      viewType: 'beach',
      languagesSpoken: ['French', 'Spanish', 'Arabic'],
      bestTimeToVisit: 'Early evening around 18:30 for sunset',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Boulevard Hassan II, Plage Municipale, Saïdia 60600, Morocco',
        lat: 35.08865,
        lng: -2.23812
      },
      googleRating: 4.2,
      googleReviewCount: 410,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 85,
      theforkRating: 4.0,
      theforkReviewCount: 35,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 410,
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
      seasonalHoursNote: 'Open daily 11:00–01:00; peak terrace atmosphere in summer.',
      googleMapsUrl: 'https://maps.google.com/?q=Marbella+Saidia+La+Corniche',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212536625121',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          { id: 'e-saidia-9-sec-1', title: 'Chiringuito Grill & Tapas',
            items: [
              { id: 'e-saidia-9-item-1-1', name: 'Grilled Sardines Marbella Style', price: 80, description: 'Skewer-grilled fresh Mediterranean sardines with sea salt and lemon.' },
              { id: 'e-saidia-9-item-1-2', name: 'Seafood Tapas Platter', price: 145, description: 'Garlic prawns, fried calamari, and marinated anchovies.' },
              { id: 'e-saidia-9-item-1-3', name: 'Fresh Melon-Mint Cooler', price: 32, description: 'Chilled blended melon and garden mint mocktail.' }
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
        tag: 'Mid-Range Beachfront, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Reasonable beachfront tapas pricing (~120–170 MAD/person); credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Skewer Grills',
        tagColor: 'water',
        tone: 'good',
        description:
          'Steady turnover keeps skewer-grilled sardines and seafood hot; stick to bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Andalusian Chiringuito Style',
        tagColor: 'food',
        tone: 'good',
        description:
          'Spanish-Moroccan coastal tapas and Malaga-style grilled sardines; dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Sunset Sand-Side Terrace',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Step-free beachfront canopies with Wi-Fi and sea views; fills fast at sunset.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Friendly Summer Crew',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Warm French/Spanish/Arabic service (~10–15 min wait off-peak).',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-10',
    city: 'saidia',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'drinks'],
      experienceTypes: ['fine-dining', 'lounge'],
      foodStyles: ['Mediterranean', 'Seafood', 'International'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'social-collector', 'luxury'],
      vibeTags: ['live-music', 'bustling', 'step-free'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 30,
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
      paymentMethods: ['credit_card', 'cash'],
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
        'live-music',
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

    // ── 3. UI ──
    ui: {
      name: 'Kim Club',
      neighborhood: 'Boulevard Corniche',
      description:
        'A lively beachfront lounge and dining venue on Avenue Mohamed V along Saïdia’s Plage Corniche. Known for late-night DJ sets, poolside cabanas, cocktails, and Mediterranean plates.',
      customStory:
        'Positioned right along Avenue Mohamed V facing the Corniche beachfront (8C7V3QQ9+86), Kim Club wakes up after 22:00 with DJ sets, cocktails, and late-night lounge tables.',
      tip: 'Best treated as a late-night lounge/DJ spot after 22:00 rather than a quiet dinner; recent dining scores are low (2.7/5 RG), so confirm bottle/minimum spend upfront.',
      badge: 'splurge',
      bestDishes: [
        'Lobster Thermidor',
        'Premium Sushi Platters',
        'Tenderloin Steak'
      ],
      pros: [
        'High-energy nightlife terrace with DJ sets and cabanas right off Avenue Mohamed V',
        'Licensed bar serving cocktails and wine until 03:00',
        'A/C indoor spaces, Wi-Fi, and accessible layout'
      ],
      cons: [
        'Low recent dining scores (2.7/5 Restaurant Guru across 87 reviews) and high prices',
        'Loud DJ music late at night and minimum-spend policies on prime tables'
      ],
      knowBeforeYouGo: [
        'Located on Avenue Mohamed V (Plage Corniche), not inside Marina Saïdia.',
        'Confirm table minimum-spend and dress code ahead via +212661175525.'
      ],
      viewType: 'beach',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Late evening after 22:00 for DJ lounge atmosphere',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue Mohamed V, Plage Saïdia (Boulevard Corniche), Saïdia 63600',
        lat: 35.08834,
        lng: -2.23192
      },
      googleRating: 3.3,
      googleReviewCount: 150,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 65,
      theforkRating: 3.6,
      theforkReviewCount: 30,
      restaurantguruRating: 2.7,
      restaurantguruReviewCount: 87,
      openTime: '13:00',
      closeTime: '03:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '13:00', closeTime: '03:00', isClosed: false },
        { day: 'Tuesday', openTime: '13:00', closeTime: '03:00', isClosed: false },
        { day: 'Wednesday', openTime: '13:00', closeTime: '03:00', isClosed: false },
        { day: 'Thursday', openTime: '13:00', closeTime: '03:00', isClosed: false },
        { day: 'Friday', openTime: '13:00', closeTime: '03:00', isClosed: false },
        { day: 'Saturday', openTime: '13:00', closeTime: '03:00', isClosed: false },
        { day: 'Sunday', openTime: '13:00', closeTime: '03:00', isClosed: false }
      ],
      seasonalHoursNote: 'Peak summer nightlife hours 13:00–03:00; quieter outside July–August.',
      googleMapsUrl: 'https://maps.google.com/?q=Kim+Club+Saidia',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212661175525',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          { id: 'e-saidia-10-sec-1', title: 'Lounge Plates & Bottle Service',
            items: [
              { id: 'e-saidia-10-item-1-1', name: 'Tenderloin Steak', price: 240, description: 'Seared beef tenderloin with peppercorn sauce and fries.' },
              { id: 'e-saidia-10-item-1-2', name: 'Premium Sushi Platter', price: 220, description: 'Assorted maki and California rolls.' },
              { id: 'e-saidia-10-item-1-3', name: 'Signature Lounge Cocktail', price: 120, description: 'House-crafted evening cocktail or mocktail.' }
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
        tag: 'High Club Rates / Confirm Spend',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Steep nightlife pricing (~300–500 MAD+ with drinks) and occasional minimum-spend rules on VIP cabanas—confirm totals first.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Nightlife Bar Venue',
        tagColor: 'water',
        tone: 'good',
        description:
          'Stick to freshly grilled steaks or bottled/canned drinks rather than raw seafood outside peak summer nights.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Club Lounge Menu',
        tagColor: 'food',
        tone: 'good',
        description:
          'International lounge bites (steaks, sushi, tapas) designed around music and cocktails rather than regional cooking.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Loud Late-Night DJs',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'High decibel levels after 22:00 with a dress-code nightlife crowd; A/C inside and step-free terrace.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Mixed Food-Service Reviews',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Low recent food ratings (2.7/5 RG)—better approached for drinks and music than serious dining.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-11',
    city: 'saidia',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'kids-friendly', 'friends', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'culture', 'foodie'],
      vibeTags: ['authentic', 'traditional' === 'traditional' ? 'local-favorite' : 'authentic', 'family-friendly'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 11,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'dry', 'lunch', 'dinner', 'traditional', 'grill', 'medina', 'parking', 'family', 'price-mid', 'hidden-gem', 'authentic', 'ramadan-friendly'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Mardouma',
      neighborhood: 'Médina',
      description: 'An authentic local restaurant on Avenue Moulay Rachid specializing in slow-cooked clay-pit meats ("Mardouma") alongside eastern Oujda-style tanjia.',
      customStory: 'Showcasing eastern Moroccan pit-roasting heritage on Avenue Moulay Rachid, Mardouma seals lamb and beef over smoldering embers for tender regional meats.',
      tip: 'Ask for freshly pulled pit-roasted lamb shoulder and confirm portion weights beforehand; cash only.',
      badge: 'local',
      bestDishes: ['Mardouma Pit Roasted Lamb', 'Traditional Beef Tanjia', 'Eastern Mechoui'],
      pros: ['Rare eastern Moroccan pit-roasted lamb specialty', 'Generous meat portions with fresh khobz', 'Easy parking along Avenue Moulay Rachid'],
      cons: ['Very mixed recent ratings (1.6/5 RG to 3.6/5 BizNiz across 122 reviews)', 'Cash only and limited vegetarian options'],
      knowBeforeYouGo: ['Located on Avenue Moulay Rachid (3QFJ+QWM); cash only.'],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Lunch around 13:00 when the clay pit is freshly opened',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: { address: 'Avenue Moulay Rachid (3QFJ+QWM), Médina, Saïdia 63600', lat: 35.08442, lng: -2.23089 },
      googleRating: 3.6,
      googleReviewCount: 122,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 50,
      theforkRating: 3.8,
      theforkReviewCount: 15,
      restaurantguruRating: 2.6,
      restaurantguruReviewCount: 122,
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
      googleMapsUrl: 'https://maps.google.com/?q=Mardouma+Saidia',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212536625888',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-11-sec-1', title: 'Eastern Clay-Pit Specialties', items: [{ id: 'e-saidia-11-item-1-1', name: 'Mardouma Pit Roasted Lamb (500g)', price: 110, description: 'Slow-cooked pit-roasted lamb shoulder with cumin salt.' }, { id: 'e-saidia-11-item-1-2', name: 'Traditional Beef Tanjia', price: 95, description: 'Braised spiced beef with preserved lemon.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Confirm Meat Weight, Cash', tagColor: 'money', tone: 'caution', description: 'Confirm exact per-kilo or plate price before ordering pit-roasted meats; cash only.', state: 'caution' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'High-Heat Slow Roasting', tagColor: 'water', tone: 'good', description: 'Meats are cooked thoroughly in sealed clay pits; drink sealed bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Eastern Moroccan Pit Roast', tagColor: 'food', tone: 'good', description: 'Authentic regional Mardouma and tanjia heritage; halal-certified and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Simple No-Frills Salon', tagColor: 'safety', tone: 'caution', description: 'Basic indoor dining without A/C or refined decor.', state: 'caution' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Mixed Online Ratings', tagColor: 'safety', tone: 'caution', description: 'Directory ratings vary (1.6–3.6/5); visit at midday when pit batches are freshest.', state: 'caution' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-12',
    city: 'saidia',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'seniors', 'solo'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['fine-dining', 'casual', 'hidden-gem'],
      foodStyles: ['Vegetarian/Vegan', 'Mediterranean', 'Seafood'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['quiet-mystic', 'sensory-seeker', 'modern-nomad', 'foodie'],
      vibeTags: ['tranquil', 'quiet', 'step-free', 'hidden-gem'],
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
      paymentMethods: ['cash', 'credit_card'],
      tags: ['halal', 'vegetarian', 'dry', 'breakfast', 'brunch', 'lunch', 'dinner', 'afternoon-tea', 'seafood', 'fine-dining', 'juice', 'terrace', 'wifi', 'ac', 'beach', 'parking', 'family', 'wheelchair-accessible', 'step-free', 'fine', 'price-mid', 'hidden-gem', 'ramadan-friendly'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Freshmed Eco 66',
      neighborhood: 'Marina Saïdia',
      description: 'An eco-conscious Marina restaurant serving organic Mediterranean bowls, fresh line-caught fish fillets, and cold-pressed wellness juices on a calm waterfront terrace.',
      customStory: 'Designed as a tranquil sanctuary on Quai Ouest, Freshmed Eco 66 prioritizes sustainable coastal greens, detox smoothies, and lightly grilled Mediterranean catches.',
      tip: 'Try the organic sea bass fillet with a cold-pressed green juice on the quiet Marina terrace.',
      badge: 'hidden-gem',
      bestDishes: ['Quinoa & Roasted Veggie Bowl', 'Organic Sea Bass Fillet', 'Cold-Pressed Green Juice'],
      pros: ['Wholesome organic and vegetarian-friendly options', 'Tranquil marina terrace removed from loud beach clubs', 'A/C, Wi-Fi, wheelchair access, and cards accepted'],
      cons: ['Health-focused portion sizes', 'Closes at 22:30, earlier than Marina nightlife spots'],
      knowBeforeYouGo: ['Cards and cash accepted; step-free Marina quayside access.'],
      viewType: 'marina',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Lunch around 13:00 for calm terrace dining',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: { address: 'Quai Ouest, Marina Saïdia 60600, Morocco', lat: 35.09689, lng: -2.28915 },
      googleRating: 4.4,
      googleReviewCount: 190,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 78,
      theforkRating: 4.3,
      theforkReviewCount: 30,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 190,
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
      seasonalHoursNote: 'Open daily 09:00–22:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Freshmed+Eco+66+Saidia',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212536630444',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-12-sec-1', title: 'Organic Bowls & Coastal Fish', items: [{ id: 'e-saidia-12-item-1-1', name: 'Organic Sea Bass Fillet', price: 145, description: 'Steamed or lightly grilled sea bass with roasted Mediterranean greens.' }, { id: 'e-saidia-12-item-1-2', name: 'Quinoa & Roasted Veggie Bowl', price: 95, description: 'Protein quinoa bowl with avocado, herbs, and citrus dressing.' }, { id: 'e-saidia-12-item-1-3', name: 'Cold-Pressed Green Juice', price: 40, description: 'Fresh apple, cucumber, mint, and lemon.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fair Eco Marina, Cards OK', tagColor: 'money', tone: 'good', description: 'Clear menu pricing (~120–170 MAD/person); credit cards and cash accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Wellness Kitchen', tagColor: 'water', tone: 'good', description: 'High hygiene standards with fresh organic produce and cold-pressed juices.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Light Mediterranean Wellness', tagColor: 'food', tone: 'good', description: 'Clean Mediterranean bowls and fish prepared with minimal oils; dry and halal.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Quiet Quai Terrace', tagColor: 'safety', tone: 'good', description: 'Calm waterfront Marina terrace with A/C, Wi-Fi, and wheelchair access.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Attentive & Unhurried', tagColor: 'safety', tone: 'good', description: 'Polite French- and English-speaking staff.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-13',
    city: 'saidia',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'kids-friendly', 'friends', 'couple'],
      mealTypes: ['breakfast', 'brunch', 'afternoon-tea', 'late-night'],
      experienceTypes: ['cafes-tea', 'bakery', 'casual'],
      foodStyles: ['Cafe & Pastry', 'Italian'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'first-timer', 'foodie'],
      vibeTags: ['bustling', 'family-friendly', 'step-free', 'local-favorite'],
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
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['halal', 'vegetarian', 'dry', 'breakfast', 'brunch', 'afternoon-tea', 'late-night', 'cafes-tea', 'cafe-pastry', 'coffee', 'terrace', 'wifi', 'ac', 'beach', 'delivery', 'parking', 'family', 'family-friendly', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Venezia Ice Marina Saïdia',
      neighborhood: 'Marina Saïdia',
      description: 'A flagship Moroccan artisanal gelato and crêperie franchise perched along the Marina promenade, famous for Italian-style ice cream sundaes, Belgian waffles, and late-night yacht views.',
      customStory: 'Occupying a prime corner of the Marina promenade, Venezia Ice draws evening strollers until 03:00 for pistachio waffles, espresso, and multi-scoop gelato cups.',
      tip: 'Expect queues between 21:00 and 23:30 in summer; grab a sunset sundae around 18:30 for easier seating.',
      badge: 'local-favorite',
      bestDishes: ['Pistachio and Almond Waffles', 'Coppa Venezia Ice Cream Cup', 'Choc-Strawberry Crêpe'],
      pros: ['Huge selection of Italian-style gelato, waffles, and crêpes', 'Waterfront patio overlooking docked yachts', 'Open late until 03:00 with cards, A/C, and Wi-Fi'],
      cons: ['Long evening queues during summer months (21:00–23:30)'],
      knowBeforeYouGo: ['Walk-in only; peak evening crowds in July–August.'],
      viewType: 'marina',
      languagesSpoken: ['French', 'Arabic', 'English'],
      bestTimeToVisit: 'Early evening around 18:30 before the post-dinner rush',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: { address: 'Front Marina, Medina Mall, Marina Saïdia 60600, Morocco', lat: 35.09738, lng: -2.28785 },
      googleRating: 4.1,
      googleReviewCount: 880,
      tripadvisorRating: 3.9,
      tripadvisorReviewCount: 220,
      theforkRating: 4.0,
      theforkReviewCount: 90,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 880,
      openTime: '08:00',
      closeTime: '03:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '03:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '03:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '03:00', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '03:00', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '03:00', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '03:00', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '03:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 08:00–03:00 in summer.',
      googleMapsUrl: 'https://maps.google.com/?q=Venezia+Ice+Marina+Saidia',
      reservationMethod: ['walk-in'],
      reservationContact: '+212536630090',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-13-sec-1', title: 'Gelato, Waffles & Crêpes', items: [{ id: 'e-saidia-13-item-1-1', name: 'Coppa Venezia Ice Cream Cup', price: 55, description: 'Three-scoop artisanal gelato sundae with whipped cream and toppings.' }, { id: 'e-saidia-13-item-1-2', name: 'Pistachio & Almond Waffle', price: 48, description: 'Warm Belgian waffle drizzled with pistachio cream and roasted almonds.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Franchise Menu', tagColor: 'money', tone: 'good', description: 'Clear printed menu pricing (~40–70 MAD); cards and cash accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean National Chain', tagColor: 'water', tone: 'good', description: 'Moroccan flagship dessert chain with high gelato turnover and A/C prep.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Italian-Style Gelato & Crêpes', tagColor: 'food', tone: 'good', description: 'Reliable Belgian waffles and gelato rather than traditional Moroccan pastries; halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Lively Yacht Waterfront', tagColor: 'safety', tone: 'good', description: 'Step-free Marina promenade patio with Wi-Fi and A/C inside; crowded after 21:00.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Summer Evening Queues', tagColor: 'safety', tone: 'caution', description: 'Friendly counter team, though 21:00–23:30 lines move slowly in peak season.', state: 'caution' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-14',
    city: 'saidia',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'friends', 'business-friendly', 'family', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Mediterranean', 'Italian', 'Cafe & Pastry'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'nomad'],
      vibeTags: ['relaxed', 'step-free', 'local-favorite'],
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
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['halal', 'vegetarian', 'dry', 'breakfast', 'lunch', 'dinner', 'afternoon-tea', 'cafes-tea', 'cafe-pastry', 'coffee', 'juice', 'wifi', 'ac', 'beach', 'delivery', 'parking', 'family', 'wheelchair-accessible', 'step-free', 'price-mid', 'local-favorite', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Plaza',
      neighborhood: 'Marina Saïdia',
      description: 'A modern, air-conditioned café-restaurant inside Medina Mall serving breakfast sets, penne pasta, club sandwiches, and smoothies.',
      customStory: 'An easy cool retreat inside Medina Mall for midday Wi-Fi, morning breakfast boards, and shaded booth seating away from summer sun.',
      tip: 'Great value breakfast sets with freshly squeezed orange juice and olive oil.',
      badge: 'local-favorite',
      bestDishes: ['Penne Alfredo', 'Gourmet Club Sandwich', 'Fresh Orange-Peach Smoothie'],
      pros: ['Cool A/C haven inside Medina Mall with reliable Wi-Fi', 'Wheelchair accessible with parking and credit cards accepted'],
      cons: ['Mall interior view rather than water view'],
      knowBeforeYouGo: ['Open daily 09:00–00:00 inside Medina Mall; alcohol-free.'],
      viewType: 'interior',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Morning breakfast or midday A/C coffee break',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: { address: 'Medina Mall Saïdia, Niveau 0, Marina Saïdia 60600, Morocco', lat: 35.09635, lng: -2.28652 },
      googleRating: 4.0,
      googleReviewCount: 240,
      tripadvisorRating: 3.9,
      tripadvisorReviewCount: 65,
      theforkRating: 3.9,
      theforkReviewCount: 30,
      restaurantguruRating: 4.0,
      restaurantguruReviewCount: 240,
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
      seasonalHoursNote: 'Open daily 09:00–00:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Plaza+Medina+Mall+Saidia',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212536630321',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-14-sec-1', title: 'Cafe Breakfasts & Bistro Plates', items: [{ id: 'e-saidia-14-item-1-1', name: 'Penne Alfredo', price: 85, description: 'Creamy chicken mushroom penne pasta.' }, { id: 'e-saidia-14-item-1-2', name: 'Gourmet Club Sandwich', price: 65, description: 'Triple-decker toasted sandwich with fries.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Clear Mall Pricing, Cards OK', tagColor: 'money', tone: 'good', description: 'Fair Marina mall cafe rates (~65–110 MAD); cards and cash accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Modern Cafe', tagColor: 'water', tone: 'good', description: 'Tidy indoor kitchen and fresh-pressed juices.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Modern Mediterranean Cafe', tagColor: 'food', tone: 'good', description: 'Standard international cafe classics; dry and halal.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Cool A/C & Wi-Fi', tagColor: 'safety', tone: 'good', description: 'Air-conditioned booths inside Medina Mall with step-free access.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Consistent Cafe Service', tagColor: 'safety', tone: 'good', description: 'Brisk, polite staff.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-15',
    city: 'saidia',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner', 'flexible'],
      experienceTypes: ['street-food', 'seafood', 'casual', 'hidden-gem'],
      foodStyles: ['Seafood', 'Moroccan'],
      cuisineTags: ['seafood', 'moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'sensory-seeker', 'budget', 'foodie'],
      vibeTags: ['authentic', 'hole-in-wall', 'hidden-gem', 'bustling'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 5.5,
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
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'dry', 'lunch', 'dinner', 'seafood', 'street-food', 'medina', 'budget', 'price-budget', 'hidden-gem', 'hole-in-wall', 'authentic', 'ramadan-friendly'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Snack Poisson Morad',
      neighborhood: 'Médina',
      description: 'A budget-friendly local seafood snack stall in the old market center, serving lightning-fast fried calamari rings, grilled sardine fillets, and spicy Moroccan dips.',
      customStory: 'Tucked inside the Derb El Souk market grid, Morad turns out paper-lined trays of crisp fried calamari and sardines straight from hot frying cauldrons.',
      tip: 'Ask for extra spicy tomato chili sauce with your fried calamari tray. Cash only.',
      badge: 'local',
      bestDishes: ['Crispy Fried Calamari', 'Grilled Sardine Fillets', 'Moroccan Tomato Salad'],
      pros: ['Rock-bottom street-food prices for hot Mediterranean fish', 'Fast takeaway or quick stool service'],
      cons: ['Very compact sidewalk space; minimal online verification (verify hours locally)', 'Cash only; limited English'],
      knowBeforeYouGo: ['Cash only in small bills; basic street stall.'],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Lunch around 13:00',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: { address: 'Derb El Souk, Médina, Saïdia 60600, Morocco', lat: 35.08315, lng: -2.23242 },
      googleRating: 4.1,
      googleReviewCount: 45,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 15,
      theforkRating: 4.0,
      theforkReviewCount: 5,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 45,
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
      seasonalHoursNote: 'Open daily 11:00–22:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Snack+Poisson+Morad+Saidia',
      reservationMethod: ['walk-in'],
      reservationContact: '+212612345000',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-15-sec-1', title: 'Street-Side Fried Fish', items: [{ id: 'e-saidia-15-item-1-1', name: 'Crispy Fried Calamari Tray', price: 45, description: 'Hot golden calamari with khobz and spicy dip.' }, { id: 'e-saidia-15-item-1-2', name: 'Grilled Sardine Fillets', price: 30, description: 'Seasoned fresh sardines grilled to order.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Cheap Local Snack Cash', tagColor: 'money', tone: 'good', description: 'Ultra-budget pricing (~40–55 MAD/person); cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Eat Freshly Fried Batches', tagColor: 'water', tone: 'caution', description: 'High-heat street frying; pick freshly dropped batches and sealed bottled drinks.', state: 'caution' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Authentic Market Fish Stall', tagColor: 'food', tone: 'good', description: 'Genuine Moroccan souk fried-fish counter; halal-certified and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Tiny Alley Stall', tagColor: 'safety', tone: 'caution', description: 'Minimal sidewalk stools with no A/C.', state: 'caution' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Fast Walk-In Counter', tagColor: 'safety', tone: 'good', description: 'Rapid counter service in Darija/French.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-16',
    city: 'saidia',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'kids-friendly', 'couple', 'seniors', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'late-night'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'culture', 'foodie'],
      vibeTags: ['authentic', 'family-friendly', 'step-free'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 10,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'lunch', 'dinner', 'late-night', 'traditional', 'medina', 'parking', 'family', 'family-friendly', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'authentic', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Paloma Blanca',
      neighborhood: 'Médina',
      description: 'A long-standing traditional Moroccan restaurant on Avenue Mohamed V serving homestyle beef tagines, harira soup, and Friday seven-vegetable couscous late into the night.',
      customStory: 'Operating on Avenue Mohamed V in the Médina quarter (3QPH+9P), Paloma Blanca serves locals from 09:00 morning breakfasts through 02:30 late-night tagines.',
      tip: 'Try their Friday seven-vegetable couscous; note mixed recent Google scores (3.5/5 across 116 reviews) and bring cash.',
      badge: 'local',
      bestDishes: ['Seven Vegetable Couscous', 'Beef Tagine with Prunes', 'Harira Soup with Dates'],
      pros: ['Long hours (09:00–02:30) with wheelchair-accessible entry', 'Honest everyday prices for traditional Friday couscous and harira'],
      cons: ['Mixed recent online ratings (3.5/5 Google across 116 reviews)', 'Cash only and no A/C'],
      knowBeforeYouGo: ['Located on Avenue Mohamed V (3QPH+9P); cash only.'],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Friday lunch around 13:00 for couscous',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: { address: 'Avenue Mohamed V (3QPH+9P), Médina, Saïdia 63600, Morocco', lat: 35.08592, lng: -2.22068 },
      googleRating: 3.5,
      googleReviewCount: 116,
      tripadvisorRating: 3.7,
      tripadvisorReviewCount: 45,
      theforkRating: 3.8,
      theforkReviewCount: 15,
      restaurantguruRating: 3.6,
      restaurantguruReviewCount: 116,
      openTime: '09:00',
      closeTime: '02:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '02:30', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '02:30', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '02:30', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '02:30', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '02:30', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '02:30', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '02:30', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 09:00–02:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Paloma+Blanca+Saidia',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212536625999',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-16-sec-1', title: 'Homestyle Tagines & Couscous', items: [{ id: 'e-saidia-16-item-1-1', name: 'Seven-Vegetable Couscous', price: 85, description: 'Steamed semolina with beef and seasonal vegetables.' }, { id: 'e-saidia-16-item-1-2', name: 'Beef Tagine with Prunes', price: 90, description: 'Slow-cooked beef in sweet spiced sauce.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Budget Local, Cash Only', tagColor: 'money', tone: 'good', description: 'Affordable local prices (~70–100 MAD/person); cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Stick to Hot Tagines', tagColor: 'water', tone: 'good', description: 'Order freshly simmered harira, couscous, and clay-pot tagines with sealed water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Homestyle Moroccan', tagColor: 'food', tone: 'good', description: 'Everyday Moroccan home dishes; halal-certified and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Accessible Casual Room', tagColor: 'safety', tone: 'good', description: 'Step-free dining room on Av. Mohamed V without A/C.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Variable Pacing (3.5★)', tagColor: 'safety', tone: 'caution', description: 'Recent Google feedback (3.5/5) notes occasional waits during busy nights.', state: 'caution' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-17',
    city: 'saidia',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'kids-friendly', 'friends', 'solo'],
      mealTypes: ['lunch', 'dinner', 'afternoon-tea', 'late-night'],
      experienceTypes: ['casual', 'bakery', 'street-food'],
      foodStyles: ['Cafe & Pastry', 'International'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'sensory-seeker', 'budget', 'first-timer'],
      vibeTags: ['step-free', 'family-friendly', 'local-favorite', 'relaxed'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 6,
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
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'afternoon-tea', 'late-night', 'street-food', 'cafe-pastry', 'medina', 'beach', 'delivery', 'family', 'family-friendly', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: "O'Ptit Belge",
      neighborhood: 'Boulevard Corniche',
      description: 'A relaxed Belgian-style snack parlor on Boulevard Moulay Abdellah near the beachfront. Specializes in double-fried Belgian frites with Samurai and Andalouse sauces, caramelized Liège waffles, and savory paninis.',
      customStory: 'Bringing Belgian snacking craft to Boulevard Moulay Abdellah, O’Ptit Belge uses pearl sugar for crisp Liège waffles and double-fries hand-cut potatoes until 02:00.',
      tip: 'Opens from 13:00 to 02:00 on Boulevard Moulay Abdellah—grab a caramelized Liège waffle after the beach.',
      badge: 'local-favorite',
      bestDishes: ['Liege Waffles with Cream', 'Authentic Belgian Fries with Samurai Sauce', 'Smoked Turkey Panini'],
      pros: ['Genuine double-fried Belgian frites and imported pearl-sugar Liège waffles', 'Open late until 02:00 with quick counter service and 4.4–4.6/5 local reviews'],
      cons: ['Limited indoor seating; cash only'],
      knowBeforeYouGo: ['Located on Boulevard Moulay Abdellah (opens at 13:00 daily).', 'Cash only.'],
      viewType: 'street',
      languagesSpoken: ['French', 'Arabic'],
      bestTimeToVisit: 'Evening after 20:00 for fresh waffles and fries',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: { address: 'Boulevard Moulay Abdellah, Saïdia 63600, Morocco', lat: 35.08645, lng: -2.23412 },
      googleRating: 4.4,
      googleReviewCount: 91,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 65,
      theforkRating: 4.1,
      theforkReviewCount: 25,
      restaurantguruRating: 4.0,
      restaurantguruReviewCount: 91,
      openTime: '13:00',
      closeTime: '02:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '13:00', closeTime: '02:00', isClosed: false },
        { day: 'Tuesday', openTime: '13:00', closeTime: '02:00', isClosed: false },
        { day: 'Wednesday', openTime: '13:00', closeTime: '02:00', isClosed: false },
        { day: 'Thursday', openTime: '13:00', closeTime: '02:00', isClosed: false },
        { day: 'Friday', openTime: '13:00', closeTime: '02:00', isClosed: false },
        { day: 'Saturday', openTime: '13:00', closeTime: '02:00', isClosed: false },
        { day: 'Sunday', openTime: '13:00', closeTime: '02:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 13:00–02:00.',
      googleMapsUrl: 'https://maps.google.com/?q=O+Ptit+Belge+Saidia',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212609933581',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-17-sec-1', title: 'Belgian Frites & Liège Waffles', items: [{ id: 'e-saidia-17-item-1-1', name: 'Belgian Fries with Samurai Sauce', price: 25, description: 'Double-fried hand-cut potatoes with spiced Belgian sauce.' }, { id: 'e-saidia-17-item-1-2', name: 'Caramelized Liège Waffle', price: 30, description: 'Pearl-sugar waffle topped with warm chocolate or cream.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Budget Snack Counter', tagColor: 'money', tone: 'good', description: 'Affordable ~30–60 MAD snack prices; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Hot-Pressed & Fried Fresh', tagColor: 'water', tone: 'good', description: 'Fries and waffles cooked fresh to order.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Belgian Frites & Waffles', tagColor: 'food', tone: 'good', description: 'Authentic Belgian-Moroccan snack counter; dry and halal.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Quick Takeaway Spot', tagColor: 'safety', tone: 'good', description: 'Step-free counter with minimal seating; best for takeaway.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Fast Late-Night Counter', tagColor: 'safety', tone: 'good', description: 'Quick 5-minute turnaround until 02:00.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-18',
    city: 'saidia',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'family', 'kids-friendly', 'solo'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual'],
      foodStyles: ['International', 'Grill & BBQ'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'budget'],
      vibeTags: ['bustling', 'step-free', 'family-friendly'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 9.5,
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
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'late-night', 'street-food', 'wifi', 'ac', 'beach', 'delivery', 'parking', 'family', 'family-friendly', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Beau Burger Saidia',
      neighborhood: 'Marina Saïdia',
      description: 'A trendy burger shop inside Medina Mall serving crispy-edged halal beef smash burgers on brioche buns, truffle mayo fries, and thick milkshakes.',
      customStory: 'Bringing flat-top smash burgers to Marina Saïdia, Beau Burger sears fresh halal beef in toasted brioche until 01:00.',
      tip: 'The Double Cheese Smash Burger is their most consistent plate; cards accepted.',
      badge: 'local-favorite',
      bestDishes: ['Double Smash Cheese Burger', 'Truffle Mayo Fries', 'Speculoos Milkshake'],
      pros: ['Crispy smash burgers on brioche with loaded fries and milkshakes', 'A/C mall setting with Wi-Fi, parking, and card payments'],
      cons: ['Modest 3.8/5 score due to summer rush waits'],
      knowBeforeYouGo: ['Inside Medina Mall; halal-certified and dry.'],
      viewType: 'interior',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Late evening after 20:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: { address: 'Medina Mall Saïdia, Rez-de-Chaussée, Marina Saïdia 60600', lat: 35.09642, lng: -2.28695 },
      googleRating: 3.8,
      googleReviewCount: 310,
      tripadvisorRating: 3.7,
      tripadvisorReviewCount: 80,
      theforkRating: 3.7,
      theforkReviewCount: 35,
      restaurantguruRating: 3.8,
      restaurantguruReviewCount: 310,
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
      googleMapsUrl: 'https://maps.google.com/?q=Beau+Burger+Saidia',
      reservationMethod: ['walk-in'],
      reservationContact: '+212536630808',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-18-sec-1', title: 'Smash Burgers & Shakes', items: [{ id: 'e-saidia-18-item-1-1', name: 'Double Smash Cheese Burger', price: 75, description: 'Two crispy smashed halal patties with cheddar on brioche.' }, { id: 'e-saidia-18-item-1-2', name: 'Speculoos Milkshake', price: 42, description: 'Thick cookie-butter milkshake.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Mall Pricing, Cards OK', tagColor: 'money', tone: 'good', description: 'Clear counter pricing (~80–110 MAD/combo); cards and cash accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean A/C Burger Counter', tagColor: 'water', tone: 'good', description: 'Halal-certified beef seared hot to order.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Fast-Casual Smash Burgers', tagColor: 'food', tone: 'good', description: 'Modern American-style smash burgers; halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'A/C Commercial Mall', tagColor: 'safety', tone: 'good', description: 'Air-conditioned, step-free dining inside Medina Mall.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Slower During Summer Peak', tagColor: 'safety', tone: 'caution', description: 'Modest summer dinner waits when mall foot traffic spikes.', state: 'caution' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-19',
    city: 'saidia',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'family', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Moroccan', 'Mediterranean', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'international', 'cafe-pastry'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'budget'],
      vibeTags: ['bustling', 'step-free', 'local-favorite'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 7,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'lunch', 'dinner', 'afternoon-tea', 'late-night', 'cafes-tea', 'cafe-pastry', 'tea', 'terrace', 'ac', 'beach', 'parking', 'family', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Café Dubai',
      neighborhood: 'Boulevard Corniche',
      description: 'An energetic Corniche café and sports-screening terrace on Boulevard Mohamed V, famous for thick avocado-almond shakes, crêpes, Moroccan breakfasts, and live football nights.',
      customStory: 'A landmark social hangout along Boulevard Mohamed V drawing match-night crowds for rich avocado panaché shakes and late-night mint tea until 02:00.',
      tip: 'Arrive early on Champions League match nights for a terrace screen view; cash only.',
      badge: 'local',
      bestDishes: ['Moroccan Avocado Milkshake', 'Creamy Crepe with Nutella', 'Mint Tea Pot'],
      pros: ['Large terrace with multiple live football screens', 'Thick Moroccan avocado-almond shakes and early 07:00 opening'],
      cons: ['Very loud during major matches; cash only'],
      knowBeforeYouGo: ['Cash only in Moroccan dirhams.'],
      viewType: 'sea',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Morning breakfast or evening football match screenings',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: { address: 'Boulevard Mohamed V, Boulevard Corniche, Saïdia 60600, Morocco', lat: 35.08588, lng: -2.23365 },
      googleRating: 4.1,
      googleReviewCount: 280,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 60,
      theforkRating: 4.0,
      theforkReviewCount: 20,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 280,
      openTime: '07:00',
      closeTime: '02:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:00', closeTime: '02:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:00', closeTime: '02:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:00', closeTime: '02:00', isClosed: false },
        { day: 'Thursday', openTime: '07:00', closeTime: '02:00', isClosed: false },
        { day: 'Friday', openTime: '07:00', closeTime: '02:00', isClosed: false },
        { day: 'Saturday', openTime: '07:00', closeTime: '02:00', isClosed: false },
        { day: 'Sunday', openTime: '07:00', closeTime: '02:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 07:00–02:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Dubai+Saidia',
      reservationMethod: ['walk-in'],
      reservationContact: '+212536625050',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-19-sec-1', title: 'Shakes, Crêpes & Tea', items: [{ id: 'e-saidia-19-item-1-1', name: 'Moroccan Avocado-Almond Shake', price: 32, description: 'Creamy avocado smoothie with roasted almonds and honey.' }, { id: 'e-saidia-19-item-1-2', name: 'Nutella Crêpe & Mint Tea', price: 40, description: 'Warm chocolate crêpe paired with fresh mint tea.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Budget Cafe, Cash Only', tagColor: 'money', tone: 'good', description: 'Affordable cafe pricing (~30–65 MAD); cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fresh Blended Shakes', tagColor: 'water', tone: 'good', description: 'High turnover on shakes, crêpes, and hot mint tea.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Moroccan Sports Cafe', tagColor: 'food', tone: 'good', description: 'Classic Moroccan boulevard cafe experience; halal-certified and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Loud Match Nights', tagColor: 'safety', tone: 'caution', description: 'Step-free Corniche terrace with A/C inside, very loud during football matches.', state: 'caution' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Fast Cafe Turnaround', tagColor: 'safety', tone: 'good', description: 'Brisk service from 07:00 to 02:00.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-20',
    city: 'saidia',
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'business-friendly', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'traditional'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'sensory-seeker', 'luxury', 'culture', 'foodie'],
      vibeTags: ['authentic', 'step-free', 'tranquil'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 26,
      isHalal: true,
      halalStatus: 'halal-certified',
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['credit_card', 'cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'fine-dining', 'traditional', 'wifi', 'ac', 'beach', 'parking', 'family', 'wheelchair-accessible', 'step-free', 'fine', 'price-premium', 'authentic', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'La Kasbah',
      neighborhood: 'Marina Saïdia',
      description: 'An upscale Moroccan restaurant on the first floor of Medina Mall in Marina Saïdia, pairing zellige and carved cedar interiors with royal pigeon pastilla and lamb-apricot tagines.',
      customStory: 'Bringing formal Moroccan gastronomy to Marina Saïdia, La Kasbah blends hand-carved cedarwood and acoustic oud melodies with delicate pastillas and slow-cooked lamb.',
      tip: 'Order their Royal Pigeon Pastilla and reserve ahead for summer weekend evenings.',
      badge: 'splurge',
      bestDishes: ['Royal Pigeon Pastilla', 'Lamb Tagine with Apricots and Almonds', 'Seafood Pastilla'],
      pros: ['Refined Moroccan architectural salon with A/C, Wi-Fi, and wheelchair access', 'Standout pigeon pastilla and lamb tagines; cards accepted'],
      cons: ['Premium Marina pricing; dry (no alcohol)'],
      knowBeforeYouGo: ['On the 1st floor of Medina Mall (elevator access); alcohol-free.'],
      viewType: 'interior',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Early evening around 19:30 for dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: { address: 'Medina Mall Saïdia, 1er Étage, Marina Saïdia 60600, Morocco', lat: 35.09672, lng: -2.28741 },
      googleRating: 4.5,
      googleReviewCount: 210,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 75,
      theforkRating: 4.4,
      theforkReviewCount: 40,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 210,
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
      googleMapsUrl: 'https://maps.google.com/?q=La+Kasbah+Medina+Mall+Saidia',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212536630777',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-20-sec-1', title: 'Royal Moroccan Classics', items: [{ id: 'e-saidia-20-item-1-1', name: 'Royal Pigeon Pastilla', price: 185, description: 'Crisp layered filo pie with saffron poultry, almonds, and cinnamon.' }, { id: 'e-saidia-20-item-1-2', name: 'Lamb Tagine with Apricots & Almonds', price: 195, description: 'Slow-cooked lamb glazed with sweet dried apricots.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Upscale Marina, Cards OK', tagColor: 'money', tone: 'good', description: 'Premium resort pricing (~240–300 MAD/person); credit cards and cash accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Spotless Mall Fine Dining', tagColor: 'water', tone: 'good', description: 'Clean air-conditioned halal kitchen.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Elevated Moroccan Classics', tagColor: 'food', tone: 'good', description: 'Authentic pastillas and lamb tagines; halal-certified and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Ornate A/C Salon', tagColor: 'safety', tone: 'good', description: 'Zellige decor, A/C, Wi-Fi, elevator access, and parking.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Polished Table Service', tagColor: 'safety', tone: 'good', description: 'Attentive bilingual staff; reserve for summer weekends.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── TASK 3 ADDITIONS: 6 NEW VERIFIED FAMOUS SAÏDIA RESTAURANTS ──
  {
    id: 'e-saidia-21',
    city: 'saidia',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea', 'late-night'],
      experienceTypes: ['casual', 'cafes-tea'],
      foodStyles: ['Cafe & Pastry', 'Moroccan', 'International'],
      cuisineTags: ['cafe-pastry', 'international', 'moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'local-favorite', 'relaxed'],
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
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: true,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'lunch', 'dinner', 'afternoon-tea', 'late-night', 'cafes-tea', 'cafe-pastry', 'coffee', 'juice', 'terrace', 'wifi', 'ac', 'medina', 'delivery', 'parking', 'family', 'budget', 'price-budget', 'local-favorite', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Casablanca City Saidia',
      neighborhood: 'Médina',
      description: 'A bustling, locally loved café-bistro on Avenue Eucalyptus featuring outdoor terrace seating, specialty coffees, mocktails, paninis, and tacos with delivery and drive-through.',
      customStory: 'Featured across Wanderlog and Trip.com with 275+ reviews, Casablanca City is one of in-town Saïdia’s liveliest year-round cafes for crisp paninis and evening mocktails.',
      tip: 'Great value year-round stop off Avenue Eucalyptus when Marina spots are quiet in the off-season.',
      badge: 'local-favorite',
      bestDishes: ['Grilled Chicken Panini', 'Specialty Mocktails & Espresso', 'Crispy Tacos & Fries'],
      pros: ['Lively outdoor seating open year-round until 01:00', 'Delivery, takeaway, and parking available with A/C and Wi-Fi'],
      cons: ['Busy evening terrace crowd; cash preferred'],
      knowBeforeYouGo: ['Located on Avenue Eucalyptus in town; cash preferred.'],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Evening coffee or casual late-night snack',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: { address: 'Avenue Eucalyptus, Médina, Saïdia 63600, Morocco', lat: 35.0836, lng: -2.2305 },
      googleRating: 4.1,
      googleReviewCount: 275,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 40,
      theforkRating: 4.0,
      theforkReviewCount: 10,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 275,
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
      seasonalHoursNote: 'Open year-round 08:00–01:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Casablanca+City+Saidia',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212650566046',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-21-sec-1', title: 'Paninis, Tacos & Coffee Bar', items: [{ id: 'e-saidia-21-item-1-1', name: 'Grilled Chicken Panini & Fries', price: 38, description: 'Hot pressed baguette sandwich with cheese and fries.' }, { id: 'e-saidia-21-item-1-2', name: 'Virgin Mojito & Espresso', price: 30, description: 'Chilled citrus-mint mocktail or espresso.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Honest Local Cafe Rates', tagColor: 'money', tone: 'good', description: 'Affordable ~35–70 MAD meals and coffees; cash preferred.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Busy Year-Round Kitchen', tagColor: 'water', tone: 'good', description: 'Steady year-round local turnover keeps paninis and drinks fresh.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Modern Moroccan Cafe', tagColor: 'food', tone: 'good', description: 'Contemporary Moroccan-style café snacks, mocktails, and coffee; halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'A/C & Outdoor Terrace', tagColor: 'safety', tone: 'good', description: 'Air-conditioned interior plus bustling outdoor terrace with Wi-Fi.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Friendly & Fast', tagColor: 'safety', tone: 'good', description: 'Attentive local baristas and snack staff until 01:00.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-22',
    city: 'saidia',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'quiet-mystic', 'sensory-seeker', 'budget', 'culture'],
      vibeTags: ['authentic', 'hidden-gem', 'local-favorite', 'step-free'],
      crowdLevel: 'quiet'
    },
    filter: {
      pricePerPerson: 7,
      isHalal: true,
      halalStatus: 'halal-certified',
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
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'traditional', 'beach', 'delivery', 'parking', 'family', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'hidden-gem', 'local-favorite', 'authentic', 'ramadan-friendly'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Restaurant El Waha',
      neighborhood: 'Boulevard Corniche',
      description: 'A standout 5.0/5-rated traditional Moroccan gem on Boulevard Moulay Abdellah serving homestyle clay-pot tagines, small plates, and halal comfort food at 50–100 MAD prices.',
      customStory: 'Quietly earning a spotless 5.0/5 rating on Google Maps along Boulevard Moulay Abdellah, El Waha wins diners over with honest 50–100 MAD home-style Moroccan cooking.',
      tip: 'Call +212 694 756 813 for takeaway or dine-in tagines at real local prices just behind the Corniche.',
      badge: 'hidden-gem',
      bestDishes: ['Homestyle Chicken & Olive Tagine', 'Beef & Vegetable Clay Tagine', 'Moroccan Small Plates'],
      pros: ['Perfect 5.0/5 Google rating for authentic quality and hospitality', 'Honest 50–100 MAD local pricing with delivery and takeaway', 'Step-free access near the Corniche'],
      cons: ['Compact local eatery; cash only'],
      knowBeforeYouGo: ['Cash only in Moroccan dirhams.'],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Lunch around 13:00 or calm early dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: { address: 'Boulevard Moulay Abdellah, Boulevard Corniche, Saïdia 63600', lat: 35.0854, lng: -2.2345 },
      googleRating: 5.0,
      googleReviewCount: 25,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 10,
      theforkRating: 4.8,
      theforkReviewCount: 5,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 25,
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
      seasonalHoursNote: 'Open daily 11:00–23:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+El+Waha+Saidia',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212694756813',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-22-sec-1', title: 'Homestyle Tagines & Small Plates', items: [{ id: 'e-saidia-22-item-1-1', name: 'Chicken & Olive Tagine', price: 65, description: 'Slow-cooked clay-pot chicken with olives and preserved lemon.' }, { id: 'e-saidia-22-item-1-2', name: 'Beef & Vegetable Tagine', price: 80, description: 'Tender beef braised with seasonal market vegetables.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: '50–100 MAD Honest Bills', tagColor: 'money', tone: 'good', description: 'Transparent 50–100 MAD pricing with zero tourist markups; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Spotless Home Kitchen', tagColor: 'water', tone: 'good', description: '5.0/5 Google consensus praises clean, freshly simmered meals.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Genuine Home Cooking', tagColor: 'food', tone: 'good', description: 'Authentic Moroccan clay-pot tagines and small plates; halal-certified and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Quiet & Accessible', tagColor: 'safety', tone: 'good', description: 'Calm step-free dining room away from noisy beach clubs.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Warm Family Hospitality', tagColor: 'safety', tone: 'good', description: 'Sincere, welcoming service with delivery and takeaway available.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-23',
    city: 'saidia',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Grill & BBQ', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'social-collector', 'budget', 'culture'],
      vibeTags: ['authentic', 'local-favorite', 'relaxed'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 7.5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: true,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'late-night', 'traditional', 'grill', 'medina', 'delivery', 'parking', 'family', 'budget', 'price-budget', 'local-favorite', 'authentic', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Restaurant An Nassim',
      neighborhood: 'Médina',
      description: 'A top-rated neighborhood Moroccan grill and tagine house on Avenue Bir Anzarane (4.6/5 on Google), favored by locals for juicy charcoal brochettes, slow-cooked tagines, and late-night hours.',
      customStory: 'Sitting along Avenue Bir Anzarane in Saïdia’s Médina, An Nassim delivers reliable 4.6/5 Moroccan grills and late hours (24h Tuesdays and Fridays).',
      tip: 'Great dependable dinner spot in town when beachfront places close early off-season.',
      badge: 'local-favorite',
      bestDishes: ['Charcoal Lamb & Kefta Brochettes', 'Traditional Beef Tagine', 'Moroccan Salad & Fries'],
      pros: ['4.6/5 Google rating across 63 local reviews', 'Consistent year-round hours (24h Tue & Fri) and budget prices'],
      cons: ['Casual local decor without A/C; cash only'],
      knowBeforeYouGo: ['Cash only in Moroccan dirhams.'],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Dinner from 19:30 onward',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: { address: 'Avenue Bir Anzarane, Médina, Saïdia 63600, Morocco', lat: 35.0842, lng: -2.2314 },
      googleRating: 4.6,
      googleReviewCount: 63,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 15,
      theforkRating: 4.4,
      theforkReviewCount: 5,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 63,
      openTime: '10:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '10:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '00:00', closeTime: '23:59', isClosed: false },
        { day: 'Wednesday', openTime: '10:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '10:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '00:00', closeTime: '23:59', isClosed: false },
        { day: 'Saturday', openTime: '10:00', closeTime: '00:30', isClosed: false },
        { day: 'Sunday', openTime: '10:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open 10:00–00:00 (24h Tuesdays & Fridays; 00:30 Saturdays).',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+An+Nassim+Saidia',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212720515000',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-23-sec-1', title: 'Grills & Tagines', items: [{ id: 'e-saidia-23-item-1-1', name: 'Charcoal Lamb & Kefta Brochettes', price: 75, description: 'Seared skewers with cumin, salad, and bread.' }, { id: 'e-saidia-23-item-1-2', name: 'Traditional Beef Tagine', price: 80, description: 'Clay-pot beef tagine.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Honest Local Pricing', tagColor: 'money', tone: 'good', description: 'Budget ~65–90 MAD/person with clear local rates; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Hot Charcoal Grills', tagColor: 'water', tone: 'good', description: 'High local turnover keeps meats sizzling fresh off the grill.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Classic Eastern Grill', tagColor: 'food', tone: 'good', description: 'Authentic Moroccan charcoal brochettes and tagines; halal-certified and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Casual Neighborhood Spot', tagColor: 'safety', tone: 'good', description: 'Unpretentious indoor room on Av. Bir Anzarane without A/C.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Dependable Late Hours', tagColor: 'safety', tone: 'good', description: 'Friendly local staff serving smoothly late into the evening.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-24',
    city: 'saidia',
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'seniors', 'business-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'lounge'],
      foodStyles: ['International', 'Moroccan', 'Mediterranean'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'social-collector', 'luxury', 'first-timer'],
      vibeTags: ['step-free', 'tranquil', 'family-friendly', 'shaded'],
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'garden'],
      paymentMethods: ['credit_card', 'visa', 'mastercard', 'cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'alcohol', 'drinks', 'breakfast', 'lunch', 'dinner', 'fine-dining', 'terrace', 'wifi', 'ac', 'beach', 'parking', 'family', 'family-friendly', 'wheelchair-accessible', 'step-free', 'fine', 'price-premium', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Atlas Buffet Restaurant & Terrace (Radisson Blu)',
      neighborhood: 'Marina Saïdia',
      description: 'The flagship international & Moroccan dining terrace inside Radisson Blu Resort, Saïdia Garden. Features abundant buffet spreads, halal options, shaded garden terraces, and licensed cocktails from the adjacent Oasis Pool Bar.',
      customStory: 'Set within the lush resort gardens of Radisson Blu Saïdia, Atlas Buffet Restaurant & Terrace brings 5-star resort comfort, credit card convenience, and licensed drinks to Marina Saïdia.',
      tip: 'Call the resort front desk (+212 536 63 32 00) ahead if visiting as a non-staying guest for breakfast (07:00–10:30), lunch (12:00–14:00), or dinner (19:00–22:30).',
      badge: 'splurge',
      bestDishes: ['Moroccan & International Dinner Buffet', 'Live Grill & Tagine Stations', 'Resort Breakfast Spread'],
      pros: ['5-star A/C comfort, wheelchair accessibility, free Wi-Fi, and resort parking', 'Licensed bar service alongside halal Moroccan and international stations', 'Accepts Visa and Mastercard'],
      cons: ['Resort buffet pricing (~280–350 MAD+ for non-residents)', 'Split buffet meal windows (07:00–10:30, 12:00–14:00, 19:00–22:30)'],
      knowBeforeYouGo: ['Split meal windows; confirm non-resident buffet pass at reception.'],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: '19:30 dinner terrace seating',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: { address: 'Radisson Blu Resort, Station Balnéaire, Marina Saïdia 60600', lat: 35.1072, lng: -2.2995 },
      googleRating: 4.3,
      googleReviewCount: 310,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 180,
      theforkRating: 4.2,
      theforkReviewCount: 20,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 310,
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
      seasonalHoursNote: 'Breakfast 07:00–10:30, Lunch 12:00–14:00, Dinner 19:00–22:30 (Oasis Pool Bar 10:00–20:00).',
      googleMapsUrl: 'https://maps.google.com/?q=Radisson+Blu+Resort+Saidia+Garden',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212536633200',
      bookingUrl: 'https://www.radissonhotels.com/en-us/hotels/radisson-blu-resort-saidia-garden/restaurant-bar',
      whatsappNumber: '',
      website: 'https://www.radissonhotels.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-24-sec-1', title: '5-Star Resort Buffet', items: [{ id: 'e-saidia-24-item-1-1', name: 'International & Moroccan Dinner Buffet', price: 320, description: 'Live grill stations, Moroccan tagines, salads, and dessert island.' }, { id: 'e-saidia-24-item-1-2', name: 'Resort Buffet Breakfast', price: 180, description: 'Pastries, Moroccan pancakes, eggs to order, and fresh juices.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: '5-Star Resort Rates, Cards OK', tagColor: 'money', tone: 'good', description: 'Clear Radisson buffet pricing; Visa/Mastercard accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'International Resort Hygiene', tagColor: 'water', tone: 'good', description: 'Strict 5-star hotel kitchen and chilled-buffet safety standards.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Resort International & Moroccan', tagColor: 'food', tone: 'good', description: 'Broad buffet mixing international dishes with live Moroccan stations; serves alcohol.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'A/C, Pool Bar & Accessible', tagColor: 'safety', tone: 'good', description: 'Plush garden terrace, full wheelchair access, A/C, and resort parking.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Polished Multilingual Staff', tagColor: 'safety', tone: 'good', description: 'Attentive 5-star staff speaking English, French, Spanish, and Arabic.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-25',
    city: 'saidia',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'casual', 'rooftop'],
      foodStyles: ['Cafe & Pastry', 'International', 'Moroccan'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'budget', 'first-timer'],
      vibeTags: ['rooftop', 'bustling', 'relaxed', 'local-favorite'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 7,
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
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'rooftop'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'lunch', 'dinner', 'afternoon-tea', 'cafes-tea', 'cafe-pastry', 'coffee', 'rooftop', 'terrace', 'wifi', 'ac', 'medina', 'beach', 'delivery', 'family', 'budget', 'price-budget', 'local-favorite', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Sky Hut',
      neighborhood: 'Boulevard Corniche',
      description: 'One of central Saïdia’s highest-volume boulevard café-bistros (448+ Google reviews) on Avenue Mohamed V, serving breakfasts, crêpes, burgers, tacos, and iced drinks from 07:30 until 23:00.',
      customStory: 'Positioned at the bustling Avenue Mohamed V junction (3QPH+C9C), Sky Hut draws steady morning coffee and evening terrace crowds all year long.',
      tip: 'Best for morning coffee, breakfast boards, or sunset terrace drinks; cash only.',
      badge: 'local',
      bestDishes: ['Morning Breakfast Board', 'Chicken Tacos & Burgers', 'Fresh Juices & Crêpes'],
      pros: ['High-volume local staple (448 Google reviews) open from 07:30 daily', 'Breezy terrace seating and A/C indoor space'],
      cons: ['Busy street noise and mixed ratings on food consistency (3.6/5 Google)', 'Cash only'],
      knowBeforeYouGo: ['Cash only in Moroccan dirhams.'],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Morning breakfast 08:30–10:30',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: { address: 'Avenue Mohamed V (3QPH+C9C), Boulevard Corniche, Saïdia 63600', lat: 35.08606, lng: -2.22156 },
      googleRating: 3.6,
      googleReviewCount: 448,
      tripadvisorRating: 3.7,
      tripadvisorReviewCount: 35,
      theforkRating: 3.7,
      theforkReviewCount: 10,
      restaurantguruRating: 3.8,
      restaurantguruReviewCount: 448,
      openTime: '07:30',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:30', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:30', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:30', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '07:30', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '07:30', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '07:30', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '07:30', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 07:30–23:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Sky+Hut+Saidia',
      reservationMethod: ['walk-in'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-25-sec-1', title: 'Cafe Breakfasts & Fast Bites', items: [{ id: 'e-saidia-25-item-1-1', name: 'Moroccan Breakfast Board', price: 40, description: 'Msemen, egg, honey, olive oil, orange juice, and coffee.' }, { id: 'e-saidia-25-item-1-2', name: 'Grilled Chicken Tacos', price: 45, description: 'Pressed tortilla wrap with fries and cheese sauce.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Budget Boulevard Cafe', tagColor: 'money', tone: 'good', description: 'Inexpensive ~40–70 MAD menu; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Stick to Hot Basics', tagColor: 'water', tone: 'good', description: 'High coffee and breakfast turnover.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Casual Urban Cafe', tagColor: 'food', tone: 'good', description: 'Standard Moroccan cafe breakfasts, tacos, and crêpes; dry and halal.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Busy Street Terrace', tagColor: 'safety', tone: 'caution', description: 'Breezy terrace with A/C inside, though noisy at peak traffic.', state: 'caution' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Uneven Rush Pacing', tagColor: 'safety', tone: 'caution', description: '3.6/5 Google score reflects slower waits during evening peak.', state: 'caution' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-saidia-26',
    city: 'saidia',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'nature-lover'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['seafood', 'beach-club', 'casual'],
      foodStyles: ['Seafood', 'Mediterranean', 'Moroccan'],
      cuisineTags: ['seafood', 'international', 'moroccan-traditional'],
      archetypeAffinity: ['sensory-seeker', 'luxury-curator', 'social-collector', 'foodie'],
      vibeTags: ['sunset-view', 'tranquil', 'shaded'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 20,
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
      seatingTypes: ['indoor', 'terrace', 'beachfront'],
      paymentMethods: ['credit_card', 'cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'alcohol', 'drinks', 'lunch', 'dinner', 'seafood', 'terrace', 'sunset-view', 'wifi', 'ac', 'beach', 'parking', 'family', 'wheelchair-accessible', 'step-free', 'price-mid', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Vagues Et Dunes',
      neighborhood: 'Marina Saïdia',
      description: 'A scenic coastal Mediterranean and seafood restaurant perched directly along the golden dunes of Station Balnéaire in Marina Saïdia, serving fresh grilled fish, salads, and cold drinks facing the Mediterranean.',
      customStory: 'Nestled where the Marina Saïdia resort promenade meets pristine dunes (35.10783, -2.29537), Vagues Et Dunes pairs oceanfront serenity with grilled Mediterranean seafood.',
      tip: 'Call +212 536 633 420 to confirm off-season operating hours before driving out to the resort dune strip.',
      badge: 'local-favorite',
      bestDishes: ['Grilled Mediterranean Sea Bream', 'Calamari & Prawn Platter', 'Moroccan Coastal Salad'],
      pros: ['Serene beachfront dune setting away from downtown traffic', 'Free parking, wheelchair access, A/C, and credit cards accepted'],
      cons: ['Resort-strip location requires driving or taxi; seasonal off-peak hours'],
      knowBeforeYouGo: ['Call +212536633420 to confirm seasonal lunch/dinner openings outside summer.'],
      viewType: 'beach',
      languagesSpoken: ['French', 'Arabic', 'English'],
      bestTimeToVisit: 'Sunset around 18:30 facing the Mediterranean',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: { address: 'Station Balnéaire, Marina Saïdia 60600, Morocco', lat: 35.10783, lng: -2.29537 },
      googleRating: 4.2,
      googleReviewCount: 110,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 35,
      theforkRating: 4.1,
      theforkReviewCount: 10,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 110,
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
      seasonalHoursNote: 'Peak summer hours 12:00–23:00; confirm off-season by phone.',
      googleMapsUrl: 'https://maps.google.com/?q=35.10783,-2.29537',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212536633420',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [{ id: 'e-saidia-26-sec-1', title: 'Dune-Side Seafood & Grills', items: [{ id: 'e-saidia-26-item-1-1', name: 'Grilled Mediterranean Sea Bream', price: 165, description: 'Whole fresh sea bream grilled with lemon and herbs.' }, { id: 'e-saidia-26-item-1-2', name: 'Calamari & Prawn Platter', price: 185, description: 'Mixed coastal grill with rice and salad.' }] }]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Resort Beach Pricing, Cards OK', tagColor: 'money', tone: 'good', description: 'Mid-to-upscale resort seafood rates (~180–250 MAD/person); cards and cash accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Resort Kitchen', tagColor: 'water', tone: 'good', description: 'Fresh grilled seafood and clean resort-grade dining facilities.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Coastal Mediterranean Grill', tagColor: 'food', tone: 'good', description: 'Grilled Mediterranean fish and Moroccan salads; serves alcohol.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Tranquil Dune Beachfront', tagColor: 'safety', tone: 'good', description: 'Peaceful dune-edge terrace with A/C, Wi-Fi, parking, and step-free access.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Confirm Off-Season Hours', tagColor: 'safety', tone: 'caution', description: 'Friendly multilingual staff; call +212536633420 outside July–August.', state: 'caution' }
    ],
    reviewsData: { sources: [], reviews: [] }
  }
];