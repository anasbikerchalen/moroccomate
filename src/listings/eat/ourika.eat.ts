/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: OURIKA
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 * =========================================================================
 */

import type { EatListing } from '../types';

export const ourikaEat: EatListing[] = [
  {
    id: 'e-ourika-3',
    city: 'ourika',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'seniors', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic', 'rooftop'],
      foodStyles: ['Moroccan', 'Mediterranean', 'French-Moroccan', 'Vegetarian/Vegan'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'quiet-mystic', 'luxury', 'culture', 'first-timer'],
      vibeTags: ['romantic', 'sunset-view', 'tranquil', 'courtyard', 'shaded'],
      crowdLevel: 'quiet'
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
      seatingTypes: ['indoor', 'terrace', 'courtyard', 'garden'],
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
        'fine-dining',
        'traditional',
        'terrace',
        'courtyard',
        'sunset-view',
        'wifi',
        'parking',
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
      name: 'Kasbah Bab Ourika Restaurant',
      neighborhood: 'Tnine Ourika',
      description:
        'Perched on a dramatic hilltop at the apex of the Ourika Valley near Tnine Ourika, this eco-built rammed-earth kasbah offers 360° Atlas panoramas, organic kitchen-garden produce, and refined Moroccan-Mediterranean dining for residents and day visitors.',
      customStory:
        'Built from rammed earth using traditional Berber techniques, Kasbah Bab Ourika harvests daily vegetables and herbs from its own organic biological garden—creating one of Morocco’s most breathtaking lunch terraces just 45 minutes from Marrakech.',
      tip: 'Non-residents are welcome for lunch (3-course set ~280 MAD including pool access, drinks extra) or dinner—book ahead by phone or email so your hilltop table is reserved.',
      badge: 'splurge',
      bestDishes: [
        'Organic Garden-to-Table Berber Tagine',
        'Spicy Berber Omelette & Artisan Bread',
        'Chef’s Seasonal Moroccan-Mediterranean Set Lunch',
        'Atlas Sunset Cocktails & Moroccan Wines'
      ],
      pros: [
        'Unrivaled 360° panoramic views over the Ourika Valley and snowy High Atlas peaks',
        'Daily changing seasonal menu sourced from its own organic kitchen garden',
        'Non-resident 3-course lunch includes pool access; licensed wine and bar service'
      ],
      cons: [
        'Highest price tier in the Ourika Valley',
        'Hilltop unpaved access track requires careful driving or transfer; booking needed for non-residents'
      ],
      knowBeforeYouGo: [
        'Reserve non-resident lunch or dinner ahead via +212668749547 or bookings@kasbahbabourika.com.',
        'Visa and Mastercard accepted; pool access is typically included with the 3-course non-resident lunch.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'English', 'French'],
      bestTimeToVisit: '12:30 lunch by the pool or 18:00 sunset terrace dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Tnine Ourika, Ourika Valley, Al Haouz 42452, Morocco',
        lat: 31.382658,
        lng: -7.792397
      },
      googleRating: 4.4,
      googleReviewCount: 499,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 995,
      theforkRating: 4.5,
      theforkReviewCount: 40,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 520,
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
      seasonalHoursNote: 'Open daily 08:00–22:30; non-resident lunch and dinner by prior reservation.',
      googleMapsUrl: 'https://maps.google.com/?q=Kasbah+Bab+Ourika+Tnine+Ourika',
      reservationMethod: ['phone', 'email', 'website'],
      reservationContact: '+212668749547',
      bookingUrl: 'https://www.kasbahbabourika.com/food-and-drinks',
      whatsappNumber: '+212668749547',
      website: 'https://www.kasbahbabourika.com',
      instagram: '@kasbahbabourika',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'organic-kasbah-dining',
            title: 'Organic Kasbah Dining',
            items: [
              { id: '3-course-organic-valley-lunch-incl-pool-access', name: '3-Course Organic Valley Lunch (incl. Pool Access)', price: 280, description: 'Garden salad or soup, seasonal Berber tagine or Mediterranean main, and dessert.' },
              { id: 'slow-cooked-atlas-lamb-tagine', name: 'Slow-Cooked Atlas Lamb Tagine', price: 220, description: 'Local mountain lamb braised with organic garden herbs and dried fruit.' },
              { id: 'moroccan-wine-sunset-aperitif', name: 'Moroccan Wine & Sunset Aperitif', price: 95, description: 'Selection of regional Moroccan wines and botanical cocktails.' }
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
        tag: 'Luxury Rates, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Transparent ~280 MAD 3-course lunch pricing (drinks billed extra) with Visa and Mastercard accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Organic Garden Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Uses fresh daily produce from its own organic biological kitchen garden with eco-luxury hospitality standards.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Consultant-Led Gastronomy',
        tagColor: 'food',
        tone: 'good',
        description:
          'Blends traditional Berber recipes with Mediterranean finesse overseen by renowned Moroccan culinary consultant Zakia AitBoulahcen.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: '360° Hilltop Panorama',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Spectacular sunlit terraces, shaded colonnades, and pool access far above valley road traffic; hillside approach is steep.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Reserve Ahead for Lunch',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Warm local staff (90%+ from neighboring villages) fluent in English and French; advance booking required for non-residents.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ourika-4',
    city: 'ourika',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'large-groups', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'first-timer', 'culture', 'adventure'],
      vibeTags: ['authentic', 'bustling', 'local-favorite', 'shaded'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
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
        'breakfast',
        'lunch',
        'dinner',
        'traditional',
        'grill',
        'terrace',
        'wifi',
        'parking',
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

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "La Muraille de l'Ourika",
      neighborhood: 'Tnine Ourika',
      description:
        'A wildly popular riverside mountain-view restaurant right along the P2017 Ourika road. Celebrated for open-air terraces, charcoal-grilled brochettes, slow-simmered clay-pot tagines, and attentive service for day-trippers.',
      customStory:
        'Rated #1 across Ourika Valley directories with nearly 1,000 high-scoring reviews, La Muraille de l’Ourika is the benchmark roadside-and-river lunch stop on the climb toward Aghbalou.',
      tip: 'Arrive before 12:45 on weekends to beat peak Marrakech day-tripper buses and secure a shaded edge table overlooking the mountains.',
      badge: 'local-favorite',
      bestDishes: [
        'Berber Chicken & Lemon Tagine',
        'Charcoal Beef & Kefta Brochettes',
        'Moroccan Cooked Salad Platter',
        'Fresh Orange Juice & Mint Tea'
      ],
      pros: [
        'Huge review consensus (4.4 Google / 4.8 Restaurant Guru across 965+ reviews)',
        'Scenic open terraces and easy P2017 parking',
        'Fast, experienced service with reliable tagines and grills'
      ],
      cons: [
        'Gets busy at peak weekend lunch hours (13:00–15:00)',
        'Cash preferred; alcohol-free venue'
      ],
      knowBeforeYouGo: [
        'Bring cash in Moroccan dirhams.',
        'Arrive slightly ahead of the 13:00–14:30 tour rush for the best mountain-view tables.'
      ],
      viewType: 'mountain',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Early lunch around 12:15 or late afternoon tea',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Route de l’Ourika (P2017), Tnine Ourika / Ourika Valley 42452, Morocco',
        lat: 31.3180,
        lng: -7.7680
      },
      googleRating: 4.4,
      googleReviewCount: 686,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 160,
      theforkRating: 4.4,
      theforkReviewCount: 25,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 965,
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
      seasonalHoursNote: 'Open daily 09:00–23:00 throughout the year.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Muraille+de+l+Ourika',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: 'not-available',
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
            id: 'mountain-terrace-favorites',
            title: 'Mountain Terrace Favorites',
            items: [
              { id: 'berber-chicken-lemon-tagine', name: 'Berber Chicken & Lemon Tagine', price: 95, description: 'Slow-cooked clay-pot chicken with olives and preserved lemon.' },
              { id: 'charcoal-beef-kefta-brochettes', name: 'Charcoal Beef & Kefta Brochettes', price: 110, description: 'Grilled beef and spiced kefta skewers served with fries and Moroccan salads.' },
              { id: 'three-course-valley-set-menu', name: 'Three-Course Valley Set Menu', price: 140, description: 'Salad starter, choice of tagine or brochettes, seasonal fruit, and mint tea.' }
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
        tag: 'Moderate Set Pricing',
        tagColor: 'money',
        tone: 'good',
        description:
          'Moderate Ourika Valley pricing (~100–150 MAD/person); confirm set menu vs à la carte prices upfront and carry cash.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'High Turnover & Bottled Water',
        tagColor: 'water',
        tone: 'good',
        description:
          'Very steady customer flow keeps tagines, charcoal meats, and cooked salads fresh; always use sealed bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Classic Valley Fare',
        tagColor: 'food',
        tone: 'good',
        description:
          'Traditional Moroccan tagines, couscous, and charcoal grills served with mint tea; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Scenic & Lively Terraces',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Breezy mountain-view terraces and easy road parking, though midday weekends can feel bustling with day-trippers.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Experienced Tour Pacing',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Friendly waiters fluent in French and English used to managing busy afternoon lunch rushes.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ourika-5',
    city: 'ourika',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'seniors', 'nature-lover'],
      mealTypes: ['lunch', 'afternoon-tea'],
      experienceTypes: ['traditional', 'hidden-gem', 'casual'],
      foodStyles: ['Moroccan', 'Berber', 'Vegetarian/Vegan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['quiet-mystic', 'history-weaver', 'sensory-seeker', 'culture', 'first-timer'],
      vibeTags: ['tranquil', 'shaded', 'courtyard', 'hidden-gem', 'authentic'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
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
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['outdoor', 'garden', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'vegan',
        'dry',
        'lunch',
        'afternoon-tea',
        'traditional',
        'tea',
        'terrace',
        'courtyard',
        'parking',
        'family',
        'couple',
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
      name: "Le Jardin Bio-Aromatique d'Ourika (Nectarome)",
      neighborhood: 'Tnine Ourika',
      description:
        'Set inside Morocco’s first organic botanical and medicinal plant garden (founded in 1998 at Douar El Haddad near Tnine Ourika). Offers serene seasonal lunches beside fountains, shaded trees, or Berber tents using fresh local market produce and garden herbs.',
      customStory:
        'Birthplace of Moroccan natural botanical house Nectarome, this lush 1-hectare garden turns midday lunch into a fragrant herbal retreat—where meals are cooked fresh to market availability by 24–48h reservation.',
      tip: 'Lunch MUST be reserved 24–48 hours in advance via phone (+212 524 48 21 49) or jardin-bioaromatique-ourika.com. Combine it with an essential-oil garden tour or herbal footbath.',
      badge: 'hidden-gem',
      bestDishes: [
        'Garden-Herb Seasonal Vegetable Tagine',
        'Aromatic Mint & Verbena Herbal Tea',
        'Fresh Tnine Market Moroccan Salad Medley',
        'Seasonal Orchard Fruit Dessert'
      ],
      pros: [
        'One-of-a-kind fragrant botanical garden setting at 840m altitude',
        'Fresh seasonal menu cooked with garden herbs and local market vegetables',
        'Serene, uncrowded alternative to riverside tourist rows'
      ],
      cons: [
        'Requires advance reservation (24–48h ahead) for lunch',
        'Daytime hours only (closes 17:00 Oct–May; 19:00 Jun–Sep); cash preferred'
      ],
      knowBeforeYouGo: [
        'Reserve lunch 24–48 hours in advance (+212 524 48 21 49 / +212 650 96 36 61).',
        'Closes at 17:00 from October to May (19:00 in summer months).'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Late morning garden stroll into a 13:00 shaded fountain lunch',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Douar El Haddad, Tnine Ourika, Vallée de l’Ourika 42452, Morocco',
        lat: 31.39233,
        lng: -7.779923
      },
      googleRating: 4.6,
      googleReviewCount: 380,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 220,
      theforkRating: 4.5,
      theforkReviewCount: 15,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 380,
      openTime: '09:00',
      closeTime: '17:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '17:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '17:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '17:00', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '17:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '17:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '17:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '17:00', isClosed: false }
      ],
      seasonalHoursNote: 'Oct–May 09:00–17:00; Jun–Sep 09:00–19:00. Lunch by 24–48h reservation.',
      googleMapsUrl: 'https://maps.google.com/?q=31.392330,-7.779923',
      reservationMethod: ['phone', 'email', 'website'],
      reservationContact: '+212524482149',
      bookingUrl: 'https://www.jardin-bioaromatique-ourika.com/en/dining/',
      whatsappNumber: '+212650963661',
      website: 'https://www.jardin-bioaromatique-ourika.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'seasonal-botanical-garden-lunch',
            title: 'Seasonal Botanical Garden Lunch',
            items: [
              { id: 'botanical-garden-3-course-lunch', name: 'Botanical Garden 3-Course Lunch', price: 160, description: 'Seasonal market salads, aromatic herb tagine, fresh orchard fruit, and herbal infusion.' },
              { id: 'aromatic-herb-verbena-tea-service', name: 'Aromatic Herb & Verbena Tea Service', price: 35, description: 'Freshly harvested garden mint, verbena, rosemary, and saffron herbal tea.' }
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
        tag: 'Clear Pre-Booked Menu',
        tagColor: 'money',
        tone: 'good',
        description:
          'Straightforward seasonal lunch pricing (~150–180 MAD) confirmed when booking ahead; bring cash.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Organic Botanical Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Prepared fresh for reserved guests using organic garden herbs and daily local market vegetables; bottled water provided.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Herb-Infused Traditional',
        tagColor: 'food',
        tone: 'good',
        description:
          'Authentic seasonal Moroccan salads and tagines accented by fresh rosemary, thyme, sage, and verbena grown steps from your table.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Fragrant Shaded Garden',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Peaceful fountain-side tables, shaded pergolas, and Berber tents with Atlas foothill breezes.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Reserve 24–48h Ahead',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Walk-in full lunches are rarely available—book 24–48 hours in advance so the kitchen shops fresh for your group.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ourika-6',
    city: 'ourika',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'nature-lover'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan', 'Grill & BBQ', 'Berber'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['sensory-seeker', 'modern-nomad', 'budget', 'adventure', 'first-timer'],
      vibeTags: ['shaded', 'relaxed', 'authentic', 'local-favorite'],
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
      seatingTypes: ['indoor', 'outdoor', 'garden', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'grill',
        'terrace',
        'parking',
        'family',
        'family-friendly',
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
      name: 'Café Restaurant Tilila Garden',
      neighborhood: 'Aghbalou',
      description:
        'Nestled inside a lush botanical flower garden at Km 49 in Aghbalou along P2017. Known for peaceful tree-shaded tables, clay-pot tagines, and custom charcoal grills where guests can pick their own cuts.',
      customStory:
        'Set amidst flowering garden beds at Km 49 in Aghbalou, Tilila Garden stands out for letting diners pick their own fresh meats for the charcoal grill while relaxing in leafy shade.',
      tip: 'Ask to inspect the fresh grill cuts before ordering, and pair your charcoal brochettes with Moroccan tomato-onion salad and hot khobz.',
      badge: 'local-favorite',
      bestDishes: [
        'Pick-Your-Own Charcoal Mixed Grill',
        'Berber Beef & Vegetable Tagine',
        'Garden Mint Tea & Fresh Oranges'
      ],
      pros: [
        'Lush flower-and-tree garden setting away from dusty roadside benches',
        'Custom charcoal grill where you can choose fresh cuts directly',
        'Friendly budget-to-mid pricing and easy parking along P2017'
      ],
      cons: [
        'Cash only and no Wi-Fi',
        'Outdoor garden setup can cool down in winter evenings'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Ideal daytime lunch stop between Aghbalou and Setti Fatma.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Lunch between 12:30 and 15:30 in the flower garden',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Aghbalou, Km 49 Route de l’Ourika (P2017), 42452 Morocco',
        lat: 31.3059,
        lng: -7.7358
      },
      googleRating: 4.2,
      googleReviewCount: 116,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 16,
      theforkRating: 4.4,
      theforkReviewCount: 10,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 120,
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
      seasonalHoursNote: 'Open daily 09:00–21:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Tilila+Garden+Restaurant+Aghbalou+Ourika',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212651151277',
      bookingUrl: '',
      whatsappNumber: '+212651151277',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'garden-charcoal-grills-tagines',
            title: 'Garden Charcoal Grills & Tagines',
            items: [
              { id: 'pick-your-own-charcoal-mixed-grill', name: 'Pick-Your-Own Charcoal Mixed Grill', price: 95, description: 'Fresh lamb chops or beef skewers grilled to order over wood charcoal.' },
              { id: 'berber-beef-vegetable-tagine', name: 'Berber Beef & Vegetable Tagine', price: 80, description: 'Slow-cooked clay-pot beef with seasonal Ourika vegetables.' },
              { id: 'moroccan-salad-mint-tea', name: 'Moroccan Salad & Mint Tea', price: 35, description: 'Fresh tomato-pepper salad with warm bread and mint tea.' }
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
        tag: 'Honest Grill Pricing',
        tagColor: 'money',
        tone: 'good',
        description:
          'Affordable garden dining (~80–110 MAD/person); agree on weight/price when choosing fresh grill cuts and bring cash.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Visible Grill Cuts',
        tagColor: 'water',
        tone: 'good',
        description:
          'Letting guests see and pick fresh meats before grilling adds transparency; stick to sealed bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Authentic Valley Grill',
        tagColor: 'food',
        tone: 'good',
        description:
          'Traditional Moroccan charcoal grills, tagines, and fresh garden salads in a 100% halal, dry setting.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Shaded Botanical Garden',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Leafy trees and flowers create a calm, cool pocket off P2017; bring a layer if visiting late afternoon in winter.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Friendly ~15 Min Pace',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Warm local hosts offering personalized charcoal grill prep with ~15-minute typical waits.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ourika-7',
    city: 'ourika',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'seniors', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'drinks'],
      experienceTypes: ['traditional', 'hidden-gem', 'romantic'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['quiet-mystic', 'luxury-curator', 'sensory-seeker', 'culture', 'first-timer'],
      vibeTags: ['tranquil', 'shaded', 'courtyard', 'hidden-gem', 'family-friendly'],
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
      paymentMethods: ['cash', 'credit_card'],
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
        'terrace',
        'courtyard',
        'wifi',
        'ac',
        'parking',
        'family',
        'family-friendly',
        'couple',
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
      name: 'Les Jardins de Taja — Tente Berbère',
      neighborhood: 'Tnine Ourika',
      description:
        'A serene table d’hôtes inside boutique guesthouse Les Jardins de Taja (Douar Amekhlij near Tnine Ourika), serving refined traditional Moroccan multi-course meals under a shaded Berber tent and garden terrace beside an outdoor pool.',
      customStory:
        'Run with personal warmth by hosts Fatiha and David, Les Jardins de Taja earns 4.9/5 on Google and 9.3/10 on Booking for its tranquil shaded Berber tent and homemade fixed-price dinners.',
      tip: 'Advance reservation is required (call +212 662 36 27 98 or book via lesjardinsdetaja.com). A dedicated kids’ menu is also available.',
      badge: 'hidden-gem',
      bestDishes: [
        'Table d’Hôtes Moroccan Tagine Dinner (Starter + Main + Dessert + Tea)',
        'Fresh Berber Breakfast Spread',
        'Garden-Fresh Moroccan Salads'
      ],
      pros: [
        'Exceptional 4.9/5 Google & 5.0/5 Tripadvisor consensus',
        'Peaceful Berber tent & garden terrace with pool, bar/lounge, and kids’ menu',
        'Air-conditioned facilities, Wi-Fi, and easy parking'
      ],
      cons: [
        'Advance reservation mandatory for non-staying guests',
        'Closes around 20:00 and sets a single daily table d’hôtes menu'
      ],
      knowBeforeYouGo: [
        'Reservation is mandatory—call +212 662 36 27 98 before driving to Douar Amekhlij.',
        'Table d’hôtes dinners feature a single curated fixed menu (starter, main, dessert, and tea).'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '13:00 shaded tent lunch or 19:00 early table d’hôtes dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Douar Amekhlij, Route de Tahanaout / Tnine Ourika 42450, Morocco',
        lat: 31.3440,
        lng: -7.8260
      },
      googleRating: 4.9,
      googleReviewCount: 123,
      tripadvisorRating: 5.0,
      tripadvisorReviewCount: 27,
      theforkRating: 4.8,
      theforkReviewCount: 10,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 123,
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
      seasonalHoursNote: 'Open daily 08:00–20:00 by reservation.',
      googleMapsUrl: 'https://maps.google.com/?q=Les+Jardins+de+Taja+Ourika',
      reservationMethod: ['phone', 'whatsapp', 'website'],
      reservationContact: '+212662362798',
      bookingUrl: 'https://lesjardinsdetaja.com/table-dhotes-berbere/',
      whatsappNumber: '+212662362798',
      website: 'https://lesjardinsdetaja.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'table-d-hotes-berbere',
            title: 'Table d’Hôtes Berbère',
            items: [
              { id: 'table-d-hotes-3-course-set-menu', name: 'Table d’Hôtes 3-Course Set Menu', price: 185, description: 'Homemade starter, daily traditional Moroccan tagine or couscous, dessert, and mint tea.' },
              { id: 'children-s-moroccan-plate', name: 'Children’s Moroccan Plate', price: 85, description: 'Mild grilled skewers or tagine portion sized for kids.' }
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
        tag: 'Fixed Table d’Hôtes Rate',
        tagColor: 'money',
        tone: 'good',
        description:
          'Single transparent fixed-menu pricing (~185 MAD) for starter, main, dessert, and tea; bar drinks billed extra.',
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
          'Rated 9.3/10 across guest stays with fresh scratch-cooked meals prepared per reservation.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Refined Moroccan Home Table',
        tagColor: 'food',
        tone: 'good',
        description:
          'Traditional Moroccan home recipes served under a Berber tent with licensed poolside bar options.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Tranquil Garden & Pool',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Lush shaded oasis with Wi-Fi, A/C indoor facilities, kids’ menu, and parking completely away from tourist buses.',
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
          'Warm personal care from Fatiha, David, and team, but non-residents must reserve ahead (+212 662 36 27 98) and note the 20:00 closing time.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ourika-8',
    city: 'ourika',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch'],
      experienceTypes: ['traditional', 'casual', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'history-weaver', 'sensory-seeker', 'budget', 'adventure', 'culture'],
      vibeTags: ['authentic', 'tranquil', 'hidden-gem', 'relaxed', 'local-favorite'],
      crowdLevel: 'quiet'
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
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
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
        'traditional',
        'cafe-pastry',
        'coffee',
        'terrace',
        'wifi',
        'ac',
        'parking',
        'family',
        'family-friendly',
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

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Tazart Lodge Coffee & Restaurant',
      neighborhood: 'Setti Fatma',
      description:
        'A serene Atlas Mountain coffee-restaurant inside Tazart Lodge in Douar Asni near Setti Fatma (Km 49). Surrounded by orchards and mountain air, it serves authentic Berber tagines, fresh breakfasts, and hands-on cooking classes overlooking the river valley.',
      customStory:
        'Tucked into the quiet orchards of Douar Asni near Setti Fatma, Tazart Lodge offers an elevated, ultra-clean alternative to noisy riverside plastic tables—boasting a 5.0/5 Tripadvisor rating and 9.8/10 host score.',
      tip: 'Call or message +212 707 03 07 07 if arriving after hiking the Setti Fatma waterfalls or to book a Moroccan-Berber cooking class.',
      badge: 'hidden-gem',
      bestDishes: [
        'Authentic Berber Mountain Tagine',
        'High Atlas Morning Breakfast Spread',
        'Fresh Mint Tea & Homemade Khobz'
      ],
      pros: [
        'Top-rated calm escape near Setti Fatma (4.8 Google / 5.0 Tripadvisor)',
        'Free Wi-Fi, free secured on-site parking, and air-conditioned indoor comforts',
        'Offers authentic Berber cooking classes alongside meals'
      ],
      cons: [
        'Front desk and restaurant operate on mountain lodge hours (09:00–21:00)',
        'Slightly uphill from the main Setti Fatma waterfall bridge'
      ],
      knowBeforeYouGo: [
        'Free secured parking on site—a big perk near busy Setti Fatma.',
        'Confirm arrival after 21:00 directly with the host (+212 707 03 07 07).'
      ],
      viewType: 'mountain',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Morning breakfast (09:00–12:00) or post-waterfall lunch',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Douar Asni, Km 49, Setti Fatma 42472, Ourika Valley, Morocco',
        lat: 31.2360,
        lng: -7.6850
      },
      googleRating: 4.8,
      googleReviewCount: 53,
      tripadvisorRating: 5.0,
      tripadvisorReviewCount: 10,
      theforkRating: 4.8,
      theforkReviewCount: 5,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 53,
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
      seasonalHoursNote: 'Full breakfast 09:00–12:00; lodge kitchen open daily 09:00–21:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Tazart+Lodge+Setti+Fatma+Ourika',
      reservationMethod: ['phone', 'whatsapp', 'website', 'walk-in'],
      reservationContact: '+212707030707',
      bookingUrl: 'http://www.tazartlodge.com',
      whatsappNumber: '+212707030707',
      website: 'http://www.tazartlodge.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'mountain-cafe-berber-kitchen',
            title: 'Mountain Cafe & Berber Kitchen',
            items: [
              { id: 'authentic-berber-mountain-tagine', name: 'Authentic Berber Mountain Tagine', price: 85, description: 'Slow-cooked local lamb, chicken, or vegetable tagine with homemade khobz.' },
              { id: 'high-atlas-morning-breakfast-spread', name: 'High Atlas Morning Breakfast Spread', price: 50, description: 'Fresh msemen, mountain honey, olive oil, amlou, eggs, and mint tea.' }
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
        tag: 'Honest Mountain Value',
        tagColor: 'money',
        tone: 'good',
        description:
          'Reasonable lodge cafe pricing (~50–100 MAD/person) with secured free parking—saving on Setti Fatma street parking fees.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Cleanliness Rated 9.0+',
        tagColor: 'water',
        tone: 'good',
        description:
          'Spotless modern lodge kitchen and clean restrooms, offering peace of mind over improvised river-bed stalls; drink sealed bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Home-Style & Cooking Classes',
        tagColor: 'food',
        tone: 'good',
        description:
          'Fresh Berber tagines, warm mountain bread, and optional Moroccan-Berber cooking workshops; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Orchard Views',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Serene mountain air, Wi-Fi, A/C indoor space, and river-valley views away from Setti Fatma weekend touts.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: '9.8/10 Host Hospitality',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Outstanding host warmth (9.8/10 on Booking); call ahead if dropping in after 21:00.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  }
];