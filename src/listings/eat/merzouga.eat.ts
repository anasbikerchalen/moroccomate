/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: MERZOUGA
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 *
 * ALLOWED OPTIONS BIBLE:
 * - id:                  'e-[city]-[id]' | 'eat-[city]-[slug]' (e.g., 'e-merzouga-1' or 'eat-merzouga-restaurant')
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
 * =========================================================================
 */

import type { EatListing } from '../types';

export const merzougaEat: EatListing[] = [
  {
    id: 'e-merzouga-1',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Berber'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'social-collector', 'first-timer', 'culture'],
      vibeTags: ['authentic', 'live-music', 'local-favorite', 'bustling', 'shaded'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 8.5,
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'cafe-pastry',
        'tea',
        'terrace',
        'live-music',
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
      name: 'Restaurant Cafe Nora',
      neighborhood: 'Khamlia',
      description: 'An iconic cultural stop in the Gnawa village of Khamlia. Renowned for serving the most authentic, slow-baked Medfouna (Berber pizza) while local Gnawa musicians play hypnotic traditional rhythms.',
      customStory: 'Run by a welcoming Khamlia family on the road toward Taouz, Restaurant Cafe Nora pairs wood-fired Berber flatbread baking with the village’s living Gnawa musical heritage.',
      tip: 'Everything is baked strictly to order in their traditional clay ovens, so expect a 30-40 minute wait. Relax and enjoy the complimentary mint tea and live Gnawa percussion while it bakes.',
      badge: 'local-favorite',
      bestDishes: [
        'Medfouna (Berber Pizza)',
        'Vegetarian Medfouna',
        'Spiced Berber Mint Tea'
      ],
      pros: [
        'Authentic clay-oven Medfouna made fresh to order',
        'Live Gnawa music atmosphere and terrace seating',
        'On-site parking available'
      ],
      cons: [
        '30-40 minute wait while bread bakes',
        'Cash only and no Wi-Fi',
        'Can get busy with tour groups at midday'
      ],
      knowBeforeYouGo: [
        'Bring Moroccan dirhams in cash; cards are not accepted.',
        'Call ahead if you are on a tight desert itinerary so your Medfouna goes into the oven before you arrive.',
        'Vegetarian and meat Medfouna are baked separately in large sharing rounds.'
      ],
      viewType: 'none',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Lunch around 13:00 or late afternoon after 15:30',
      averageWaitMinutes: 30,
      exactAddressAndCoordinates: {
        address: 'Village Khamlia, BP 57, 7 km Route de Taouz, Khamlia 52202, Merzouga',
        lat: 31.0285,
        lng: -4.0068
      },
      googleRating: 4.6,
      googleReviewCount: 1180,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 450,
      theforkRating: 4.6,
      theforkReviewCount: 60,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 1200,
      openTime: '09:00',
      closeTime: '19:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '19:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '19:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '19:00', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '19:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '19:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '19:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '19:00', isClosed: false }
      ],
      seasonalHoursNote: 'Closes around 19:00 daily; during Ramadan it adapts for pre-ordered Ftour.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Nora+Khamlia+Merzouga',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212667612191',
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
            id: 'wood-fired-berber-specialties',
            title: 'Wood-Fired Berber Specialties',
            items: [
              { id: 'classic-meat-medfouna-whole', name: 'Classic Meat Medfouna (Whole)', price: 90, description: 'Stuffed Berber flatbread with spiced beef, onions, herbs, almonds, and eggs.' },
              { id: 'vegetarian-medfouna-whole', name: 'Vegetarian Medfouna (Whole)', price: 75, description: 'Clay-oven flatbread stuffed with seasoned desert vegetables, olives, and herbs.' }
            ]
          },
          {
            id: 'salads-drinks',
            title: 'Salads & Drinks',
            items: [
              { id: 'moroccan-cooked-salad-plate', name: 'Moroccan Cooked Salad Plate', price: 30, description: 'Fresh tomato, roasted pepper, and cumin-seasoned side salads.' },
              { id: 'spiced-berber-mint-tea-pot', name: 'Spiced Berber Mint Tea Pot', price: 20, description: 'Traditional Saharan green tea infused with fresh mint and desert herbs.' }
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
        tag: 'Cash Only, Fair Value',
        tagColor: 'money',
        tone: 'good',
        description: 'Set menus and whole Medfouna portions are fairly priced (~85 MAD/person) and large enough to share, though bring cash (MAD) as cards are not accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Baked Fresh to Order',
        tagColor: 'water',
        tone: 'good',
        description: 'Every Medfouna and cooked vegetable salad is prepared fresh to order in high-heat clay ovens, with vegetarian options accommodated carefully.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Signature Berber Pizza',
        tagColor: 'food',
        tone: 'good',
        description: 'Widely regarded as Khamlia’s flagship spot for traditional stuffed Medfouna, spiced Berber coffee, and live local Gnawa percussion.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Lively Tour Hub',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Cozy traditional decor with shaded terrace seating, though it gets bustling around midday when excursion groups arrive and has no A/C or Wi-Fi.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: '30–40 Min Bake Time',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Because dough is stuffed and baked from scratch, expect a 30–40 minute wait—or call ahead to pre-order while mint tea is served.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-2',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'history-weaver', 'sensory-seeker', 'budget', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'relaxed', 'sunset-view', 'step-free', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 7.5,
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
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'cafe-pastry',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'parking',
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

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Café Restaurant Chez Ibrahim',
      neighborhood: 'Khamlia',
      description: 'An authentic roadside restaurant situated at Kser El Khamlia on the Taouz road. Offers a sun-drenched terrace overlooking the desert plains, serving rich aubergine tagines, charcoal brochettes, and freshly baked medfouna.',
      customStory: 'Positioned right on the Taouz approach through Ksar El Khamlia, Chez Ibrahim is a favorite daytime refuge for travelers seeking air-conditioned comfort, spotless facilities, and home-style Berber cooking.',
      tip: 'Their set lunch menu includes cooked Moroccan vegetable salads, an aubergine tajine, freshly baked medfouna, and fresh fruit for dessert.',
      badge: 'local-favorite',
      bestDishes: [
        'Eggplant and Cheese Tagine',
        'Berber Pizza (Medfouna)',
        'Charcoal Kefta Brochettes'
      ],
      pros: [
        'Generous, affordable set lunch menus',
        'Air-conditioned indoor dining plus desert terrace with Wi-Fi',
        'Wheelchair accessible with parking'
      ],
      cons: [
        'Closes early at 17:30 on most days',
        'Cash only'
      ],
      knowBeforeYouGo: [
        'Operates as a daytime stop and closes at 17:30, so plan for lunch or an early dinner.',
        'Cash only in Moroccan dirhams.',
        'Step-free ground access and clean accessible restrooms make it easy for seniors and families.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for quiet',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Kser El Khamlia, Route de Taouz, Khamlia 52202, Merzouga',
        lat: 31.0268,
        lng: -4.0062
      },
      googleRating: 4.7,
      googleReviewCount: 299,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 85,
      theforkRating: 4.7,
      theforkReviewCount: 25,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 382,
      openTime: '10:00',
      closeTime: '17:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '10:00', closeTime: '17:30', isClosed: false },
        { day: 'Tuesday', openTime: '10:00', closeTime: '17:30', isClosed: false },
        { day: 'Wednesday', openTime: '10:00', closeTime: '17:30', isClosed: false },
        { day: 'Thursday', openTime: '10:00', closeTime: '17:30', isClosed: false },
        { day: 'Friday', openTime: '10:00', closeTime: '17:30', isClosed: false },
        { day: 'Saturday', openTime: '10:00', closeTime: '17:30', isClosed: false },
        { day: 'Sunday', openTime: '10:00', closeTime: '17:30', isClosed: false }
      ],
      seasonalHoursNote: 'Daytime kitchen operating 10:00–17:30; call ahead for late afternoon visits.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Chez+Ibrahim+Khamlia',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212666147161',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: '@restaurant_chez_ibrahim',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'set-menus-tagines',
            title: 'Set Menus & Tagines',
            items: [
              { id: 'eggplant-cheese-tagine', name: 'Eggplant & Cheese Tagine', price: 65, description: 'Slow-simmered roasted aubergine tagine topped with melted cheese and herbs.' },
              { id: 'charcoal-kefta-brochettes', name: 'Charcoal Kefta Brochettes', price: 70, description: 'Spiced minced beef skewers grilled over charcoal with flatbread and salads.' },
              { id: 'khamlia-set-lunch-menu', name: 'Khamlia Set Lunch Menu', price: 95, description: 'Moroccan salads, choice of tagine or Medfouna, seasonal fruit, and mint tea.' }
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
        tag: 'Budget Set Menus',
        tagColor: 'money',
        tone: 'good',
        description: 'Known for low, straightforward prices (~75–150 MAD) and generous multi-course lunch sets; cash only, so carry small dirham bills.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Facilities',
        tagColor: 'water',
        tone: 'good',
        description: 'Travelers consistently highlight spotless restrooms, clean indoor dining spaces, and freshly prepared tagines and cooked salads.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Home-Style Berber Fare',
        tagColor: 'food',
        tone: 'good',
        description: 'Serves traditional Khamlia staples including eggplant tagine, charcoal brochettes, and crisp Medfouna with solid vegetarian options.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'A/C & Accessible',
        tagColor: 'safety',
        tone: 'good',
        description: 'Offers rare air-conditioned indoor seating alongside a breezy desert-view terrace, free Wi-Fi, and wheelchair-accessible facilities.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Lunch-Only Hours',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Friendly, attentive staff with ~15-minute waits, but note it operates primarily as a daytime stop and closes around 17:30.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-3',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'nature-lover'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'hidden-gem', 'romantic'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['sensory-seeker', 'quiet-mystic', 'adventure', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'romantic', 'sunset-view', 'hidden-gem', 'relaxed'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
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
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'cafe-pastry',
        'sunset-view',
        'wifi',
        'parking',
        'couple',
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
      name: 'Café Restaurant SaharaTime',
      neighborhood: 'Hassilabied',
      description: 'A desert dining oasis set under traditional nomad tenting directly at the edge of the Erg Chebbi sand dunes. Managed by Youssef, welcoming guests to savor wood-fired slow-simmered Moroccan stews with dune views.',
      customStory: 'Built right against the red sands of Hassilabied with bivouac tent canopies and camper parking, SaharaTime lets guests dine straight on the sand without a long 4x4 transfer.',
      tip: 'Book a sunset dinner to watch the dunes change colors from golden to deep red, followed by campfire tea under the starry desert sky.',
      badge: 'hidden-gem',
      bestDishes: [
        'Slow-Cooked Lemon Chicken Tagine',
        'Smoky Meat Tagine on Wood Embers',
        'Traditional Harira Soup'
      ],
      pros: [
        'Direct Erg Chebbi sand dune setting under nomad tents',
        'Wood-fired tagines and warm personal hospitality',
        'Free Wi-Fi and parking available'
      ],
      cons: [
        'Cash only',
        'Open-air desert setting means no air conditioning',
        'Occasional slow service and small portions reported during busy shifts'
      ],
      knowBeforeYouGo: [
        'Confirm set-menu pricing and portion size before ordering, especially for multi-course dinners.',
        'Coffee is typically instant; opt for Moroccan mint tea for the best pairing.',
        'Friendly desert cats often roam near the open-air tent seating.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Early evening around 18:30 for sunset',
      averageWaitMinutes: 20,
      exactAddressAndCoordinates: {
        address: 'Ksar Hassi Labiad, Edge of Erg Chebbi Dunes, Hassilabied 52202, Merzouga',
        lat: 31.1372,
        lng: -4.0178
      },
      googleRating: 4.9,
      googleReviewCount: 344,
      tripadvisorRating: 4.9,
      tripadvisorReviewCount: 95,
      theforkRating: 4.8,
      theforkReviewCount: 20,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 406,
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
      seasonalHoursNote: 'Open year-round 09:00–22:30; evenings cool down sharply in winter so bring a layer.',
      googleMapsUrl: 'https://maps.google.com/?q=Sahara+Time+Hassi+Labied',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212673239229',
      bookingUrl: 'https://restaurantsaharatime.com',
      whatsappNumber: '',
      website: 'https://restaurantsaharatime.com',
      instagram: '@restaurantsaharatime',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'wood-fired-tagines-soups',
            title: 'Wood-Fired Tagines & Soups',
            items: [
              { id: 'traditional-harira-soup', name: 'Traditional Harira Soup', price: 35, description: 'Hearty tomato, lentil, and chickpea soup served with dates.' },
              { id: 'slow-cooked-lemon-chicken-tagine', name: 'Slow-Cooked Lemon Chicken Tagine', price: 95, description: 'Simmered over wood embers with preserved lemon and olives.' },
              { id: 'saharatime-sunset-set-dinner', name: 'SaharaTime Sunset Set Dinner', price: 150, description: 'Starter salad or harira, wood-fired tagine, dessert, and campfire mint tea.' }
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
        tag: 'Confirm Portions & Price',
        tagColor: 'money',
        tone: 'caution',
        description: 'Moderately priced (~110–150 MAD/person, cash only), though a few recent diners felt salads and tagines ran small for the price—confirm set details upfront.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Hot Tagines',
        tagColor: 'water',
        tone: 'good',
        description: 'Stews and harira soup are served piping hot from wood embers; stick to bottled water and freshly cooked items in the desert-edge setting.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Wood-Fired Classics',
        tagColor: 'food',
        tone: 'good',
        description: 'Offers traditional slow-cooked tagines and harira in a nomad camp style, though coffee served is typically instant rather than espresso.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Dune-Edge Nomad Tent',
        tagColor: 'safety',
        tone: 'good',
        description: 'Stunning location right on the dunes with free Wi-Fi and camper parking, though no A/C and occasional friendly desert cats wander near outdoor tables.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Variable Wait Times',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Most guests praise Youssef’s hospitality, though a few recent reviews note 45–60 minute waits and order mix-ups at peak times—reserve ahead.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-4',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Moroccan', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'budget', 'adventure'],
      vibeTags: ['authentic', 'bustling', 'hole-in-wall', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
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
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'street-food',
        'grill',
        'delivery',
        'budget',
        'price-budget',
        'hole-in-wall',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'possibly-closed'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Snack Mustapha',
      neighborhood: 'Hassilabied',
      description: 'A long-running local budget counter on the main square in Hassilabied. Unpretentious and bustling, Snack Mustapha built its reputation serving quick, freshly seared meat sandwiches, loaded fries, omelets, and simple tagines.',
      customStory: 'For years, desert drivers and backpackers stopped at Mustapha’s griddle counter in Hassilabied for late-night kefta sandwiches and hot bissara.',
      tip: 'Currently marked permanently closed on Google Maps—check locally in Hassilabied before making a special trip. If open, try the kefta sandwich with fries.',
      badge: 'local',
      bestDishes: [
        'Spiced Kefta Sandwich with Fries',
        'Grilled Merguez Brochettes',
        'Berber Omelet'
      ],
      pros: [
        'Ultra-low prices popular with locals and desert guides',
        'Historically open late with fast counter service'
      ],
      cons: [
        'Currently marked permanently closed on Google Maps (needs verification)',
        'Basic no-frills snack counter setup, cash only',
        'Limited English spoken'
      ],
      knowBeforeYouGo: [
        'Listed as permanently closed on Google Maps as of late 2026; verify in person in Hassilabied.',
        'Cash only and minimal English spoken—basic French or pointing works best.'
      ],
      viewType: 'none',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French'],
      bestTimeToVisit: 'Late evening after 20:00 (confirm open status locally)',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Main Square, Ksar Hassilabied, Hassilabied 52202, Merzouga',
        lat: 31.1392,
        lng: -4.0252
      },
      googleRating: 4.7,
      googleReviewCount: 124,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 30,
      theforkRating: 4.5,
      theforkReviewCount: 15,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 124,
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
      seasonalHoursNote: 'Flagged as permanently closed on Google Maps; kept hidden pending local verification.',
      googleMapsUrl: 'https://maps.google.com/?q=Snack+Mustapha+Merzouga',
      reservationMethod: ['walk-in'],
      reservationContact: '+212672516449',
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
            id: 'counter-sandwiches-grills',
            title: 'Counter Sandwiches & Grills',
            items: [
              { id: 'spiced-kefta-sandwich-with-fries', name: 'Spiced Kefta Sandwich with Fries', price: 25, description: 'Seared minced beef sandwich on crusty Moroccan bread with fries.' },
              { id: 'grilled-merguez-brochettes', name: 'Grilled Merguez Brochettes', price: 35, description: 'Spicy sausage skewers served with bread and cumin salt.' },
              { id: 'berber-omelet', name: 'Berber Omelet', price: 20, description: 'Clay-pan egg omelet with tomato, onion, and spices.' }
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
        tag: 'Rock-Bottom Local Prices',
        tagColor: 'money',
        tone: 'good',
        description: 'Local street-food pricing (~40 MAD/person) with no tourist markup; cash only with no card terminal.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Cooked Fresh on Griddle',
        tagColor: 'water',
        tone: 'caution',
        description: 'Simple high-turnover snack fare (kefta, omelets, bean soup, fries) cooked hot to order; basic street-side hygiene standards.',
        state: 'caution'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Real Local Snack Bar',
        tagColor: 'food',
        tone: 'good',
        description: 'Genuine everyday Moroccan village snack joint frequented by desert drivers and Hassilabied locals rather than tour buses.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Verify Operating Status',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Tiny, bare-bones indoor counter with no A/C or Wi-Fi; note that Google Maps has flagged this spot as permanently closed.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fast Counter Service',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Walk-in only with ~5-minute turnaround when open; minimal English spoken, so simple French or pointing works best.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-5',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'rooftop', 'casual'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'first-timer', 'culture', 'budget'],
      vibeTags: ['authentic', 'rooftop', 'sunset-view', 'family-friendly', 'local-favorite'],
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
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'rooftop'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'cafe-pastry',
        'rooftop',
        'terrace',
        'sunset-view',
        'wifi',
        'delivery',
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
      name: 'Restaurant Cafe Fatima',
      neighborhood: 'Hassilabied',
      description: 'A family-owned culinary landmark operating for years in quiet Hassilabied village. Famed for exceptionally rich, homestyle tagines simmered slowly over clay coal burners and served on a scenic roof terrace.',
      customStory: 'Steps from the Supratours bus stop in Hassilabied, Fatima’s family kitchen has become an institution for bubbling clay-pot tagines served straight from charcoal braziers.',
      tip: 'Head upstairs to the roof terrace for lovely dune views while eating. The set menu includes complimentary harira soup, olives, and mint tea.',
      badge: 'local-favorite',
      bestDishes: [
        'Beef Tagine with Prunes & Boiled Eggs',
        'Tajine Galia',
        'Friday Seven-Vegetable Couscous'
      ],
      pros: [
        'Homestyle clay-burner tagines and generous set menus',
        'Scenic rooftop terrace overlooking the dunes',
        'Free parking, Wi-Fi, and local delivery available'
      ],
      cons: [
        'Cash only',
        'Stairs required for rooftop seating',
        'No air conditioning'
      ],
      knowBeforeYouGo: [
        'Ask for the rooftop terrace table before sunset for open views of the Erg Chebbi ridge.',
        'Cash only in Moroccan dirhams.',
        'Seven-vegetable couscous is traditionally prepared fresh on Fridays.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 or early evening before sunset',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Ksar Hassilabied (100m SW of Supratours Stop), Hassilabied 52202, Merzouga',
        lat: 31.1390,
        lng: -4.0256
      },
      googleRating: 4.7,
      googleReviewCount: 339,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 266,
      theforkRating: 4.6,
      theforkReviewCount: 40,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 602,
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
      seasonalHoursNote: 'Open daily 08:00–23:00 throughout the desert season.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Cafe+Fatima+Hassi+Labied',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212670181034',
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
            id: 'charcoal-simmered-tagines-couscous',
            title: 'Charcoal-Simmered Tagines & Couscous',
            items: [
              { id: 'beef-tagine-with-prunes-eggs', name: 'Beef Tagine with Prunes & Eggs', price: 85, description: 'Slow-cooked beef sweetened with caramelized prunes, sesame, and boiled egg.' },
              { id: 'tajine-galia', name: 'Tajine Galia', price: 90, description: 'House-specialty bubbling clay-pot tagine served straight from the coal burner.' },
              { id: 'seven-vegetable-couscous', name: 'Seven-Vegetable Couscous', price: 75, description: 'Steamed semolina topped with seasonal vegetables and aromatic broth.' }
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
        tag: 'Honest Value + Extras',
        tagColor: 'money',
        tone: 'good',
        description: 'Reasonable prices (~80–95 MAD) with complimentary harira soup, olives, and mint tea commonly included; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Piping-Hot Clay Pots',
        tagColor: 'water',
        tone: 'good',
        description: 'Dishes like Tajine Galia arrive still bubbling straight from charcoal burners, ensuring thoroughly cooked, freshly prepared food.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Traditional Family Kitchen',
        tagColor: 'food',
        tone: 'good',
        description: 'Long-standing Hassilabied family kitchen praised for authentic slow-cooked beef-and-prune tagines and Friday couscous.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Breezy Roof Terrace',
        tagColor: 'safety',
        tone: 'good',
        description: 'Quiet village setting with a scenic rooftop terrace facing the dunes; step-access only and relies on natural desert breeze instead of A/C.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Warm, ~15 Min Wait',
        tagColor: 'safety',
        tone: 'good',
        description: 'Welcoming owner offering local travel tips and smooth service (~15-minute typical wait) in English and French.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-6',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner', 'brunch'],
      experienceTypes: ['traditional', 'casual', 'cafes-tea'],
      foodStyles: ['Moroccan', 'Berber', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'budget', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'courtyard', 'shaded', 'family-friendly', 'local-favorite'],
      crowdLevel: 'balanced'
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
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'courtyard'],
      paymentMethods: ['cash'],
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
        'cafes-tea',
        'cafe-pastry',
        'tea',
        'terrace',
        'courtyard',
        'wifi',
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
      name: 'Café Restaurant Alla',
      neighborhood: 'Khamlia',
      description: 'A welcoming culinary stop in Khamlia village. Alla and his family greet travelers into a lovely shaded desert courtyard for fresh Moroccan salads, authentic stone-baked Berber pizza, and tea ceremonies.',
      customStory: 'Tucked down a short sandy lane in Ksar Khamlia, Alla’s shaded earthen courtyard feels like dining at a friend’s desert oasis while stone-baked Medfouna crisps in the oven.',
      tip: 'Located just off the main road down a sandy track. Medfouna is baked completely fresh to order (takes ~45 mins) and easily feeds two hungry adults.',
      badge: 'local-favorite',
      bestDishes: [
        'Authentic Medfouna (Berber Pizza)',
        'Cooked Moroccan Tomato & Pepper Salad',
        'Fresh Mint Tea'
      ],
      pros: [
        'Peaceful shaded desert courtyard with Wi-Fi',
        'Huge freshly baked Medfouna easily shared by two',
        'Long opening hours (08:00–23:00) and parking'
      ],
      cons: [
        '45-minute wait for made-to-order Medfouna',
        'Cash only',
        'Located down a short sandy track off the main road'
      ],
      knowBeforeYouGo: [
        'Follow signs down the short sandy track off Khamlia’s main road; parking is available right outside.',
        'One whole Medfouna is very generous and easily feeds two adults.',
        'Call ahead if you want Medfouna ready closer to your arrival time.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for quiet courtyard shade',
      averageWaitMinutes: 25,
      exactAddressAndCoordinates: {
        address: 'Ksar Khamlia (2XMR+GR5), Khamlia 52202, Merzouga',
        lat: 31.0338,
        lng: -4.0080
      },
      googleRating: 4.9,
      googleReviewCount: 197,
      tripadvisorRating: 5.0,
      tripadvisorReviewCount: 45,
      theforkRating: 4.8,
      theforkReviewCount: 15,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 197,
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
      seasonalHoursNote: 'Open daily 08:00–23:00; shaded courtyard stays pleasant even at midday.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Restaurant+Alla+Khamlia',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212611094484',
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
            id: 'berber-pizza-family-classics',
            title: 'Berber Pizza & Family Classics',
            items: [
              { id: 'whole-stone-baked-medfouna', name: 'Whole Stone-Baked Medfouna', price: 85, description: 'Crispy round Berber pizza stuffed with spiced meat, herbs, and egg; feeds two.' },
              { id: 'cooked-tomato-pepper-salad', name: 'Cooked Tomato & Pepper Salad', price: 30, description: 'Warm roasted tomato and bell pepper salad drizzled with olive oil.' },
              { id: 'ceremonial-fresh-mint-tea', name: 'Ceremonial Fresh Mint Tea', price: 15, description: 'Fragrant Saharan tea poured tableside in the courtyard.' }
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
        tag: 'Great Sharing Value',
        tagColor: 'money',
        tone: 'good',
        description: 'Affordable pricing (~70 MAD/person) with giant Medfouna loaves that easily feed two adults; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Open Kitchen Transparency',
        tagColor: 'water',
        tone: 'good',
        description: 'Guests are often welcomed to see how the Berber pizza and cooked salads are prepared fresh from scratch in the family kitchen.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Stone-Baked Tradition',
        tagColor: 'food',
        tone: 'good',
        description: 'Celebrated for crisp stone-baked Medfouna, warm Moroccan tomato-pepper salads, and ceremonial mint tea.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Shaded Courtyard',
        tagColor: 'safety',
        tone: 'good',
        description: 'Calm, photogenic desert courtyard with free Wi-Fi and parking; located down a short sandy track with no A/C indoors.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Unhurried 20–45 Min Pace',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Exceptionally warm family hosts, though Medfouna takes up to 45 minutes to bake fresh—call ahead if you are on a tight schedule.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-7',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'quiet-mystic', 'sensory-seeker', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'quiet', 'intimate', 'hidden-gem', 'tranquil'],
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
        'parking',
        'family',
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
      name: 'Restaurant Zafa',
      neighborhood: 'Khamlia',
      description: 'Operating since 2007 across from Dar Gnaoua in Khamlia, Zaid and his wife Fatima invite guests to dine inside their decorated family home. Offers deeply personal Berber hospitality and slow-simmered desert recipes.',
      customStory: 'One of Khamlia’s earliest family-home kitchens, Zafa invites travelers right into Zaid and Fatima’s decorated living salon for unhurried meals cooked from scratch.',
      tip: 'Since every meal is made from scratch in their family kitchen, calling ahead or dropping in earlier in the day to place your order ensures minimal waiting.',
      badge: 'hidden-gem',
      bestDishes: [
        'Fatima’s Spiced Chicken Tagine',
        'Zaza Fruit Dessert with Avocado',
        'Saffron Beef Tajine'
      ],
      pros: [
        'Intimate home-cooked Berber dining experience',
        'Quiet setting away from busier tour restaurants',
        'Conveniently opposite Dar Gnaoua with parking'
      ],
      cons: [
        'Scratch cooking means long waits if not ordered ahead',
        'Indoor seating only and no Wi-Fi',
        'Cash only'
      ],
      knowBeforeYouGo: [
        'Stop by before visiting Dar Gnaoua next door to put your tagine order on the stove.',
        'Cash only; no Wi-Fi or outdoor terrace.',
        'Ideal for travelers looking for quiet home-style hospitality away from excursion buses.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for quiet',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Opposite Dar Gnaoua (2XMV+RG), Khamlia 52202, Merzouga',
        lat: 31.0338,
        lng: -4.0056
      },
      googleRating: 4.8,
      googleReviewCount: 110,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 40,
      theforkRating: 4.7,
      theforkReviewCount: 10,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 110,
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
      seasonalHoursNote: 'Open 12:00–22:00; pre-ordering earlier in the day is strongly recommended for dinner.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Zafa+Merzouga',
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
        sections: [
          {
            id: 'home-cooked-saharan-tagines-desserts',
            title: 'Home-Cooked Saharan Tagines & Desserts',
            items: [
              { id: 'fatima-s-spiced-chicken-tagine', name: 'Fatima’s Spiced Chicken Tagine', price: 85, description: 'Scratch-made chicken tagine with preserved lemon, olives, and house spices.' },
              { id: 'saffron-beef-tajine', name: 'Saffron Beef Tajine', price: 95, description: 'Slow-braised beef infused with Saharan saffron and seasonal vegetables.' },
              { id: 'zaza-fruit-avocado-dessert', name: 'Zaza Fruit & Avocado Dessert', price: 30, description: 'Chilled blended avocado shake layered with dates, nuts, and seasonal fruit.' }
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
        tag: 'Fair Family-Home Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Mid-budget home dining (~90 MAD/person) with transparent pricing set directly by the hosts; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Home-Kitchen Freshness',
        tagColor: 'water',
        tone: 'good',
        description: 'Small-batch meals cooked to order in Fatima’s family kitchen rather than kept warm in tourist buffets.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Since 2007 Home Recipes',
        tagColor: 'food',
        tone: 'good',
        description: 'Deeply authentic Saharan home cooking inside the family’s own residence, featuring saffron beef tagine and local Zaza fruit desserts.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Intimate Living Room',
        tagColor: 'safety',
        tone: 'good',
        description: 'Peaceful indoor home salon free from tour-bus crowds, though there is no outdoor terrace, A/C, or Wi-Fi.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Pre-Order Recommended',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Very short wait if you stop by earlier in the day to place your order; spontaneous walk-ins may wait longer for scratch tagines.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-8',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'flexible'],
      experienceTypes: ['casual', 'street-food', 'traditional'],
      foodStyles: ['Moroccan', 'Berber', 'Grill & BBQ'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'sensory-seeker', 'budget', 'first-timer', 'nomad'],
      vibeTags: ['authentic', 'bustling', 'local-favorite', 'family-friendly'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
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
        'vegan',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'street-food',
        'traditional',
        'cafe-pastry',
        'grill',
        'wifi',
        'delivery',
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
      name: 'Cafe Snack Restaurant Hamid',
      neighborhood: 'Hassilabied',
      description: 'An overwhelmingly popular culinary institution in Hassilabied. Renowned for its extraordinarily kind owner Hamid, huge portions of fresh market salads, grilled brochettes, tacos, and slow-cooked tagines.',
      customStory: 'With over 1,500 five-star reviews, Hamid’s unassuming corner spot in Hassilabied has won over solo backpackers and desert guides alike through warm English-friendly care and massive portions.',
      tip: 'One of the highest-rated eateries in the region. Hamid speaks multiple languages and often prepares takeout meals early in the morning for travelers departing toward Fes.',
      badge: 'local-favorite',
      bestDishes: [
        'Kefta Tagine with Egg and Cheese',
        'House Spiced Chicken Tacos',
        'Fresh Moroccan Salad Platter'
      ],
      pros: [
        'Huge portions at budget-friendly prices',
        'Multilingual hospitality, Wi-Fi, and local delivery',
        'Highly consistent food quality across snacks and tagines'
      ],
      cons: [
        'Shortened afternoon hours on Fridays (14:00–17:00)',
        'Can get busy and lively during peak dinner hours',
        'Cash only, no dedicated parking, and no air conditioning'
      ],
      knowBeforeYouGo: [
        'Note Friday hours are limited to 14:00–17:00; all other days run 08:00–22:00.',
        'Cash only; portions are large enough that one tagine plus salad often satisfies light appetites.',
        'Ask Hamid ahead if you need an early morning takeaway bag before boarding the Supratours bus.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Lunch around 13:00 for quiet (avoid Friday midday prayer closure)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Ksar Hassi Labied, Hassilabied 52202, Merzouga',
        lat: 31.1401,
        lng: -4.0246
      },
      googleRating: 4.9,
      googleReviewCount: 1562,
      tripadvisorRating: 5.0,
      tripadvisorReviewCount: 420,
      theforkRating: 4.9,
      theforkReviewCount: 80,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 1637,
      openTime: '08:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '14:00', closeTime: '17:00', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Operates 08:00–22:00 Sat–Thu, with shortened Friday hours (14:00–17:00).',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Hamid+Hassi+Labied',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212667069078',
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
            id: 'tagines-tacos-market-salads',
            title: 'Tagines, Tacos & Market Salads',
            items: [
              { id: 'kefta-tagine-with-egg-cheese', name: 'Kefta Tagine with Egg & Cheese', price: 55, description: 'Spiced minced beef meatballs simmered in tomato sauce with poached egg and cheese.' },
              { id: 'house-spiced-chicken-tacos', name: 'House Spiced Chicken Tacos', price: 45, description: 'Grilled Moroccan-French wrap filled with marinated chicken, fries, and house sauce.' },
              { id: 'fresh-moroccan-salad-platter', name: 'Fresh Moroccan Salad Platter', price: 30, description: 'Generous platter of market vegetables, olives, lentils, and herbs.' }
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
        tag: 'Unbeatable Portion Value',
        tagColor: 'money',
        tone: 'good',
        description: 'Overwhelmingly praised for honest budget prices (~50 MAD) and massive servings—frequently cited as the best value in Hassilabied; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Market-Fresh High Turnover',
        tagColor: 'water',
        tone: 'good',
        description: 'High daily turnover keeps salads, meats, and tagines ultra-fresh and piping hot; vegan and spice preferences are carefully accommodated.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Beloved Local Favorite',
        tagColor: 'food',
        tone: 'good',
        description: 'Balances authentic kofta tagines and Moroccan salads with popular local-style French tacos and sandwiches.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Cozy & Bustling',
        tagColor: 'safety',
        tone: 'good',
        description: 'Casual, friendly indoor room with free Wi-Fi; gets lively in the evenings and lacks A/C or dedicated parking.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fast & Multilingual',
        tagColor: 'safety',
        tone: 'good',
        description: 'Owner Hamid speaks fluent English and accommodates custom requests or next-day travel takeaways (~10-minute average wait; limited Friday afternoon hours).',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-9',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'seniors', 'business-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'traditional'],
      foodStyles: ['Moroccan', 'Mediterranean', 'French-Moroccan'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'luxury', 'first-timer'],
      vibeTags: ['romantic', 'sunset-view', 'step-free', 'relaxed'],
      crowdLevel: 'balanced'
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
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'lunch',
        'dinner',
        'fine-dining',
        'traditional',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'parking',
        'couple',
        'family',
        'wheelchair-accessible',
        'step-free',
        'fine',
        'price-mid',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Kanz Erremal Restaurant',
      neighborhood: 'Hassilabied',
      description: 'An elegant hotel dining room housed in a traditional Kasbah structure built right against the foot of the Erg Chebbi dunes near Hassilabied. Features panoramic pool and dune views, offering refined Moroccan cuisine and wine.',
      customStory: 'Perched directly at the dune line in Touz Azi el Bide, Kasbah Kanz Erremal pairs rose-earth architecture and a full bar license with sunset views over the sand sea.',
      tip: 'One of the few dining rooms right on the dunes that serves wine and cold beer. Relax on the terrace beside the pool overlooking Erg Chebbi.',
      badge: 'splurge',
      bestDishes: [
        'Slow-Braised Saffron Lamb Shank',
        'Assorted Couscous with Vegetables',
        'Moroccan Pastry Assortment'
      ],
      pros: [
        'Licensed venue serving wine and beer with dune views',
        'Air-conditioned dining room, Wi-Fi, and wheelchair access',
        'Accepts credit cards and offers on-site parking'
      ],
      cons: [
        'Higher hotel pricing compared to village eateries',
        'Less intimate than family-run village restaurants'
      ],
      knowBeforeYouGo: [
        'Alcoholic beverages (beer and Moroccan wine) are available and billed separately from set menus.',
        'Non-hotel guests are welcome—message via WhatsApp or phone beforehand during peak spring/autumn evenings.',
        'Credit cards (Visa/Mastercard) are accepted.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'French', 'English', 'German', 'Spanish'],
      bestTimeToVisit: 'Early evening around 18:30 for sunset drinks and dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Touz Azi el Bide, Hassilabied 52202, Merzouga',
        lat: 31.12904,
        lng: -4.01439
      },
      googleRating: 4.3,
      googleReviewCount: 450,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 280,
      theforkRating: 4.2,
      theforkReviewCount: 40,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 450,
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
      seasonalHoursNote: 'Hotel restaurant open daily 08:00–23:00 year-round, including lunches during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Kanz+Erremal+Hotel+Merzouga',
      reservationMethod: ['phone', 'whatsapp', 'website', 'email'],
      reservationContact: '+212535578482',
      bookingUrl: 'https://www.kanzerremal.com',
      whatsappNumber: '+212661827066',
      website: 'https://www.kanzerremal.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'kasbah-dining-set-menus',
            title: 'Kasbah Dining & Set Menus',
            items: [
              { id: 'full-kasbah-set-menu', name: 'Full Kasbah Set Menu', price: 150, description: 'Moroccan salad or soup starter, main tagine or couscous, and dessert.' },
              { id: 'slow-braised-saffron-lamb-shank', name: 'Slow-Braised Saffron Lamb Shank', price: 165, description: 'Tender lamb shank braised with saffron, caramelized onions, and almonds.' },
              { id: 'moroccan-pastry-assortment', name: 'Moroccan Pastry Assortment', price: 55, description: 'Selection of almond gazelle horns, briouats, and mint tea.' }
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
        tag: 'Cards Accepted, Hotel Rates',
        tagColor: 'money',
        tone: 'good',
        description: 'Accepts Visa, Mastercard, and cash with clear hotel menu pricing (~150–220 MAD/person), plus alcoholic drinks billed extra.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Hotel Kitchen Standards',
        tagColor: 'water',
        tone: 'good',
        description: 'Maintains formal hotel hygiene protocols, special-diet menu options, and filtered/bottled beverage service.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Refined Moroccan Dining',
        tagColor: 'food',
        tone: 'good',
        description: 'Polished hotel take on Moroccan classics—tasty saffron lamb, couscous, and pastries, though slightly toned for international guests.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Poolside, A/C & Accessible',
        tagColor: 'safety',
        tone: 'good',
        description: 'One of the most comfortable stops on the dunes with A/C, Wi-Fi, wheelchair access, and panoramic poolside terrace views.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Smooth Hotel Pacing',
        tagColor: 'safety',
        tone: 'good',
        description: 'Consistent ~10-minute wait and multilingual staff; easy to reserve in advance via phone or WhatsApp.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-10',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['history-weaver', 'modern-nomad', 'budget', 'first-timer', 'culture'],
      vibeTags: ['authentic', 'relaxed', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 7.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: true,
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
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'traditional',
        'cafe-pastry',
        'wifi',
        'ac',
        'delivery',
        'parking',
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
      name: 'Cafe Restaurant Chez Youssef',
      neighborhood: 'Merzouga Centre',
      description: 'Located in the heart of Merzouga village, this welcoming family eatery is favored by local desert guides and independent travelers for its crispy wood-fired medfouna and hearty tagines.',
      customStory: 'Connected to the longtime Chez Youssef family guesthouse near central Merzouga, this casual village kitchen keeps things simple with Saharan-spiced Medfouna and comforting tagines.',
      tip: 'Youssef is an attentive host. His stuffed Berber flatbread is filled with minced meat, hard-boiled eggs, almonds, and traditional Saharan spices.',
      badge: 'local-favorite',
      bestDishes: [
        'Youssef’s Classic Medfouna',
        'Chicken and Green Olive Tagine',
        'Berber Omelet with Cumin'
      ],
      pros: [
        'Central location with air conditioning and Wi-Fi',
        'Famous wood-fired Medfouna and hearty tagines',
        'Delivery and parking available'
      ],
      cons: [
        'Indoor seating only (no dune terrace)',
        'Cash only'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Wi-Fi is available indoors, though desert speeds can be modest during peak evening hours.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for quiet',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Unnamed Road, Merzouga Centre 52202, Merzouga',
        lat: 31.10004,
        lng: -4.00793
      },
      googleRating: 4.6,
      googleReviewCount: 88,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 35,
      theforkRating: 4.5,
      theforkReviewCount: 15,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 64,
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
      seasonalHoursNote: 'Open daily 07:00–23:00; local delivery available in Merzouga Centre.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Restaurant+Chez+Youssef+Merzouga',
      reservationMethod: ['phone', 'walk-in', 'email'],
      reservationContact: '+212666367174',
      bookingUrl: 'https://www.chezyoussef.com',
      whatsappNumber: '',
      website: 'https://www.chezyoussef.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'village-classics-breakfast',
            title: 'Village Classics & Breakfast',
            items: [
              { id: 'youssef-s-classic-medfouna', name: 'Youssef’s Classic Medfouna', price: 75, description: 'Wood-fired stuffed Berber bread with beef, eggs, almonds, and spices.' },
              { id: 'chicken-green-olive-tagine', name: 'Chicken & Green Olive Tagine', price: 65, description: 'Slow-cooked chicken thigh with preserved lemon and cracked olives.' },
              { id: 'berber-omelet-with-cumin', name: 'Berber Omelet with Cumin', price: 30, description: 'Sizzling tomato-onion egg omelet served with warm khobz.' }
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
        tag: 'Honest Village Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Consistent budget-friendly prices (~75 MAD/person) beloved by independent travelers and local guides alike; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean & Continuously Swept',
        tagColor: 'water',
        tone: 'good',
        description: 'Frequently commended for cleanliness—staff constantly sweep away desert sand and serve freshly cooked soups, omelets, and tagines.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Authentic Saharan Spices',
        tagColor: 'food',
        tone: 'good',
        description: 'Renowned for wood-fired Medfouna stuffed with almonds, eggs, and Saharan spices, plus hearty traditional lentil and bean dishes.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'A/C Indoor Calm',
        tagColor: 'safety',
        tone: 'good',
        description: 'Simple, quiet central village room with air conditioning and parking; Wi-Fi is available though speed can be slow in the desert.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Attentive ~15 Min Wait',
        tagColor: 'safety',
        tone: 'good',
        description: 'Discreet, multilingual hospitality from Youssef and team (~15-minute typical wait) with local delivery also offered.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-11',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'flexible'],
      experienceTypes: ['traditional', 'casual', 'cafes-tea'],
      foodStyles: ['Moroccan', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'sensory-seeker', 'budget', 'first-timer'],
      vibeTags: ['authentic', 'relaxed', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 6.5,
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
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'traditional',
        'cafes-tea',
        'cafe-pastry',
        'tea',
        'juice',
        'delivery',
        'parking',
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
      name: 'Cafe Chez Marrakesh',
      neighborhood: 'Merzouga Centre',
      description: 'A cozy local cafe-restaurant (also known locally as Chez Marrakech) featuring traditional earthen decor. Known for its slow-cooked tagines, Moroccan breakfast sets, and relaxed village setting.',
      customStory: 'Known in the village as Chez Marrakech, this warm earthen dining room opens bright and early for travelers stepping off overnight buses or heading out to the dunes.',
      tip: 'A great morning spot for a classic Moroccan breakfast with warm flatbread, olive oil, honey, and mint tea.',
      badge: 'local-favorite',
      bestDishes: [
        'Berber Breakfast Board',
        'Lemon Chicken Tagine',
        'Fresh Squeezed Orange Juice'
      ],
      pros: [
        'Opens early at 08:00 for traditional Moroccan breakfasts',
        'Budget-friendly prices right in the village center',
        'On-site parking and local delivery available'
      ],
      cons: [
        'Cash only',
        'No Wi-Fi or air conditioning',
        'Indoor seating only'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Great early stop for breakfast before desert excursions or after arriving on the morning bus.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Early morning (08:00–10:00) for fresh breakfast spreads',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Merzouga Centre, 52202, Merzouga',
        lat: 31.0984,
        lng: -4.0112
      },
      googleRating: 4.6,
      googleReviewCount: 140,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 40,
      theforkRating: 4.5,
      theforkReviewCount: 15,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 284,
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
      seasonalHoursNote: 'Open daily 08:00–22:30; serves morning breakfasts through late dinners.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Chez+Marrakesh+Merzouga',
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
        sections: [
          {
            id: 'morning-boards-tagines',
            title: 'Morning Boards & Tagines',
            items: [
              { id: 'berber-breakfast-board', name: 'Berber Breakfast Board', price: 40, description: 'Warm flatbread, msemen, olive oil, honey, butter, cheese, orange juice, and tea.' },
              { id: 'lemon-chicken-tagine', name: 'Lemon Chicken Tagine', price: 65, description: 'Traditional clay-pot chicken with preserved lemon and olives.' },
              { id: 'fresh-squeezed-orange-juice', name: 'Fresh Squeezed Orange Juice', price: 15, description: 'Chilled freshly pressed Moroccan citrus.' }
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
        tag: 'Low Breakfast & Lunch Costs',
        tagColor: 'money',
        tone: 'good',
        description: 'Inexpensive village cafe pricing (~65 MAD/person) with simple Moroccan breakfast boards and tagines; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh-Pressed Juice & Bread',
        tagColor: 'water',
        tone: 'good',
        description: 'Freshly squeezed orange juice and warm flatbreads served daily alongside fully cooked hot tagines.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Classic Village Cafe',
        tagColor: 'food',
        tone: 'good',
        description: 'Authentic everyday Moroccan morning spread (honey, olive oil, warm bread, mint tea) and home-style lemon chicken tagine.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Cozy Earthen Interior',
        tagColor: 'safety',
        tone: 'good',
        description: 'Relaxed traditional earthen salon with parking nearby, though it lacks Wi-Fi, A/C, and outdoor terrace seating.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Easy Walk-In Morning Spot',
        tagColor: 'safety',
        tone: 'good',
        description: 'Walk-in friendly with quick ~10-minute breakfast service starting at 08:00 and English/French spoken.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-12',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'rooftop'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'quiet-mystic', 'budget', 'first-timer'],
      vibeTags: ['authentic', 'sunset-view', 'rooftop', 'relaxed'],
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
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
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
        'lunch',
        'dinner',
        'traditional',
        'terrace',
        'sunset-view',
        'delivery',
        'parking',
        'family',
        'budget',
        'price-budget',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'unverified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Restaurant Tifawt',
      neighborhood: 'Merzouga Centre',
      description: 'Featuring a raised terrace with direct sightlines to the dunes, Tifawt serves generous clay-pot tagines, skewers, and vibrant cooked Moroccan salads at very reasonable prices.',
      customStory: 'Long listed in regional guidebooks for its raised terrace overlooking the sand ridge, Tifawt remains on our watchlist pending fresh 2026 on-site schedule confirmation.',
      tip: 'Take a table on the upper terrace around sunset to take in the desert colors while waiting for your tagine. Verify current opening hours locally before visiting.',
      badge: 'local-favorite',
      bestDishes: [
        'Beef Tagine with Prunes & Almonds',
        'Spiced Kefta Tagine',
        'Moroccan Salad Medley'
      ],
      pros: [
        'Upper terrace with direct dune sightlines',
        'Reasonably priced tagines and skewers',
        'Central location with parking'
      ],
      cons: [
        'Operating hours need on-site verification',
        'Cash only and no Wi-Fi',
        'No air conditioning'
      ],
      knowBeforeYouGo: [
        'Call ahead before walking over, as recent online review activity is sparse.',
        'Cash only in Moroccan dirhams.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Early evening around 18:30 for sunset (confirm open status first)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Merzouga Centre, 52202, Merzouga',
        lat: 31.0976,
        lng: -4.0095
      },
      googleRating: 4.4,
      googleReviewCount: 180,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 35,
      theforkRating: 4.2,
      theforkReviewCount: 15,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 180,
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
      seasonalHoursNote: 'Unverified for 2026 operating hours; call +212662191673 before visiting.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Tifawt+Merzouga',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212662191673',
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
            id: 'traditional-tagines-salads',
            title: 'Traditional Tagines & Salads',
            items: [
              { id: 'beef-tagine-with-prunes-almonds', name: 'Beef Tagine with Prunes & Almonds', price: 80, description: 'Slow-cooked beef sweetened with prunes and toasted almonds.' },
              { id: 'spiced-kefta-tagine', name: 'Spiced Kefta Tagine', price: 70, description: 'Minced beef meatballs simmered in spiced tomato sauce.' },
              { id: 'moroccan-salad-medley', name: 'Moroccan Salad Medley', price: 30, description: 'Assorted seasonal cooked and fresh salads.' }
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
        tag: 'Budget-Friendly Plates',
        tagColor: 'money',
        tone: 'good',
        description: 'Guidebook listings historically note simple, inexpensive mains (~40–80 MAD/person); cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Cooked Tagines & Salads',
        tagColor: 'water',
        tone: 'good',
        description: 'Focuses on freshly grilled skewers and simmered clay-pot tagines; stick to cooked salads and bottled drinks.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Simple Traditional Staples',
        tagColor: 'food',
        tone: 'good',
        description: 'Straightforward Moroccan village cooking—beef-prune tagine, kefta tagine, and couscous without tourist theatrics.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Sunset Terrace, Unverified',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Raised terrace facing the dunes with no A/C or Wi-Fi; currently lacks recent 2025–2026 online reviews so confirm status locally.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Call Ahead to Confirm',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Historically warm welcome from host Lahcen (~10-minute wait), though calling ahead is advised to confirm current hours.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-13',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'seniors'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual', 'rooftop'],
      foodStyles: ['Moroccan', 'Mediterranean', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'sensory-seeker', 'social-collector', 'first-timer', 'culture', 'nomad'],
      vibeTags: ['authentic', 'family-friendly', 'step-free', 'courtyard', 'tranquil', 'local-favorite'],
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
      seatingTypes: ['indoor', 'terrace', 'courtyard', 'rooftop'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'vegan',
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

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Restaurant Hassilabiad Appart Chez Toupie',
      neighborhood: 'Hassilabied',
      description: 'A top-rated dining retreat in Hassilabied run by a welcoming family. Serves generous, freshly cooked Berber feasts, tagines, and salads in modern indoor salons or beside their courtyard pool.',
      customStory: 'Adjacent to the family’s Depot Nomad gallery, Chez Toupie pairs spotless renovated dining rooms and a quiet courtyard swimming pool with genuinely heartfelt Berber hospitality.',
      tip: 'A favorite in Hassilabied. The family also operates the adjacent Depot Nomad carpet gallery. Excellent service in fluent English.',
      badge: 'local-favorite',
      bestDishes: [
        'Moroccan Lemon Chicken',
        'Traditional Beef Tajine',
        'Fresh Fruit Parfait'
      ],
      pros: [
        'Modern air-conditioned salons plus poolside courtyard terrace',
        'Fluent English service, Wi-Fi, and wheelchair accessibility',
        'Accepts credit cards and has parking'
      ],
      cons: [
        'Located slightly outside Merzouga Centre in Hassilabied',
        'Dry venue (no alcohol served)'
      ],
      knowBeforeYouGo: [
        'Because dishes are cooked fresh from scratch, full tagines can take ~40 minutes—order ahead if short on time.',
        'Credit cards and cash are both accepted.',
        'Step-free ground access and spotless renovated restrooms.'
      ],
      viewType: 'pool',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for quiet poolside dining',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Ksar Hassilabied, Hassilabied 52202, Merzouga',
        lat: 31.1388,
        lng: -4.0249
      },
      googleRating: 4.9,
      googleReviewCount: 740,
      tripadvisorRating: 5.0,
      tripadvisorReviewCount: 161,
      theforkRating: 4.9,
      theforkReviewCount: 50,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 736,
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
      seasonalHoursNote: 'Open daily 07:00–23:00 for breakfast, lunch, and dinner.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Hassilabiad+Appart+Chez+Toupie',
      reservationMethod: ['phone', 'email', 'website', 'walk-in'],
      reservationContact: '+212624422542',
      bookingUrl: 'http://www.hassilabiad.com',
      whatsappNumber: '',
      website: 'http://www.hassilabiad.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'fresh-berber-feasts-desserts',
            title: 'Fresh Berber Feasts & Desserts',
            items: [
              { id: 'moroccan-lemon-chicken-tagine', name: 'Moroccan Lemon Chicken Tagine', price: 90, description: 'Slow-cooked chicken with preserved lemon, olives, and local spices.' },
              { id: 'traditional-beef-tajine', name: 'Traditional Beef Tajine', price: 100, description: 'Tender beef braised in clay earthenware with seasonal vegetables.' },
              { id: 'fresh-fruit-parfait', name: 'Fresh Fruit Parfait', price: 40, description: 'Layered seasonal desert fruit with yogurt, dates, and fig jam.' }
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
        tag: 'Fair Prices & Cards',
        tagColor: 'money',
        tone: 'good',
        description: 'Praised for fair, transparent pricing (~100 MAD/person) and generous portions, with credit card payment accepted alongside cash.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Spotless Modern Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Reviewers consistently single out this newly renovated venue as impeccably clean (“très propre”) with everything cooked fresh to order.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Generous Homemade Feasts',
        tagColor: 'food',
        tone: 'good',
        description: 'Authentic home-cooked tagines, chicken brochettes, and creative local touches like date-syrup and fig-jam spreads.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet, A/C & Poolside',
        tagColor: 'safety',
        tone: 'good',
        description: 'Calm retreat free from loud tour groups, offering A/C, free Wi-Fi, wheelchair access, parking, and poolside seating.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Honest Wait Communication',
        tagColor: 'safety',
        tone: 'good',
        description: 'Fluent English-speaking hosts honestly advise upfront if a fresh dish needs ~40 minutes to prepare, with quick ~10-minute service on lighter plates.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-14',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'large-groups', 'nature-lover'],
      mealTypes: ['breakfast', 'dinner'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic'],
      foodStyles: ['Moroccan', 'Mediterranean', 'French-Moroccan'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'quiet-mystic', 'sensory-seeker', 'luxury', 'adventure'],
      vibeTags: ['romantic', 'quiet', 'live-music', 'sunset-view', 'intimate'],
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'dinner',
        'fine-dining',
        'traditional',
        'sunset-view',
        'live-music',
        'parking',
        'couple',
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

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Sahara Stars Camp Restaurant',
      neighborhood: 'Erg Chebbi',
      description: 'A luxury camp dining experience deep in the dunes of Erg Chebbi. Guests dine on multi-course Moroccan cuisine under a canopy of Saharan stars, accompanied by campfire Gnawa drumming.',
      customStory: 'Set inside a secluded 16-tent camp deep within Erg Chebbi (6333+C3), Sahara Stars turns dinner into a nocturnal desert ritual with lantern-lit tables, Amazigh drumming, and Milky Way skies.',
      tip: 'Advance booking is required. Packages typically include 4x4 dune transit, candlelit tables under the stars, and campfire music.',
      badge: 'splurge',
      bestDishes: [
        'Slow-Roasted Lamb Mechoui',
        'Saffron Chicken Tagine',
        'Pistachio Baklava'
      ],
      pros: [
        'Unforgettable candlelit desert dining inside Erg Chebbi dunes',
        'Campfire Gnawa music and alcoholic beverages available',
        'Accepts credit cards'
      ],
      cons: [
        'Requires advance reservation and 4x4 dune transfer',
        'Highest price tier in the area',
        'No walk-in lunch service'
      ],
      knowBeforeYouGo: [
        'Advance reservation via WhatsApp or website is mandatory to arrange 4x4 pickup from Merzouga.',
        'Confirm whether 4x4 transfer and alcoholic drinks are bundled in your dinner rate.',
        'Bring a warm jacket between November and March—dune temperatures drop quickly after dark.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Early evening around 18:30 for sunset arrival and stargazing dinner',
      averageWaitMinutes: 0,
      exactAddressAndCoordinates: {
        address: 'BP 43, Ksar Merzouga, Erg Chebbi Dunes (6333+C3), Merzouga 52202',
        lat: 31.2035,
        lng: -3.9474
      },
      googleRating: 4.9,
      googleReviewCount: 95,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 40,
      theforkRating: 4.8,
      theforkReviewCount: 10,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 95,
      openTime: '18:30',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '18:30', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '18:30', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '18:30', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '18:30', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '18:30', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '18:30', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '18:30', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Reservation-only evening dining (18:30–23:30); breakfast served for overnight camp guests.',
      googleMapsUrl: 'https://maps.google.com/?q=Sahara+Stars+Camp+Merzouga',
      reservationMethod: ['whatsapp', 'phone', 'website', 'email'],
      reservationContact: '+212662475717',
      bookingUrl: 'https://saharastarscamp.com',
      whatsappNumber: '+212662475717',
      website: 'https://saharastarscamp.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'multi-course-desert-camp-dinner',
            title: 'Multi-Course Desert Camp Dinner',
            items: [
              { id: 'campfire-moroccan-dinner-experience', name: 'Campfire Moroccan Dinner Experience', price: 350, description: 'Harira & mezze starter, slow-roasted lamb mechoui or saffron chicken tagine, baklava, mint tea, and live fireside drumming.' },
              { id: 'vegetarian-desert-feast', name: 'Vegetarian Desert Feast', price: 320, description: 'Warm vegetable soups, seasonal vegetable tagine, couscous, and pastries.' }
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
        tag: 'All-In Package Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Usually bundled into camp stays or pre-booked dinner/transfer packages (~350 MAD+); confirm whether 4x4 transit and drinks are included before booking.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Boutique Camp Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Multi-course hot meals cooked on-site in a dedicated camp restaurant tent, with vegetarian meals prepared on advance request.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Amazigh Fireside Tradition',
        tagColor: 'food',
        tone: 'good',
        description: 'Traditional Moroccan feasts (mechoui, saffron tagine) followed by authentic live Amazigh fireside drumming rather than an over-scripted show.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Remote Stargazing Dunes',
        tagColor: 'safety',
        tone: 'good',
        description: 'Intimate 16-tent luxury camp far from city lights with unmatched Milky Way views; dress warmly for cool desert nights after sunset.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Advance Booking Mandatory',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Zero wait on arrival once booked, but walk-ins are not possible—coordinate 4x4 pickup and arrival details at least 24–72 hours ahead.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-15',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'quiet-mystic', 'sensory-seeker', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'quiet', 'tranquil', 'hidden-gem'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 13,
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'terrace',
        'parking',
        'couple',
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
      name: 'Dar Aytma Restaurant',
      neighborhood: 'Khamlia',
      description: 'A traditional Kasbah restaurant in Khamlia celebrated for preserving ancient clay-pot techniques and pre-Saharan recipes with local dates, nuts, and farm-fresh ingredients.',
      customStory: 'Set inside a serene mud-brick Kasbah in Khamlia, Dar Aytma doubles as a heritage kitchen and cooking studio dedicated to pre-Saharan Amazigh recipes.',
      tip: 'Try their slow-baked chicken with dates and almonds—a rare authentic Saharan specialty prepared with local palm grove produce.',
      badge: 'hidden-gem',
      bestDishes: [
        'Slow-Baked Chicken with Desert Dates',
        'Berber Pizza (Medfouna)',
        'Handmade Harissa Salad'
      ],
      pros: [
        'Rare pre-Saharan dishes using local dates and clay pots',
        'Quiet Kasbah atmosphere with terrace views',
        'On-site parking available'
      ],
      cons: [
        'Cash only and no Wi-Fi',
        'Slightly higher price than basic village snacks',
        'No air conditioning'
      ],
      knowBeforeYouGo: [
        'Call ahead (+212708480413) if you want slow-baked clay-pot specialties or a hands-on Amazigh cooking class.',
        'Cash only in Moroccan dirhams.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Lunch around 13:00 for quiet Kasbah terrace dining',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Ksar Khamlia, Khamlia 52202, Merzouga',
        lat: 31.0295,
        lng: -4.0061
      },
      googleRating: 4.9,
      googleReviewCount: 282,
      tripadvisorRating: 5.0,
      tripadvisorReviewCount: 58,
      theforkRating: 4.9,
      theforkReviewCount: 20,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 282,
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
      seasonalHoursNote: 'Open daily 12:00–22:30; pre-booking recommended for specialty date tagines and cooking workshops.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+Aytma+Restaurant+Merzouga',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212708480413',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: '@dar_aytma_khamlia',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'heritage-pre-saharan-recipes',
            title: 'Heritage Pre-Saharan Recipes',
            items: [
              { id: 'slow-baked-chicken-with-desert-dates', name: 'Slow-Baked Chicken with Desert Dates', price: 130, description: 'Clay-pot roasted chicken glazed with local Tafilalet dates and toasted almonds.' },
              { id: 'amazigh-medfouna', name: 'Amazigh Medfouna', price: 100, description: 'Traditional stuffed Saharan flatbread with hand-ground spices.' },
              { id: 'handmade-harissa-herb-salad', name: 'Handmade Harissa & Herb Salad', price: 40, description: 'Fresh roasted vegetable salad accented with house smoky harissa.' }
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
        tag: 'Specialty Pricing (~130 MAD)',
        tagColor: 'money',
        tone: 'good',
        description: 'Slightly higher than basic Khamlia cafes (~130 MAD/person), reflecting slow-cooked specialty ingredients and Kasbah setting; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Wholesome Farm Produce',
        tagColor: 'water',
        tone: 'good',
        description: 'Focuses on clean, wholesome Berber home cooking using local palm-grove dates, nuts, and thoroughly slow-baked clay-pot dishes.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Heritage Amazigh Kitchen',
        tagColor: 'food',
        tone: 'good',
        description: 'Exceptionally authentic Amazigh & pre-Saharan specialties—also offers hands-on Berber cooking classes alongside its acclaimed Medfouna.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Serene Kasbah Setting',
        tagColor: 'safety',
        tone: 'good',
        description: 'Quiet, soulful traditional Kasbah with terrace dining and parking; note there is no A/C or Wi-Fi.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Family-Like Hospitality',
        tagColor: 'safety',
        tone: 'good',
        description: 'Small family team offering warm personal attention (~10-minute wait, longer for specialty clay-pot orders if not called ahead).',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-16',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'brunch', 'flexible'],
      experienceTypes: ['casual', 'cafes-tea', 'rooftop'],
      foodStyles: ['Moroccan', 'Mediterranean', 'Italian'],
      cuisineTags: ['moroccan-traditional', 'international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'budget', 'nomad', 'first-timer'],
      vibeTags: ['relaxed', 'rooftop', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 6.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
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
      seatingTypes: ['indoor', 'terrace', 'rooftop'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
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
        'rooftop',
        'terrace',
        'wifi',
        'delivery',
        'parking',
        'family',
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
      name: 'Café Restaurant Tenere',
      neighborhood: 'Merzouga Centre',
      description: 'A relaxed desert cafe and pizzeria in central Merzouga featuring an open terrace with views of the palm groves. Serves freshly-pressed juices, pizzas, kebabs, and Italian coffees.',
      customStory: 'Positioned right in central Merzouga (3XWQ+HP6), Tenere bridges the gap between Moroccan cafe culture and casual pizzas or espresso after long dune excursions.',
      tip: 'Great rooftop and terrace seating to relax with cold juice and pizza after camel riding through the dunes.',
      badge: 'local-favorite',
      bestDishes: [
        'Thin-Crust Wood Pizza',
        'Kefta Sandwich with Fries',
        'Fresh Pomegranate Juice'
      ],
      pros: [
        'Central location with rooftop terrace, Wi-Fi, and parking',
        'Mix of quick Western comfort food and Moroccan classics',
        'Local delivery available'
      ],
      cons: [
        'Cash only',
        'No air conditioning indoors'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Good casual stop when you want fresh juice, espresso, or a pizza break from tagines.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Early morning for coffee or late afternoon on the terrace',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Merzouga Centre (3XWQ+HP6), Merzouga 52202',
        lat: 31.0964,
        lng: -4.0108
      },
      googleRating: 4.3,
      googleReviewCount: 185,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 30,
      theforkRating: 4.1,
      theforkReviewCount: 10,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 185,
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
      seasonalHoursNote: 'Open daily 08:00–23:30 with all-day cafe, juice, and pizza service.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Restaurant+Tenere+Merzouga',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212646037818',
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
            id: 'pizzas-sandwiches-fresh-juices',
            title: 'Pizzas, Sandwiches & Fresh Juices',
            items: [
              { id: 'thin-crust-wood-pizza', name: 'Thin-Crust Wood Pizza', price: 60, description: 'Personal-sized margherita, tuna, or minced beef pizza baked crisp.' },
              { id: 'kefta-sandwich-with-fries', name: 'Kefta Sandwich with Fries', price: 35, description: 'Grilled minced beef sandwich with fresh salad and fries.' },
              { id: 'fresh-pomegranate-orange-juice', name: 'Fresh Pomegranate / Orange Juice', price: 20, description: 'Seasonal fresh-pressed Moroccan fruit juice.' }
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
        tag: 'Affordable Cafe Menu',
        tagColor: 'money',
        tone: 'good',
        description: 'Budget-friendly pricing (~65 MAD/person) across pizzas, sandwiches, and juices; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Juices & Hot Pizza',
        tagColor: 'water',
        tone: 'good',
        description: 'Juices are pressed fresh and pizzas/kefta sandwiches are cooked hot to order in a busy central cafe.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Casual Moroccan-Italian Mix',
        tagColor: 'food',
        tone: 'good',
        description: 'More of a laid-back traveler cafe serving pizzas, kebabs, and espresso than a traditional heritage tagine house.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Breezy Palm-View Terrace',
        tagColor: 'safety',
        tone: 'good',
        description: 'Easygoing central hangout with open rooftop terrace, Wi-Fi, and parking, though indoor dining has no A/C.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fast & Flexible Hours',
        tagColor: 'safety',
        tone: 'good',
        description: 'Quick ~5-minute turnaround on coffee, juices, and sandwiches all day from 08:00 until late evening.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-17',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['lunch'],
      experienceTypes: ['traditional', 'hidden-gem', 'street-food'],
      foodStyles: ['Moroccan', 'Berber'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'budget', 'culture', 'adventure'],
      vibeTags: ['authentic', 'bustling', 'hole-in-wall', 'hidden-gem'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 4,
      isHalal: true,
      halalStatus: 'likely-halal-food',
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
      tags: [
        'moroccan',
        'halal',
        'dry',
        'lunch',
        'traditional',
        'street-food',
        'cafe-pastry',
        'tea',
        'medina',
        'budget',
        'price-budget',
        'hidden-gem',
        'hole-in-wall',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: 'wrong-city'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Faran B'Lal",
      neighborhood: 'Centre-Ville',
      description: 'A historic communal mud-brick bakery ("faran") in the ancient trading post of Rissani (birthplace of Medfouna). Visitors stop here during day tours to observe Berber pizzas baked on wood embers.',
      customStory: 'Nestled inside Rissani’s old souk ~35 km north of Merzouga, this wood-fired communal oven bakes daily khobz and traditional stuffed Medfouna for local families.',
      tip: 'Note: Located in Rissani (~35 km from Merzouga) rather than Merzouga itself. Best visited on market days (Sunday, Tuesday, Thursday).',
      badge: 'hidden-gem',
      bestDishes: [
        'Traditional Stuffed Medfouna with Almonds & Eggs',
        'Wood-Fired Khobz',
        'Local Mint Tea'
      ],
      pros: [
        'Authentic wood-fired oven experience in Rissani souk',
        'Very inexpensive local specialty'
      ],
      cons: [
        'Located in Rissani (~35 km outside Merzouga)',
        'Not verified as an active sit-down restaurant listing',
        'Cash only and closes by 15:00'
      ],
      knowBeforeYouGo: [
        'Located in Rissani (~35 km north of Merzouga), so this listing is hidden from Merzouga-city search results.',
        'Agree on price upfront if escorted by a souk guide.'
      ],
      viewType: 'none',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French'],
      bestTimeToVisit: 'Morning on Rissani market days (Tue, Thu, Sun)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rissani Souk Quarter, Rissani 52450 (~35 km north of Merzouga)',
        lat: 31.2817,
        lng: -4.2703
      },
      googleRating: 4.8,
      googleReviewCount: 95,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 30,
      theforkRating: 4.7,
      theforkReviewCount: 10,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 95,
      openTime: '08:00',
      closeTime: '15:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '15:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '15:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '15:00', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '15:00', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '15:00', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '15:00', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '15:00', isClosed: false }
      ],
      seasonalHoursNote: 'Daytime communal bakery operating roughly 08:00–15:00; flagged wrong-city (Rissani).',
      googleMapsUrl: 'https://maps.google.com/?q=Faran+BLal+Rissani',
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
        sections: [
          {
            id: 'communal-wood-oven-bakes',
            title: 'Communal Wood-Oven Bakes',
            items: [
              { id: 'traditional-stuffed-medfouna', name: 'Traditional Stuffed Medfouna', price: 40, description: 'Rissani-style Berber bread stuffed with spiced beef, almonds, and eggs.' },
              { id: 'wood-fired-khobz', name: 'Wood-Fired Khobz', price: 5, description: 'Fresh crusty round Moroccan flatbread baked on live embers.' }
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
        tag: 'Souk Bakery Prices',
        tagColor: 'money',
        tone: 'caution',
        description: 'Traditional communal bakery pricing (~40 MAD/person); agree on the price of stuffed Medfouna before baking if brought by a souk guide; cash only.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'High-Heat Wood Hearth',
        tagColor: 'water',
        tone: 'caution',
        description: 'Bread and stuffed flatbreads are baked directly inside a roaring wood-fired mud oven; strictly rustic communal bakery hygiene.',
        state: 'caution'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Birthplace of Medfouna',
        tagColor: 'food',
        tone: 'good',
        description: 'Deeply traditional Rissani souk oven experience where locals bake daily khobz and stuffed Medfouna on live embers.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Wrong City (Rissani, 35 km)',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Located in bustling Rissani souk (~35 km away, not Merzouga) with minimal rustic seating, no A/C, and no Wi-Fi.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Daytime Market Hours Only',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Walk-in bakery counter open roughly 08:00–15:00 (best on Tue/Thu/Sun souk days); unverified as a named sit-down restaurant.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-18',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'nature-lover'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan', 'Mediterranean', 'Vegetarian/Vegan'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['modern-nomad', 'sensory-seeker', 'first-timer', 'nomad', 'adventure'],
      vibeTags: ['relaxed', 'sunset-view', 'step-free', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 12,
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
        'moroccan',
        'halal',
        'vegetarian',
        'gluten-free',
        'alcohol',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'traditional',
        'juice',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'parking',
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

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Auberge Haven La Chance Restaurant',
      neighborhood: 'Hassilabied',
      description: 'Located inside Haven La Chance at the base of the dunes in Hassilabied, this hotel restaurant offers relaxed poolside dining, Moroccan salads, juicy brochettes, and cold beer facing Erg Chebbi.',
      customStory: 'Sitting right where Hassilabied’s mud walls meet the sand dunes, Haven La Chance offers an easygoing poolside terrace where travelers unwind with cold beer and grilled skewers.',
      tip: 'A licensed desert hotel where you can enjoy an evening beer or wine on the terrace while looking directly up at the sand dunes.',
      badge: 'local-favorite',
      bestDishes: [
        'Grilled Lamb Skewers',
        'Mixed Moroccan Mezze Plate',
        'Fresh Squeezed Orange Juice'
      ],
      pros: [
        'Licensed terrace serving beer and wine facing the dunes',
        'Air conditioning, Wi-Fi, parking, and wheelchair access',
        'Accepts credit cards and opens early at 07:30'
      ],
      cons: [
        'Hotel restaurant atmosphere rather than local street eatery',
        'Mid-range pricing above village snacks'
      ],
      knowBeforeYouGo: [
        'Both credit cards and cash are accepted.',
        'Gluten-free and vegetarian options can be requested with your server.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Lunch around 13:00 or sunset drinks on the terrace',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Ksar Hassilabied, Foot of the Dunes, Hassilabied 52202, Merzouga',
        lat: 31.1339,
        lng: -4.01896
      },
      googleRating: 4.3,
      googleReviewCount: 320,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 110,
      theforkRating: 4.2,
      theforkReviewCount: 25,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 320,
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
      seasonalHoursNote: 'Open daily 07:30–23:00 year-round, including Ramadan lunches.',
      googleMapsUrl: 'https://maps.google.com/?q=Haven+La+Chance+Merzouga',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212535577299',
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
            id: 'grills-mezze-drinks',
            title: 'Grills, Mezze & Drinks',
            items: [
              { id: 'grilled-lamb-skewers', name: 'Grilled Lamb Skewers', price: 115, description: 'Charcoal-grilled spiced lamb brochettes with rice and seasonal vegetables.' },
              { id: 'mixed-moroccan-mezze-plate', name: 'Mixed Moroccan Mezze Plate', price: 75, description: 'Zaalouk, taktouka, spiced carrots, olives, and warm bread.' },
              { id: 'fresh-squeezed-orange-juice', name: 'Fresh Squeezed Orange Juice', price: 25, description: 'Chilled freshly pressed citrus juice.' }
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
        description: 'Clear hotel dining rates (~120 MAD/person); cashless/credit card payments are accepted, though keep some cash for small extras.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Hotel Standards',
        tagColor: 'water',
        tone: 'good',
        description: 'Cleanliness is frequently praised by guests, with gluten-free and vegetarian breakfast/lunch options available alongside grilled meats.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Hotel Moroccan & Mezze',
        tagColor: 'food',
        tone: 'good',
        description: 'Abundant portions of classic Moroccan mezze, grilled lamb skewers, and continental-Moroccan plates tailored for resort guests.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Calm Poolside & Accessible',
        tagColor: 'safety',
        tone: 'good',
        description: 'Peaceful poolside terrace right at the foot of the dunes with A/C, free Wi-Fi, private parking, and wheelchair accessibility.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Attentive All-Day Service',
        tagColor: 'safety',
        tone: 'good',
        description: 'Multilingual, non-intrusive staff serving smoothly from 07:30 to 23:00 with ~10-minute average wait times.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-19',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'seniors', 'business-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'traditional', 'lounge'],
      foodStyles: ['Moroccan', 'Tagine & Couscous', 'French-Moroccan'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'quiet-mystic', 'luxury', 'first-timer', 'culture'],
      vibeTags: ['quiet', 'courtyard', 'tranquil', 'romantic', 'local-favorite'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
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
      hasParking: true,
      nearMedina: false,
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
        'wifi',
        'ac',
        'parking',
        'couple',
        'family',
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

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Ksar Bicha Restaurant',
      neighborhood: 'Takoujt',
      description: 'A traditional dining room and poolside lounge set inside the adobe-walled Ksar Bicha in Takoujt, just outside Merzouga Centre. Offers slow-cooked Saharan tagines, Moroccan salads, and licensed bar drinks in a mud-brick Kasbah lounge.',
      customStory: 'Built in thick sun-baked adobe by the local Oubassidi family just south of Merzouga Centre, Ksar Bicha offers cool, sand-sheltered Kasbah dining with Moroccan wine and pool views.',
      tip: 'Features an outdoor pool and licensed bar/lounge. Ideal for a relaxing dinner with Moroccan wine away from the dust of the dunes.',
      badge: 'local-favorite',
      bestDishes: [
        'Slow-Cooked Beef Tagine with Figs',
        'Chicken Pastilla with Almonds',
        'Spiced Harira'
      ],
      pros: [
        'Licensed bar/lounge serving Moroccan wine in a mud-brick Kasbah',
        'Air-conditioned dining, Wi-Fi, and credit cards accepted',
        'Quiet setting just 850m from Merzouga Centre with parking'
      ],
      cons: [
        'Not wheelchair accessible',
        'Less bustling local street feel than village snacks'
      ],
      knowBeforeYouGo: [
        'Visa and Mastercard are accepted for main dining, though keeping some cash handy for bar or small extras is smart.',
        'Steps and raised Kasbah thresholds make it unsuitable for wheelchair access.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English', 'Spanish', 'German', 'Italian'],
      bestTimeToVisit: 'Lunch around 13:00 or calm evening dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'BP 40, Ksar Merzouga / Takoujt, Merzouga 52202',
        lat: 31.1071,
        lng: -4.01024
      },
      googleRating: 4.4,
      googleReviewCount: 77,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 45,
      theforkRating: 4.3,
      theforkReviewCount: 15,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 77,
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
      seasonalHoursNote: 'Open daily 12:00–22:30 for lunch and dinner service.',
      googleMapsUrl: 'https://maps.google.com/?q=Ksar+Bicha+Merzouga',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212535577113',
      bookingUrl: 'https://www.ksarbicha.com',
      whatsappNumber: '',
      website: 'https://www.ksarbicha.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'kasbah-specialties',
            title: 'Kasbah Specialties',
            items: [
              { id: 'slow-cooked-beef-tagine-with-figs', name: 'Slow-Cooked Beef Tagine with Figs', price: 135, description: 'Tender beef braised with sweet figs, cinnamon, and roasted sesame.' },
              { id: 'chicken-pastilla-with-almonds', name: 'Chicken Pastilla with Almonds', price: 120, description: 'Crisp warqa pastry layered with spiced shredded chicken, toasted almonds, and powdered sugar.' },
              { id: 'spiced-harira', name: 'Spiced Harira', price: 40, description: 'Velvety traditional Moroccan soup with chickpeas, lentils, and coriander.' }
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
        tag: 'Cards & Cash Accepted',
        tagColor: 'money',
        tone: 'good',
        description: 'Reasonably priced for a boutique Kasbah (~140 MAD/person); Visa/Mastercard are supported though some guests note on-site extras may prefer cash.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Spotless Kasbah Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Praised by Tripadvisor guests for spotless cleanliness (“nikel”), with vegetarian, halal, and special-request meals prepared cleanly.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Nomad-Heritage Hospitality',
        tagColor: 'food',
        tone: 'good',
        description: 'Run by the local Oubassidi family, serving refined versions of authentic Saharan tagines, chicken pastilla, and spiced harira.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Adobe Courtyard & A/C',
        tagColor: 'safety',
        tone: 'good',
        description: 'Peaceful adobe-walled lounge and poolside courtyard sheltered from desert wind, with A/C, fast Wi-Fi, and parking (not wheelchair accessible).',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Polished, ~5 Min Wait',
        tagColor: 'safety',
        tone: 'good',
        description: 'Multilingual staff (English, French, Spanish, Italian) and quick ~5-minute table service; easy to book via phone or website.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-merzouga-20',
    city: 'merzouga',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Moroccan', 'Italian', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'budget', 'adventure'],
      vibeTags: ['bustling', 'hole-in-wall', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 3.5,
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
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'street-food',
        'grill',
        'delivery',
        'budget',
        'price-budget',
        'hole-in-wall',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Snack Milano',
      neighborhood: 'Merzouga Centre',
      description: 'A budget-friendly village counter right in Merzouga Centre. Serves quick personal-sized pizzas, toasted paninis, and sweet mint tea to budget backpackers and locals.',
      customStory: 'When most village kitchens lock up by 22:30, Snack Milano’s griddle stays hot until 01:30 for late-returning desert travelers and local night owls.',
      tip: 'Unpretentious and very fast. Great spot for a quick late-night panini or pizza after returning from a desert excursion.',
      badge: 'local',
      bestDishes: [
        'Beef & Cheese Pizza',
        'Merguez Panini',
        'Fresh French Fries'
      ],
      pros: [
        'Lowest prices in central Merzouga',
        'Open late until 01:30 with fast counter service',
        'Delivery available'
      ],
      cons: [
        'Basic snack counter seating with no Wi-Fi or AC',
        'Cash only and no dedicated parking'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'One of the very few options open past midnight in Merzouga Centre.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Late evening after 20:00 for quick post-dune snacks',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Merzouga Centre, Merzouga 52202',
        lat: 31.0972,
        lng: -4.0102
      },
      googleRating: 4.8,
      googleReviewCount: 35,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 15,
      theforkRating: 4.4,
      theforkReviewCount: 5,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 35,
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
      seasonalHoursNote: 'Open daily 11:00–01:30; stays open late for post-Ramadan and late-night snacks.',
      googleMapsUrl: 'https://maps.google.com/?q=Snack+Milano+Merzouga',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212703598766',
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
            id: 'paninis-personal-pizzas-sides',
            title: 'Paninis, Personal Pizzas & Sides',
            items: [
              { id: 'beef-cheese-pizza', name: 'Beef & Cheese Pizza', price: 35, description: 'Personal-sized thin crust topped with spiced minced beef and mozzarella.' },
              { id: 'merguez-panini', name: 'Merguez Panini', price: 25, description: 'Pressed crusty baguette stuffed with grilled merguez sausage and fries.' },
              { id: 'fresh-french-fries', name: 'Fresh French Fries', price: 12, description: 'Crispy golden fries with Moroccan harissa or ketchup.' }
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
        tag: 'Lowest Village Prices',
        tagColor: 'money',
        tone: 'good',
        description: 'Backpackers’ favorite budget stop (~35 MAD/person) with simple, transparent counter prices for paninis and personal pizzas; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Hot Pressed Sandwiches',
        tagColor: 'water',
        tone: 'good',
        description: 'Paninis, merguez, fries, and pizzas are pressed or baked hot to order; straightforward street-snack kitchen standards.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Moroccan Fast-Food Counter',
        tagColor: 'food',
        tone: 'good',
        description: 'Authentic everyday Moroccan-style snack bar (paninis, pizzas, fries) rather than traditional tagine or Berber cuisine.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'No-Frills Central Counter',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Compact, lively indoor counter right in Merzouga Centre; no A/C, no Wi-Fi, and no dedicated parking.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fast & Open Until 01:30',
        tagColor: 'safety',
        tone: 'good',
        description: 'Walk-in friendly with ~5-minute turnaround and one of the latest closing times in town (01:30) after desert excursions.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  }
];
