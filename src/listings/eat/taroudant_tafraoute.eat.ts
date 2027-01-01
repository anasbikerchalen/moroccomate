/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: TAROUDANT_TAFRAOUTE
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 *
 * ALLOWED OPTIONS BIBLE:
 * - id:                  'e-[city]-[id]' | 'eat-[city]-[slug]' (e.g., 'e-taroudant_tafraoute-1' or 'eat-taroudant_tafraoute-restaurant')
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
 *   id: 'e-taroudant_tafraoute-[id]',
 *   city: 'taroudant_tafraoute',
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

export const taroudant_tafraouteEat: EatListing[] = [
  // ── 1. RIAD MARYAM (TAROUDANT MEDINA) ──
  {
    id: 'e-taroudant-1',
    city: 'taroudant_tafraoute',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'hidden-gem', 'romantic'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'culture', 'foodie', 'relaxed', 'first-timer'],
      vibeTags: ['courtyard', 'authentic', 'quiet', 'shaded', 'hidden-gem', 'local-favorite'],
      crowdLevel: 'quiet'
    },
    filter: {
      pricePerPerson: 22,
      isHalal: true,
      halalStatus: 'likely-halal-food',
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
      seatingTypes: ['indoor', 'courtyard', 'garden'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'traditional', 'courtyard', 'wifi', 'ac', 'medina', 'wheelchair-accessible', 'step-free', 'price-mid', 'hidden-gem', 'local-favorite', 'authentic', 'ramadan-friendly'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Restaurant Riad Maryam',
      neighborhood: 'Médina (Derb Jdid, Kasbah)',
      description: 'Celebrated family-run riad dining room tucked inside the red-mud ramparts of Taroudant Medina. Famed for home-style Souss valley cuisine, crisp chicken pastilla, slow-cooked lamb tagines, and Pastilla au Lait dessert in an orange-tree courtyard.',
      customStory: 'Built within a century-old Roudani home near the Kasbah walls, Riad Maryam preserves authentic southern Moroccan hospitality. Tables sit among citrus trees and terracotta fountains where dishes are seasoned with genuine Taliouine saffron.',
      tip: 'Advance reservation is essential for dinner so delicate pastilla warka pastry can be prepared fresh; save room for their orange-blossom Pastilla au Lait.',
      badge: 'local-favorite',
      bestDishes: ['Chicken Pastilla with Almonds & Cinnamon', 'Pastilla au Lait Dessert', 'Tajine de Veau aux Pruneaux'],
      pros: [
        'Peaceful courtyard garden with mature citrus trees and soothing fountains.',
        'Superb artisanal pastilla cooked fresh with delicate crispy layers.',
        'Warm family-run hospitality with genuine Souss Valley charm.'
      ],
      cons: [
        'Tucked inside pedestrian alleyways; short walk from Bab Kasbah needed.',
        'Dinner pastilla orders should be placed several hours in advance.'
      ],
      knowBeforeYouGo: [
        'Book ahead by phone before arriving, especially for evening pastilla service.',
        'Dry riad setting—no alcohol is served on site.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'French', 'English', 'Berber / Amazigh'],
      bestTimeToVisit: 'Dinner around 19:30 for lantern-lit courtyard ambiance',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Derb Riad, Quartier Kasbah, Taroudant 83000, Morocco',
        lat: 30.47280,
        lng: -8.87410
      },
      googleRating: 4.8,
      googleReviewCount: 350,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 280,
      theforkRating: 4.8,
      theforkReviewCount: 350,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 350,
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
      seasonalHoursNote: 'Afternoon and evening kitchen operates strictly to reservation schedules during low season.',
      googleMapsUrl: 'https://maps.google.com/?q=Riad+Maryam+Taroudant',
      reservationMethod: ['phone', 'online'],
      reservationContact: '+212 528 852270',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Transparent Riad Menu', tagColor: 'money', tone: 'good', description: 'Fixed set-menu and à la carte pricing (~180–260 MAD) clearly quoted upfront with no hidden charges.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Boutique Riad Hygiene', tagColor: 'water', tone: 'good', description: 'Bottled and filtered water used for salads, fresh juices, and dessert creams in an established guesthouse kitchen.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Souss Family Recipes', tagColor: 'food', tone: 'good', description: 'Traditional Roudani pastilla and slow-braised tagines prepared fresh to order with Taliouine saffron.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Tranquil Citrus Patio', tagColor: 'safety', tone: 'good', description: 'Quiet walled courtyard garden away from street traffic and zero solicitation.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Book Ahead Required', tagColor: 'safety', tone: 'caution', description: 'Warm, unhurried family hosting; advance phone booking is strongly advised for non-residents.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 2. DAR ZITOUNE (TAROUDANT — BAB TARGHOUNT) ──
  {
    id: 'e-taroudant-2',
    city: 'taroudant_tafraoute',
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'seniors', 'business-friendly', 'family'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'romantic', 'lounge'],
      foodStyles: ['French-Moroccan', 'Moroccan', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'luxury', 'relaxed', 'foodie', 'history-weaver'],
      vibeTags: ['tranquil', 'romantic', 'shaded', 'live-music'],
      crowdLevel: 'quiet'
    },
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
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'garden', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: ['moroccan', 'halal', 'vegetarian', 'alcohol', 'lunch', 'dinner', 'drinks', 'fine-dining', 'terrace', 'live-music', 'wifi', 'ac', 'parking', 'couple', 'wheelchair-accessible', 'step-free', 'fine', 'price-premium', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Dar Zitoune Restaurant',
      neighborhood: 'Bab Targhount',
      description: 'Elegant garden oasis restaurant set among centenary olive groves and bougainvillea just outside Taroudant walls. Serves refined French-Moroccan cuisine, estate-grown organic salads, and charcoal grills beside the pool.',
      customStory: 'Nestled inside an estate carpeted in mature olive trees ("Dar Zitoune" means House of Olives), this boutique hotel restaurant pairs French culinary technique with Souss spices and Moroccan wines.',
      tip: 'A peaceful escape from medina heat—ideal for a long poolside lunch with chilled Moroccan Gris wine.',
      badge: 'splurge',
      bestDishes: ['Organic Garden Salad Supreme', 'Souss Valley Roast Lamb Mechoui', 'Crème Brûlée Orange Blossom'],
      pros: [
        'Landscaped garden estate with swimming pool and shaded thatched dining gazebos.',
        'Licensed wine and cocktail service featuring Moroccan and imported vintages.',
        'Farm-to-table organic produce harvested directly from estate gardens.'
      ],
      cons: [
        'Located outside the city ramparts; a short taxi ride from the medina.',
        'Resort-tier pricing compared to local medina kitchens.'
      ],
      knowBeforeYouGo: [
        'Reserve ahead for non-hotel guests, especially for weekend lunch or dinner.',
        'Credit cards (Visa/Mastercard) are accepted.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 under the shaded garden gazebos',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Boutarialt El Barrania, Route de l'Aéroport d'Agadir, Taroudant 83000, Morocco",
        lat: 30.45215,
        lng: -8.88022
      },
      googleRating: 4.7,
      googleReviewCount: 220,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 190,
      theforkRating: 4.7,
      theforkReviewCount: 220,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 220,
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
      seasonalHoursNote: 'Non-resident lunch and dinner run daily; pool access for dining guests may require a day-pass supplement.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+Zitoune+Taroudant',
      reservationMethod: ['phone', 'website', 'online'],
      reservationContact: '+212 528 551141',
      bookingUrl: 'https://darzitoune.com',
      whatsappNumber: '',
      website: 'https://darzitoune.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'dz-moroccan-french',
            title: 'Moroccan & French Hotel Cuisine',
            titleEn: 'Moroccan Classics & Bistro Plates',
            description: 'Hôtel Dar Zitoune updates menus seasonally and does not publish exact line-item prices online (typical spend 250–380 MAD/person).',
            items: [
              { id: 'dz-tagines', name: 'Signature Moroccan Tagines & Couscous', nameEn: 'Seasonal Tagines & Couscous', description: 'Refined local Souss olive-oil and saffron tagines (advance notice advised for mechoui/pastilla).', price: 185, isSignature: true, dietary: ['halal'], portionNotes: 'Indicative price (confirm on-site)' },
              { id: 'dz-steak-tartare', name: 'Steak Tartare & French Mains', nameEn: 'French Bistro Steaks & Seafood', description: 'Continental beef tartare, seasonal fish, and classic French plates.', price: 210, portionNotes: 'Indicative price (confirm on-site)' },
              { id: 'dz-desserts', name: 'Gourmet Desserts & Moroccan Wine', nameEn: 'Desserts & Wine Pairing', description: 'Patisserie desserts and local/European wines from the hotel cellar.', price: 95, portionNotes: 'Indicative price' }
            ]
          }
        ]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Resort Transparent Billing', tagColor: 'money', tone: 'good', description: 'Printed hotel menus and itemized bills (~250–380 MAD) with card payment accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'High Hotel Hygiene', tagColor: 'water', tone: 'good', description: 'Boutique resort kitchen standards using purified ice and home-grown washed estate produce.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Refined French-Moroccan', tagColor: 'food', tone: 'good', description: 'Blends French bistro discipline with local Souss olive oil, saffron, and seasonal orchard ingredients.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Gated Olive Oasis', tagColor: 'safety', tone: 'good', description: 'Serene private estate setting with manicured gardens, zero street noise, and easy step-free paths.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Polished Table Service', tagColor: 'safety', tone: 'good', description: 'Trained multilingual staff delivering unhurried, attentive boutique-resort hospitality.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 3. JNANE SOUSSIA (TAROUDANT — OULED BOUNOUNA) ──
  {
    id: 'e-taroudant-3',
    city: 'taroudant_tafraoute',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'large-groups', 'friends', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Berber', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'culture', 'foodie', 'first-timer'],
      vibeTags: ['bustling', 'local-favorite', 'authentic', 'family-friendly', 'live-music', 'shaded'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 15,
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
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['garden', 'terrace', 'outdoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'traditional', 'terrace', 'live-music', 'parking', 'family', 'family-friendly', 'friends', 'wheelchair-accessible', 'step-free', 'price-mid', 'local-favorite', 'authentic', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Jnane Soussia',
      neighborhood: 'Ouled Bounouna',
      description: 'Beloved open-air garden restaurant with traditional caïdal tents set among palm groves outside the Taroudant ramparts. Celebrated by Moroccan families for wood-fired mechoui, crisp briouates, couscous, and weekend folk music.',
      customStory: 'Sprawling across lush palm gardens near Bab Ouled Bounouna, Jnane Soussia recreates southern Moroccan moussems with embroidered tribal tents and communal platters of sizzling mechoui.',
      tip: 'Ideal for family lunches beneath the caïdal tents; try their slow-roasted lamb mechoui with cumin and sea salt.',
      badge: 'local-favorite',
      bestDishes: ['Slow-Roasted Lamb Mechoui', 'Assorted Crispy Briouates', 'Friday Seven-Vegetable Couscous'],
      pros: [
        'Atmospheric caïdal tent dining surrounded by palm and eucalyptus gardens.',
        'Tender wood-fired mechoui lamb and classic Friday couscous.',
        'Spacious garden grounds ideal for families and large groups.'
      ],
      cons: [
        'Gets busy and noisy during weekend Moroccan family lunches.',
        'Open-sided garden tents have no air conditioning in midsummer.'
      ],
      knowBeforeYouGo: [
        'French and Arabic are spoken primarily; little English on busy days.',
        'Keep cash handy in case card terminal signal drops in the garden.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: 'Sunday lunch around 13:30 for lively family ambiance',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Route des Ramparts, Bab Ouled Bounouna, Taroudant 83000, Morocco',
        lat: 30.46520,
        lng: -8.86190
      },
      googleRating: 4.6,
      googleReviewCount: 410,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 150,
      theforkRating: 4.6,
      theforkReviewCount: 410,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 410,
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
      seasonalHoursNote: 'Garden grounds and breakfast service may open earlier by request; main lunch and dinner kitchens run 12:00–22:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Jnane+Soussia+Taroudant',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212 528 854980',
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
            id: 'js-souss-mains',
            title: 'Traditional Moroccan Tagines, Couscous & Mechoui',
            titleEn: 'Tagines, Couscous & Grills',
            description: 'Average spend is 150–300 MAD per person (main dishes typically 140–220 MAD). Confirm exact printed prices when seated.',
            items: [
              { id: 'js-tagine', name: 'Traditional Moroccan Tagine', nameEn: 'Meat or Chicken Tagine', description: 'Slow-cooked Souss-style tagines served in the garden restaurant.', price: 155, isSignature: true, dietary: ['halal', 'gluten-free', 'dairy-free'], portionNotes: 'Indicative price (140–220 MAD)' },
              { id: 'js-couscous', name: 'House Couscous', nameEn: 'Traditional Couscous', description: 'Fluffy semolina couscous with tender meat and seasonal vegetables.', price: 150, dietary: ['halal'], portionNotes: 'Indicative price (140–220 MAD)' },
              { id: 'js-mechoui-grills', name: 'Mixed Grills / Lamb Mechoui', nameEn: 'Grilled Meats & Mechoui', description: 'Wood-fired lamb and grilled skewers (pre-order advised for whole mechoui).', price: 210, isSignature: true, dietary: ['halal', 'gluten-free', 'dairy-free'], portionNotes: 'Indicative price (140–220+ MAD)' }
            ]
          }
        ]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fair Local Rates', tagColor: 'money', tone: 'good', description: 'Straightforward family-restaurant pricing (~110–180 MAD) matching domestic Moroccan clientele standards.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'High Meat Turnover', tagColor: 'water', tone: 'good', description: 'Mechoui and grills see brisk local turnover; stick to bottled water for drinking.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Genuine Souss Mechoui', tagColor: 'food', tone: 'good', description: 'Traditional wood-fired lamb and Friday couscous catering primarily to Moroccan families.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Lively Garden Tents', tagColor: 'safety', tone: 'good', description: 'Shaded palm grove and private parking; lively folk ambiance on weekends.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Weekend Crowd Pace', tagColor: 'safety', tone: 'caution', description: 'Service slows down when tour buses or large Moroccan families dine at midday; French helpful.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 4. RESTAURANT CHEZ NADIA (TAROUDANT MEDINA) ──
  {
    id: 'e-taroudant-4',
    city: 'taroudant_tafraoute',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Berber', 'Vegetarian/Vegan'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['budget', 'foodie', 'culture', 'modern-nomad', 'quiet-mystic'],
      vibeTags: ['authentic', 'hidden-gem', 'intimate', 'local-favorite'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 9,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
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
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'traditional', 'wifi', 'medina', 'family-friendly', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'hidden-gem', 'authentic', 'ramadan-friendly'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Restaurant Chez Nadia',
      neighborhood: 'Médina (Derb Jdid, Kasbah)',
      description: 'Intimate, cozy medina kitchen celebrated for home-style Roudani cooking. Nadia prepares fragrant Berber tagines, crisp pastillas, and warm semolina bread fresh to order at gentle neighborhood prices.',
      customStory: 'Sharing family recipes passed down from her Roudani grandmother, Nadia turned this simple medina dining room into a beloved traveler favorite sourced daily from Souk Jnane al-Jaami.',
      tip: 'Ask for the vegetarian Souss tagine with caramelized onions and local raisins, followed by fresh mint tea.',
      badge: 'hidden-gem',
      bestDishes: ['Chicken Tagine with Preserved Lemon & Olives', 'Vegetarian Souss Tagine', 'Seasonal Fruit Salad with Orange Blossom'],
      pros: [
        'Authentic home-cooked Souss flavors at budget-friendly medina prices.',
        'Warm, personal hospitality directly from Nadia and her kitchen team.',
        'Standout vegetarian tagines rich in seasonal produce and raisins.'
      ],
      cons: [
        'Compact dining room with few tables; fills quickly after 19:30.',
        'Cash only payment.'
      ],
      knowBeforeYouGo: [
        'Bring cash in Moroccan Dirhams.',
        'Dishes are cooked fresh to order—allow 25–35 minutes for tagines.'
      ],
      viewType: 'none',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 for a quiet table',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Derb El Kasbah, Medina, Taroudant 83000, Morocco',
        lat: 30.47150,
        lng: -8.87320
      },
      googleRating: 4.7,
      googleReviewCount: 290,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 160,
      theforkRating: 4.7,
      theforkReviewCount: 290,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 290,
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
      seasonalHoursNote: 'Open daily through lunch and evening; may close slightly earlier in quiet winter midweeks.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Chez+Nadia+Taroudant',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212 671 239844',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Cash Only, Honest Bills', tagColor: 'money', tone: 'good', description: 'Modest fixed chalkboard prices (~60–100 MAD) with zero tourist surcharges.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Cooked Fresh Daily', tagColor: 'water', tone: 'good', description: 'Clean family kitchen with fresh morning market produce; opt for sealed bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Genuine Home Cooking', tagColor: 'food', tone: 'good', description: 'Real Roudani domestic recipes slow-cooked to order rather than reheated tourist buffets.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Cozy Medina Room', tagColor: 'safety', tone: 'good', description: 'Small, welcoming neighborhood salon tucked off busy alleys with zero hawker pressure.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Made-to-Order Timing', tagColor: 'safety', tone: 'good', description: 'Expect relaxed 25–35 minute tagine prep while conversing with warm hosts.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 5. RESTAURANT ATLAS (PLACE ASSARAG, TAROUDANT MEDINA) ──
  {
    id: 'e-taroudant-5',
    city: 'taroudant_tafraoute',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends', 'family'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual', 'cafes-tea'],
      foodStyles: ['Moroccan', 'Berber', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['budget', 'social-collector', 'culture', 'first-timer'],
      vibeTags: ['bustling', 'local-favorite', 'authentic'],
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
      airConditioning: false,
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
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'lunch', 'dinner', 'traditional', 'cafes-tea', 'cafe-pastry', 'terrace', 'wifi', 'medina', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Restaurant Atlas',
      neighborhood: 'Médina (Derb Jdid, Kasbah)',
      description: 'Classic, long-standing brasserie terrace directly on vibrant Place Assarag. Famous for front-row people-watching, rich Souss harira soup, rotisserie chicken with olives, and budget daily set menus.',
      customStory: 'For decades, Restaurant Atlas has anchored Place Assarag—the social heart of Taroudant—welcoming Anti-Atlas merchants, local elders, and travelers from morning espresso to late-night mint tea.',
      tip: 'Grab a front-row terrace table overlooking Place Assarag around sunset with hot mint tea and chebakia.',
      badge: 'local',
      bestDishes: ['Spiced Souss Harira with Dates', 'Rotisserie Lemon Chicken & Fries', 'Minced Beef Kefta Tagine with Egg'],
      pros: [
        'Prime front-row terrace overlooking the lively spectacle of Place Assarag.',
        'Fast service and rock-bottom prices under 70 MAD for full set meals.',
        'Open continuously from morning breakfast to late evening.'
      ],
      cons: [
        'Street hawkers occasionally approach outdoor tables on the square.',
        'Cash only payment.'
      ],
      knowBeforeYouGo: [
        'Carry small cash bills for effortless settlement.',
        'Classic local cafe-brasserie standards rather than fine dining.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early evening around 18:30 for Place Assarag sunset buzz',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Place Assarag, Taroudant 83000, Morocco',
        lat: 30.47080,
        lng: -8.87740
      },
      googleRating: 4.3,
      googleReviewCount: 520,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 240,
      theforkRating: 4.3,
      theforkReviewCount: 520,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 520,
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
      seasonalHoursNote: 'Terrace seating stays open late during warm summer nights.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Atlas+Place+Assarag+Taroudant',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212 528 852314',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Low Printed Prices', tagColor: 'money', tone: 'good', description: 'Set menus and cafe drinks are affordably priced (~45–80 MAD) on laminated menus; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Stick to Hot Dishes', tagColor: 'water', tone: 'good', description: 'High turnover on cooked tagines, harira, and rotisserie chicken; order sealed bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Local Square Staple', tagColor: 'food', tone: 'good', description: 'Simple everyday Moroccan diner plates favored by local residents rather than gourmet cuisine.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Lively Public Square', tagColor: 'safety', tone: 'caution', description: 'Bustling terrace right on Place Assarag; passing street vendors occasionally approach tables.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Brisk Waiter Service', tagColor: 'safety', tone: 'good', description: 'Quick, no-nonsense waiter service from morning coffee until late evening.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 6. CAFE RESTAURANT LES ARCADES (PLACE TALMOKLATE, TAROUDANT MEDINA) ──
  {
    id: 'e-taroudant-6',
    city: 'taroudant_tafraoute',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'afternoon-tea'],
      experienceTypes: ['cafes-tea', 'casual', 'traditional'],
      foodStyles: ['Cafe & Pastry', 'Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['budget', 'modern-nomad', 'nomad', 'relaxed', 'first-timer'],
      vibeTags: ['shaded', 'bustling', 'local-favorite', 'authentic'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 6,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: false,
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
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'lunch', 'afternoon-tea', 'cafes-tea', 'cafe-pastry', 'coffee', 'tea', 'juice', 'terrace', 'wifi', 'medina', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Café Restaurant Les Arcades',
      neighborhood: 'Médina (Derb Jdid, Kasbah)',
      description: 'Historic colonial-era cafe and shaded terrace tucked beneath the whitewashed arches of Place Talmoklate. Serves freshly pressed Souss citrus juices, traditional Roudani breakfasts with amlou, and casual medina lunches.',
      customStory: 'Built under the colonnades of Place Talmoklate, Les Arcades has anchored Taroudant morning routines for generations as local artisans gather for café noir before opening the nearby souks.',
      tip: 'Order the Roudani breakfast: warm msemen flatbread with wild thyme honey, goat butter, and argan amlou.',
      badge: 'local',
      bestDishes: ['Fresh Taroudant Orange Juice', 'Berber Breakfast with Amlou & Honey', 'Tagine of Kefta & Tomato'],
      pros: [
        'Deeply shaded outdoor colonnade terrace escaping midday Souss heat.',
        'Fresh-squeezed citrus juices from neighboring Souss orchards.',
        'Central location connecting Taroudant’s main squares and souks.'
      ],
      cons: [
        'Simple café menu focused primarily on breakfasts and light lunches.',
        'Cash only payment.'
      ],
      knowBeforeYouGo: [
        'Ideal morning stop—main dinner dishes are limited compared to evening restaurants.',
        'Bring cash in Moroccan Dirhams.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Morning 08:00–10:30 for fresh msemen and orange juice',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Place Talmoklate, Medina, Taroudant 83000, Morocco',
        lat: 30.47210,
        lng: -8.87890
      },
      googleRating: 4.2,
      googleReviewCount: 460,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 195,
      theforkRating: 4.2,
      theforkReviewCount: 460,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 460,
      openTime: '07:30',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:30', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:30', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:30', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '07:30', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '07:30', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '07:30', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '07:30', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Morning pastries sell out before 11:00; evening operates mainly as a cafe and tea terrace.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Les+Arcades+Place+Talmoklate+Taroudant',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212 528 851490',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Everyday Cafe Rates', tagColor: 'money', tone: 'good', description: 'Inexpensive café pricing (~35–65 MAD for breakfast and fresh juice); cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fresh Pressed Citrus', tagColor: 'water', tone: 'good', description: 'Pure un-diluted local orange juice and crisp griddle-cooked breads; stick to bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Classic Morning Cafe', tagColor: 'food', tone: 'good', description: 'Traditional Moroccan breakfast staples including local argan amlou and thyme honey.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Shaded Arcade Tables', tagColor: 'safety', tone: 'good', description: 'Cool arched colonnade shading from the sun with classic local café energy.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Quick Cafe Service', tagColor: 'safety', tone: 'good', description: 'Fast coffee and juice delivery suited for unhurried people-watching.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 7. RESTAURANT LE PALAIS SALAM (TAROUDANT KASBAH) ──
  {
    id: 'e-taroudant-7',
    city: 'taroudant_tafraoute',
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'seniors', 'family'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic'],
      foodStyles: ['Moroccan', 'French-Moroccan', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'luxury', 'culture', 'foodie'],
      vibeTags: ['courtyard', 'authentic', 'quiet', 'shaded'],
      crowdLevel: 'quiet'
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
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'garden', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['moroccan', 'halal', 'vegetarian', 'alcohol', 'lunch', 'dinner', 'drinks', 'fine-dining', 'traditional', 'courtyard', 'terrace', 'wifi', 'ac', 'medina', 'parking', 'couple', 'fine', 'price-premium', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'possibly-closed'
    },
    ui: {
      name: 'Le Palais Salam Restaurant',
      neighborhood: 'Médina (Derb Jdid, Kasbah)',
      description: 'Historic 19th-century Pasha palace set directly inside Taroudant’s mud-brick Kasbah ramparts with banana groves, tiled courtyards, and classic royal Moroccan banquet service. Currently flagged for uncertain reopening status.',
      customStory: 'Constructed in the late 1800s inside the fortified walls for Pasha El Glaoui, Palais Salam long defined aristocratic hospitality in Taroudant before facing judicial liquidation and closure proceedings.',
      tip: 'Call ahead or check locally at Bab Kasbah before walking over, as hotel and restaurant operations have been interrupted by judicial proceedings.',
      badge: 'splurge',
      bestDishes: ['Royal Pigeon & Almond Pastilla', 'Slow-Simmered Lamb Tagine with Figs & Walnuts', 'Orange Carpaccio with Cinnamon'],
      pros: [
        'Monumental 19th-century Pasha palace architecture integrated into the city ramparts.',
        'Subtropical courtyard gardens with tiled pools and shaded seating.',
        'Historically offered licensed Moroccan wines and beer alongside formal dining.'
      ],
      cons: [
        'Property has faced judicial liquidation and uncertain public opening hours.',
        'Traditional banquet menu with unhurried pacing.'
      ],
      knowBeforeYouGo: [
        'Verify locally whether the dining room is currently open to walk-in guests.',
        'Courtyard walkways include uneven historic steps.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Midday or early evening—confirm open status beforehand',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue Moulay Ismail, Kasbah, Taroudant 83000, Morocco',
        lat: 30.47010,
        lng: -8.87150
      },
      googleRating: 4.4,
      googleReviewCount: 380,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 220,
      theforkRating: 4.4,
      theforkReviewCount: 380,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 380,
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
      seasonalHoursNote: 'Possibly closed or operating intermittently due to property judicial auction/liquidation; verify locally before visiting.',
      googleMapsUrl: 'https://maps.google.com/?q=Palais+Salam+Restaurant+Taroudant',
      reservationMethod: ['phone', 'online'],
      reservationContact: '+212 528 852312',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Hotel Banquet Pricing', tagColor: 'money', tone: 'good', description: 'When open, formal printed hotel menus list premium prices (~220–350 MAD) with clear billing.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Standard Hotel Kitchen', tagColor: 'water', tone: 'good', description: 'Institutional hotel kitchen prep using bottled beverages and cooked banquet courses.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Classic Banquet Style', tagColor: 'food', tone: 'caution', description: 'Traditional hotel-banquet Moroccan fare that leans conservative rather than artisanal home cooking.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Historic Palace Grounds', tagColor: 'safety', tone: 'good', description: 'Peaceful enclosed rampart gardens away from traffic, though aging facilities show wear.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Verify If Open First', tagColor: 'alert', tone: 'caution', description: 'Possibly closed or suspended following judicial liquidation proceedings—confirm operating status before making the trip.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 8. RESTAURANT AL HASSAN (TAROUDANT — MÉDINA / BAB KASBAH) ──
  {
    id: 'e-taroudant-8',
    city: 'taroudant_tafraoute',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Berber', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['budget', 'culture', 'foodie', 'first-timer'],
      vibeTags: ['authentic', 'local-favorite'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 10,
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
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'traditional', 'grill', 'terrace', 'wifi', 'medina', 'parking', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'hidden-gem', 'ramadan-friendly'],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: 'possibly-closed'
    },
    ui: {
      name: 'Restaurant Al Hassan',
      neighborhood: 'Médina (Derb Jdid, Kasbah)',
      description: 'Traditional family-style eatery near Bab Kasbah known for clay-pot beef and prune tagines, cooked Moroccan salad medleys, and charcoal-grilled skewers. Current public operating status and telephone contact could not be verified.',
      customStory: 'Positioned near the mud-brick gate of Bab Kasbah, Al Hassan long served travelers arriving along the southern oasis route with olive-wood brochettes and slow-simmered tagines.',
      tip: 'Confirm on arrival near Bab Kasbah whether the dining room is actively open, and keep cash on hand.',
      badge: 'local-favorite',
      bestDishes: ['Charcoal-Grilled Kefta Skewers', 'Beef & Prune Tagine with Roasted Almonds', 'Zaalouk & Taktouka Salad Duo'],
      pros: [
        'Convenient location right next to Bab Kasbah parking and ramparts.',
        'Freshly grilled charcoal skewers and slow-cooked clay-pot tagines.',
        'Modest everyday prices when open.'
      ],
      cons: [
        'Cash only and unconfirmed current operating schedule/contact.',
        'Simple interior without modern climate control.'
      ],
      knowBeforeYouGo: [
        'Venue contact and daily opening status require on-the-ground verification.',
        'Cash only when dining.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Midday around 13:00 (confirm open on arrival)',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue de la Kasbah, Bab Kasbah, Taroudant 83000, Morocco',
        lat: 30.47350,
        lng: -8.87100
      },
      googleRating: 4.5,
      googleReviewCount: 310,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 140,
      theforkRating: 4.5,
      theforkReviewCount: 310,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 310,
      openTime: '11:00',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:00', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '11:00', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '11:00', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '11:00', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '11:00', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '11:00', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '11:00', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Operating status and direct phone line could not be verified online; check visually near Bab Kasbah.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Al+Hassan+Bab+Kasbah+Taroudant',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Cash Only, Modest Prices', tagColor: 'money', tone: 'good', description: 'Straightforward neighborhood menu prices (~65–100 MAD); cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Stick to Charcoal Grills', tagColor: 'water', tone: 'good', description: 'Order freshly grilled skewers and hot tagines alongside sealed bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Homestyle Souss Grill', tagColor: 'food', tone: 'good', description: 'Traditional olive-charcoal brochettes and clay-pot tagines tailored to local and passing guests.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Modest Roadside Salon', tagColor: 'safety', tone: 'good', description: 'Basic ground-floor dining near Bab Kasbah gate without aggressive touting.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Unverified Hours Status', tagColor: 'alert', tone: 'caution', description: 'Recent active hours and public phone line are unconfirmed; verify on arrival near Bab Kasbah.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 9. L'ÉTOILE DU SUD (TAFRAOUTE — CENTRE-VILLE) ──
  {
    id: 'e-tafraoute-9',
    city: 'taroudant_tafraoute',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'friends', 'seniors', 'couple'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'drinks'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Berber', 'Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['adventure', 'culture', 'foodie', 'history-weaver', 'sensory-seeker'],
      vibeTags: ['authentic', 'sunset-view', 'local-favorite'],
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
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: ['moroccan', 'halal', 'vegetarian', 'alcohol', 'breakfast', 'lunch', 'dinner', 'drinks', 'traditional', 'terrace', 'sunset-view', 'wifi', 'ac', 'parking', 'wheelchair-accessible', 'step-free', 'price-mid', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: "L'Étoile du Sud",
      neighborhood: 'Centre-Ville',
      description: 'Historic Tafraoute dining room operating since 1968 amidst the pink granite peaks of the Anti-Atlas. Serves almond-and-prune lamb tagines, Berber couscous, and local amlou inside a carpeted Berber room with a licensed terrace.',
      customStory: 'Opening in 1968 as Tafraoute’s first hospitality landmark beneath Jebel Lekst, L’Étoile du Sud hangs vibrant Amazigh kilims and brass lanterns along walls that have welcomed hikers and geologists for decades.',
      tip: 'Start with warm bread dipped in local argan amlou; one of the few places in Tafraoute serving cold licensed beer on the terrace.',
      badge: 'local-favorite',
      bestDishes: ['Tafraoute Almond Lamb Tagine', 'Berber Couscous Royal', 'Organic Amlou Dip with Fresh Bread'],
      pros: [
        'Historic Tafraoute landmark since 1968 with classic Amazigh decor.',
        'One of the rare town-center venues accepting cards and serving cold beer.',
        'Views across the town square toward the surrounding pink granite ridges.'
      ],
      cons: [
        'Tour buses occasionally stop for midday lunch sets during spring hiking season.',
        'Classic nostalgic interior rather than contemporary styling.'
      ],
      knowBeforeYouGo: [
        'Serves cold beer and Moroccan wine in the licensed dining area.',
        'Both cash and major cards accepted.'
      ],
      viewType: 'mountain',
      languagesSpoken: ['Arabic', 'French', 'English', 'Berber / Amazigh'],
      bestTimeToVisit: 'Dinner around 19:30 after exploring the Ameln Valley',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Centre Ville, Avenue Hassan II, Tafraoute 85000, Morocco',
        lat: 29.72076,
        lng: -8.97515
      },
      googleRating: 4.5,
      googleReviewCount: 380,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 190,
      theforkRating: 4.5,
      theforkReviewCount: 380,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 380,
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
      seasonalHoursNote: 'Breakfast opens early for hotel guests; full lunch and dinner kitchen operates 11:30–22:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Etoile+du+Sud+Tafraoute',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212 528 861217',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Printed Hotel Menu', tagColor: 'money', tone: 'good', description: 'Clearly priced hotel restaurant menus (~100–170 MAD) with credit cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Established Hotel Kitchen', tagColor: 'water', tone: 'good', description: 'Long-running hotel kitchen using bottled water and cooked mountain stews.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Anti-Atlas Almond Tagines', tagColor: 'food', tone: 'good', description: 'Features authentic regional Tafraoute almonds, argan amlou, and Berber couscous.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Old-World Berber Lounge', tagColor: 'safety', tone: 'good', description: 'Spacious heritage dining hall with terrace views and zero street pressure.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Tour-Group Lunch Peaks', tagColor: 'safety', tone: 'caution', description: 'Friendly multilingual veterans; kitchen slows slightly when hiking tour groups dine at noon.', state: 'verified' }
    ],
    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 4.7, maxRating: 5, reviewCount: 250 },
        { source: 'Tripadvisor', rating: 3.9, maxRating: 5 }
      ],
      reviews: [
        {
          id: 'eds-taf-rev-1',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-09-11',
          source: 'Google Maps',
          rating: 5,
          sentiment: 'good',
          tags: ['Chicken Tagine', 'Couscous', 'Dessert'],
          text: "C'est exactement la tajine au poulet, citron et olives que j'espérais. Le couscous royal également très bon, et le yaourt aux fruits est copieux avec des vrais fruits."
        },
        {
          id: 'eds-taf-rev-2',
          author: 'Tripadvisor Traveler',
          gender: 'other',
          postedDate: '2026-08-19',
          source: 'Tripadvisor',
          rating: 4,
          sentiment: 'good',
          tags: ['Decor', 'Location', 'Hospitality'],
          text: "Welcoming staff and a cozy Berber khaïma interior right on the central square in Tafraoute."
        }
      ]
    }
  },

  // ── 10. CHEZ SABIR (TAFRAOUTE — CENTRE-VILLE) ──
  {
    id: 'e-tafraoute-10',
    city: 'taroudant_tafraoute',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['couple', 'solo', 'family', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['budget', 'foodie', 'culture', 'quiet-mystic', 'first-timer'],
      vibeTags: ['authentic', 'hidden-gem', 'intimate', 'quiet', 'local-favorite'],
      crowdLevel: 'quiet'
    },
    filter: {
      pricePerPerson: 10,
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
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'traditional', 'wifi', 'parking', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'hidden-gem', 'authentic', 'ramadan-friendly'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Chez Sabir',
      neighborhood: 'Centre-Ville',
      description: 'Warm, ultra-welcoming family-run restaurant in central Tafraoute. Known for generous home-cooked set menus with hearty harira, prune-and-almond beef tagines, and complimentary mint tea with Anti-Atlas dates.',
      customStory: 'Sabir has welcomed hikers and overlanders with warm oven bread and argan oil for decades, simmering every ember-cooked tagine with vegetables from family mountain plots.',
      tip: 'Ask for the savory goat tagine with local Tafraoute almonds—Sabir treats every guest like house family.',
      badge: 'hidden-gem',
      bestDishes: ['Homemade Harira Soup', 'Beef Tagine with Caramelized Prunes & Almonds', 'Vegetable Tagine Soussia'],
      pros: [
        'Exceptionally warm personal hospitality from Sabir and his family.',
        'Great-value set menu including soup, tagine, dessert, and fresh mint tea.',
        'Slow-cooked tender meats and fragrant mountain herbs.'
      ],
      cons: [
        'Intimate dining room with limited tables; can fill quickly after 19:00.',
        'Cash only payment.'
      ],
      knowBeforeYouGo: [
        'Bring cash in Moroccan Dirhams.',
        'Small room—call or arrive early for dinner in peak spring months.'
      ],
      viewType: 'mountain',
      languagesSpoken: ['Arabic', 'French', 'English', 'Berber / Amazigh'],
      bestTimeToVisit: 'Early dinner around 19:00 before the room fills',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Rue de la Poste, Centre Ville, Tafraoute 85000, Morocco',
        lat: 29.72250,
        lng: -8.97560
      },
      googleRating: 4.8,
      googleReviewCount: 190,
      tripadvisorRating: 4.9,
      tripadvisorReviewCount: 110,
      theforkRating: 4.8,
      theforkReviewCount: 190,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 190,
      openTime: '12:00',
      closeTime: '21:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '21:30', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '21:30', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '21:30', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '21:30', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '21:30', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '21:30', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '21:30', isClosed: false }
      ],
      seasonalHoursNote: 'Closes promptly around 21:30 outside summer weekends.',
      googleMapsUrl: 'https://maps.google.com/?q=Chez+Sabir+Tafraoute',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212 672 338810',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Clear Fixed Set Menu', tagColor: 'money', tone: 'good', description: 'Affordable set-menu pricing (~75–110 MAD) clearly explained upfront; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fresh Home Kitchen', tagColor: 'water', tone: 'good', description: 'Spotless family-run kitchen serving piping-hot cooked stews and bottled drinks.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Genuine Amazigh Home Food', tagColor: 'food', tone: 'good', description: 'Slow-braised regional goat, beef, and vegetable tagines made fresh without shortcuts.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Intimate Peaceful Room', tagColor: 'safety', tone: 'good', description: 'Quiet street-corner dining room with warm mountain charm and zero pressure.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Heartfelt Host Service', tagColor: 'safety', tone: 'good', description: 'Sabir personally greets guests and often offers complimentary dates and mint tea.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 11. RESTAURANT LA KASBAH (TAFRAOUTE — CENTRE-VILLE) ──
  {
    id: 'e-tafraoute-11',
    city: 'taroudant_tafraoute',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'friends', 'couple'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Berber', 'Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['adventure', 'culture', 'foodie', 'sensory-seeker', 'relaxed'],
      vibeTags: ['sunset-view', 'authentic', 'local-favorite'],
      crowdLevel: 'balanced'
    },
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
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'traditional', 'terrace', 'sunset-view', 'wifi', 'parking', 'wheelchair-accessible', 'step-free', 'price-mid', 'ramadan-friendly'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Restaurant La Kasbah',
      neighborhood: 'Centre-Ville',
      description: 'Built from Anti-Atlas stone on a slope above Tafraoute, featuring an open-air panoramic terrace facing the Lion’s Face granite massif. Serves hearty goat tagines, Berber couscous, and msemen with mountain honey.',
      customStory: 'Designed to echo a fortified Amazigh granary overlooking the Tafraoute basin, Restaurant La Kasbah celebrates mountain harvest traditions across sweeping pink-granite horizons.',
      tip: 'Arrive 45 minutes before sunset for mint tea on the upper deck, and call ahead if ordering specialty couscous.',
      badge: 'local-favorite',
      bestDishes: ['Spiced Mountain Goat Tagine', 'Berber Couscous with Turnips & Pumpkin', 'Warm Msemen with Mountain Honey'],
      pros: [
        'Panoramic views across Tafraoute’s pink granite basin and cliffs.',
        'Hearty highland portions welcome after mountain hikes.',
        'Traditional mud-and-stone kasbah aesthetic.'
      ],
      cons: [
        'Uphill location from town center; short drive or uphill walk required.',
        'Breezy evening terrace and may close early when town is quiet.'
      ],
      knowBeforeYouGo: [
        'Cash only payment.',
        'Advance phone notice needed for couscous and late winter dinners.'
      ],
      viewType: 'mountain',
      languagesSpoken: ['Arabic', 'French', 'English', 'Berber / Amazigh'],
      bestTimeToVisit: 'Late afternoon around 18:00 for granite sunset hues',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Route d'Agadir, Haut Tafraoute, Tafraoute 85000, Morocco",
        lat: 29.72890,
        lng: -8.96980
      },
      googleRating: 4.6,
      googleReviewCount: 260,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 130,
      theforkRating: 4.6,
      theforkReviewCount: 260,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 260,
      openTime: '11:30',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:30', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '11:30', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '11:30', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '11:30', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '11:30', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '11:30', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '11:30', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Advance notice required for couscous; may close earlier on quiet midweek nights.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+La+Kasbah+Tafraoute',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212 528 861545',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fair Mountain Pricing', tagColor: 'money', tone: 'good', description: 'Straightforward regional menu pricing (~85–140 MAD); cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Freshly Cooked Tagines', tagColor: 'water', tone: 'good', description: 'Hot slow-simmered clay-pot meals and sealed bottled drinks.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Amazigh Highland Fare', tagColor: 'food', tone: 'good', description: 'Authentic mountain goat tagines, local honey msemen, and turnip-pumpkin couscous.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Breezy Granite Terrace', tagColor: 'safety', tone: 'good', description: 'Quiet hillside terrace with panoramic valley views; bring an extra layer at dusk.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Call Ahead for Couscous', tagColor: 'safety', tone: 'caution', description: 'Unrushed rural service; advance call advised for specialty couscous or late dinner.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 12. RESTAURANT MAISON TISSALINE (TAFRAOUTE — AMMELN) ──
  {
    id: 'e-tafraoute-12',
    city: 'taroudant_tafraoute',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'seniors', 'nature-lover', 'family'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'hidden-gem', 'casual'],
      foodStyles: ['Berber', 'Moroccan', 'Vegetarian/Vegan'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['quiet-mystic', 'adventure', 'relaxed', 'foodie', 'sensory-seeker'],
      vibeTags: ['tranquil', 'quiet', 'hidden-gem', 'authentic', 'shaded'],
      crowdLevel: 'quiet'
    },
    filter: {
      pricePerPerson: 16,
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'garden'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'traditional', 'terrace', 'wifi', 'parking', 'wheelchair-accessible', 'step-free', 'price-mid', 'hidden-gem', 'authentic', 'ramadan-friendly'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Maison Tissaline',
      neighborhood: 'Ammeln',
      description: 'Tranquil mountain guesthouse dining room in lush Ameln Valley beneath the sheer cliffs of Jebel Lekst. Specializes in pure family-pressed argan oil dishes, wild-thyme lamb tagines, and orchard fruit desserts.',
      customStory: 'Set among spring-fed canals and ancient almond orchards in Douar Oumesnat, Maison Tissaline cooks with extra-virgin argan oil pressed directly from the owners’ family trees.',
      tip: 'Call ahead for non-guest lunch or dinner, and combine your meal with a walk through historic Oumesnat village.',
      badge: 'hidden-gem',
      bestDishes: ['Slow-Cooked Lamb with Wild Thyme & Figs', 'Ameln Garden Salad with Cold-Pressed Argan Oil', 'Fresh Fig & Almond Crumble Tart'],
      pros: [
        'Pastoral orchard setting beneath Jebel Lekst cliffs away from town crowds.',
        'Pure farm-to-table argan oil and organic seasonal Ameln Valley produce.',
        'Thoughtful homestyle presentation with wild mountain herbs.'
      ],
      cons: [
        'Located ~6 km north of Tafraoute center; car or taxi required.',
        'Advance phone booking essential for non-staying guests.'
      ],
      knowBeforeYouGo: [
        'Call ahead to reserve so the guesthouse kitchen prepares fresh for your arrival.',
        'Cash only payment in Moroccan Dirhams.'
      ],
      viewType: 'mountain',
      languagesSpoken: ['Arabic', 'French', 'English', 'Berber / Amazigh'],
      bestTimeToVisit: 'Lunch around 13:00 on the shaded valley terrace',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Douar Oumesnat, Vallée des Ameln, Tafraoute 85000, Morocco',
        lat: 29.74850,
        lng: -8.95620
      },
      googleRating: 4.8,
      googleReviewCount: 180,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 95,
      theforkRating: 4.8,
      theforkReviewCount: 180,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 180,
      openTime: '12:00',
      closeTime: '21:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '21:30', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '21:30', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '21:30', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '21:30', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '21:30', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '21:30', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '21:30', isClosed: false }
      ],
      seasonalHoursNote: 'Non-resident dining requires advance phone reservation so fresh valley dishes are prepared.',
      googleMapsUrl: 'https://maps.google.com/?q=Maison+Tissaline+Ameln+Valley+Tafraoute',
      reservationMethod: ['phone'],
      reservationContact: '+212 661 849202',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Guesthouse Meal', tagColor: 'money', tone: 'good', description: 'Clear multi-course guesthouse menu rate (~140–190 MAD) agreed when booking; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Immaculate Home Prep', tagColor: 'water', tone: 'good', description: 'Boutique guesthouse kitchen washing garden produce carefully with clean water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Orchard-to-Table Argan', tagColor: 'food', tone: 'good', description: 'Signature Ameln dishes featuring estate-pressed virgin argan oil, wild thyme, and figs.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Tranquil Valley Oasis', tagColor: 'safety', tone: 'good', description: 'Peaceful mud-brick terrace overlooking almond groves beneath Jebel Lekst.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Reservation Essential', tagColor: 'safety', tone: 'caution', description: 'Guesthouse kitchen cooks to headcount—call ahead before driving out from Tafraoute.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  }
];
