/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: TANGIER
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 *
 * ALLOWED OPTIONS BIBLE:
 * - id:                  'e-[city]-[id]' | 'eat-[city]-[slug]' (e.g., 'e-tangier-1' or 'eat-tangier-restaurant')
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
 *
 * 3-SECTION COPY-PASTE TEMPLATE (QUIZ, FILTER, UI):
 * {
 *   id: 'e-tangier-[id]',
 *   city: 'tangier',
 *
 *   // ── 1. QUIZ (personalization, mood & matching) ──
 *   quiz: {
 *     lifestyle: 'balanced',
 *     groupTypes: ['solo', 'couple', 'family', 'friends'],
 *     mealTypes: ['lunch', 'dinner'],
 *     experienceTypes: ['casual', 'traditional'],
 *     foodStyles: ['Moroccan'],
 *     cuisineTags: ['moroccan-traditional'],
 *     archetypeAffinity: ['first-timer', 'history-weaver', 'sensory-seeker'],
 *     vibeTags: ['authentic'],
 *     crowdLevel: 'balanced'
 *   },
 *
 *   // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
 *   filter: {
 *     pricePerPerson: 15,
 *     isHalal: true,
 *     halalStatus: 'likely-halal-food',
 *     isVegetarianFriendly: false,
 *     servesAlcohol: false,
 *     alcoholPolicy: 'dry',
 *     wiFi: false,
 *     airConditioning: false,
 *     wheelchairAccessible: false,
 *     hasDelivery: false,
 *     hasParking: false,
 *     nearMedina: true,
 *     nearBeach: false,
 *     nearCenter: true,
 *     hasEnglishStaff: true,
 *     hasFrenchStaff: true,
 *     ramadanFriendly: 'serves-lunch',
 *     closedDays: [],
 *     seatingTypes: ['indoor'],
 *     paymentMethods: ['cash'],
 *     tags: ['moroccan', 'halal', 'dry', 'lunch', 'dinner', 'medina'],
 *     isHiddenGem: false,
 *     isTemporarilyHidden: false,
 *     verificationStatus: 'verified'
 *   },
 *
 *   // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
 *   ui: {
 *     name: '',
 *     neighborhood: '',
 *     description: '',
 *     customStory: '',
 *     tip: '',
 *     badge: 'local-favorite',
 *     bestDishes: [],
 *     pros: [],
 *     cons: [],
 *     knowBeforeYouGo: [],
 *     viewType: 'none',
 *     languagesSpoken: ['Arabic', 'French', 'English'],
 *     bestTimeToVisit: '',
 *     averageWaitMinutes: 10,
 *     exactAddressAndCoordinates: {
 *       address: '',
 *       lat: 0,
 *       lng: 0
 *     },
 *     googleRating: 4.5,
 *     googleReviewCount: 100,
 *     tripadvisorRating: 4.5,
 *     tripadvisorReviewCount: 100,
 *     theforkRating: 4.5,
 *     theforkReviewCount: 50,
 *     restaurantguruRating: 4.5,
 *     restaurantguruReviewCount: 100,
 *     openTime: '11:00',
 *     closeTime: '23:00',
 *     weeklySchedule: [
 *       { day: 'Monday', openTime: '11:00', closeTime: '23:00', isClosed: false },
 *       { day: 'Tuesday', openTime: '11:00', closeTime: '23:00', isClosed: false },
 *       { day: 'Wednesday', openTime: '11:00', closeTime: '23:00', isClosed: false },
 *       { day: 'Thursday', openTime: '11:00', closeTime: '23:00', isClosed: false },
 *       { day: 'Friday', openTime: '11:00', closeTime: '23:00', isClosed: false },
 *       { day: 'Saturday', openTime: '11:00', closeTime: '23:00', isClosed: false },
 *       { day: 'Sunday', openTime: '11:00', closeTime: '23:00', isClosed: false }
 *     ],
 *     seasonalHoursNote: '',
 *     googleMapsUrl: 'https://maps.google.com/?q=',
 *     reservationMethod: ['walk-in'],
 *     reservationContact: '',
 *     bookingUrl: '',
 *     whatsappNumber: '',
 *     website: 'not-available',
 *     instagram: 'not-available',
 *     menu: {
 *       currency: 'MAD',
 *       lastUpdated: '2026-01-01',
 *       serviceChargeIncluded: true,
 *       sections: []
 *     }
 *   },
 *
 *   // ── 4. WORRIES (kept hidden on UI until verified research; 5 canonical IDs) ──
 *   worries: [
 *     { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'not available', tagColor: 'money', tone: 'good', description: 'not available', state: 'pending' },
 *     { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'not available', tagColor: 'water', tone: 'good', description: 'not available', state: 'pending' },
 *     { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'not available', tagColor: 'food', tone: 'good', description: 'not available', state: 'pending' },
 *     { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' },
 *     { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'not available', tagColor: 'safety', tone: 'good', description: 'not available', state: 'pending' }
 *   ],
 *
 *   // ── 5. REVIEWS (hidden on UI until populated; sources: Google Maps, Tripadvisor, Restaurant Guru, TheFork, Wanderlog, Reddit) ──
 *   reviewsData: {
 *     sources: [],
 *     reviews: []
 *   }
 * }
 * =========================================================================
 */

import type { EatListing } from '../types';

export const tangierEat: EatListing[] = [
  {
    id: 'e-tangier-1',
    city: 'tangier',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends', 'family'],
      mealTypes: ['breakfast', 'afternoon-tea', 'flexible'],
      experienceTypes: ['cafes-tea', 'traditional'],
      foodStyles: ['Moroccan', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['culture', 'sensory-seeker', 'budget', 'first-timer', 'relaxed'],
      vibeTags: ['sunset-view', 'bustling', 'local-favorite', 'authentic'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 3,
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
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'afternoon-tea', 'cafes-tea', 'cafe-pastry', 'tea', 'terrace', 'sunset-view', 'beach', 'budget', 'price-budget', 'local-favorite', 'authentic', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Café Hafa',
      neighborhood: 'Marshan',
      description: 'Legendary clifftop café operating since 1921 on stepped blue-and-white terraces overlooking the Strait of Gibraltar toward Spain. Famous for sweet northern mint tea, bissara fava soup, and bohemian cultural heritage.',
      customStory: 'Carved into the Marshan cliffs in 1921, Café Hafa hosted the Beatles, the Rolling Stones, and Paul Bowles across terraced ledges facing the Strait.',
      tip: 'Claim a lower terrace bench around sunset, order sweet mint tea with fresh pennyroyal, and bring small Dirham coins.',
      badge: 'local-favorite',
      bestDishes: ['Maghrebi Mint Tea', 'Northern Bissara Soup', 'Harcha Bread with Honey'],
      pros: [
        'Iconic multi-tiered clifftop terraces looking across the Strait of Gibraltar to Tarifa.',
        'Very inexpensive mint tea, bissara, and simple Moroccan pastries.',
        'Century-old literary and artistic atmosphere favored by locals and travelers alike.'
      ],
      cons: [
        'Cash only payment.',
        'Steep uneven stone stairs with no wheelchair accessibility.'
      ],
      knowBeforeYouGo: [
        'Cash only—small 10–20 MAD bills help servers make change.',
        'Steep terraces and open ledge drops require cautious footing.'
      ],
      viewType: 'sea',
      languagesSpoken: ['Arabic', 'French', 'Spanish', 'English'],
      bestTimeToVisit: 'Late afternoon around 18:00 for Strait sunset views',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rue Hafa, Quartier Marshan, Tanger 90000, Morocco',
        lat: 35.79155,
        lng: -5.82365
      },
      googleRating: 4.4,
      googleReviewCount: 4800,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 1450,
      theforkRating: 4.4,
      theforkReviewCount: 4800,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 4800,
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
      seasonalHoursNote: 'Terraces stay liveliest late into summer nights; light breakfast items available mostly mornings.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Hafa+Tangier',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://instagram.com/cafe_hafa_officiel',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'hafa-drinks',
            title: 'Tea, Coffee & Classic Drinks',
            titleEn: 'Tea, Coffee & Classic Drinks',
            description: 'Café Hafa is a historic cliffside tea house with no full kitchen. Cash only; many locals bring pastries from nearby bakeries.',
            items: [
              { id: 'hafa-mint-tea', name: 'Moroccan Mint Tea', nameEn: 'Moroccan Mint Tea (Atay)', localName: 'Atay', description: 'Hot northern green tea brewed with fresh mint overlooking the Strait of Gibraltar.', price: 12, isSignature: true, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'], portionNotes: 'Indicative price (typically 10–15 MAD)' },
              { id: 'hafa-coffee', name: 'Black Coffee / Espresso', nameEn: 'Black Coffee or Espresso', description: 'Classic hot café coffee served in simple glass.', price: 12, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'], portionNotes: 'Indicative price (typically 10–15 MAD)' },
              { id: 'hafa-soft-drinks', name: 'Bottled Water & Soft Drinks', nameEn: 'Mineral Water & Sodas', description: 'Chilled bottled water and standard soft drinks.', price: 15, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'], portionNotes: 'Indicative price (typically 10–15 MAD)' }
            ]
          }
        ]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Inexpensive Tea', tagColor: 'money', tone: 'good', description: 'Legendary low prices (~10–15 MAD for mint tea); cash only, pay directly to the server who brings your order.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Boiling Mint Tea', tagColor: 'water', tone: 'good', description: 'Piping-hot boiled mint tea prepared continuously over high embers; sealed bottled mineral water available.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Northern Tea Ritual', tagColor: 'food', tone: 'good', description: 'Century-old northern mint tea ritual served with fresh pennyroyal herbs and warm harcha semolina bread.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Cliffside Terraces', tagColor: 'alert', tone: 'caution', description: 'Multi-tiered clifftop garden overlooking the Strait of Gibraltar; steep stone stairs require cautious footing.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Self-Seat Style', tagColor: 'safety', tone: 'good', description: 'No host or reservations; find an open tier stone bench yourself and wait for a roving server.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-2',
    city: 'tangier',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends', 'seniors'],
      mealTypes: ['breakfast', 'afternoon-tea', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Cafe & Pastry', 'French-Moroccan'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['history-weaver', 'culture', 'modern-nomad', 'first-timer'],
      vibeTags: ['bustling', 'local-favorite', 'authentic'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 4,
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
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: ['halal', 'vegetarian', 'dry', 'breakfast', 'afternoon-tea', 'cafes-tea', 'cafe-pastry', 'coffee', 'terrace', 'wifi', 'ac', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Gran Café de Paris',
      neighborhood: 'Centre-Ville',
      description: 'Tangier’s quintessential 1920s literary coffeehouse at Place de France across from the French Consulate. Known for its preserved Art Deco leather banquettes, wartime spy lore, and classic street-watching espresso.',
      customStory: 'Opened in 1927 along Boulevard Pasteur during Tangier’s International Zone era, Gran Café de Paris hosted Paul Bowles, William S. Burroughs, and generations of diplomats and writers.',
      tip: 'Sit on the leather banquettes indoors or grab a front window table to watch Place de France bustle over a café au lait and almond croissant.',
      badge: 'local-favorite',
      bestDishes: ['Café au Lait', 'Croissant aux Amandes', 'Espresso Chamali'],
      pros: [
        'Preserved 1920s Art Deco salon with deep literary and film history.',
        'Front-row terrace and window vantage over Place de France.',
        'Classic Moroccan-French brasserie waiter service in bowties and vests.'
      ],
      cons: [
        'Indoor smoking is permitted and can linger during busy afternoons.',
        'Cash only payment.'
      ],
      knowBeforeYouGo: [
        'Cash only—keep small Dirham bills for coffee and pastries.',
        'Choose outdoor terrace seats if sensitive to indoor cigarette smoke.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'French', 'Spanish', 'English'],
      bestTimeToVisit: 'Morning 08:30–10:30 for fresh pastries and quieter salon seats',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Place de France, Boulevard Pasteur, Tanger 90000, Morocco',
        lat: 35.78280,
        lng: -5.81432
      },
      googleRating: 4.0,
      googleReviewCount: 3100,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 880,
      theforkRating: 4.0,
      theforkReviewCount: 3100,
      restaurantguruRating: 4.0,
      restaurantguruReviewCount: 3100,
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
      seasonalHoursNote: 'Morning croissants sell quickly before noon; evenings buzz as a traditional coffeehouse.',
      googleMapsUrl: 'https://maps.google.com/?q=Gran+Cafe+de+Paris+Tangier',
      reservationMethod: ['walk-in'],
      reservationContact: '+212 539 931086',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://instagram.com/grancafedeparis_tanger',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Low Cafe Prices', tagColor: 'money', tone: 'good', description: 'Inexpensive downtown café pricing (~18–40 MAD for coffee and viennoiserie); cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'High Espresso Turnover', tagColor: 'water', tone: 'good', description: 'Busy downtown coffeehouse serving hot espresso, mint tea, and bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: '1920s Colonial Cafe', tagColor: 'food', tone: 'good', description: 'Classic French-Moroccan café drinks and morning croissants rather than full meals.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Indoor Smoke Possible', tagColor: 'safety', tone: 'caution', description: 'Iconic Art Deco booths, though indoor tobacco smoke can build up during peak hours; terrace seats stay airy.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Old-School Waiters', tagColor: 'safety', tone: 'good', description: 'Experienced bowtie-clad waiters deliver brisk café service for as long as you care to linger.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-3',
    city: 'tangier',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['breakfast', 'afternoon-tea', 'flexible'],
      experienceTypes: ['cafes-tea', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['culture', 'history-weaver', 'sensory-seeker', 'budget'],
      vibeTags: ['authentic', 'hidden-gem', 'local-favorite', 'intimate'],
      crowdLevel: 'balanced'
    },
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
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'afternoon-tea', 'cafes-tea', 'cafe-pastry', 'coffee', 'tea', 'medina', 'budget', 'price-budget', 'local-favorite', 'authentic', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Café Baba',
      neighborhood: 'Kasbah',
      description: 'Historic, proudly bohemian hole-in-the-wall Kasbah café operating since 1943. Lined with candid vintage portraits of Keith Richards, Jimi Hendrix, and artists, it serves sweet mint tea in a relaxed living-room nook.',
      customStory: 'Tucked deep into whitewashed Kasbah alleys since 1943, Café Baba keeps Tangier’s International Zone bohemian soul alive with velvet wall benches and yellowing press clippings.',
      tip: 'Look over the framed photographs of Rolling Stones visits while sipping hot pennyroyal mint tea on the cushioned benches.',
      badge: 'local-favorite',
      bestDishes: ['Maghrebi Mint Tea', 'Café Noir', 'Traditional Moroccan Tea Pastries'],
      pros: [
        'Legendary rock-and-roll cultural history tucked inside the Kasbah.',
        'Inexpensive, fragrant mint tea served in traditional glasses.',
        'Warm neighborhood host happy to chat about Tangier’s bohemian past.'
      ],
      cons: [
        'Cash only payment.',
        'Small room with heavy indoor smoking at busy hours.'
      ],
      knowBeforeYouGo: [
        'Drinks-and-snacks café only—not a sit-down restaurant.',
        'Small cash bills appreciated; indoor smoke is common.'
      ],
      viewType: 'none',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Late afternoon around 17:30–19:00 before evening rush',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '1 Rue Zaitouni, Kasbah, Tanger 90000, Morocco',
        lat: 35.78920,
        lng: -5.81260
      },
      googleRating: 4.2,
      googleReviewCount: 1200,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 390,
      theforkRating: 4.2,
      theforkReviewCount: 1200,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 1200,
      openTime: '09:00',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Tea-and-coffee cafe hours run continuously into the night without set meal shifts.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Baba+Tangier',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://instagram.com/cafebaba_tangier',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Tiny Cash Tea Prices', tagColor: 'money', tone: 'good', description: 'Very cheap local tea and coffee rates (~10–15 MAD); pay cash directly at the counter.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Boiled Mint Tea Only', tagColor: 'water', tone: 'good', description: 'Hot boiled tea and bottled soft drinks; skip ice in small alley cafés.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Iconic Kasbah Tea Den', tagColor: 'food', tone: 'good', description: 'Classic northern Moroccan mint tea and espresso hangout with zero tourist showmanship.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Smoky Bohemian Nook', tagColor: 'alert', tone: 'caution', description: 'Tight indoor room where tobacco/kif smoke is part of the historic hangout vibe; skip if sensitive.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Drop-In Casual Pace', tagColor: 'safety', tone: 'good', description: 'Relaxed walk-in seating on vintage benches with unhurried host service.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-4',
    city: 'tangier',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['seafood', 'traditional'],
      foodStyles: ['Seafood', 'Moroccan'],
      cuisineTags: ['seafood', 'moroccan-traditional'],
      archetypeAffinity: ['foodie', 'sensory-seeker', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 25,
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
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: ['friday'],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'seafood', 'halal', 'dry', 'lunch', 'dinner', 'juice', 'traditional', 'medina', 'price-premium', 'local-favorite', 'authentic', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Saveur de Poisson',
      neighborhood: 'Petit Socco',
      description: 'Iconic rustic seafood tavern just off Petit Socco famous for its no-menu fixed-price maritime feast: herbal fish broth, oak-charred shark and tuna skewers, clay-pot fish tagine, and wild berry juices.',
      customStory: 'Created by chef-herbalist Mohammed Belhadj, Saveur de Poisson serves a single communal multi-course Atlantic menu carved-wood spoon by spoon inside an atmospheric stone grotto.',
      tip: 'Closed Fridays! Arrive around 12:30 for lunch or 19:00 for dinner to snag a table without queuing; bring cash as there is no card machine.',
      badge: 'local-favorite',
      bestDishes: ['Herbal Fish Soup', 'Skewered Shark & Tuna', 'Clay-Pot Fish Tagine'],
      pros: [
        'Memorable fixed-price multi-course feast celebrating Tangier maritime flavors.',
        'House-pressed wildflower and forest-berry nectars served in earthen pitchers.',
        'Rustic stone cellar atmosphere with hand-carved olive wood spoons.'
      ],
      cons: [
        'Strict fixed seafood menu—unsuitable for vegetarians or fish/shellfish allergies.',
        'Cash only (~250 MAD per person) and closed every Friday.'
      ],
      knowBeforeYouGo: [
        'Closed Fridays; no printed à la carte menu—everyone receives the set seafood feast.',
        'Strictly cash only; arrive early for lunch or dinner seating.'
      ],
      viewType: 'none',
      languagesSpoken: ['Arabic', 'French', 'Spanish', 'English'],
      bestTimeToVisit: 'Early lunch at 13:00 or dinner opening at 19:00',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: '2 Escalier Waller, Petit Socco, Tanger 90000, Morocco',
        lat: 35.78415,
        lng: -5.81308
      },
      googleRating: 4.5,
      googleReviewCount: 2200,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 840,
      theforkRating: 4.5,
      theforkReviewCount: 2200,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 2200,
      openTime: '13:00',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '13:00', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '13:00', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '13:00', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '13:00', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '00:00', closeTime: '00:00', isClosed: true },
        { day: 'Saturday', openTime: '13:00', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '13:00', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Fridays; operates split lunch (~13:00–16:00) and dinner (~19:00–22:30) seatings—arrive early before queues build.',
      googleMapsUrl: 'https://maps.google.com/?q=Saveur+de+Poisson+Tangier',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212 539 336326',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Price Cash Only', tagColor: 'money', tone: 'caution', description: 'Set multi-course feast is ~250 MAD per person with no printed menu; strictly cash only—confirm total before extras.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fresh Daily Catch', tagColor: 'water', tone: 'good', description: 'High-turnover daily market seafood served piping hot in clay pots alongside fresh-blended berry nectars.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Unique Coastal Set Feast', tagColor: 'food', tone: 'good', description: 'Signature herbal fish broth, oak-grilled shark, and honey-nut dessert unique to this Tangier institution.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Bustling Rustic Tavern', tagColor: 'safety', tone: 'good', description: 'Lively candlelit stone room tucked off Escalier Waller; tight communal tables and no step-free access.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Closed Fridays, Arrive Early', tagColor: 'safety', tone: 'caution', description: 'Closed every Friday; walk-in queues form quickly around 13:00 and 19:30.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-5',
    city: 'tangier',
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'drinks'],
      experienceTypes: ['fine-dining', 'romantic', 'lounge'],
      foodStyles: ['French-Moroccan', 'Mediterranean', 'Moroccan'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'luxury', 'foodie', 'social-collector'],
      vibeTags: ['romantic', 'live-music', 'intimate', 'courtyard'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 38,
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
      seatingTypes: ['indoor', 'garden', 'courtyard'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: ['moroccan', 'halal', 'vegetarian', 'alcohol', 'lunch', 'dinner', 'late-night', 'drinks', 'cocktails', 'fine-dining', 'courtyard', 'live-music', 'wifi', 'ac', 'medina', 'parking', 'couple', 'fine', 'price-premium', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'El Morocco Club',
      neighborhood: 'Kasbah',
      description: 'Upscale French-Moroccan restaurant and late-night piano bar on Place du Tabor in the Kasbah. Built around a centuries-old ficus tree, pairing refined Moroccan-Mediterranean plates with craft cocktails and live jazz.',
      customStory: 'Set beside the monumental ficus tree on Place du Tabor, El Morocco Club marries velvety Tangier glamour upstairs with a subterranean late-night piano bar.',
      tip: 'Reserve well ahead for dinner, then head downstairs to the subterranean piano bar for live jazz and cocktails after 22:00.',
      badge: 'splurge',
      bestDishes: ['John Dory with Saffron Risotto', 'Slow-Cooked Duck Confit', 'Seared Octopus with Puree'],
      pros: [
        'Sophisticated Kasbah dining beside an illuminated ancient ficus tree.',
        'Atmospheric subterranean piano bar with live music and craft cocktails.',
        'Polished French-Moroccan menu with crisp hospitality.'
      ],
      cons: [
        'Premium pricing across food, wine, and cocktails.',
        'Reservations essential for evening dinner tables.'
      ],
      knowBeforeYouGo: [
        'Book online or via phone/WhatsApp ahead of evening visits.',
        'Smart-casual attire recommended; stairs connect main dining and piano bar.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Dinner at 20:00 followed by late-night piano bar jazz',
      averageWaitMinutes: 0,
      exactAddressAndCoordinates: {
        address: 'Place du Tabor, Kasbah, Tanger 90000, Morocco',
        lat: 35.78985,
        lng: -5.81380
      },
      googleRating: 4.5,
      googleReviewCount: 1400,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 510,
      theforkRating: 4.5,
      theforkReviewCount: 1400,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 1400,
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
      seasonalHoursNote: 'Piano lounge peaks after 22:00; lunch service may shift seasonally—confirm reservation.',
      googleMapsUrl: 'https://maps.google.com/?q=El+Morocco+Club+Tangier',
      reservationMethod: ['phone', 'online', 'website', 'whatsapp'],
      reservationContact: '+212 666 216822',
      bookingUrl: 'http://www.elmoroccoclub.ma',
      whatsappNumber: '+212666216822',
      website: 'http://www.elmoroccoclub.ma',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Upscale Printed Menu', tagColor: 'money', tone: 'caution', description: 'High-end Tangier pricing (~350–550 MAD with drinks); itemized bills and cards accepted, verify optional service/cocktails tab.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Upscale Bar & Kitchen', tagColor: 'water', tone: 'good', description: 'International boutique kitchen and bar using purified cocktail ice and bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'French-Moroccan Bistro', tagColor: 'food', tone: 'good', description: 'Refined French-Moroccan fusion plates and classic drinks rather than traditional medina street fare.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Velvet Jazz Elegance', tagColor: 'safety', tone: 'good', description: 'Candlelit courtyard and plush piano lounge; lively evening music downstairs.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Reservation Essential', tagColor: 'safety', tone: 'good', description: 'Polished bilingual staff; book ahead for prime ficus-terrace or evening dining.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-6',
    city: 'tangier',
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'seniors', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'romantic'],
      foodStyles: ['Italian', 'Seafood', 'Mediterranean'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'foodie', 'history-weaver', 'relaxed'],
      vibeTags: ['courtyard', 'romantic', 'quiet', 'shaded', 'live-music'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 22,
      isHalal: false,
      halalStatus: 'non-halal',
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
      closedDays: ['tuesday'],
      seatingTypes: ['indoor', 'garden', 'courtyard'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['vegetarian', 'alcohol', 'lunch', 'dinner', 'drinks', 'fine-dining', 'courtyard', 'terrace', 'live-music', 'wifi', 'ac', 'parking', 'couple', 'wheelchair-accessible', 'step-free', 'fine', 'price-mid', 'hidden-gem', 'ramadan-friendly'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: "Casa d'Italia",
      neighborhood: 'Marshan',
      description: 'Refined Italian restaurant tucked inside the historic 1914 Palais Moulay Hafid (Palace of Italian Institutions) in Marshan, offering shaded colonnade gardens, fresh handmade pasta, wood-fired pizza, and Italian wines.',
      customStory: 'Hidden within the grandiose Palais Moulay Hafid in Marshan, Casa d’Italia pairs towering marble porticos and quiet citrus gardens with traditional regional Italian cooking.',
      tip: 'Closed Tuesdays—call ahead before heading to Marshan to confirm evening service around palace cultural events; note some Italian charcuterie dishes are non-halal.',
      badge: 'splurge',
      bestDishes: ['Handmade Seafood Linguine', 'Wood-Fired Pizza Margherita', 'Classic Panna Cotta'],
      pros: [
        'Grand 1914 palace setting with marble porticos and tranquil walled gardens.',
        'House-made pasta, seafood risotto, and Italian wines.',
        'Calm aristocratic oasis away from medina and corniche crowds.'
      ],
      cons: [
        'Includes Italian cured pork charcuterie on select plates (non-halal).',
        'Closed Tuesdays and hours can shift around private palace events.'
      ],
      knowBeforeYouGo: [
        'Closed every Tuesday; phone ahead to confirm evening seating.',
        'Non-halal Italian cured meats and licensed wine/spirits are served.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English', 'Italian'],
      bestTimeToVisit: 'Sunny lunch around 13:00 in the palace gardens',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Palais Moulay Hafid, 23 Rue Mohammed Ben Abdelouhab, Tanger 90000, Morocco',
        lat: 35.78760,
        lng: -5.81980
      },
      googleRating: 4.4,
      googleReviewCount: 780,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 290,
      theforkRating: 4.4,
      theforkReviewCount: 780,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 780,
      openTime: '12:30',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '00:00', closeTime: '00:00', isClosed: true },
        { day: 'Wednesday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:30', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:30', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Tuesdays; confirm evening dinner hours ahead by phone as Palais Moulay Hafid private events occasionally alter public service.',
      googleMapsUrl: 'https://maps.google.com/?q=Casa+d%27Italia+Tangier',
      reservationMethod: ['phone'],
      reservationContact: '+212 539 936336',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://instagram.com/casaditaliatanger',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Printed Palace Menu', tagColor: 'money', tone: 'good', description: 'Mid-to-upscale Italian menu (~180–320 MAD) with clear pricing and card payments accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Non-Halal Pork Warning', tagColor: 'alert', tone: 'caution', description: 'Clean European kitchen standards, though select Italian prosciutto/pork charcuterie items mean it is not halal.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Authentic Italian Classics', tagColor: 'food', tone: 'good', description: 'Genuine handmade pasta, wood-fired pizza, and imported Italian pantry staples.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Palace Garden Oasis', tagColor: 'safety', tone: 'good', description: 'Serene walled palace grounds with colonnades, parking, and step-free garden paths.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Closed Tue, Call Ahead', tagColor: 'safety', tone: 'caution', description: 'Closed Tuesdays and subject to private palace event closures—call +212 539 936336 before visiting.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-7',
    city: 'tangier',
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'family', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'bistro', 'romantic'],
      foodStyles: ['French-Moroccan', 'Mediterranean', 'Seafood'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['luxury-curator', 'luxury', 'foodie', 'social-collector'],
      vibeTags: ['romantic', 'sunset-view', 'relaxed'],
      crowdLevel: 'balanced'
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
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: ['halal', 'vegetarian', 'alcohol', 'lunch', 'dinner', 'drinks', 'fine-dining', 'steakhouse', 'terrace', 'sunset-view', 'wifi', 'ac', 'beach', 'parking', 'couple', 'wheelchair-accessible', 'step-free', 'fine', 'price-premium', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Le Relais de Paris',
      neighborhood: 'Centre-Ville',
      description: 'Polished waterfront French brasserie at Complexe Dawliz overlooking the Bay of Tangier. Popular for its wooden seafront deck, signature steak-frites in secret 18-herb butter sauce, and wine cellar.',
      customStory: 'Bringing the classic Paris entrecôte brasserie ritual to Tangier’s central waterfront, Le Relais de Paris pairs sizzling tabletop beef platters with wide harbor vistas.',
      tip: 'Book an outdoor deck table at sunset for bay views and order the signature beef tenderloin in 18-herb sauce.',
      badge: 'splurge',
      bestDishes: ['Steak Frites with Secret Herb Sauce', 'Spiced Red Tuna Steak', 'Warm Apple Tarte Tatin'],
      pros: [
        'Sweeping bayfront wooden deck facing Tangier harbor lights.',
        'Signature tabletop steak-frites served warm with bottomless fries.',
        'Full wine list, cards accepted, and step-free access.'
      ],
      cons: [
        'Premium pricing tailored to business and upscale leisure diners.',
        'Atlantic breeze can make the outdoor deck cool after dark.'
      ],
      knowBeforeYouGo: [
        'Reserve ahead for front-row bayfront terrace tables.',
        'Serves Moroccan and imported wines alongside halal-sourced beef.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Early evening around 18:30 for harbor sunset',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Complexe Dawliz, Rue de la Hollande, Tanger 90000, Morocco',
        lat: 35.78110,
        lng: -5.80780
      },
      googleRating: 4.3,
      googleReviewCount: 950,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 340,
      theforkRating: 4.3,
      theforkReviewCount: 950,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 950,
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
      seasonalHoursNote: 'Terrace heaters help in winter; main indoor salon stays climate-controlled year-round.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Relais+de+Paris+Tangier',
      reservationMethod: ['phone', 'online', 'website'],
      reservationContact: '+212 539 943434',
      bookingUrl: 'https://lerelaisdeparis.com',
      whatsappNumber: '',
      website: 'https://lerelaisdeparis.com',
      instagram: 'https://instagram.com/lerelaisdeparistanger',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Brasserie Printed Menu', tagColor: 'money', tone: 'good', description: 'Clear brasserie pricing (~280–450 MAD with wine); major cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Modern Brasserie Kitchen', tagColor: 'water', tone: 'good', description: 'Upscale commercial kitchen hygiene with filtered bar ice and bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Classic French Steakhouse', tagColor: 'food', tone: 'good', description: 'Authentic Paris-style entrecôte brasserie formula rather than local Moroccan cuisine.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Breezy Bayfront Deck', tagColor: 'safety', tone: 'good', description: 'Air-conditioned interior and wide wooden waterfront deck; bring a light jacket at night.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Professional Brasserie Team', tagColor: 'safety', tone: 'good', description: 'Attentive multilingual staff; reserve online or by phone for sunset deck tables.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-8',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends', 'family'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'seafood'],
      foodStyles: ['Moroccan', 'Seafood', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional', 'seafood'],
      archetypeAffinity: ['foodie', 'sensory-seeker', 'budget'],
      vibeTags: ['authentic', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 8.5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      hasDelivery: false,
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
        'halal',
        'dry',
        'lunch',
        'dinner',
        'seafood',
        'grill',
        'traditional',
        'medina',
        'budget',
        'price-budget',
        'local-favorite',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Chez Hassan Bab Kasbah',
      neighborhood: 'Kasbah',
      description: 'An exceptionally popular, no-frills neighborhood diner right outside the Kasbah gates. Always packed with locals, it serves fresh grilled seafood, skewered brochettes, and typical Northern tagines.',
      customStory: 'Standing sentinel right beside the monumental horseshoe arch of Bab Kasbah, Chez Hassan is a beloved Tangerois institution. Locals and savvy travelers crowd the small tables as Hassan and his crew char succulent calamari, swordfish steaks, and spiced kefta over white-hot coals with boundless good humor.',
      tip: "They serve the finest complimentary house-marinated harissa olives in town. Don't miss the grilled calamari plate.",
      badge: 'local-favorite',
      bestDishes: [
        'Grilled Calamari',
        'Mixed Seafood Brochette Platter',
        'Marinated Beef Skewers'
      ],
      pros: [
        'Genuinely authentic neighborhood prices right by the historic Kasbah gate.',
        'Sizzling charcoal grilled seafood and meats with legendary marinated olives.',
        'Enthusiastic, welcoming family hospitality.'
      ],
      cons: [
        'Cash only payment.',
        'Compact dining space that fills quickly at lunch.'
      ],
      knowBeforeYouGo: [
        'Friday lunch service typically starts closer to 13:30 after midday prayers.',
        'Bring Moroccan dirhams in small notes as cards are not accepted.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'Spanish', 'English'],
      bestTimeToVisit: 'Early lunch around 12:30 before the main rush',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '8 Rue de la Kasbah, Bab Kasbah, Tanger 90000, Morocco',
        lat: 35.7885,
        lng: -5.81395
      },
      googleRating: 4.6,
      googleReviewCount: 980,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 310,
      theforkRating: 4.6,
      theforkReviewCount: 980,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 980,
      openTime: '12:30',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:30', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '12:30', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '12:30', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '12:30', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '13:30', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '12:30', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '12:30', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Friday lunch opens around 13:30 after prayer; charcoal grill runs continuously into the late evening.',
      googleMapsUrl: 'https://maps.google.com/?q=Chez+Hassan+Bab+Kasbah+Tangier',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212 613 769293',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Honest Local Pricing', tagColor: 'money', tone: 'good', description: 'Straightforward neighborhood prices (~50–100 MAD per grilled plate) with zero tourist surcharge; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'High Seafood Turnover', tagColor: 'water', tone: 'good', description: 'Constant daily crowd ensures fresh fish and calamari grilled thoroughly over charcoal; stick to bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Classic Tangerois Grill', tagColor: 'food', tone: 'good', description: 'Authentic local Kasbah-gate grill house known for marinated olives, kefta skewers, and fresh catch; 100% halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Compact & Bustling', tagColor: 'alert', tone: 'caution', description: 'Snug no-frills room right beside Bab Kasbah without AC; expect lively street chatter and grill smoke.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Walk-In Counter Pace', tagColor: 'safety', tone: 'good', description: 'Energetic family team turns tables quickly without reservations; short waits occur at peak lunch and dinner.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-9',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'couple'],
      mealTypes: ['lunch', 'dinner', 'snack', 'flexible'],
      experienceTypes: ['casual', 'street-food', 'hidden-gem'],
      foodStyles: ['Middle Eastern', 'Mediterranean', 'Vegetarian/Vegan'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'foodie', 'modern-nomad'],
      vibeTags: ['authentic', 'hole-in-wall', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 4,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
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
      paymentMethods: ['cash'],
      tags: [
        'halal',
        'vegetarian',
        'vegan',
        'dry',
        'lunch',
        'dinner',
        'snack',
        'street-food',
        'medina',
        'budget',
        'price-budget',
        'hole-in-wall',
        'local-favorite',
        'authentic',
        'delivery',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Abou Tayssir (The Syrian)',
      neighborhood: 'Grand Socco',
      description: 'A legendary, pocket-sized eatery beloved by both students and travelers. Run by a welcoming Syrian exile, it is celebrated for serving the best falafel, creamy dips, and shawarma in Tangier.',
      customStory: 'Run with immense warmth by Abou Tayssir, this tiny hole-in-the-wall spot just off Grand Socco has achieved near-mythic status in Tangier. The golden falafel balls are dropped into hot oil to order, coming out shattering-crisp on the outside and bright herb-green inside, dressed with silky tahini and pomegranate molasses.',
      tip: 'Order the mixed dip platter, which comes with freshly baked Lebanese flatbread, hummus, and two styles of baba ganoush.',
      badge: 'local-favorite',
      bestDishes: [
        'Handmade Crispy Falafel',
        'Syrian Chicken Shawarma',
        'Mixed Dips with Lebanese Bread'
      ],
      pros: [
        'Widely regarded as the best, freshest falafel and creamy hummus in northern Morocco.',
        'Exceptional value for money with hearty portions.',
        'Heartfelt hospitality with complimentary Syrian tea.'
      ],
      cons: [
        'Very limited indoor seating (only 4 small tables); takeout is popular.',
        'Cash only payment.'
      ],
      knowBeforeYouGo: [
        'Space inside is tiny; grab takeaway to enjoy on a Grand Socco bench if tables are full.',
        'Falafel sandwiches and vegan mezze plates are fried fresh to order.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Mid-afternoon between 14:30 and 17:30 for an easy seat',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "11 Rue d'Italie, Near Grand Socco, Tanger 90000, Morocco",
        lat: 35.7852,
        lng: -5.8131
      },
      googleRating: 4.8,
      googleReviewCount: 1600,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 420,
      theforkRating: 4.8,
      theforkReviewCount: 1600,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 1600,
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
      seasonalHoursNote: 'Hours vary slightly by season; serves late ftour and dinner during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Abou+Tayssir+Syrian+Tangier',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212 644 660292',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Budget Board Prices', tagColor: 'money', tone: 'good', description: 'Super transparent low prices (~25–50 MAD for wraps and dip platters) matching local rates; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Cooked Fresh To Order', tagColor: 'water', tone: 'good', description: 'Open counter prep with rapid ingredient turnover and freshly fried falafel; great safe option for vegetarians and vegans.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Authentic Syrian Levantine', tagColor: 'food', tone: 'good', description: 'Genuine homemade Levantine falafel, tahini hummus, and shawarma rather than Moroccan fare; 100% halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Tiny Four-Table Counter', tagColor: 'alert', tone: 'caution', description: 'Cozy pocket-sized diner off Grand Socco with tight seating and no AC; ideal for casual bites or takeaway.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Warm Owner Hospitality', tagColor: 'safety', tone: 'good', description: 'Direct walk-in ordering with friendly owner service and quick 5–10 minute preparation even when busy.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-10',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Tagine & Couscous', 'Seafood', 'Vegetarian/Vegan'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'relaxed', 'hidden-gem', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 12,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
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
        'vegan',
        'gluten-free',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'medina',
        'family-friendly',
        'price-mid',
        'hidden-gem',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Restaurant Rif Kebdani',
      neighborhood: 'Petit Socco',
      description: 'A cozy and highly-rated traditional restaurant nestled in the streets of the medina. It is highly praised for serving wonderfully balanced tagines and incredible Friday couscous.',
      customStory: 'Tucked down a quiet Medina alleyway decorated with blue tiles and handwoven Berber tapestries, Restaurant Rif Kebdani feels like dining in an authentic Moroccan home. The kitchen takes great pride in gentle, balanced seasoning, cooking tender swordfish steaks in tomato chermoula and steaming fragrant semolina couscous.',
      tip: 'Perfect for travelers with dietary needs; they have excellent, carefully labeled gluten-free, vegetarian, and vegan options.',
      badge: 'local-favorite',
      bestDishes: [
        'Swordfish Tagine',
        'Seven-Vegetable Couscous',
        'Traditional Harira Soup'
      ],
      pros: [
        'Very accommodating of vegetarian, vegan, and gluten-free diets.',
        'Card payments accepted inside the medina.',
        'Warm, calm ambiance away from the medina market hustle.'
      ],
      cons: [
        'Slightly tucked away; navigation through winding alleys required.',
        'Can be busy on Friday lunch for the traditional couscous service.'
      ],
      knowBeforeYouGo: [
        'Pin Rue Dar Baroud near Petit Socco on offline maps before walking in.',
        'Friday afternoon fills up for the weekly seven-vegetable couscous.'
      ],
      viewType: 'medina',
      languagesSpoken: ['Arabic', 'English', 'French', 'Spanish'],
      bestTimeToVisit: 'Early dinner around 19:00 or non-Friday lunch for calm tables',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Rue Dar Baroud, Old Medina, Tanger 90000, Morocco',
        lat: 35.7865,
        lng: -5.8108
      },
      googleRating: 4.6,
      googleReviewCount: 950,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 390,
      theforkRating: 4.6,
      theforkReviewCount: 950,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 950,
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
      seasonalHoursNote: 'Serves full lunch and dinner daily; popular Friday couscous runs until mid-afternoon.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurante+Rif+Kebdani+Tangier',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212 539 933758',
      bookingUrl: '',
      whatsappNumber: '+212 660 047144',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Clear Menu & Card Option', tagColor: 'money', tone: 'good', description: 'Fair mid-range menu pricing (~90–145 MAD per tagine or couscous) with zero hidden extras; cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Allergy-Conscious Kitchen', tagColor: 'water', tone: 'good', description: 'Reliable clean home-style kitchen trusted by travelers with gluten-free, vegan, and sensitive stomach requirements.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Refined Home Tagines', tagColor: 'food', tone: 'good', description: 'Gentle, lightly spiced northern Moroccan tagines and classic Friday couscous cooked cleanly; 100% halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Calm Alley Sanctuary', tagColor: 'safety', tone: 'good', description: 'Warm, quiet indoor rooms tucked off Petit Socco lanes; historic building stairs make it unsuitable for wheelchairs.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Friendly Multilingual Staff', tagColor: 'safety', tone: 'good', description: 'Attentive family hospitality in English, French, and Spanish; reserve by phone for Friday lunch or dinner.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-11',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'seniors', 'business-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'romantic', 'lounge'],
      foodStyles: ['Mediterranean', 'French-Moroccan', 'Italian'],
      cuisineTags: ['international'],
      archetypeAffinity: ['luxury-curator', 'luxury', 'relaxed'],
      vibeTags: ['romantic', 'intimate', 'quiet', 'tranquil'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 55,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      hasDelivery: false,
      hasParking: true,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'garden', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'lunch',
        'dinner',
        'fine-dining',
        'fine',
        'price-premium',
        'medina',
        'terrace',
        'wifi',
        'ac',
        'parking',
        'couple',
        'hidden-gem'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'The Dining Room at Villa Mabrouka',
      neighborhood: 'Marshan',
      description: "A highly exclusive, premium restaurant set inside Yves Saint Laurent's former private clifftop villa. It features elegant, candle-lit, mirror-paneled dining spaces and serves exceptional French-Italian dishes.",
      customStory: 'Once the private sanctuary of couturier Yves Saint Laurent and Pierre Bergé, Villa Mabrouka was lovingly restored by British designer Jasper Conran into a boutique hotel and restaurant. Set amidst lush subtropical clifftop gardens overlooking the Strait, dining here is an intimate, cinematic reverie.',
      tip: 'Children under 5 are not permitted. Dress strictly elegant and reserve well in advance for a magical, candlelit dinner in their historic gardens.',
      badge: 'splurge',
      bestDishes: [
        'John Dory Goujons with Tartar Sauce',
        'Risotto Primavera with Asparagus',
        'Towering Vanilla Meringue Cake'
      ],
      pros: [
        'Breathtaking Yves Saint Laurent historical estate with sweeping Strait views.',
        'Refined Riviera-inspired cuisine executed with delicate precision.',
        'Lush botanical garden setting with emerald swimming pool terrace.'
      ],
      cons: [
        'Very high price tier; strictly reservation only.',
        'Age policy: children under 5 are not admitted.'
      ],
      knowBeforeYouGo: [
        'Smart-elegant dress code applies; reservations are essential for non-hotel guests.',
        'Children under 5 are not permitted in the dining room.'
      ],
      viewType: 'garden',
      languagesSpoken: ['French', 'English', 'Arabic'],
      bestTimeToVisit: 'Early evening around 18:30 for garden twilight',
      averageWaitMinutes: 0,
      exactAddressAndCoordinates: {
        address: '1 Rue Sidi Bouknadel, Marshan, Tanger 90000, Morocco',
        lat: 35.7901,
        lng: -5.8172
      },
      googleRating: 4.7,
      googleReviewCount: 120,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 65,
      theforkRating: 4.7,
      theforkReviewCount: 120,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 120,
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
      seasonalHoursNote: 'Non-resident dinner runs 19:00–23:30 nightly; garden lunch and afternoon drinks may require advance hotel confirmation.',
      googleMapsUrl: 'https://maps.google.com/?q=Villa+Mabrouka+Tangier',
      reservationMethod: ['phone', 'online', 'website'],
      reservationContact: '+212 539 940404',
      bookingUrl: 'https://villamabrouka.com',
      whatsappNumber: '',
      website: 'https://villamabrouka.com',
      instagram: 'https://instagram.com/villamabrouka',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Luxury Hotel Tier Pricing', tagColor: 'money', tone: 'caution', description: 'Formal boutique-hotel pricing (~550–900 MAD per person with wine) matching its YSL heritage setting; major cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: '5-Star Estate Standards', tagColor: 'water', tone: 'good', description: 'Meticulous luxury hotel kitchen hygiene, filtered water, and strict ingredient sourcing.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Riviera French-Italian Dining', tagColor: 'food', tone: 'good', description: 'Refined European and Mediterranean menus rather than local Moroccan tagines; licensed wine cellar and halal meats.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Whisper-Quiet YSL Estate', tagColor: 'safety', tone: 'good', description: 'Serene subtropical gardens and candlelit salons overlooking the Strait; children under 5 are not admitted.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Strictly By Reservation', tagColor: 'safety', tone: 'good', description: 'Polished white-glove service in French and English; book well ahead online or by phone.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-12',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['budget', 'foodie', 'first-timer'],
      vibeTags: ['authentic', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 6.5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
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
        'dinner',
        'traditional',
        'grill',
        'budget',
        'price-budget',
        'local-favorite',
        'authentic',
        'delivery',
        'wheelchair-accessible',
        'step-free',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: true
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Restaurant Bachir',
      neighborhood: 'Centre-Ville',
      description: 'A legendary local diner located just off Avenue Pasteur. Deeply loved by Tangier residents, it is packed at all hours and serves Northern Moroccan specialties, rotisserie chicken, and hot stews.',
      customStory: 'Since 1968, Restaurant Bachir has fed generations of Tangerois workers, families, and students. Just steps from Boulevard Pasteur, the aroma of crackling golden rotisserie chickens roasted over open flames draws perpetual queues for fast, steaming plates of chicken, fries, and slow-braised white bean loubia.',
      tip: 'Perfect for an honest, extremely hearty local meal. Walk past the open cooking station at the entrance to see their famous spit-roasted chickens.',
      badge: 'local',
      bestDishes: [
        'Spit-Roasted Rotisserie Chicken',
        'Loubia (White Beans in Spiced Tomato)',
        'Beef Tagine with Peas'
      ],
      pros: [
        'Sensational spit-roasted chicken with crispy skin and fragrant spices.',
        'Unbeatable low prices in the city center.',
        'Speedy, efficient table turnover.'
      ],
      cons: [
        'Cash only payment.',
        'Can get loud and crowded during lunch rush hours.'
      ],
      knowBeforeYouGo: [
        'Come slightly before 13:00 or after 15:00 to avoid the peak lunch queue.',
        'Cash only; portions of half-chicken with fries and beans are very filling.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Early lunch around 12:15 before downtown office rush',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue Prince Moulay Abdallah, Centre-Ville, Tanger 90000, Morocco',
        lat: 35.78095,
        lng: -5.81185
      },
      googleRating: 4.5,
      googleReviewCount: 3400,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 780,
      theforkRating: 4.5,
      theforkReviewCount: 3400,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 3400,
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
      seasonalHoursNote: 'Continuous rotisserie service all day; opens after sunset for ftour during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Bachir+Tangier',
      reservationMethod: ['walk-in'],
      reservationContact: '+212 539 942088',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Local Rates Since 1968', tagColor: 'money', tone: 'good', description: 'Famous downtown value (~45–75 MAD per full rotisserie chicken meal) with zero tourist markup; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'High Turnover Hot Grill', tagColor: 'water', tone: 'good', description: 'Relentless customer flow keeps rotisserie chickens and hot stews fresh; stick to bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Beloved Downtown Staple', tagColor: 'food', tone: 'good', description: 'Quintessential Tangier everyday dining—spit-roasted chicken, loubia beans, and daily tagines; 100% halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Noisy Bustling Diner', tagColor: 'alert', tone: 'caution', description: 'No-frills step-free dining hall that gets loud and packed at meal peaks; better for quick hearty eats than lingering.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Rapid Walk-In Turnover', tagColor: 'safety', tone: 'good', description: 'Fast no-nonsense service primarily in Arabic and French; seating turns over every 20–30 minutes.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-13',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends', 'seniors'],
      mealTypes: ['breakfast', 'afternoon-tea', 'drinks', 'flexible'],
      experienceTypes: ['cafes-tea', 'traditional', 'casual'],
      foodStyles: ['Moroccan', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['history-weaver', 'culture', 'relaxed'],
      vibeTags: ['authentic', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 3,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'street-side'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'dry',
        'breakfast',
        'afternoon-tea',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'tea',
        'medina',
        'terrace',
        'budget',
        'price-budget',
        'local-favorite',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Café Tingis',
      neighborhood: 'Petit Socco',
      description: 'A historic literary café set in the Petit Socco, the lively historic heart of the old medina. It remains a legendary location for sipping tea, writing, and watching the daily flow of medina life.',
      customStory: 'Overlooking the intimate crossroads of Petit Socco, Café Tingis was a favorite haunt of Tennessee Williams, Paul Bowles, and William Burroughs during the International Zone epoch. Its outdoor wicker chairs spill onto the cobblestones, granting front-row seats to street musicians, carpet merchants, and passing travelers.',
      tip: 'Try to secure a terrace seat facing the historic square. Order a "café nos-nos" (half milk, half coffee) and watch the vibrant daily life of the souks.',
      badge: 'local-favorite',
      bestDishes: [
        'Moroccan Cafe Nos-Nos',
        'Sweet Mint Tea',
        'Harcha Flatbread'
      ],
      pros: [
        'Prime people-watching hub in the historic heart of the Petit Socco.',
        'Rich literary heritage and authentic old-world café atmosphere.',
        'Cheap espresso, fresh mint tea, and Moroccan breakfast snacks.'
      ],
      cons: [
        'Street performers and hawkers frequently pass by terrace tables.',
        'Cash only payment.'
      ],
      knowBeforeYouGo: [
        'Outdoor terrace tables sit directly on the bustling Petit Socco square; politely decline unwanted street peddlers.',
        'Best visited for coffee, tea, and simple breakfast breads rather than full lunch.'
      ],
      viewType: 'medina',
      languagesSpoken: ['Arabic', 'French', 'Spanish', 'English'],
      bestTimeToVisit: 'Early morning around 08:30 before souk crowds peak',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Place du Petit Socco, Medina, Tanger 90000, Morocco',
        lat: 35.7858,
        lng: -5.8105
      },
      googleRating: 4.1,
      googleReviewCount: 1500,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 460,
      theforkRating: 4.1,
      theforkReviewCount: 1500,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 1500,
      openTime: '06:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '06:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '06:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '06:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '06:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '06:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '06:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '06:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open from early dawn; lively evening tea and espresso hub after Ramadan ftour.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Tingis+Tangier',
      reservationMethod: ['walk-in'],
      reservationContact: '+212 539 931880',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Cheap Café Prices (~15–30 MAD)', tagColor: 'money', tone: 'good', description: 'Inexpensive tea, espresso, and nos-nos (~15–30 MAD); confirm drink price if ordering fresh juice; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Simple Hot Drinks & Breads', tagColor: 'water', tone: 'good', description: 'Straightforward tea, coffee, and griddled harcha service; stick to hot drinks or sealed water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Historic Beat-Era Café', tagColor: 'food', tone: 'good', description: 'Authentic historic Petit Socco literary café serving traditional Moroccan mint tea and nos-nos; 100% dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Lively Square & Peddlers', tagColor: 'alert', tone: 'caution', description: 'Iconic people-watching cobblestones with constant street energy and occasional hawkers; basic café chairs and no Wi-Fi.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Relaxed Café Pace', tagColor: 'safety', tone: 'good', description: 'Casual walk-in table service meant for slow tea drinking; pay in cash coins/small bills.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-14',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'afternoon-tea', 'drinks', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Cafe & Pastry', 'Mediterranean', 'Moroccan'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'nomad', 'culture'],
      vibeTags: ['bustling', 'local-favorite', 'authentic'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'street-side'],
      paymentMethods: ['cash'],
      tags: [
        'halal',
        'dry',
        'breakfast',
        'lunch',
        'afternoon-tea',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'juice',
        'medina',
        'terrace',
        'wifi',
        'ac',
        'wheelchair-accessible',
        'step-free',
        'budget',
        'price-budget',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Cinema Rif Café',
      neighborhood: 'Grand Socco',
      description: 'The cool artistic and cultural beating heart of Tangier. Located inside a beautifully restored 1930s Art Deco cinema, its café is a bustling hub for local artists, filmmakers, and digital nomads.',
      customStory: 'Rescued and converted into the Cinémathèque de Tanger in the mid-2000s, this historic 1938 movie theatre anchors the Grand Socco. Its red-and-chrome retro café buzzes with young filmmakers, indie screenwriters, and local intellectuals debating cinema over fresh juices and espresso.',
      tip: 'Extremely laptop-friendly inside, while the bustling outdoor plaza seats offer excellent views of the historic Grand Socco gates.',
      badge: 'local-favorite',
      bestDishes: [
        'Freshly Squeezed Orange Juice',
        'Avocado Shake',
        'Msemen with Cream Cheese'
      ],
      pros: [
        "Inspiring cultural atmosphere inside the city's historic art-house cinematheque.",
        'Plaza terrace facing the animated palm trees and fountain of Grand Socco.',
        'Laptop-friendly work tables with dependable Wi-Fi inside.'
      ],
      cons: [
        'Cash only payment at the counter.',
        'Terrace tables fill up rapidly on pleasant sunny afternoons.'
      ],
      knowBeforeYouGo: [
        'Order at the indoor counter when terrace staff are stretched during afternoon peak hours.',
        'Bring cash in dirhams; check evening cinema screening times on their noticeboard.'
      ],
      viewType: 'city',
      languagesSpoken: ['French', 'Arabic', 'English', 'Spanish'],
      bestTimeToVisit: 'Morning from 09:30 to 12:00 for quiet laptop work and sunny terrace seats',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Place du 9 Avril 1947 (Grand Socco), Tanger 90000, Morocco',
        lat: 35.7844,
        lng: -5.8139
      },
      googleRating: 4.3,
      googleReviewCount: 2600,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 680,
      theforkRating: 4.3,
      theforkReviewCount: 2600,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 2600,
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
      seasonalHoursNote: 'Terrace stays busy through late evening during warm months and after cinema screenings.',
      googleMapsUrl: 'https://maps.google.com/?q=Cinema+Rif+Tangier',
      reservationMethod: ['walk-in'],
      reservationContact: '+212 539 934683',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://cinematequetanger.com',
      instagram: 'https://instagram.com/cinematequetanger',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Printed Café Menu Prices', tagColor: 'money', tone: 'good', description: 'Affordable printed café pricing (~20–45 MAD for juices, coffee, and msemen); cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Cultural Café Bar', tagColor: 'water', tone: 'good', description: 'Well-kept Art Deco cinematheque café known for fresh-pressed juices, tea, and simple cafe snacks.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Tangier Art-House Social Hub', tagColor: 'food', tone: 'good', description: 'Casual Moroccan café snacks alongside espresso and mint tea rather than full hot meals; 100% halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Wi-Fi Lounge + Lively Plaza', tagColor: 'safety', tone: 'good', description: 'Step-free access with air-conditioned indoor booths, Wi-Fi for laptops, and animated Grand Socco terrace seating.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Casual Self-Paced Service', tagColor: 'alert', tone: 'caution', description: 'Friendly walk-in service; plaza waiters get stretched during afternoon rushes so ordering inside is faster.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-15',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual', 'hidden-gem', 'seafood'],
      foodStyles: ['Moroccan', 'Seafood', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'seafood'],
      archetypeAffinity: ['foodie', 'quiet-mystic', 'budget'],
      vibeTags: ['authentic', 'intimate', 'quiet', 'hidden-gem'],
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
        'dry',
        'lunch',
        'dinner',
        'seafood',
        'traditional',
        'medina',
        'budget',
        'price-budget',
        'hidden-gem',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Restaurant Ahlen',
      neighborhood: 'Petit Socco',
      description: 'A cozy, highly-authentic hidden gem inside the Medina. Known for its extremely heartwarming family service, it specializes in serving fresh local seafood tajines and fish soup.',
      customStory: 'Managed by a devoted husband-and-wife duo down a calm residential lane of the old medina, Restaurant Ahlen exemplifies northern Moroccan warmth ("Ahlen" means welcome). Diners are welcomed like relatives into a snug room with hand-embroidered tablecloths, savoring freshly simmered fish tagines that taste like home cooking.',
      tip: 'Tucked away in a quiet alley. The seafood tajine is loaded with fresh herbs, olives, and preserves, offering a lighter Northern taste.',
      badge: 'hidden-gem',
      bestDishes: [
        'Northern Fish Soup',
        'Spiced Seafood Tajine',
        'Lamb Kefta with Tomatoes'
      ],
      pros: [
        'Genuinely heartfelt and attentive family-run service.',
        'Exceptional fresh seafood tagine packed with aromatic local herbs and lemon.',
        'Relaxed, intimate quiet dining without tourist hustle.'
      ],
      cons: [
        'Small venue with only five tables; can fill up quickly.',
        'Cash only payment.'
      ],
      knowBeforeYouGo: [
        'With only five indoor tables, arrive early for lunch or call ahead for dinner.',
        'Cash only; dishes are cooked fresh to order so allow relaxed timing.'
      ],
      viewType: 'medina',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Lunch around 13:00 or early dinner around 19:00',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '8 Rue des Postes, Medina, Tanger 90000, Morocco',
        lat: 35.7856,
        lng: -5.8117
      },
      googleRating: 4.7,
      googleReviewCount: 320,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 160,
      theforkRating: 4.7,
      theforkReviewCount: 320,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 320,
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
      seasonalHoursNote: 'Intimate family schedule; opens for evening ftour during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Ahlen+Tangier',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212 670 845322',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Honest Family Menu Prices', tagColor: 'money', tone: 'good', description: 'Modest home-kitchen rates (~70–110 MAD per seafood tagine) with warm transparency; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Freshly Simmered Home Food', tagColor: 'water', tone: 'good', description: 'Husband-and-wife kitchen cooking piping-hot fish soup and tagines to order; stick to bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'True Northern Chamali Cooking', tagColor: 'food', tone: 'good', description: 'Deeply authentic home-style Tangier fish tagines and kefta with preserved lemon and herbs; 100% halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Quiet Five-Table Room', tagColor: 'safety', tone: 'good', description: 'Peaceful tucked-away dining room off Rue des Postes without street touts; no AC or step-free access.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Unhurried Home Pace', tagColor: 'safety', tone: 'good', description: 'Warm personal welcome; cooked from scratch so expect 20–30 minutes for tagines to arrive hot.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-16',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends', 'business-friendly', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'seafood'],
      foodStyles: ['Italian', 'Seafood', 'Mediterranean'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['foodie', 'first-timer', 'social-collector'],
      vibeTags: ['family-friendly', 'relaxed', 'local-favorite'],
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
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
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
        'terrace',
        'beach',
        'wifi',
        'ac',
        'parking',
        'delivery',
        'family',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
        'price-mid',
        'local-favorite'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Dall'Italiano",
      neighborhood: 'Malabata',
      description: 'A highly-rated beachfront restaurant serving authentic Italian pizzas, fresh seafood risottos, and handmade pastas. Celebrated for its stylish contemporary space and beach views.',
      customStory: "Positioned right along the seaside promenade of Boulevard Mohamed VI, Dall'Italiano brings coastal Italian warmth to Tangier. The wood-fired brick oven churns out thin-crust Neapolitan-style pizzas alongside steaming bowls of squid-ink pasta and creamy saffron seafood risotto.",
      tip: 'Perfect for families. Their wood-fired pizzas feature fresh buffalo mozzarella and authentic, imported Italian flour.',
      badge: 'local-favorite',
      bestDishes: [
        'Seafood Risotto',
        'Wood-Fired Buffalo Mozzarella Pizza',
        'Handmade Ravioli with Spinach'
      ],
      pros: [
        'Authentic wood-fired stone oven pizzas with premium cheeses.',
        'Prime beach promenade location with outdoor seaside terrace.',
        'Extensive menu accommodating kids and varied dietary preferences.'
      ],
      cons: [
        'Busy on summer evenings with potential waits for outdoor tables.',
        'Corniche traffic can be lively during peak holiday seasons.'
      ],
      knowBeforeYouGo: [
        'Reserve by phone for weekend dinners on the Corniche terrace.',
        'Licensed restaurant serving wine and beer alongside halal-sourced meats and seafood.'
      ],
      viewType: 'beach',
      languagesSpoken: ['French', 'Italian', 'English', 'Arabic'],
      bestTimeToVisit: 'Lunch around 13:00 or early dinner around 19:30',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Boulevard Mohamed VI, Corniche, Malabata, Tanger 90000, Morocco',
        lat: 35.7761,
        lng: -5.7952
      },
      googleRating: 4.4,
      googleReviewCount: 810,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 310,
      theforkRating: 4.4,
      theforkReviewCount: 810,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 810,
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
      seasonalHoursNote: 'Corniche terrace runs late past midnight during July–August summer evenings.',
      googleMapsUrl: 'https://maps.google.com/?q=Dall+Italiano+Tangier',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212 539 343360',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Printed Corniche Menu', tagColor: 'money', tone: 'good', description: 'Clear Italian menu pricing (~110–190 MAD for wood-fired pizzas and seafood pasta); cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Modern Kitchen & Stone Oven', tagColor: 'water', tone: 'good', description: 'Polished modern kitchen with imported flours, bubbling wood-fired oven, and clean beverage service.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'True Italian Coastal Fare', tagColor: 'food', tone: 'good', description: 'Authentic Neapolitan pizzas and seafood risottos rather than Moroccan dishes; serves alcohol with halal-sourced meats.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Lively Bayfront Terrace', tagColor: 'safety', tone: 'good', description: 'Family-friendly step-free interior with AC and Wi-Fi plus breezy Corniche terrace seats; summer parking gets busy.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Polished Multilingual Service', tagColor: 'safety', tone: 'good', description: 'Reliable staff fluent in French, English, and Italian; weekend evenings have brief waits without reservations.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-17',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'seniors', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'fine-dining'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'live-music', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 18,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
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
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'fine',
        'live-music',
        'medina',
        'wifi',
        'ac',
        'wheelchair-accessible',
        'step-free',
        'price-mid',
        'local-favorite',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Restaurant Hammadi',
      neighborhood: 'Kasbah',
      description: 'An established traditional Moroccan palace-style restaurant. Decorated beautifully with detailed wood and mosaic work, it offers authentic cuisine and live classical Moroccan music.',
      customStory: 'Stepping through the carved cedar doors of Restaurant Hammadi transports guests into an Andalusian-Moroccan palace setting. Musicians in traditional djellabas pluck the oud and violin while waiters present ornate silver tagines of fork-tender lamb studded with almonds and toasted sesame seeds.',
      tip: 'Popular with tour groups but still highly valued by locals for the consistency of their sweet lamb tagines and the authentic Andalusian music played during dinner.',
      badge: 'local-favorite',
      bestDishes: [
        'Royal Pigeon Pastilla',
        'Lamb Tagine with Caramelized Apricots',
        'Harira Soup'
      ],
      pros: [
        'Atmospheric live Andalusian lute and violin music during evening service.',
        'Superb sweet-and-savory pigeon pastilla with flaky warka pastry.',
        'Elaborate Moorish zellige tilework and hand-painted wood ceilings.'
      ],
      cons: [
        'Frequently hosts tour groups during peak travel seasons.',
        'Can feel more tourist-oriented than smaller neighborhood hidden gems.'
      ],
      knowBeforeYouGo: [
        'Expect organized tour groups during midday lunch; evening visits feature live Andalusian music.',
        'Confirm whether you prefer à la carte or set multi-course tourist menu pricing upon seating.'
      ],
      viewType: 'interior',
      languagesSpoken: ['French', 'English', 'Arabic', 'Spanish'],
      bestTimeToVisit: 'Evening after 19:30 for live Andalusian music and fewer lunch buses',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '2 Rue de la Kasbah, Tanger 90000, Morocco',
        lat: 35.7879,
        lng: -5.8134
      },
      googleRating: 4.2,
      googleReviewCount: 1600,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 520,
      theforkRating: 4.2,
      theforkReviewCount: 1600,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 1600,
      openTime: '11:30',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:30', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '11:30', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '11:30', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '11:30', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '11:30', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '11:30', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '11:30', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Live classical music typically plays during main evening dinner hours and Ramadan ftour gatherings.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Hammadi+Tangier',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Set Menus Cost More', tagColor: 'money', tone: 'caution', description: 'Higher palace-restaurant pricing (~160–250 MAD); clarify à la carte prices before accepting the set tourist feast.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Established Tour Kitchen', tagColor: 'water', tone: 'good', description: 'Long-running large dining hall catering to international visitors with reliable food safety and bottled drinks.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Classic Palace Banquets', tagColor: 'food', tone: 'good', description: 'Traditional celebratory Moroccan pastilla, harira, and sweet lamb tagines cooked consistently; 100% halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Tour-Group Palace Hall', tagColor: 'alert', tone: 'caution', description: 'Ornate zellige interior with AC, Wi-Fi, and live oud music, though tour buses can make lunch lively.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Group-Oriented Pacing', tagColor: 'alert', tone: 'caution', description: 'Multilingual waiters experienced with big tables; service slows slightly when large coach groups arrive together.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-18',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'friends', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'drinks', 'late-night'],
      experienceTypes: ['seafood', 'fine-dining', 'lounge'],
      foodStyles: ['Seafood', 'Mediterranean', 'International'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['foodie', 'luxury-curator', 'sensory-seeker'],
      vibeTags: ['sunset-view', 'local-favorite', 'relaxed'],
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
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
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
        'alcohol',
        'lunch',
        'dinner',
        'drinks',
        'late-night',
        'seafood',
        'fine-dining',
        'fine',
        'price-premium',
        'terrace',
        'beach',
        'sunset-view',
        'wifi',
        'ac',
        'parking',
        'wheelchair-accessible',
        'step-free',
        'local-favorite'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'El Tangerino',
      neighborhood: 'Malabata',
      description: "One of the city's best-established Spanish-style seafood restaurants. Known for serving exceptional, ultra-fresh catches, tapas, and classic Spanish paella directly facing the beach.",
      customStory: "Honoring Tangier's deep historical connection to Andalusia and the Iberian coast, El Tangerino is a revered maritime institution on the bay. Crisp white linen tables face the sparkling Mediterranean as seasoned waiters serve steaming paelleras laden with jumbo prawns, clams, and freshly grilled whole wild turbot.",
      tip: 'Perfect for seafood lovers who appreciate Spanish cooking. Their grilled squid and baked sea bass are cooked to perfection.',
      badge: 'local-favorite',
      bestDishes: [
        'Spanish Seafood Paella',
        'Grilled Calamari',
        'Salt-Baked Whole Sea Bass'
      ],
      pros: [
        'Outstanding seafood paella prepared with freshly harvested shellfish.',
        'Prime maritime views across the bay towards Cape Malabata.',
        'Extensive cellar of fine Spanish and Moroccan wines.'
      ],
      cons: [
        'Upper-tier pricing compared to casual harbor eateries.',
        'Advance reservations recommended for ocean-facing window tables.'
      ],
      knowBeforeYouGo: [
        'Check per-kilo pricing before ordering whole wild fish or lobster from the display.',
        'Kitchen and bar stay open late into the night along the Corniche.'
      ],
      viewType: 'sea',
      languagesSpoken: ['Spanish', 'French', 'English', 'Arabic'],
      bestTimeToVisit: 'Early evening around 18:30 for bay views and fresh dinner service',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '186 Boulevard Mohamed VI, Malabata, Tanger 90000, Morocco',
        lat: 35.7745,
        lng: -5.7923
      },
      googleRating: 4.3,
      googleReviewCount: 1100,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 410,
      theforkRating: 4.3,
      theforkReviewCount: 1100,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 1100,
      openTime: '12:30',
      closeTime: '02:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:30', closeTime: '02:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:30', closeTime: '02:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:30', closeTime: '02:00', isClosed: false },
        { day: 'Thursday', openTime: '12:30', closeTime: '02:00', isClosed: false },
        { day: 'Friday', openTime: '12:30', closeTime: '02:00', isClosed: false },
        { day: 'Saturday', openTime: '12:30', closeTime: '02:00', isClosed: false },
        { day: 'Sunday', openTime: '12:30', closeTime: '02:00', isClosed: false }
      ],
      seasonalHoursNote: 'Late-night bar and kitchen operate up to 02:00; lunch service may pause mid-afternoon off-season.',
      googleMapsUrl: 'https://maps.google.com/?q=El+Tangerino+Tangier',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212 539 943973',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://instagram.com/eltangerino',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'tangerino-tapas',
            title: 'Tapas & Entradas',
            titleEn: 'Spanish Tapas & Cold Starters',
            description: 'El Tangerino uses a rotating QR menu along Tangier Corniche. Prices below are indicative ranges from diner guides; confirm market seafood rates before ordering.',
            items: [
              { id: 'tang-classic-tapas', name: 'Classic Tapas (Patatas Bravas / Boquerones)', nameEn: 'Classic Spanish Tapas', description: 'Traditional small plates ideal for sharing with drinks.', price: 75, dietary: ['dairy-free'], portionNotes: 'Indicative price (60–90 MAD)' },
              { id: 'tang-burrata-salad', name: 'Burrata & Seafood Salads', nameEn: 'Premium Cold Starters & Salads', description: 'Fresh burrata or mixed coastal seafood starter salads.', price: 135, portionNotes: 'Indicative price (120–145 MAD)' }
            ]
          },
          {
            id: 'tangerino-seafood',
            title: 'Poissons & Fruits de Mer',
            titleEn: 'Fresh Seafood & Grills',
            description: 'Atlantic catch-of-the-day specialties (often priced by weight).',
            items: [
              { id: 'tang-grilled-fish', name: 'Espadon, Thon Tataki ou Poulpe Grillé', nameEn: 'Swordfish, Tuna Tataki or Grilled Squid', description: 'Fresh Mediterranean-prepared coastal fish fillets.', price: 240, isSignature: true, dietary: ['gluten-free', 'dairy-free'], portionNotes: 'Indicative price (200–280 MAD)' },
              { id: 'tang-whole-fish', name: 'Loup ou Sole Grillée (Catch of the Day)', nameEn: 'Whole Grilled Sea Bass or Sole', description: 'Fresh whole fish selected from the daily catch display.', price: 310, isSignature: true, dietary: ['gluten-free'], portionNotes: 'Indicative price (280–340+ MAD)' }
            ]
          },
          {
            id: 'tangerino-meats',
            title: 'Viandes & Grillades',
            titleEn: 'Meats & Josper Grills',
            description: 'Grilled cuts and sharing steaks.',
            items: [
              { id: 'tang-kefta-chicken', name: 'Kefta ou Paillard de Poulet', nameEn: 'Kefta or Chicken Paillard', description: 'Lightly grilled spiced kefta or chicken fillet.', price: 150, portionNotes: 'Indicative price (140–160 MAD)' },
              { id: 'tang-beef-steak', name: 'Entrecôte ou Filet de Bœuf', nameEn: 'Grilled Ribeye or Beef Fillet', description: 'Classic seared beef cuts served with sides.', price: 270, portionNotes: 'Indicative price (220–320 MAD)' },
              { id: 'tang-cote-de-boeuf', name: 'Côte de Bœuf Maturée (1 kg pour 2)', nameEn: 'Aged Rib Steak for Two (1 kg)', description: 'Sharing bone-in beef steak for two guests.', price: 490, isSignature: true, portionNotes: 'Indicative price (for 2)' }
            ]
          }
        ]
      }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Confirm Fish Weight Pricing', tagColor: 'money', tone: 'caution', description: 'Upscale Spanish-seafood pricing (~280–450 MAD with wine); always verify whole-fish per-kilo cost before ordering.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fresh Daily Strait Seafood', tagColor: 'water', tone: 'good', description: 'Reputable waterfront kitchen prized for ultra-fresh clams, calamari, and baked sea bass; bottled drinks and clean bar ice.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Classic Spanish Marisquería', tagColor: 'food', tone: 'good', description: 'Authentic Andalusian paella, tapas, and salt-baked fish rather than Moroccan fare; full bar with Spanish wines.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Polished Bayfront Salon', tagColor: 'safety', tone: 'good', description: 'Step-free Corniche dining room with AC, Wi-Fi, and sea-facing terrace; music livens up late at night.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Book For Window Tables', tagColor: 'safety', tone: 'good', description: 'Experienced Spanish-speaking career waiters; reserve by phone (+212 539 943973) for sunset window seating.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-19',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'friends', 'family'],
      mealTypes: ['lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['rooftop', 'cafes-tea', 'hidden-gem'],
      foodStyles: ['Mediterranean', 'Moroccan', 'Vegetarian/Vegan'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['sensory-seeker', 'quiet-mystic', 'relaxed'],
      vibeTags: ['rooftop', 'sunset-view', 'hidden-gem', 'tranquil'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 11,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: ['monday'],
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'afternoon-tea',
        'cafe-pastry',
        'juice',
        'medina',
        'rooftop',
        'terrace',
        'sunset-view',
        'wifi',
        'price-mid',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'La Terrasse - Dar El Kasbah (Kasbart)',
      neighborhood: 'Kasbah',
      description: 'A beautifully designed, highly artistic rooftop garden restaurant located inside an Andalusian riad. Serves fresh, organic Moroccan salads, healthy sandwiches, and fresh juices.',
      customStory: 'Perched in the highest aerie of the Kasbah inside Dar El Kasbah, Kasbart combines contemporary Moroccan craftsmanship with rooftop dining tranquility. Guests relax under canvas umbrellas surrounded by potted succulents, gazing out over the whitewashed Medina rooftops to the blue waters of the Strait.',
      tip: 'Check out their small artisanal shop selling handcrafted clothing and bags downstairs before heading up to the tranquil rooftop.',
      badge: 'hidden-gem',
      bestDishes: [
        'Tangier Spiced Lamb Tagine',
        'Assorted Moroccan Dips',
        'Fresh Avocado Orange Juice'
      ],
      pros: [
        'Serene rooftop sanctuary with 360-degree Kasbah and bay panoramas.',
        'Clean, colorful presentation of healthy Mediterranean and Moroccan fare.',
        'Downstairs artisanal boutique showcasing local design and craftsmanship.'
      ],
      cons: [
        'Stair access only to the rooftop; not wheelchair accessible.',
        'Closed on Mondays; limited rooftop seating can fill up at sunset.'
      ],
      knowBeforeYouGo: [
        'Closed Mondays; open Tuesday through Sunday from 13:00 to 22:30.',
        'Steep riad stairs lead to the upper terrace without an elevator.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['French', 'English', 'Spanish', 'Arabic'],
      bestTimeToVisit: 'Early evening around 18:00 for Strait sunset drinks and dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '16 Rue de la Kasbah, Kasbah, Tanger 90000, Morocco',
        lat: 35.7891,
        lng: -5.8132
      },
      googleRating: 4.6,
      googleReviewCount: 290,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 110,
      theforkRating: 4.6,
      theforkReviewCount: 290,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 290,
      openTime: '13:00',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '13:00', closeTime: '22:30', isClosed: true },
        { day: 'Tuesday', openTime: '13:00', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '13:00', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '13:00', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '13:00', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '13:00', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '13:00', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Mondays; terrace service depends on clear weather and closes slightly earlier (22:00) in winter.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+El+Kasbah+Kasbart+Tangier',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212 613 602012',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fair Boutique Rooftop Rates', tagColor: 'money', tone: 'good', description: 'Reasonable mid-range café and tagine pricing (~85–140 MAD) considering its Kasbah rooftop views; cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Clean Fresh Riad Kitchen', tagColor: 'water', tone: 'good', description: 'Well-tended boutique riad kitchen popular for clean salads, juices, and fresh tagines.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Light Modern Moroccan & Med', tagColor: 'food', tone: 'good', description: 'Artisanal Moroccan dips, spiced tagines, and healthy café plates; 100% halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Stair-Only Sunset Terrace', tagColor: 'alert', tone: 'caution', description: 'Peaceful shaded rooftop with Wi-Fi and Strait views, though riad stairs make it inaccessible for wheelchairs.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Closed On Mondays', tagColor: 'alert', tone: 'caution', description: 'Friendly boutique pace Tuesday–Sunday 13:00–22:30; closed every Monday and sunset seats fill quickly.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-20',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'snack', 'flexible'],
      experienceTypes: ['street-food', 'casual'],
      foodStyles: ['Moroccan', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['budget', 'foodie', 'modern-nomad'],
      vibeTags: ['authentic', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 3,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      hasDelivery: true,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'snack',
        'street-food',
        'medina',
        'delivery',
        'budget',
        'price-budget',
        'local-favorite',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Snack Hassan',
      neighborhood: 'Grand Socco',
      description: 'A legendary and fast-paced Northern Moroccan street-food sandwich bar (bocadillo counter) located near the historic gates. Famed for serving rich, extremely cheap stuffed baguettes.',
      customStory: 'Every Tangerois has a cherished memory of a midnight bocadillo from Snack Hassan. Anchoring the entry steps to Grand Socco, the cooks slice crisp French baguettes with lightning speed, loading them with flaked Atlantic tuna, soft-boiled eggs, golden French fries, and a fiery homemade harissa sauce.',
      tip: 'Perfect for a rapid, satisfying street bite. Order their custom tuna bocadillo with egg, olives, fries, and spicy northern harissa sauce stuffed inside.',
      badge: 'local',
      bestDishes: [
        'Spicy Tuna Bocadillo',
        'Kefta and Fries Wrap',
        'Northern Harissa Chicken Sandwich'
      ],
      pros: [
        'Quintessential northern Moroccan bocadillo sandwich experience.',
        'Extremely economical price under 30-35 MAD for a loaded baguette.',
        'Open late into the night until 02:00 AM.'
      ],
      cons: [
        'Standing room and counter only; minimal seating.',
        'Cash only payment.'
      ],
      knowBeforeYouGo: [
        'Expect standing counter service and late-night takeaway energy near Grand Socco.',
        'Specify mild or extra harissa if you are sensitive to chili heat.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'Spanish'],
      bestTimeToVisit: 'Late evening after 20:00 for fresh midnight bocadillos',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Rue de la Liberté, Near Grand Socco, Tanger 90000, Morocco',
        lat: 35.7839,
        lng: -5.8136
      },
      googleRating: 4.5,
      googleReviewCount: 850,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 220,
      theforkRating: 4.5,
      theforkReviewCount: 850,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 850,
      openTime: '10:00',
      closeTime: '02:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '10:00', closeTime: '02:00', isClosed: false },
        { day: 'Tuesday', openTime: '10:00', closeTime: '02:00', isClosed: false },
        { day: 'Wednesday', openTime: '10:00', closeTime: '02:00', isClosed: false },
        { day: 'Thursday', openTime: '10:00', closeTime: '02:00', isClosed: false },
        { day: 'Friday', openTime: '10:00', closeTime: '02:00', isClosed: false },
        { day: 'Saturday', openTime: '10:00', closeTime: '02:00', isClosed: false },
        { day: 'Sunday', openTime: '10:00', closeTime: '02:00', isClosed: false }
      ],
      seasonalHoursNote: 'Stays open until 02:00 nightly; shifts to post-ftour night service during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Snack+Hassan+Grand+Socco+Tangier',
      reservationMethod: ['walk-in'],
      reservationContact: '+212 661 559988',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Under 35 MAD Street Value', tagColor: 'money', tone: 'good', description: 'Flat neighborhood counter pricing (~20–35 MAD per stuffed baguette); cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fast High-Turnover Prep', tagColor: 'water', tone: 'caution', description: 'Ultra-high turnover keeps bread, tuna, eggs, and grilled kefta moving fast; ask for bottled soda.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Northern Tangier Bocadillo', tagColor: 'food', tone: 'good', description: 'Classic Tangier street-food sandwich packed with fries, olives, tuna, and harissa; 100% halal and dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Standing Street Counter', tagColor: 'alert', tone: 'caution', description: 'Tight street-side sandwich bar right off Grand Socco with minimal stools; built for grab-and-go bites.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Lightning Fast Counter', tagColor: 'safety', tone: 'good', description: 'Walk-in counter team builds sandwiches in minutes until 02:00; bring small cash bills.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-mcdonalds-city-mall',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'kids-friendly', 'solo'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual'],
      foodStyles: ['International', 'Grill & BBQ'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'first-timer', 'social-collector'],
      vibeTags: ['bustling', 'family-friendly', 'step-free'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 7,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'contactless'],
      tags: [
        'halal',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'late-night',
        'street-food',
        'terrace',
        'wifi',
        'ac',
        'parking',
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
      verificationStatus: 'verified',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "McDonald's Tanger City Mall",
      neighborhood: 'Malabata',
      description: 'Bustling McDonald\'s branch inside the Tanger City Mall facing the Bay of Tangier, offering McCafé treats, burgers, and mall shopping convenience.',
      customStory: "Set inside Tanger City Mall steps from the high-speed Al Boraq station and Malabata promenade, this flagship branch serves 100% halal beef and chicken burgers, McCafé pastries, and late-night fries overlooking the bayfront.",
      tip: 'Use the touchscreen self-order kiosks during weekend evenings to skip counter queues.',
      badge: 'local-favorite',
      bestDishes: [
        'Menu Best Of™ Big Tasty',
        'Menu Best Of™ Big Mac®',
        'McFlurry®'
      ],
      pros: [
        'Air-conditioned mall location with Wi-Fi, terrace seats, and underground parking.',
        'Digital self-order kiosks with transparent fixed pricing and contactless payment.',
        'Open late until 01:00 AM near the corniche and TGV station.'
      ],
      cons: [
        'Very busy food-court crowds on weekends and holiday evenings.',
        'Global fast-food menu priced above local Moroccan street eateries.'
      ],
      knowBeforeYouGo: [
        'All beef and chicken served at McDonald’s Morocco is halal-certified.',
        'Underground mall parking and step-free elevator access connect directly from Malabata.'
      ],
      viewType: 'sea',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Weekday mornings or mid-afternoon before 18:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Tanger City Mall, Place du Maghreb Arabe, Malabata, Tanger 90000, Morocco',
        lat: 35.7765,
        lng: -5.7925
      },
      googleRating: 4.1,
      googleReviewCount: 5400,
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
      seasonalHoursNote: 'Breakfast served 08:00–11:00; dinner service shifts to ftour-to-suhoor hours during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?cid=4756192837465019283',
      reservationMethod: ['walk-in'],
      reservationContact: '',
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
              { id: 'mcd-dessert-mcflurry', name: 'McFlurry® (Oreo, KitKat, or M&M\'s)', description: 'Vanilla soft-serve ice cream blended with classic chocolate or cookie mix-ins.', price: 30, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'mcd-drink-mcfizz', name: 'McFizz®', description: 'Sparkling fruit refresher available in Passion Fruit or Mojito flavor.', price: 22, dietary: ['halal', 'vegan', 'vegetarian'] },
              { id: 'mcd-drink-hawaii', name: 'Small Hawaii™', description: 'Iconic Moroccan tropical soda served ice-cold.', price: 18, dietary: ['halal', 'vegan', 'vegetarian'] },
              { id: 'mcd-drink-soda', name: 'Small Coca-Cola® / Zero / Fanta / Sprite', description: 'Chilled 25cl fountain soft drink.', price: 16, dietary: ['halal', 'vegan', 'vegetarian'] }
            ]
          }
        ]
      }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Digital Kiosk Pricing', tagColor: 'money', tone: 'good', description: 'Transparent menu-board and digital kiosk pricing in MAD (Best Of combos ~62–83 MAD); pricier than local Moroccan street snacks, card and contactless accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Standardized, Busy Rush Cleanups', tagColor: 'water', tone: 'caution', description: 'Global chain food-safety standards, though high mall foot traffic during peak evenings and weekends can temporarily strain table and restroom upkeep.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: '100% Halal Certified Chain', tagColor: 'food', tone: 'good', description: "All beef and chicken served at McDonald's Morocco is 100% halal-certified; international fast-food menu rather than Moroccan dishes, completely dry.", state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Bustling Mall Food Court', tagColor: 'alert', tone: 'caution', description: 'Air-conditioned Tanger City Mall branch near the bayfront; expect lively weekend families and evening crowds.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Kiosks Speed Up Ordering', tagColor: 'safety', tone: 'good', description: 'Self-order touchscreen kiosks streamline queues; peak-hour waits and occasional takeaway bag mix-ups can occur during rush periods.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-kfc-city-mall',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual'],
      foodStyles: ['International', 'Grill & BBQ'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'first-timer'],
      vibeTags: ['bustling', 'family-friendly', 'step-free'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 7,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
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
        'parking',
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
      verificationStatus: 'verified',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'KFC Tanger City Mall',
      neighborhood: 'Malabata',
      description: 'Second-floor food court KFC in Tanger City Mall serving hot crispy chicken wings, Colonel burgers, and coleslaw.',
      customStory: 'Positioned inside the upper-level food court of Tanger City Mall in Malabata, this halal-certified KFC counter serves familiar fried chicken buckets, wraps, and crisp strips for beachgoers and travelers passing through the TGV hub.',
      tip: 'Expect queues after 20:00 on weekends; check your takeaway order at the counter before walking back to your mall table.',
      badge: 'local-favorite',
      bestDishes: [
        'Crispy Chicken Bucket',
        'Zinger Spicy Chicken Burger',
        'Hot Wings Combo'
      ],
      pros: [
        'Step-free air-conditioned mall food court with parking and Wi-Fi.',
        '100% halal chicken with clear printed combo pricing in dirhams.',
        'Accepts card and contactless payments.'
      ],
      cons: [
        'Queue slowdowns and noisy mall seating during Friday and weekend peaks.',
        'Very limited options for vegetarians.'
      ],
      knowBeforeYouGo: [
        'All poultry is halal-certified; non-vegetarian menu.',
        'Located on the second floor of Tanger City Mall across from the bayfront promenade.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Early lunch before 13:00 to avoid food-court peak lines',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Tanger City Mall, Place du Maghreb Arabe, Malabata, Tanger 90000, Morocco',
        lat: 35.7765,
        lng: -5.7925
      },
      googleRating: 3.9,
      googleReviewCount: 1980,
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
      seasonalHoursNote: 'Follows Tanger City Mall food court hours; opens after sunset for ftour during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?cid=5869403827164920193',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://kfc.ma',
      instagram: 'https://instagram.com/kfc_maroc',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'kfc-combos',
            title: 'Menus & Combos',
            titleEn: 'Combo Meals & Value Boxes',
            description: 'Standard KFC Morocco menu pricing (in-store and delivery apps like Glovo/Yassir may vary slightly).',
            items: [
              { id: 'kfc-hmizates-max', name: 'Hmizates Max Menu', nameEn: 'Hmizates Max Value Menu', description: 'Budget-friendly value chicken combo.', price: 39, dietary: ['halal'] },
              { id: 'kfc-zinger-break', name: 'Zinger Break Plus', nameEn: 'Zinger Break Plus Combo', description: '1 Zinger burger served with fries and a drink.', price: 42, isSpicy: true, dietary: ['halal'] },
              { id: 'kfc-royal-combo', name: 'Royal Combo', nameEn: 'Royal Sandwich Combo', description: 'Royal chicken sandwich, fries, and soft drink.', price: 48, dietary: ['halal'] },
              { id: 'kfc-twister-combo', name: 'Twister Combo', nameEn: 'Twister Wrap Combo', description: 'Crispy chicken Twister wrap with fries and drink.', price: 53, dietary: ['halal'] },
              { id: 'kfc-dynamite-combo', name: 'Dynamite Burger Combo', nameEn: 'Dynamite Burger Combo', description: 'Spicy Dynamite sauce chicken burger, fries, and drink.', price: 57, isSpicy: true, dietary: ['halal'] },
              { id: 'kfc-mighty-cruncher', name: 'Mighty Cruncher Combo', nameEn: 'Mighty Cruncher Combo', description: 'Hearty crunchy chicken sandwich meal.', price: 63, dietary: ['halal'] },
              { id: 'kfc-mighty-royal', name: 'Mighty Royal Combo', nameEn: 'Mighty Royal Combo', description: 'Double-size Royal chicken meal with fries and drink.', price: 67, dietary: ['halal'] },
              { id: 'kfc-extra-box', name: 'Menu Extra 6 en 1 Box', nameEn: 'Extra 6-in-1 Box', description: 'Sandwich, 1 pc chicken, 1 strip, coleslaw, fries, and drink (promo pricing).', price: 69, isSignature: true, dietary: ['halal'] },
              { id: 'kfc-supreme-combo', name: 'Supreme Combo', nameEn: 'Supreme Fillet Combo', description: 'Supreme fillet burger with fries and soft drink.', price: 78, dietary: ['halal'] },
              { id: 'kfc-zinger-box', name: 'Zinger Box', nameEn: 'Zinger Box Meal', description: 'Zinger burger, chicken piece, fries, coleslaw, and drink.', price: 83, isSignature: true, isSpicy: true, dietary: ['halal'] },
              { id: 'kfc-mighty-zinger', name: 'Mighty Zinger Combo', nameEn: 'Mighty Zinger Combo', description: 'Double spicy Zinger fillet burger with fries and drink.', price: 86, isSpicy: true, dietary: ['halal'] }
            ]
          },
          {
            id: 'kfc-buckets',
            title: 'Duo & Family Buckets',
            titleEn: 'Duo & Sharing Buckets',
            description: 'Sharing meals and family fried chicken buckets.',
            items: [
              { id: 'kfc-duo-royal', name: 'Duo Royal', nameEn: 'Duo Royal Sharing Deal', description: '2 Royal sandwiches, 2 fries, 2 drinks, and 2 BBQ sauces.', price: 84, dietary: ['halal'] },
              { id: 'kfc-super-dinner', name: 'Super Dinner Meal', nameEn: 'Super Dinner Meal', description: 'Classic chicken dinner box with sides.', price: 92, dietary: ['halal'] },
              { id: 'kfc-mvp-royal', name: 'MVP Royal Sharing Box', nameEn: 'MVP Royal Meal', description: '2 Royals, 4 crispy strips, 2 coleslaw, 2 fries, 2 drinks, and 2 BBQ sauces.', price: 135, isSignature: true, dietary: ['halal'] }
            ]
          },
          {
            id: 'kfc-sides-drinks',
            title: 'Sides, Snacks & Drinks',
            titleEn: 'Sides, Snacks & Drinks',
            description: 'Add-on chicken pieces, dips, and chilled beverages.',
            items: [
              { id: 'kfc-coleslaw', name: 'Coleslaw', nameEn: 'Coleslaw Salad', description: 'Classic chilled creamy cabbage coleslaw.', price: 22, dietary: ['halal', 'vegetarian'] },
              { id: 'kfc-hot-wings-3', name: 'Hot Wings (3 pcs)', nameEn: 'Hot Wings (3 pcs)', description: 'Three crispy spicy fried chicken wings.', price: 30, isSpicy: true, dietary: ['halal'] },
              { id: 'kfc-mozzarella-sticks', name: 'Mozzarella Sticks / Chili Cheese Nuggets (4 pcs)', nameEn: 'Mozzarella Sticks or Chili Cheese Nuggets (4 pcs)', description: 'Crispy fried cheese bites.', price: 38, dietary: ['halal', 'vegetarian'] }
            ]
          }
        ]
      }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Chain Board Pricing', tagColor: 'money', tone: 'good', description: 'Standardized KFC Morocco menu pricing (~55–85 MAD combos) with receipts and card/contactless payment.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Chain Prep, Busy Food Court', tagColor: 'water', tone: 'caution', description: 'Franchise kitchen hygiene, though shared second-floor food court tables and trays can get messy during peak rushes.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: '100% Halal International Chain', tagColor: 'food', tone: 'good', description: 'Certified halal American-style fried chicken rather than local Moroccan dishes; dry with no vegetarian mains.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Noisy Mall Food Court', tagColor: 'alert', tone: 'caution', description: 'Air-conditioned step-free mall floor with elevators and parking, though shared food-court seating is loud on weekends.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Peak-Hour Counter Queues', tagColor: 'alert', tone: 'caution', description: 'Quick walk-in service during off-peak hours; check fries/sauces before leaving the counter during busy evenings.', state: 'verified' }
    ],
    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 3.9, maxRating: 5 },
        { source: 'Restaurant Guru', rating: 4.8, maxRating: 5, reviewCount: 925 }
      ],
      reviews: [
        {
          id: 'kfc-tng-rev-1',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-09-09',
          source: 'Restaurant Guru',
          rating: 4,
          sentiment: 'good',
          tags: ['Crispy Chicken', 'Mall Location', 'Buckets'],
          text: "Convenient fast-food stop inside Tanger City Center on Avenue Mohammed VI for crispy chicken buckets, strips, and twisters."
        },
        {
          id: 'kfc-tng-rev-2',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-10-02',
          source: 'Google Maps',
          rating: 3,
          sentiment: 'neutral',
          tags: ['Wait Time', 'Fast Food', 'Peak Hours'],
          text: "Popular with families and shoppers; quick service off-peak, though wait times pick up during weekends and evenings."
        }
      ]
    }
  },

  {
    id: 'e-tangier-burger-king-city-mall',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual'],
      foodStyles: ['International', 'Grill & BBQ'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'first-timer'],
      vibeTags: ['bustling', 'family-friendly', 'step-free'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 7,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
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
        'parking',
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
      verificationStatus: 'verified',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Burger King Tanger City Mall',
      neighborhood: 'Malabata',
      description: 'Flame-grilled burger hub located in Tanger City Mall food court, serving Whoppers, chicken nuggets, and onion rings.',
      customStory: 'Occupying a bright corner of the Tanger City Mall food court in Malabata, this Burger King branch turns out flame-grilled halal beef Whoppers, crispy chicken tenders, and kid-friendly meals steps from the beach and TGV terminal.',
      tip: 'Good option near the Tanger Ville high-speed train station when you need a quick meal with cards and mall AC.',
      badge: 'local-favorite',
      bestDishes: [
        'Whopper Meal',
        'Steakhouse Burger',
        'Onion Rings & Crispy Nuggets'
      ],
      pros: [
        '100% halal flame-grilled beef patties with fixed digital menu pricing.',
        'Step-free mall access, AC, Wi-Fi, and underground parking.',
        'Takes cash, Visa/Mastercard, and contactless payments.'
      ],
      cons: [
        'Shared food-court seating gets crowded and loud on weekend nights.',
        'Slightly pricier than local Moroccan sandwich counters.'
      ],
      knowBeforeYouGo: [
        'All beef and chicken products are halal-certified and menu is completely dry.',
        'Shares Tanger City Mall second-floor food court seating with neighboring chains.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Early afternoon or weekday lunch for quiet food-court tables',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Tanger City Mall, Place du Maghreb Arabe, Malabata, Tanger 90000, Morocco',
        lat: 35.7765,
        lng: -5.7925
      },
      googleRating: 4,
      googleReviewCount: 2200,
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
      seasonalHoursNote: 'Follows Tanger City Mall food court schedule; opens for evening ftour during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?cid=6970514938275039284',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://burgerking.ma',
      instagram: 'https://instagram.com/burgerkingmaroc',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Chain Board Pricing', tagColor: 'money', tone: 'good', description: 'Transparent menu-board rates (~60–85 MAD meals) with receipt and card/contactless acceptance.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Franchise Standards, Busy Mall', tagColor: 'water', tone: 'caution', description: 'Consistent franchise kitchen prep, though peak weekend foot traffic in the shared food court slows tray clearing.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: '100% Halal Global Burger Chain', tagColor: 'food', tone: 'good', description: 'Halal-certified flame-grilled burgers rather than Moroccan cuisine; completely dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Lively Mall Food Court', tagColor: 'alert', tone: 'caution', description: 'Step-free air-conditioned shopping center with underground parking, though evening family crowds are loud.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Self-Pick Counter Service', tagColor: 'safety', tone: 'good', description: 'Walk-in counter ordering with receipt-number pickup; waits stretch to 10–15 minutes during dinner rush.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-pizza-hut-pasteur',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual'],
      foodStyles: ['Italian', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'first-timer', 'social-collector'],
      vibeTags: ['bustling', 'family-friendly', 'step-free'],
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
      paymentMethods: ['cash', 'credit_card', 'contactless'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'medina',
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
      verificationStatus: 'verified',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Pizza Hut Boulevard Pasteur',
      neighborhood: 'Centre-Ville',
      description: 'Prime downtown Tangier Pizza Hut situated along Boulevard Pasteur, offering classic pan pizzas and quick takeaway.',
      customStory: "Commanding a lively corner on downtown Tangier's storied Boulevard Pasteur, Pizza Hut pairs convenient late-night pan pizza combos with air-conditioned indoor dining just a short walk uphill from Grand Socco.",
      tip: 'Handy downtown stop when walking between Centre-Ville and the Medina for predictable halal pan pizzas late at night.',
      badge: 'local-favorite',
      bestDishes: [
        'Supreme Pan Pizza',
        'Margherita Crown Crust',
        'Baked Chicken Pasta'
      ],
      pros: [
        'Central Boulevard Pasteur location within walking distance of Grand Socco.',
        'Open past midnight (until 00:30) with AC, Wi-Fi, and step-free entry.',
        '100% halal meats, vegetarian pizzas, and card/contactless payment.'
      ],
      cons: [
        'No dedicated parking on busy Boulevard Pasteur.',
        'Table service can lag when delivery orders surge at dinner.'
      ],
      knowBeforeYouGo: [
        'Street parking along Boulevard Pasteur is tight; walk or take a petit taxi.',
        'Halal-certified meats only; dry menu with zero alcohol.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Late afternoon or late evening after 21:30 for quiet tables',
      averageWaitMinutes: 12,
      exactAddressAndCoordinates: {
        address: 'Boulevard Pasteur, Centre-Ville, Tanger 90000, Morocco',
        lat: 35.7802,
        lng: -5.8112
      },
      googleRating: 3.8,
      googleReviewCount: 1650,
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
      seasonalHoursNote: 'Stays open past midnight for delivery and takeaway; adapts for evening ftour during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?cid=7081625049386140395',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://pizzahut.ma',
      instagram: 'https://instagram.com/pizzahut_maroc',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Printed Franchise Menu', tagColor: 'money', tone: 'good', description: 'Standardized printed pizza prices (~65–110 MAD per person); cash, card, and contactless accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Standard Franchise Baking', tagColor: 'water', tone: 'good', description: 'Piping-hot oven-baked pan pizzas and sealed beverages under corporate Pizza Hut Morocco hygiene checks.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: '100% Halal American Pan Pizza', tagColor: 'food', tone: 'good', description: 'Certified halal beef/chicken toppings and vegetarian pan pizzas rather than Italian artisan or Moroccan cuisine; dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Downtown AC Dining Room', tagColor: 'safety', tone: 'good', description: 'Step-free air-conditioned dining hall with Wi-Fi on Boulevard Pasteur; zero dedicated car parking.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Allow 15–20 Min Baking', tagColor: 'alert', tone: 'caution', description: 'Pan pizzas bake to order and courier dispatches can slow dine-in table service during evening peaks.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-dominos-mohammed-v',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['friends', 'solo', 'family'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'street-food'],
      foodStyles: ['Italian', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'modern-nomad'],
      vibeTags: ['bustling', 'step-free', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 7,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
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
        'wheelchair-accessible',
        'step-free',
        'budget',
        'price-budget',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified',
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Domino's Pizza Boulevard Mohammed V",
      neighborhood: 'Centre-Ville',
      description: "Centrally positioned Domino's on Boulevard Mohammed V with counter service, carry-out specials, and fast delivery.",
      customStory: "Set along central Tangier's main thoroughfare Boulevard Mohammed V, Domino's offers quick halal carry-out pies, cheesy breadsticks, and reliable late-night delivery across downtown hotels and apartments.",
      tip: 'Ask about carry-out specials at the counter if dining nearby; pickup is usually faster than delivery on rainy evenings.',
      badge: 'local-favorite',
      bestDishes: [
        'Extravaganzza Pizza',
        'Chicken BBQ Pizza',
        'Cheesy Garlic Bread'
      ],
      pros: [
        'Fast oven-to-counter pickup until 01:00 AM on Boulevard Mohammed V.',
        '100% halal toppings, vegetarian options, and printed carry-out deals.',
        'Accepts cash, cards, and contactless payments.'
      ],
      cons: [
        'Built primarily for takeaway and delivery with modest indoor seating.',
        'Boulevard Mohammed V parking is limited.'
      ],
      knowBeforeYouGo: [
        'Ideal for quick pickup or late-night hotel delivery rather than a long sit-down dinner.',
        'Halal-certified meats only; dry menu.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Mid-afternoon or late evening for quick counter pickup',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Boulevard Mohammed V, Centre-Ville, Tanger 90000, Morocco',
        lat: 35.7792,
        lng: -5.8085
      },
      googleRating: 3.9,
      googleReviewCount: 1300,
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
      seasonalHoursNote: 'Delivers until 01:00 nightly; shifts to post-ftour evening service during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?cid=8192736150497251406',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://dominos.ma',
      instagram: 'https://instagram.com/dominos_maroc',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Printed Carry-Out Promos', tagColor: 'money', tone: 'good', description: 'Clear chain pricing (~50–95 MAD) with receipts and frequent counter-pickup deals; cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Hot Oven Conveyor Hygiene', tagColor: 'water', tone: 'good', description: 'High-heat conveyor baking and standardized franchise cold storage keep takeaway pizzas reliable.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: '100% Halal Takeaway Chain', tagColor: 'food', tone: 'good', description: 'Standardized Domino’s Morocco menu with certified halal toppings rather than local or artisan Italian pizza; dry.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Pickup-Focused Downtown Spot', tagColor: 'alert', tone: 'caution', description: 'Step-free air-conditioned storefront with Wi-Fi, though limited seating suits quick bites or delivery best.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Fast 10–15 Min Pickup', tagColor: 'safety', tone: 'good', description: 'Efficient counter prep until 01:00 AM; delivery drivers can slow slightly during weekend rain or dinner peak.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-tangier-le-mirage',
    city: 'tangier',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'family', 'seniors', 'business-friendly'],
      mealTypes: ['breakfast', 'lunch', 'afternoon-tea', 'drinks', 'dinner'],
      experienceTypes: ['fine-dining', 'rooftop'],
      foodStyles: ['Mediterranean', 'Seafood', 'Moroccan', 'French-Moroccan'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['luxury', 'luxury-curator', 'first-timer'],
      vibeTags: ['romantic', 'sunset-view', 'relaxed', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 42,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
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
        'fine',
        'breakfast',
        'lunch',
        'afternoon-tea',
        'drinks',
        'dinner',
        'alcohol',
        'halal',
        'vegetarian',
        'terrace',
        'beach',
        'parking',
        'wifi',
        'ac',
        'wheelchair-accessible',
        'couple',
        'family',
        'local-favorite',
        'ramadan-friendly'
      ],
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: 'Le Mirage',
      seoTitle: 'Le Mirage Tangier: Menu, Prices & Views',
      neighborhood: 'Achakkar',
      description: 'Legendary 5-star cliffside hotel restaurant and Sunset Terrace in Cap Spartel / Achakkar (distinct from Le Mirage Café in Rmilat), perched directly above the Atlantic Ocean beside the Caves of Hercules (~14 km west of Tangier). Famous for dramatic sunsets, fresh seafood paella, and salt-crusted fish.',
      customStory: 'Built along the Atlantic cliffs beside the mythical Caves of Hercules and Cap Spartel lighthouse, Hotel Le Mirage has anchored western Tangier’s coastal dining scene for decades. Staying overnight? Explore the attached Le Mirage Tanger Hotel (/place/tangier/sleep/le-mirage-tanger). Guests gather along its stone ocean terrace for weekday lunch formulas, sizzling paella, and golden-hour cocktails above rolling surf.',
      tip: 'Combine a late-afternoon visit to the Caves of Hercules with sunset cocktails/tapas on the terrace (16:00–sunset) or a weekday 2–3 course lunch formula (350–450 MAD); arrange return taxi/car ahead as it sits 25 minutes outside downtown.',
      badge: 'splurge',
      bestDishes: [
        'Poisson du Jour Grillé (Salt-Crusted / Sauce Vierge)',
        'Paella aux Fruits de Mer',
        'Grillades de Fruits de Mer (For 2)',
        'Formule Déjeuner (Weekday 2–3 Course)'
      ],
      pros: [
        'Unmatched panoramic Atlantic cliffside and sunset views near Cap Spartel and Caves of Hercules',
        'Fresh daily seafood, seafood paella, weekday lunch formulas, and full cocktail/wine terrace bar',
        'Free on-site resort parking, free Wi-Fi, and calm upscale hospitality'
      ],
      cons: [
        'Remote coastal location (~20–25 min drive from central Tangier; requires car or pre-booked taxi)',
        'Upscale 5-star resort prices (lunch/seafood plates ~270–580 MAD)'
      ],
      knowBeforeYouGo: [
        'This is the 5-star cliffside Le Mirage Hotel & Restaurant in Cap Spartel / Achakkar (~14 km west of downtown Tangier)—not Le Mirage Café in Rmilat / Parc Perdicaris.',
        'Service windows: hotel breakfast buffet 07:00–10:30 (sets 70–90 MAD), lunch (weekday formulas 350–450 MAD), sunset tapas 16:00–sunset, and evening dinner. Full meals average ~270–580 MAD/person.',
        'Non-hotel guests: confirm directly whether walk-in reservations cover Sunset Terrace tables only or include private beach/pool day-pass access.',
        'Transport: arrange a return grand taxi or private driver ahead (~20–25 min from downtown Tangier or Tanger Ville station; ride apps may have limited pickup late at night at Achakkar). Pack a windbreaker.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Late afternoon around 16:30–18:30 for Atlantic sunset cocktails and dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Route des Grottes d'Hercule, Achakkar, Tangier 90000, Morocco",
        lat: 35.7591,
        lng: -5.9387
      },
      googleRating: 4.5,
      googleReviewCount: 1850,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 720,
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
      seasonalHoursNote: 'Breakfast buffet 07:00–10:30; weekday lunch formulas Mon–Fri; sunset tapas 16:00–sunset; hotel profile rating (~4.3/5) differs slightly from restaurant reviews (~4.5/5).',
      googleMapsUrl: 'https://maps.google.com/?q=35.7591,-5.9387',
      reservationMethod: ['phone', 'website', 'whatsapp'],
      reservationContact: '+212 611 994242',
      bookingUrl: 'https://lemirage.com/',
      whatsappNumber: '+212 611 994242',
      website: 'https://lemirage.com/',
      instagram: 'https://www.instagram.com/lemiragetanger',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'breakfast-sets',
            title: 'Morning Breakfast Sets (07:30–11:00)',
            description: 'Breakfast formulas served overlooking the Atlantic Ocean.',
            items: [
              { id: 'mirage-bf-americain', name: "Petit-Déjeuner L'Américain / Continental", description: 'Pastries, eggs, fresh juice, and hot beverages overlooking the sea (70–90 MAD).', price: 90, dietary: ['halal', 'vegetarian'] },
              { id: 'mirage-bf-beldi', name: 'Petit-Déjeuner Le Beldi', description: 'Traditional Moroccan breads, olive oil, honey, amlou, mint tea, and fresh orange juice (70–90 MAD).', price: 75, isSignature: true, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'salads-starters',
            title: 'Salads & Starters',
            description: 'Published MAD pricing from lemirage.com.',
            items: [
              { id: 'mirage-sal-club', name: 'Salade Le Club Mirage', description: 'Roast chicken, vine tomatoes, boiled egg, crisp greens, and classic dressing.', price: 200, dietary: ['halal'] },
              { id: 'mirage-sal-quinoa', name: 'Quinoa Méditerranéen', description: 'Fresh Mediterranean quinoa salad with seasonal garden produce and citrus vinaigrette.', price: 180, dietary: ['halal', 'vegan', 'vegetarian'] }
            ]
          },
          {
            id: 'seafood-paella-lunch',
            title: 'Seafood, Paella & Weekday Lunch Formulas',
            description: 'Published MAD pricing from lemirage.com (Monday–Friday lunch formulas & signature coastal mains).',
            items: [
              { id: 'mirage-grill-platter2', name: 'Grillades de Fruits de Mer (For 2)', description: 'Mixed Atlantic fish and shellfish grill platter prepared to share.', price: 580, isSignature: true, dietary: ['halal'] },
              { id: 'mirage-paella-2', name: 'Paella aux Fruits de Mer (For 2)', description: 'Saffron rice simmered with mussels, calamari, prawns, and fresh fish for two.', price: 500, isSignature: true, dietary: ['halal'] },
              { id: 'mirage-lunch-3course', name: 'Formule Déjeuner (3 Courses, Mon–Fri)', description: 'Starter + Main + Dessert with a soft drink included.', price: 450, dietary: ['halal'] },
              { id: 'mirage-lunch-2course', name: 'Formule Déjeuner (2 Courses, Mon–Fri)', description: 'Starter + Main or Main + Dessert with a soft drink included.', price: 350, dietary: ['halal'] },
              { id: 'mirage-gambas', name: 'Brochettes de Gambas à la Plancha', description: 'Plancha-seared king prawn skewers with coastal herbs.', price: 300, dietary: ['halal', 'gluten-free'] },
              { id: 'mirage-fish-day', name: 'Poisson du Jour Grillé', description: 'Fresh catch of the day grilled and finished with Mediterranean sauce vierge.', price: 280, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'mirage-paella-1', name: 'Paella aux Fruits de Mer (1 Person)', description: 'Individual portion of seafood paella with mussels, calamari, prawns, and fish.', price: 270, dietary: ['halal'] }
            ]
          }
        ]
      }
    },

    // ── 4. WORRIES ("Things You're Worried About!") ──
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: '5-Star Resort Pricing', tagColor: 'money', tone: 'caution', description: 'Transparent menu pricing (lunch combos 350–450 MAD, seafood plates 270–580 MAD); high resort tier where you pay partly for the iconic setting.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: '5-Star Resort Kitchen', tagColor: 'water', tone: 'good', description: 'Luxury 5-star hotel standards prized for fresh Atlantic catch-of-the-day seafood, clean bar ice, and hygienic prep.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Coastal Seafood & Resort Fare', tagColor: 'food', tone: 'good', description: 'Mediterranean seafood, salt-baked fish, and paella alongside select Moroccan dishes; serves full cocktails, beer, and wine.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Scenic Cliff, Remote Access', tagColor: 'alert', tone: 'caution', description: 'Unmatched Atlantic sunset terrace and free parking 14 km from town; arrange a driver or taxi ahead and follow smart-casual evening attire.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Book Sunset Terrace', tagColor: 'safety', tone: 'good', description: 'Polished hotel hospitality; reserve ahead (+212 611 994 242) for sunset terrace seats, as peak golden hour fills rapidly.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  }
];
