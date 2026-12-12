/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: OUZOUD
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 * =========================================================================
 */

import type { EatListing } from '../types';

export const ouzoudEat: EatListing[] = [
  {
    id: 'e-ouzoud-3',
    city: 'ouzoud',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'seniors', 'business-friendly', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic', 'lounge'],
      foodStyles: ['Moroccan', 'Mediterranean', 'French-Moroccan'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'quiet-mystic', 'luxury', 'culture', 'first-timer'],
      vibeTags: ['romantic', 'tranquil', 'sunset-view', 'shaded'],
      crowdLevel: 'quiet'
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
        'breakfast',
        'lunch',
        'dinner',
        'fine-dining',
        'traditional',
        'terrace',
        'sunset-view',
        'live-music',
        'wifi',
        'ac',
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
      name: 'Restaurant Diyafa (Hôtel Borj des Cascades & Spa)',
      neighborhood: 'Douar Amazir',
      description:
        'The flagship 5-star Moroccan restaurant inside Hôtel Borj des Cascades in Amazir, overlooking lush tiered gardens and the Ouzoud gorge. Features shaded panoramic terraces, softly lit alcoves, regional terroir dishes, and the adjacent Bar Le Ziryab.',
      customStory:
        'Set on the heights of Douar Amazir above the falls, Diyafa pairs local Middle Atlas farm ingredients and organic garden produce with regional music, cold drinks at Bar Le Ziryab, and sunset gorge vistas.',
      tip: 'Non-residents can reserve ahead (+212 523 458 553) for sunset drinks at Bar Le Ziryab or dinner on the terrace overlooking the gardens.',
      badge: 'splurge',
      bestDishes: [
        'Middle Atlas Lamb & Quince Tagine',
        'Chef’s Organic Garden Salad Trio',
        'Traditional Moroccan Pastilla',
        'Moroccan Wine & Ziryab Lounge Cocktails'
      ],
      pros: [
        'Upscale 5-star terrace overlooking terraced gardens and the valley',
        'Licensed bar (Le Ziryab) serving Moroccan wines and cocktails',
        'Air-conditioned salons, free Wi-Fi, and easy private parking'
      ],
      cons: [
        'Highest hotel pricing tier in the Ouzoud area',
        '1.8 km (~15 min walk / 5 min drive) up the hill from the waterfall base'
      ],
      knowBeforeYouGo: [
        'Reserve ahead (+212 523 458 553) if dining as a non-staying guest.',
        'Credit cards (Visa/Mastercard) and cash accepted.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Sunset drinks at Bar Le Ziryab into a 19:30 dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Hôtel Borj des Cascades, Douar Amazir, Ouzoud 22000, Morocco',
        lat: 32.0195,
        lng: -6.7135
      },
      googleRating: 4.3,
      googleReviewCount: 550,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 280,
      theforkRating: 4.2,
      theforkReviewCount: 25,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 550,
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
      seasonalHoursNote: 'Open daily 07:30–23:00 year-round.',
      googleMapsUrl: 'https://maps.google.com/?q=Hotel+Borj+des+Cascades+Ouzoud',
      reservationMethod: ['phone', 'email', 'website'],
      reservationContact: '+212 523 458 553',
      bookingUrl: 'https://www.borjdescascades.ma/restaurants-bar/',
      whatsappNumber: '',
      website: 'https://www.borjdescascades.ma',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'diyafa-fine-moroccan-dining',
            title: 'Diyafa Fine Moroccan Dining',
            items: [
              { id: 'middle-atlas-lamb-quince-tagine', name: 'Middle Atlas Lamb & Quince Tagine', price: 210, description: 'Slow-cooked regional lamb with poached orchard quince and organic garden herbs.' },
              { id: 'traditional-moroccan-pastilla', name: 'Traditional Moroccan Pastilla', price: 145, description: 'Crisp layered pastry with spiced poultry, almonds, and cinnamon.' },
              { id: 'three-course-hotel-set-dinner', name: 'Three-Course Hotel Set Dinner', price: 290, description: 'Moroccan starter, signature tagine or grill, dessert, and mint tea.' }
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
        tag: '5-Star Hotel Rates, Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Itemized hotel menu pricing (~220–300 MAD/person) with Visa/Mastercard accepted; bar drinks billed extra.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: '5-Star Hotel Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Operates under international 5-star hotel food-safety standards with organic garden produce and bottled drinks.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Terroir & Regional Dishes',
        tagColor: 'food',
        tone: 'good',
        description:
          'Local Azilal regional recipes elevated for resort guests alongside licensed Moroccan wines at Bar Le Ziryab.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'A/C, Spa Gardens & Views',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Quiet terraced gardens, A/C indoor dining alcoves, Wi-Fi, and easy private parking away from waterfall-strip crowds.',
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
          'Courteous French- and English-speaking staff; call ahead if dining without a hotel stay.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouzoud-4',
    city: 'ouzoud',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'seniors', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual', 'rooftop'],
      foodStyles: ['Moroccan', 'French-Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'first-timer', 'culture', 'adventure'],
      vibeTags: ['rooftop', 'authentic', 'shaded', 'tranquil', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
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
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'rooftop', 'garden'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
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
        'sunset-view',
        'wifi',
        'ac',
        'parking',
        'family',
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
      name: "Riad Cascades d'Ouzoud Restaurant",
      neighborhood: "Cascades d'Ouzoud",
      description:
        'Set inside a traditional air-conditioned riad just a 5-minute walk from Ouzoud Waterfalls. Features two restaurants serving Moroccan and French specialties made with fresh local fruits and vegetables, plus a panoramic rooftop terrace and shady garden.',
      customStory:
        'Scoring 9.1/10 across guest platforms just 110 meters from the falls, Riad Cascades d’Ouzoud blends crisp tadelakt salons, rooftop valley panoramas, and Visa/Mastercard convenience.',
      tip: 'Climb up to the panoramic rooftop terrace for sunset tea or dinner, and enjoy rare card-payment convenience right near the falls.',
      badge: 'local-favorite',
      bestDishes: [
        'Traditional Moroccan Clay-Pot Tagine',
        'French-Moroccan Set Menu',
        'Fresh Orchard Fruit Breakfast'
      ],
      pros: [
        'Only 5 minutes on foot from the falls with on-site parking and A/C',
        'Panoramic rooftop terrace plus shady courtyard garden',
        'Multilingual staff (French, English, Spanish, German, Arabic) and Visa/Mastercard accepted'
      ],
      cons: [
        'Alcohol-free riad dining',
        'Higher pricing than roadside path stalls'
      ],
      knowBeforeYouGo: [
        'Visa and Mastercard accepted; free Wi-Fi in public spaces.',
        'Steps required for the panoramic rooftop terrace.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English', 'Spanish', 'German'],
      bestTimeToVisit: 'Lunch around 13:00 or sunset dinner on the rooftop terrace',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Chemin des Cascades, Cascades d'Ouzoud 22000, Morocco",
        lat: 32.0145,
        lng: -6.7194
      },
      googleRating: 4.6,
      googleReviewCount: 280,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 145,
      theforkRating: 4.5,
      theforkReviewCount: 15,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 280,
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
      seasonalHoursNote: 'Open daily 08:00–22:00 for breakfast, lunch, and dinner.',
      googleMapsUrl: 'https://maps.google.com/?q=Riad+Cascades+d+Ouzoud',
      reservationMethod: ['phone', 'email', 'website', 'walk-in'],
      reservationContact: '+212662143804',
      bookingUrl: 'https://www.hotelouzoud.com',
      whatsappNumber: '+212662143804',
      website: 'https://www.hotelouzoud.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'moroccan-french-riad-dining',
            title: 'Moroccan & French Riad Dining',
            items: [
              { id: 'traditional-moroccan-tagine', name: 'Traditional Moroccan Tagine', price: 130, description: 'Slow-cooked chicken, beef, or seasonal vegetable tagine.' },
              { id: 'french-moroccan-3-course-set-menu', name: 'French-Moroccan 3-Course Set Menu', price: 170, description: 'Fresh salad starter, main tagine or grilled plate, seasonal fruit dessert, and mint tea.' }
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
          'Transparent riad menu pricing (~130–180 MAD/person) with Visa and Mastercard accepted right near the falls.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: '9.0/10 Riad Cleanliness',
        tagColor: 'water',
        tone: 'good',
        description:
          'Maintains 9.0/10 cleanliness ratings with fresh local fruits, cooked vegetables, and bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French & Moroccan Riad',
        tagColor: 'food',
        tone: 'good',
        description:
          'Traditional Moroccan tagines and French bistro plates prepared cleanly for international guests; halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'A/C, Garden & Rooftop',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Air-conditioned salons, shaded courtyard garden, free Wi-Fi, and panoramic rooftop terrace just steps from the falls.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Multilingual & Attentive',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Staff fluent in French, English, Spanish, German, and Arabic with calm ~15-minute pacing.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouzoud-5',
    city: 'ouzoud',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'snack'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Italian', 'Moroccan', 'Mediterranean'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'budget', 'first-timer', 'adventure'],
      vibeTags: ['bustling', 'local-favorite', 'relaxed'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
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
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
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
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'snack',
        'terrace',
        'delivery',
        'parking',
        'family',
        'family-friendly',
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
      name: 'Pizzeria Bab Echallal',
      neighborhood: "Cascades d'Ouzoud",
      description:
        'A popular casual pizzeria and Moroccan kitchen on the P3105 approach just 110 meters from the main waterfall. Known for budget-friendly baked pizzas, quick sandwiches, and classic tagines with takeaway service.',
      customStory:
        'Positioned right above the main falls (8C4M277J+M9), Bab Echallal gives families and kids a fast, budget pizza alternative alongside Moroccan tagines until 23:00.',
      tip: 'Double-check your order clearly with the staff before baking, and try to visit outside the chaotic 13:00–14:30 tour-group peak.',
      badge: 'local',
      bestDishes: [
        'Fresh-Baked Margherita & Beef Pizza',
        'Chicken & Vegetable Tagine',
        'Grilled Sandwich & Fries'
      ],
      pros: [
        'Great budget option just 110m from the waterfall rim on P3105',
        'Serves crisp pizzas and quick lunches for travelers needing a break from tagines',
        'Open until 23:00 (23:30 Wednesdays) with takeaway available'
      ],
      cons: [
        'Mixed feedback during peak hours regarding order accuracy',
        'Cash only, no A/C, and no Wi-Fi'
      ],
      knowBeforeYouGo: [
        'Double-check your pizza or tagine order when ordering during busy midday rushes.',
        'Cash only in Moroccan dirhams.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Late afternoon or evening after 17:00 for quieter pizza dining',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'P3105 (110m from Cascades), Ouzoud 22576, Morocco',
        lat: 32.01425,
        lng: -6.71907
      },
      googleRating: 4.4,
      googleReviewCount: 81,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 25,
      theforkRating: 4.3,
      theforkReviewCount: 10,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 84,
      openTime: '09:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open 09:00–23:00 daily (Wednesdays until 23:30).',
      googleMapsUrl: 'https://maps.google.com/?q=32.01425,-6.71907',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212610262120',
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
            id: 'pizzas-sandwiches-moroccan-mains',
            title: 'Pizzas, Sandwiches & Moroccan Mains',
            items: [
              { id: 'margherita-or-beef-pizza', name: 'Margherita or Beef Pizza', price: 50, description: 'Baked thin-crust personal pizza topped with mozzarella and herbs or spiced beef.' },
              { id: 'chicken-vegetable-tagine', name: 'Chicken & Vegetable Tagine', price: 65, description: 'Clay-pot chicken simmered with olives and vegetables.' },
              { id: 'grilled-sandwich-fries', name: 'Grilled Sandwich & Fries', price: 35, description: 'Hot pressed baguette sandwich with crispy fries.' }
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
        tag: 'Budget-Friendly Cash',
        tagColor: 'money',
        tone: 'good',
        description:
          'Affordable pizza and snack pricing (~45–75 MAD/person) near the main falls rim; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Stick to Hot Baked Pizzas',
        tagColor: 'water',
        tone: 'caution',
        description:
          'Most guests praise clean service and hot baked pizzas, though isolated reviews mention upset stomachs—stick to piping-hot oven bakes and bottled water.',
        state: 'caution'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Casual Pizza & Moroccan',
        tagColor: 'food',
        tone: 'good',
        description:
          'Moroccan-style pizzeria and casual grill rather than gourmet Italian; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Busy Rim Location',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Lively roadside terrace near the falls parking area; noisy at peak midday excursion hours with no A/C.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Confirm Order Clearly',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Friendly owner, though rush-hour orders can occasionally get mixed up—confirm toppings and total upfront.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouzoud-6',
    city: 'ouzoud',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'flexible'],
      experienceTypes: ['casual', 'hidden-gem', 'traditional'],
      foodStyles: ['Moroccan', 'Cafe & Pastry', 'Vegetarian/Vegan'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['quiet-mystic', 'modern-nomad', 'budget', 'adventure', 'first-timer'],
      vibeTags: ['tranquil', 'shaded', 'step-free', 'hidden-gem', 'relaxed'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 7,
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
        'breakfast',
        'lunch',
        'dinner',
        'traditional',
        'cafe-pastry',
        'coffee',
        'terrace',
        'wifi',
        'parking',
        'family',
        'family-friendly',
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

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Camping Le Havre de Paix Ouzoud Restaurant',
      neighborhood: 'Tanaghmeilt',
      description:
        'A peaceful olive-grove garden restaurant tucked inside Camping Le Havre de Paix ~580m from the waterfalls. Beloved by campers and hikers for budget 50–100 MAD dinners, fluffy omelets, fresh salads, tagines, and great morning coffee.',
      customStory:
        'A sanctuary of olive shade 580 meters from the falls (279G+G5P), Le Havre de Paix lives up to its name—offering wheelchair-accessible garden seating, crisp breakfasts from 06:00, and genuine calm.',
      tip: 'Starts serving coffee and omelets as early as 06:00 for early-bird hikers before tour buses arrive from Marrakech.',
      badge: 'hidden-gem',
      bestDishes: [
        'Morning Berber Omelette & Espresso',
        'Fresh Moroccan Garden Salad',
        'Vegetable & Meat Tagine'
      ],
      pros: [
        'Tranquil, shaded olive-grove setting completely away from touts',
        'Wheelchair-accessible grounds, free parking, and 06:00 early opening',
        'Honest 50–100 MAD pricing with loyal repeat visitors'
      ],
      cons: [
        'Simple camp-kitchen menu rather than upscale gourmet dining',
        'Cash only and ~10-minute walk from the main waterfall rim'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Great quiet alternative if main gorge terraces feel overwhelming.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Early breakfast (07:00–09:00) or calm sunset dinner',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Camping Le Havre de Paix (279G+G5P), Tanaghmeilt / Ouzoud 22000, Morocco',
        lat: 32.0188,
        lng: -6.7245
      },
      googleRating: 4.6,
      googleReviewCount: 62,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 20,
      theforkRating: 4.5,
      theforkReviewCount: 5,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 68,
      openTime: '06:00',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '06:00', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '06:00', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '06:00', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '06:00', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '06:00', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '06:00', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '06:00', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 06:00–22:30 year-round.',
      googleMapsUrl: 'https://maps.google.com/?q=Camping+Le+Havre+de+Paix+Ouzoud',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212670402257',
      bookingUrl: '',
      whatsappNumber: '+212670402257',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'camp-garden-kitchen',
            title: 'Camp Garden Kitchen',
            items: [
              { id: 'morning-berber-omelette-espresso', name: 'Morning Berber Omelette & Espresso', price: 35, description: 'Farm egg omelette with bread, olive oil, and freshly brewed coffee.' },
              { id: 'vegetable-meat-tagine', name: 'Vegetable & Meat Tagine', price: 75, description: 'Home-style clay-pot tagine served with Moroccan salad.' }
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
        tag: '50–100 MAD Camp Value',
        tagColor: 'money',
        tone: 'good',
        description:
          'Long-running favorite with honest 50–100 MAD meal pricing and zero tout pressure; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Nature Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Consistent praise from long-term repeat travelers for fresh salads, omelets, and clean camp-restaurant hygiene.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Simple Home-Cooked Fare',
        tagColor: 'food',
        tone: 'good',
        description:
          'Hearty Moroccan omelets, salads, tagines, and espresso crafted for nature travelers; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet, Shaded & Accessible',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Peaceful olive-grove garden with wheelchair accessibility and easy parking—true “haven of peace” away from the falls.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Early 06:00 Opening',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Friendly professional staff opening at 06:00 for early breakfasts and calm evening dinners.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouzoud-7',
    city: 'ouzoud',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'hidden-gem'],
      foodStyles: ['Vegetarian/Vegan', 'Moroccan', 'Berber'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['quiet-mystic', 'sensory-seeker', 'modern-nomad', 'culture', 'first-timer'],
      vibeTags: ['tranquil', 'hidden-gem', 'shaded', 'authentic'],
      crowdLevel: 'quiet'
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
      seatingTypes: ['indoor', 'terrace', 'garden'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'vegan',
        'gluten-free',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'traditional',
        'terrace',
        'wifi',
        'ac',
        'parking',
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

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'DAR OUZOUD Vegan Restaurant',
      neighborhood: 'Ouzoud Centre',
      description:
        'A dedicated plant-forward riad restaurant just 100 meters from Ouzoud Falls with a sun terrace overlooking the gorge. Specializes in vibrant vegan, vegetarian, gluten-free, and dairy-free Moroccan cuisine alongside a lush garden and outdoor fireplace.',
      customStory:
        'One of the Middle Atlas’s rarest dedicated plant-based dining tables, Dar Ouzoud Vegan pairs 8.8/10 guest hospitality with waterfall-deck views and thoughtfully prepared vegan, gluten-free, and dairy-free Moroccan cooking.',
      tip: 'Call or message ahead if visiting solely for dinner to confirm gluten-free or vegan tasting availability.',
      badge: 'hidden-gem',
      bestDishes: [
        'Vegan Seven-Vegetable Berber Tagine',
        'Dairy-Free & Gluten-Free Couscous Bowl',
        'Fresh Plant-Based Breakfast & Coffee'
      ],
      pros: [
        'Dedicated vegan, vegetarian, gluten-free, and dairy-free Moroccan specialization',
        'Deck view toward the waterfalls plus garden fireplace, A/C, Wi-Fi, and free parking',
        'Strong 8.8/10 consensus across 257+ Booking reviews'
      ],
      cons: [
        'Cash preferred for walk-in meals',
        'Smaller boutique capacity—advance notice recommended for dinner'
      ],
      knowBeforeYouGo: [
        'Ideal safe haven in Ouzoud for vegan, dairy-free, or gluten-free travelers.',
        'Bring cash in Moroccan dirhams.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Midday sun-terrace lunch or cozy evening by the garden fireplace',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Ouzoud Centre (100m from Ouzoud Falls), Ouzoud 22500, Morocco',
        lat: 32.0159,
        lng: -6.7204
      },
      googleRating: 4.5,
      googleReviewCount: 95,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 40,
      theforkRating: 4.5,
      theforkReviewCount: 10,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 95,
      openTime: '08:30',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:30', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:30', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:30', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '08:30', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '08:30', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '08:30', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '08:30', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Breakfast 08:30–10:30; lunch and dinner served daily through 22:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+Ouzoud+Vegan+Ouzoud',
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
            id: 'vegan-gluten-free-moroccan-kitchen',
            title: 'Vegan & Gluten-Free Moroccan Kitchen',
            items: [
              { id: 'vegan-seven-vegetable-berber-tagine', name: 'Vegan Seven-Vegetable Berber Tagine', price: 95, description: 'Slow-cooked seasonal vegetables, chickpeas, olives, and herbs in olive oil.' },
              { id: 'gluten-free-dairy-free-mezze-plate', name: 'Gluten-Free & Dairy-Free Mezze Plate', price: 75, description: 'Cooked zaalouk, taktouka, spiced lentils, and fresh greens.' }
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
        tag: 'Fair Plant-Based Pricing',
        tagColor: 'money',
        tone: 'good',
        description:
          'Reasonable boutique pricing (~95–140 MAD/person) near the falls; bring cash in Moroccan dirhams.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Vegan, GF & Dairy-Free Care',
        tagColor: 'water',
        tone: 'good',
        description:
          'Specialized kitchen mindful of plant-based, dairy-free, and gluten-free cross-contact expectations.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Plant-Forward Moroccan',
        tagColor: 'food',
        tone: 'good',
        description:
          'Reimagines classic Moroccan tagines, salads, and couscous purely with plant-based local produce; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Sun Terrace, A/C & Garden',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Calm garden fireplace, A/C common spaces, Wi-Fi, and sun terrace with waterfall views just 100m from the falls.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Thoughtful Dietary Hosts',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Attentive, wellness-minded team happy to customize ingredients around allergies or vegan diets.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouzoud-8',
    city: 'ouzoud',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'afternoon-tea', 'snack'],
      experienceTypes: ['casual', 'cafes-tea', 'traditional'],
      foodStyles: ['Moroccan', 'Mediterranean', 'Berber', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['sensory-seeker', 'modern-nomad', 'budget', 'first-timer', 'adventure'],
      vibeTags: ['authentic', 'relaxed', 'shaded', 'local-favorite'],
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
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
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
        'dry',
        'breakfast',
        'lunch',
        'afternoon-tea',
        'snack',
        'traditional',
        'cafes-tea',
        'cafe-pastry',
        'tea',
        'juice',
        'terrace',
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

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Café Restaurant Orange Cascades d'Ouzoud",
      neighborhood: "Cascades d'Ouzoud",
      description:
        'A charming waterfall-view cafe and traditional restaurant right near the Cascades d’Ouzoud. Celebrated for crisp freshly squeezed orange juice, vegetable omelets, Berber tagines, Friday couscous, and generous sharing pots of mint tea.',
      customStory:
        'Ranked among Ouzoud’s top cafes for fresh citrus and unhurried tea breaks facing the cascade mist, Orange Cascades pairs warm hospitality with classic Berber tagines and Friday couscous.',
      tip: 'Note the Friday midday prayer break (closes 13:00–14:30 on Fridays). Stop here for freshly squeezed orange juice and a vegetable omelet overlooking the falls.',
      badge: 'local-favorite',
      bestDishes: [
        'Freshly Squeezed Ouzoud Orange Juice',
        'Berber Vegetable Omelet',
        'Friday Traditional Couscous & Berber Tagine',
        'Generous Sharing Pot of Mint Tea'
      ],
      pros: [
        'Breathtaking waterfall-adjacent views with zero rush',
        'Standout fresh-pressed orange juice, vegetable omelets, and generous tea pots',
        'Friendly, smiling hosts and budget-friendly pricing'
      ],
      cons: [
        'Closes early at 20:00 and takes a Friday midday break (13:00–14:30)',
        'Cash only; no Wi-Fi or A/C'
      ],
      knowBeforeYouGo: [
        'On Fridays, operates 08:00–13:00 and 14:30–20:00 (closed for midday Friday prayer).',
        'Cash only in Moroccan dirhams.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Morning juice & omelet or 16:00 afternoon tea overlooking the falls',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Cascades d'Ouzoud, Ouzoud 22000, Morocco",
        lat: 32.0147,
        lng: -6.7196
      },
      googleRating: 4.8,
      googleReviewCount: 45,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 15,
      theforkRating: 4.6,
      theforkReviewCount: 5,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 45,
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
      seasonalHoursNote: 'Mon–Thu & Sat–Sun 08:00–20:00; Friday 08:00–13:00 & 14:30–20:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Restaurant+Orange+Cascades+d+Ouzoud',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212 668 403 241',
      bookingUrl: '',
      whatsappNumber: '+212668403241',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'juices-omelets-traditional-tagines',
            title: 'Juices, Omelets & Traditional Tagines',
            items: [
              { id: 'freshly-squeezed-orange-juice', name: 'Freshly Squeezed Orange Juice', price: 18, description: 'Chilled local Moroccan oranges pressed fresh to order.' },
              { id: 'berber-vegetable-omelet', name: 'Berber Vegetable Omelet', price: 35, description: 'Clay-dish egg omelet cooked with tomatoes, peppers, and herbs.' },
              { id: 'berber-moroccan-tagine', name: 'Berber Moroccan Tagine', price: 80, description: 'Slow-simmered traditional chicken or vegetable tagine with bread.' }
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
        tag: 'Budget Cafe & Tagines',
        tagColor: 'money',
        tone: 'good',
        description:
          'Affordable cafe and lunch prices (~45–90 MAD/person) near the falls; bring cash.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Juice & Hot Tagines',
        tagColor: 'water',
        tone: 'good',
        description:
          'Oranges are squeezed fresh before your eyes and omelets/tagines arrive piping hot; stick to bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Berber Omelets & Couscous',
        tagColor: 'food',
        tone: 'good',
        description:
          'Traditional Berber tagines, Friday couscous, and mint tea pots served cleanly in a 100% halal, dry cafe.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Waterfall-View Terrace',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Charming open terrace facing the cascade surroundings; no A/C or Wi-Fi.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Friendly / Fri Midday Break',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Smiling, welcoming hosts; note the Friday 13:00–14:30 closure and 20:00 daily closing time.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  }
];